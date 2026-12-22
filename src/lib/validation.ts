import {
  ENQUIRY_TYPES,
  EXPERIENCE_LEVELS,
  CONTINUE_CHOICES,
  GOAL_OUTCOMES,
  LEGACY_ENQUIRY_TYPES,
  LEGACY_SPONSOR_PACKAGES,
  PLAYER_AGES,
  PLAYER_RATING_QUESTIONS,
  SESSION_TIMES,
  SPONSOR_PACKAGES,
  SUBMISSION_STATUSES,
  SUBMISSION_TYPES,
  VOLUNTEER_ROLES,
  YES_NO,
  type ExperienceLevel,
  type SessionTime,
  type SponsorPackage,
  type SubmissionStatus,
  type SubmissionType,
  type VolunteerRole,
  type YesNo,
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
  if (
    !(SPONSOR_PACKAGES as readonly string[]).includes(packageType) &&
    !(LEGACY_SPONSOR_PACKAGES as readonly string[]).includes(packageType)
  ) {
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

function asYesNo(value: unknown): YesNo | "" {
  const text = asString(value).toLowerCase();
  return (YES_NO as readonly string[]).includes(text) ? (text as YesNo) : "";
}

function asBool(value: unknown) {
  return value === true || value === "true" || value === "on" || value === "yes";
}

function ageFromDob(dob: string) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(dob);
  if (!match) return null;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(Date.UTC(year, month - 1, day));
  if (
    date.getUTCFullYear() !== year ||
    date.getUTCMonth() !== month - 1 ||
    date.getUTCDate() !== day
  ) {
    return null;
  }
  const today = new Date();
  let age = today.getUTCFullYear() - year;
  const monthDiff = today.getUTCMonth() - (month - 1);
  if (monthDiff < 0 || (monthDiff === 0 && today.getUTCDate() < day)) age -= 1;
  return age;
}

function optionalContact(
  errors: FieldErrors,
  prefix: string,
  name: string,
  relationship: string,
  phone: string,
  email?: string
) {
  const filled = Boolean(name || relationship || phone || email);
  if (!filled) return;
  if (name.length < 2) errors[`${prefix}Name`] = "Please enter a full name, or leave this contact blank.";
  if (relationship.length < 2) {
    errors[`${prefix}Relationship`] = "Please enter the relationship, or leave this contact blank.";
  }
  if (!PHONE_RE.test(phone) || phone.replace(/\D/g, "").length < 10) {
    errors[`${prefix}Phone`] = "Please enter a valid phone number, or leave this contact blank.";
  }
  if (email !== undefined && email && !EMAIL_RE.test(email)) {
    errors[`${prefix}Email`] = "Please enter a valid email address, or leave this blank.";
  }
}

function requireYesNoDetails(
  errors: FieldErrors,
  key: string,
  answer: string,
  details: string,
  label: string,
  detailsKey = `${key}Details`
) {
  if (!(YES_NO as readonly string[]).includes(answer)) {
    errors[key] = `Please choose yes or no for ${label}.`;
  }
  if (answer === "yes" && details.length < 2) {
    errors[detailsKey] = `Please give details, or choose no and write none.`;
  }
}

export type GuardianRegistrationInput = {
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
  medicalConditions: YesNo;
  medicalConditionsDetails: string | null;
  allergies: YesNo;
  allergiesDetails: string | null;
  medication: YesNo;
  medicationDetails: string | null;
  medicationBrought: string | null;
  asthmaInhaler: YesNo;
  asthmaInhalerDetails: string | null;
  injuriesLast12Months: YesNo;
  injuriesDetails: string | null;
  additionalNeeds: YesNo;
  additionalNeedsDetails: string | null;
  travelHomeAlone: YesNo;
  collectors: string | null;
  mustNotCollect: string | null;
  ifNobodyCollects: string | null;
  photoVideoConsent: boolean;
  signatureName: string;
};

export function parseGuardianPayload(body: unknown):
  | { ok: true; data: GuardianRegistrationInput }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const playerFullName = clip(asString(input.playerFullName), 120);
  const playerDob = clip(asString(input.playerDob), 10);
  const playerAddress = clip(asString(input.playerAddress), 240);
  const playerPostcode = clip(asString(input.playerPostcode).toUpperCase(), 12);
  const playerSchool = clip(asString(input.playerSchool), 160);
  const guardianFullName = clip(asString(input.guardianFullName), 120);
  const guardianRelationship = clip(asString(input.guardianRelationship), 80);
  const guardianPhone = clip(asString(input.guardianPhone), 20);
  const guardianEmail = clip(asString(input.guardianEmail).toLowerCase(), 160);
  const guardianAddress = clip(asString(input.guardianAddress), 240);
  const secondGuardianName = clip(asString(input.secondGuardianName), 120);
  const secondGuardianRelationship = clip(asString(input.secondGuardianRelationship), 80);
  const secondGuardianPhone = clip(asString(input.secondGuardianPhone), 20);
  const secondGuardianEmail = clip(asString(input.secondGuardianEmail).toLowerCase(), 160);
  const emergency1Name = clip(asString(input.emergency1Name), 120);
  const emergency1Relationship = clip(asString(input.emergency1Relationship), 80);
  const emergency1Phone = clip(asString(input.emergency1Phone), 20);
  const emergency2Name = clip(asString(input.emergency2Name), 120);
  const emergency2Relationship = clip(asString(input.emergency2Relationship), 80);
  const emergency2Phone = clip(asString(input.emergency2Phone), 20);
  const medicalConditions = asYesNo(input.medicalConditions);
  const medicalConditionsDetails = clip(asString(input.medicalConditionsDetails), 1000);
  const allergies = asYesNo(input.allergies);
  const allergiesDetails = clip(asString(input.allergiesDetails), 1000);
  const medication = asYesNo(input.medication);
  const medicationDetails = clip(asString(input.medicationDetails), 1000);
  const medicationBrought = asString(input.medicationBrought).toLowerCase();
  const asthmaInhaler = asYesNo(input.asthmaInhaler);
  const asthmaInhalerDetails = clip(asString(input.asthmaInhalerDetails), 1000);
  const injuriesLast12Months = asYesNo(input.injuriesLast12Months);
  const injuriesDetails = clip(asString(input.injuriesDetails), 1000);
  const additionalNeeds = asYesNo(input.additionalNeeds);
  const additionalNeedsDetails = clip(asString(input.additionalNeedsDetails), 1000);
  const travelHomeAlone = asYesNo(input.travelHomeAlone);
  const collectors = clip(asString(input.collectors), 500);
  const mustNotCollect = clip(asString(input.mustNotCollect), 500);
  const ifNobodyCollects = clip(asString(input.ifNobodyCollects), 500);
  const signatureName = clip(asString(input.signatureName), 120);

  if (playerFullName.length < 2) errors.playerFullName = "Please enter the player's full name.";
  const age = ageFromDob(playerDob);
  if (age == null) errors.playerDob = "Please enter the player's date of birth.";
  else if (age < 12 || age > 16) {
    errors.playerDob = "This form is for players aged 12 to 16.";
  }
  if (playerAddress.length < 8) errors.playerAddress = "Please enter the player's home address.";
  if (!POSTCODE_RE.test(playerPostcode)) {
    errors.playerPostcode = "Please enter a valid postcode.";
  }
  if (guardianFullName.length < 2) errors.guardianFullName = "Please enter the parent or guardian's full name.";
  if (guardianRelationship.length < 2) {
    errors.guardianRelationship = "Please enter the relationship to the player.";
  }
  if (!PHONE_RE.test(guardianPhone) || guardianPhone.replace(/\D/g, "").length < 10) {
    errors.guardianPhone = "Please enter a valid phone number.";
  }
  if (!EMAIL_RE.test(guardianEmail)) errors.guardianEmail = "Please enter a valid email address.";
  if (!asBool(input.parentalResponsibility)) {
    errors.parentalResponsibility = "Please confirm that you have parental responsibility for this player.";
  }

  optionalContact(
    errors,
    "secondGuardian",
    secondGuardianName,
    secondGuardianRelationship,
    secondGuardianPhone,
    secondGuardianEmail
  );

  if (emergency1Name.length < 2) errors.emergency1Name = "Please enter the first emergency contact's name.";
  if (emergency1Relationship.length < 2) {
    errors.emergency1Relationship = "Please enter the first emergency contact's relationship to the player.";
  }
  if (!PHONE_RE.test(emergency1Phone) || emergency1Phone.replace(/\D/g, "").length < 10) {
    errors.emergency1Phone = "Please enter the first emergency contact's phone number.";
  }
  optionalContact(
    errors,
    "emergency2",
    emergency2Name,
    emergency2Relationship,
    emergency2Phone
  );

  requireYesNoDetails(errors, "medicalConditions", medicalConditions, medicalConditionsDetails, "medical conditions");
  requireYesNoDetails(errors, "allergies", allergies, allergiesDetails, "allergies");
  requireYesNoDetails(errors, "medication", medication, medicationDetails, "medication");
  if (medication === "yes" && medicationBrought !== "yes" && medicationBrought !== "no") {
    errors.medicationBrought = "Please say whether the player brings this medication to sessions.";
  }
  requireYesNoDetails(errors, "asthmaInhaler", asthmaInhaler, asthmaInhalerDetails, "asthma or an inhaler");
  requireYesNoDetails(
    errors,
    "injuriesLast12Months",
    injuriesLast12Months,
    injuriesDetails,
    "injuries in the last 12 months",
    "injuriesDetails"
  );
  requireYesNoDetails(errors, "additionalNeeds", additionalNeeds, additionalNeedsDetails, "disabilities or additional needs");

  if (!asBool(input.firstAidConsent)) {
    errors.firstAidConsent =
      "Please confirm permission for first aid to be given and for emergency services to be contacted if needed.";
  }
  if (!(YES_NO as readonly string[]).includes(travelHomeAlone)) {
    errors.travelHomeAlone = "Please say whether the player is allowed to travel home alone.";
  }
  if (travelHomeAlone === "no" && collectors.length < 2) {
    errors.collectors = "Please name the people allowed to collect the player.";
  }
  if (!asBool(input.takePartConsent)) {
    errors.takePartConsent = "Please confirm permission for the player to take part.";
  }
  if (!asBool(input.privacyRead)) {
    errors.privacyRead = "Please confirm that you have read the privacy notice.";
  }
  if (!asBool(input.accuracyDeclaration)) {
    errors.accuracyDeclaration = "Please confirm that the details are accurate.";
  }
  if (signatureName.length < 2) {
    errors.signatureName = "Please type your full name as your signature.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  const detailsOrNone = (answer: YesNo, details: string) =>
    answer === "yes" ? details : details || "None";

  return {
    ok: true,
    data: {
      playerFullName,
      playerDob,
      playerAddress,
      playerPostcode,
      playerSchool: playerSchool || null,
      guardianFullName,
      guardianRelationship,
      guardianPhone,
      guardianEmail,
      guardianAddress: guardianAddress || null,
      secondGuardianName: secondGuardianName || null,
      secondGuardianRelationship: secondGuardianRelationship || null,
      secondGuardianPhone: secondGuardianPhone || null,
      secondGuardianEmail: secondGuardianEmail || null,
      emergency1Name,
      emergency1Relationship,
      emergency1Phone,
      emergency2Name: emergency2Name || null,
      emergency2Relationship: emergency2Relationship || null,
      emergency2Phone: emergency2Phone || null,
      medicalConditions: medicalConditions as YesNo,
      medicalConditionsDetails: detailsOrNone(medicalConditions as YesNo, medicalConditionsDetails),
      allergies: allergies as YesNo,
      allergiesDetails: detailsOrNone(allergies as YesNo, allergiesDetails),
      medication: medication as YesNo,
      medicationDetails: detailsOrNone(medication as YesNo, medicationDetails),
      medicationBrought: medication === "yes" ? medicationBrought : "not applicable",
      asthmaInhaler: asthmaInhaler as YesNo,
      asthmaInhalerDetails: detailsOrNone(asthmaInhaler as YesNo, asthmaInhalerDetails),
      injuriesLast12Months: injuriesLast12Months as YesNo,
      injuriesDetails: detailsOrNone(injuriesLast12Months as YesNo, injuriesDetails),
      additionalNeeds: additionalNeeds as YesNo,
      additionalNeedsDetails: detailsOrNone(additionalNeeds as YesNo, additionalNeedsDetails),
      travelHomeAlone: travelHomeAlone as YesNo,
      collectors: travelHomeAlone === "no" ? collectors : collectors || null,
      mustNotCollect: mustNotCollect || null,
      ifNobodyCollects: ifNobodyCollects || null,
      photoVideoConsent: asBool(input.photoVideoConsent),
      signatureName,
    },
  };
}

export type CodeOfConductInput = {
  playerFullName: string;
  playerDob: string | null;
  playerAge: number | null;
  guardianName: string | null;
  guardianRead: boolean;
  signatureName: string;
};

export function parseCodeOfConductPayload(body: unknown):
  | { ok: true; data: CodeOfConductInput }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const playerFullName = clip(asString(input.playerFullName), 120);
  const playerDob = clip(asString(input.playerDob), 10);
  const playerAgeRaw = asString(String(input.playerAge ?? ""));
  const playerAge = playerAgeRaw ? Number(playerAgeRaw) : null;
  const guardianName = clip(asString(input.guardianName), 120);
  const guardianRead = asBool(input.guardianRead);
  const signatureName = clip(asString(input.signatureName), 120);

  if (playerFullName.length < 2) errors.playerFullName = "Please enter the player's full name.";

  const ageFromDate = playerDob ? ageFromDob(playerDob) : null;
  if (playerDob && ageFromDate == null) {
    errors.playerDob = "Please enter a valid date of birth, or leave it blank and enter an age.";
  } else if (ageFromDate != null && (ageFromDate < 12 || ageFromDate > 16)) {
    errors.playerDob = "This form is for players aged 12 to 16.";
  }

  if (playerAgeRaw && (!Number.isInteger(playerAge) || (playerAge ?? 0) < 12 || (playerAge ?? 0) > 16)) {
    errors.playerAge = "Please choose an age between 12 and 16, or leave it blank and enter a date of birth.";
  }

  if (!playerDob && !playerAgeRaw) {
    errors.playerDob = "Please enter the player's date of birth or age.";
    errors.playerAge = "Please enter the player's date of birth or age.";
  }

  if (ageFromDate != null && playerAge != null && ageFromDate !== playerAge) {
    errors.playerAge = "Please check that the age matches the date of birth.";
  }

  const sectionChecks: Array<[string, string]> = [
    ["readCommitment", "Please confirm that you have read the commitment section."],
    ["readAttendance", "Please confirm that you have read the attendance and punctuality section."],
    ["readBehaviour", "Please confirm that you have read the behaviour section."],
    ["readAttitude", "Please confirm that you have read the attitude section."],
    ["readTeamwork", "Please confirm that you have read the teamwork and respect section."],
    ["readPrinciples", "Please confirm that you have read the principles section."],
    ["readRespect", "Please confirm that you have read the respect and inclusion section."],
    ["readSafety", "Please confirm that you have read the safety section."],
    ["readTalking", "Please confirm that you have read the talking to us section."],
    ["readIfNotFollowed", "Please confirm that you have read what happens if the code is not followed."],
  ];
  for (const [key, message] of sectionChecks) {
    if (!asBool(input[key])) errors[key] = message;
  }
  if (!asBool(input.agreeToFollow)) {
    errors.agreeToFollow = "Please confirm that you agree to follow this code of conduct.";
  }
  if (signatureName.length < 2) {
    errors.signatureName = "Please type the player's full name as the signature.";
  }
  if (guardianRead && guardianName.length < 2) {
    errors.guardianName = "Please enter the parent or guardian's name, or leave the guardian confirmation unticked.";
  }
  if (guardianName && !guardianRead) {
    errors.guardianRead = "Please confirm that the parent or guardian has read the code, or leave the guardian name blank.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      playerFullName,
      playerDob: playerDob || null,
      playerAge: playerAge ?? ageFromDate,
      guardianName: guardianName || null,
      guardianRead,
      signatureName,
    },
  };
}

