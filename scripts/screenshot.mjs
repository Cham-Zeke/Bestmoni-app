import { chromium } from 'playwright';
import { mkdirSync } from 'node:fs';

const URL = 'http://localhost:5180/';
const OUT = 'docs/screenshots';
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch();
const page = await browser.newPage({
  viewport: { width: 1300, height: 950 },
  deviceScaleFactor: 2,
});

async function signIn() {
  await page.goto(URL, { waitUntil: 'networkidle' });
  await page.fill('input[type="text"]', 'Ada Lovelace');
  await page.fill('input[type="email"]', 'ada@example.com');
  await page.click('button[type="submit"]');
  // Wait for the live rate to load in the dashboard.
  await page.waitForSelector('.rate-to', { timeout: 15000 }).catch(() => {});
  await page.waitForTimeout(2500);
}

await signIn();

// 1. Dashboard — light, English (full page)
await page.screenshot({ path: `${OUT}/dashboard-light.png`, fullPage: true });

// 2. Help panel open (viewport)
await page.click('.help-fab');
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/help-panel.png` });
await page.click('.help-fab'); // close

// 3. Dark mode (toggle the 🌙/☀️ button — second header action button)
await page.click('.app-header .btn-ghost[aria-label="Toggle theme"]');
await page.waitForTimeout(600);
await page.screenshot({ path: `${OUT}/dashboard-dark.png`, fullPage: true });

// 4. French (toggle language, back to light first)
await page.click('.app-header .btn-ghost[aria-label="Toggle theme"]');
await page.click('.lang-toggle');
await page.waitForTimeout(800);
await page.screenshot({ path: `${OUT}/dashboard-french.png`, fullPage: true });

await browser.close();
console.log('Screenshots saved to', OUT);
