import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'da-DK' });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:8765/hs.html?android=1', { waitUntil: 'networkidle' });
await p.waitForTimeout(2500);
if (await p.locator('#fn1').count()) { await p.fill('#fn1', 'Maja'); await p.fill('#fn2', 'Lukas'); await p.click('#fok'); await p.waitForTimeout(1500); }
await p.locator('.gc').filter({ hasText: 'Børnequiz' }).first().click();
await p.waitForTimeout(1200);
await p.getByRole('button', { name: 'Start spil' }).first().click();
await p.waitForTimeout(1500);
await p.evaluate(() => window.scrollTo(0, 0));
console.log('spørgsmål:', (await p.locator('.q').innerText()).slice(0, 200));
const zones = p.locator('.zone:not(.pool)');
console.log('zoner:', await zones.allInnerTexts());
for (const navn of ['Maja', 'Lukas']) {
  await p.locator('.chip').filter({ hasText: new RegExp('^' + navn + '$') }).click();
  await zones.nth(0).click();
  await p.waitForTimeout(700);
}
await p.waitForTimeout(1000);
console.log('--- efter svar ---\n', (await p.locator('body').innerText()).slice(-900));
await p.screenshot({ path: 'C:/Users/konta/AppData/Local/Temp/opencode/shots/probe-answer.png' });
await browser.close();