export type PlayerRatingValues = Record<
  (typeof PLAYER_RATING_QUESTIONS)[number]["column"],
  number
>;

export type PlayerStartInput = {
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
  ratings: PlayerRatingValues;
  coachesNote: string | null;
};

export type PlayerEndInput = {
  playerFullName: string;
  playerDob: string | null;
  playerAge: number | null;
  blockName: string;
  ratings: PlayerRatingValues;
  improvedMost: string;
  enjoyed: string;
  reachedGoals: string;
  workOnNext: string;
  sessionsHelped: string;
  wantsToContinue: string;
  feedback: string | null;
};

function parsePlayerIdentity(input: Record<string, unknown>, errors: FieldErrors) {
  const playerFullName = clip(asString(input.playerFullName), 120);
  const playerDob = clip(asString(input.playerDob), 10);
  const playerAgeRaw = asString(String(input.playerAge ?? ""));
  const playerAge = playerAgeRaw ? Number(playerAgeRaw) : null;
  const blockName = clip(asString(input.blockName), 80);

  if (playerFullName.length < 2) errors.playerFullName = "Please enter your full name.";

  const ageFromDate = playerDob ? ageFromDob(playerDob) : null;
  if (playerDob && ageFromDate == null) {
    errors.playerDob = "Please enter a valid date of birth, or leave it blank and enter an age.";
  } else if (ageFromDate != null && (ageFromDate < 12 || ageFromDate > 16)) {
    errors.playerDob = "This form is for players aged 12 to 16.";
  }

  if (playerAgeRaw && (!Number.isInteger(playerAge) || (playerAge ?? 0) < 12 || (playerAge ?? 0) > 16)) {
    errors.playerAge = "Please choose an age between 12 and 16, or leave it blank and enter a date of birth.";
  }

  if (!playerDob && !playerAgeRaw) {
    errors.playerDob = "Please enter your date of birth or age.";
    errors.playerAge = "Please enter your date of birth or age.";
  }

  if (ageFromDate != null && playerAge != null && ageFromDate !== playerAge) {
    errors.playerAge = "Please check that the age matches the date of birth.";
  }

  if (blockName.length < 2) {
    errors.blockName = "Please enter the 3-month block you are starting or finishing.";
  }

  return {
    playerFullName,
    playerDob: playerDob || null,
    playerAge: playerAge ?? ageFromDate,
    blockName,
  };
}

