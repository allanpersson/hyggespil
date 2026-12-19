const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /English \\(United States\\)/.test(b.innerText||'')); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket'; })()`));
  await sleep(2000);
  console.log((await s.ev('document.body.innerText')).slice(-450));
  s.close();
})();
