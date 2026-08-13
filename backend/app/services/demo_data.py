"""Demo data seeding and synthetic event generation."""

from __future__ import annotations

import random
import uuid
from datetime import datetime, timedelta

import numpy as np
import pandas as pd
from sqlalchemy import func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.ml.engine import ml_engine, score_to_risk_level
from app.models.models import (
    Alert,
    AlertStatus,
    Anomaly,
    BehaviorBaseline,
    Device,
    Incident,
    IncidentStatus,
    ModelResult,
    NetworkEvent,
    RiskLevel,
    SystemSetting,
    Threat,
    User,
    UserRole,
)
from app.utils.auth import get_password_hash

settings = get_settings()

USERS = [
    ("admin", "admin@zeroday.io", "Admin User", UserRole.ADMIN.value),
    ("analyst", "analyst@zeroday.io", "Sarah Chen", UserRole.SECURITY_ANALYST.value),
    ("viewer", "viewer@zeroday.io", "Demo Viewer", UserRole.VIEWER.value),
]

DEVICES = [
    ("WS-ENG-042", "workstation", "192.168.1.24", "Windows 11"),
    ("SRV-DB-01", "server", "10.0.0.8", "Linux"),
    ("WS-HR-018", "workstation", "192.168.1.55", "macOS"),
    ("SRV-WEB-03", "server", "10.0.0.12", "Linux"),
    ("WS-FIN-007", "workstation", "192.168.1.88", "Windows 11"),
    ("IOT-CAM-12", "iot", "192.168.2.45", "Embedded"),
    ("SRV-MAIL-02", "server", "10.0.0.5", "Linux"),
    ("WS-DEV-031", "workstation", "192.168.1.102", "Ubuntu"),
]

PROTOCOLS = ["TCP", "UDP", "HTTPS", "HTTP", "SSH", "DNS"]
EVENT_TYPES = ["connection", "login", "data_transfer", "authentication", "dns_query", "file_access"]
EXTERNAL_IPS = ["185.220.101.42", "45.33.32.156", "198.51.100.77", "203.0.113.88", "8.8.8.8"]


