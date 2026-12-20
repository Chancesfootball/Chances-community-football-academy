import { NextResponse } from "next/server";
import { isAdminConfigured, isAdminRequest } from "@/lib/auth";

export const runtime = "nodejs";

export async function GET() {
  if (!isAdminConfigured()) {
    return NextResponse.json({ authenticated: false, configured: false }, { status: 503 });
  }
  const authenticated = await isAdminRequest();
  if (!authenticated) {
    return NextResponse.json({ authenticated: false, configured: true }, { status: 401 });
  }
  return NextResponse.json({ authenticated: true, configured: true });
}
