import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatRiskLevel(level: string): string {
  return level.charAt(0).toUpperCase() + level.slice(1);
}

export function getRiskColor(level: string): string {
  switch (level?.toLowerCase()) {
    case "critical": return "text-red-400 bg-red-500/10 border-red-500/30";
    case "high": return "text-orange-400 bg-orange-500/10 border-orange-500/30";
    case "medium": return "text-yellow-400 bg-yellow-500/10 border-yellow-500/30";
    case "low": return "text-green-400 bg-green-500/10 border-green-500/30";
    default: return "text-slate-400 bg-slate-500/10 border-slate-500/30";
  }
}

export function getRiskBarColor(level: string): string {
  switch (level?.toLowerCase()) {
    case "critical": return "bg-red-500";
    case "high": return "bg-orange-500";
    case "medium": return "bg-yellow-500";
    case "low": return "bg-green-500";
    default: return "bg-cyan-500";
  }
}

export function getScoreLabel(score: number): string {
  if (score <= 30) return "Normal";
  if (score <= 60) return "Suspicious";
  if (score <= 80) return "High Risk";
  return "Critical";
}
