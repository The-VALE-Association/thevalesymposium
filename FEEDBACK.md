# Team Feedback — The VALE Symposium website

Incoming feedback from team members on the site (symposium.thevale.eu), captured
here so we can discuss and prioritise together. **Not everything here is committed
work** — these are candidate changes. Each item is self-contained: what it is, why,
where it lives in the code, and rough effort.

Status legend: 🟡 proposed · 🟢 agreed · 🔵 in progress · ✅ done · ⚪ parked

General note from the team: _"I really like the website, looks very fresh and
professional."_

---

## 1. CTA copy — "Reserve your free seat" → "Join the priority list"

- **Status:** ⚪ parked — no longer needed: `LUMA_EVENT_ID` is set and Luma
  registration is live, so "Reserve your free seat" now matches the real journey.
- **What:** Change the primary call-to-action from **"Reserve your free seat"** to
  **"Join the priority list"** until registration is actually open.
- **Why:** The current wording implies you can book a seat now. Until Luma
  registration is live, the CTA should match the real user journey (join a list →
  get notified when booking opens).
- **Where:** CTA button copy lives in `index.html`; behaviour is gated by
  `LUMA_EVENT_ID` in `src/config.ts` (while empty, buttons open the
  "registration opens soon" dialog). Copy could be conditional so it flips back to
  "Reserve your free seat" once `LUMA_EVENT_ID` is set.
- **Effort:** Small.
- **Open question:** Should the copy auto-switch based on `LUMA_EVENT_ID`, or do we
  flip it manually at launch?

---

## 2. Add an "At a glance" section near the top

- **Status:** ✅ done — `.glance` block sits straight after the hero (when, where,
  who, entry, language).
- **What:** A short **"At a glance"** block high on the page with the essentials:
  - Date (5 December 2026, Hamburg)
  - Approximate times (start / end)
  - Language (e.g. English)
  - Who the event is for (target audience)
- **Why:** Lets a visitor confirm the basics in seconds without scrolling the full
  scrollytelling narrative — good for decision-making and accessibility.
- **Where:** New section in `index.html`, placed after the hero / before the deeper
  chapters. Date already exists via `EVENT_DATE_ISO` in `src/config.ts`.
- **Effort:** Small–medium.
- **Open question:** Do we have confirmed times and audience wording yet, or use
  provisional "approx." values?

---

## 3. Make the programme more concrete

- **Status:** 🟡 proposed
- **What:** Flesh out the programme with tangible detail:
  - **3 clear learning outcomes** ("by the end you'll be able to…")
  - **Sample workshop topics**
  - **A provisional schedule** (even rough time blocks)
- **Why:** A concrete programme builds confidence and helps people justify
  attending. Right now the programme is intentionally light.
- **Where:** The three `.beat` blocks in `#day` in `index.html` (per README:
  "extend the copy or add times to the `beat-when` labels" when the real timetable
  lands).
- **Effort:** Medium — mostly content, needs input from programme owners.
- **Open question:** Who owns the programme content? Are outcomes/topics defined
  enough to publish, even provisionally?

---

## 4. Strengthen trust with testimonials

- **Status:** ✅ done — a `.voices` section is live before the final CTA
  (`#register`) with **three real testimonials** (Maz, VALE Course 2023; Aurora
  Andersen, VALE Course 2021; Anonymous, VALE Symposium 2021).
- **What:** Add social proof — **testimonials from previous events** and/or quotes
  from **previous speakers**.
- **Why:** For a first-look visitor, credible quotes from past attendees/speakers
  meaningfully increase trust and conversion.
- **Where:** New section in `index.html` (could sit near `#people` or before the
  final CTA).
- **Effort:** Medium — depends on sourcing real quotes (with attribution/consent).
- **Open question:** Do we have prior-event testimonials we can quote with
  permission? If not, is there an interim angle (e.g. VALE community / organiser
  credibility)?

---

# Round 2 — page review (checklist)

Second batch of feedback from the team, framed as a to-do checklist.

