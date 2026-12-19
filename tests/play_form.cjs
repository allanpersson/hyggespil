const { chromium } = require('playwright');
(async () => {
  const b = await chromium.connectOverCDP('http://127.0.0.1:9222');
  const ctx = b.contexts()[0];
  const p = ctx.pages().find(x => x.url().includes('create-new-app'));
  const info = await p.evaluate(() => ({
    inputs: [...document.querySelectorAll('input')].map(e => ({ id: e.id, name: e.name, type: e.type, aria: e.getAttribute('aria-label'), ph: e.placeholder, role: e.getAttribute('role'), formcontrolname: e.getAttribute('formcontrolname') })),
    selects: [...document.querySelectorAll('select')].map(e => ({ id: e.id, name: e.name, aria: e.getAttribute('aria-label'), opts: [...e.options].map(o => o.text).slice(0, 20) })),
    buttons: [...document.querySelectorAll('button')].map(e => ({ text: (e.innerText || '').trim().slice(0, 60), aria: e.getAttribute('aria-label'), type: e.type })).filter(x => x.text || x.aria),
  }));
  console.log(JSON.stringify(info, null, 1));
  await b.close();
})();
