const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /English \\(United States\\)/.test(b.innerText||'')); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket'; })()`));
  await sleep(1500);
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('[role=menuitem],[role=option],button,li')].filter(e=>e.offsetParent!==null && (e.innerText||'').trim() && (e.innerText||'').length<80).map(e=>e.innerText.trim()).slice(-40)`)));
  console.log((await s.ev('document.body.innerText')).slice(-1200));
  s.close();
})();
