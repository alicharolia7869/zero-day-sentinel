"use client";

import { useAppStore } from "@/lib/store";
import { Shield, Clock, CheckCircle2, User, Plus, MessageSquare, AlertTriangle, ArrowRight } from "lucide-react";
import { useState } from "react";

export default function IncidentsPage() {
  const { incidents, updateIncidentStatus, addIncidentNote } = useAppStore();
  const [selectedIncidentId, setSelectedIncidentId] = useState(incidents[0]?.id || "");
  const [newNote, setNewNote] = useState("");

  const activeIncident = incidents.find((i) => i.id === selectedIncidentId) || incidents[0];

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newNote.trim()) return;
    addIncidentNote(activeIncident.id, "Alex Mercer", newNote);
    setNewNote("");
  };

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Shield className="h-6 w-6 text-rose-400" />
            SOC Incident Investigation & Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Track escalation timelines, perform containment actions, and maintain analyst notes
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident Selector List */}
        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3">Active Incidents Queue</h3>
          <div className="space-y-3">
            {incidents.map((inc) => (
              <div
                key={inc.id}
                onClick={() => setSelectedIncidentId(inc.id)}
                className={`p-4 rounded-xl border cursor-pointer transition-all ${
                  inc.id === activeIncident.id
                    ? "bg-slate-900 border-cyan-500/60 shadow-lg shadow-cyan-950/40"
                    : "bg-slate-950 border-slate-800 hover:border-slate-700"
                }`}
              >
                <div className="flex items-center justify-between text-xs font-mono mb-1">
                  <span className="font-bold text-rose-400">{inc.id}</span>
                  <span className="px-2 py-0.5 rounded bg-slate-800 text-slate-300 text-[10px] uppercase font-bold">
                    {inc.status}
                  </span>
                </div>
                <h4 className="text-xs font-semibold text-slate-200 line-clamp-2">{inc.title}</h4>
                <p className="text-[10px] text-slate-500 mt-2 font-mono">{inc.affectedDevice}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Selected Incident Details & Timeline */}
        <div className="lg:col-span-2 space-y-6">
          {/* Incident Overview Card */}
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-800 pb-4">
              <div>
                <span className="text-xs font-mono text-rose-400 font-bold">{activeIncident.id}</span>
                <h2 className="text-base font-bold text-slate-100 mt-1">{activeIncident.title}</h2>
                <p className="text-xs text-slate-400 mt-1 font-mono">Affected Host: {activeIncident.affectedDevice}</p>
              </div>

              {/* Status Transition Workflow Buttons */}
              <div className="flex flex-wrap items-center gap-2">
                {(["NEW", "INVESTIGATING", "CONTAINED", "RESOLVED"] as const).map((st) => (
                  <button
                    key={st}
                    onClick={() => updateIncidentStatus(activeIncident.id, st)}
                    className={`px-3 py-1.5 rounded-lg text-xs font-bold font-mono transition-all ${
                      activeIncident.status === st
                        ? "bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20"
                        : "bg-slate-900 border border-slate-800 text-slate-400 hover:text-slate-200"
                    }`}
                  >
                    {st}
                  </button>
                ))}
              </div>
            </div>

            {/* Section 12: Interactive Incident Timeline */}
            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-2">
                <Clock className="h-4 w-4 text-cyan-400" />
                Incident Timeline Events
              </h3>

              <div className="relative pl-6 space-y-4 before:absolute before:left-2 before:top-2 before:bottom-2 before:w-0.5 before:bg-slate-800">
                {activeIncident.timeline.map((item, idx) => (
                  <div key={idx} className="relative">
                    <span className={`absolute -left-6 top-1.5 h-3.5 w-3.5 rounded-full border-2 border-slate-950 ${item.severity === "CRITICAL" ? "bg-rose-500" : item.severity === "WARNING" ? "bg-amber-500" : "bg-cyan-500"}`} />
                    <div className="p-3 rounded-xl bg-slate-900/60 border border-slate-800">
                      <div className="flex items-center justify-between text-xs mb-1">
                        <span className="font-semibold text-slate-200">{item.title}</span>
                        <span className="font-mono text-[10px] text-slate-400">{item.timestamp}</span>
                      </div>
                      <p className="text-xs text-slate-400">{item.description}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Analyst Notes Log */}
            <div className="pt-4 border-t border-slate-800 space-y-4">
              <h3 className="text-xs font-mono uppercase text-slate-400 font-semibold flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-cyan-400" />
                Investigation Log Notes ({activeIncident.notes.length})
              </h3>

              <div className="space-y-3">
                {activeIncident.notes.map((n, idx) => (
                  <div key={idx} className="p-3 rounded-xl bg-slate-900 border border-slate-800 text-xs space-y-1">
                    <div className="flex items-center justify-between text-[11px] font-mono">
                      <span className="text-cyan-400 font-bold">{n.analyst}</span>
                      <span className="text-slate-500">{n.timestamp}</span>
                    </div>
                    <p className="text-slate-300 font-sans">{n.note}</p>
                  </div>
                ))}
              </div>

              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  placeholder="Add analyst observation or containment note..."
                  value={newNote}
                  onChange={(e) => setNewNote(e.target.value)}
                  className="flex-1 px-4 py-2 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
                />
                <button
                  type="submit"
                  className="px-4 py-2 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all flex items-center gap-1"
                >
                  <Plus className="h-4 w-4" /> Add Note
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
