import { chromium } from 'playwright';
import { mkdir, writeFile } from 'node:fs/promises';
import assert from 'node:assert/strict';
import { resolve } from 'node:path';
const base = process.env.PREVIEW_URL || 'http://127.0.0.1:18847';
const output = resolve(import.meta.dirname, '../artifacts');
await mkdir(output, { recursive: true });
const browser = await chromium.launch({ channel: 'msedge', headless: true });
let count = 0;
const check = (condition, label) => { assert.ok(condition, label); count++; };
const reports = [];
try {
  for (const width of [320, 390, 768, 1440]) {
    const height = width < 640 ? 844 : 1000;
    const context = await browser.newContext({ viewport: { width, height }, reducedMotion: 'reduce' });
    const page = await context.newPage();
    const errors = [], requests = [];
    page.on('pageerror', (error) => errors.push(error.message));
    page.on('requestfailed', (request) => errors.push(request.url()));
    page.on('request', (request) => requests.push(request.url()));
    await page.goto(base, { waitUntil: 'networkidle' });
    check(await page.title() === '妮挺萌哒 · 顺手好用的原生 Windows 桌面工具', `${width}: current title`);
    check(await page.locator('h1').count() === 1, `${width}: single h1`);
    check(await page.evaluate(() => document.documentElement.scrollWidth <= innerWidth), `${width}: no horizontal overflow`);
    const heroButton = await page.locator('.hero-actions .primary').boundingBox();
    check(heroButton.y + heroButton.height <= height, `${width}: main action above fold`);
    check(await page.locator('.hero-actions .primary').getAttribute('href') === 'https://github.com/ohnobug/youtmd_tool/releases', `${width}: real release state link`);
    check(await page.locator('.release-note').innerText().then(text => text.includes('尚未发布')), `${width}: dev release status explicit`);
    check(await page.evaluate(() => [...document.images].filter(image => { const r = image.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < innerHeight && r.bottom > 0; }).every(image => image.complete && image.naturalWidth > 0)), `${width}: images in viewport loaded`);
    await page.screenshot({ path: resolve(output, `hero-${width}.png`) });
    if (width < 640) {
      const menu = page.getByRole('button', { name: '菜单', exact: true });
      await menu.click();
      check(await menu.getAttribute('aria-expanded') === 'true', `${width}: mobile nav opens`);
      await page.getByRole('navigation', { name: '主导航' }).getByRole('link', { name: '功能', exact: true }).click();
      check(await menu.getAttribute('aria-expanded') === 'false', `${width}: menu closes after navigation`);
      await menu.click(); await page.keyboard.press('Escape');
      check(await page.evaluate(() => document.activeElement.classList.contains('menu-toggle')), `${width}: Escape restores menu focus`);
    }
    const tabs = page.getByRole('tab');
    for (let index = 0; index < 6; index++) {
      await tabs.nth(index).click();
      check(await tabs.nth(index).getAttribute('aria-selected') === 'true', `${width}: tab ${index} selected`);
      check(await page.getByRole('tabpanel').count() === 1, `${width}: only current panel visible to accessibility tree`);
      if (width === 1440) await page.locator('#screens').screenshot({ path: resolve(output, `gallery-${index}-1440.png`) });
      const preview = page.getByRole('tabpanel').locator('.image-preview');
      await preview.click();
      const dialog = page.getByRole('dialog');
      check(await dialog.isVisible(), `${width}: preview ${index} opens`);
      await page.waitForFunction(() => document.querySelector('#preview-image').complete && document.querySelector('#preview-image').naturalWidth > 0);
      check(await page.locator('#preview-image').getAttribute('alt').then(text => text.length > 5), `${width}: preview ${index} has alt`);
      check(await page.evaluate(() => { const d = document.querySelector('dialog').getBoundingClientRect(); return d.left >= 0 && d.right <= innerWidth && d.top >= 0 && d.bottom <= innerHeight; }), `${width}: preview ${index} fits viewport`);
      await page.keyboard.press('Escape');
      check(!await dialog.isVisible(), `${width}: Escape closes preview ${index}`);
      check(await preview.evaluate(element => element === document.activeElement), `${width}: preview focus returned`);
    }
    await tabs.first().focus(); await page.keyboard.press('End');
    check(await tabs.last().getAttribute('aria-selected') === 'true', `${width}: tab End key`);
    await page.keyboard.press('Home'); await page.keyboard.press('ArrowRight');
    check(await tabs.nth(1).getAttribute('aria-selected') === 'true', `${width}: arrow key switches tab`);
    await tabs.first().click(); await page.getByRole('tabpanel').locator('.image-preview').click();
    await page.getByRole('button', { name: '查看下一张截图' }).click();
    check(await page.locator('#preview-title').innerText() === '录屏', `${width}: preview next button`);
    await page.keyboard.press('ArrowLeft');
    check(await page.locator('#preview-title').innerText() === '截图编辑', `${width}: preview previous key`);
    await page.getByRole('button', { name: '关闭图片预览' }).click();
    await page.locator('summary').first().click();
    check(await page.locator('details').first().getAttribute('open') !== null, `${width}: FAQ works`);
    await page.locator('summary').first().click();
    await tabs.first().click(); await page.evaluate(() => scrollTo(0, 0));
    await page.screenshot({ path: resolve(output, `home-${width}.png`), fullPage: true });
    await page.locator('#screens').screenshot({ path: resolve(output, `screens-${width}.png`) });
    check(errors.length === 0, `${width}: no runtime/network errors: ${errors.join(', ')}`);
    check(requests.every(url => url.startsWith(base)), `${width}: no CDN/tracking/runtime third-party requests`);
    reports.push({ width, height, errors, requests: requests.length });
    await context.close();
  }
  const noJS = await browser.newContext({ javaScriptEnabled: false, viewport: { width: 390, height: 844 } });
  const page = await noJS.newPage(); await page.goto(base);
  check(await page.locator('h1').isVisible(), 'No JS: main content available');
  check(await page.locator('.hero-actions .primary').isVisible(), 'No JS: real release link available');
  check(await page.locator('noscript').isVisible(), 'No JS: gallery alternative provided');
  await noJS.close();
  await writeFile(resolve(output, 'qa.json'), JSON.stringify({ checks: count, browser: await browser.version(), reports }, null, 2));
  console.log(`PASS ${count} browser checks; screenshots in ${output}`);
} finally { await browser.close(); }
