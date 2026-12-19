import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'da-DK' });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:8765/hs.html?android=1', { waitUntil: 'networkidle' });
await p.waitForTimeout(2500);
if (await p.locator('#fn1').count()) {
  await p.fill('#fn1', 'Maja'); await p.fill('#fn2', 'Lukas'); await p.click('#fok');
  await p.waitForTimeout(1500);
}
const titles = await p.locator('.gc').evaluateAll(els => els.map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 70)));
console.log('ANTAL', titles.length);
console.log(titles.slice(0, 30).join('\n'));
await browser.close();
