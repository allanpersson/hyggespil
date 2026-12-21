const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('4974273949173264374/publishing');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Restart review/i.test(b.innerText||'')); if(!b)return 'knap ikke fundet: ' + document.body.innerText.slice(-400); b.click(); return 'klikket Restart review'; })()`));
  await sleep(7000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1700));
  s.close();
})();
