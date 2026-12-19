const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`(() => {
    const bs=[...document.querySelectorAll('button')].filter(b=>(b.className||'').includes('mdc-button--text') && (b.getAttribute('aria-label')||'').startsWith('Show content:'));
    bs.forEach(b=>{ b.scrollIntoView({block:'center'}); b.click(); });
    return 'ekspanderet ' + bs.length;
  })()`));
  await sleep(2500);
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('button')].filter(b=>(b.className||'').includes('mdc-button--text') && /^(Open|Edit)/.test(b.getAttribute('aria-label')||'')).map(b=>b.getAttribute('aria-label'))`)));
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Data usage and handling'), t.indexOf('Step 4 of 5')));
  s.close();
})();
