"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard, Shield, AlertTriangle, Activity, Network, Cpu,
  Database, Brain, FileText, Play, Globe, Settings,
  ShieldAlert, GitBranch, ChevronLeft, ChevronRight, UserCheck
} from "lucide-react";
import { cn } from "@/lib/utils";
import { useAppStore } from "@/lib/store";

const navItems = [
  { href: "/dashboard", label: "Dashboard", icon: LayoutDashboard },
  { href: "/threats", label: "Threats", icon: ShieldAlert },
  { href: "/anomalies", label: "Anomalies", icon: AlertTriangle },
  { href: "/incidents", label: "Incidents", icon: Shield },
  { href: "/network", label: "Network Graph", icon: Network },
  { href: "/detection-engine", label: "Detection Engine", icon: Cpu },
  { href: "/behavioral-baseline", label: "Behavioral Baseline", icon: Activity },
  { href: "/threat-intelligence", label: "Threat Intel", icon: Globe },
  { href: "/simulation", label: "Simulation Mode", icon: Play },
  { href: "/datasets", label: "Datasets Ingestion", icon: Database },
  { href: "/models", label: "ML Models & Metrics", icon: Brain },
  { href: "/reports", label: "Security Reports", icon: FileText },
  { href: "/architecture", label: "System Architecture", icon: GitBranch },
  { href: "/settings", label: "Settings", icon: Settings },
  { href: "/admin", label: "Admin Panel", icon: UserCheck },
];

export function Sidebar() {
  const pathname = usePathname();
  const { sidebarOpen, setSidebarOpen } = useAppStore();

  return (
    <aside
      className={cn(
        "fixed left-0 top-0 z-40 h-screen border-r border-slate-800 bg-slate-950/95 backdrop-blur-xl transition-all duration-300 flex flex-col justify-between",
        sidebarOpen ? "w-64" : "w-16"
      )}
    >
      <div>
        <div className="flex h-16 items-center justify-between border-b border-slate-800 px-4">
          {sidebarOpen && (
            <Link href="/dashboard" className="flex items-center gap-2">
              <Shield className="h-6 w-6 text-cyan-400" />
              <span className="font-bold text-sm text-slate-100 tracking-wider">SENTINEL SOC</span>
            </Link>
          )}
          <button
            onClick={() => setSidebarOpen(!sidebarOpen)}
            className="rounded-lg p-1.5 text-slate-400 hover:bg-slate-800 hover:text-slate-200 transition-colors"
          >
            {sidebarOpen ? <ChevronLeft className="h-4 w-4" /> : <ChevronRight className="h-4 w-4" />}
          </button>
        </div>

        <nav className="flex flex-col gap-1 p-2 overflow-y-auto max-h-[calc(100vh-8rem)]">
          {navItems.map(({ href, label, icon: Icon }) => {
            const active = pathname === href || pathname.startsWith(href + "/");
            return (
              <Link
                key={href}
                href={href}
                className={cn(
                  "flex items-center gap-3 rounded-lg px-3 py-2 text-xs font-medium transition-all",
                  active
                    ? "bg-cyan-500/10 text-cyan-400 border border-cyan-500/20 font-semibold"
                    : "text-slate-400 hover:bg-slate-900 hover:text-slate-200"
                )}
                title={label}
              >
                <Icon className={cn("h-4 w-4 shrink-0", active ? "text-cyan-400" : "text-slate-400")} />
                {sidebarOpen && <span className="truncate">{label}</span>}
              </Link>
            );
          })}
        </nav>
      </div>

      {sidebarOpen && (
        <div className="p-3 border-t border-slate-800 bg-slate-900/50 text-[11px] text-slate-500 font-mono">
          <p className="font-semibold text-slate-400">ZeroDay Sentinel v2.4</p>
          <p className="text-[10px] text-emerald-400 mt-0.5">● Engine Active</p>
        </div>
      )}
    </aside>
  );
}
