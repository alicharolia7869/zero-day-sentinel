"use client";

import { Brain, CheckCircle2, BarChart3, TrendingUp, Cpu } from "lucide-react";
import { MOCK_MODEL_PERFORMANCE } from "@/lib/mock-data";

export default function ModelsPage() {
  const m = MOCK_MODEL_PERFORMANCE;

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <Brain className="h-6 w-6 text-cyan-400" />
            Machine Learning Engine Benchmarks & ROC-AUC Analysis
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Comparative performance evaluation across unsupervised zero-day anomaly detection algorithms
          </p>
        </div>
      </div>

      {/* Model Performance Comparison Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 font-mono text-xs">
        <div className="p-5 rounded-2xl bg-slate-950 border border-cyan-500/40 space-y-2">
          <span className="text-[10px] text-cyan-400 font-bold uppercase">Primary Isolation Forest</span>
          <p className="text-2xl font-extrabold text-slate-100">{ (m.isolationForest.rocAuc * 100).toFixed(1) }% <span className="text-xs text-slate-500 font-normal">AUC</span></p>
          <div className="pt-2 border-t border-slate-800 space-y-1 text-slate-400">
            <p>Precision: <span className="text-slate-200">{m.isolationForest.precision}</span></p>
            <p>Recall: <span className="text-slate-200">{m.isolationForest.recall}</span></p>
            <p>F1 Score: <span className="text-cyan-400 font-bold">{m.isolationForest.f1Score}</span></p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <span className="text-[10px] text-amber-400 font-bold uppercase">Local Outlier Factor (LOF)</span>
          <p className="text-2xl font-extrabold text-slate-100">{ (m.localOutlierFactor.rocAuc * 100).toFixed(1) }% <span className="text-xs text-slate-500 font-normal">AUC</span></p>
          <div className="pt-2 border-t border-slate-800 space-y-1 text-slate-400">
            <p>Precision: <span className="text-slate-200">{m.localOutlierFactor.precision}</span></p>
            <p>Recall: <span className="text-slate-200">{m.localOutlierFactor.recall}</span></p>
            <p>F1 Score: <span className="text-amber-400 font-bold">{m.localOutlierFactor.f1Score}</span></p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-2">
          <span className="text-[10px] text-slate-400 font-bold uppercase">One-Class SVM</span>
          <p className="text-2xl font-extrabold text-slate-100">{ (m.oneClassSVM.rocAuc * 100).toFixed(1) }% <span className="text-xs text-slate-500 font-normal">AUC</span></p>
          <div className="pt-2 border-t border-slate-800 space-y-1 text-slate-400">
            <p>Precision: <span className="text-slate-200">{m.oneClassSVM.precision}</span></p>
            <p>Recall: <span className="text-slate-200">{m.oneClassSVM.recall}</span></p>
            <p>F1 Score: <span className="text-slate-300 font-bold">{m.oneClassSVM.f1Score}</span></p>
          </div>
        </div>

        <div className="p-5 rounded-2xl bg-slate-950 border border-teal-500/40 space-y-2">
          <span className="text-[10px] text-teal-400 font-bold uppercase">Autoencoder Neural Model</span>
          <p className="text-2xl font-extrabold text-slate-100">{ (m.autoencoder.rocAuc * 100).toFixed(1) }% <span className="text-xs text-slate-500 font-normal">AUC</span></p>
          <div className="pt-2 border-t border-slate-800 space-y-1 text-slate-400">
            <p>Precision: <span className="text-slate-200">{m.autoencoder.precision}</span></p>
            <p>Recall: <span className="text-slate-200">{m.autoencoder.recall}</span></p>
            <p>F1 Score: <span className="text-teal-400 font-bold">{m.autoencoder.f1Score}</span></p>
          </div>
        </div>
      </div>

      {/* Confusion Matrix Section */}
      <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <h3 className="text-sm font-semibold text-slate-200 border-b border-slate-800 pb-3">Isolation Forest Confusion Matrix</h3>

        <div className="max-w-md mx-auto grid grid-cols-2 gap-4 font-mono text-center">
          <div className="p-4 rounded-xl bg-emerald-950/40 border border-emerald-800/80">
            <span className="text-[10px] text-emerald-400 uppercase block">True Positives (Correct Anomalies)</span>
            <span className="text-2xl font-extrabold text-slate-100 mt-1 block">{m.confusionMatrix.truePositives}</span>
          </div>

          <div className="p-4 rounded-xl bg-rose-950/40 border border-rose-800/80">
            <span className="text-[10px] text-rose-400 uppercase block">False Positives (False Alarms)</span>
            <span className="text-2xl font-extrabold text-slate-100 mt-1 block">{m.confusionMatrix.falsePositives}</span>
          </div>

          <div className="p-4 rounded-xl bg-amber-950/40 border border-amber-800/80">
            <span className="text-[10px] text-amber-400 uppercase block">False Negatives (Missed Attacks)</span>
            <span className="text-2xl font-extrabold text-slate-100 mt-1 block">{m.confusionMatrix.falseNegatives}</span>
          </div>

          <div className="p-4 rounded-xl bg-cyan-950/40 border border-cyan-800/80">
            <span className="text-[10px] text-cyan-400 uppercase block">True Negatives (Normal Traffic)</span>
            <span className="text-2xl font-extrabold text-slate-100 mt-1 block">{m.confusionMatrix.trueNegatives}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
