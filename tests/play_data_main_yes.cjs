const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.clickText('Ja', 'label'));
  await sleep(2500);
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('label')].map((l,i)=>({i, t:(l.innerText||'').trim().slice(0,70), for:l.getAttribute('for'), vis:l.offsetParent!==null})).filter(x=>x.t)`)));
  s.close();
})();
