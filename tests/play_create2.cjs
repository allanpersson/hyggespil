const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const p = await ctx.newPage();
  const logs = [];
  p.on('console', m => logs.push('CONSOLE ' + m.type() + ': ' + m.text().slice(0, 200)));
  p.on('response', r => { if (r.status() >= 400) logs.push('HTTP ' + r.status() + ' ' + r.url().slice(0, 150)); });
  await p.goto('https://play.google.com/console/u/0/developers/8820945240247995778/create-new-app', { waitUntil: 'domcontentloaded', timeout: 60000 });
  await p.waitForTimeout(5000);
  const radios = await p.evaluate(() => [...document.querySelectorAll('input[type=radio]')].map((r, i) => ({ i, checked: r.checked, value: r.value, label: (r.closest('label') && r.closest('label').innerText) || '' })));
  console.log('RADIOS:', JSON.stringify(radios));
  const boxes = await p.evaluate(() => [...document.querySelectorAll('input[type=checkbox]')].map((r, i) => ({ i, checked: r.checked, label: (r.closest('label') && r.closest('label').innerText) || '' })));
  console.log('BOXES:', JSON.stringify(boxes));
  await p.locator('input[aria-label="Navn på app"]').fill('Hygge Games');
  await p.locator('input[aria-label="App package name"]').fill('dk.allanpersson.hyggespil');
  // Klik radio via label-tekst
  for (const tekst of ['Spil', 'Omkostningsfrit']) {
    const lab = p.locator('label').filter({ hasText: new RegExp('^' + tekst + '$') }).first();
    if (await lab.count()) await lab.click(); else await p.getByText(tekst, { exact: true }).first().click();
  }
  for (const c of await p.locator('input[type=checkbox]').all()) { if (!(await c.isChecked())) await c.check().catch(() => {}); }
  const state = await p.evaluate(() => ({
    radios: [...document.querySelectorAll('input[type=radio]')].map(r => ({ checked: r.checked, label: (r.closest('label') && r.closest('label').innerText) || '' })),
    boxes: [...document.querySelectorAll('input[type=checkbox]')].map(r => r.checked),
    btn: [...document.querySelectorAll('button')].filter(b => /Opret en app/.test(b.innerText)).map(b => ({ disabled: b.disabled, aria: b.getAttribute('aria-disabled') })),
  }));
  console.log('STATE:', JSON.stringify(state));
  await p.getByRole('button', { name: 'Opret en app' }).click();
  await p.waitForTimeout(12000);
  console.log('URL:', p.url());
  console.log('TAIL:', (await p.locator('body').innerText()).slice(-500));
  console.log('LOGS:', JSON.stringify(logs.slice(-15), null, 1));
  await p.close();
  await b.close();
})();
