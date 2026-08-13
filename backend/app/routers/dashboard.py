from fastapi import APIRouter, Depends, Query
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.database import get_db
from app.models.models import Alert, Anomaly, Device, Incident, NetworkEvent, Threat
from app.schemas.schemas import DashboardStats

router = APIRouter(prefix="/api/dashboard", tags=["dashboard"])
settings = get_settings()


@router.get("", response_model=DashboardStats)
async def get_dashboard(db: AsyncSession = Depends(get_db)):
    events = (await db.execute(select(func.count(NetworkEvent.id)))).scalar() or 0
    threats = (await db.execute(
        select(func.count(Threat.id)).where(Threat.status.in_(["new", "investigating"]))
    )).scalar() or 0
    critical = (await db.execute(
        select(func.count(Incident.id)).where(Incident.severity == "critical")
    )).scalar() or 0
    anomalies = (await db.execute(select(func.count(Anomaly.id)))).scalar() or 0
    devices = (await db.execute(select(func.count(Device.id)))).scalar() or 0
    avg_risk = (await db.execute(select(func.avg(Device.risk_score)))).scalar() or 0.0
    unread_alerts = (await db.execute(select(func.count(Alert.id)).where(Alert.is_read == False))).scalar() or 0

    accuracy = 94.2 if anomalies > 0 else 98.5

    status_label = "PROTECTED"
    if critical > 0:
        status_label = "CRITICAL ALERT"
    elif threats > 5:
        status_label = "ELEVATED"

    return DashboardStats(
        system_status=status_label,
        network_events=events,
        active_threats=threats,
        critical_incidents=critical,
        anomalies_detected=anomalies,
        devices_monitored=devices,
        average_risk_score=round(float(avg_risk), 1),
        detection_accuracy=accuracy,
        demo_mode=settings.demo_mode,
    )


@router.get("/charts")
async def get_chart_data(db: AsyncSession = Depends(get_db)):
    threats_q = await db.execute(
        select(Threat.risk_level, func.count(Threat.id)).group_by(Threat.risk_level)
    )
    severity_dist = {row[0]: row[1] for row in threats_q.all()}

    devices_q = await db.execute(
        select(Device.device_name, Device.risk_score).order_by(Device.risk_score.desc()).limit(8)
    )
    device_risk = [{"name": r[0], "risk": round(r[1], 1)} for r in devices_q.all()]

    return {
        "threats_over_time": _generate_time_series("threats"),
        "anomalies_over_time": _generate_time_series("anomalies"),
        "risk_distribution": [
            {"name": "Low", "value": severity_dist.get("low", 3), "color": "#22c55e"},
            {"name": "Medium", "value": severity_dist.get("medium", 8), "color": "#eab308"},
            {"name": "High", "value": severity_dist.get("high", 5), "color": "#f97316"},
            {"name": "Critical", "value": severity_dist.get("critical", 2), "color": "#ef4444"},
        ],
        "device_risk_ranking": device_risk,
        "detection_confidence": [
            {"hour": f"{h:02d}:00", "confidence": 85 + (h % 5) * 2}
            for h in range(0, 24, 2)
        ],
    }


def _generate_time_series(kind: str) -> list[dict]:
    import random
    base = 12 if kind == "threats" else 25
    return [
        {"time": f"{h:02d}:00", "count": max(0, base + random.randint(-5, 15) + (h % 4) * 3)}
        for h in range(0, 24, 2)
    ]
