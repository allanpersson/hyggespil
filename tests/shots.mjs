import { chromium } from 'playwright';
import path from 'path';
const outDir = 'C:/Users/konta/AppData/Local/Temp/opencode/shots';
import fs from 'fs'; fs.mkdirSync(outDir, { recursive: true });
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 360, height: 640 }, deviceScaleFactor: 3, isMobile: true, hasTouch: true, locale: 'da-DK' });
const p = await ctx.newPage();
await p.goto('http://127.0.0.1:8765/hs.html?android=1', { waitUntil: 'networkidle' });
await p.waitForTimeout(3000);
// Welcome screen: fill names and start
if (await p.locator('#fn1').count()) {
  await p.fill('#fn1', 'Maja');
  await p.fill('#fn2', 'Lukas');
  await p.screenshot({ path: path.join(outDir, 'shot-welcome.png') });
  await p.click('#fok');
  await p.waitForTimeout(2000);
}
await p.evaluate(() => window.scrollTo(0, 0));
await p.waitForTimeout(800);
await p.screenshot({ path: path.join(outDir, 'shot-home-top.png') });
console.log('home title:', (await p.locator('body').innerText()).slice(0, 600));
// game cards
const cards = await p.locator('.gc').evaluateAll(els => els.slice(0, 12).map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 80)));
console.log('cards:', cards);
await browser.close();
