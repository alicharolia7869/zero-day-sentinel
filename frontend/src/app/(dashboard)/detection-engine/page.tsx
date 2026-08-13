"use client";

import { Cpu, ArrowRight, CheckCircle2, ShieldAlert, Activity, RefreshCw } from "lucide-react";

const pipelineStages = [
  { step: 1, title: "Raw Events Ingestion", status: "ONLINE", latency: "1.2ms", detail: "Ingesting NetFlow, sysmon, and API gateway telemetry logs." },
  { step: 2, title: "Data Preprocessing", status: "ONLINE", latency: "0.8ms", detail: "Normalization, missing field handling, and IP/port sanitization." },
  { step: 3, title: "Feature Extraction", status: "ONLINE", latency: "2.1ms", detail: "Extracting connection rates, byte entropy, port diversity, and timing." },
  { step: 4, title: "Behavioral Baseline", status: "ONLINE", latency: "1.5ms", detail: "Evaluating against learned 90-day normal traffic bounds." },
  { step: 5, title: "Anomaly Detection", status: "ONLINE", latency: "3.4ms", detail: "Executing Isolation Forest and Local Outlier Factor models." },
  { step: 6, title: "Risk Scoring", status: "ONLINE", latency: "0.5ms", detail: "Computing composite 0-100 score normalized by impact vectors." },
  { step: 7, title: "Attack Analysis (XAI)", status: "ONLINE", latency: "1.9ms", detail: "Generating transparent factor attribution bars (e.g. +846% burst)." },
  { step: 8, title: "Security Alert Escalation", status: "ONLINE", latency: "0.4ms", detail: "Dispatching alerts to SOC console, SIEM, and containment playbooks." },
];

export default function DetectionEnginePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Cpu className="h-6 w-6 text-cyan-400" />
            Zero-Day Detection Engine Pipeline Inspector
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            End-to-end real-time processing pipeline status and stage-by-stage latency analysis
          </p>
        </div>
      </div>

      {/* Pipeline Stages Vertical Flow */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
        <h2 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3">Active Pipeline Pipeline Sequence</h2>

        <div className="space-y-4">
          {pipelineStages.map((stage, idx) => (
            <div key={stage.step} className="p-4 rounded-xl bg-slate-900 border border-slate-800 flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-cyan-500/40 transition-all">
              <div className="flex items-center gap-4">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-bold font-mono text-sm">
                  0{stage.step}
                </div>
                <div>
                  <h3 className="text-sm font-bold text-slate-100">{stage.title}</h3>
                  <p className="text-xs text-slate-400 mt-0.5">{stage.detail}</p>
                </div>
              </div>

              <div className="flex items-center gap-4 border-t md:border-t-0 border-slate-800 pt-2 md:pt-0">
                <span className="text-xs font-mono text-slate-500">Latency: <span className="text-cyan-400">{stage.latency}</span></span>
                <span className="px-2.5 py-1 rounded bg-emerald-950 border border-emerald-800 text-[10px] font-mono font-bold text-emerald-400">
                  ● {stage.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
