const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  console.log(await s.ev(`(() => { const c=[...document.querySelectorAll('mat-checkbox,[role=checkbox]')].find(e=>e.offsetParent && e.getAttribute('aria-label')==='Select all rows'); if(!c)return 'select all ikke fundet'; c.click(); return 'klikket select all, checked=' + c.getAttribute('aria-checked'); })()`));
  await sleep(2500);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Discard)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save'));
  await sleep(5000);
  console.log((await s.ev('document.body.innerText')).slice(0, 1400));
  s.close();
})();
