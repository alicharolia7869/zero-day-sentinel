"use client";

import { useAppStore } from "@/lib/store";
import { ShieldAlert, Search, Filter, ArrowUpRight, Cpu } from "lucide-react";
import Link from "next/link";
import { useState } from "react";

export default function ThreatsPage() {
  const { threats } = useAppStore();
  const [search, setSearch] = useState("");
  const [severityFilter, setSeverityFilter] = useState("ALL");

  const filteredThreats = threats.filter((t) => {
    if (severityFilter !== "ALL" && t.riskLevel !== severityFilter) return false;
    if (search && !JSON.stringify(t).toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <ShieldAlert className="h-6 w-6 text-rose-400" />
            Zero-Day Threat Detections
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Behavior-based threat candidates flagged by multi-dimensional anomaly scores
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search threat ID, IP, or host..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 w-64"
            />
          </div>

          <select
            value={severityFilter}
            onChange={(e) => setSeverityFilter(e.target.value)}
            className="px-3 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
          >
            <option value="ALL">All Severities</option>
            <option value="CRITICAL">Critical Only</option>
            <option value="HIGH">High Risk</option>
            <option value="MEDIUM">Medium Risk</option>
          </select>
        </div>
      </div>

      {/* Threats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredThreats.map((threat) => (
          <div key={threat.id} className="p-5 rounded-2xl bg-slate-950 border border-slate-800 hover:border-cyan-500/40 transition-all space-y-4 flex flex-col justify-between">
            <div>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <span className="font-mono font-bold text-rose-400 text-sm">{threat.id}</span>
                <span
                  className={`px-2.5 py-1 rounded text-xs font-bold font-mono ${
                    threat.riskLevel === "CRITICAL"
                      ? "bg-rose-950 text-rose-300 border border-rose-800"
                      : "bg-amber-950 text-amber-300 border border-amber-800"
                  }`}
                >
                  {threat.riskLevel} • {threat.anomalyScore}/100
                </span>
              </div>

              <h3 className="text-sm font-semibold text-slate-100 mt-3 line-clamp-2">{threat.title}</h3>
              <p className="text-xs text-slate-400 mt-2 font-mono">
                {threat.sourceIp} → {threat.destinationIp}
              </p>

              {/* Explainable AI Top Factors Teaser */}
              <div className="mt-4 pt-3 border-t border-slate-800/80 space-y-2">
                <p className="text-[10px] font-mono text-slate-500 uppercase">Top XAI Factors</p>
                {threat.xaiFactors.slice(0, 2).map((factor, idx) => (
                  <div key={idx} className="space-y-1">
                    <div className="flex justify-between text-[11px]">
                      <span className="text-slate-300">{factor.factor}</span>
                      <span className="text-cyan-400 font-mono font-bold">{factor.percentage}%</span>
                    </div>
                    <div className="w-full bg-slate-900 h-1 rounded-full overflow-hidden">
                      <div className="bg-cyan-500 h-full rounded-full" style={{ width: `${factor.percentage}%` }} />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800/80 flex items-center justify-between text-xs">
              <span className="text-slate-500 font-mono text-[11px]">{threat.timestamp}</span>
              <Link
                href={`/threats/${threat.id}`}
                className="px-3 py-1.5 rounded-lg bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 font-semibold hover:bg-cyan-500/20 transition-all flex items-center gap-1"
              >
                Inspect Threat & XAI <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
