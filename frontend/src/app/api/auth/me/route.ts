import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json({
    username: "alex_mercer",
    role: "Lead SOC Analyst",
    full_name: "Alex Mercer",
    email: "a.mercer@sentinel.cyber",
    permissions: ["READ_ALL", "CONTAIN_DEVICE", "RUN_SIMULATION", "MANAGE_MODELS"]
  });
}
