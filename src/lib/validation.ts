import {
  ENQUIRY_TYPES,
  EXPERIENCE_LEVELS,
  LEGACY_ENQUIRY_TYPES,
  PLAYER_AGES,
  SESSION_TIMES,
  SPONSOR_PACKAGES,
  SUBMISSION_STATUSES,
  SUBMISSION_TYPES,
  VOLUNTEER_ROLES,
  type ExperienceLevel,
  type SessionTime,
  type SponsorPackage,
  type SubmissionStatus,
  type SubmissionType,
  type VolunteerRole,
} from "./constants";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const PHONE_RE = /^[+0-9()\s-]{10,20}$/;
const POSTCODE_RE = /^[A-Za-z]{1,2}\d[A-Za-z\d]?(?:\s*\d[A-Za-z]{2})?$/;

export type FieldErrors = Record<string, string>;

function asString(value: unknown) {
  return typeof value === "string" ? value.trim() : "";
}

function clip(value: string, max: number) {
  return value.slice(0, max);
}

export function parsePlayerPayload(body: unknown):
  | { ok: true; data: {
      parentName: string;
      email: string;
      phone: string;
      playerFirstName: string;
      playerAge: number;
      postcodeArea: string;
      preferredSessionTimes: SessionTime[];
      experienceLevel: ExperienceLevel | null;
      notes: string | null;
    } }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const parentName = clip(asString(input.parentName), 120);
  const email = clip(asString(input.email).toLowerCase(), 160);
  const phone = clip(asString(input.phone), 20);
  const playerFirstName = clip(asString(input.playerFirstName), 80);
  const playerAge = Number(input.playerAge);
  const postcodeArea = clip(asString(input.postcodeArea).toUpperCase(), 12);
  const notesRaw = clip(asString(input.notes), 1000);
  const experienceRaw = asString(input.experienceLevel);
  const consent = input.consent === true || input.consent === "true" || input.consent === "on";

  const timesRaw = Array.isArray(input.preferredSessionTimes)
    ? input.preferredSessionTimes
    : typeof input.preferredSessionTimes === "string" && input.preferredSessionTimes
      ? [input.preferredSessionTimes]
      : [];
  const preferredSessionTimes = timesRaw
    .map((item) => asString(item))
    .filter((item): item is SessionTime =>
      (SESSION_TIMES as readonly string[]).includes(item)
    );

  if (parentName.length < 2) errors.parentName = "Please enter the parent or guardian's full name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 10) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (playerFirstName.length < 1) errors.playerFirstName = "Please enter the player's first name.";
  if (!PLAYER_AGES.includes(playerAge as (typeof PLAYER_AGES)[number])) {
    errors.playerAge = "Please choose an age between 12 and 16.";
  }
  if (!POSTCODE_RE.test(postcodeArea)) {
    errors.postcodeArea = "Please enter a postcode area such as SE26 or SE20.";
  }
  if (
    experienceRaw &&
    !(EXPERIENCE_LEVELS as readonly string[]).includes(experienceRaw)
  ) {
    errors.experienceLevel = "Please choose a football experience level.";
  }
  if (!consent) {
    errors.consent = "Please confirm we can contact you about upcoming 3-month blocks.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      parentName,
      email,
      phone,
      playerFirstName,
      playerAge,
      postcodeArea,
      preferredSessionTimes,
      experienceLevel: experienceRaw
        ? (experienceRaw as ExperienceLevel)
        : null,
      notes: notesRaw || null,
    },
  };
}

export function parseReferrerPayload(body: unknown):
  | { ok: true; data: {
      name: string;
      organisationRole: string | null;
      email: string;
      phone: string | null;
      enquiryType: string;
      message: string;
    } }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const name = clip(asString(input.name), 120);
  const organisationRole = clip(asString(input.organisationRole), 160);
  const email = clip(asString(input.email).toLowerCase(), 160);
  const phone = clip(asString(input.phone), 20);
  const enquiryType = asString(input.enquiryType);
  const message = clip(asString(input.message), 2000);

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (phone && (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 10)) {
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  }
  if (
    !(ENQUIRY_TYPES as readonly string[]).includes(enquiryType) &&
    !(LEGACY_ENQUIRY_TYPES as readonly string[]).includes(enquiryType)
  ) {
    errors.enquiryType = "Please choose the type of enquiry.";
  }
  if (message.length < 8) errors.message = "Please add a short message so we know how to help.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      organisationRole: organisationRole || null,
      email,
      phone: phone || null,
      enquiryType,
      message,
    },
  };
}

