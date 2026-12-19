const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`(() => {
    const bs=[...document.querySelectorAll('button')].filter(b=>(b.className||'').includes('mdc-button--text') && (b.getAttribute('aria-label')||'').startsWith('Vis indhold:'));
    bs.forEach(b=>{ b.scrollIntoView({block:'center'}); b.click(); });
    return 'klikket ' + bs.length + ' kategorier';
  })()`));
  await sleep(2500);
  const cats = await s.ev(`[...document.querySelectorAll('button')].filter(b=>(b.className||'').includes('mdc-button--text') && /indhold:/.test(b.getAttribute('aria-label')||'')).map(b=>b.getAttribute('aria-label').split(': ')[1]+'='+b.getAttribute('aria-expanded'))`);
  console.log(JSON.stringify(cats));
  const cb = await s.ev(`[...document.querySelectorAll('input[type=checkbox]')].filter(c=>c.offsetParent!==null).map((c,i)=>{let p=c; let t=''; for(let k=0;k<8&&p;k++){p=p.parentElement; if(p&&(p.innerText||'').trim()&&(p.innerText||'').trim().length<160){t=p.innerText.trim().replace(/\\n+/g,' | '); break;}} return {i,c:c.checked,t};})`);
  console.log(JSON.stringify(cb, null, 1));
  s.close();
})();
