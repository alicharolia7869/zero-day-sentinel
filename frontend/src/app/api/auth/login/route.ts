import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const identifier = body.email || body.username || "analyst@sentinel.cyber";
    const role = body.role || "Security Analyst";

    let email = identifier;
    let username = identifier;
    let fullName = identifier;

    if (identifier.includes("@")) {
      email = identifier;
      const prefix = identifier.split("@")[0];
      username = prefix;
      fullName = prefix.replace(/[._-]/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());
    } else {
      email = `${identifier}@sentinel.cyber`;
      username = identifier;
      fullName = identifier.replace(/[._-]/g, " ").replace(/\b\w/g, (c: string) => c.toUpperCase());
    }

    return NextResponse.json({
      token: "demo-jwt-token-sentinel-2026",
      user: {
        username,
        role,
        full_name: fullName,
        email,
      },
    });
  } catch {
    return NextResponse.json({ error: "Invalid login credentials" }, { status: 400 });
  }
}