function parseRatings(input: Record<string, unknown>, errors: FieldErrors): PlayerRatingValues {
  const ratings = {} as PlayerRatingValues;
  for (const question of PLAYER_RATING_QUESTIONS) {
    const value = Number(input[question.id]);
    if (!Number.isInteger(value) || value < 1 || value > 5) {
      errors[question.id] = `Please choose a score from 1 to 5 for ${question.label.toLowerCase()}.`;
    } else {
      ratings[question.column] = value;
    }
  }
  return ratings;
}

export function parsePlayerStartPayload(body: unknown):
  | { ok: true; data: PlayerStartInput }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const identity = parsePlayerIdentity(input, errors);
  const favouritePosition = clip(asString(input.favouritePosition), 80);
  const favouriteTeamOrPlayer = clip(asString(input.favouriteTeamOrPlayer), 120);
  const timePlayed = clip(asString(input.timePlayed), 80);
  const enjoys = clip(asString(input.enjoys), 1000);
  const wantsToImprove = clip(asString(input.wantsToImprove), 1000);
  const goals = clip(asString(input.goals), 1000);
  const interestsOutside = clip(asString(input.interestsOutside), 1000);
  const coachesNote = clip(asString(input.coachesNote), 1000);
  const ratings = parseRatings(input, errors);

  if (favouritePosition.length < 2) errors.favouritePosition = "Please tell us your favourite position.";
  if (favouriteTeamOrPlayer.length < 2) {
    errors.favouriteTeamOrPlayer = "Please tell us your favourite team or player.";
  }
  if (timePlayed.length < 2) errors.timePlayed = "Please tell us how long you have played football.";
  if (enjoys.length < 2) errors.enjoys = "Please tell us what you enjoy about football.";
  if (wantsToImprove.length < 2) errors.wantsToImprove = "Please tell us what you want to improve.";
  if (goals.length < 2) errors.goals = "Please tell us your goals for this block.";

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      ...identity,
      favouritePosition,
      favouriteTeamOrPlayer,
      timePlayed,
      enjoys,
      wantsToImprove,
      goals,
      interestsOutside: interestsOutside || null,
      ratings,
      coachesNote: coachesNote || null,
    },
  };
}

