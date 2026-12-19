const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>(b.innerText||'').includes('English (United States)')); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket exp=' + b.getAttribute('aria-expanded'); })()`));
  await sleep(2000);
  const items = await s.ev(`[...document.querySelectorAll('material-select-item')].map(e => { const r=e.getBoundingClientRect(); return { t:(e.textContent||'').trim().slice(0,40), vis:getComputedStyle(e).visibility, rect:[Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)] }; })`);
  console.log(JSON.stringify(items));
  s.close();
})();
