/* To telefoner i samme rum – uden Home Assistant. */
import { chromium } from 'playwright';

const BASE = 'http://127.0.0.1:8899/hs.html';
const browser = await chromium.launch();
const fejl = [];

const ny = async () => {
  const c = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const p = await c.newPage();
  p.on('pageerror', e => fejl.push(e.message));
  await p.addInitScript(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'x', k: 'y' }));
    localStorage.setItem('hs_players', JSON.stringify([
      { n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 },
    ]));
    localStorage.setItem('hs_indst', 'true');
  });
  await p.goto(BASE);
  await p.waitForSelector('button.gc');
  await p.click('#menubtn');
  await p.waitForSelector('[data-m="rum"]');
  await p.click('[data-m="rum"]');
  await p.waitForSelector('.modal');
  return { c, p };
};
const tekst = p => p.evaluate(() => {
  const el = document.getElementById('rumspil');
  return el && el.style.display !== 'none' ? (el.innerText || '').replace(/\s+/g, ' ') : '(intet)';
});

const vært = await ny();
await vært.p.click('#rum-nyt');
await vært.p.waitForTimeout(1200);
const kode = (await vært.p.locator('.rumkode').innerText()).trim();
console.log('rumkode:', kode);

/* værten er automatisk med */
await vært.p.waitForTimeout(800);

const gæst = await ny();
await gæst.p.fill('#rum-kode', kode);
await gæst.p.fill('#rum-navn', '<img src=x>');
await gæst.p.click('#rum-join');
await gæst.p.waitForTimeout(1500);

/* rumnavnet må ikke blive HTML – hverken i listen eller på spilskærmen */
const xssListe = await vært.p.evaluate(() => {
  const el = document.getElementById('rum-spillere');
  return { tekst: el ? el.innerText : '', img: document.querySelectorAll('#rum-spillere img, #rumspil img').length };
});
console.log('xss-navn:', xssListe);
if (xssListe.img) fejl.push('xss: spillernavn blev HTML i spillisten');

/* Værten vælger spil på det normale spiloverblik */
await vært.p.click('#rum-close');
await vært.p.waitForTimeout(300);
await vært.p.locator('.gc').filter({ hasText: /Hvad skete først/ }).first().click();
await vært.p.waitForTimeout(1800);
const xssSpil = await vært.p.evaluate(() => ({
  img: document.querySelectorAll('#rumspil img').length,
  tekst: (document.getElementById('rumspil') || {}).innerText || '',
}));
console.log('xss-spil:', { img: xssSpil.img, navn: xssSpil.tekst.includes('<img src=x>') });
if (xssSpil.img || !xssSpil.tekst.includes('<img src=x>')) fejl.push('xss: spillernavn i spillet blev ikke escapet');
console.log('vært:', (await tekst(vært.p)).slice(0, 90));
console.log('gæst:', (await tekst(gæst.p)).slice(0, 90));

/* begge telefoner ser samme spørgsmål, og turen er markeret */
console.log('tur – vært:', (await tekst(vært.p)).slice(0, 60));
console.log('tur – gæst:', (await tekst(gæst.p)).slice(0, 60));

/* privat kort: taboo – afslut og vælg næste spil fra forsiden */
await vært.p.click('#rum-luk-spil');
await vært.p.waitForTimeout(1600);
await vært.p.locator('.gc').filter({ hasText: /Forbudte ord/ }).first().click();
await vært.p.waitForTimeout(2000);
console.log('taboo – vært:', (await tekst(vært.p)).slice(0, 90));
console.log('taboo – gæst:', (await tekst(gæst.p)).slice(0, 90));

/* Kun den, hvis tur det er, må se ordet. Find forklareren og tjek den anden. */
const læs = p => p.evaluate(() => {
  const t = (document.getElementById('rumspil') || {}).innerText || '';
  const i = t.indexOf('Du må ikke sige:');
  if (i < 0) return { ord: '', tekst: t };
  const linjer = t.slice(0, i).trim().split('\n');
  return { ord: (linjer[linjer.length - 1] || '').trim(), tekst: t };
});
const hv = await læs(vært.p), hg = await læs(gæst.p);
const forklarer = hv.ord ? 'vært' : hg.ord ? 'gæst' : '';
const ord = hv.ord || hg.ord;
const anden = forklarer === 'vært' ? hg.tekst : hv.tekst;
console.log('forklarer:', forklarer || '(ingen)', '| ord:', JSON.stringify(ord));
console.log('den anden kan ikke se ordet:', !!ord && !anden.includes(ord));

