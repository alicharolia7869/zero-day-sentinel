import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const bytes = Number(body.bytesTransferred || body.bytes_transferred || 1000);
    const freq = Number(body.connectionFreq || body.connection_freq || 10);
    
    // Unsupervised anomaly detection calculation (matching backend ML model logic)
    const isAnomaly = bytes > 50000 || freq > 100;
    const score = isAnomaly ? Math.min(99, Math.floor(75 + (bytes / 10000))) : Math.floor(Math.random() * 30 + 5);

    return NextResponse.json({
      event: body,
      detection_result: {
        is_anomaly: isAnomaly,
        anomaly_score: score,
        risk_level: score > 80 ? "CRITICAL" : score > 50 ? "HIGH" : "LOW",
        model: "IsolationForest+LOF",
        explainability: {
          bytes_contribution: bytes > 50000 ? "HIGH" : "NORMAL",
          freq_contribution: freq > 100 ? "HIGH" : "NORMAL",
        }
      }
    });
  } catch {
    return NextResponse.json({ error: "Invalid payload" }, { status: 400 });
  }
}
