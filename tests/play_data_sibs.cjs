const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const out = await s.ev(`(() => {
    const secs=[...document.querySelectorAll('console-section')].filter(x=>x.getAttribute('debug-id')==='data-type-group-section');
    return secs.map((sec,i)=>{ const par=sec.parentElement; return {i, tag:sec.tagName, cls:sec.className, len:sec.innerHTML.length, sibs:[...par.children].map(c=>({tag:c.tagName,id:c.getAttribute('debug-id'),cls:(c.className||'').slice(0,40),len:c.innerHTML.length,t:(c.innerText||'').replace(/\\n+/g,'|').slice(0,150)}))}; });
  })()`);
  console.log(JSON.stringify(out, null, 1).slice(0, 6000));
  s.close();
})();
