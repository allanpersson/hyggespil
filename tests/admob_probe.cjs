const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const p = await ctx.newPage();
  try {
    await p.goto('https://admob.google.com/home/', { waitUntil: 'commit', timeout: 30000 });
    console.log('efter goto:', p.url());
    await p.waitForTimeout(8000);
    console.log('URL:', p.url());
    console.log('TITLE:', await p.title().catch(() => ''));
    console.log((await p.locator('body').innerText({ timeout: 5000 }).catch(() => '')).slice(0, 1200));
  } catch (e) {
    console.log('FEJL:', String(e).slice(0, 300));
    console.log('URL nu:', p.url());
  }
  await p.close();
  await b.close();
})();
