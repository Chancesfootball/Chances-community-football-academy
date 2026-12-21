import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { toCsv } from "@/lib/csv";
import {
  listPlayerSubmissions,
  listReferrerSubmissions,
  listSponsorSubmissions,
  listVolunteerSubmissions,
} from "@/lib/db";

export const runtime = "nodejs";

export async function GET(request: Request) {
  if (!(await isAdminRequest())) {
    return NextResponse.json({ error: "Unauthorised" }, { status: 401 });
  }

  const url = new URL(request.url);
  const type = url.searchParams.get("type") ?? "all";
  const status = url.searchParams.get("status") ?? "all";
  const statusFilter = status === "all" ? undefined : status;

  if (type === "player") {
    const rows = listPlayerSubmissions(statusFilter);
    const csv = toCsv(
      [
        "id",
        "created_at",
        "status",
        "parent_name",
        "email",
        "phone",
        "player_first_name",
        "player_age",
        "postcode_area",
        "preferred_session_times",
        "experience_level",
        "notes",
        "consent",
      ],
      rows.map((row) => [
        row.id,
        row.created_at,
        row.status,
        row.parent_name,
        row.email,
        row.phone,
        row.player_first_name,
        row.player_age,
        row.postcode_area,
        formatTimes(row.preferred_session_times),
        row.experience_level,
        row.notes,
        row.consent ? "yes" : "no",
      ])
    );
    return csvResponse(csv, "player-interest.csv");
  }

  if (type === "referrer") {
    const rows = listReferrerSubmissions(statusFilter);
    const csv = toCsv(
      [
        "id",
        "created_at",
        "status",
        "name",
        "organisation_role",
        "email",
        "phone",
        "enquiry_type",
        "message",
      ],
      rows.map((row) => [
        row.id,
        row.created_at,
        row.status,
        row.name,
        row.organisation_role,
        row.email,
        row.phone,
        row.enquiry_type,
        row.message,
      ])
    );
    return csvResponse(csv, "referrer-support.csv");
  }

  if (type === "sponsor") {
    const rows = listSponsorSubmissions(statusFilter);
    const csv = toCsv(
      [
        "id",
        "created_at",
        "status",
        "name",
        "organisation",
        "email",
        "phone",
        "package_type",
        "block_count",
        "message",
        "consent",
      ],
      rows.map((row) => [
        row.id,
        row.created_at,
        row.status,
        row.name,
        row.organisation,
        row.email,
        row.phone,
        row.package_type,
        row.block_count,
        row.message,
        row.consent ? "yes" : "no",
      ])
    );
    return csvResponse(csv, "sponsor-interest.csv");
  }

  if (type === "volunteer") {
    const rows = listVolunteerSubmissions(statusFilter);
    const csv = toCsv(
      [
        "id",
        "created_at",
        "status",
        "name",
        "email",
        "phone",
        "role_interest",
        "background",
        "availability",
        "consent",
      ],
      rows.map((row) => [
        row.id,
        row.created_at,
        row.status,
        row.name,
        row.email,
        row.phone,
        row.role_interest,
        row.background,
        row.availability,
        row.consent ? "yes" : "no",
      ])
    );
    return csvResponse(csv, "volunteer-interest.csv");
  }

  const players = listPlayerSubmissions(statusFilter);
  const referrers = listReferrerSubmissions(statusFilter);
  const sponsors = listSponsorSubmissions(statusFilter);
  const volunteers = listVolunteerSubmissions(statusFilter);
  const csv = toCsv(
    [
      "record_type",
      "id",
      "created_at",
      "status",
      "name",
      "email",
      "phone",
      "details",
    ],
    [
      ...players.map((row) => [
        "player",
        row.id,
        row.created_at,
        row.status,
        row.parent_name,
        row.email,
        row.phone,
        `${row.player_first_name}, age ${row.player_age}, ${row.postcode_area}`,
      ]),
      ...referrers.map((row) => [
        "referrer",
        row.id,
        row.created_at,
        row.status,
        row.name,
        row.email,
        row.phone,
        `${row.enquiry_type}: ${row.message}`,
      ]),
      ...sponsors.map((row) => [
        "sponsor",
        row.id,
        row.created_at,
        row.status,
        row.name,
        row.email,
        row.phone,
        `${row.package_type}${row.block_count ? ` (${row.block_count} blocks)` : ""}${
          row.message ? `: ${row.message}` : ""
        }`,
      ]),
      ...volunteers.map((row) => [
        "volunteer",
        row.id,
        row.created_at,
        row.status,
        row.name,
        row.email,
        row.phone,
        `${row.role_interest}: ${row.availability}`,
      ]),
    ]
  );
  return csvResponse(csv, "all-submissions.csv");
}

function csvResponse(csv: string, filename: string) {
  return new NextResponse(csv, {
    status: 200,
    headers: {
      "Content-Type": "text/csv; charset=utf-8",
      "Content-Disposition": `attachment; filename="${filename}"`,
      "Cache-Control": "no-store",
    },
  });
}

function formatTimes(value: string) {
  try {
    const parsed = JSON.parse(value);
    return Array.isArray(parsed) ? parsed.join("; ") : value;
  } catch {
    return value;
  }
}
