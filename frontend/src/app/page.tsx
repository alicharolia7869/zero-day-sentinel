"use client";

import Link from "next/link";
import { Shield, Cpu, Activity, AlertTriangle, ArrowRight, CheckCircle2, Lock, Eye } from "lucide-react";
import { useState, useEffect } from "react";

export default function LandingPage() {
  const [pulseState, setPulseState] = useState<"NORMAL" | "ANOMALOUS">("NORMAL");

  useEffect(() => {
    const timer = setInterval(() => {
      setPulseState((prev) => (prev === "NORMAL" ? "ANOMALOUS" : "NORMAL"));
    }, 4000);
    return () => clearInterval(timer);
  }, []);

  return (
    <div className="min-h-screen bg-[#070a11] text-slate-100 font-sans selection:bg-cyan-500/30 selection:text-cyan-200">
      {/* Top Navigation */}
      <nav className="flex items-center justify-between px-8 py-5 border-b border-slate-800/80 bg-slate-950/60 backdrop-blur-md sticky top-0 z-50">
        <div className="flex items-center gap-3">
          <div className="p-2 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400">
            <Shield className="h-6 w-6" />
          </div>
          <div>
            <span className="font-bold text-lg text-slate-100 tracking-wider">ZeroDay Sentinel</span>
            <span className="ml-2 text-[10px] uppercase font-mono px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800/50">
              Behavioral AI Platform
            </span>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <Link
            href="/login"
            className="text-xs font-semibold text-slate-300 hover:text-slate-100 px-4 py-2 rounded-lg hover:bg-slate-900 transition-colors"
          >
            Analyst Sign In
          </Link>
          <Link
            href="/dashboard"
            className="text-xs font-semibold text-slate-950 bg-cyan-400 hover:bg-cyan-300 px-4 py-2 rounded-lg shadow-lg shadow-cyan-500/20 transition-all flex items-center gap-2"
          >
            Launch Security Console
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </nav>

      {/* Hero Section */}
      <section className="relative pt-20 pb-24 px-6 max-w-7xl mx-auto text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-slate-900 border border-slate-800 text-xs font-mono text-cyan-400 mb-8">
          <span className="h-2 w-2 rounded-full bg-cyan-400 animate-pulse" />
          UNSUPERVISED BEHAVIORAL ANOMALY ENGINE V2.4
        </div>

        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight max-w-4xl mx-auto leading-tight text-white">
          Detect the Attack That Has <span className="text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 via-teal-300 to-rose-400">Never Been Seen Before.</span>
        </h1>

        <p className="mt-6 text-lg text-slate-400 max-w-2xl mx-auto leading-relaxed">
          AI-powered behavioral threat detection designed to identify zero-day attacks without relying solely on known signatures.
        </p>

        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <Link
            href="/dashboard"
            className="px-6 py-3.5 rounded-xl bg-cyan-500 text-slate-950 font-bold text-sm hover:bg-cyan-400 shadow-xl shadow-cyan-500/20 transition-all flex items-center gap-2"
          >
            Launch Security Console
            <ArrowRight className="h-4 w-4" />
          </Link>
          <Link
            href="/detection-engine"
            className="px-6 py-3.5 rounded-xl bg-slate-900 border border-slate-800 text-slate-200 font-semibold text-sm hover:bg-slate-800 transition-all flex items-center gap-2"
          >
            <Cpu className="h-4 w-4 text-cyan-400" />
            Explore Detection Engine
          </Link>
        </div>

        {/* Live Animated Network Anomaly Visualization */}
        <div className="mt-16 relative max-w-4xl mx-auto p-6 rounded-2xl bg-slate-950 border border-slate-800/80 shadow-2xl overflow-hidden">
          <div className="flex items-center justify-between border-b border-slate-800 pb-4 mb-6">
            <div className="flex items-center gap-2">
              <span className="h-3 w-3 rounded-full bg-rose-500" />
              <span className="h-3 w-3 rounded-full bg-yellow-500" />
              <span className="h-3 w-3 rounded-full bg-green-500" />
              <span className="text-xs font-mono text-slate-500 ml-2">Telemetry Stream Monitoring Node #04</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono text-slate-400">Live Status:</span>
              <span className={`text-xs font-bold font-mono px-2 py-0.5 rounded ${pulseState === "NORMAL" ? "bg-emerald-950 text-emerald-400 border border-emerald-800" : "bg-rose-950 text-rose-400 border border-rose-800 animate-pulse"}`}>
                {pulseState === "NORMAL" ? "● SYSTEM NORMAL" : "▲ ANOMALY DETECTED (Score: 96/100)"}
              </span>
            </div>
          </div>

          {/* Animated Graphic Flow */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4 items-center">
            <div className="p-4 rounded-xl bg-slate-900 border border-slate-800 text-left">
              <p className="text-[10px] font-mono text-slate-500 uppercase">Input Telemetry</p>
              <p className="text-xs font-bold text-slate-200 mt-1">Raw Network Packets</p>
              <p className="text-[10px] text-slate-400 mt-2 font-mono">1,420 pkts/sec • Port 8443</p>
            </div>

            <div className="hidden md:flex justify-center">
              <div className={`h-1 w-full rounded transition-all duration-700 ${pulseState === "NORMAL" ? "bg-cyan-500/40" : "bg-rose-500 shadow-lg shadow-rose-500/50"}`} />
            </div>

            <div className={`p-4 rounded-xl border text-left transition-all duration-700 ${pulseState === "NORMAL" ? "bg-slate-900 border-slate-800" : "bg-rose-950/40 border-rose-500/50"}`}>
              <p className="text-[10px] font-mono text-slate-500 uppercase">ML Behavioral Engine</p>
              <p className="text-xs font-bold text-slate-200 mt-1">Isolation Forest Model</p>
              <p className="text-[10px] font-mono mt-2 text-cyan-400">Baseline Variance: {pulseState === "NORMAL" ? "1.02x" : "8.46x Outlier"}</p>
            </div>

            <div className={`p-4 rounded-xl border text-left transition-all duration-700 ${pulseState === "NORMAL" ? "bg-slate-900 border-slate-800" : "bg-rose-950 border-rose-500/80 shadow-xl shadow-rose-900/40"}`}>
              <p className="text-[10px] font-mono text-slate-500 uppercase">Alert Outcome</p>
              <p className={`text-xs font-bold mt-1 ${pulseState === "NORMAL" ? "text-emerald-400" : "text-rose-400"}`}>
                {pulseState === "NORMAL" ? "Pass Normal" : "Zero-Day Incident Created"}
              </p>
              <p className="text-[10px] text-slate-400 mt-2 font-mono">{pulseState === "NORMAL" ? "No signature rule needed" : "Explainable AI score generated"}</p>
            </div>
          </div>
        </div>
      </section>

      {/* Feature Highlights Grid */}
      <section className="py-16 px-6 max-w-7xl mx-auto border-t border-slate-800/80">
        <div className="text-center mb-12">
          <h2 className="text-2xl md:text-3xl font-bold text-slate-100">Designed for Modern SOC Defensive Operations</h2>
          <p className="text-sm text-slate-400 mt-2">Comprehensive lifecycle coverage from raw telemetry to containment</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-cyan-500/40 transition-all">
            <div className="p-3 rounded-xl bg-cyan-500/10 text-cyan-400 w-fit mb-4">
              <Activity className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-100">Behavioral Baselining</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Learns normal traffic bounds across 54+ connection metrics, user temporal patterns, and device habits to flag subtle deviations.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-rose-500/40 transition-all">
            <div className="p-3 rounded-xl bg-rose-500/10 text-rose-400 w-fit mb-4">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-100">Zero-Day Anomaly Detection</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Unsupervised Isolation Forest and LOF algorithms uncover novel exploit vectors without waiting for CVE patch signatures.
            </p>
          </div>

          <div className="p-6 rounded-2xl bg-slate-950 border border-slate-800/80 hover:border-teal-500/40 transition-all">
            <div className="p-3 rounded-xl bg-teal-500/10 text-teal-400 w-fit mb-4">
              <Eye className="h-6 w-6" />
            </div>
            <h3 className="text-base font-semibold text-slate-100">Explainable AI (XAI)</h3>
            <p className="text-xs text-slate-400 mt-2 leading-relaxed">
              Transparent factor contribution charts explain *why* an anomaly was flagged with specific metrics like frequency bursts or port entropy.
            </p>
          </div>
        </div>
      </section>

      {/* Footer Disclaimer */}
      <footer className="py-8 px-6 border-t border-slate-800/80 text-center text-xs text-slate-600 font-mono">
        ZeroDay Sentinel is a defensive research and monitoring platform. Detection results are probabilistic and should be validated by qualified security personnel.
      </footer>
    </div>
  );
}
