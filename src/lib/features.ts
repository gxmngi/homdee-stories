/**
 * Workshop is paused on the public site. The page, form, and schedule stay in
 * the repo. Set NEXT_PUBLIC_WORKSHOP_ENABLED=true at build time to show links
 * again, and set WORKSHOP_REGISTRATION_WEBHOOK_URL so the form only reports
 * success after a real save. See docs/WORKSHOP_PAUSED.md.
 */
export const WORKSHOP_ENABLED = process.env.NEXT_PUBLIC_WORKSHOP_ENABLED === "true";
