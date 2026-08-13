"use client";

import { cn } from "@/lib/utils";

interface StatCardProps {
  title: string;
  value: string | number;
  subtitle?: string;
  icon?: React.ReactNode;
  trend?: "up" | "down" | "neutral";
  variant?: "default" | "critical" | "warning" | "success";
  className?: string;
}

export function StatCard({ title, value, subtitle, icon, variant = "default", className }: StatCardProps) {
  const borderColor = {
    default: "border-slate-800 hover:border-cyan-500/30",
    critical: "border-red-500/30 hover:border-red-500/50",
    warning: "border-orange-500/30 hover:border-orange-500/50",
    success: "border-green-500/30 hover:border-green-500/50",
  }[variant];

  const valueColor = {
    default: "text-cyan-400",
    critical: "text-red-400",
    warning: "text-orange-400",
    success: "text-green-400",
  }[variant];

  return (
    <div className={cn("rounded-xl border bg-slate-900/60 p-5 transition-all duration-300", borderColor, className)}>
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wider text-slate-500">{title}</p>
          <p className={cn("mt-2 text-3xl font-bold tabular-nums", valueColor)}>{value}</p>
          {subtitle && <p className="mt-1 text-xs text-slate-500">{subtitle}</p>}
        </div>
        {icon && <div className="text-slate-500">{icon}</div>}
      </div>
    </div>
  );
}
