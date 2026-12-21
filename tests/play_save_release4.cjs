const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('releases/4/review');
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Back)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save'));
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(-650));
  const g = await s.ev(`(() => { const dlg=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Go to overview/i.test(b.innerText||'')); if(!dlg)return 'ingen dialog'; dlg.click(); return 'klikket Go to overview'; })()`);
  console.log(g);
  await sleep(5000);
  console.log('URL2', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0,1200));
  s.close();
})();