export function parsePlayerEndPayload(body: unknown):
  | { ok: true; data: PlayerEndInput }
  | { ok: false; errors: FieldErrors } {
  const input = body && typeof body === "object" ? (body as Record<string, unknown>) : {};
  const errors: FieldErrors = {};

  if (asString(input.website)) {
    return { ok: false, errors: { form: "Unable to submit this form." } };
  }

  const identity = parsePlayerIdentity(input, errors);
  const ratings = parseRatings(input, errors);
  const improvedMost = clip(asString(input.improvedMost), 1000);
  const enjoyed = clip(asString(input.enjoyed), 1000);
  const reachedGoals = asString(input.reachedGoals).toLowerCase();
  const workOnNext = clip(asString(input.workOnNext), 1000);
  const sessionsHelped = clip(asString(input.sessionsHelped), 1000);
  const wantsToContinue = asString(input.wantsToContinue).toLowerCase();
  const feedback = clip(asString(input.feedback), 1000);

  if (improvedMost.length < 2) errors.improvedMost = "Please tell us what you improved most.";
  if (enjoyed.length < 2) errors.enjoyed = "Please tell us what you enjoyed.";
  if (!(GOAL_OUTCOMES as readonly string[]).includes(reachedGoals)) {
    errors.reachedGoals = "Please say whether you reached your goals.";
  }
  if (workOnNext.length < 2) errors.workOnNext = "Please tell us what you would like to work on next.";
  if (sessionsHelped.length < 2) {
    errors.sessionsHelped = "Please tell us how the sessions helped you on and off the pitch.";
  }
  if (!(CONTINUE_CHOICES as readonly string[]).includes(wantsToContinue)) {
    errors.wantsToContinue = "Please say whether you would like to continue.";
  }

  if (Object.keys(errors).length > 0) return { ok: false, errors };

  return {
    ok: true,
    data: {
      ...identity,
      ratings,
      improvedMost,
      enjoyed,
      reachedGoals,
      workOnNext,
      sessionsHelped,
      wantsToContinue,
      feedback: feedback || null,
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
