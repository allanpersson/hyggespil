import { chromium } from 'playwright';

const BASE = process.env.HS_URL || 'http://127.0.0.1:8765/hs.html';
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true, locale: 'da-DK' });
const page = await ctx.newPage();
const fejl = [];
page.on('console', m => {
  if (m.type() !== 'error') return;
  const t = m.text();
  if (/Failed to load resource.*(extra\.json|favicon\.ico)/.test(t)) return;
  fejl.push('console: ' + t);
});
page.on('pageerror', e => fejl.push('sidefejl: ' + e.message));
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(2500);

const velkomst = await page.locator('.modal').innerText().catch(() => '');
const velkomstHarVoksen = /🔞|18\+|voksen/i.test(velkomst);

if (await page.locator('#fn1').count()) {
  await page.fill('#fn1', 'Test A');
  await page.fill('#fn2', 'Test B');
  await page.click('#fok');
  await page.waitForTimeout(1500);
}

const body = await page.locator('body').innerText();
const voksenTekst = /🔞|XXX|Grænseløs|Intime spørgsmål|Random 🔞/i.test(body);
const cards = await page.locator('.gc').count();
const titles = await page.locator('.gc').evaluateAll(els => els.map(e => e.innerText.replace(/\s+/g, ' ').trim().slice(0, 60)));
const harVoksenSpil = titles.some(t => /🔞|Romantik|Sexy udfordringer|Grænseløs|Intime spørgsmål|Jeg har aldrig 🔞|Random 🔞/i.test(t));

// Åbn menu og tjek at voksenpunktet mangler
await page.click('#menubtn');
await page.waitForTimeout(600);
const menu = await page.locator('.modal').innerText().catch(() => '');
const menuHarVoksen = /🔞|18\+|voksen/i.test(menu);
await page.click('#mclose').catch(() => {});
await page.waitForTimeout(400);

// Start et almindeligt spil og tjek at det tegner uden fejl
const foersteKort = page.locator('.gc').first();
const foersteTitel = (await foersteKort.innerText().catch(() => '')).replace(/\s+/g, ' ').trim().slice(0, 50);
if (await foersteKort.count()) {
  await foersteKort.click();
  await page.waitForTimeout(1500);
}
const efterStart = (await page.locator('#main').innerText().catch(() => '')).slice(0, 200).replace(/\s+/g, ' ');

const globals = await page.evaluate(() => ({
  hsVoksen: typeof window.hsVoksen,
  hsVoksenSynlig: typeof window.hsVoksenSynlig,
  hsKodeMangler: typeof window.hsKodeMangler,
  grupper: (window.GAMES || []).map(g => g.grp).filter(g => /🔞|XXX/.test(g || '')),
  antalSpil: (window.GAMES || []).length,
  harMixxxx: (window.GAMES || []).some(g => g.id === 'mixxxx'),
  xpools: ['xr', 'xs', 'xh', 'xq', 'xn'].filter(k => typeof DATA !== 'undefined' && Array.isArray(DATA[k]) && DATA[k].length > 0),
  xhData: typeof DATA !== 'undefined' && Array.isArray(DATA.xh) ? DATA.xh.length : null,
}));

console.log(JSON.stringify({
  velkomstHarVoksen,
  voksenTekst,
  menuHarVoksen,
  cards,
  harVoksenSpil,
  foersteTitel,
  efterStart,
  globals,
  fejl,
}, null, 2));

// Engelsk sprog: ingen voksenpunkter
await page.evaluate(() => { try { localStorage.setItem('hs_lang', 'en'); localStorage.setItem('hs_forst', 'ja'); } catch (e) {} });
await page.goto(BASE, { waitUntil: 'networkidle' });
await page.waitForTimeout(2000);
const bodyEn = await page.locator('body').innerText();
const enHarVoksen = /🔞|XXX|Grænseløs|Intime spørgsmål|adults/i.test(bodyEn);
console.log(JSON.stringify({ enHarVoksen, enFejl: fejl.length }, null, 2));

await browser.close();
