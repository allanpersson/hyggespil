const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  console.log(await s.ev(`(() => { const e=[...document.querySelectorAll('material-select-item,[role=option]')].find(e=>(e.textContent||'').trim().startsWith('All countries')); if(!e)return 'option ikke fundet'; e.click(); return 'valgt alle'; })()`));
  await sleep(1500);
  console.log((await s.ev('document.body.innerText')).slice(-350));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Discard)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save'));
  await sleep(6000);
  console.log((await s.ev('document.body.innerText')).slice(0, 1700));
  s.close();
})();
