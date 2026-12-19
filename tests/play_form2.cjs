const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const p = await ctx.newPage();
  await p.goto('https://play.google.com/console/u/0/developers/8820945240247995778/create-new-app', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(4000);
  const info = await p.evaluate(() => ({
    radios: [...document.querySelectorAll('input[type=radio]')].map((r, i) => ({ i, checked: r.checked, value: r.value, label: (r.closest('label') && r.closest('label').innerText.trim()) || (r.getAttribute('aria-label') || '') })),
    boxes: [...document.querySelectorAll('input[type=checkbox]')].map((r, i) => ({ i, checked: r.checked, label: (r.closest('label') && r.closest('label').innerText.trim()) || '' })),
  }));
  console.log(JSON.stringify(info, null, 1));
  await p.close();
  await b.close();
})();
