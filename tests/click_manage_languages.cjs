const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  const r = await s.ev(`(async () => {
    const btn=[...document.querySelectorAll('button')].find(b=>(b.innerText||'').includes('English (United States)'));
    if (btn && btn.getAttribute('aria-expanded') !== 'true') { btn.click(); await new Promise(r=>setTimeout(r,800)); }
    const e=[...document.querySelectorAll('material-select-item')].find(e=>(e.textContent||'').trim()==='Manage languages');
    if (!e) return 'menu item ikke fundet';
    for (const ev of ['pointerdown','mousedown','pointerup','mouseup','click']) {
      e.dispatchEvent(new (ev.startsWith('pointer')?PointerEvent:MouseEvent)(ev,{bubbles:true,cancelable:true,view:window,button:0}));
    }
    return 'sendt events til menuitem';
  })()`);
  console.log(r);
  await sleep(4000);
  console.log((await s.ev('document.body.innerText')).slice(-500));
  s.close();
})();
