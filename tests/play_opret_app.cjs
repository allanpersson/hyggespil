const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  let p = ctx.pages().find(x => x.url().includes('create-new-app'));
  if (!p) {
    p = await ctx.newPage();
    await p.goto('https://play.google.com/console/u/0/developers/8820945240247995778/create-new-app', { waitUntil: 'domcontentloaded', timeout: 60000 });
    await p.waitForTimeout(4000);
  }
  await p.locator('input[aria-label="Navn på app"]').fill('Hygge Games');
  await p.locator('input[aria-label="App package name"]').fill('dk.allanpersson.hyggespil');
  await p.getByText('Spil', { exact: true }).click();
  await p.getByText('Omkostningsfrit', { exact: true }).click();
  const bokse = p.locator('input[type="checkbox"]');
  const n = await bokse.count();
  for (let i = 0; i < n; i++) {
    const c = bokse.nth(i);
    if (!(await c.isChecked())) await c.check().catch(() => {});
  }
  console.log('afkrydset:', await p.evaluate(() => [...document.querySelectorAll('input[type=checkbox]')].map(x => x.checked)));
  await p.getByRole('button', { name: 'Opret en app' }).click();
  await p.waitForTimeout(6000);
  console.log('URL:', p.url());
  console.log('TITLE:', await p.title());
  console.log((await p.locator('body').innerText()).slice(0, 2200));
  await b.close();
})();
