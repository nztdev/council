// The public address of the site, used for link previews (Open Graph).
// Must end with a slash. Change it - or set NEXT_PUBLIC_SITE_URL as a
// repository variable - once the site has its own domain.
export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL ?? "https://nztdev.github.io/council/";

// Where people write to you. Shown on the Privacy page.
// Example: "hello@yourdomain.com". Leave "" until you have one.
export const CONTACT_EMAIL = "nztdyor@gmail.com";

// Where testers send feedback: a "mailto:" link, or any web address (a
// WhatsApp group invite, a form). While this is "", the "Send feedback" row
// on the Profile page stays hidden.
// Example: "mailto:hello@yourdomain.com?subject=Council%20feedback"
export const FEEDBACK_URL = "https://chat.whatsapp.com/EezFq6hDYqmLVAg6tXvm61?s=cl&p=i&iam=2";