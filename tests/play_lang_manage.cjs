const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  const r = await s.ev(`(async () => {
    const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /English \\(United States\\)/.test(b.getAttribute('aria-label')||''));
    if(!b) return 'sprogknap ikke fundet';
    b.click();
    await new Promise(r=>setTimeout(r,800));
    const e=[...document.querySelectorAll('span,div')].find(e=>e.children.length===0 && (e.textContent||'').trim()==='Manage languages');
    if(!e) return 'manage ikke fundet';
    e.click();
    return 'klikket manage';
  })()`);
  console.log(r);
  await sleep(3000);
  console.log((await s.ev('document.body.innerText')).slice(-500));
  console.log(await s.ev(`(() => { const c=[...document.querySelectorAll('div.content')].find(e=>(e.textContent||'').trim().startsWith('Danish')); if(!c)return 'dansk ikke fundet'; const cb=c.closest('material-checkbox'); return cb.getAttribute('aria-checked') + ' | ' + (cb.querySelector('i')||{}).textContent; })()`));
  s.close();
})();
