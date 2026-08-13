"use client";

import { Network, Server, User, Globe, AlertTriangle, ShieldCheck, Cpu } from "lucide-react";
import { useState } from "react";

interface NodeItem {
  id: string;
  label: string;
  type: "USER" | "DEVICE" | "INTERNAL" | "EXTERNAL";
  ip?: string;
  status: "SECURE" | "COMPROMISED" | "SUSPICIOUS";
  anomalyScore?: number;
  connections: string[];
}

const networkNodes: NodeItem[] = [
  { id: "usr-1", label: "svc_backup (Service Account)", type: "USER", status: "SUSPICIOUS", connections: ["dev-1"] },
  { id: "usr-2", label: "j.doe (Analyst)", type: "USER", status: "SECURE", connections: ["dev-2"] },
  { id: "dev-1", label: "DB-PROD-PRIMARY", type: "DEVICE", ip: "192.168.1.24", status: "COMPROMISED", anomalyScore: 96, connections: ["ext-1"] },
  { id: "dev-2", label: "WS-ANALYST-04", type: "DEVICE", ip: "192.168.1.104", status: "SECURE", anomalyScore: 12, connections: ["int-1"] },
  { id: "int-1", label: "Core API Gateway", type: "INTERNAL", ip: "10.0.0.8", status: "SECURE", connections: [] },
  { id: "ext-1", label: "Unknown Egress Host (185.220.101.5)", type: "EXTERNAL", ip: "185.220.101.5", status: "COMPROMISED", anomalyScore: 98, connections: [] },
];

