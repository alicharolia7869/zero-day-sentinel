import { NextResponse } from "next/server";
import { MOCK_THREATS } from "@/lib/mock-data";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ id: string }> }
) {
  const { id } = await params;
  const threat = MOCK_THREATS.find((t) => t.id === id) || MOCK_THREATS[0];
  if (!threat) {
    return NextResponse.json({ error: "Threat not found" }, { status: 404 });
  }
  return NextResponse.json(threat);
}
