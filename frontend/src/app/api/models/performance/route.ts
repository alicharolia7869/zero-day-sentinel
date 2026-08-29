import { NextResponse } from "next/server";
import { MOCK_MODEL_PERFORMANCE } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(MOCK_MODEL_PERFORMANCE);
}
