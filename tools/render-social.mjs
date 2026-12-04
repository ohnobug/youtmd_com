import { chromium } from 'playwright';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';
const browser = await chromium.launch({ channel: 'msedge', headless: true });
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 });
  await page.goto(pathToFileURL(resolve(import.meta.dirname, '../dist/assets/social-card.svg')).href);
  await page.screenshot({ path: resolve(import.meta.dirname, '../dist/assets/social-card.png') });
} finally { await browser.close(); }
