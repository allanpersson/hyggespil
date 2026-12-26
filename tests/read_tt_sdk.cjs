const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('twelvetesters.com/dashboard/apps/cmxxk51xy10bqn12sfv5xkc29/sdk');
  let t = await s.ev('document.body.innerText');
  if (/Loading dashboard/i.test(t)) { await s.ev('location.reload()'); await sleep(14000); t = await s.ev('document.body.innerText'); }
  console.log(t.slice(0, 3400));
  console.log('---BUTTONS---');
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(e=>e.offsetParent).map(e=>(e.innerText||'').replace(/\\s+/g,' ').trim().slice(0,80)).slice(0,40))`));
  s.close();
})();
