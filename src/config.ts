/**
 * Site configuration — the only file you should need to touch for launch-day changes.
 */

/**
 * Luma event ID, e.g. "evt-AbCd1234efGH".
 * Leave empty ("") until the Luma event exists: every "Reserve" button then opens
 * the "registration opens soon" dialog instead.
 * When the event is live, paste its ID here and the buttons become real Luma
 * checkout buttons (embedded checkout, opens in-page).
 */
export const LUMA_EVENT_ID = "";

/** Public contact address used across the page. */
export const CONTACT_EMAIL = "contact@thevale.eu";

/**
 * Social links for the footer. Leave the array empty to hide the FOLLOW column.
 * Example: { label: "Instagram", url: "https://www.instagram.com/…" }
 */
export const SOCIALS: { label: string; url: string }[] = [];

/** Event day, used by the countdown (midnight, Hamburg time). */
export const EVENT_DATE_ISO = "2026-12-05T00:00:00+01:00";
