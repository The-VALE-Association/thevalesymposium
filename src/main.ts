import "@fontsource/roboto-condensed/400.css";
import "@fontsource/roboto-condensed/700.css";
import "@fontsource/roboto/300.css";
import "@fontsource/roboto/300-italic.css";
import "@fontsource/roboto/400.css";
import "@fontsource/roboto/500.css";
import "./style.css";

import { LUMA_EVENT_ID, EVENT_DATE_ISO, SOCIALS } from "./config";
import { startSnow, drawPeaks, type Snow } from "./fx";

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const $ = <T extends Element>(sel: string, root: ParentNode = document) =>
  root.querySelector<T>(sel);
const $$ = <T extends Element>(sel: string, root: ParentNode = document) =>
  Array.from(root.querySelectorAll<T>(sel));

/* ---------- snow + panorama ---------- */
let snow: Snow | null = null;
const snowCanvas = $<HTMLCanvasElement>("#snow");
if (snowCanvas && !reduceMotion) snow = startSnow(snowCanvas);
if (!reduceMotion) drawPeaks();

/* A small joy: tap the sun, summon a flurry. */
$<SVGCircleElement>("#sun")?.addEventListener("click", () => snow?.burst(180));

/* ---------- header state ---------- */
const head = $<HTMLElement>("#head");
const onScroll = () => head?.classList.toggle("is-scrolled", window.scrollY > 40);
onScroll();
window.addEventListener("scroll", onScroll, { passive: true });

/* ---------- reveals ---------- */
{
  $$("[data-reveal-group]").forEach((group) =>
    Array.from(group.children).forEach((child, i) =>
      (child as HTMLElement).style.setProperty("--i", String(i))
    )
  );
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          io.unobserve(e.target);
        }
      }),
    { threshold: 0.16, rootMargin: "0px 0px -6% 0px" }
  );
  $$("[data-reveal], [data-reveal-group]").forEach((el) => io.observe(el));
}

/* ---------- the question: scrollytelling ---------- */
{
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => e.target.classList.toggle("is-live", e.intersectionRatio >= 0.55)),
    { threshold: [0, 0.55, 1] }
  );
  $$(".q-step").forEach((el) => io.observe(el));
}

/* ---------- chapter rail ---------- */
{
  const links = $$<HTMLAnchorElement>("[data-rail]");
  const byId = new Map(links.map((a) => [a.getAttribute("href")!.slice(1), a]));
  const io = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        const link = byId.get((e.target as HTMLElement).id);
        if (!link) return;
        if (e.isIntersecting) {
          links.forEach((a) => a.removeAttribute("aria-current"));
          link.setAttribute("aria-current", "true");
        }
      }),
    { rootMargin: "-42% 0px -42% 0px" }
  );
  ["question", "day", "voices", "place", "register"].forEach((id) => {
    const el = document.getElementById(id);
    if (el) io.observe(el);
  });
}

/* ---------- dialogs ---------- */
{
  let opener: HTMLElement | null = null;
  const open = (id: string, by: HTMLElement | null) => {
    const dlg = document.getElementById(id) as HTMLDialogElement | null;
    if (!dlg) return;
    opener = by;
    dlg.showModal();
  };
  $$<HTMLElement>("[data-dialog]").forEach((btn) =>
    btn.addEventListener("click", () => open(btn.dataset.dialog!, btn))
  );
  $$<HTMLDialogElement>("dialog.dlg").forEach((dlg) => {
    dlg.addEventListener("click", (e) => {
      if (e.target === dlg) dlg.close(); // backdrop click
    });
    $<HTMLButtonElement>("[data-close]", dlg)?.addEventListener("click", () => dlg.close());
    dlg.addEventListener("close", () => {
      opener?.focus();
      opener = null;
    });
  });
}

