import { NextResponse } from "next/server";
import { isAdminRequest } from "@/lib/auth";
import { toCsv } from "@/lib/csv";
import {
  listCodeOfConductSubmissions,
  listGuardianRegistrations,
  listPlayerEndSubmissions,
  listPlayerStartSubmissions,
  listPlayerSubmissions,
  listReferrerSubmissions,
  listSponsorSubmissions,
  listVolunteerSubmissions,
} from "@/lib/db";
import type {
  CodeOfConductSubmission,
  GuardianRegistration,
  PlayerEndSubmission,
  PlayerStartSubmission,
} from "@/lib/db";
import { PLAYER_RATING_QUESTIONS } from "@/lib/constants";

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

  if (type === "guardian") {
    const rows = listGuardianRegistrations(statusFilter);
    return csvResponse(guardianCsv(rows), "guardian-registrations.csv");
  }

  if (type === "conduct") {
    const rows = listCodeOfConductSubmissions(statusFilter);
    return csvResponse(conductCsv(rows), "code-of-conduct.csv");
  }

  if (type === "start") {
    const rows = listPlayerStartSubmissions(statusFilter);
    return csvResponse(startCsv(rows), "player-start.csv");
  }

  if (type === "end") {
    const rows = listPlayerEndSubmissions(statusFilter);
    return csvResponse(endCsv(rows), "player-end.csv");
  }

  const players = listPlayerSubmissions(statusFilter);
  const referrers = listReferrerSubmissions(statusFilter);
  const sponsors = listSponsorSubmissions(statusFilter);
  const volunteers = listVolunteerSubmissions(statusFilter);
  const guardians = listGuardianRegistrations(statusFilter);
  const conduct = listCodeOfConductSubmissions(statusFilter);
  const starts = listPlayerStartSubmissions(statusFilter);
  const ends = listPlayerEndSubmissions(statusFilter);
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
      ...guardians.map((row) => [
        "guardian",
        row.id,
        row.created_at,
        row.status,
        row.guardian_full_name,
        row.guardian_email,
        row.guardian_phone,
        `Player ${row.player_full_name}`,
      ]),
      ...conduct.map((row) => [
        "conduct",
        row.id,
        row.created_at,
        row.status,
        row.player_full_name,
        "",
        "",
        `Code of conduct signed by ${row.signature_name}`,
      ]),
      ...starts.map((row) => [
        "start",
        row.id,
        row.created_at,
        row.status,
        row.player_full_name,
        "",
        "",
        `Start form for ${row.block_name}`,
      ]),
      ...ends.map((row) => [
        "end",
        row.id,
        row.created_at,
        row.status,
        row.player_full_name,
        "",
        "",
        `End form for ${row.block_name}`,
      ]),
    ]
  );
  return csvResponse(csv, "all-submissions.csv");
}

function guardianCsv(rows: GuardianRegistration[]) {
  return toCsv(
    [
      "id",
      "created_at",
      "status",
      "player_full_name",
      "player_dob",
      "player_address",
      "player_postcode",
      "player_school",
      "guardian_full_name",
      "guardian_relationship",
      "guardian_phone",
      "guardian_email",
      "guardian_address",
      "parental_responsibility",
      "second_guardian_name",
      "second_guardian_relationship",
      "second_guardian_phone",
      "second_guardian_email",
      "emergency1_name",
      "emergency1_relationship",
      "emergency1_phone",
      "emergency2_name",
      "emergency2_relationship",
      "emergency2_phone",
      "medical_conditions",
      "medical_conditions_details",
      "allergies",
      "allergies_details",
      "medication",
      "medication_details",
      "medication_brought",
      "asthma_inhaler",
      "asthma_inhaler_details",
      "injuries_last_12_months",
      "injuries_details",
      "additional_needs",
      "additional_needs_details",
      "first_aid_consent",
      "travel_home_alone",
      "collectors",
      "must_not_collect",
      "if_nobody_collects",
      "take_part_consent",
      "photo_video_consent",
      "privacy_read",
      "accuracy_declaration",
      "signature_name",
    ],
    rows.map((row) => [
      row.id,
      row.created_at,
      row.status,
      row.player_full_name,
      row.player_dob,
      row.player_address,
      row.player_postcode,
      row.player_school,
      row.guardian_full_name,
      row.guardian_relationship,
      row.guardian_phone,
      row.guardian_email,
      row.guardian_address,
      row.parental_responsibility ? "yes" : "no",
      row.second_guardian_name,
      row.second_guardian_relationship,
      row.second_guardian_phone,
      row.second_guardian_email,
      row.emergency1_name,
      row.emergency1_relationship,
      row.emergency1_phone,
      row.emergency2_name,
      row.emergency2_relationship,
      row.emergency2_phone,
      row.medical_conditions,
      row.medical_conditions_details,
      row.allergies,
      row.allergies_details,
      row.medication,
      row.medication_details,
      row.medication_brought,
      row.asthma_inhaler,
      row.asthma_inhaler_details,
      row.injuries_last_12_months,
      row.injuries_details,
      row.additional_needs,
      row.additional_needs_details,
      row.first_aid_consent ? "yes" : "no",
      row.travel_home_alone,
      row.collectors,
      row.must_not_collect,
      row.if_nobody_collects,
      row.take_part_consent ? "yes" : "no",
      row.photo_video_consent ? "yes" : "no",
      row.privacy_read ? "yes" : "no",
      row.accuracy_declaration ? "yes" : "no",
      row.signature_name,
    ])
  );
}

