/**
 * Visual QA: serve dist/, scroll through the page, screenshot each chapter.
 * Usage: node scripts/shots.mjs [--mobile] [--reduced]
 */
import { chromium } from "playwright-core";
import { preview } from "vite";
import { mkdirSync } from "node:fs";

const mobile = process.argv.includes("--mobile");
const reduced = process.argv.includes("--reduced");
const dir = `shots/${mobile ? "mobile" : "desktop"}${reduced ? "-reduced" : ""}`;
mkdirSync(dir, { recursive: true });

const server = await preview({ preview: { port: 4173, strictPort: false } });
const url = server.resolvedUrls.local[0];

const browser = await chromium.launch({
  executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome",
});
const page = await browser.newPage({
  viewport: mobile ? { width: 390, height: 844 } : { width: 1440, height: 900 },
  deviceScaleFactor: mobile ? 2 : 1,
  reducedMotion: reduced ? "reduce" : "no-preference",
});

await page.goto(url, { waitUntil: "networkidle" });
await page.waitForTimeout(2600);
await page.screenshot({ path: `${dir}/01-hero.png` });

const stops = [
  ["02-question-1", ".q-step:nth-child(1)"],
  ["03-question-4", ".q-step:nth-child(4)"],
  ["04-day-top", "#day .h2"],
  ["05-day-phases", ".phases"],
  ["06-voices", "#voices .voice-grid"],
  ["07-stats", ".stats"],
  ["08-notes", ".strip"],
  ["09-place", "#place .place-title"],
  ["10-host", "#host"],
  ["11-seat", "#register .seat-card"],
  ["12-footer", ".site-foot"],
];

for (const [name, sel] of stops) {
  await page.evaluate((s) => {
    document.querySelector(s)?.scrollIntoView({ behavior: "instant", block: "center" });
  }, sel);
  await page.waitForTimeout(1300);
  await page.screenshot({ path: `${dir}/${name}.png` });
}

// open a details row + a dialog for QA
await page.evaluate(() => {
  document.querySelector("#day .phase:nth-child(5) details")?.setAttribute("open", "");
  document.querySelector(".phases")?.scrollIntoView({ behavior: "instant", block: "center" });
});
await page.waitForTimeout(600);
await page.screenshot({ path: `${dir}/13-phase-open.png` });

await page.evaluate(() => {
  const d = document.getElementById("d-story");
  if (d && "showModal" in d) d.showModal();
});
await page.waitForTimeout(600);
await page.screenshot({ path: `${dir}/14-dialog.png` });

await browser.close();
await server.close();
console.log(`done → ${dir}`);
