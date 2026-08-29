import { NextResponse } from "next/server";

export async function GET(request: Request) {
  // Return dynamic active session payload
  return NextResponse.json({
    status: "authenticated",
    authenticated: true,
  });
}
