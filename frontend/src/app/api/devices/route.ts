import { NextResponse } from "next/server";
import { MOCK_DEVICE_RISKS } from "@/lib/mock-data";

export async function GET() {
  return NextResponse.json(MOCK_DEVICE_RISKS);
}
