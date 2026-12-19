const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('4974273949173264374/publishing');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Restart review'); if(!b)return 'ingen restart knap'; b.click(); return 'klikket restart review'; })()`));
  await sleep(6000);
  console.log((await s.ev('document.body.innerText')).slice(0,1600));
  s.close();
})();
