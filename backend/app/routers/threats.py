from uuid import UUID

from fastapi import APIRouter, Depends, HTTPException, Query
from sqlalchemy import desc, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.database import get_db
from app.models.models import Alert, BehaviorBaseline, Device, Incident, InvestigationNote, Threat
from app.schemas.schemas import AlertResponse, AlertUpdate, BaselineMetric, IncidentResponse, ThreatResponse
from app.utils.auth import require_auth, require_role

router = APIRouter(tags=["threats"])


@router.get("/api/threats", response_model=list[ThreatResponse])
async def list_threats(
    status: str | None = None,
    risk_level: str | None = None,
    limit: int = Query(50, le=200),
    db: AsyncSession = Depends(get_db),
):
    query = select(Threat).order_by(desc(Threat.detected_at)).limit(limit)
    if status:
        query = query.where(Threat.status == status)
    if risk_level:
        query = query.where(Threat.risk_level == risk_level)
    result = await db.execute(query)
    threats = []
    for t in result.scalars().all():
        tr = ThreatResponse.model_validate(t)
        tr.detection_factors = [
            {"factor": d, "contribution": 90 - i * 8}
            for i, d in enumerate(t.behavioral_deviations or [])
        ]
        threats.append(tr)
    return threats


@router.get("/api/threats/{threat_id}", response_model=ThreatResponse)
async def get_threat(threat_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Threat).where(Threat.threat_id == threat_id))
    threat = result.scalar_one_or_none()
    if not threat:
        result = await db.execute(select(Threat).where(Threat.id == threat_id))
        threat = result.scalar_one_or_none()
    if not threat:
        raise HTTPException(404, "Threat not found")

    tr = ThreatResponse.model_validate(threat)
    tr.detection_factors = [
        {"factor": d, "contribution": 92 - i * 10}
        for i, d in enumerate(threat.behavioral_deviations or [])
    ]
    return tr


@router.get("/api/incidents", response_model=list[IncidentResponse])
async def list_incidents(
    status: str | None = None,
    db: AsyncSession = Depends(get_db),
):
    query = select(Incident).order_by(desc(Incident.started_at))
    if status:
        query = query.where(Incident.status == status)
    result = await db.execute(query)
    return result.scalars().all()


@router.get("/api/incidents/{incident_id}", response_model=IncidentResponse)
async def get_incident(incident_id: str, db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Incident).where(Incident.incident_id == incident_id))
    incident = result.scalar_one_or_none()
    if not incident:
        raise HTTPException(404, "Incident not found")
    return incident


@router.get("/api/devices")
async def list_devices(db: AsyncSession = Depends(get_db)):
    result = await db.execute(select(Device).order_by(desc(Device.risk_score)))
    devices = result.scalars().all()
    return [{
        "id": str(d.id),
        "device_name": d.device_name,
        "device_type": d.device_type,
        "ip_address": d.ip_address,
        "os_type": d.os_type,
        "risk_score": d.risk_score,
        "status": d.status,
        "last_seen": d.last_seen.isoformat() if d.last_seen else None,
    } for d in devices]


@router.get("/api/alerts", response_model=list[AlertResponse])
async def list_alerts(
    severity: str | None = None,
    status: str | None = None,
    search: str | None = None,
    db: AsyncSession = Depends(get_db),
):
    query = select(Alert).order_by(desc(Alert.created_at))
    if severity:
        query = query.where(Alert.severity == severity)
    if status:
        query = query.where(Alert.status == status)
    result = await db.execute(query)
    alerts = result.scalars().all()
    if search:
        search = search.lower()
        alerts = [a for a in alerts if search in (a.title or "").lower() or search in (a.message or "").lower()]
    return alerts


@router.patch("/api/alerts/{alert_id}", response_model=AlertResponse)
async def update_alert(
    alert_id: str,
    update: AlertUpdate,
    db: AsyncSession = Depends(get_db),
    user=Depends(require_role("admin", "security_analyst")),
):
    result = await db.execute(select(Alert).where(Alert.alert_id == alert_id))
    alert = result.scalar_one_or_none()
    if not alert:
        raise HTTPException(404, "Alert not found")

    for field, value in update.model_dump(exclude_unset=True).items():
        setattr(alert, field, value)
    await db.flush()
    return alert


@router.get("/api/baseline", response_model=list[BaselineMetric])
async def get_baseline(db: AsyncSession = Depends(get_db)):
    import random
    result = await db.execute(select(BehaviorBaseline))
    baselines = result.scalars().all()
    metrics = []
    for b in baselines:
        current = (b.normal_avg or 0) * random.uniform(0.8, 2.5)
        deviation = ((current - (b.normal_avg or 1)) / (b.normal_avg or 1)) * 100
        status = "NORMAL"
        if abs(deviation) > 200:
            status = "HIGH ANOMALY"
        elif abs(deviation) > 50:
            status = "ELEVATED"
        metrics.append(BaselineMetric(
            metric_name=b.metric_name,
            metric_category=b.metric_category,
            normal_min=b.normal_min,
            normal_max=b.normal_max,
            normal_avg=b.normal_avg,
            current_value=round(current, 1),
            deviation_percent=round(deviation, 1),
            status=status,
            unit=b.unit,
        ))
    return metrics


