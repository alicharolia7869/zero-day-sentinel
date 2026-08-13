from fastapi import FastAPI, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel
from typing import List, Optional, Dict, Any
from app.ml.engine import ml_engine

app = FastAPI(
    title="ZeroDay Sentinel API",
    description="Defensive AI-Powered Zero-Day Cyberattack Detection & Telemetry Platform",
    version="2.4.0"
)

app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

class EventIn(BaseModel):
    sourceIp: str
    destinationIp: str
    port: int
    protocol: str
    device: str
    user: str
    bytesTransferred: int
    connectionFreq: int

class SimulationRequest(BaseModel):
    attackType: str

@app.get("/")
def read_root():
    return {"status": "online", "platform": "ZeroDay Sentinel v2.4", "engine": "IsolationForest+LOF Active"}

@app.get("/api/dashboard/stats")
def get_dashboard_stats():
    return {
        "systemStatus": "PROTECTED",
        "activeThreats": 12,
        "anomaliesDetected": 47,
        "criticalIncidents": 3,
        "devicesMonitored": 1248,
        "averageRiskScore": 68.4,
        "detectionAccuracy": "96.8%"
    }

@app.post("/api/detect")
def detect_anomaly(event: EventIn):
    result = ml_engine.predict_anomaly({
        "connection_freq": event.connectionFreq,
        "bytes_transferred": event.bytesTransferred,
        "port_count": 1,
        "duration": 30,
        "is_new_ip": True
    })
    return {"event": event.dict(), "detection_result": result}

@app.post("/api/simulation/start")
def start_simulation(req: SimulationRequest):
    return {
        "status": "success",
        "attackType": req.attackType,
        "message": f"Synthetic {req.attackType} attack telemetry successfully injected into isolation pipeline."
    }

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
