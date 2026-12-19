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
const info = await p.evaluate(() => [...document.querySelectorAll('.chip,.zone,button,[role=button],.ans,.opt')].map(e => ({ tag: e.tagName, cls: (e.className||'').toString().slice(0,40), t: (e.innerText||'').replace(/\s+/g,' ').trim().slice(0,40), id: e.id })).filter(x => x.t || x.id));
console.log(JSON.stringify(info.slice(0, 40), null, 1));
await browser.close();
