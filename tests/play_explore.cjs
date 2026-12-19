const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const p = ctx.pages()[0] || await ctx.newPage();
  if (!p.url().includes('console')) await p.goto('https://play.google.com/console', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(2000);
  // Vælg udviklerkontoen
  const valg = p.getByText('Pepe Software', { exact: true }).first();
  if (await valg.count()) { await valg.click().catch(() => {}); await p.waitForTimeout(4000); }
  console.log('URL:', p.url());
  console.log('TITLE:', await p.title());
  console.log((await p.locator('body').innerText()).slice(0, 2000));
  const links = await p.evaluate(() => [...document.querySelectorAll('a')].map(a => [a.innerText.trim().slice(0, 60), a.getAttribute('href')]).filter(x => x[0] && x[1]).slice(0, 30));
  console.log(JSON.stringify(links, null, 1));
  await b.close();
})();
