const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('[role=button]')].find(b=>b.offsetParent && b.innerText.trim().startsWith('Not selected')); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket'; })()`));
  await sleep(1500);
  const opts = await s.ev(`[...document.querySelectorAll('material-select-item,[role=option],[role=menuitem]')].filter(e=>e.offsetParent).map(e => (e.textContent||'').trim().replace(/\\s+/g,' ')).filter(Boolean)`);
  console.log(JSON.stringify(opts));
  s.close();
})();
