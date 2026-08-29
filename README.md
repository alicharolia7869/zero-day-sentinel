# ZeroDay Sentinel 🛡️⚡

> **AI-Powered Defensive Cybersecurity Platform for Zero-Day Attack & Telemetry Anomaly Detection**

[![Vercel Deployment](https://img.shields.io/badge/Deployed%20on-Vercel-black?style=flat&logo=vercel)](https://frontend-eight-rust-18.vercel.app)
[![Next.js](https://img.shields.io/badge/Next.js-16.3-black?style=flat&logo=next.js)](https://nextjs.org/)
[![FastAPI](https://img.shields.io/badge/FastAPI-0.110-009688?style=flat&logo=fastapi)](https://fastapi.tiangolo.com/)
[![License](https://img.shields.io/badge/license-MIT-blue.svg)](LICENSE)

---

## 🌐 Live Demo & Deployment

- **Live Web Application**: [https://frontend-eight-rust-18.vercel.app](https://frontend-eight-rust-18.vercel.app)
- **SOC Security Dashboard**: [https://frontend-eight-rust-18.vercel.app/dashboard](https://frontend-eight-rust-18.vercel.app/dashboard)
- **Zero-Day Attack Simulation Engine**: [https://frontend-eight-rust-18.vercel.app/simulation](https://frontend-eight-rust-18.vercel.app/simulation)

---

## 📌 Overview

**ZeroDay Sentinel** is an unsupervised behavioral anomaly detection platform built to detect zero-day exploits, advanced persistent threats (APTs), and data exfiltration without relying strictly on static signatures or known CVE databases.

### Key Capabilities
- **Unsupervised Machine Learning**: Powered by Isolation Forest & Local Outlier Factor (LOF) models to identify behavioral deviations.
- **Explainable AI (XAI)**: Visual breakdown of factor contributions (packet bursts, entropy, unusual ports, temporal variance).
- **Real-Time SOC Console**: High-throughput telemetry stream monitoring at 1,400+ events/sec.
- **Attack Simulation Sandbox**: Test and validate defense responses against synthetic exfiltration, lateral movement, and reconnaissance patterns.
- **Automated Containment & Incident Response**: Quarantine compromised endpoints and trigger forensic containment playbooks.

---

## 🏗️ Architecture

```
                      ┌──────────────────────────────────────────────┐
                      │          ZeroDay Sentinel Platform           │
                      └──────────────────────┬───────────────────────┘
                                             │
             ┌───────────────────────────────┴───────────────────────────────┐
             │                                                               │
   ┌─────────▼─────────┐                                           ┌─────────▼─────────┐
   │ Next.js Frontend  │ ◄────── Fullstack API / Vercel Serverless ┤  FastAPI Backend  │
   │ (App Router / UI) │ ─────── Live Telemetry & Threat Streams ──► (Python ML Engine)│
   └───────────────────┘                                           └─────────┬─────────┘
                                                                             │
                                                                   ┌─────────▼─────────┐
                                                                   │ PostgreSQL / Redis│
                                                                   └───────────────────┘
```

---

## 🚀 Quick Start Guide

### 1. Frontend (Next.js)

```bash
cd frontend
npm install
npm run dev
```

The frontend will run on [http://localhost:3000](http://localhost:3000).

### 2. Backend (FastAPI - Optional / Standalone)

```bash
cd backend
pip install -r requirements.txt
uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
```

### 3. Docker Compose (Full Stack)

```bash
docker-compose up --build
```

---

## 🔗 Environment Variables

| Variable | Description | Default |
| :--- | :--- | :--- |
| `NEXT_PUBLIC_API_URL` | Base URL for API endpoints | `/api` |
| `DATABASE_URL` | PostgreSQL connection string | `postgresql+asyncpg://...` |
| `REDIS_URL` | Redis cache & pub/sub broker | `redis://localhost:6379/0` |
| `SECRET_KEY` | JWT signing secret | `your-secret-key` |

---

## 📄 License

This project is licensed under the MIT License.
