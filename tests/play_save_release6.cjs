const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('releases/6/review');
  console.log(await s.clickButton('Save'));
  await sleep(5000);
  console.log((await s.ev('document.body.innerText')).slice(-350));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Go to overview/i.test(b.innerText||'')); if(!b)return 'ingen dialog'; b.click(); return 'klikket Go to overview'; })()`));
  await sleep(6000);
  console.log((await s.ev('document.body.innerText')).slice(0,1250));
  s.close();
})();
