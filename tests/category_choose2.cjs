const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('[role=button]')].find(b=>b.innerText.trim().startsWith('Not selected')); if(b) b.click(); return 'åbnet'; })()`));
  await sleep(2500);
  console.log(await s.ev(`(() => { const e=[...document.querySelectorAll('*')].find(e=>e.children.length===0 && (e.textContent||'').trim()==='Trivia' && getComputedStyle(e).visibility==='visible'); if(!e)return 'trivia ikke fundet'; let item=e.closest('material-select-item')||e.closest('[role=option]')||e.parentElement; item.click(); e.click(); return 'klikket trivia ' + item.tagName; })()`));
  await sleep(1500);
  console.log((await s.ev('document.body.innerText')).slice(-350));
  console.log(await s.ev(`(() => { const bs=[...document.querySelectorAll('button')].filter(b=>b.offsetParent && b.innerText.trim()==='Save' && !b.disabled); if(!bs.length)return 'ingen save'; bs[bs.length-1].click(); return 'gemt, antal=' + bs.length; })()`));
  await sleep(3500);
  console.log((await s.ev('document.body.innerText')).slice(-600));
  s.close();
})();
