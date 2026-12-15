/* Tastaturtest: spillere og svar i quiz-boardet skal kunne vælges med Tab/Enter.
 * Genskaber fejlen fra issue #2 (Børnequiz uden mus).
 * Kør: node tests/tastatur.mjs  (forudsætter node tools/serve.js 8899)
 */
import { chromium } from 'playwright';

const BASE = process.env.HS_URL || 'http://127.0.0.1:8899/hs.html';
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
const fejl = [];
page.on('pageerror', e => fejl.push(e.message));

await page.addInitScript(() => {
  localStorage.setItem('hs_forst', 'ja');
  localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
  localStorage.setItem('hs_players', JSON.stringify([
    { n: 'Spiller 1', c: '#ff5d8f', s: 0, age: 30 },
    { n: 'Spiller 2', c: '#ffb703', s: 0, age: 30 },
  ]));
  localStorage.setItem('hs_indst', 'true');
});

const tjek = (navn, ok) => { console.log((ok ? 'OK  ' : 'FEJL') + '  ' + navn); if (!ok) process.exitCode = 1; };
const aktiv = () => page.evaluate(() => {
  const a = document.activeElement;
  return { tag: a && a.tagName, cls: a && a.className, p: a && a.dataset && a.dataset.p, z: a && a.dataset && a.dataset.z, id: a && a.id };
});

await page.goto(BASE);
await page.waitForSelector('button.gc');
await page.evaluate(() => window.hsStart('kquiz'));
const start = page.locator('#hsv-startspil'); if (await start.count()) await start.click();
await page.waitForSelector('.zone.pool .chip[tabindex="0"]');

tjek('spillerbrikkerne kan få fokus', (await page.locator('.zone.pool .chip[tabindex="0"]').count()) === 2);
tjek('svarzonerne kan få fokus', (await page.locator('.zone[tabindex="0"]').count()) >= 4);

await page.locator('.zone.pool .chip[tabindex="0"]').first().focus();
await page.keyboard.press('Enter');
await page.waitForTimeout(100);
let a = await aktiv();
tjek('Enter på Spiller 1 vælger spilleren og flytter fokus til svar A', (await page.evaluate(() => g.sel)) === 0 && a.tag === 'DIV' && a.z === 'o0');

await page.keyboard.press('Enter');
await page.waitForTimeout(100);
a = await aktiv();
const efterA = await page.evaluate(() => ({ assign: g.assign, fokus: document.activeElement.dataset.p }));
tjek('Enter på svar A placerer Spiller 1 og fokuserer Spiller 2', efterA.assign[0] === 'o0' && a.p === '1');

await page.keyboard.press('Enter');
await page.waitForTimeout(100);
await page.keyboard.press('Tab');
await page.waitForTimeout(80);
a = await aktiv();
tjek('Tab fører fra svar A til svar B', a.z === 'o1');

await page.keyboard.press('Enter');
await page.waitForTimeout(100);
a = await aktiv();
tjek('Enter på svar B placerer Spiller 2 og fokuserer Afslør', (await page.evaluate(() => g.assign[1])) === 'o1' && a.id === 'go');

await page.keyboard.press('Enter');
await page.waitForTimeout(150);
tjek('Afslør kan aktiveres med tastaturet', await page.evaluate(() => g.reveal === true));
tjek('ingen sidefejl', fejl.length === 0);
if (fejl.length) console.log(fejl.slice(0, 4).join('\n'));

await browser.close();