/* Frit svar-spil (gåder): svarfelt, point og Næste uden «puljen er tom» */
await vært.p.click('#rum-luk-spil');
await vært.p.waitForTimeout(1600);
await vært.p.locator('.gc').filter({ hasText: /Gåder/ }).first().click();
await vært.p.waitForTimeout(1600);
if (!(await vært.p.locator('#rum-svarfelt').count())) fejl.push('frit svar: værtens svarfelt mangler');
const spor = p => p.evaluate(() => (window.HSRUM && window.HSRUM.data ? window.HSRUM.data().rum_spil : ''));
const q1 = (await vært.p.locator('#rumspil .q').innerText()).trim();
const k1 = await spor(vært.p);
const a1 = await vært.p.evaluate(([k, q]) => (pool(k).find(x => x.q === q) || {}).a, [k1, q1]);
if (a1 != null) { await vært.p.fill('#rum-svarfelt', String(a1)); await vært.p.click('#rum-send'); await vært.p.waitForTimeout(1700); }
const efter1 = await tekst(vært.p);
console.log('svar 1:', q1, '=>', a1, '|', efter1.slice(0, 110));
if (!/Rigtigt svar/.test(efter1)) fejl.push('frit svar: rigtigt svar gav ikke point');
if (!/dit svar:/.test(efter1)) fejl.push('frit svar: eget svar vises ikke som dit svar');
await vært.p.click('#rum-naeste');
await vært.p.waitForTimeout(1300);
const toastTom = await vært.p.evaluate(() => [...document.querySelectorAll('div')].some(d => /Puljen er tom|The pool is empty/.test(d.textContent || '')));
if (toastTom) fejl.push('næste: puljen er tom');
await gæst.p.waitForSelector('#rum-svarfelt', { timeout: 4000 }).catch(() => {});
if (!(await gæst.p.locator('#rum-svarfelt').count())) fejl.push('frit svar: gæstens svarfelt mangler på egen tur');
const q2 = (await gæst.p.locator('#rumspil .q').innerText()).trim();
const k2 = await spor(gæst.p);
const a2 = await gæst.p.evaluate(([k, q]) => (pool(k).find(x => x.q === q) || {}).a, [k2, q2]);
if (a2 != null && await gæst.p.locator('#rum-svarfelt').count()) { await gæst.p.fill('#rum-svarfelt', String(a2)); await gæst.p.click('#rum-send'); await gæst.p.waitForTimeout(1700); }
const efter2 = await tekst(gæst.p);
console.log('svar 2:', q2, '=>', a2, '|', efter2.slice(0, 110));
if (!/Rigtigt svar/.test(efter2)) fejl.push('frit svar: gæstens rigtige svar gav ikke point');
const efter2Vaert = await tekst(vært.p);
if (!/svar fra /.test(efter2Vaert)) fejl.push('frit svar: værtens skærm viser ikke svar fra gæsten');

