const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const p = ctx.pages().find(x => x.url().includes('create-new-app'));
  const sprog = p.getByText('Engelsk (USA) – en-US').first();
  await sprog.click();
  await p.waitForTimeout(1500);
  console.log((await p.locator('body').innerText()).slice(0, 2500));
  const opt = await p.evaluate(() => [...document.querySelectorAll('[role=option]')].map(e => (e.innerText || '').trim()).slice(0, 60));
  console.log('OPTIONS:', JSON.stringify(opt));
  await p.keyboard.press('Escape');
  await b.close();
})();
