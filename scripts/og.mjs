/**
 * Generate public/og.png (1200×630) from the real hero – same fonts, same design.
 * Usage: node scripts/og.mjs   (requires a fresh `npm run build` first)
 */
import { chromium } from "playwright-core";
import { preview } from "vite";

const server = await preview({ preview: { port: 4174, strictPort: false } });
const url = server.resolvedUrls.local[0];

const browser = await chromium.launch({
  executablePath: "/opt/pw-browsers/chromium-1194/chrome-linux/chrome",
});
const page = await browser.newPage({
  viewport: { width: 1200, height: 630 },
  deviceScaleFactor: 2,
});
await page.goto(url, { waitUntil: "networkidle" });
await page.addStyleTag({
  content: `
    .site-head, .rail, .scroll-cue, .hero-cta, #snow { display: none !important; }
    body::after { display: none; }
    .hero { min-height: 630px; padding: 0 1.4rem; }
    .hero-lede { display: none; }
    .hero-title { margin-top: 0; }
    .peaks { height: 300px; }
  `,
});
await page.waitForTimeout(2800);
await page.screenshot({ path: "public/og.png", clip: { x: 0, y: 0, width: 1200, height: 630 } });
await browser.close();
await server.close();
console.log("public/og.png written");
