export const ACADEMY_NAME = "Chances Community Football Academy";
export const CONTACT_EMAIL = "office@2ndchancesltd.com";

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
  "Offer funding or sponsorship",
  "Offer pitch or kit support",
  "Volunteer",
] as const;

export const SUBMISSION_STATUSES = ["new", "contacted", "enrolled", "closed"] as const;

export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];
export type SessionTime = (typeof SESSION_TIMES)[number];
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
