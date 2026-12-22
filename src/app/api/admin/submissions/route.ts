import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import {
  deleteSubmission,
  listCodeOfConductSubmissions,
  listGuardianRegistrations,
  listPlayerEndSubmissions,
  listPlayerStartSubmissions,
  listPlayerSubmissions,
  listReferrerSubmissions,
  listSponsorSubmissions,
  listVolunteerSubmissions,
  updateSubmissionStatus,
} from "@/lib/db";
import { parseStatus, parseSubmissionType } from "@/lib/validation";

export const runtime = "nodejs";

function unauthorised() {
  return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
}

export async function GET(request: Request) {
  if (!(await isAdminRequest())) return unauthorised();

  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? "all";
  const status = url.searchParams.get("status") ?? "all";
  const statusFilter = status === "all" ? undefined : status;

  const players =
    type === "all" || type === "player" ? listPlayerSubmissions(statusFilter) : [];
  const referrers =
    type === "all" || type === "referrer" ? listReferrerSubmissions(statusFilter) : [];
  const sponsors =
    type === "all" || type === "sponsor" ? listSponsorSubmissions(statusFilter) : [];
  const volunteers =
    type === "all" || type === "volunteer" ? listVolunteerSubmissions(statusFilter) : [];
  const guardians =
    type === "all" || type === "guardian" ? listGuardianRegistrations(statusFilter) : [];
  const conduct =
    type === "all" || type === "conduct" ? listCodeOfConductSubmissions(statusFilter) : [];
  const starts =
    type === "all" || type === "start" ? listPlayerStartSubmissions(statusFilter) : [];
  const ends =
    type === "all" || type === "end" ? listPlayerEndSubmissions(statusFilter) : [];
  const progressStarts =
    type === "all" || type === "start" || type === "end" ? listPlayerStartSubmissions() : [];
  const progressEnds =
    type === "all" || type === "start" || type === "end" ? listPlayerEndSubmissions() : [];

  return NextResponse.json({
    players: players.map((row) => ({
      ...row,
      preferred_session_times: safeParseTimes(row.preferred_session_times),
      consent: Boolean(row.consent),
    })),
    referrers,
    sponsors: sponsors.map((row) => ({
      ...row,
      consent: Boolean(row.consent),
    })),
    volunteers: volunteers.map((row) => ({
      ...row,
      consent: Boolean(row.consent),
    })),
    guardians: guardians.map((row) => ({
      ...row,
      parental_responsibility: Boolean(row.parental_responsibility),
      first_aid_consent: Boolean(row.first_aid_consent),
      take_part_consent: Boolean(row.take_part_consent),
      photo_video_consent: Boolean(row.photo_video_consent),
      privacy_read: Boolean(row.privacy_read),
      accuracy_declaration: Boolean(row.accuracy_declaration),
    })),
    conduct: conduct.map((row) => ({
      ...row,
      read_commitment: Boolean(row.read_commitment),
      read_attendance: Boolean(row.read_attendance),
      read_behaviour: Boolean(row.read_behaviour),
      read_attitude: Boolean(row.read_attitude),
      read_teamwork: Boolean(row.read_teamwork),
      read_principles: Boolean(row.read_principles),
      read_respect: Boolean(row.read_respect),
      read_safety: Boolean(row.read_safety),
      read_talking: Boolean(row.read_talking),
      read_if_not_followed: Boolean(row.read_if_not_followed),
      agree_to_follow: Boolean(row.agree_to_follow),
      guardian_read: Boolean(row.guardian_read),
    })),
    starts,
    ends,
    progressStarts,
    progressEnds,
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
  const type = parseSubmissionType(input.type);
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

export async function DELETE(request: Request) {
  if (!(await isAdminRequest())) return unauthorised();

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const type = parseSubmissionType(input.type);
  const id = Number(input.id);

  if (!type || !Number.isInteger(id) || id < 1) {
    return NextResponse.json({ error: "Invalid delete request." }, { status: 400 });
  }

  const deleted = deleteSubmission(type, id);
  if (!deleted) {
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
