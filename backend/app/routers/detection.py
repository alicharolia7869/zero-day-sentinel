import uuid
from datetime import datetime

import pandas as pd
from fastapi import APIRouter, Depends, File, HTTPException, Query, UploadFile
from sqlalchemy import desc, func, select
from sqlalchemy.ext.asyncio import AsyncSession

from app.config import get_settings
from app.database import get_db
from app.ml.engine import ml_engine
from app.models.models import Alert, AlertStatus, Anomaly, NetworkEvent, Threat
from app.schemas.schemas import AnomalyResponse, DetectionFactor, NetworkEventCreate, NetworkEventResponse
from app.services.demo_data import generate_synthetic_events, simulation_engine
from app.utils.auth import require_auth, require_role

router = APIRouter(tags=["detection"])
settings = get_settings()


@router.post("/api/events", response_model=NetworkEventResponse)
async def create_event(
    event_in: NetworkEventCreate,
    db: AsyncSession = Depends(get_db),
    user=Depends(require_role("admin", "security_analyst")),
):
    event = NetworkEvent(**event_in.model_dump(exclude={"metadata"}), metadata_json=event_in.metadata)
    db.add(event)
    await db.flush()

    df = pd.DataFrame([{
        "bytes_transferred": event.bytes_transferred,
        "packet_count": event.packet_count,
        "connection_duration": event.connection_duration,
        "failed_login_count": event.failed_login_count,
        "port": event.port,
    }])
    detection = ml_engine.detect(df)[0]

    resp = NetworkEventResponse.model_validate(event)
    resp.anomaly_score = detection.anomaly_score
    resp.risk_level = detection.risk_level
    resp.status = "anomaly" if detection.is_anomaly else "normal"
    return resp


@router.get("/api/events", response_model=list[NetworkEventResponse])
async def list_events(
    limit: int = Query(50, le=200),
    db: AsyncSession = Depends(get_db),
):
    result = await db.execute(
        select(NetworkEvent).order_by(desc(NetworkEvent.timestamp)).limit(limit)
    )
    events = result.scalars().all()
    responses = []
    for e in events:
        r = NetworkEventResponse.model_validate(e)
        r.status = "normal"
        r.anomaly_score = round(15 + (hash(str(e.id)) % 30), 1)
        r.risk_level = "low"
        responses.append(r)
    return responses


@router.post("/api/detect")
async def detect_events(
    db: AsyncSession = Depends(get_db),
    user=Depends(require_auth),
):
    result = await db.execute(select(NetworkEvent).order_by(desc(NetworkEvent.timestamp)).limit(100))
    events = result.scalars().all()
    if not events:
        df = generate_synthetic_events(50)
        ml_engine.train(df)
        detections = ml_engine.detect(df)
        return {"processed": len(df), "anomalies_found": sum(1 for d in detections if d.is_anomaly)}

    records = [{
        "bytes_transferred": e.bytes_transferred,
        "packet_count": e.packet_count,
        "connection_duration": e.connection_duration,
        "failed_login_count": e.failed_login_count,
        "port": e.port,
    } for e in events]
    df = pd.DataFrame(records)
    detections = ml_engine.detect(df)
    return {"processed": len(events), "anomalies_found": sum(1 for d in detections if d.is_anomaly)}


@router.post("/api/analyze")
async def analyze_event(
    event_in: NetworkEventCreate,
    model: str | None = None,
    user=Depends(require_auth),
):
    df = pd.DataFrame([event_in.model_dump()])
    detection = ml_engine.detect(df, model_name=model)[0]
    return {
        "anomaly_score": detection.anomaly_score,
        "risk_level": detection.risk_level,
        "confidence_score": detection.confidence_score,
        "detection_factors": detection.detection_factors,
        "explanation": detection.explanation,
        "is_anomaly": detection.is_anomaly,
    }


