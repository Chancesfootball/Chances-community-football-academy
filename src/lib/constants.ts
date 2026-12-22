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
    title: "Sponsor a player's scholarship for a 3-month block — £240",
    summary: "Cover one player's free scholarship place for a full 3-month block.",
  },
  {
    price: "£1,500",
    title: "Pitch hire for a 3-month block — £1,500",
    summary: "Help pay for the pitch across a 3-month block.",
  },
] as const;

export const SPONSOR_PACKAGES = [
  "Buy a player's boots and shin guards — £100",
  "Sponsor a player's scholarship for a 3-month block — £240",
  "Pitch hire for a 3-month block — £1,500",
  "Sponsor multiple blocks",
  "General financial support",
  "Discuss another package",
] as const;

export const LEGACY_SPONSOR_PACKAGES = [
  "Sponsor a player's 3-month block — £240",
] as const;

export const SPONSOR_EMAIL_LABELS: Record<string, string> = {
  "Buy a player's boots and shin guards — £100": " (£100 boots)",
  "Sponsor a player's scholarship for a 3-month block — £240": " (£240 scholarship)",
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
  "conduct",
  "start",
  "end",
] as const;

export const PLAYER_ACADEMY_EMAIL = "chancesacademy@gmail.com";

export const PLAYER_RATING_SCALE = [
  { value: 1, label: "1 — Just starting" },
  { value: 2, label: "2 — Getting there" },
  { value: 3, label: "3 — Doing OK" },
  { value: 4, label: "4 — Pretty good" },
  { value: 5, label: "5 — Really strong" },
] as const;

export const PLAYER_RATING_QUESTIONS = [
  { id: "passing", label: "Passing", column: "rating_passing" },
  { id: "dribbling", label: "Dribbling", column: "rating_dribbling" },
  { id: "shooting", label: "Shooting", column: "rating_shooting" },
  { id: "defending", label: "Defending", column: "rating_defending" },
  { id: "understanding", label: "Understanding the game", column: "rating_understanding" },
  { id: "confidence", label: "Confidence", column: "rating_confidence" },
  { id: "teamwork", label: "Teamwork", column: "rating_teamwork" },
  { id: "communication", label: "Communication", column: "rating_communication" },
  { id: "listening", label: "Listening", column: "rating_listening" },
  { id: "effort", label: "Effort", column: "rating_effort" },
  { id: "resilience", label: "Resilience", column: "rating_resilience" },
  { id: "respect", label: "Respect", column: "rating_respect" },
  { id: "pride", label: "Pride in getting better", column: "rating_pride" },
] as const;

export const GOAL_OUTCOMES = ["yes", "partly", "no"] as const;
export const CONTINUE_CHOICES = ["yes", "no", "not sure"] as const;

export const CODE_OF_CONDUCT_SECTIONS = [
  {
    id: "commitment",
    title: "Commitment",
    body: "We want you to commit to the academy and to getting better. Turn up ready to learn, try your best, and keep going when something is hard. Improving takes time. We care that you keep showing up for yourself and for the team.",
  },
  {
    id: "attendance",
    title: "Attendance and punctuality",
    body: "Come to sessions on time and ready to start. If you cannot attend, or you will be late, tell the academy in advance so we can plan. If something unexpected happens, let us know as soon as you can.",
  },
  {
    id: "behaviour",
    title: "Behaviour on and off the pitch",
    body: "How you act matters in training, when you arrive, and when you leave. Play fairly. Do not fight, spit, or damage the venue. Look after the way the academy is seen in the local community.",
  },
  {
    id: "attitude",
    title: "Attitude",
    body: "Listen to coaches. Give full effort. Accept decisions, even when you disagree. You can ask questions calmly. A good attitude helps you and everyone around you.",
  },
  {
    id: "teamwork",
    title: "Teamwork and respect",
    body: "Football is a team game. Encourage your teammates. Respect opponents, coaches, officials, and the venue. Celebrate effort, not only goals. Help pack away and leave the space as you found it.",
  },
  {
    id: "principles",
    title: "Our principles",
    body: "This academy brings quality football coaching to underprivileged children and uses football to help young people develop strong character. We teach self-development, encourage you to take pride in getting better for its own sake, and help you build social skills. The way you train and treat people should match those aims.",
  },
  {
    id: "respect",
    title: "Respect and inclusion",
    body: "Everyone belongs here. Do not bully anyone. Do not discriminate. Do not use abusive language. If you see someone left out or upset, be kind, and tell a coach if you need help.",
  },
  {
    id: "safety",
    title: "Safety",
    body: "Follow instructions from coaches. Wear suitable clothing, and shin pads if you have them. Look after equipment, including goals, balls, and bibs. Tell a coach if you or someone else is hurt, or if something feels unsafe.",
  },
  {
    id: "talking",
    title: "Talking to us",
    body: "You can talk to a coach about football, how sessions are going, your development, your goals, or anything you would like to improve. Ask before a session, during a suitable break, or after a session. Those conversations are welcome.\n\nYou can also raise any worry or concern. That includes if something feels wrong, unsafe, or upsetting, or if someone is treating you badly, whether that happens at sessions or somewhere else.\n\nYou can talk to a coach, or to another adult you trust, such as a parent, guardian, or teacher. You can also email the academy at chancesacademy@gmail.com.\n\nIf you or someone else is in immediate danger, call 999.\n\nYou will be listened to and taken seriously. You will not get into trouble for speaking up.",
  },
  {
    id: "ifNotFollowed",
    title: "If the code is not followed",
    body: "If the code is not followed, a coach will talk with you calmly and explain what needs to change. We may also speak with your parent or guardian. If the behaviour continues, or if it is serious, we may ask you to sit out of a session or take a break from the academy. We will always try to be fair and proportionate. The aim is to help you get back on track.",
  },
] as const;

export const YES_NO = ["yes", "no"] as const;

export type SubmissionStatus = (typeof SUBMISSION_STATUSES)[number];
export type SessionTime = (typeof SESSION_TIMES)[number];
export type ExperienceLevel = (typeof EXPERIENCE_LEVELS)[number];
export type EnquiryType = (typeof ENQUIRY_TYPES)[number];
export type SponsorPackage =
  | (typeof SPONSOR_PACKAGES)[number]
  | (typeof LEGACY_SPONSOR_PACKAGES)[number];
export type PlayerRatingId = (typeof PLAYER_RATING_QUESTIONS)[number]["id"];
export type GoalOutcome = (typeof GOAL_OUTCOMES)[number];
export type ContinueChoice = (typeof CONTINUE_CHOICES)[number];
export type VolunteerRole = (typeof VOLUNTEER_ROLES)[number];
export type SubmissionType = (typeof SUBMISSION_TYPES)[number];
export type YesNo = (typeof YES_NO)[number];