export function parseSponsorPayload(body: unknown):
  | { ok: true; data: {
      name: string;
      organisation: string | null;
      email: string;
      phone: string | null;
      packageType: SponsorPackage;
      blockCount: number | null;
      message: string | null;
    } }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const name = clip(asString(input.name), 120);
  const organisation = clip(asString(input.organisation), 160);
  const email = clip(asString(input.email).toLowerCase(), 160);
  const phone = clip(asString(input.phone), 20);
  const packageType = asString(input.packageType);
  const message = clip(asString(input.message), 2000);
  const consent = input.consent === true || input.consent === "true" || input.consent === "on";
  const blockCountRaw = asString(String(input.blockCount ?? ""));
  const blockCount = blockCountRaw ? Number(blockCountRaw) : null;

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (phone && (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 10)) {
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  }
  if (!(SPONSOR_PACKAGES as readonly string[]).includes(packageType)) {
    errors.packageType = "Please choose how you would like to support.";
  }
  if (packageType === "Sponsor multiple blocks") {
    if (!Number.isInteger(blockCount) || (blockCount ?? 0) < 2 || (blockCount ?? 0) > 40) {
      errors.blockCount = "Please enter how many 3-month blocks you would like to sponsor.";
    }
  }
  if (packageType === "Discuss another package" && message.length < 8) {
    errors.message = "Please add a short note about the package you have in mind.";
  }
  if (!consent) {
    errors.consent = "Please confirm we can contact you about supporting the academy.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      organisation: organisation || null,
      email,
      phone: phone || null,
      packageType: packageType as SponsorPackage,
      blockCount: packageType === "Sponsor multiple blocks" ? blockCount : null,
      message: message || null,
    },
  };
}

export function parseVolunteerPayload(body: unknown):
  | { ok: true; data: {
      name: string;
      email: string;
      phone: string | null;
      roleInterest: VolunteerRole;
      background: string | null;
      availability: string;
    } }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const name = clip(asString(input.name), 120);
  const email = clip(asString(input.email).toLowerCase(), 160);
  const phone = clip(asString(input.phone), 20);
  const roleInterest = asString(input.roleInterest);
  const background = clip(asString(input.background), 2000);
  const availability = clip(asString(input.availability), 1000);
  const consent = input.consent === true || input.consent === "true" || input.consent === "on";

  if (name.length < 2) errors.name = "Please enter your name.";
  if (!EMAIL_RE.test(email)) errors.email = "Please enter a valid email address.";
  if (phone && (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 10)) {
    errors.phone = "Please enter a valid phone number, or leave this blank.";
  }
  if (!(VOLUNTEER_ROLES as readonly string[]).includes(roleInterest)) {
    errors.roleInterest = "Please choose Coach, Support Staff, or Other.";
  }
  if (availability.length < 4) {
    errors.availability = "Please tell us when you are usually available.";
  }
  if (!consent) {
    errors.consent = "Please confirm we can contact you about volunteering.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      name,
      email,
      phone: phone || null,
      roleInterest: roleInterest as VolunteerRole,
      background: background || null,
      availability,
    },
  };
}

export function parseStatus(value: unknown): SubmissionStatus | null {
  return typeof value === "string" &&
    (SUBMISSION_STATUSES as readonly string[]).includes(value)
    ? (value as SubmissionStatus)
    : null;
}

export function parseSubmissionType(value: unknown): SubmissionType | null {
  return typeof value === "string" &&
    (SUBMISSION_TYPES as readonly string[]).includes(value)
    ? (value as SubmissionType)
    : null;
}
