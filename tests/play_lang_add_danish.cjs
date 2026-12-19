const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  console.log(await s.ev(`(() => {
    const c=[...document.querySelectorAll('div.content')].find(e=>(e.textContent||'').trim().startsWith('Danish'));
    if(!c) return 'dansk række ikke fundet';
    const cb=c.closest('material-checkbox');
    if(cb.getAttribute('aria-checked')!=='true') cb.click();
    return 'dansk checked=' + cb.getAttribute('aria-checked');
  })()`));
  await sleep(1000);
  console.log(await s.clickButton('Apply'));
  await sleep(4000);
  console.log((await s.ev('document.body.innerText')).slice(0, 1100));
  s.close();
})();
