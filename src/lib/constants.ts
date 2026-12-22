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

export const SPONSOR_EXAMPLE_PACKAGES = [
  {
    price: "£100",
    title: "Buy a player's boots and shin guards — £100",
    summary: "Kit a player out for training.",
  },
  {
    price: "£240",
    title: "Sponsor a player's 3-month block — £240",
    summary: "Cover one player's place for a full 3-month block.",
  },
  {
    price: "£1,500",
    title: "Pitch hire for a 3-month block — £1,500",
    summary: "Help pay for the pitch across a 3-month block.",
  },
] as const;

export const SPONSOR_PACKAGES = [
  "Buy a player's boots and shin guards — £100",
  "Sponsor a player's 3-month block — £240",
  "Pitch hire for a 3-month block — £1,500",
  "Sponsor multiple blocks",
  "General financial support",
  "Discuss another package",
] as const;

export const SPONSOR_EMAIL_LABELS: Record<(typeof SPONSOR_PACKAGES)[number], string> = {
  "Buy a player's boots and shin guards — £100": " (£100 boots)",
  "Sponsor a player's 3-month block — £240": " (£240 block)",
  "Pitch hire for a 3-month block — £1,500": " (£1,500 pitch hire)",
  "Sponsor multiple blocks": " (multiple blocks)",
  "General financial support": "",
  "Discuss another package": "",
};

export const VOLUNTEER_ROLES = ["Coach", "Support Staff", "Other"] as const;

export const SUBMISSION_STATUSES = ["new", "contacted", "enrolled", "closed"] as const;

export const SUBMISSION_TYPES = [
  "player",
  "referrer",
  "sponsor",
  "volunteer",
  "guardian",
] as const;

export const YES_NO = ["yes", "no"] as const;

export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];
export type SessionTime = (typeof SESSION_TIMES)[number];
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
export type SponsorPackage = (typeof SPONSOR_PACKAGES)[number];
export type VolunteerRole = (typeof VOLUNTEER_ROLES)[number];
export type SubmissionType = (typeof SUBMISSION_TYPES)[number];
export type YesNo = (typeof YES_NO)[number];
