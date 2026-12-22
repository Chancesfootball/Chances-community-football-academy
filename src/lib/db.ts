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

export type GuardianRegistration = {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  player_full_name: string;
  player_dob: string;
  player_address: string;
  player_postcode: string;
  player_school: string | null;
  guardian_full_name: string;
  guardian_relationship: string;
  guardian_phone: string;
  guardian_email: string;
  guardian_address: string | null;
  parental_responsibility: number;
  second_guardian_name: string | null;
  second_guardian_relationship: string | null;
  second_guardian_phone: string | null;
  second_guardian_email: string | null;
  emergency1_name: string;
  emergency1_relationship: string;
  emergency1_phone: string;
  emergency2_name: string | null;
  emergency2_relationship: string | null;
  emergency2_phone: string | null;
  medical_conditions: string;
  medical_conditions_details: string | null;
  allergies: string;
  allergies_details: string | null;
  medication: string;
  medication_details: string | null;
  medication_brought: string | null;
  asthma_inhaler: string;
  asthma_inhaler_details: string | null;
  injuries_last_12_months: string;
  injuries_details: string | null;
  additional_needs: string;
  additional_needs_details: string | null;
  first_aid_consent: number;
  travel_home_alone: string;
  collectors: string | null;
  must_not_collect: string | null;
  if_nobody_collects: string | null;
  take_part_consent: number;
  photo_video_consent: number;
  privacy_read: number;
  accuracy_declaration: number;
  signature_name: string;
};

export type CodeOfConductSubmission = {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  player_full_name: string;
  player_dob: string | null;
  player_age: number | null;
  read_commitment: number;
  read_attendance: number;
  read_behaviour: number;
  read_attitude: number;
  read_teamwork: number;
  read_principles: number;
  read_respect: number;
  read_safety: number;
  read_talking: number;
  read_if_not_followed: number;
  agree_to_follow: number;
  signature_name: string;
  guardian_name: string | null;
  guardian_read: number;
};

const STATUS_TABLES: Record<SubmissionType, string> = {
  player: "player_submissions",
  referrer: "referrer_submissions",
  sponsor: "sponsor_submissions",
  volunteer: "volunteer_submissions",
  guardian: "guardian_registrations",
  conduct: "code_of_conduct_submissions",
  start: "player_start_submissions",
  end: "player_end_submissions",
};

export type PlayerRatings = {
  rating_passing: number;
  rating_dribbling: number;
  rating_shooting: number;
  rating_defending: number;
  rating_understanding: number;
  rating_confidence: number;
  rating_teamwork: number;
  rating_communication: number;
  rating_listening: number;
  rating_effort: number;
  rating_resilience: number;
  rating_respect: number;
  rating_pride: number;
};

export type PlayerStartSubmission = PlayerRatings & {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  player_full_name: string;
  player_dob: string | null;
  player_age: number | null;
  block_name: string;
  favourite_position: string;
  favourite_team_or_player: string;
  time_played: string;
  enjoys: string;
  wants_to_improve: string;
  goals: string;
  interests_outside: string | null;
  coaches_note: string | null;
};

