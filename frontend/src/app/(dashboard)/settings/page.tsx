"use client";

import { Settings, Save, Sliders, Shield, Key, Bell } from "lucide-react";
import { useState } from "react";

export default function SettingsPage() {
  const [sensitivity, setSensitivity] = useState("HIGH");
  const [threshold, setThreshold] = useState(75);
  const [model, setModel] = useState("Isolation Forest");
  const [saved, setSaved] = useState(false);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Settings className="h-6 w-6 text-cyan-400" />
            Detection Engine & Platform Configuration
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Tune anomaly sensitivity, model selection, retraining intervals, and API secrets
          </p>
        </div>
      </div>

      {saved && (
        <div className="p-4 rounded-xl bg-emerald-950 border border-emerald-800 text-emerald-400 text-xs font-mono">
          ✓ Configuration settings saved successfully.
        </div>
      )}

      <form onSubmit={handleSave} className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-6 max-w-2xl">
        <div className="space-y-4">
          <h3 className="text-xs font-mono uppercase text-slate-400 font-semibold border-b border-slate-800 pb-2">Detection Engine Tuning</h3>

          <div>
            <label className="block text-xs text-slate-300 font-medium mb-1">Anomaly Detection Model Selection</label>
            <select
              value={model}
              onChange={(e) => setModel(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 font-mono focus:border-cyan-500"
            >
              <option value="Isolation Forest">Isolation Forest (Recommended Primary)</option>
              <option value="Local Outlier Factor">Local Outlier Factor (LOF)</option>
              <option value="One-Class SVM">One-Class SVM</option>
              <option value="Autoencoder">Autoencoder Deep Neural Model</option>
            </select>
          </div>

          <div>
            <label className="block text-xs text-slate-300 font-medium mb-1">Detection Sensitivity</label>
            <select
              value={sensitivity}
              onChange={(e) => setSensitivity(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 font-mono focus:border-cyan-500"
            >
              <option value="HIGH">High (Aggressive - Lowest FPR Tolerance)</option>
              <option value="MEDIUM">Medium (Balanced Operational SOC)</option>
              <option value="LOW">Low (Conservative - High Threshold Only)</option>
            </select>
          </div>

          <div>
            <div className="flex justify-between text-xs font-mono mb-1">
              <span className="text-slate-300">Alert Trigger Score Threshold:</span>
              <span className="text-cyan-400 font-bold">{threshold} / 100</span>
            </div>
            <input
              type="range"
              min="50"
              max="95"
              value={threshold}
              onChange={(e) => setThreshold(Number(e.target.value))}
              className="w-full accent-cyan-500 cursor-pointer"
            />
          </div>
        </div>

        <div className="space-y-4 pt-4 border-t border-slate-800">
          <h3 className="text-xs font-mono uppercase text-slate-400 font-semibold border-b border-slate-800 pb-2">API Configuration</h3>
          <div>
            <label className="block text-xs text-slate-300 font-medium mb-1">FastAPI Backend Secret Key</label>
            <input
              type="password"
              defaultValue="sentinel-prod-secret-key-99201"
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-xs text-slate-100 font-mono focus:border-cyan-500"
            />
          </div>
        </div>

        <button
          type="submit"
          className="px-6 py-3 rounded-xl bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all flex items-center gap-2"
        >
          <Save className="h-4 w-4" /> Save Settings
        </button>
      </form>
    </div>
  );
}