/* ---------- reserve buttons: Luma when live, waitlist until then ---------- */
{
  const buttons = $$<HTMLButtonElement>(".js-reserve");
  if (LUMA_EVENT_ID) {
    // An "evt-…" ID enables the embedded in-page checkout; a plain URL slug
    // (e.g. "4i6hyd8c") gracefully degrades to opening the Luma event page.
    const isCheckout = LUMA_EVENT_ID.startsWith("evt-");
    buttons.forEach((btn) => {
      const a = document.createElement("a");
      a.className = btn.className.replace("js-reserve", "").trim();
      a.textContent = btn.textContent;
      a.href = `https://lu.ma/${LUMA_EVENT_ID.replace(/^evt-/, "")}`;
      if (isCheckout) {
        a.setAttribute("data-luma-action", "checkout");
        a.setAttribute("data-luma-event-id", LUMA_EVENT_ID);
      } else {
        a.target = "_blank";
        a.rel = "noopener";
      }
      btn.replaceWith(a);
    });
    if (isCheckout) {
      const s = document.createElement("script");
      s.src = "https://embed.lu.ma/checkout-button.js";
      s.id = "luma-checkout";
      document.body.appendChild(s);
    }
  } else {
    buttons.forEach((btn) =>
      btn.addEventListener("click", () => {
        const dlg = document.getElementById("d-waitlist") as HTMLDialogElement | null;
        dlg?.showModal();
      })
    );
  }
}

/* ---------- footer socials (hidden until configured) ---------- */
{
  const col = document.getElementById("foot-social");
  if (col) {
    if (SOCIALS.length === 0) {
      col.remove();
    } else {
      SOCIALS.forEach(({ label, url }) => {
        const a = document.createElement("a");
        a.href = url;
        a.target = "_blank";
        a.rel = "noopener";
        a.textContent = label;
        col.appendChild(a);
      });
    }
  }
}

/* ---------- field notes: load photos when they exist ---------- */
{
  $$<HTMLElement>(".frame[data-photo]").forEach((frame) => {
    const name = frame.dataset.photo!;
    const img = new Image();
    img.onload = () => {
      img.alt = frame.dataset.alt ?? "";
      img.loading = "lazy";
      img.decoding = "async";
      if (frame.dataset.pos) img.style.objectPosition = frame.dataset.pos;
      frame.prepend(img);
      frame.classList.add("has-photo");
    };
    img.src = `/photos/${name}`;
  });
}

/* ---------- elbe line: settle into place ---------- */
{
  const line = $<SVGPathElement>(".elbe-line");
  if (line && !reduceMotion) {
    line.style.strokeDashoffset = "420";
    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          line.style.transition = "stroke-dashoffset 2.6s cubic-bezier(0.2, 0.7, 0.2, 1)";
          line.style.strokeDashoffset = "0";
          io.disconnect();
        }
      },
      { threshold: 0.4 }
    );
    io.observe(line);
  }
}

/* ---------- countdown ---------- */
{
  const target = new Date(EVENT_DATE_ISO).getTime();
  const cells = {
    d: document.getElementById("cd-d"),
    h: document.getElementById("cd-h"),
    m: document.getElementById("cd-m"),
    s: document.getElementById("cd-s"),
  };
  const pad = (n: number) => String(n).padStart(2, "0");
  const tick = () => {
    const left = target - Date.now();
    if (left <= 0) {
      const count = $<HTMLElement>(".count");
      if (count) count.innerHTML = `<div><b>IT’S TODAY.</b></div>`;
      clearInterval(timer);
      return;
    }
    const d = Math.floor(left / 86_400_000);
    const h = Math.floor(left / 3_600_000) % 24;
    const m = Math.floor(left / 60_000) % 60;
    const s = Math.floor(left / 1_000) % 60;
    if (cells.d) cells.d.textContent = String(d);
    if (cells.h) cells.h.textContent = pad(h);
    if (cells.m) cells.m.textContent = pad(m);
    if (cells.s) cells.s.textContent = pad(s);
  };
  const timer = setInterval(tick, 1000);
  tick();
}
