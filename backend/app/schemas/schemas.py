from datetime import datetime
from typing import Any
from uuid import UUID

from pydantic import BaseModel, EmailStr, Field


class Token(BaseModel):
    access_token: str
    token_type: str = "bearer"


class TokenData(BaseModel):
    username: str | None = None
    role: str | None = None


class UserCreate(BaseModel):
    email: EmailStr
    username: str = Field(min_length=3, max_length=100)
    password: str = Field(min_length=8, max_length=128)
    full_name: str | None = None
    role: str = "viewer"


class UserLogin(BaseModel):
    username: str
    password: str


class UserResponse(BaseModel):
    id: UUID
    email: str
    username: str
    full_name: str | None
    role: str
    is_active: bool
    created_at: datetime

    model_config = {"from_attributes": True}


class NetworkEventCreate(BaseModel):
    source_ip: str
    destination_ip: str
    port: int | None = None
    protocol: str | None = None
    device_id: UUID | None = None
    user_name: str | None = None
    event_type: str | None = None
    bytes_transferred: int = 0
    packet_count: int = 0
    connection_duration: float = 0.0
    failed_login_count: int = 0
    metadata: dict[str, Any] = Field(default_factory=dict)


class NetworkEventResponse(BaseModel):
    id: UUID
    timestamp: datetime
    source_ip: str
    destination_ip: str
    port: int | None
    protocol: str | None
    device_id: UUID | None
    user_name: str | None
    event_type: str | None
    bytes_transferred: int
    packet_count: int
    connection_duration: float
    failed_login_count: int
    anomaly_score: float | None = None
    risk_level: str | None = None
    status: str | None = None

    model_config = {"from_attributes": True}


class DetectionFactor(BaseModel):
    factor: str
    contribution: float


class AnomalyResponse(BaseModel):
    id: UUID
    anomaly_score: float
    confidence_score: float | None
    risk_level: str
    model_used: str | None
    detection_factors: list[DetectionFactor] | list[dict] = []
    explanation: str | None
    detected_at: datetime
    is_simulated: bool = False

    model_config = {"from_attributes": True}


class ThreatResponse(BaseModel):
    id: UUID
    threat_id: str
    source_ip: str | None
    destination_ip: str | None
    protocol: str | None
    user_name: str | None
    device_id: UUID | None
    anomaly_score: float
    confidence_score: float | None
    risk_level: str
    behavioral_deviations: list[str] = []
    detection_explanation: str | None
    recommended_response: str | None
    status: str
    detected_at: datetime
    detection_factors: list[DetectionFactor] = []

    model_config = {"from_attributes": True}


class IncidentResponse(BaseModel):
    id: UUID
    incident_id: str
    title: str
    description: str | None
    status: str
    severity: str
    timeline: list[dict] = []
    related_events: list[dict] = []
    started_at: datetime
    resolved_at: datetime | None

    model_config = {"from_attributes": True}


class AlertResponse(BaseModel):
    id: UUID
    alert_id: str
    title: str
    message: str | None
    severity: str
    status: str
    user_name: str | None
    notes: str | None
    is_read: bool
    created_at: datetime
    updated_at: datetime

    model_config = {"from_attributes": True}


class AlertUpdate(BaseModel):
    status: str | None = None
    assigned_analyst: UUID | None = None
    notes: str | None = None
    is_read: bool | None = None


class DashboardStats(BaseModel):
    system_status: str
    network_events: int
    active_threats: int
    critical_incidents: int
    anomalies_detected: int
    devices_monitored: int
    average_risk_score: float
    detection_accuracy: float
    demo_mode: bool


class BaselineMetric(BaseModel):
    metric_name: str
    metric_category: str | None
    normal_min: float | None
    normal_max: float | None
    normal_avg: float | None
    current_value: float
    deviation_percent: float
    status: str
    unit: str | None


class ModelPerformance(BaseModel):
    model_name: str
    precision_score: float
    recall_score: float
    f1_score: float
    false_positive_rate: float
    detection_rate: float
    roc_auc: float
    confusion_matrix: list[list[int]]


class PipelineStage(BaseModel):
    name: str
    status: str
    description: str
    events_processed: int = 0


class SimulationRequest(BaseModel):
    attack_type: str | None = None
    duration_seconds: int = 60


class SettingsUpdate(BaseModel):
    detection_sensitivity: float | None = None
    alert_threshold: float | None = None
    default_model: str | None = None
    retraining_interval_hours: int | None = None
    data_retention_days: int | None = None
    notification_settings: dict[str, bool] | None = None


class ForgotPasswordRequest(BaseModel):
    email: EmailStr
