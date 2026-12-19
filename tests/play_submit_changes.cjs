const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('4974273949173264374/publishing');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /^Submit \\d+ change/.test(b.innerText.trim())); if(!b)return 'ingen submit'; b.click(); return 'klikket ' + b.innerText.trim(); })()`));
  await sleep(2500);
  console.log((await s.ev('document.body.innerText')).slice(-400));
  const send = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Send changes for review'); if(!b)return 'ingen send'; b.click(); return 'sendt'; })()`);
  console.log(send);
  await sleep(5000);
  console.log((await s.ev('document.body.innerText')).slice(0,1500));
  s.close();
})();
