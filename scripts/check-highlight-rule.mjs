// Enforces the one-highlight rule from DESIGN_SYSTEM.md: every page's H1
// has exactly one .em highlighted phrase, and no other H2/H3 has one
// except the closing CTA's H2 (ClosingCta.tsx), which also gets exactly
// one. Crawls every URL in the live sitemap.
//
// Usage: npm run build && npm run start, then in another terminal:
//   npm run check:highlights

import { chromium } from "playwright";

const BASE = process.env.TEST_BASE_URL ?? "http://localhost:3000";

async function getSitemapPaths() {
  const res = await fetch(`${BASE}/sitemap.xml`);
  const xml = await res.text();
  const locs = [...xml.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  return locs.map((url) => new URL(url).pathname);
}

const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1280, height: 900 } });

const paths = await getSitemapPaths();
let failures = 0;

for (const path of paths) {
  const res = await page.goto(`${BASE}${path}`, { waitUntil: "domcontentloaded" });
  if (!res || res.status() !== 200) {
    console.log(`FAIL ${path} | did not return 200`);
    failures++;
    continue;
  }

  const h1Count = await page.locator("h1").count();
  const h1EmCount = await page.locator("h1 .em").count();
  const h1Issue = h1Count !== 1 || h1EmCount !== 1;

  // Every non-CTA H2/H3 must have zero .em spans. The closing CTA
  // (.closing-cta-in h2) is the one allowed exception, and must have
  // exactly one.
  const nonCtaHeadingEm = await page
    .locator("h2 .em, h3 .em")
    .evaluateAll((els) => els.filter((el) => !el.closest(".closing-cta-in")).length);
  const closingCtaEmCount = await page.locator(".closing-cta-in h2 .em").count();
  const closingCtaH2Count = await page.locator(".closing-cta-in h2").count();
  const closingCtaIssue = closingCtaH2Count > 0 && closingCtaEmCount !== closingCtaH2Count;

  const ok = !h1Issue && nonCtaHeadingEm === 0 && !closingCtaIssue;
  if (!ok) {
    failures++;
    console.log(
      `FAIL ${path} | h1Count=${h1Count} h1EmCount=${h1EmCount} nonCtaHeadingEm=${nonCtaHeadingEm} closingCtaH2=${closingCtaH2Count} closingCtaEm=${closingCtaEmCount}`
    );
  }
}

await browser.close();
console.log(`\nChecked ${paths.length} pages. ${failures === 0 ? "ALL PASS" : failures + " FAILURES"}`);
process.exit(failures === 0 ? 0 : 1);
