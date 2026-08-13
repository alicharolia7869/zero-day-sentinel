"use client";

import { useAppStore } from "@/lib/store";
import { Play, ShieldAlert, Radio, Terminal, AlertTriangle, CheckCircle2 } from "lucide-react";
import { useState } from "react";

export default function SimulationPage() {
  const { triggerSimulation, events } = useAppStore();
  const [logs, setLogs] = useState<string[]>([
    "System ready for synthetic attack scenario injection.",
    "Simulation engine initialized in isolated sandbox mode.",
  ]);

  const handleRunSim = (type: string, title: string) => {
    triggerSimulation(type);
    setLogs((prev) => [
      `[${new Date().toLocaleTimeString()}] Launched synthetic scenario: ${title}`,
      `[${new Date().toLocaleTimeString()}] Generated 850+ synthetic network connection events`,
      `[${new Date().toLocaleTimeString()}] Isolation Forest score threshold exceeded -> Alert dispatched!`,
      ...prev,
    ]);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Play className="h-6 w-6 text-rose-400" />
            Safe Cyberattack Simulation Mode
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Generate synthetic security events to test real-time zero-day detection and alerting pipelines safely
          </p>
        </div>
      </div>

      {/* Simulation Generators Grid */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 hover:border-rose-500/40 transition-all flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 w-fit mb-3">
              <ShieldAlert className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-100">Zero-Day Exfiltration Vector</h3>
            <p className="text-xs text-slate-400 mt-2">
              Injects sudden high-port outbound TCP session bursting 85+ MB payloads outside normal cron maintenance windows.
            </p>
          </div>
          <button
            onClick={() => handleRunSim("exfiltration", "Zero-Day Exfiltration Vector")}
            className="w-full py-2.5 rounded-xl bg-rose-500 hover:bg-rose-400 text-slate-950 font-bold text-xs shadow-lg shadow-rose-500/20 transition-all flex items-center justify-center gap-1.5 mt-4"
          >
            <Play className="h-3.5 w-3.5 fill-current" /> Start Exfiltration Attack
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 hover:border-amber-500/40 transition-all flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-amber-500/10 text-amber-400 w-fit mb-3">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-100">Credential Abuse & Brute-Force</h3>
            <p className="text-xs text-slate-400 mt-2">
              Generates rapid burst of Kerberos TGS ticket requests across internal Domain Controllers.
            </p>
          </div>
          <button
            onClick={() => handleRunSim("credential_abuse", "Credential Abuse Burst")}
            className="w-full py-2.5 rounded-xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold text-xs shadow-lg shadow-amber-500/20 transition-all flex items-center justify-center gap-1.5 mt-4"
          >
            <Play className="h-3.5 w-3.5 fill-current" /> Start Credential Abuse
          </button>
        </div>

        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4 hover:border-cyan-500/40 transition-all flex flex-col justify-between">
          <div>
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit mb-3">
              <Radio className="h-6 w-6" />
            </div>
            <h3 className="text-sm font-bold text-slate-100">High-Speed Port Scan Pattern</h3>
            <p className="text-xs text-slate-400 mt-2">
              Simulates horizontal port scanning across 500+ internal ports in under 5 seconds.
            </p>
          </div>
          <button
            onClick={() => handleRunSim("port_scan", "Port Scan Pattern")}
            className="w-full py-2.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-xs shadow-lg shadow-cyan-500/20 transition-all flex items-center justify-center gap-1.5 mt-4"
          >
            <Play className="h-3.5 w-3.5 fill-current" /> Start Port Scan
          </button>
        </div>
      </div>

      {/* Live Simulation Output Console */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-3 font-mono">
        <div className="flex items-center justify-between border-b border-slate-800 pb-2">
          <span className="text-xs font-semibold text-slate-300 flex items-center gap-2">
            <Terminal className="h-4 w-4 text-cyan-400" />
            Simulation Telemetry Stream Console
          </span>
          <span className="text-[10px] text-emerald-400">● Sandbox Active</span>
        </div>

        <div className="h-48 overflow-y-auto bg-slate-900/80 p-4 rounded-xl text-xs space-y-1.5 border border-slate-800/80 text-cyan-300">
          {logs.map((log, idx) => (
            <p key={idx} className="leading-relaxed">{log}</p>
          ))}
        </div>
      </div>
    </div>
  );
}
