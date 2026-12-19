const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('4974273949173264374/publishing');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /^Submit \\d+ change/.test(b.innerText.trim())); if(!b)return 'ingen submit'; b.click(); return 'klikket ' + b.innerText.trim(); })()`));
  await sleep(2500);
  console.log((await s.ev('document.body.innerText')).slice(-260));
  const restart = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Restart review'); if(!b)return false; b.click(); return true; })()`);
  if (restart) console.log('klikket Restart review');
  else console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Send changes for review'); if(!b)return 'ingen send'; b.click(); return 'klikket Send changes'; })()`));
  await sleep(6000);
  console.log((await s.ev('document.body.innerText')).slice(0,1200));
  s.close();
})();
