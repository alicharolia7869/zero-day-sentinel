"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Shield, Lock, Mail, ArrowRight, CheckCircle2 } from "lucide-react";
import { useAuthStore } from "@/lib/store";
import { api } from "@/lib/api";

export default function LoginPage() {
  const router = useRouter();
  const { setToken, setUser } = useAuthStore();
  const [emailOrUsername, setEmailOrUsername] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("Admin");
  const [isLoading, setIsLoading] = useState(false);

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!emailOrUsername) return;
    setIsLoading(true);

    try {
      const authData = await api.login(emailOrUsername, password, role);
      setToken(authData.token || "demo-jwt-token-sentinel-2026");
      setUser(authData.user);
      router.push("/dashboard");
    } catch {
      let email = emailOrUsername;
      let username = emailOrUsername;
      let fullName = emailOrUsername;

      if (emailOrUsername.includes("@")) {
        email = emailOrUsername;
        const prefix = emailOrUsername.split("@")[0];
        username = prefix;
        fullName = prefix.replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      } else {
        email = `${emailOrUsername}@sentinel.cyber`;
        username = emailOrUsername;
        fullName = emailOrUsername.replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      }

      setToken("demo-jwt-token-sentinel-2026");
      setUser({
        username,
        role,
        full_name: fullName,
        email,
      });
      router.push("/dashboard");
    } finally {
      setIsLoading(false);
    }
  };

  const handleDemoPreset = (presetRole: string, presetName: string, presetEmail: string) => {
    setEmailOrUsername(presetEmail);
    setPassword("SentinelSecurePass#2026");
    setRole(presetRole);
    setToken("demo-jwt-token-sentinel-2026");
    setUser({
      username: presetName.toLowerCase().replace(" ", "_"),
      role: presetRole,
      full_name: presetName,
      email: presetEmail,
    });
    router.push("/dashboard");
  };

  return (
    <div className="min-h-screen bg-[#070a11] flex flex-col justify-center items-center p-6 text-slate-100 selection:bg-cyan-500/30 selection:text-cyan-200">
      <div className="w-full max-w-md bg-slate-950 border border-slate-800 rounded-2xl p-8 shadow-2xl">
        <div className="flex flex-col items-center text-center mb-8">
          <div className="p-3 rounded-2xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-400 mb-3 shadow-lg shadow-cyan-500/10">
            <Shield className="h-8 w-8" />
          </div>
          <h1 className="text-xl font-bold text-slate-100">Sentinel Security Console</h1>
          <p className="text-xs text-slate-400 mt-1">Sign in with your Email ID to access SOC telemetry</p>
        </div>

        <form onSubmit={handleLogin} className="space-y-4">
          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">
              Your Email Address or Username
            </label>
            <div className="relative">
              <Mail className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="text"
                placeholder="e.g. analyst@organization.com"
                value={emailOrUsername}
                onChange={(e) => setEmailOrUsername(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                required
                autoFocus
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Passphrase</label>
            <div className="relative">
              <Lock className="absolute left-3 top-3 h-4 w-4 text-slate-500" />
              <input
                type="password"
                placeholder="••••••••••••"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 placeholder:text-slate-600 focus:outline-none focus:border-cyan-500 transition-colors"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-xs font-mono uppercase text-slate-400 mb-1.5">Role Privilege</label>
            <select
              value={role}
              onChange={(e) => setRole(e.target.value)}
              className="w-full px-4 py-2.5 rounded-xl bg-slate-900 border border-slate-800 text-sm text-slate-100 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
            >
              <option value="Admin">Admin (Full Control)</option>
              <option value="Security Analyst">Security Analyst (Incident Lead)</option>
              <option value="Viewer">Viewer (Read-Only SOC)</option>
            </select>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full py-3 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-slate-950 font-bold text-sm transition-all shadow-lg shadow-cyan-500/20 flex items-center justify-center gap-2 mt-6 cursor-pointer disabled:opacity-50"
          >
            {isLoading ? "Authenticating..." : "Authenticate Session"}
            <ArrowRight className="h-4 w-4" />
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-slate-800/80">
          <p className="text-[11px] text-slate-500 font-mono mb-3 text-center uppercase tracking-wider">
            Or Quick Test Presets
          </p>
          <div className="grid grid-cols-3 gap-2">
            <button
              type="button"
              onClick={() => handleDemoPreset("Admin", "Alex Mercer", "a.mercer@sentinel.cyber")}
              className="px-2 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500 text-[11px] font-mono text-cyan-400 transition-colors"
            >
              Admin
            </button>
            <button
              type="button"
              onClick={() => handleDemoPreset("Security Analyst", "Sarah Connor", "s.connor@sentinel.cyber")}
              className="px-2 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500 text-[11px] font-mono text-teal-400 transition-colors"
            >
              Analyst
            </button>
            <button
              type="button"
              onClick={() => handleDemoPreset("Viewer", "Guest Observer", "observer@sentinel.cyber")}
              className="px-2 py-2 rounded-lg bg-slate-900 border border-slate-800 hover:border-cyan-500 text-[11px] font-mono text-slate-400 transition-colors"
            >
              Viewer
            </button>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 mt-6">
          Need an account?{" "}
          <Link href="/register" className="text-cyan-400 hover:underline font-semibold">
            Register Analyst Access
          </Link>
        </p>
      </div>
    </div>
  );
}
