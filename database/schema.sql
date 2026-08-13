-- ZeroDay Sentinel PostgreSQL Relational Database Schema
-- Production Defense Platform Schema v2.4

CREATE TABLE IF NOT EXISTS users (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    username VARCHAR(64) UNIQUE NOT NULL,
    email VARCHAR(128) UNIQUE NOT NULL,
    password_hash VARCHAR(256) NOT NULL,
    role VARCHAR(32) NOT NULL DEFAULT 'Security Analyst',
    full_name VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS devices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    device_name VARCHAR(128) NOT NULL,
    ip_address INET NOT NULL UNIQUE,
    mac_address VARCHAR(17),
    device_type VARCHAR(64) NOT NULL,
    owner_dept VARCHAR(128),
    risk_score NUMERIC(5,2) DEFAULT 0.0,
    status VARCHAR(32) DEFAULT 'SECURE',
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS network_events (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    timestamp TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    source_ip INET NOT NULL,
    destination_ip INET NOT NULL,
    port INTEGER NOT NULL,
    protocol VARCHAR(16) NOT NULL,
    device_id UUID REFERENCES devices(id),
    user_id UUID REFERENCES users(id),
    event_type VARCHAR(128) NOT NULL,
    bytes_transferred BIGINT DEFAULT 0,
    connection_freq INTEGER DEFAULT 1
);

CREATE TABLE IF NOT EXISTS behavior_baselines (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    category VARCHAR(64) NOT NULL,
    metric_name VARCHAR(128) NOT NULL,
    normal_min_val NUMERIC(10,2),
    normal_max_val NUMERIC(10,2),
    learned_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS anomalies (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    event_id UUID REFERENCES network_events(id),
    anomaly_score NUMERIC(5,2) NOT NULL,
    risk_level VARCHAR(32) NOT NULL,
    model_version VARCHAR(64) NOT NULL,
    detected_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS threats (
    id VARCHAR(64) PRIMARY KEY,
    title VARCHAR(256) NOT NULL,
    source_ip INET NOT NULL,
    destination_ip INET NOT NULL,
    port INTEGER NOT NULL,
    protocol VARCHAR(32) NOT NULL,
    anomaly_score NUMERIC(5,2) NOT NULL,
    confidence_score NUMERIC(5,2) NOT NULL,
    risk_level VARCHAR(32) NOT NULL,
    status VARCHAR(32) DEFAULT 'NEW',
    assigned_analyst_id UUID REFERENCES users(id),
    detection_explanation TEXT,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS incidents (
    id VARCHAR(64) PRIMARY KEY,
    threat_id VARCHAR(64) REFERENCES threats(id),
    title VARCHAR(256) NOT NULL,
    severity VARCHAR(32) NOT NULL,
    status VARCHAR(32) DEFAULT 'NEW',
    affected_device VARCHAR(128),
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS investigation_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    incident_id VARCHAR(64) REFERENCES incidents(id),
    analyst_name VARCHAR(128) NOT NULL,
    note TEXT NOT NULL,
    created_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);

CREATE TABLE IF NOT EXISTS model_results (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    model_name VARCHAR(64) NOT NULL,
    precision_score NUMERIC(5,4),
    recall_score NUMERIC(5,4),
    f1_score NUMERIC(5,4),
    roc_auc NUMERIC(5,4),
    evaluated_at TIMESTAMP WITH TIME ZONE DEFAULT CURRENT_TIMESTAMP
);
