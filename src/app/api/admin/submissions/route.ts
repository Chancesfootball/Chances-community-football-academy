import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import {
  listPlayerSubmissions,
  listReferrerSubmissions,
  updateSubmissionStatus,
} from "@/lib/db";
import { parseStatus } from "@/lib/validation";

export const runtime = "nodejs";

function unauthorised() {
  return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
}

export async function GET(request: Request) {
  if (!(await isAdminRequest())) return unauthorised();

  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? "all";
  const status = url.searchParams.get("status") ?? "all";

  const players =
    type === "referrer" ? [] : listPlayerSubmissions(status === "all" ? undefined : status);
  const referrers =
    type === "player" ? [] : listReferrerSubmissions(status === "all" ? undefined : status);

  return NextResponse.json({
    players: players.map((row) => ({
      ...row,
      preferred_session_times: safeParseTimes(row.preferred_session_times),
      consent: Boolean(row.consent),
    })),
    referrers,
  });
}

export async function PATCH(request: Request) {
  if (!(await isAdminRequest())) return unauthorised();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const type = input.type === "player" || input.type === "referrer" ? input.type : null;
  const id = Number(input.id);
  const status = parseStatus(input.status);

  if (!type || !Number.isInteger(id) || id < 1 || !status) {
    return NextResponse.json({ error: "Invalid status update." }, { status: 400 });
  }

  const updated = updateSubmissionStatus(type, id, status);
  if (!updated) {
    return NextResponse.json({ error: "Submission not found." }, { status: 404 });
  }
  return NextResponse.json({ ok: true });
}

function safeParseTimes(value: string) {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}
