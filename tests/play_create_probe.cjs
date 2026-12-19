const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const pages = ctx.pages();
  const p = pages.find(x => x.url().includes('play.google.com/console')) || await ctx.newPage();
  await p.goto('https://play.google.com/console/u/0/developers/8820945240247995778/create-new-app', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(5000);
  console.log('URL:', p.url());
  console.log('TITLE:', await p.title());
  console.log((await p.locator('body').innerText()).slice(0, 2200));
  const felter = await p.evaluate(() => [...document.querySelectorAll('input,textarea,select,button,[role=button]')].map(e => ({
    tag: e.tagName, type: e.type || e.getAttribute('role'), name: e.name || e.id || '', label: (e.getAttribute('aria-label') || e.innerText || '').trim().slice(0, 80), disabled: !!e.disabled
  })).slice(0, 60));
  console.log(JSON.stringify(felter, null, 1));
  await b.close();
})();
