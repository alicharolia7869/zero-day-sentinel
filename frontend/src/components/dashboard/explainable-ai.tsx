"use client";

import { cn, getRiskBarColor } from "@/lib/utils";

interface FactorBarProps {
  factor: string;
  contribution: number;
}

export function FactorBar({ factor, contribution }: FactorBarProps) {
  return (
    <div className="space-y-1">
      <div className="flex justify-between text-sm">
        <span className="text-slate-300">{factor}</span>
        <span className="text-cyan-400 font-mono">{contribution.toFixed(0)}%</span>
      </div>
      <div className="h-2 rounded-full bg-slate-800 overflow-hidden">
        <div
          className={cn("h-full rounded-full transition-all duration-700", getRiskBarColor(contribution > 80 ? "critical" : contribution > 60 ? "high" : "medium"))}
          style={{ width: `${Math.min(contribution, 100)}%` }}
        />
      </div>
    </div>
  );
}

export function ExplainableAI({ factors }: { factors: { factor: string; contribution: number }[] }) {
  if (!factors?.length) {
    return (
      <div className="text-center py-8 text-slate-500">
        No detection factors available for this event.
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-400">Detection Factors</h3>
      {factors.map((f) => (
        <FactorBar key={f.factor} factor={f.factor} contribution={f.contribution} />
      ))}
    </div>
  );
}
