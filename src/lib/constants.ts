export const ACADEMY_NAME = "Chances Community Football Academy";
export const CONTACT_EMAIL = "hello@chancesacademy.co.uk";

export const PLAYER_AGES = [12, 13, 14, 15, 16] as const;

export const SESSION_TIMES = [
  "Weekday Evening",
  "Saturday Morning",
  "Saturday Afternoon",
  "Sunday Morning",
] as const;

export const EXPERIENCE_LEVELS = [
  "Beginner",
  "Play at school or park",
  "Play for a team",
] as const;

export const ENQUIRY_TYPES = [
  "Refer a young person",
  "Offer pitch or kit support",
  "Other referral",
] as const;

export const LEGACY_ENQUIRY_TYPES = [
  "Offer funding or sponsorship",
  "Volunteer",
] as const;

export const SPONSOR_PACKAGES = [
  "Sponsor a player's 3-month block — £240",
  "Sponsor multiple blocks",
  "General financial support",
  "Discuss another package",
] as const;

export const VOLUNTEER_ROLES = ["Coach", "Support Staff", "Other"] as const;

export const SUBMISSION_STATUSES = ["new", "contacted", "enrolled", "closed"] as const;

export const SUBMISSION_TYPES = ["player", "referrer", "sponsor", "volunteer"] as const;

export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];
export type SessionTime = (typeof SESSION_TIMES)[number];
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
export type SponsorPackage = (typeof SPONSOR_PACKAGES)[number];
export type VolunteerRole = (typeof VOLUNTEER_ROLES)[number];
export type SubmissionType = (typeof SUBMISSION_TYPES)[number];
