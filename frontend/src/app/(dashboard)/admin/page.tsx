"use client";

import { UserCheck, Shield, Lock, Plus, CheckCircle2 } from "lucide-react";

const analysts = [
  { name: "Alex Mercer", role: "Admin", email: "a.mercer@sentinel.cyber", status: "ACTIVE", lastLogin: "10 mins ago" },
  { name: "Sarah Connor", role: "Security Analyst", email: "s.connor@sentinel.cyber", status: "ACTIVE", lastLogin: "1 hour ago" },
  { name: "Dr. Evelyn Reed", role: "Viewer", email: "e.reed@sentinel.cyber", status: "ACTIVE", lastLogin: "Yesterday" },
];

export default function AdminPage() {
  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 flex items-center justify-between">
        <div>
          <h1 className="text-xl font-bold text-slate-100 flex items-center gap-2">
            <UserCheck className="h-6 w-6 text-cyan-400" />
            Admin Panel — User & Role Privileges Management
          </h1>
          <p className="text-xs text-slate-400 mt-1">
            Manage SOC analyst access, role permissions, and system audit logs
          </p>
        </div>
      </div>

      <div className="p-5 rounded-2xl bg-slate-950 border border-slate-800 space-y-4">
        <div className="flex items-center justify-between border-b border-slate-800 pb-3">
          <h3 className="text-sm font-semibold text-slate-200">Registered Analysts ({analysts.length})</h3>
          <button className="px-3 py-1.5 rounded-lg bg-cyan-500 text-slate-950 font-bold text-xs hover:bg-cyan-400 transition-all flex items-center gap-1">
            <Plus className="h-3.5 w-3.5" /> Add Analyst
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-mono">
            <thead>
              <tr className="border-b border-slate-800 text-slate-500 text-[10px] uppercase">
                <th className="py-2.5 px-3">Analyst Name</th>
                <th className="py-2.5 px-3">Role Privilege</th>
                <th className="py-2.5 px-3">Email Address</th>
                <th className="py-2.5 px-3">Status</th>
                <th className="py-2.5 px-3">Last Active</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800/60 text-slate-300">
              {analysts.map((a, idx) => (
                <tr key={idx} className="hover:bg-slate-900/60 transition-colors">
                  <td className="py-3 px-3 font-bold text-slate-100">{a.name}</td>
                  <td className="py-3 px-3">
                    <span className="px-2 py-0.5 rounded bg-cyan-950 text-cyan-400 border border-cyan-800 text-[10px] font-bold">
                      {a.role}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-400">{a.email}</td>
                  <td className="py-3 px-3 text-emerald-400 font-bold">● {a.status}</td>
                  <td className="py-3 px-3 text-slate-400">{a.lastLogin}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
