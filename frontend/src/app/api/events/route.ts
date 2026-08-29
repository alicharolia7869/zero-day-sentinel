import { NextResponse } from "next/server";
import { INITIAL_MOCK_EVENTS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(INITIAL_MOCK_EVENTS);
}