export type PlayerEndSubmission = PlayerRatings & {
  id: number;
  created_at: string;
  status: SubmissionStatus;
  player_full_name: string;
  player_dob: string | null;
  player_age: number | null;
  block_name: string;
  improved_most: string;
  enjoyed: string;
  reached_goals: string;
  work_on_next: string;
  sessions_helped: string;
  wants_to_continue: string;
  feedback: string | null;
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

    CREATE TABLE IF NOT EXISTS guardian_registrations (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      player_full_name TEXT NOT NULL,
      player_dob TEXT NOT NULL,
      player_address TEXT NOT NULL,
      player_postcode TEXT NOT NULL,
      player_school TEXT,
      guardian_full_name TEXT NOT NULL,
      guardian_relationship TEXT NOT NULL,
      guardian_phone TEXT NOT NULL,
      guardian_email TEXT NOT NULL,
      guardian_address TEXT,
      parental_responsibility INTEGER NOT NULL,
      second_guardian_name TEXT,
      second_guardian_relationship TEXT,
      second_guardian_phone TEXT,
      second_guardian_email TEXT,
      emergency1_name TEXT NOT NULL,
      emergency1_relationship TEXT NOT NULL,
      emergency1_phone TEXT NOT NULL,
      emergency2_name TEXT,
      emergency2_relationship TEXT,
      emergency2_phone TEXT,
      medical_conditions TEXT NOT NULL,
      medical_conditions_details TEXT,
      allergies TEXT NOT NULL,
      allergies_details TEXT,
      medication TEXT NOT NULL,
      medication_details TEXT,
      medication_brought TEXT,
      asthma_inhaler TEXT NOT NULL,
      asthma_inhaler_details TEXT,
      injuries_last_12_months TEXT NOT NULL,
      injuries_details TEXT,
      additional_needs TEXT NOT NULL,
      additional_needs_details TEXT,
      first_aid_consent INTEGER NOT NULL,
      travel_home_alone TEXT NOT NULL,
      collectors TEXT,
      must_not_collect TEXT,
      if_nobody_collects TEXT,
      take_part_consent INTEGER NOT NULL,
      photo_video_consent INTEGER NOT NULL,
      privacy_read INTEGER NOT NULL,
      accuracy_declaration INTEGER NOT NULL,
      signature_name TEXT NOT NULL
    );

    CREATE TABLE IF NOT EXISTS code_of_conduct_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      player_full_name TEXT NOT NULL,
      player_dob TEXT,
      player_age INTEGER,
      read_commitment INTEGER NOT NULL,
      read_attendance INTEGER NOT NULL,
      read_behaviour INTEGER NOT NULL,
      read_attitude INTEGER NOT NULL,
      read_teamwork INTEGER NOT NULL,
      read_principles INTEGER NOT NULL,
      read_respect INTEGER NOT NULL,
      read_safety INTEGER NOT NULL,
      read_talking INTEGER NOT NULL DEFAULT 0,
      read_if_not_followed INTEGER NOT NULL,
      agree_to_follow INTEGER NOT NULL,
      signature_name TEXT NOT NULL,
      guardian_name TEXT,
      guardian_read INTEGER NOT NULL
    );

    CREATE TABLE IF NOT EXISTS player_start_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      player_full_name TEXT NOT NULL,
      player_dob TEXT,
      player_age INTEGER,
      block_name TEXT NOT NULL,
      favourite_position TEXT NOT NULL,
      favourite_team_or_player TEXT NOT NULL,
      time_played TEXT NOT NULL,
      enjoys TEXT NOT NULL,
      wants_to_improve TEXT NOT NULL,
      goals TEXT NOT NULL,
      interests_outside TEXT,
      rating_passing INTEGER NOT NULL,
      rating_dribbling INTEGER NOT NULL,
      rating_shooting INTEGER NOT NULL,
      rating_defending INTEGER NOT NULL,
      rating_understanding INTEGER NOT NULL,
      rating_confidence INTEGER NOT NULL,
      rating_teamwork INTEGER NOT NULL,
      rating_communication INTEGER NOT NULL,
      rating_listening INTEGER NOT NULL,
      rating_effort INTEGER NOT NULL,
      rating_resilience INTEGER NOT NULL,
      rating_respect INTEGER NOT NULL,
      rating_pride INTEGER NOT NULL,
      coaches_note TEXT
    );

    CREATE TABLE IF NOT EXISTS player_end_submissions (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      created_at TEXT NOT NULL,
      status TEXT NOT NULL DEFAULT 'new',
      player_full_name TEXT NOT NULL,
      player_dob TEXT,
      player_age INTEGER,
      block_name TEXT NOT NULL,
      rating_passing INTEGER NOT NULL,
      rating_dribbling INTEGER NOT NULL,
      rating_shooting INTEGER NOT NULL,
      rating_defending INTEGER NOT NULL,
      rating_understanding INTEGER NOT NULL,
      rating_confidence INTEGER NOT NULL,
      rating_teamwork INTEGER NOT NULL,
      rating_communication INTEGER NOT NULL,
      rating_listening INTEGER NOT NULL,
      rating_effort INTEGER NOT NULL,
      rating_resilience INTEGER NOT NULL,
      rating_respect INTEGER NOT NULL,
      rating_pride INTEGER NOT NULL,
      improved_most TEXT NOT NULL,
      enjoyed TEXT NOT NULL,
      reached_goals TEXT NOT NULL,
      work_on_next TEXT NOT NULL,
      sessions_helped TEXT NOT NULL,
      wants_to_continue TEXT NOT NULL,
      feedback TEXT
    );
  `);
  ensureColumn(db, "code_of_conduct_submissions", "read_talking", "INTEGER NOT NULL DEFAULT 0");
  return db;
}

function ensureColumn(
  db: Database.Database,
  table: string,
  column: string,
  definition: string
) {
  const columns = db.prepare(`PRAGMA table_info(${table})`).all() as { name: string }[];
  if (!columns.some((item) => item.name === column)) {
    db.exec(`ALTER TABLE ${table} ADD COLUMN ${column} ${definition}`);
  }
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

export function insertGuardianRegistration(input: {
  playerFullName: string;
  playerDob: string;
  playerAddress: string;
  playerPostcode: string;
  playerSchool: string | null;
  guardianFullName: string;
  guardianRelationship: string;
  guardianPhone: string;
  guardianEmail: string;
  guardianAddress: string | null;
  secondGuardianName: string | null;
  secondGuardianRelationship: string | null;
  secondGuardianPhone: string | null;
  secondGuardianEmail: string | null;
  emergency1Name: string;
  emergency1Relationship: string;
  emergency1Phone: string;
  emergency2Name: string | null;
  emergency2Relationship: string | null;
  emergency2Phone: string | null;
  medicalConditions: string;
  medicalConditionsDetails: string | null;
  allergies: string;
  allergiesDetails: string | null;
  medication: string;
  medicationDetails: string | null;
  medicationBrought: string | null;
  asthmaInhaler: string;
  asthmaInhalerDetails: string | null;
  injuriesLast12Months: string;
  injuriesDetails: string | null;
  additionalNeeds: string;
  additionalNeedsDetails: string | null;
  travelHomeAlone: string;
  collectors: string | null;
  mustNotCollect: string | null;
  ifNobodyCollects: string | null;
  photoVideoConsent: boolean;
  signatureName: string;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO guardian_registrations (
        created_at, status, player_full_name, player_dob, player_address, player_postcode,
        player_school, guardian_full_name, guardian_relationship, guardian_phone, guardian_email,
        guardian_address, parental_responsibility, second_guardian_name, second_guardian_relationship,
        second_guardian_phone, second_guardian_email, emergency1_name, emergency1_relationship,
        emergency1_phone, emergency2_name, emergency2_relationship, emergency2_phone,
        medical_conditions, medical_conditions_details, allergies, allergies_details, medication,
        medication_details, medication_brought, asthma_inhaler, asthma_inhaler_details,
        injuries_last_12_months, injuries_details, additional_needs, additional_needs_details,
        first_aid_consent, travel_home_alone, collectors, must_not_collect, if_nobody_collects,
        take_part_consent, photo_video_consent, privacy_read, accuracy_declaration, signature_name
      ) VALUES (
        ?, 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, 1, ?, ?, ?, ?, 1, ?, 1, 1, ?
      )`
    )
    .run(
      new Date().toISOString(),
      input.playerFullName,
      input.playerDob,
      input.playerAddress,
      input.playerPostcode,
      input.playerSchool,
      input.guardianFullName,
      input.guardianRelationship,
      input.guardianPhone,
      input.guardianEmail,
      input.guardianAddress,
      input.secondGuardianName,
      input.secondGuardianRelationship,
      input.secondGuardianPhone,
      input.secondGuardianEmail,
      input.emergency1Name,
      input.emergency1Relationship,
      input.emergency1Phone,
      input.emergency2Name,
      input.emergency2Relationship,
      input.emergency2Phone,
      input.medicalConditions,
      input.medicalConditionsDetails,
      input.allergies,
      input.allergiesDetails,
      input.medication,
      input.medicationDetails,
      input.medicationBrought,
      input.asthmaInhaler,
      input.asthmaInhalerDetails,
      input.injuriesLast12Months,
      input.injuriesDetails,
      input.additionalNeeds,
      input.additionalNeedsDetails,
      input.travelHomeAlone,
      input.collectors,
      input.mustNotCollect,
      input.ifNobodyCollects,
      input.photoVideoConsent ? 1 : 0,
      input.signatureName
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

export function insertCodeOfConductSubmission(input: {
  playerFullName: string;
  playerDob: string | null;
  playerAge: number | null;
  guardianName: string | null;
  guardianRead: boolean;
  signatureName: string;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO code_of_conduct_submissions (
        created_at, status, player_full_name, player_dob, player_age,
        read_commitment, read_attendance, read_behaviour, read_attitude, read_teamwork,
        read_principles, read_respect, read_safety, read_talking, read_if_not_followed, agree_to_follow,
        signature_name, guardian_name, guardian_read
      ) VALUES (?, 'new', ?, ?, ?, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, ?, ?, ?)`
    )
    .run(
      new Date().toISOString(),
      input.playerFullName,
      input.playerDob,
      input.playerAge,
      input.signatureName,
      input.guardianName,
      input.guardianRead ? 1 : 0
    );
  return Number(result.lastInsertRowid);
}

export function listGuardianRegistrations(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM guardian_registrations WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as GuardianRegistration[];
  }
  return db
    .prepare(
      `SELECT * FROM guardian_registrations ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as GuardianRegistration[];
}

export function listCodeOfConductSubmissions(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM code_of_conduct_submissions WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as CodeOfConductSubmission[];
  }
  return db
    .prepare(
      `SELECT * FROM code_of_conduct_submissions ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as CodeOfConductSubmission[];
}

const RATING_COLUMNS = [
  "rating_passing",
  "rating_dribbling",
  "rating_shooting",
  "rating_defending",
  "rating_understanding",
  "rating_confidence",
  "rating_teamwork",
  "rating_communication",
  "rating_listening",
  "rating_effort",
  "rating_resilience",
  "rating_respect",
  "rating_pride",
] as const;

export function insertPlayerStartSubmission(input: {
  playerFullName: string;
  playerDob: string | null;
  playerAge: number | null;
  blockName: string;
  favouritePosition: string;
  favouriteTeamOrPlayer: string;
  timePlayed: string;
  enjoys: string;
  wantsToImprove: string;
  goals: string;
  interestsOutside: string | null;
  ratings: Record<(typeof RATING_COLUMNS)[number], number>;
  coachesNote: string | null;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO player_start_submissions (
        created_at, status, player_full_name, player_dob, player_age, block_name,
        favourite_position, favourite_team_or_player, time_played, enjoys, wants_to_improve,
        goals, interests_outside, rating_passing, rating_dribbling, rating_shooting,
        rating_defending, rating_understanding, rating_confidence, rating_teamwork,
        rating_communication, rating_listening, rating_effort, rating_resilience,
        rating_respect, rating_pride, coaches_note
      ) VALUES (?, 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      new Date().toISOString(),
      input.playerFullName,
      input.playerDob,
      input.playerAge,
      input.blockName,
      input.favouritePosition,
      input.favouriteTeamOrPlayer,
      input.timePlayed,
      input.enjoys,
      input.wantsToImprove,
      input.goals,
      input.interestsOutside,
      input.ratings.rating_passing,
      input.ratings.rating_dribbling,
      input.ratings.rating_shooting,
      input.ratings.rating_defending,
      input.ratings.rating_understanding,
      input.ratings.rating_confidence,
      input.ratings.rating_teamwork,
      input.ratings.rating_communication,
      input.ratings.rating_listening,
      input.ratings.rating_effort,
      input.ratings.rating_resilience,
      input.ratings.rating_respect,
      input.ratings.rating_pride,
      input.coachesNote
    );
  return Number(result.lastInsertRowid);
}

export function insertPlayerEndSubmission(input: {
  playerFullName: string;
  playerDob: string | null;
  playerAge: number | null;
  blockName: string;
  ratings: Record<(typeof RATING_COLUMNS)[number], number>;
  improvedMost: string;
  enjoyed: string;
  reachedGoals: string;
  workOnNext: string;
  sessionsHelped: string;
  wantsToContinue: string;
  feedback: string | null;
}) {
  const db = getDb();
  const result = db
    .prepare(
      `INSERT INTO player_end_submissions (
        created_at, status, player_full_name, player_dob, player_age, block_name,
        rating_passing, rating_dribbling, rating_shooting, rating_defending,
        rating_understanding, rating_confidence, rating_teamwork, rating_communication,
        rating_listening, rating_effort, rating_resilience, rating_respect, rating_pride,
        improved_most, enjoyed, reached_goals, work_on_next, sessions_helped,
        wants_to_continue, feedback
      ) VALUES (?, 'new', ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`
    )
    .run(
      new Date().toISOString(),
      input.playerFullName,
      input.playerDob,
      input.playerAge,
      input.blockName,
      input.ratings.rating_passing,
      input.ratings.rating_dribbling,
      input.ratings.rating_shooting,
      input.ratings.rating_defending,
      input.ratings.rating_understanding,
      input.ratings.rating_confidence,
      input.ratings.rating_teamwork,
      input.ratings.rating_communication,
      input.ratings.rating_listening,
      input.ratings.rating_effort,
      input.ratings.rating_resilience,
      input.ratings.rating_respect,
      input.ratings.rating_pride,
      input.improvedMost,
      input.enjoyed,
      input.reachedGoals,
      input.workOnNext,
      input.sessionsHelped,
      input.wantsToContinue,
      input.feedback
    );
  return Number(result.lastInsertRowid);
}

export function listPlayerStartSubmissions(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM player_start_submissions WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as PlayerStartSubmission[];
  }
  return db
    .prepare(
      `SELECT * FROM player_start_submissions ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as PlayerStartSubmission[];
}

export function listPlayerEndSubmissions(status?: string) {
  const db = getDb();
  if (status && status !== "all") {
    return db
      .prepare(
        `SELECT * FROM player_end_submissions WHERE status = ? ORDER BY datetime(created_at) DESC, id DESC`
      )
      .all(status) as PlayerEndSubmission[];
  }
  return db
    .prepare(
      `SELECT * FROM player_end_submissions ORDER BY datetime(created_at) DESC, id DESC`
    )
    .all() as PlayerEndSubmission[];
}

export function deleteSubmission(type: SubmissionType, id: number) {
  const db = getDb();
  const table = STATUS_TABLES[type];
  const result = db.prepare(`DELETE FROM ${table} WHERE id = ?`).run(id);
  return result.changes > 0;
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
