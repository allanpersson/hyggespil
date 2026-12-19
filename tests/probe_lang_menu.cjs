const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  const r = await s.ev(`(async () => {
    const b=[...document.querySelectorAll('button')].find(b=>(b.innerText||'').includes('English (United States)'));
    if(!b) return 'knap ikke fundet';
    b.click();
    await new Promise(r=>setTimeout(r,800));
    const e=[...document.querySelectorAll('material-select-item')].find(e=>(e.textContent||'').trim()==='Manage languages');
    if(!e) return 'menu item ikke fundet';
    return e.outerHTML.replace(/<!---->/g,'').slice(0,1200);
  })()`);
  console.log(r);
  s.close();
})();
