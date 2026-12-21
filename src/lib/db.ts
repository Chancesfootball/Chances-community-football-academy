import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import type { SubmissionStatus, SubmissionType } from "./constants";

export type PlayerSubmission = {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  parent_name: string;
  email: string;
  phone: string;
  player_first_name: string;
  player_age: number;
  postcode_area: string;
  preferred_session_times: string;
  experience_level: string | null;
  notes: string | null;
  consent: number;
};

export type ReferrerSubmission = {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  name: string;
  organisation_role: string | null;
  email: string;
  phone: string | null;
  enquiry_type: string;
  message: string;
};

export type SponsorSubmission = {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  name: string;
  organisation: string | null;
  email: string;
  phone: string | null;
  package_type: string;
  block_count: number | null;
  message: string | null;
  consent: number;
};

export type VolunteerSubmission = {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  name: string;
  email: string;
  phone: string | null;
  role_interest: string;
  background: string | null;
  availability: string;
  consent: number;
};

const STATUS_TABLES: Record<SubmissionType, string> = {
  player: "player_submissions",
  referrer: "referrer_submissions",
  sponsor: "sponsor_submissions",
  volunteer: "volunteer_submissions",
};

type GlobalDb = typeof globalThis & { __chancesDb?: Database.Database };

function databasePath() {
  const configured = process.env.DATABASE_PATH?.trim();
  if (configured) {
    return path.isAbsolute(configured)
      ? configured
      : path.join(process.cwd(), configured);
  }
  return path.join(process.cwd(), "data", "chances.db");
}

function openDatabase() {
  const file = databasePath();
  fs.mkdirSync(path.dirname(file), { recursive: true });
  const db = new Database(file);
  db.pragma("journal_mode = WAL");
  db.pragma("foreign_keys = ON");
  db.exec(`
    CREATE TABLE IF NOT EXISTS player_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      parent_name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT NOT NULL,
      player_first_name TEXT NOT NULL,
      player_age INTEGER NOT NULL,
      postcode_area TEXT NOT NULL,
      preferred_session_times TEXT NOT NULL,
      experience_level TEXT,
      notes TEXT,
      consent INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS referrer_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      name TEXT NOT NULL,
      organisation_role TEXT,
      email TEXT NOT NULL,
      phone TEXT,
      enquiry_type TEXT NOT NULL,
      message TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS sponsor_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      name TEXT NOT NULL,
      organisation TEXT,
      email TEXT NOT NULL,
      phone TEXT,
      package_type TEXT NOT NULL,
      block_count INTEGER,
      message TEXT,
      consent INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS volunteer_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      name TEXT NOT NULL,
      email TEXT NOT NULL,
      phone TEXT,
      role_interest TEXT NOT NULL,
      background TEXT,
      availability TEXT NOT NULL,
      consent INTEGER NOT NULL
    );
  `);
  return db;
}

export function getDb() {
  const globalDb = globalThis as GlobalDb;
  if (!globalDb.__chancesDb) {
    globalDb.__chancesDb = openDatabase();
  }
  return globalDb.__chancesDb;
}

export function insertPlayerSubmission(input: {
  parentName: string;
  email: string;
  phone: string;
  playerFirstName: string;
  playerAge: number;
  postcodeArea: string;
  preferredSessionTimes: string[];
  experienceLevel: string | null;
  notes: string | null;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO player_submissions (
        created_at, status, parent_name, email, phone, player_first_name,
        player_age, postcode_area, preferred_session_times, experience_level,
        notes, consent
      ) VALUES (?, 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, 1)`
    )
    .run(
      new Date().toISOString(),
      input.parentName,
      input.email,
      input.phone,
      input.playerFirstName,
      input.playerAge,
      input.postcodeArea,
      JSON.stringify(input.preferredSessionTimes),
      input.experienceLevel,
      input.notes
    );
  return Number(result.lastInsertRowid);
}

export function insertReferrerSubmission(input: {
  name: string;
  organisationRole: string | null;
  email: string;
  phone: string | null;
  enquiryType: string;
  message: string;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO referrer_submissions (
        created_at, status, name, organisation_role, email, phone, enquiry_type, message
      ) VALUES (?, 'new', ?, ?, ?, ?, ?, ?)`
    )
    .run(
      new Date().toISOString(),
      input.name,
      input.organisationRole,
      input.email,
      input.phone,
      input.enquiryType,
      input.message
    );
  return Number(result.lastInsertRowid);
}

export function insertSponsorSubmission(input: {
  name: string;
  organisation: string | null;
  email: string;
  phone: string | null;
  packageType: string;
  blockCount: number | null;
  message: string | null;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO sponsor_submissions (
        created_at, status, name, organisation, email, phone, package_type,
        block_count, message, consent
      ) VALUES (?, 'new', ?, ?, ?, ?, ?, ?, ?, 1)`
    )
    .run(
      new Date().toISOString(),
      input.name,
      input.organisation,
      input.email,
      input.phone,
      input.packageType,
      input.blockCount,
      input.message
    );
  return Number(result.lastInsertRowid);
}

export function insertVolunteerSubmission(input: {
  name: string;
  email: string;
  phone: string | null;
  roleInterest: string;
  background: string | null;
  availability: string;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO volunteer_submissions (
        created_at, status, name, email, phone, role_interest, background,
        availability, consent
      ) VALUES (?, 'new', ?, ?, ?, ?, ?, ?, 1)`
    )
    .run(
      new Date().toISOString(),
      input.name,
      input.email,
      input.phone,
      input.roleInterest,
      input.background,
      input.availability
    );
  return Number(result.lastInsertRowid);
}

export function listPlayerSubmissions(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM player_submissions WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as PlayerSubmission[];
  }
  return db
    .prepare(
      `SELECT * FROM player_submissions ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as PlayerSubmission[];
}

export function listReferrerSubmissions(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM referrer_submissions WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as ReferrerSubmission[];
  }
  return db
    .prepare(
      `SELECT * FROM referrer_submissions ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as ReferrerSubmission[];
}

export function listSponsorSubmissions(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM sponsor_submissions WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as SponsorSubmission[];
  }
  return db
    .prepare(
      `SELECT * FROM sponsor_submissions ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as SponsorSubmission[];
}

export function listVolunteerSubmissions(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM volunteer_submissions WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as VolunteerSubmission[];
  }
  return db
    .prepare(
      `SELECT * FROM volunteer_submissions ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as VolunteerSubmission[];
}

export function updateSubmissionStatus(
  type: SubmissionType,
  id: number,
  status: SubmissionStatus
) {
  const db = getDb();
  const table = STATUS_TABLES[type];
  const result = db
    .prepare(`UPDATE ${table} SET status = ? WHERE id = ?`)
    .run(status, id);
  return result.changes > 0;
}
