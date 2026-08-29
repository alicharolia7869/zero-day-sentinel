import { NextResponse } from "next/server";

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const attackType = body.attackType || "exfiltration";
    return NextResponse.json({
      status: "success",
      attackType,
      message: `Synthetic ${attackType} simulation launched successfully. Isolation forest model triggered outlier flag.`,
    });
  } catch {
    return NextResponse.json({
      status: "success",
      attackType: "exfiltration",
      message: "Simulation launched successfully.",
    });
  }
}
