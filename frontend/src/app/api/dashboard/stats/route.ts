import { NextResponse } from "next/server";
import { MOCK_THREATS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json({
    systemStatus: "PROTECTED",
    activeThreats: MOCK_THREATS.length,
    anomaliesDetected: 47,
    criticalIncidents: 3,
    devicesMonitored: 1248,
    averageRiskScore: 68.4,
    detectionAccuracy: "96.8%",
    eventsPerSecond: 1420,
  });
}
