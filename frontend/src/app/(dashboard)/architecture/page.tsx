"use client";

import { GitBranch, ArrowRight, Shield, Cpu, Database, Bell, Activity } from "lucide-react";

const architectureNodes = [
  { stage: "User / Network Events", desc: "NetFlow, PCAP, Sysmon, API Egress Logs" },
  { stage: "Data Collection & Stream Ingestion", desc: "Redis Buffer & FastAPI Async Consumers" },
  { stage: "Preprocessing & Data Sanitization", desc: "Pandas/NumPy Imputation & Feature Normalization" },
  { stage: "Feature Engineering Matrix", desc: "54+ Metrics: Frequency, Byte Ratio, Entropy, Port Jitter" },
  { stage: "ML Detection Engine", desc: "Scikit-Learn Isolation Forest, LOF & Autoencoders" },
  { stage: "Behavioral Baseline Engine", desc: "90-Day Normal Distribution & Variance Thresholds" },
  { stage: "Anomaly Scoring & Risk Engine", desc: "Composite 0-100 Scoring Formula" },
  { stage: "Alert Manager & Containment Playbooks", desc: "Incident Automation & Firewall Egress Blocks" },
  { stage: "SOC Dashboard Console", desc: "Next.js 16 Real-Time Telemetry Interface" },
];

export default function ArchitecturePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <GitBranch className="h-6 w-6 text-cyan-400" />
            End-to-End System Architecture Topology
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Data flow diagram showing telemetry ingestion, ML processing, scoring, and dashboard integration
          </p>
        </div>
      </div>

      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 max-w-3xl mx-auto">
        {architectureNodes.map((node, idx) => (
          <div key={idx} className="space-y-2">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex items-center justify-between">
              <div className="flex items-center gap-3">
                <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 font-bold font-mono text-xs border border-cyan-500/30">
                  {idx + 1}
                </span>
                <div>
                  <h3 className="text-xs font-bold text-slate-100">{node.stage}</h3>
                  <p className="text-[11px] text-slate-400 font-mono mt-0.5">{node.desc}</p>
                </div>
              </div>
              <span className="text-[10px] font-mono text-emerald-400">● ACTIVE</span>
            </div>

            {idx < architectureNodes.length - 1 && (
              <div className="flex justify-center py-1">
                <ArrowRight className="h-4 w-4 text-cyan-400 transform rotate-90" />
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
