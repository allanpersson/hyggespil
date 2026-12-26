import { chromium } from 'playwright';

const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, deviceScaleFactor: 2, isMobile: true, hasTouch: true, locale: 'en-US' });
const page = await ctx.newPage();
const logs = [];
page.on('pageerror', e => logs.push('ERR ' + e.message));
await page.addInitScript(() => {
  for (const k of ['hs_indst','hs_valg','hs_valg_spil']) localStorage.removeItem(k);
  localStorage.setItem('hs_lang', 'en');
  localStorage.setItem('hs_forst', 'ja');
  localStorage.setItem('hs_players', JSON.stringify([{n:'Player 1',c:'#4cc9f0',s:0,t:0},{n:'Player 2',c:'#ff5d8f',s:0,t:0}]));
  localStorage.setItem('hs_cfg', JSON.stringify({tid:0, bonus:0, bonusInden:10, musik:'', musikStart:20, oplæs:false, taleRate:1}));
});
for (const mode of ['web', 'android']) {
  const url = 'http://127.0.0.1:8899/hs.html' + (mode === 'android' ? '?android=1' : '');
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1800);
  const tfCard = page.locator('.gc').filter({ hasText: /True or false/i }).first();
  await tfCard.click();
  await page.waitForTimeout(900);
  const modal = page.locator('.modal').first();
  const modalText = await modal.innerText();
  const danishInModal = modalText.split('\n').filter(l => /[æøåÆØÅ]|Indstillinger|Tid pr|sek\b|Prøv|Vælg|Uden tid|Alle spil|Spiller de|Opsæt|Talen/i.test(l));
  console.log('[' + mode + '] modal danish lines:', JSON.stringify(danishInModal));
  console.log('[' + mode + '] modal heading:', (await modal.locator('h2').innerText()));
  await modal.locator('#hsv-uden').click();
  await page.waitForTimeout(1200);
  const gameInfo = async () => page.evaluate(() => {
    const r = e => { if (!e) return null; const b = e.getBoundingClientRect(); return {y:Math.round(b.y),bottom:Math.round(b.bottom),h:Math.round(b.height)}; };
    const bar = document.querySelector('#main .bar'), card = document.querySelector('#main .card'), q = document.querySelector('#main .q');
    return {
      bar: r(bar), card: r(card), q: r(q), overlap: !!(bar && card && card.y < bar.bottom),
      labels: [...document.querySelectorAll('#main .zl')].map(e => e.innerText.trim()),
      reveal: (document.getElementById('go') || {}).innerText || null,
      text: document.querySelector('#main').innerText.slice(0, 220)
    };
  });
  let info = await gameInfo();
  console.log('[' + mode + '] after start:', JSON.stringify(info));
  // Assign Player 1 to True and Player 2 to False
  for (let i = 0; i < 2; i++) {
    const chip = page.locator('#board .chip[data-p="' + i + '"]').first();
    await chip.click();
    await page.waitForTimeout(200);
    await page.locator('#board .zone').nth(i).click({ force: true });
    await page.waitForTimeout(300);
  }
  info = await gameInfo();
  const goText = await page.locator('#go').innerText();
  console.log('[' + mode + '] after assign:', JSON.stringify({labels: info.labels, go: goText, overlap: info.overlap, card: info.card, bar: info.bar}));
  // Reveal
  const goBtn = page.locator('#go');
  if (await goBtn.count() && await goBtn.isEnabled()) {
    await goBtn.click();
    await page.waitForTimeout(700);
    const afterReveal = await page.evaluate(() => document.getElementById('main').innerText.replace(/\n+/g, ' | ').slice(0, 300));
    console.log('[' + mode + '] after reveal:', afterReveal);
  } else {
    console.log('[' + mode + '] reveal button not enabled');
  }
  await page.screenshot({ path: 'C:/Users/konta/AppData/Local/Temp/opencode/tf-fixed-' + mode + '.png' });
  // go home for next loop
  await page.goto(url, { waitUntil: 'networkidle' });
  await page.waitForTimeout(1200);
}
console.log('logs:', logs);
await browser.close();