- [x] **5. Match the Symposium brand colours (not just VALE)** ✅ done
  - **Status:** ✅ done — moved to a blended two-tone Symposium palette in
    `src/style.css`: **Lotus Pink `#FF5757`** is now the lead accent (chapter
    marks, active rail nav, selection/focus, emphasized text, big numbers, and
    the primary "Reserve your free seat" button, with **Brick Red `#A74B4B`**
    as the dark accent on the light programme section); VALE orange
    `#FFA023` / `#FFC880` stays as the warm secondary thread (date lines,
    labels, ticker, testimonial names, hovers) — mirroring the brand board's
    pink-block-with-orange-text pairing. Contrast checked (pink on night
    ≈ 6.3:1; brick on paper ≈ 5:1, better than the previous dark orange).
    `public/og.png` regenerated.
  - **What:** The site currently leans heavily on the VALE palette. It looks good
    and VALE-coded is fine, but we have **specific Symposium colours** — nudge the
    design to match those better.
  - **Why:** Stronger identity for the event itself, distinct from the parent VALE
    brand.
  - **Where:** Palette is defined in `src/style.css` / CSS custom properties (see
    "Design notes" in `README.md`).
  - **Resolved question:** The Symposium colours are Lotus Pink `#FF5757` and
    Brick Red `#A74B4B` (per the Forum 2026 brand board); they **complement**
    the VALE accent rather than replace it.

- [x] **6. "Autumn 2026" → "December 2026"** ✅ done
  - **Status:** ✅ done — updated all three mentions in `index.html`:
    - `#day` lede ("The full programme lands in **December 2026**")
    - `#people` ("Keynote names land **ahead of December**" — kept as an
      *announcement* timing so it doesn't imply names drop in the event month)
    - travel dialog ("the final programme in **December 2026**")
  - **What:** Under **02 – the day** and **03 – the people** it says "autumn 2026".
    Change to **"December 2026"**.
  - **Why:** Early December is technically autumn, but readers won't picture December
    when they read "autumn 2026" — it reads as too early/vague.
  - **Effort:** Small.

- [x] **7. "Planning board" → "team"** ✅ done
  - **Status:** ✅ done — `#day` morning beat now reads "something our **team** only
    calls…" in `index.html`.
  - **What:** Under **morning** it says "planning board". We don't refer to ourselves
    as a board — say **"team"** instead.
  - **Why:** Accuracy — matches how we actually describe ourselves.
  - **Effort:** Small.

- [ ] **8. Update Lotta's photo**
  - **Status:** 🟡 proposed
  - **What:** Replace the picture of **Lotta** with the picture we currently use on
    the (main) website. _(Requested by Lotta.)_
  - **Why:** Consistency with current branding; her preferred photo.
  - **Where:** People section (`#people`) in `index.html` + asset in
    `public/photos/`.
  - **Effort:** Small — needs the correct image file.
  - **Open question:** Which exact photo / where is the current-website version?

- [ ] **9. Update George's photo (his call)**
  - **Status:** ⚪ parked — needs George's sign-off
  - **What:** Change the picture of **George** to one where he looks into the camera.
  - **Why:** More engaging portrait.
  - **Where:** People section (`#people`) in `index.html` + asset in
    `public/photos/`.
  - **Effort:** Small — but **George J. Deamer decides**, since it's his picture.
  - **Open question:** Confirm with George which photo he wants before we swap.

- [x] **10. Single point of contact — George only** ✅ done
  - **Status:** ✅ done — team section kept, but per-member emails removed for
    everyone except George; George's role now reads "Logistics & Merchandise ·
    **Main point of contact**". (Erik + Marky agreed.)
  - **What:** Only surface **George's** contact info on the page and let him be the
    event contact — keep the full team section, just without individual email
    addresses.
  - **Why:** Multiple contact addresses are confusing; a single point of contact is
    clearer.
  - **Where:** `#people` team grid in `index.html` (removed 5 `.member-mail` links:
    Erik, Markéta, Louisa, Mario, Lotta). George's `george@thevale.eu` links
    elsewhere on the page (pitch, partner, questions, footer, waitlist) were already
    his and are unchanged.
  - **Effort:** Small.
  - **Note:** Marky suggested "main point of contact **or similar**" — currently
    appended to George's role line; easy to reword (e.g. a separate label) if
    preferred.

---

## Discussion / next steps

- #2, #4, #5, #6, #7, #10 are done (at a glance, testimonials, Symposium
  palette, copy fixes). #1 is parked now that registration is live.
- Remaining: #3 depends on programme content we don't have yet.
- #8, #9 are blocked on the right photos (and #9 on George's approval).
- Decide which of these we commit to before launch vs. park for later.

---

# Round 3 — page review (October 2026)

A full review of the live page. Each item was approved or rejected by Erik.

**Done**

- ✅ **Chapter rail** — no chapter is highlighted on the hero or in the unnumbered
  sections between chapters (previously the last-visited chapter stayed lit).
- ✅ **At-a-glance grid** — five columns on desktop; on mobile "When" spans the
  full width, then pairs. No orphaned "Language" row.
- ✅ **Readability** — body copy moved from Roboto 300 to 400; the large theme
  lines stay at 300.
