import Database from "better-sqlite3";
import fs from "node:fs";
import path from "node:path";
import type { SubmissionStatus } from "./constants";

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

export function updateSubmissionStatus(
  type: "player" | "referrer",
  id: number,
  status: SubmissionStatus
) {
  const db = getDb();
  const table = type === "player" ? "player_submissions" : "referrer_submissions";
  const result = db
    .prepare(`UPDATE ${table} SET status = ? WHERE id = ?`)
    .run(status, id);
  return result.changes > 0;
}