/* Samtidige talgæt (Tættest på): begge svarer fra hver sin telefon, enhed vises, tættest vinder */
await vært.p.click('#rum-luk-spil');
await vært.p.waitForTimeout(1600);
await vært.p.locator('.gc').filter({ hasText: /Tættest på/ }).first().click();
await vært.p.waitForTimeout(1700);
const gætStart = { h: await tekst(vært.p), g: await tekst(gæst.p) };
if (!(await vært.p.locator('#rum-gaetfelt').count())) fejl.push('talgæt: værtens gæt-felt mangler');
if (!(await gæst.p.locator('#rum-gaetfelt').count())) fejl.push('talgæt: gæstens gæt-felt mangler');
const q3 = (await vært.p.locator('#rumspil .q').innerText()).trim();
const it3 = await vært.p.evaluate(q => pool('num').find(x => x.q === q) || null, q3);
console.log('talgæt:', q3, '| facit', it3 && it3.a, it3 && it3.u, '|', gætStart.h.slice(0, 95));
if (!it3 || typeof it3.a !== 'number') fejl.push('talgæt: kunne ikke slå spørgsmålet op i num-puljen');
else {
  const enhedTekst = (await vært.p.locator('#rumspil .unit').innerText().catch(() => '')) + ' / ' + (await gæst.p.locator('#rumspil .unit').innerText().catch(() => ''));
  if (!it3.u || !enhedTekst.includes(it3.u)) fejl.push('talgæt: enhed mangler i visningen (' + enhedTekst + ')');
  const forkert = String(it3.a + 1000);
  await vært.p.fill('#rum-gaetfelt', forkert);
  await vært.p.click('#rum-gaetknap');
  await vært.p.waitForTimeout(900);
  const efterVaert = await tekst(vært.p);
  if (!/Dit gæt er sendt/.test(efterVaert)) fejl.push('talgæt: værtens gæt blev ikke registreret');
  if (!(await vært.p.locator('#rum-afsloer').count())) fejl.push('talgæt: Afslør nu mangler for værten');
  if (await gæst.p.locator('#rum-afsloer').count()) fejl.push('talgæt: gæsten må ikke kunne afsløre');
  if (!(await gæst.p.locator('#rum-gaetfelt').count())) fejl.push('talgæt: gæsten kan ikke svare efter værtens gæt');
  await gæst.p.fill('#rum-gaetfelt', String(it3.a).replace('.', ','));
  await gæst.p.click('#rum-gaetknap');
  await gæst.p.waitForTimeout(1500);
  const slutH = await tekst(vært.p), slutG = await tekst(gæst.p);
  console.log('talgæt facit:', slutH.slice(0, 140));
  const st3 = await vært.p.evaluate(() => window.HSRUM.data());
  const point3 = st3.rum_spillere.map(p => p.point);
  if (!/🏆/.test(slutH) || !/🏆/.test(slutG)) fejl.push('talgæt: vinderen fik ikke 🏆');
  if (!slutH.includes(String(it3.u)) || !slutH.includes(String(it3.a).replace('.', ','))) fejl.push('talgæt: facit eller enhed mangler ved afsløring (' + slutH.slice(0, 140) + ')');
  if (point3[1] !== 1 || point3[0] !== 0) fejl.push('talgæt: forkert point (' + JSON.stringify(point3) + ')');

  /* Runde 2: værten afslører selv med «Afslør nu», før alle har gættet */
  await vært.p.click('#rum-naeste');
  await vært.p.waitForTimeout(1400);
  if (!(await gæst.p.locator('#rum-gaetfelt').count())) fejl.push('talgæt runde 2: gæstens felt mangler');
  const q4 = (await vært.p.locator('#rumspil .q').innerText()).trim();
  const it4 = await vært.p.evaluate(q => pool('num').find(x => x.q === q) || null, q4);
  if (!it4) fejl.push('talgæt runde 2: kunne ikke slå spørgsmålet op');
  else {
    await vært.p.fill('#rum-gaetfelt', String(it4.a).replace('.', ','));
    await vært.p.click('#rum-gaetknap');
    await vært.p.waitForTimeout(900);
    await vært.p.click('#rum-afsloer');
    await vært.p.waitForTimeout(1400);
    const slutH2 = await tekst(vært.p), slutG2 = await tekst(gæst.p);
    const st4 = await vært.p.evaluate(() => window.HSRUM.data());
    const point4 = st4.rum_spillere.map(p => p.point);
    console.log('talgæt runde 2:', q4, '=>', it4.a, '|', point4, '|', slutH2.slice(0, 110));
    if (!/🏆/.test(slutH2) || !/🏆/.test(slutG2)) fejl.push('talgæt runde 2: vinderen fik ikke 🏆');
    if (point4[0] !== point3[0] + 1 || point4[1] !== point3[1]) fejl.push('talgæt runde 2: forkert point (' + JSON.stringify(point4) + ')');
    if (st4.rum_fase !== 'afsloret') fejl.push('talgæt runde 2: runden blev ikke afsløret');
  }
}

/* Fugl, fisk eller midtimellem deler talpuljen og skal også give samtidige gæt */
await vært.p.click('#rum-luk-spil');
await vært.p.waitForTimeout(1600);
await vært.p.locator('.gc').filter({ hasText: /Fugl, fisk/ }).first().click();
await vært.p.waitForTimeout(1700);
const ffmTekst = await tekst(vært.p);
if (!(await vært.p.locator('#rum-gaetfelt').count()) || !(await gæst.p.locator('#rum-gaetfelt').count())) fejl.push('ffm: begge telefoner skal kunne gætte samtidig');
if (!/Enhed:/.test(ffmTekst)) fejl.push('ffm: enhed mangler');
console.log('ffm:', ffmTekst.slice(0, 100));

console.log('fejl:', JSON.stringify(fejl.slice(0, 4)));
await browser.close();