- ✅ **Showcase caption** — now explains the past edition was a single evening and
  this year is a full day (was "one evening, fully present", which contradicted
  "one full day"). Em dash replaced with the page's en dash.
- ✅ **Testimonials heading** — "Voices from past editions" → "Voices from The
  VALE", since two of the three quotes are from the Course.
- ✅ **Programme timing** — the programme is released piece by piece through
  November; the `#day` lede, day note, and travel dialog say so (was "December 2026").
- ✅ **Ticker removed** — it was the third repeat of the audience list.
- ✅ **Venue copy** — Glühwein line dropped (not something we can promise); travel
  dialog now points to direct ICE connections from German cities, since the
  audience is mostly German. The venue chapter itself stays.
- ✅ **Fewer repeats** — removed the chips on the register card (they repeated the
  sentence below them) and "free" from the People lede.
- ✅ **Theme section** — four full-screen steps → three: the question and the
  "one full day" answer now share the last step.
- ✅ **Feedback file** — #1 parked, #2 done.

**Rejected / kept as is**

- Luma fallback link, reserve buttons without JavaScript, hero sun position —
  working as intended.
- Team section portrait size — kept.

- ✅ **Section order** — now hero → glance → theme → programme → people +
  testimonials → venue → register → team → host + partners. The sponsor pitch
  no longer sits right before Register, and testimonials back up the People
  section directly.
- ✅ **Chapter rail** — unnumbered sections count as part of a neighbouring
  chapter (`data-chapter`): testimonials → People, photo montage → Register,
  host + partners → Team. No unlabelled stretches.
- ✅ **Partner logos** — "Already on board" row in the Partners section:
  be.boosted (official white logo from be-boosted.org) and Global Shapers
  Hamburg Hub.

- ✅ **First confirmed sessions** — session cards inside the programme beats
  (no speaker bios, to keep the page light): Erik's gamified AI-learning session
  in the morning; be.boosted's 75-min workshop on hybrid teams in the afternoon
  (description from Natalia, with their logo). Source: Notion → Symposium HQ.
- ✅ **Theme question** — "look like now?" → "look like in the hybrid work era?"

- ✅ **Erik's session** — Erik's own short description on the card; full
  description + bio behind "More about the session" (pop-up), to keep the
  programme compact.
- ✅ **Pop-ups fixed** — all dialogs (longer story, plan your trip, about The
  VALE) opened off-screen once the page was scrolled; now pinned to the viewport.
- ✅ **Organiser cards smaller** — square photos, narrower grid; two per row on
  mobile.
- ✅ **Travel pop-up** — removed the "travelling as a group? we're happy to help"
  offer.

- ✅ **Programme as a teaser** — the zigzag photo "beats" and tagline copy read
  as generic/AI-made. Replaced by a short line-up: speaker cards with cutout
  photos for the confirmed sessions (Erik; Natalia Paley / be.boosted), a locked
  "Keynote – announced in November" card, and a one-line day summary. Full
  descriptions and bios sit behind "More". "When" in the at-a-glance strip now
  says 10:30 to around 17:30.
- ✅ **"Featured sessions"** — heading and lede make clear these are highlights,
  not the whole programme; a compact provisional day strip (10:30–17:30) sits
  above the cards, each card shows its time slot, and Erik's card carries a
  VALE badge to match be.boosted's.
- ✅ **Tulle's closing plenary** — fourth featured card (16:10), cutout from her
  Slack photo. Logos moved off the photos into each speaker's byline. Day strip:
  "Interactive simulation", "Breakout sessions", "Post-mingle"; no raffle promised.
- ✅ **be.boosted trainers** — Natalia Paley's co-trainers Caroline von Lampe and
  Pauline Grocholski added (photos + details from Natalia): one group cutout on
  the workshop card, all three named in the byline and pop-up.
- ✅ **People section trimmed** — the fifty youth leaders travelling in for the
  Forum framed as a draw, with everyone else in the room too; youth-leader
  definition kept; keynote line moved out (the locked keynote card covers it).
- ✅ **Testimonials replaced** — three short, unattributed quotes from the
  curated set in the North Star repo (`config/evaluations.ts`), replacing the
  long named ones and the 2022 "webinar" quote.

**Open**

- 🟡 **Global Shapers Hamburg logo** — shown as text until we have the hub's
  official logo file (ask Jan). Drop it in `public/logos/partners/` and swap the
  `.partner-name` span for an `<img>`.
- ⚪ **Concrete programme detail** (time blocks, workshop topics, takeaways) —
  no content yet; see #3.
