# The VALE Symposium 2026 – symposium.thevale.eu

Lives in the The-VALE-Association GitHub organisation (moved from erikjsun on 29 Nov 2026); Vercel deploys `main` to production.

Cinematic one-page site for **The VALE Symposium**, Hamburg, **5 December 2026**.
Hand-built with Vite + TypeScript + vanilla CSS – no framework, no template, ~8 kB of JS.
Snowfall, a line-drawn mountain panorama, chaptered scrollytelling, details-on-demand
overlays, and a Luma-ready registration CTA.

## Commands

```bash
npm install        # once
npm run dev        # local dev server (http://localhost:5173)
npm run build      # typecheck + production build → dist/
npm run preview    # serve the production build locally

node scripts/shots.mjs            # QA screenshots (desktop) → shots/
node scripts/shots.mjs --mobile   # QA screenshots (mobile)
node scripts/og.mjs               # regenerate public/og.png from the live hero
```

## The three switches you'll flip before launch

All in **`src/config.ts`**:

1. **Luma** – create the Luma event, copy its event ID (looks like `evt-AbCd1234`),
   and set `LUMA_EVENT_ID`. Every "Reserve your free seat" button instantly becomes a
   real embedded Luma checkout. While it's empty, buttons open a tasteful
   "registration opens soon" dialog with a mailto fallback.
2. **Socials** – add `{ label, url }` entries to `SOCIALS` and a FOLLOW column appears
   in the footer. Empty array = column hidden.
3. **Countdown target** – `EVENT_DATE_ISO` (already set to 5 Dec 2026, CET).

## Photos

Photos live in **`public/photos/`** and are referenced directly from `index.html`
in three places: the establishing shot after the hero (`.showcase`), the People
section (`#people`), and the montage before the registration section (`.room`). See
[`public/photos/README.md`](public/photos/README.md) for the mapping; crops are
tuned with inline `object-position` styles on each `<img>`.

## Updating content

Everything user-visible lives in **`index.html`** – copy is plain HTML, no build-time
templating:

- **Programme** – a teaser, not a full timetable: the `.lineup` in `#day` holds
  one `.act` card per confirmed session (cutout photo on a brand colour, title,
  one-line hook, speaker + one credential, "More" pop-up for the full text and
  bio). The keynote is the full-width `.act--keynote` card at the top of the
  lineup. Speaker cutouts live in `public/speakers/` (transparent WebP, ~640px tall).
- **Testimonials** – the `.voices` section. Quotes come from the curated,
  unattributed set in the North Star repo (`config/evaluations.ts`); keep them
  verbatim and nameless.
- **Speakers** – the `#people` section. Swap in names, photos, and bios when
  keynotes are announced.
- **Venue** – Geschwister-Scholl-Stadtteilschule, Glückstädter Weg 70. It appears in
  the schema.org JSON-LD, the at-a-glance `WHERE`, the map label and copy in
  `#place`, and the travel dialog (`#d-travel`).
- **Partners** – the "Already on board" row (`.partner-logos`) in the Partners
  section. Logo files live in `public/logos/partners/`; use a white or
  light version, since the section is dark.
- **Dialogs** (details-on-demand) – `#d-story`, `#d-travel`, `#d-vale`, `#d-waitlist`
  at the bottom of the page.

## Deploying

Hosted on Vercel (team **The VALE**), project `thevalesymposium`, domain
**symposium.thevale.eu**.

- Deploys happen from this repo; `vite` is auto-detected (build → `dist/`).
- **DNS**: in the Vercel project → Settings → Domains, add `symposium.thevale.eu`,
  then create a `CNAME` record for `symposium` on thevale.eu's DNS pointing to
  `cname.vercel-dns.com`. Vercel provisions the certificate automatically.

## Design notes

- Palette: night teal `#050E12` base; **Lotus Pink `#FF5757`** as the Symposium
  lead accent (chapter marks, nav, emphasis, the CTA) with **Brick Red `#A74B4B`**
  as its dark ink on the paper section; VALE orange `#FFA023` / `#FFC880` as the
  warm secondary thread (date lines, labels, hovers); teal `#94DED8` for
  line work – Symposium sub-brand colours per the Forum 2026 brand board, over
  the VALE base, with an event-specific cinematic treatment.
- Type: Roboto Condensed (titles, uppercase) + Roboto (body), self-hosted via
  Fontsource – no external font requests.
- Motion respects `prefers-reduced-motion` (snow off, reveals instant).
- Small joy: click the sun in the hero panorama.
