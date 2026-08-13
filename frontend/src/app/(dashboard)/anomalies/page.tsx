"use client";

import { useAppStore } from "@/lib/store";
import { AlertTriangle, Filter, Search, RefreshCw } from "lucide-react";
import { useState } from "react";

export default function AnomaliesPage() {
  const { events } = useAppStore();
  const [minScore, setMinScore] = useState(30);
  const [search, setSearch] = useState("");

  const anomalousEvents = events.filter((e) => e.anomalyScore >= minScore && (search === "" || JSON.stringify(e).toLowerCase().includes(search.toLowerCase())));

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 p-5 rounded-2xl bg-slate-950 border border-slate-800">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-amber-400" />
            Behavioral Anomaly Engine Stream
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Raw events scoring above baseline tolerance threshold (Isolation Forest + LOF)
          </p>
        </div>

        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 px-3 py-1.5 rounded-xl">
            <span className="text-xs text-slate-400 font-mono">Min Anomaly Score:</span>
            <span className="text-xs font-bold text-cyan-400 font-mono w-6">{minScore}</span>
            <input
              type="range"
              min="0"
              max="90"
              value={minScore}
              onChange={(e) => setMinScore(Number(e.target.value))}
              className="w-24 accent-cyan-500 cursor-pointer"
            />
          </div>

          <div className="relative">
            <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
            <input
              type="text"
              placeholder="Search IP, port, device..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="pl-9 pr-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 w-52"
            />
          </div>
        </div>
      </div>

      {/* Anomalies Table */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <span className="text-xs font-mono text-slate-400">Showing {anomalousEvents.length} detected anomaly records</span>
          <span className="text-xs font-mono text-emerald-400">● Model Online (v2.4)</span>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 text-[10px] uppercase">
                <th className="py-2.5 px-3">Event ID</th>
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Source → Target</th>
                <th className="py-2.5 px-3">Protocol</th>
                <th className="py-2.5 px-3">Device / User</th>
                <th className="py-2.5 px-3">Bytes Transferred</th>
                <th className="py-2.5 px-3">Anomaly Score</th>
                <th className="py-2.5 px-3">Risk Category</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60">
              {anomalousEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-3 text-cyan-400 font-bold">{evt.id}</td>
                  <td className="py-3 px-3 text-slate-400 text-[11px]">{evt.timestamp}</td>
                  <td className="py-3 px-3">
                    <span className="text-slate-200">{evt.sourceIp}</span>
                    <span className="text-slate-500 mx-1">→</span>
                    <span className="text-cyan-400">{evt.destinationIp}</span>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{evt.protocol}:{evt.port}</td>
                  <td className="py-3 px-3">
                    <div className="text-slate-200">{evt.device}</div>
                    <div className="text-[10px] text-slate-500">{evt.user}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-300">{(evt.bytesTransferred / 1024).toFixed(1)} KB</td>
                  <td className="py-3 px-3">
                    <span className={`font-bold ${evt.anomalyScore > 80 ? "text-rose-400" : evt.anomalyScore > 50 ? "text-amber-400" : "text-emerald-400"}`}>
                      {evt.anomalyScore} / 100
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold ${evt.riskLevel === "CRITICAL" ? "bg-rose-950 text-rose-300 border border-rose-800" : "bg-amber-950 text-amber-300 border border-amber-800"}`}>
                      {evt.riskLevel}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
