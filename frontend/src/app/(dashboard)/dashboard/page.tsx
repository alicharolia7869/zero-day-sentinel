"use client";

import { useAppStore } from "@/lib/store";
import {
  ShieldAlert, AlertTriangle, Shield, Cpu, Activity,
  Server, Radio, Play, ArrowUpRight, Search, CheckCircle
} from "lucide-react";
import Link from "next/link";
import { useState, useEffect } from "react";
import { ResponsiveContainer, AreaChart, Area, XAxis, YAxis, Tooltip, CartesianGrid } from "recharts";

const chartData = [
  { time: "10:00", anomalies: 12, threats: 2 },
  { time: "11:00", anomalies: 19, threats: 3 },
  { time: "12:00", anomalies: 15, threats: 1 },
  { time: "13:00", anomalies: 47, threats: 12 },
  { time: "14:00", anomalies: 28, threats: 5 },
  { time: "15:00", anomalies: 34, threats: 8 },
];

export default function DashboardPage() {
  const { events, threats, liveStreaming, setLiveStreaming, triggerSimulation } = useAppStore();
  const [filter, setFilter] = useState("ALL");
  const [search, setSearch] = useState("");

  const filteredEvents = events.filter((evt) => {
    if (filter === "ANOMALOUS" && evt.status !== "ANOMALOUS") return false;
    if (filter === "CRITICAL" && evt.riskLevel !== "CRITICAL") return false;
    if (search && !JSON.stringify(evt).toLowerCase().includes(search.toLowerCase())) return false;
    return true;
  });

  return (
    <div className="space-y-6">
      {/* Top Banner & Simulation Launcher */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 p-5 rounded-2xl bg-gradient-to-r from-slate-950 via-slate-900 to-cyan-950/40 border border-slate-800 shadow-2xl">
        <div>
          <div className="flex items-center gap-2">
            <span className="h-2.5 w-2.5 rounded-full bg-emerald-400 animate-pulse" />
            <h1 className="text-xl font-bold text-slate-100">SOC Security Operations Center</h1>
          </div>
          <p className="text-xs text-slate-400 mt-1">
            Real-time behavioral telemetry monitoring & zero-day anomaly detection engine active.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => triggerSimulation("exfiltration")}
            className="px-3.5 py-2 rounded-xl bg-rose-500/10 border border-rose-500/30 text-rose-400 hover:bg-rose-500/20 text-xs font-semibold flex items-center gap-1.5 transition-all"
          >
            <Play className="h-3.5 w-3.5" />
            Simulate Zero-Day Attack
          </button>

          <Link
            href="/detection-engine"
            className="px-3.5 py-2 rounded-xl bg-cyan-500 text-slate-950 hover:bg-cyan-400 text-xs font-bold transition-all flex items-center gap-1.5"
          >
            <Cpu className="h-3.5 w-3.5" />
            Pipeline Inspector
          </Link>
        </div>
      </div>

      {/* Overview Stat Cards Grid (Section 5 Requirement) */}
      <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">System Status</p>
          <p className="text-xs font-bold text-emerald-400 mt-1 flex items-center gap-1">
            <CheckCircle className="h-3 w-3" /> PROTECTED
          </p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">Active Threats</p>
          <p className="text-lg font-bold text-rose-400 mt-0.5">{threats.length}</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">Anomalies</p>
          <p className="text-lg font-bold text-amber-400 mt-0.5">47</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">Critical Incidents</p>
          <p className="text-lg font-bold text-rose-500 mt-0.5">3</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">Devices Monitored</p>
          <p className="text-lg font-bold text-cyan-400 mt-0.5">1,248</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">Avg Risk Score</p>
          <p className="text-lg font-bold text-slate-200 mt-0.5">68.4</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">Accuracy</p>
          <p className="text-lg font-bold text-emerald-400 mt-0.5">96.8%</p>
        </div>

        <div className="p-3.5 rounded-xl bg-slate-950 border border-slate-800/80">
          <p className="text-[10px] font-mono text-slate-500 uppercase">Events / Sec</p>
          <p className="text-lg font-bold text-teal-400 mt-0.5 font-mono">1,420</p>
        </div>
      </div>

      {/* Main Charts & Threat Summary Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Telemetry Anomaly Rate Chart */}
        <div className="lg:col-span-2 p-5 rounded-2xl bg-slate-950 border border-slate-800/80">
          <div className="flex items-center justify-between mb-4">
            <div>
              <h3 className="text-sm font-semibold text-slate-200">Anomaly Frequency & Threat Triggers</h3>
              <p className="text-xs text-slate-500">Unsupervised outlier count vs confirmed critical threat escalations</p>
            </div>
            <span className="text-xs font-mono text-cyan-400 bg-cyan-950/60 px-2.5 py-1 rounded border border-cyan-800/50">
              Isolation Forest + LOF
            </span>
          </div>

          <div className="h-60 w-full">
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={chartData}>
                <defs>
                  <linearGradient id="colorAnomalies" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f59e0b" stopOpacity={0.4} />
                    <stop offset="95%" stopColor="#f59e0b" stopOpacity={0} />
                  </linearGradient>
                  <linearGradient id="colorThreats" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.6} />
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#64748b" fontSize={11} />
                <YAxis stroke="#64748b" fontSize={11} />
                <Tooltip contentStyle={{ backgroundColor: "#0f172a", borderColor: "#334155", borderRadius: "8px", fontSize: "12px" }} />
                <Area type="monotone" dataKey="anomalies" stroke="#f59e0b" fillOpacity={1} fill="url(#colorAnomalies)" name="Anomalies" />
                <Area type="monotone" dataKey="threats" stroke="#f43f5e" fillOpacity={1} fill="url(#colorThreats)" name="Critical Threats" />
              </AreaChart>
            </ResponsiveContainer>
          </div>
        </div>

        {/* Priority Active Threats Panel */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-4">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <h3 className="text-sm font-semibold text-slate-200">Priority Zero-Day Alerts</h3>
            <Link href="/threats" className="text-xs text-cyan-400 hover:underline flex items-center gap-1">
              View All <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="space-y-3">
            {threats.slice(0, 3).map((threat) => (
              <div key={threat.id} className="p-3.5 rounded-xl bg-slate-900/60 border border-slate-800 hover:border-cyan-500/40 transition-all">
                <div className="flex items-center justify-between text-xs mb-1">
                  <span className="font-mono font-bold text-rose-400">{threat.id}</span>
                  <span className="px-2 py-0.5 rounded bg-rose-950 text-rose-300 font-mono text-[10px]">
                    SCORE {threat.anomalyScore}/100
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-slate-200 line-clamp-1">{threat.title}</h4>
                <p className="text-[11px] text-slate-400 mt-1 font-mono">{threat.sourceIp} → {threat.destinationIp}</p>
                <div className="mt-2.5 pt-2 border-t border-slate-800/60 flex items-center justify-between text-[10px] text-slate-500">
                  <span>Device: {threat.device}</span>
                  <Link href={`/threats/${threat.id}`} className="text-cyan-400 font-semibold hover:underline">
                    Inspect XAI Factors →
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Live Threat Telemetry Stream Panel (Section 6 Requirement) */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800/80 space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
          <div className="flex items-center gap-3">
            <div className="relative">
              <Radio className="h-5 w-5 text-emerald-400 animate-pulse" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-sm font-semibold text-slate-200">LIVE MONITORING TELEMETRY STREAM</h3>
                <span className="px-2 py-0.5 rounded-full bg-emerald-950 border border-emerald-800 text-[10px] font-mono font-bold text-emerald-400 animate-pulse">
                  ● STREAM ACTIVE
                </span>
              </div>
              <p className="text-xs text-slate-500">Real-time connection events parsed by unsupervised feature extractor</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <Search className="absolute left-2.5 top-2.5 h-3.5 w-3.5 text-slate-500" />
              <input
                type="text"
                placeholder="Filter IP or device..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="pl-8 pr-3 py-1.5 rounded-lg bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500 w-44"
              />
            </div>

            <div className="flex rounded-lg bg-slate-900 border border-slate-800 p-0.5 text-xs">
              <button
                onClick={() => setFilter("ALL")}
                className={`px-2.5 py-1 rounded-md font-mono transition-colors ${filter === "ALL" ? "bg-slate-800 text-cyan-400" : "text-slate-400"}`}
              >
                ALL
              </button>
              <button
                onClick={() => setFilter("ANOMALOUS")}
                className={`px-2.5 py-1 rounded-md font-mono transition-colors ${filter === "ANOMALOUS" ? "bg-slate-800 text-amber-400" : "text-slate-400"}`}
              >
                ANOMALIES
              </button>
              <button
                onClick={() => setFilter("CRITICAL")}
                className={`px-2.5 py-1 rounded-md font-mono transition-colors ${filter === "CRITICAL" ? "bg-slate-800 text-rose-400" : "text-slate-400"}`}
              >
                CRITICAL
              </button>
            </div>
          </div>
        </div>

        {/* Live Telemetry Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-800 text-[10px] font-mono text-slate-500 uppercase tracking-wider">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">Source IP</th>
                <th className="py-2.5 px-3">Destination IP</th>
                <th className="py-2.5 px-3">Protocol / Port</th>
                <th className="py-2.5 px-3">Device / User</th>
                <th className="py-2.5 px-3">Event Type</th>
                <th className="py-2.5 px-3">Anomaly Score</th>
                <th className="py-2.5 px-3">Risk Level</th>
                <th className="py-2.5 px-3">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 font-mono">
              {filteredEvents.map((evt) => (
                <tr key={evt.id} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-3 text-slate-400 text-[11px] whitespace-nowrap">{evt.timestamp}</td>
                  <td className="py-3 px-3 text-cyan-400 font-semibold">{evt.sourceIp}</td>
                  <td className="py-3 px-3 text-slate-300">{evt.destinationIp}</td>
                  <td className="py-3 px-3 text-slate-400">
                    <span className="text-slate-200">{evt.protocol}</span> / {evt.port}
                  </td>
                  <td className="py-3 px-3 text-slate-300">
                    <div>{evt.device}</div>
                    <div className="text-[10px] text-slate-500">{evt.user}</div>
                  </td>
                  <td className="py-3 px-3 text-slate-200 font-sans">{evt.eventType}</td>
                  <td className="py-3 px-3">
                    <div className="flex items-center gap-2">
                      <div className="w-12 bg-slate-800 h-1.5 rounded-full overflow-hidden">
                        <div
                          className={`h-full rounded-full ${
                            evt.anomalyScore > 80
                              ? "bg-rose-500"
                              : evt.anomalyScore > 50
                              ? "bg-amber-500"
                              : "bg-emerald-500"
                          }`}
                          style={{ width: `${evt.anomalyScore}%` }}
                        />
                      </div>
                      <span className="text-xs font-bold text-slate-200">{(evt.anomalyScore / 100).toFixed(2)}</span>
                    </div>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                        evt.riskLevel === "CRITICAL"
                          ? "bg-rose-950 text-rose-400 border border-rose-800"
                          : evt.riskLevel === "HIGH"
                          ? "bg-amber-950 text-amber-400 border border-amber-800"
                          : "bg-slate-900 text-slate-400"
                      }`}
                    >
                      {evt.riskLevel}
                    </span>
                  </td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[11px] font-bold ${
                        evt.status === "ANOMALOUS" ? "text-rose-400 animate-pulse" : "text-emerald-400"
                      }`}
                    >
                      {evt.status}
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
