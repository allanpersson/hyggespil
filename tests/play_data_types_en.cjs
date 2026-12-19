const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`(() => {
    const bs=[...document.querySelectorAll('button')].filter(b=>(b.className||'').includes('mdc-button--text') && /^(Show|Hide) content:/.test(b.getAttribute('aria-label')||''));
    const show=bs.filter(b=>(b.getAttribute('aria-label')||'').startsWith('Show content:'));
    show.forEach(b=>{ b.scrollIntoView({block:'center'}); b.click(); });
    return 'klikket ' + show.length + ' / ' + bs.length;
  })()`));
  await sleep(2000);
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('material-checkbox')].filter(m=>m.offsetParent).map((m,i)=>({i,c:m.querySelector('input').checked,t:(m.innerText||'').trim().slice(0,80)}))`), null, 1));
  s.close();
})();
