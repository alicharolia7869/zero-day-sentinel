import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const username = body.username || "analyst";
    return NextResponse.json({
      token: "demo-jwt-token-sentinel-2026",
      user: {
        username,
        role: "Lead SOC Analyst",
        full_name: "Alex Mercer",
        email: `${username}@sentinel.cyber`,
      },
    });
  } catch {
    return NextResponse.json({ error: "Invalid login credentials" }, { status: 400 });
  }
}