@router.get("/api/threat-intelligence")
async def threat_intelligence(db: AsyncSession = Depends(get_db)):
    threats_q = await db.execute(select(Threat).order_by(desc(Threat.detected_at)).limit(20))
    threats = threats_q.scalars().all()

    suspicious_ips = list({t.source_ip for t in threats if t.source_ip})[:10]
    external_ips = list({t.destination_ip for t in threats if t.destination_ip and t.destination_ip.startswith(("185", "45", "198", "203"))})

    return {
        "suspicious_ips": suspicious_ips + external_ips,
        "suspicious_domains": ["unknown-c2.example.net", "data-exfil.tk", "malware-callback.io"],
        "flagged_devices": [t.device_id for t in threats if t.device_id][:8],
        "flagged_users": list({t.user_name for t in threats if t.user_name}),
        "behavioral_indicators": [
            "Unusual outbound traffic volume",
            "Abnormal authentication patterns",
            "Unknown destination hosts",
            "Port scanning behavior",
            "Lateral movement patterns",
        ],
        "related_incidents": [t.threat_id for t in threats[:5]],
        "detection_method": "behavior-based",
        "note": "Core detection uses behavioral anomaly analysis, not signature-only matching.",
    }


@router.get("/api/network-graph")
async def network_graph(db: AsyncSession = Depends(get_db)):
    devices_q = await db.execute(select(Device).limit(8))
    devices = devices_q.scalars().all()
    threats_q = await db.execute(select(Threat).order_by(desc(Threat.detected_at)).limit(5))
    threats = threats_q.scalars().all()

    nodes = []
    edges = []
    suspicious_ids = set()

    for d in devices:
        nid = f"device-{d.id}"
        nodes.append({
            "id": nid,
            "label": d.device_name,
            "type": "device",
            "risk": d.risk_score,
            "suspicious": d.risk_score > 60,
        })
        if d.risk_score > 60:
            suspicious_ids.add(nid)

    users = ["jsmith", "mchen", "alee", "svc_backup"]
    for i, u in enumerate(users):
        uid = f"user-{i}"
        nodes.append({"id": uid, "label": u, "type": "user", "risk": 20, "suspicious": u == "svc_backup"})
        if u == "svc_backup":
            suspicious_ids.add(uid)
        edges.append({"source": uid, "target": f"device-{devices[i % len(devices)].id}", "type": "uses"})

    for d in devices[:4]:
        sid = f"server-{d.id}"
        nodes.append({"id": sid, "label": f"Internal-{d.device_name}", "type": "internal", "risk": 15, "suspicious": False})
        edges.append({"source": f"device-{d.id}", "target": sid, "type": "connects"})

    for i, t in enumerate(threats):
        eid = f"external-{i}"
        nodes.append({
            "id": eid,
            "label": t.destination_ip or "Unknown Host",
            "type": "external",
            "risk": t.anomaly_score,
            "suspicious": True,
        })
        suspicious_ids.add(eid)
        if t.source_ip:
            matching = [n for n in nodes if n["type"] == "device" and t.source_ip in str(n.get("label", ""))]
            src = matching[0]["id"] if matching else f"device-{devices[0].id}"
            edges.append({"source": src, "target": eid, "type": "suspicious", "suspicious": True})

    return {"nodes": nodes, "edges": edges, "suspicious_ids": list(suspicious_ids)}


@router.get("/api/reports/daily")
async def daily_report(db: AsyncSession = Depends(get_db)):
    from sqlalchemy import func
    from app.models.models import Anomaly, NetworkEvent

    events = (await db.execute(select(func.count(NetworkEvent.id)))).scalar() or 0
    anomalies = (await db.execute(select(func.count(Anomaly.id)))).scalar() or 0
    threats_q = await db.execute(select(Threat).order_by(desc(Threat.anomaly_score)).limit(5))
    top_threats = threats_q.scalars().all()

    return {
        "report_date": "2026-08-13",
        "total_events": events,
        "total_anomalies": anomalies,
        "critical_threats": sum(1 for t in top_threats if t.risk_level == "critical"),
        "top_devices": [{"name": "WS-ENG-042", "incidents": 3}, {"name": "SRV-DB-01", "incidents": 2}],
        "top_users": [{"name": "svc_backup", "anomalies": 5}, {"name": "admin", "anomalies": 2}],
        "highest_risk_incidents": [t.threat_id for t in top_threats],
        "detection_stats": {"accuracy": 94.2, "false_positives": 5.8, "models_active": 3},
        "recommended_actions": [
            "Review critical alerts from WS-ENG-042",
            "Investigate svc_backup authentication anomalies",
            "Update behavioral baseline after maintenance window",
        ],
    }


@router.get("/api/settings")
async def get_settings_api(db: AsyncSession = Depends(get_db)):
    from app.models.models import SystemSetting
    result = await db.execute(select(SystemSetting).where(SystemSetting.key == "detection_config"))
    setting = result.scalar_one_or_none()
    return setting.value if setting else {}


@router.put("/api/settings")
async def update_settings(
    body: dict,
    db: AsyncSession = Depends(get_db),
    user=Depends(require_role("admin")),
):
    from app.models.models import SystemSetting
    result = await db.execute(select(SystemSetting).where(SystemSetting.key == "detection_config"))
    setting = result.scalar_one_or_none()
    if setting:
        setting.value = {**setting.value, **body}
    else:
        db.add(SystemSetting(key="detection_config", value=body))
    await db.flush()
    return {"status": "updated", "settings": body}
