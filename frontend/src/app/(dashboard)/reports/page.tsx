"use client";

import { FileText, Download, CheckCircle2, ShieldAlert, Calendar } from "lucide-react";
import { useState } from "react";

export default function ReportsPage() {
  const [downloadSuccess, setDownloadSuccess] = useState<string | null>(null);

  const handleExport = (format: "PDF" | "CSV") => {
    setDownloadSuccess(`Security_Report_Daily_2026-08-13.${format.toLowerCase()}`);
    setTimeout(() => setDownloadSuccess(null), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <FileText className="h-6 w-6 text-cyan-400" />
            Executive Daily Security Reports Generator
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Automated SOC summary reports compiling events, anomalies, threat rankings, and recommendations
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleExport("PDF")}
            className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all flex items-center gap-1.5"
          >
            <Download className="h-3.5 w-3.5" /> Export PDF Summary
          </button>
          <button
            onClick={() => handleExport("CSV")}
            className="px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-semibold text-xs hover:bg-slate-800 transition-all flex items-center gap-1.5"
          >
            <Download className="h-3.5 w-3.5" /> Export Raw CSV
          </button>
        </div>
      </div>

      {downloadSuccess && (
        <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-mono flex items-center gap-2">
          <CheckCircle2 className="h-4 w-4" /> Downloaded file: {downloadSuccess}
        </div>
      )}

      {/* Report Preview Document */}
      <div className="p-8 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
        <div className="flex items-center justify-between border-b border-slate-800 pb-4">
          <div>
            <span className="text-[10px] font-mono text-cyan-400 uppercase">CONFIDENTIAL SOC EXECUTIVE REPORT</span>
            <h2 className="text-lg font-bold text-slate-100 mt-1">Daily Threat Detection & Anomaly Audit</h2>
          </div>
          <div className="text-right font-mono text-xs text-slate-400">
            <p>Generated: 2026-08-13 14:00 UTC</p>
            <p className="text-cyan-400 font-bold">Scope: Enterprise VLAN #01-04</p>
          </div>
        </div>

        <div className="grid grid-cols-4 gap-4 font-mono text-xs">
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px]">TOTAL EVENTS</span>
            <span className="text-slate-100 font-bold text-base block mt-1">1,420,890</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px]">TOTAL ANOMALIES</span>
            <span className="text-amber-400 font-bold text-base block mt-1">47</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px]">CRITICAL THREATS</span>
            <span className="text-rose-400 font-bold text-base block mt-1">3</span>
          </div>
          <div className="p-3.5 rounded-xl bg-slate-900 border border-slate-800">
            <span className="text-slate-500 text-[10px]">ACCURACY RATE</span>
            <span className="text-emerald-400 font-bold text-base block mt-1">96.8%</span>
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <h3 className="text-xs font-mono uppercase text-slate-400 font-semibold">Highest-Risk Incident Summary</h3>
          <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-2">
            <div className="flex justify-between font-mono">
              <span className="text-rose-400 font-bold">ZD-2026-00128</span>
              <span className="text-slate-400">Score 96/100 • Critical</span>
            </div>
            <p className="text-slate-200">Zero-Day Exfiltration Vector via High-Port HTTPS Tunnel targeting DB-PROD-PRIMARY (192.168.1.24).</p>
            <p className="text-slate-400 font-mono text-[11px]">Recommended Containment: Isolated host VLAN and blocked destination subnet 185.220.101.0/24.</p>
          </div>
        </div>
      </div>
    </div>
  );
}
