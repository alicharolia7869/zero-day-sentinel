"use client";

import { useAppStore } from "@/lib/store";
import { useParams, useRouter } from "next/navigation";
import {
  ShieldAlert, ArrowLeft, Cpu, Activity, Eye, CheckCircle2,
  AlertTriangle, Shield, Terminal, User
} from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ThreatDetailPage() {
  const params = useParams();
  const router = useRouter();
  const { threats } = useAppStore();

  const idStr = Array.isArray(params.id) ? params.id[0] : params.id;
  const threat = threats.find((t) => t.id === idStr) || threats[0];

  const [responseActionExecuted, setResponseActionExecuted] = useState<string | null>(null);

  if (!threat) {
    return (
      <div className="p-12 text-center text-slate-400">
        <p>Threat details not found.</p>
        <Link href="/threats" className="text-cyan-400 underline mt-2 inline-block">Return to Threats</Link>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Top Header */}
      <div className="flex items-center justify-between border-b border-slate-800 pb-4">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-xs font-mono text-slate-400 hover:text-cyan-400 transition-colors"
        >
          <ArrowLeft className="h-4 w-4" /> Back to Threats List
        </button>

        <div className="flex items-center gap-2">
          <span className="text-xs text-slate-500 font-mono">Assigned Analyst:</span>
          <span className="text-xs font-semibold text-cyan-400 font-mono">{threat.assignedAnalyst || "Alex Mercer"}</span>
        </div>
      </div>

      {/* Threat Summary Banner */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div>
            <div className="flex items-center gap-3">
              <span className="text-xl font-bold font-mono text-rose-400">{threat.id}</span>
              <span className="px-3 py-1 rounded bg-rose-950 text-rose-300 border border-rose-800 text-xs font-bold font-mono uppercase">
                {threat.riskLevel} RISK
              </span>
            </div>
            <h1 className="text-lg font-semibold text-slate-100 mt-2">{threat.title}</h1>
          </div>

          {/* Anomaly Gauge Badge */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-center min-w-40">
            <p className="text-[10px] font-mono text-slate-500 uppercase">Anomaly Score</p>
            <p className="text-3xl font-extrabold text-rose-400 font-mono mt-0.5">{threat.anomalyScore}<span className="text-xs text-slate-500">/100</span></p>
            <p className="text-[10px] text-emerald-400 font-mono mt-1">Confidence: {threat.confidenceScore}%</p>
          </div>
        </div>

        {/* Telemetry Key-Value Metadata */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-2 font-mono text-xs">
          <div>
            <span className="text-slate-500 block text-[10px]">SOURCE IP</span>
            <span className="text-cyan-400 font-bold">{threat.sourceIp}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">DESTINATION IP</span>
            <span className="text-slate-200">{threat.destinationIp}</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">PROTOCOL / PORT</span>
            <span className="text-slate-200">{threat.protocol} (Port {threat.port})</span>
          </div>
          <div>
            <span className="text-slate-500 block text-[10px]">TARGET DEVICE</span>
            <span className="text-slate-200">{threat.device} ({threat.user})</span>
          </div>
        </div>
      </div>

      {/* Main Analysis & Explainable AI Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Section 11: Explainable AI (XAI) Panel */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
          <div className="flex items-center gap-3 border-b border-slate-800 pb-4">
            <div className="p-2 rounded-xl bg-cyan-500/10 text-cyan-400">
              <Eye className="h-5 w-5" />
            </div>
            <div>
              <h2 className="text-base font-bold text-slate-100">Why Was This Detected? (Explainable AI)</h2>
              <p className="text-xs text-slate-400">Transparent feature contribution scores computed by the isolation model</p>
            </div>
          </div>

          {/* XAI Factor Progress Bars (Matching Section 11 prompt layout) */}
          <div className="space-y-4">
            {threat.xaiFactors.map((factor, idx) => (
              <div key={idx} className="p-4 rounded-xl bg-slate-900/60 border border-slate-800 space-y-2">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-slate-200">{factor.factor}</span>
                  <span className="font-mono font-bold text-cyan-400">{factor.percentage}%</span>
                </div>
                <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden p-0.5 border border-slate-800">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-cyan-500 to-rose-500 transition-all duration-500"
                    style={{ width: `${factor.percentage}%` }}
                  />
                </div>
                <p className="text-[11px] text-slate-400 font-mono mt-1">{factor.description}</p>
              </div>
            ))}
          </div>

          {/* Detection Explanation text */}
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
            <h4 className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-2">
              <Cpu className="h-4 w-4 text-cyan-400" />
              ML Detection Model Rationale
            </h4>
            <p className="text-xs text-slate-300 leading-relaxed font-sans">{threat.detectionExplanation}</p>
          </div>
        </div>

        {/* Recommended Response & Actions */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
          <div className="border-b border-slate-800 pb-4">
            <h2 className="text-base font-bold text-slate-100 flex items-center gap-2">
              <Shield className="h-5 w-5 text-rose-400" />
              Recommended SOC Response
            </h2>
            <p className="text-xs text-slate-400 mt-1">Automated containment playbooks ready for execution</p>
          </div>

          <div className="space-y-3">
            {threat.recommendedResponse.map((action, idx) => (
              <div key={idx} className="p-3.5 rounded-xl bg-slate-900 border border-slate-800 space-y-2">
                <p className="text-xs text-slate-200">{action}</p>
                <button
                  onClick={() => setResponseActionExecuted(action)}
                  className={`w-full py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
                    responseActionExecuted === action
                      ? "bg-emerald-950 text-emerald-400 border border-emerald-800"
                      : "bg-rose-500/10 text-rose-400 hover:bg-rose-500/20 border border-rose-500/30"
                  }`}
                >
                  {responseActionExecuted === action ? "✓ ACTION EXECUTED" : "EXECUTE CONTAINMENT PLAYBOOK"}
                </button>
              </div>
            ))}
          </div>

          <div className="pt-4 border-t border-slate-800 text-center">
            <Link
              href="/incidents"
              className="px-4 py-2.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all inline-block w-full"
            >
              Open Full Incident Investigation →
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
