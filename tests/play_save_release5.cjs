const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('releases/5/review');
  console.log(await s.clickButton('Save'));
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(-500));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Go to overview/i.test(b.innerText||'')); if(!b)return 'ingen dialog'; b.click(); return 'klikket Go to overview'; })()`));
  await sleep(5000);
  console.log((await s.ev('document.body.innerText')).slice(0,1500));
  s.close();
})();
