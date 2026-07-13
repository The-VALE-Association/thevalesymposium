/**
 * Site configuration – the only file you should need to touch for launch-day changes.
 */

/**
 * Luma event reference. Three modes:
 *  - ""            → "registration opens soon" dialog (waitlist mailto).
 *  - URL slug      → e.g. "4i6hyd8c" (from https://luma.com/4i6hyd8c): buttons
 *                    link out to the Luma event page in a new tab.
 *  - "evt-…" ID    → full embedded in-page checkout (nicest). Find it on the
 *                    Luma event page → Share → Embed (it shows the evt-… ID).
 */
export const LUMA_EVENT_ID = "evt-I5ru2gq9fsZGAYi";

/** Public contact address used across the page. */
export const CONTACT_EMAIL = "george@thevale.eu";

/**
 * Social links for the footer. Leave the array empty to hide the FOLLOW column.
 * Example: { label: "Instagram", url: "https://www.instagram.com/…" }
 */
export const SOCIALS: { label: string; url: string }[] = [];

/** Event day, used by the countdown (midnight, Hamburg time). */
export const EVENT_DATE_ISO = "2026-12-05T00:00:00+01:00";