export default function NetworkGraphPage() {
  const [selectedNode, setSelectedNode] = useState<NodeItem>(networkNodes[2]);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Network className="h-6 w-6 text-cyan-400" />
            Interactive Telemetry Network Topology Graph
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Visual connection paths: User Accounts → Endpoint Devices → Internal Servers → External Egress Destinations
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Network Graph Visual Canvas */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6 min-h-[500px] flex flex-col justify-between">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3 text-xs font-mono text-slate-400">
            <span>● 4 Hierarchy Layers Monitored</span>
            <span className="text-rose-400 font-bold">▲ 1 Critical Path Compromised</span>
          </div>

          {/* Interactive Topology Graph Rows */}
          <div className="grid grid-cols-4 gap-4 items-center py-8">
            {/* Column 1: Users */}
            <div className="space-y-6 text-center">
              <p className="text-[10px] font-mono text-slate-500 uppercase">1. Users</p>
              {networkNodes.filter((n) => n.type === "USER").map((node) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    node.status === "COMPROMISED" || node.status === "SUSPICIOUS"
                      ? "bg-rose-950/40 border-rose-500/80 shadow-lg shadow-rose-950/50 animate-pulse"
                      : "bg-slate-900 border-slate-800"
                  } ${selectedNode.id === node.id ? "ring-2 ring-cyan-500" : ""}`}
                >
                  <User className={`h-5 w-5 mx-auto mb-1 ${node.status === "SUSPICIOUS" ? "text-amber-400" : "text-slate-400"}`} />
                  <p className="text-xs font-semibold text-slate-200 line-clamp-1">{node.label}</p>
                </div>
              ))}
            </div>

            {/* Column 2: Devices */}
            <div className="space-y-6 text-center">
              <p className="text-[10px] font-mono text-slate-500 uppercase">2. Devices</p>
              {networkNodes.filter((n) => n.type === "DEVICE").map((node) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    node.status === "COMPROMISED"
                      ? "bg-rose-950/60 border-rose-500 shadow-xl shadow-rose-900/40"
                      : "bg-slate-900 border-slate-800"
                  } ${selectedNode.id === node.id ? "ring-2 ring-cyan-500" : ""}`}
                >
                  <Server className={`h-5 w-5 mx-auto mb-1 ${node.status === "COMPROMISED" ? "text-rose-400" : "text-slate-400"}`} />
                  <p className="text-xs font-semibold text-slate-200 line-clamp-1">{node.label}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{node.ip}</p>
                </div>
              ))}
            </div>

            {/* Column 3: Internal Systems */}
            <div className="space-y-6 text-center">
              <p className="text-[10px] font-mono text-slate-500 uppercase">3. Internal Systems</p>
              {networkNodes.filter((n) => n.type === "INTERNAL").map((node) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all bg-slate-900 border-slate-800 ${
                    selectedNode.id === node.id ? "ring-2 ring-cyan-500" : ""
                  }`}
                >
                  <Cpu className="h-5 w-5 mx-auto mb-1 text-cyan-400" />
                  <p className="text-xs font-semibold text-slate-200 line-clamp-1">{node.label}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{node.ip}</p>
                </div>
              ))}
            </div>

            {/* Column 4: External Targets */}
            <div className="space-y-6 text-center">
              <p className="text-[10px] font-mono text-slate-500 uppercase">4. External Target</p>
              {networkNodes.filter((n) => n.type === "EXTERNAL").map((node) => (
                <div
                  key={node.id}
                  onClick={() => setSelectedNode(node)}
                  className={`p-3 rounded-xl border cursor-pointer transition-all ${
                    node.status === "COMPROMISED"
                      ? "bg-rose-950 border-rose-500 shadow-xl shadow-rose-900/60 animate-pulse"
                      : "bg-slate-900 border-slate-800"
                  } ${selectedNode.id === node.id ? "ring-2 ring-cyan-500" : ""}`}
                >
                  <Globe className={`h-5 w-5 mx-auto mb-1 ${node.status === "COMPROMISED" ? "text-rose-400" : "text-slate-400"}`} />
                  <p className="text-xs font-semibold text-slate-200 line-clamp-1">{node.label}</p>
                  <p className="text-[10px] text-slate-400 font-mono">{node.ip}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs font-mono text-slate-400 flex items-center justify-between">
            <span>Highlighted Path: svc_backup → DB-PROD-PRIMARY → 185.220.101.5</span>
            <span className="text-rose-400 font-bold">ZERO-DAY ANOMALOUS VECTOR</span>
          </div>
        </div>

        {/* Selected Node Details Sidebar */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3">Node Telemetry Inspector</h3>

          {selectedNode ? (
            <div className="space-y-4 font-mono text-xs">
              <div>
                <span className="text-slate-500 block text-[10px]">NODE IDENTIFIER</span>
                <span className="text-slate-100 font-bold text-sm">{selectedNode.label}</span>
              </div>

              <div>
                <span className="text-slate-500 block text-[10px]">NODE TYPE</span>
                <span className="text-cyan-400 uppercase font-semibold">{selectedNode.type}</span>
              </div>

              {selectedNode.ip && (
                <div>
                  <span className="text-slate-500 block text-[10px]">IP ADDRESS</span>
                  <span className="text-slate-200">{selectedNode.ip}</span>
                </div>
              )}

              <div>
                <span className="text-slate-500 block text-[10px]">SECURITY STATUS</span>
                <span
                  className={`px-2 py-0.5 rounded text-[10px] font-bold ${
                    selectedNode.status === "COMPROMISED"
                      ? "bg-rose-950 text-rose-300 border border-rose-800"
                      : selectedNode.status === "SUSPICIOUS"
                      ? "bg-amber-950 text-amber-300 border border-amber-800"
                      : "bg-emerald-950 text-emerald-300 border border-emerald-800"
                  }`}
                >
                  {selectedNode.status}
                </span>
              </div>

              {selectedNode.anomalyScore && (
                <div>
                  <span className="text-slate-500 block text-[10px]">LOCAL ANOMALY SCORE</span>
                  <span className="text-rose-400 font-bold text-base">{selectedNode.anomalyScore} / 100</span>
                </div>
              )}
            </div>
          ) : (
            <p className="text-xs text-slate-500">Click any graph node to inspect details.</p>
          )}
        </div>
      </div>
    </div>
  );
}
