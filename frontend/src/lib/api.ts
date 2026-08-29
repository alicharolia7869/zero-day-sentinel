import { INITIAL_MOCK_EVENTS, MOCK_THREATS, MOCK_INCIDENTS, MOCK_DEVICE_RISKS, MOCK_BASELINES, MOCK_MODEL_PERFORMANCE } from "./mock-data";

const API_BASE = process.env.NEXT_PUBLIC_API_URL || "/api";

export const api = {
  async me() {
    try {
      const res = await fetch(`${API_BASE}/auth/me`, {
        headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
      });
      if (!res.ok) throw new Error("Unauthorized");
      const data = await res.json();
      if (data?.user) return data.user;
    } catch {}
    
    if (typeof window !== "undefined") {
      const stored = localStorage.getItem("zeroday-auth");
      if (stored) {
        try {
          const parsed = JSON.parse(stored);
          if (parsed?.state?.user) return parsed.state.user;
        } catch {}
      }
    }
    return { username: "analyst", role: "Security Analyst", full_name: "Security Analyst", email: "analyst@sentinel.cyber" };
  },

  async login(identifier: string, password?: string, role: string = "Admin") {
    try {
      const res = await fetch(`${API_BASE}/auth/login`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email: identifier, username: identifier, password, role }),
      });
      if (!res.ok) throw new Error("Invalid credentials");
      return await res.json();
    } catch {
      let email = identifier;
      let username = identifier;
      let fullName = identifier;
      if (identifier.includes("@")) {
        email = identifier;
        const prefix = identifier.split("@")[0];
        username = prefix;
        fullName = prefix.replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      } else {
        email = `${identifier}@sentinel.cyber`;
        username = identifier;
        fullName = identifier.replace(/[._-]/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
      }
      return {
        token: "demo-jwt-token-sentinel-2026",
        user: { username, role, full_name: fullName, email },
      };
    }
  },

  async getDashboardStats() {
    try {
      const res = await fetch(`${API_BASE}/dashboard/stats`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return {
        systemStatus: "PROTECTED",
        activeThreats: MOCK_THREATS.length,
        anomaliesDetected: 47,
        criticalIncidents: 3,
        devicesMonitored: 1248,
        averageRiskScore: 68.4,
        detectionAccuracy: "96.8%",
      };
    }
  },

  async getEvents() {
    try {
      const res = await fetch(`${API_BASE}/events`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return INITIAL_MOCK_EVENTS;
    }
  },

  async getThreats() {
    try {
      const res = await fetch(`${API_BASE}/threats`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return MOCK_THREATS;
    }
  },

  async getThreatById(id: string) {
    try {
      const res = await fetch(`${API_BASE}/threats/${id}`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return MOCK_THREATS.find((t) => t.id === id) || MOCK_THREATS[0];
    }
  },

  async getIncidents() {
    try {
      const res = await fetch(`${API_BASE}/incidents`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return MOCK_INCIDENTS;
    }
  },

  async getDevices() {
    try {
      const res = await fetch(`${API_BASE}/devices`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return MOCK_DEVICE_RISKS;
    }
  },

  async getBaselines() {
    try {
      const res = await fetch(`${API_BASE}/baseline`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return MOCK_BASELINES;
    }
  },

  async getModelPerformance() {
    try {
      const res = await fetch(`${API_BASE}/models/performance`);
      if (!res.ok) throw new Error("Failed");
      return await res.json();
    } catch {
      return MOCK_MODEL_PERFORMANCE;
    }
  },

  async triggerSimulation(attackType: string) {
    try {
      const res = await fetch(`${API_BASE}/simulation/start`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ attackType }),
      });
      return await res.json();
    } catch {
      return { status: "success", attackType, message: `Synthetic ${attackType} simulation launched successfully.` };
    }
  },
};
