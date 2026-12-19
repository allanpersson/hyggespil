const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`(() => {
    const bs=[...document.querySelectorAll('button')].filter(b=>(b.className||'').includes('mdc-button--text') && (b.getAttribute('aria-label')||'').startsWith('Show content:'));
    bs.forEach(b=>{ b.scrollIntoView({block:'center'}); b.click(); });
    return 'klikket ' + bs.length;
  })()`));
  await sleep(2000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Next to each'), t.indexOf('Step 4 of 5')));
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('button,a,[role=button]')].filter(b=>/start|edit|delete|remove/i.test((b.innerText||'')+' '+(b.getAttribute('aria-label')||''))).map(b=>({tag:b.tagName,t:(b.innerText||'').trim().slice(0,30),aria:b.getAttribute('aria-label')})).slice(-30)`)));
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('button[aria-label*=" content: "]')].filter(b=>(b.className||'').includes('mdc-button--text')).map(b=>b.getAttribute('aria-label')+'='+b.getAttribute('aria-expanded'))`)));
  s.close();
})();
