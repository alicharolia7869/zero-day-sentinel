"use client";

import { Database, Upload, Download, CheckCircle2, FileText, Cpu, AlertTriangle } from "lucide-react";
import { useState } from "react";

export default function DatasetsPage() {
  const [uploadedFile, setUploadedFile] = useState<string | null>(null);
  const [processingState, setProcessingState] = useState<"IDLE" | "PROCESSING" | "DONE">("IDLE");

  const handleSimulatedUpload = () => {
    setUploadedFile("network_telemetry_batch_2026.csv");
    setProcessingState("PROCESSING");
    setTimeout(() => {
      setProcessingState("DONE");
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Database className="h-6 w-6 text-cyan-400" />
            Cybersecurity Dataset Upload & Processing
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Ingest raw CSV / JSON network datasets for offline feature engineering and anomaly evaluation
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Dataset Upload Drag & Drop Area */}
        <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
          <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3">Upload Telemetry File</h3>

          <div
            onClick={handleSimulatedUpload}
            className="border-2 border-dashed border-slate-800 hover:border-cyan-500/60 bg-slate-900/50 rounded-2xl p-8 text-center cursor-pointer transition-all space-y-3"
          >
            <div className="p-3 rounded-full bg-cyan-500/10 text-cyan-400 w-fit mx-auto">
              <Upload className="h-6 w-6" />
            </div>
            <div>
              <p className="text-xs font-semibold text-slate-200">Click to upload or drag CSV/JSON file</p>
              <p className="text-[10px] text-slate-500 mt-1">Supports NetFlow, Sysmon, and Firewall PCAP CSV exports</p>
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800/80">
            <p className="text-[10px] font-mono text-slate-500 uppercase mb-2">Sample Telemetry Datasets</p>
            <button
              onClick={handleSimulatedUpload}
              className="w-full py-2 rounded-xl bg-slate-900 border border-slate-800 hover:border-cyan-500/40 text-xs font-mono text-cyan-400 flex items-center justify-center gap-2 transition-all"
            >
              <Download className="h-3.5 w-3.5" /> Download Sample Dataset (2.4 MB)
            </button>
          </div>
        </div>

        {/* Dataset Validation & Anomaly Results */}
        <div className="lg:col-span-2 p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6">
          <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3">Dataset Preprocessing Pipeline Status</h3>

          {processingState === "IDLE" && (
            <div className="p-12 text-center text-slate-500 text-xs font-mono">
              Upload a dataset or select the sample dataset to execute batch anomaly evaluation.
            </div>
          )}

          {processingState === "PROCESSING" && (
            <div className="p-12 text-center text-cyan-400 text-xs font-mono space-y-3">
              <Cpu className="h-8 w-8 animate-spin mx-auto text-cyan-400" />
              <p>Executing Feature Extraction & Isolation Forest Anomaly Scoring...</p>
            </div>
          )}

          {processingState === "DONE" && (
            <div className="space-y-4">
              {/* Validation Metrics */}
              <div className="grid grid-cols-4 gap-3 font-mono text-xs">
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">TOTAL ROWS</span>
                  <span className="text-slate-200 font-bold text-sm">14,890</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">MISSING VALUES</span>
                  <span className="text-emerald-400 font-bold text-sm">0 (Clean)</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">FEATURES EXTRACTED</span>
                  <span className="text-cyan-400 font-bold text-sm">24 Variables</span>
                </div>
                <div className="p-3 rounded-xl bg-slate-900 border border-slate-800">
                  <span className="text-slate-500 block text-[10px]">ANOMALIES FLAGGED</span>
                  <span className="text-rose-400 font-bold text-sm">18 Outliers</span>
                </div>
              </div>

              {/* Dataset Preview Table */}
              <div className="space-y-2">
                <p className="text-xs font-mono text-slate-400 uppercase">Dataset Preview & Evaluation Output</p>
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-xs font-mono">
                    <thead>
                      <tr className="border-b border-slate-800 text-slate-500 text-[10px] uppercase">
                        <th className="py-2 px-2">Row</th>
                        <th className="py-2 px-2">Source IP</th>
                        <th className="py-2 px-2">Target IP</th>
                        <th className="py-2 px-2">Bytes</th>
                        <th className="py-2 px-2">Anomaly Score</th>
                        <th className="py-2 px-2">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-800/60 text-slate-300">
                      <tr>
                        <td className="py-2 px-2">#001</td>
                        <td className="py-2 px-2 font-bold text-cyan-400">192.168.1.24</td>
                        <td className="py-2 px-2">185.220.101.5</td>
                        <td className="py-2 px-2">48.5 MB</td>
                        <td className="py-2 px-2 text-rose-400 font-bold">0.96 / 1.0</td>
                        <td className="py-2 px-2 text-rose-400 font-bold">ANOMALOUS</td>
                      </tr>
                      <tr>
                        <td className="py-2 px-2">#002</td>
                        <td className="py-2 px-2">192.168.1.104</td>
                        <td className="py-2 px-2">10.0.0.45</td>
                        <td className="py-2 px-2">14.2 KB</td>
                        <td className="py-2 px-2 text-emerald-400">0.12 / 1.0</td>
                        <td className="py-2 px-2 text-emerald-400">NORMAL</td>
                      </tr>
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
