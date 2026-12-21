export const DEFAULT_SITE_URL = "https://chancesacademy.co.uk";
export const DEFAULT_CONTACT_EMAIL = "hello@chancesacademy.co.uk";
export const DEFAULT_FROM_EMAIL = "Chances Academy <hello@chancesacademy.co.uk>";

export function siteUrl() {
  return (process.env.SITE_URL?.trim() || DEFAULT_SITE_URL).replace(/\/$/, "");
}

export function contactEmail() {
  return process.env.CONTACT_EMAIL?.trim() || DEFAULT_CONTACT_EMAIL;
}

export function fromEmail() {
  return process.env.FROM_EMAIL?.trim() || DEFAULT_FROM_EMAIL;
}
