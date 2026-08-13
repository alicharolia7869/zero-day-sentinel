"use client";

import Link from "next/link";
import { Bell, User, LogOut, Shield, Activity, Radio } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuthStore, useAppStore } from "@/lib/store";
import { useRouter } from "next/navigation";
import { useState } from "react";

export function Header({ systemStatus = "PROTECTED" }: { systemStatus?: string }) {
  const { user, logout } = useAuthStore();
  const { demoMode, setDemoMode, liveStreaming, setLiveStreaming, threats } = useAppStore();
  const router = useRouter();
  const [showNotifications, setShowNotifications] = useState(false);

  const statusColor = systemStatus.includes("CRITICAL")
    ? "text-red-400"
    : systemStatus.includes("ELEVATED")
    ? "text-orange-400"
    : "text-emerald-400";

  return (
    <header className="sticky top-0 z-30 flex h-16 items-center justify-between border-b border-slate-800/80 bg-slate-950/90 backdrop-blur-xl px-6">
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-3">
          <Shield className="h-6 w-6 text-cyan-400" />
          <span className="font-bold text-base text-slate-100 tracking-wide">ZeroDay Sentinel</span>
        </div>

        <div className="hidden sm:flex items-center gap-4 pl-4 border-l border-slate-800">
          <div>
            <p className="text-[10px] uppercase font-mono tracking-wider text-slate-500">System Status</p>
            <p className={`text-xs font-semibold flex items-center gap-1.5 ${statusColor}`}>
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              {systemStatus}
            </p>
          </div>

          <div className="hidden md:block">
            <p className="text-[10px] uppercase font-mono tracking-wider text-slate-500">Environment</p>
            <span className="inline-flex items-center rounded-md bg-cyan-950 px-2 py-0.5 text-xs font-medium text-cyan-400 ring-1 ring-inset ring-cyan-800/50">
              DEMO ENVIRONMENT
            </span>
          </div>
        </div>
      </div>

      <div className="flex items-center gap-4">
        {/* Live Stream Toggle */}
        <button
          onClick={() => setLiveStreaming(!liveStreaming)}
          className={`flex items-center gap-1.5 px-2.5 py-1 rounded-full text-xs font-medium border transition-all ${
            liveStreaming
              ? "bg-emerald-500/10 text-emerald-400 border-emerald-500/30"
              : "bg-slate-800 text-slate-400 border-slate-700"
          }`}
          title="Toggle Real-Time Telemetry Streaming"
        >
          <Radio className={`h-3 w-3 ${liveStreaming ? "animate-pulse text-emerald-400" : ""}`} />
          <span className="hidden sm:inline">{liveStreaming ? "LIVE TELEMETRY" : "PAUSED"}</span>
        </button>

        {/* Demo Mode Toggle */}
        <label className="flex items-center gap-2 cursor-pointer bg-slate-900 border border-slate-800 px-3 py-1 rounded-lg">
          <span className="text-xs font-medium text-slate-300 hidden md:inline">DEMO MODE</span>
          <button
            role="switch"
            aria-checked={demoMode}
            onClick={() => setDemoMode(!demoMode)}
            className={`relative h-5 w-9 rounded-full transition-colors ${demoMode ? "bg-cyan-500" : "bg-slate-700"}`}
          >
            <span
              className={`absolute top-0.5 h-4 w-4 rounded-full bg-white transition-transform ${demoMode ? "left-4" : "left-0.5"}`}
            />
          </button>
        </label>

        {/* Notification Bell */}
        <div className="relative">
          <button
            onClick={() => setShowNotifications(!showNotifications)}
            className="relative p-2 rounded-lg text-slate-400 hover:bg-slate-800 hover:text-slate-200"
          >
            <Bell className="h-5 w-5" />
            {threats.length > 0 && (
              <span className="absolute top-1 right-1 flex h-4 w-4 items-center justify-center rounded-full bg-rose-500 text-[10px] font-bold text-white">
                {threats.length}
              </span>
            )}
          </button>

          {showNotifications && (
            <div className="absolute right-0 mt-2 w-80 rounded-xl border border-slate-800 bg-slate-900 p-4 shadow-2xl z-50">
              <div className="flex items-center justify-between border-b border-slate-800 pb-2 mb-3">
                <h4 className="text-xs font-semibold text-slate-200 uppercase tracking-wider">Zero-Day Alerts ({threats.length})</h4>
                <Link href="/threats" className="text-xs text-cyan-400 hover:underline">View All</Link>
              </div>
              <div className="space-y-2.5 max-h-64 overflow-y-auto pr-1">
                {threats.slice(0, 3).map((t) => (
                  <Link key={t.id} href={`/threats/${t.id}`} className="block p-2.5 rounded-lg bg-slate-950 border border-slate-800/80 hover:border-cyan-500/40 transition-all">
                    <div className="flex items-center justify-between text-xs font-semibold">
                      <span className="text-rose-400 font-mono">{t.id}</span>
                      <span className="text-[10px] px-1.5 py-0.5 rounded bg-rose-950 text-rose-300 font-mono">{t.riskLevel}</span>
                    </div>
                    <p className="text-xs text-slate-300 line-clamp-1 mt-1 font-medium">{t.title}</p>
                    <p className="text-[10px] text-slate-500 mt-0.5 font-mono">{t.sourceIp} → {t.destinationIp}</p>
                  </Link>
                ))}
              </div>
            </div>
          )}
        </div>

        {/* User Dropdown */}
        <div className="flex items-center gap-2 border-l border-slate-800 pl-4">
          <div className="hidden md:block text-right">
            <p className="text-xs font-semibold text-slate-200">{user?.full_name || "Alex Mercer"}</p>
            <p className="text-[10px] text-cyan-400 uppercase font-mono tracking-wider">{user?.role || "Admin"}</p>
          </div>
          <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-cyan-500/10 text-cyan-400 border border-cyan-500/20">
            <User className="h-4 w-4" />
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-8 w-8 text-slate-400 hover:text-rose-400 hover:bg-slate-800"
            onClick={() => { logout(); router.push("/login"); }}
            title="Logout"
          >
            <LogOut className="h-4 w-4" />
          </Button>
        </div>
      </div>
    </header>
  );
}
