import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'da-DK' });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:8765/hs.html?android=1', { waitUntil: 'networkidle' });
await p.waitForTimeout(2500);
if (await p.locator('#fn1').count()) { await p.fill('#fn1', 'Maja'); await p.fill('#fn2', 'Lukas'); await p.click('#fok'); await p.waitForTimeout(1500); }
const card = p.locator('.gc').filter({ hasText: 'Børnequiz' }).first();
console.log('card count', await card.count());
await card.click();
await p.waitForTimeout(1500);
const btn = p.getByRole('button', { name: 'Start spil' });
console.log('start knap', await btn.count());
if (await btn.count()) await btn.first().click();
await p.waitForTimeout(1500);
console.log('--- efter start ---\n', (await p.locator('body').innerText()).slice(-1200));
await p.screenshot({ path: 'C:/Users/konta/AppData/Local/Temp/opencode/shots/probe-quiz.png' });
await browser.close();
