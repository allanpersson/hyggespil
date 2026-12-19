const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  const val = process.argv[2] || 'Trivia';
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('[role=button]')].find(b=>b.offsetParent && b.innerText.trim().startsWith('Not selected')); if(!b)return 'knap ikke fundet'; b.click(); return 'åbnet'; })()`));
  await sleep(1500);
  console.log(await s.ev(`(() => { const e=[...document.querySelectorAll('material-select-item')].find(e=>e.offsetParent && (e.textContent||'').trim()===${JSON.stringify(val)}); if(!e)return 'item ikke fundet'; e.click(); return 'valgt ' + ${JSON.stringify(val)}; })()`));
  await sleep(1200);
  console.log(await s.clickButton('Save'));
  await sleep(4000);
  console.log((await s.ev('document.body.innerText')).slice(-700));
  s.close();
})();