async def seed_if_empty(db: AsyncSession) -> None:
    result = await db.execute(select(func.count(User.id)))
    if result.scalar() > 0:
        return

    for username, email, full_name, role in USERS:
        db.add(User(
            email=email,
            username=username,
            hashed_password=get_password_hash("ZeroDay2026!"),
            full_name=full_name,
            role=role,
        ))

    device_ids = []
    for name, dtype, ip, os_type in DEVICES:
        d = Device(
            device_name=name,
            device_type=dtype,
            ip_address=ip,
            os_type=os_type,
            risk_score=random.uniform(5, 35),
            last_seen=datetime.utcnow(),
        )
        db.add(d)
        device_ids.append(d.id)

    await db.flush()

    baselines = [
        ("HTTPS Connections", "network", 120, 180, 150, "/hour"),
        ("Average Traffic", "network", 2.5, 8.0, 5.2, "GB/hour"),
        ("Login Frequency", "authentication", 15, 45, 28, "/hour"),
        ("Failed Logins", "authentication", 0, 3, 1, "/hour"),
        ("Connection Duration", "network", 30, 300, 120, "seconds"),
        ("Destination Diversity", "network", 5, 25, 12, "unique hosts"),
        ("Port Usage", "network", 443, 8443, 443, "primary port"),
        ("Data Transfer", "network", 100, 5000, 1200, "MB/hour"),
    ]
    for name, cat, nmin, nmax, navg, unit in baselines:
        db.add(BehaviorBaseline(
            metric_name=name,
            metric_category=cat,
            normal_min=nmin,
            normal_max=nmax,
            normal_avg=navg,
            unit=unit,
        ))

    events_df = generate_synthetic_events(500)
    ml_engine.train(events_df)

    threat_counter = 1
    for i, row in events_df.iterrows():
        device_id = random.choice(device_ids) if device_ids else None
        event = NetworkEvent(
            timestamp=row["timestamp"],
            source_ip=row["source_ip"],
            destination_ip=row["destination_ip"],
            port=int(row["port"]),
            protocol=row["protocol"],
            device_id=device_id,
            user_name=row["user_name"],
            event_type=row["event_type"],
            bytes_transferred=int(row["bytes_transferred"]),
            packet_count=int(row["packet_count"]),
            connection_duration=float(row["connection_duration"]),
            failed_login_count=int(row["failed_login_count"]),
        )
        db.add(event)
        await db.flush()

        if i % 12 == 0 or row.get("is_anomaly_seed"):
            detection = ml_engine.detect(events_df.iloc[[i]])[0]
            if detection.is_anomaly or row.get("is_anomaly_seed"):
                anomaly = Anomaly(
                    event_id=event.id,
                    anomaly_score=detection.anomaly_score,
                    confidence_score=detection.confidence_score,
                    risk_level=detection.risk_level,
                    model_used=settings.default_model,
                    detection_factors=detection.detection_factors,
                    explanation=detection.explanation,
                    is_simulated=bool(row.get("is_anomaly_seed")),
                )
                db.add(anomaly)
                await db.flush()

                if detection.risk_level in ("high", "critical") or row.get("is_anomaly_seed"):
                    tid = f"ZD-2026-{threat_counter:05d}"
                    threat_counter += 1
                    deviations = [f["factor"] for f in detection.detection_factors[:4]]
                    threat = Threat(
                        threat_id=tid,
                        anomaly_id=anomaly.id,
                        source_ip=row["source_ip"],
                        destination_ip=row["destination_ip"],
                        protocol=row["protocol"],
                        user_name=row["user_name"],
                        device_id=device_id,
                        anomaly_score=detection.anomaly_score,
                        confidence_score=detection.confidence_score,
                        risk_level=detection.risk_level,
                        behavioral_deviations=deviations,
                        detection_explanation=detection.explanation,
                        recommended_response=_get_response(detection.risk_level),
                        status=AlertStatus.NEW.value,
                    )
                    db.add(threat)
                    await db.flush()

                    if detection.risk_level == "critical":
                        timeline = _generate_timeline(row["timestamp"])
                        db.add(Incident(
                            incident_id=f"INC-2026-{threat_counter:04d}",
                            threat_id=threat.id,
                            title=f"Critical anomaly: {tid}",
                            description=detection.explanation,
                            status=IncidentStatus.INVESTIGATING.value,
                            severity=RiskLevel.CRITICAL.value,
                            timeline=timeline,
                            related_events=[str(event.id)],
                        ))

                    db.add(Alert(
                        alert_id=f"ALT-{tid}",
                        threat_id=threat.id,
                        title=f"Anomaly detected: {detection.risk_level.upper()}",
                        message=detection.explanation,
                        severity=detection.risk_level,
                        status=AlertStatus.NEW.value,
                        device_id=device_id,
                        user_name=row["user_name"],
                    ))

    perf = ml_engine.evaluate_models(events_df)
    for p in perf:
        db.add(ModelResult(
            model_name=p["model_name"],
            precision_score=p["precision_score"],
            recall_score=p["recall_score"],
            f1_score=p["f1_score"],
            false_positive_rate=p["false_positive_rate"],
            detection_rate=p["detection_rate"],
            roc_auc=p["roc_auc"],
            confusion_matrix=p["confusion_matrix"],
            training_samples=len(events_df),
        ))

    db.add(SystemSetting(key="detection_config", value={
        "detection_sensitivity": settings.detection_sensitivity,
        "alert_threshold": settings.alert_threshold,
        "default_model": settings.default_model,
        "retraining_interval_hours": 24,
        "data_retention_days": 90,
        "notification_settings": {
            "critical_threat": True,
            "high_risk_anomaly": True,
            "multi_device_anomaly": True,
            "unusual_login": True,
            "model_degradation": True,
        },
    }))

    await db.commit()


def generate_synthetic_events(count: int = 100, anomaly_ratio: float = 0.12) -> pd.DataFrame:
    now = datetime.utcnow()
    rows = []
    for i in range(count):
        is_anomaly = random.random() < anomaly_ratio
        ts = now - timedelta(minutes=random.randint(1, 1440))
        device = random.choice(DEVICES)
        user = random.choice(["jsmith", "mchen", "alee", "kpatel", "admin", "svc_backup"])

        if is_anomaly:
            rows.append({
                "timestamp": ts,
                "source_ip": device[2],
                "destination_ip": random.choice(EXTERNAL_IPS),
                "port": random.choice([4444, 8080, 31337, 9001, 22]),
                "protocol": random.choice(PROTOCOLS),
                "user_name": user,
                "event_type": random.choice(["data_transfer", "authentication", "connection"]),
                "bytes_transferred": random.randint(50000, 500000),
                "packet_count": random.randint(5000, 50000),
                "connection_duration": random.uniform(0.5, 5),
                "failed_login_count": random.randint(5, 25),
                "connection_frequency": random.uniform(80, 200),
                "destination_diversity": random.randint(40, 100),
                "port_frequency": random.randint(70, 99),
                "login_frequency": random.uniform(50, 150),
                "request_frequency": random.uniform(100, 300),
                "auth_anomaly_score": random.uniform(60, 95),
                "user_behavior_deviation": random.uniform(0.6, 0.95),
                "device_behavior_deviation": random.uniform(0.5, 0.9),
                "protocol_entropy": random.uniform(0.7, 0.99),
                "is_anomaly_seed": True,
            })
        else:
            rows.append({
                "timestamp": ts,
                "source_ip": device[2],
                "destination_ip": random.choice(["10.0.0.8", "10.0.0.5", "10.0.0.12", "8.8.8.8"]),
                "port": random.choice([443, 80, 22, 53, 8443]),
                "protocol": random.choice(["HTTPS", "HTTP", "SSH", "DNS"]),
                "user_name": user,
                "event_type": random.choice(EVENT_TYPES),
                "bytes_transferred": random.randint(500, 15000),
                "packet_count": random.randint(50, 500),
                "connection_duration": random.uniform(30, 600),
                "failed_login_count": random.randint(0, 2),
                "connection_frequency": random.uniform(5, 25),
                "destination_diversity": random.randint(3, 15),
                "port_frequency": random.randint(1, 20),
                "login_frequency": random.uniform(2, 15),
                "request_frequency": random.uniform(5, 30),
                "auth_anomaly_score": random.uniform(0, 15),
                "user_behavior_deviation": random.uniform(0, 0.2),
                "device_behavior_deviation": random.uniform(0, 0.15),
                "protocol_entropy": random.uniform(0.1, 0.4),
                "is_anomaly_seed": False,
            })

    return pd.DataFrame(rows)


