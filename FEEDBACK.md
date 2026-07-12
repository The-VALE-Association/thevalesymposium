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

- **Status:** 🟡 proposed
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

- **Status:** 🟡 proposed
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

- **Status:** 🔵 in progress — a `.voices` section is now live before the final CTA
  (`#register`) with **three placeholder quotes**. They are clearly marked in the
  `index.html` source as temporary; swap in real, consented quotes with correct
  attribution before launch.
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

## Discussion / next steps

- Prioritise: #1 is quick and low-risk; #2 is high-value-for-effort; #3 and #4
  depend on content we may not have yet.
- Decide which of these we commit to before launch vs. park for later.
