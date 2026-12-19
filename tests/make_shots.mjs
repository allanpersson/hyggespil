import { chromium } from 'playwright';
import path from 'path';
import fs from 'fs';
const outDir = 'C:/Users/konta/AppData/Local/Temp/opencode/store-images';
fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'da-DK' });
const p = await ctx.newPage();
await p.addInitScript(() => { window.HSA = { android: true, play: true, udenVoksen: true }; });
await p.goto('http://127.0.0.1:8765/hs.html', { waitUntil: 'networkidle' });
await p.waitForTimeout(2800);
// Welcome screen with store flags (no adult section)
await p.screenshot({ path: path.join(outDir, '01-welcome.png') });
if (await p.locator('#fn1').count()) {
  await p.fill('#fn1', 'Maja');
  await p.fill('#fn2', 'Lukas');
  await p.click('#fok');
  await p.waitForTimeout(1800);
}
await p.evaluate(() => window.scrollTo(0, 0));
await p.waitForTimeout(700);
await p.screenshot({ path: path.join(outDir, '02-home.png') });
// Scroll to the quiz group to show the game catalog
const group = p.locator('.grp').filter({ hasText: 'GÆT & QUIZ' }).first();
if (await group.count()) {
  await group.evaluate(el => el.scrollIntoView({ block: 'start' }));
  await p.waitForTimeout(600);
  await p.evaluate(() => window.scrollBy(0, -20));
  await p.waitForTimeout(500);
  await p.screenshot({ path: path.join(outDir, '03-games.png') });
}
// Open the children's quiz
await p.locator('.gc').filter({ hasText: 'Børnequiz' }).first().click();
await p.waitForTimeout(1300);
const start = p.getByRole('button', { name: 'Start spil' }).first();
if (await start.count()) await start.click();
await p.waitForTimeout(1500);
await p.evaluate(() => window.scrollTo(0, 0));
await p.waitForTimeout(600);
console.log('quiz:', (await p.locator('.q').innerText().catch(() => '')).slice(0, 160));
await p.screenshot({ path: path.join(outDir, '04-quiz-question.png') });
const zones = p.locator('.zone:not(.pool)');
console.log('svar:', await zones.allInnerTexts());
for (const navn of ['Maja', 'Lukas']) {
  await p.locator('.chip').filter({ hasText: new RegExp('^' + navn + '$') }).click();
  await zones.nth(3).click();
  await p.waitForTimeout(600);
}
await p.waitForTimeout(700);
await p.evaluate(() => window.scrollTo(0, 0));
await p.waitForTimeout(400);
await p.screenshot({ path: path.join(outDir, '05-quiz-answered.png') });
const reveal = p.getByRole('button', { name: 'Afslør!' });
if (await reveal.count()) { await reveal.click(); await p.waitForTimeout(1500); }
await p.evaluate(() => window.scrollTo(0, document.body.scrollHeight));
await p.waitForTimeout(600);
console.log('reveal:', (await p.locator('body').innerText()).slice(-700).replace(/\n+/g, ' | '));
await p.screenshot({ path: path.join(outDir, '06-quiz-reveal.png') });
await browser.close();
console.log('færdig', fs.readdirSync(outDir));