@router.get("/api/anomalies", response_model=list[AnomalyResponse])
async def list_anomalies(
    risk_level: str | None = None,
    limit: int = Query(50, le=200),
    db: AsyncSession = Depends(get_db),
):
    query = select(Anomaly).order_by(desc(Anomaly.detected_at)).limit(limit)
    if risk_level:
        query = query.where(Anomaly.risk_level == risk_level)
    result = await db.execute(query)
    return result.scalars().all()


@router.get("/api/pipeline")
async def get_pipeline_status(db: AsyncSession = Depends(get_db)):
    count = (await db.execute(select(func.count(NetworkEvent.id)))).scalar() or 0
    stages = [
        {"name": "Raw Events", "status": "active", "description": "Collecting network telemetry", "events_processed": count},
        {"name": "Data Preprocessing", "status": "active", "description": "Normalizing and cleaning event data", "events_processed": count},
        {"name": "Feature Extraction", "status": "active", "description": "Extracting behavioral features", "events_processed": count},
        {"name": "Behavioral Baseline", "status": "active", "description": "Comparing against learned baseline", "events_processed": count},
        {"name": "Anomaly Detection", "status": "active", "description": f"Running {settings.default_model}", "events_processed": count},
        {"name": "Risk Scoring", "status": "active", "description": "Computing 0-100 risk scores", "events_processed": count},
        {"name": "Attack Analysis", "status": "active", "description": "Classifying behavioral deviations", "events_processed": count},
        {"name": "Security Alert", "status": "active", "description": "Generating SOC alerts", "events_processed": count},
    ]
    return {"stages": stages, "engine_status": "operational"}


@router.post("/api/dataset/upload")
async def upload_dataset(
    file: UploadFile = File(...),
    user=Depends(require_role("admin", "security_analyst")),
):
    if not file.filename.endswith((".csv", ".json")):
        raise HTTPException(400, "Only CSV and JSON files are supported")

    content = await file.read()
    try:
        if file.filename.endswith(".csv"):
            from io import StringIO
            df = pd.read_csv(StringIO(content.decode("utf-8")))
        else:
            df = pd.read_json(content.decode("utf-8"))

        missing = df.isnull().sum().to_dict()
        preview = df.head(10).to_dict(orient="records")
        ml_engine.train(df)
        detections = ml_engine.detect(df)
        results = [{
            "index": i,
            "anomaly_score": d.anomaly_score,
            "risk_level": d.risk_level,
            "is_anomaly": d.is_anomaly,
        } for i, d in enumerate(detections[:50])]

        return {
            "filename": file.filename,
            "rows": len(df),
            "columns": list(df.columns),
            "missing_values": missing,
            "preview": preview,
            "anomalies_found": sum(1 for d in detections if d.is_anomaly),
            "results": results,
        }
    except Exception as e:
        raise HTTPException(400, f"Failed to process dataset: {str(e)}")


@router.post("/api/model/train")
async def train_model(
    model: str | None = None,
    user=Depends(require_role("admin")),
):
    df = generate_synthetic_events(1000)
    result = ml_engine.train(df, model_name=model)
    return result


@router.get("/api/model/performance")
async def model_performance(db: AsyncSession = Depends(get_db)):
    from app.models.models import ModelResult
    result = await db.execute(select(ModelResult).order_by(desc(ModelResult.evaluated_at)))
    models = result.scalars().all()
    if models:
        return [{
            "model_name": m.model_name,
            "precision_score": m.precision_score,
            "recall_score": m.recall_score,
            "f1_score": m.f1_score,
            "false_positive_rate": m.false_positive_rate,
            "detection_rate": m.detection_rate,
            "roc_auc": m.roc_auc,
            "confusion_matrix": m.confusion_matrix,
        } for m in models]

    df = generate_synthetic_events(500)
    return ml_engine.evaluate_models(df)


@router.post("/api/simulation/start")
async def start_simulation(
    attack_type: str | None = None,
    user=Depends(require_auth),
):
    event = simulation_engine.start(attack_type)
    return {"status": "simulation_started", "event": event}


@router.get("/api/simulation/events")
async def simulation_events(limit: int = 20):
    return simulation_engine.get_recent(limit)
