const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const p = ctx.pages()[0] || await ctx.newPage();
  await p.goto('https://play.google.com/console', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(5000);
  console.log('URL:', p.url());
  console.log('TITLE:', await p.title());
  console.log((await p.locator('body').innerText()).slice(0, 1200));
  await b.close();
})();
