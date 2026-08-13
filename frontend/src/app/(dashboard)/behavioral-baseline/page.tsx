"use client";

import { useAppStore } from "@/lib/store";
import { Activity, AlertTriangle, ArrowUpRight, CheckCircle2 } from "lucide-react";
import { MOCK_BASELINES } from "@/lib/mock-data";

export default function BehavioralBaselinePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Activity className="h-6 w-6 text-cyan-400" />
            Behavioral Baseline & Normal Bounds Comparison
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Comparing real-time environment metrics against 90-day learned baseline models
          </p>
        </div>
      </div>

      {/* Baseline Comparison Cards Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {MOCK_BASELINES.map((b, idx) => (
          <div key={idx} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <div>
                <span className="text-[10px] font-mono text-cyan-400 uppercase tracking-wider">{b.category}</span>
                <h3 className="text-sm font-bold text-slate-100 mt-0.5">{b.metric}</h3>
              </div>
              <span
                className={`px-2.5 py-1 rounded text-xs font-bold font-mono ${
                  b.status === "HIGH_ANOMALY"
                    ? "bg-rose-950 text-rose-300 border border-rose-800 animate-pulse"
                    : b.status === "MODERATE_ANOMALY"
                    ? "bg-amber-950 text-amber-300 border border-amber-800"
                    : "bg-emerald-950 text-emerald-300 border border-emerald-800"
                }`}
              >
                {b.status.replace("_", " ")}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-4 font-mono text-xs pt-2">
              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-500 block text-[10px]">HISTORICAL NORMAL BASELINE</span>
                <span className="text-slate-200 font-bold text-sm mt-1 block">{b.normalValue}</span>
              </div>

              <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                <span className="text-slate-500 block text-[10px]">CURRENT REAL-TIME MEASUREMENT</span>
                <span className={`font-bold text-sm mt-1 block ${b.deviationPercentage > 500 ? "text-rose-400" : "text-amber-400"}`}>
                  {b.currentValue}
                </span>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs font-mono">
              <span className="text-slate-400">Deviation Offset:</span>
              <span className={`font-extrabold text-sm ${b.deviationPercentage > 500 ? "text-rose-400" : "text-amber-400"}`}>
                +{b.deviationPercentage}%
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
