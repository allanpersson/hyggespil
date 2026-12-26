import { chromium } from 'playwright';
const browser = await chromium.launch({ headless: true });
const ctx = await browser.newContext({ viewport: { width: 390, height: 844 }, isMobile: true, hasTouch: true });
const page = await ctx.newPage();
await page.addInitScript(() => {
  for (const k of ['hs_indst','hs_valg','hs_valg_spil']) localStorage.removeItem(k);
  localStorage.setItem('hs_lang', 'en');
  localStorage.setItem('hs_forst', 'ja');
  localStorage.setItem('hs_players', JSON.stringify([{n:'Player 1',c:'#4cc9f0',s:0,t:0},{n:'Player 2',c:'#ff5d8f',s:0,t:0}]));
});
await page.goto('http://127.0.0.1:8899/hs.html?android=1', { waitUntil: 'networkidle' });
await page.waitForTimeout(1500);
await page.locator('.gc').filter({ hasText: /True or false/i }).first().click();
await page.waitForTimeout(600);
await page.locator('#hsv-uden').click();
const snap = () => page.evaluate(() => {
  const rr = e => { if(!e) return null; const b=e.getBoundingClientRect(); return {y:+b.y.toFixed(1), bottom:+b.bottom.toFixed(1), h:+b.height.toFixed(1)}; };
  const bar=document.querySelector('#main .bar'), card=document.querySelector('#main .card'), main=document.querySelector('#main'), app=document.querySelector('#app');
  return { t: performance.now().toFixed(0), scrollY, bodyClass:document.body.className, htmlClass:document.documentElement.className,
    bodyPad:getComputedStyle(document.body).paddingTop, appPad:getComputedStyle(app).paddingTop, mainPad:getComputedStyle(main).paddingTop,
    main:rr(main), bar:rr(bar), card:rr(card), maxScroll: document.documentElement.scrollHeight - innerHeight };
});
console.log('immediate', JSON.stringify(await snap()));
await page.waitForTimeout(100); console.log('100ms', JSON.stringify(await snap()));
await page.waitForTimeout(300); console.log('400ms', JSON.stringify(await snap()));
await page.waitForTimeout(600); console.log('1s', JSON.stringify(await snap()));
await browser.close();