function conductCsv(rows: CodeOfConductSubmission[]) {
  return toCsv(
    [
      "id",
      "created_at",
      "status",
      "player_full_name",
      "player_dob",
      "player_age",
      "read_commitment",
      "read_attendance",
      "read_behaviour",
      "read_attitude",
      "read_teamwork",
      "read_principles",
      "read_respect",
      "read_safety",
      "read_talking",
      "read_if_not_followed",
      "agree_to_follow",
      "signature_name",
      "guardian_name",
      "guardian_read",
    ],
    rows.map((row) => [
      row.id,
      row.created_at,
      row.status,
      row.player_full_name,
      row.player_dob,
      row.player_age,
      row.read_commitment ? "yes" : "no",
      row.read_attendance ? "yes" : "no",
      row.read_behaviour ? "yes" : "no",
      row.read_attitude ? "yes" : "no",
      row.read_teamwork ? "yes" : "no",
      row.read_principles ? "yes" : "no",
      row.read_respect ? "yes" : "no",
      row.read_safety ? "yes" : "no",
      row.read_talking ? "yes" : "no",
      row.read_if_not_followed ? "yes" : "no",
      row.agree_to_follow ? "yes" : "no",
      row.signature_name,
      row.guardian_name,
      row.guardian_read ? "yes" : "no",
    ])
  );
}

function startCsv(rows: PlayerStartSubmission[]) {
  return toCsv(
    [
      "id",
      "created_at",
      "status",
      "player_full_name",
      "player_dob",
      "player_age",
      "block_name",
      "favourite_position",
      "favourite_team_or_player",
      "time_played",
      "enjoys",
      "wants_to_improve",
      "goals",
      "interests_outside",
      ...PLAYER_RATING_QUESTIONS.map((question) => question.column),
      "coaches_note",
    ],
    rows.map((row) => [
      row.id,
      row.created_at,
      row.status,
      row.player_full_name,
      row.player_dob,
      row.player_age,
      row.block_name,
      row.favourite_position,
      row.favourite_team_or_player,
      row.time_played,
      row.enjoys,
      row.wants_to_improve,
      row.goals,
      row.interests_outside,
      ...PLAYER_RATING_QUESTIONS.map((question) => row[question.column]),
      row.coaches_note,
    ])
  );
}

function endCsv(rows: PlayerEndSubmission[]) {
  return toCsv(
    [
      "id",
      "created_at",
      "status",
      "player_full_name",
      "player_dob",
      "player_age",
      "block_name",
      ...PLAYER_RATING_QUESTIONS.map((question) => question.column),
      "improved_most",
      "enjoyed",
      "reached_goals",
      "work_on_next",
      "sessions_helped",
      "wants_to_continue",
      "feedback",
    ],
    rows.map((row) => [
      row.id,
      row.created_at,
      row.status,
      row.player_full_name,
      row.player_dob,
      row.player_age,
      row.block_name,
      ...PLAYER_RATING_QUESTIONS.map((question) => row[question.column]),
      row.improved_most,
      row.enjoyed,
      row.reached_goals,
      row.work_on_next,
      row.sessions_helped,
      row.wants_to_continue,
      row.feedback,
    ])
  );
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
