"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";
import { Sidebar } from "@/components/layout/sidebar";
import { Header } from "@/components/layout/header";
import { useAuthStore, useAppStore } from "@/lib/store";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { token, setUser } = useAuthStore();
  const { sidebarOpen } = useAppStore();

  useEffect(() => {
    if (!token) {
      router.push("/login");
      return;
    }
    api.me().then(setUser).catch(() => router.push("/login"));
  }, [token, router, setUser]);

  if (!token) return null;

  return (
    <div className="min-h-screen cyber-grid bg-[#0a0e17]">
      <Sidebar />
      <div className={cn("transition-all duration-300", sidebarOpen ? "ml-64" : "ml-16")}>
        <Header />
        <main className="p-6">{children}</main>
      </div>
      <footer className={cn("border-t border-slate-800 py-3 px-6 text-center text-xs text-slate-600 transition-all", sidebarOpen ? "ml-64" : "ml-16")}>
        ZeroDay Sentinel is a defensive research and monitoring platform. Detection results are probabilistic and should be validated by qualified security personnel.
      </footer>
    </div>
  );
}