def _get_response(risk_level: str) -> str:
    responses = {
        "critical": "Isolate affected device immediately. Block outbound connections to suspicious destinations. Initiate full incident response protocol.",
        "high": "Increase monitoring on source device. Review authentication logs. Consider temporary network segmentation.",
        "medium": "Flag for analyst review. Correlate with recent authentication events.",
        "low": "Log and monitor. No immediate action required.",
    }
    return responses.get(risk_level, responses["medium"])


def _generate_timeline(start: datetime) -> list[dict]:
    events = [
        ("Normal activity", 0),
        ("Unusual login attempt", 12),
        ("Abnormal outbound connection", 19),
        ("Traffic spike detected", 24),
        ("Behavioral anomaly detected", 31),
        ("Critical alert generated", 35),
    ]
    return [
        {"time": (start + timedelta(seconds=offset)).strftime("%H:%M:%S"), "event": label}
        for label, offset in events
    ]


class SimulationEngine:
    """Generates safe synthetic attack patterns for demo mode."""

    ATTACK_PATTERNS = {
        "traffic_spike": {"connection_frequency": 150, "bytes_transferred": 400000, "packet_count": 30000},
        "unusual_login": {"failed_login_count": 20, "login_frequency": 100, "auth_anomaly_score": 85},
        "abnormal_port": {"port_frequency": 95, "port": 4444, "protocol_entropy": 0.9},
        "suspicious_outbound": {"destination_diversity": 80, "bytes_transferred": 250000, "connection_duration": 2},
        "credential_abuse": {"failed_login_count": 15, "auth_anomaly_score": 90, "login_frequency": 80},
        "data_transfer_anomaly": {"bytes_transferred": 500000, "packet_count": 45000, "connection_frequency": 120},
        "lateral_movement": {"destination_diversity": 60, "connection_frequency": 90, "device_behavior_deviation": 0.85},
    }

    def __init__(self):
        self.active = False
        self.events: list[dict] = []

    def start(self, attack_type: str | None = None) -> dict:
        self.active = True
        attack_type = attack_type or random.choice(list(self.ATTACK_PATTERNS.keys()))
        pattern = self.ATTACK_PATTERNS.get(attack_type, self.ATTACK_PATTERNS["traffic_spike"])
        device = random.choice(DEVICES)

        event = {
            "id": str(uuid.uuid4()),
            "timestamp": datetime.utcnow().isoformat(),
            "source_ip": device[2],
            "destination_ip": random.choice(EXTERNAL_IPS),
            "port": pattern.get("port", 4444),
            "protocol": "TCP",
            "device": device[0],
            "user_name": random.choice(["unknown", "svc_backup", "admin"]),
            "event_type": "simulated_anomaly",
            "attack_type": attack_type,
            **{k: v for k, v in pattern.items() if k != "port"},
            "is_simulated": True,
        }

        df = pd.DataFrame([event])
        detection = ml_engine.detect(df)[0]
        event["anomaly_score"] = detection.anomaly_score
        event["risk_level"] = detection.risk_level
        event["detection_factors"] = detection.detection_factors
        event["explanation"] = detection.explanation
        event["status"] = "critical" if detection.risk_level == "critical" else "detected"

        self.events.insert(0, event)
        return event

    def get_recent(self, limit: int = 20) -> list[dict]:
        return self.events[:limit]


simulation_engine = SimulationEngine()
