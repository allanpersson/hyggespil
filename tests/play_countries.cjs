const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  console.log(await s.ev(`(() => { const e=[...document.querySelectorAll('[role=button]')].find(e=>e.offsetParent && e.getAttribute('aria-label')==='Filter selection'); if(!e)return 'dropdown ikke fundet'; e.click(); return 'klikket filter'; })()`));
  await sleep(1500);
  const opts = await s.ev(`[...document.querySelectorAll('material-select-item,[role=option],[role=menuitem]')].map(e => (e.textContent||'').trim().replace(/\\s+/g,' ')).filter(Boolean)`);
  console.log(JSON.stringify(opts));
  console.log((await s.ev('document.body.innerText')).slice(-350));
  s.close();
})();
