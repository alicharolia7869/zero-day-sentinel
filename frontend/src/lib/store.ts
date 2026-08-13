import { create } from "zustand";
import { persist } from "zustand/middleware";
import { NetworkEvent, Threat, Incident, INITIAL_MOCK_EVENTS, MOCK_THREATS, MOCK_INCIDENTS } from "./mock-data";

interface AuthState {
  token: string | null;
  user: { username: string; role: string; full_name: string; email: string } | null;
  setToken: (token: string | null) => void;
  setUser: (user: AuthState["user"]) => void;
  logout: () => void;
}

interface AppState {
  demoMode: boolean;
  setDemoMode: (v: boolean) => void;
  sidebarOpen: boolean;
  setSidebarOpen: (v: boolean) => void;
  liveStreaming: boolean;
  setLiveStreaming: (v: boolean) => void;
  events: NetworkEvent[];
  threats: Threat[];
  incidents: Incident[];
  addEvent: (evt: NetworkEvent) => void;
  addThreat: (threat: Threat) => void;
  updateIncidentStatus: (incidentId: string, status: Incident["status"]) => void;
  addIncidentNote: (incidentId: string, analyst: string, note: string) => void;
  triggerSimulation: (attackType: string) => void;
}

export const useAuthStore = create<AuthState>()(
  persist(
    (set) => ({
      token: "demo-jwt-token-sentinel-2026",
      user: {
        username: "alex_mercer",
        role: "Admin",
        full_name: "Alex Mercer",
        email: "a.mercer@sentinel.cyber",
      },
      setToken: (token) => {
        if (token) localStorage.setItem("token", token);
        else localStorage.removeItem("token");
        set({ token });
      },
      setUser: (user) => set({ user }),
      logout: () => {
        localStorage.removeItem("token");
        set({ token: null, user: null });
      },
    }),
    { name: "zeroday-auth" }
  )
);

export const useAppStore = create<AppState>()(
  persist(
    (set, get) => ({
      demoMode: true,
      setDemoMode: (demoMode) => set({ demoMode }),
      sidebarOpen: true,
      setSidebarOpen: (sidebarOpen) => set({ sidebarOpen }),
      liveStreaming: true,
      setLiveStreaming: (liveStreaming) => set({ liveStreaming }),
      events: INITIAL_MOCK_EVENTS,
      threats: MOCK_THREATS,
      incidents: MOCK_INCIDENTS,
      addEvent: (evt) => set((state) => ({ events: [evt, ...state.events.slice(0, 49)] })),
      addThreat: (threat) => set((state) => ({ threats: [threat, ...state.threats] })),
      updateIncidentStatus: (incidentId, status) =>
        set((state) => ({
          incidents: state.incidents.map((inc) =>
            inc.id === incidentId ? { ...inc, status, updatedAt: new Date().toISOString().replace("T", " ").substring(0, 19) } : inc
          ),
        })),
      addIncidentNote: (incidentId, analyst, note) =>
        set((state) => ({
          incidents: state.incidents.map((inc) =>
            inc.id === incidentId
              ? {
                  ...inc,
                  notes: [
                    ...inc.notes,
                    { analyst, timestamp: new Date().toTimeString().substring(0, 8), note },
                  ],
                }
              : inc
          ),
        })),
      triggerSimulation: (attackType) => {
        const timeStr = new Date().toISOString().replace("T", " ").substring(0, 19);
        const simIp = `192.168.${Math.floor(Math.random() * 5 + 1)}.${Math.floor(Math.random() * 200 + 10)}`;
        const targetIp = `10.0.${Math.floor(Math.random() * 4)}.${Math.floor(Math.random() * 50 + 1)}`;

        let title = "Simulated Traffic Anomaly Spike";
        let score = 85;
        let risk: Threat["riskLevel"] = "HIGH";

        if (attackType === "exfiltration") {
          title = "Simulated Zero-Day Data Exfiltration Vector";
          score = 97;
          risk = "CRITICAL";
        } else if (attackType === "credential_abuse") {
          title = "Simulated Credential Abuse & Brute-Force Burst";
          score = 88;
          risk = "HIGH";
        } else if (attackType === "port_scan") {
          title = "Simulated High-Speed Port Scanning Anomaly";
          score = 79;
          risk = "MEDIUM";
        }

        const newEvt: NetworkEvent = {
          id: `EVT-SIM-${Date.now().toString().slice(-4)}`,
          timestamp: timeStr,
          sourceIp: simIp,
          destinationIp: targetIp,
          port: attackType === "exfiltration" ? 8443 : 445,
          protocol: "TCP",
          device: "SIMULATED-HOST-01",
          user: "sim_user",
          eventType: title,
          anomalyScore: score,
          riskLevel: risk,
          status: "ANOMALOUS",
          bytesTransferred: attackType === "exfiltration" ? 85000000 : 1200000,
          connectionFreq: 890,
        };

        const newThreat: Threat = {
          id: `ZD-2026-SIM-${Math.floor(Math.random() * 900 + 100)}`,
          title: `[SIMULATION] ${title}`,
          timestamp: timeStr,
          sourceIp: simIp,
          destinationIp: targetIp,
          port: 8443,
          protocol: "TCP",
          user: "sim_user",
          device: "SIMULATED-HOST-01",
          anomalyScore: score,
          confidenceScore: 92,
          riskLevel: risk,
          status: "NEW",
          xaiFactors: [
            { factor: "Simulated Telemetry Burst", percentage: 95, description: "Synthetic event generator injected 850+ ops/sec burst." },
            { factor: "Entropy Disparity", percentage: 84, description: "Packet header entropy score divergent from baseline model." },
          ],
          behavioralDeviations: ["Simulated synthetic burst triggered zero-day anomaly rule."],
          relatedEventsCount: 5,
          detectionExplanation: "Simulation engine generated synthetic network telemetry stream causing instant Isolation Forest outlier classification.",
          recommendedResponse: ["Isolate simulated node", "Review active threat alerts console"],
        };

        get().addEvent(newEvt);
        get().addThreat(newThreat);
      },
    }),
    { name: "zeroday-app" }
  )
);

