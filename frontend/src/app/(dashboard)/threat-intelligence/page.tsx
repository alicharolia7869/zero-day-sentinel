"use client";

import { Globe, ShieldAlert, AlertTriangle, Eye, CheckCircle2 } from "lucide-react";

const threatIntelItems = [
  { indicator: "185.220.101.5", type: "IP Address", threatScore: 98, category: "Behavioral Exfiltration Target", count: 1420 },
  { indicator: "45.154.255.12", type: "IP Address", threatScore: 88, category: "Periodic Reverse Shell Beaconing", count: 310 },
  { indicator: "svc_backup", type: "Service Account", threatScore: 94, category: "Temporal Off-Hours Invocation", count: 18 },
  { indicator: "DB-PROD-PRIMARY", type: "Internal Host", threatScore: 96, category: "Outbound Payload Anomaly", count: 4 },
];

export default function ThreatIntelligencePage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Globe className="h-6 w-6 text-cyan-400" />
            Behavior-Based Threat Intelligence Feed
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Dynamic behavioral indicators generated locally by internal anomaly scoring models (independent of external static feeds)
          </p>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3">Active Behavioral Threat Indicators</h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 text-[10px] uppercase">
                <th className="py-2.5 px-3">Indicator / Entity</th>
                <th className="py-2.5 px-3">Type</th>
                <th className="py-2.5 px-3">Behavioral Threat Category</th>
                <th className="py-2.5 px-3">Anomaly Score</th>
                <th className="py-2.5 px-3">Telemetry Count</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {threatIntelItems.map((item, idx) => (
                <tr key={idx} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-3 text-cyan-400 font-bold">{item.indicator}</td>
                  <td className="py-3 px-3 text-slate-400">{item.type}</td>
                  <td className="py-3 px-3 text-slate-200 font-sans">{item.category}</td>
                  <td className="py-3 px-3">
                    <span className="text-rose-400 font-bold">{item.threatScore} / 100</span>
                  </td>
                  <td className="py-3 px-3 text-slate-400">{item.count} events</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
