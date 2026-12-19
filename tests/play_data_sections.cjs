const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const out = await s.ev(`[...document.querySelectorAll('console-section')].filter(x=>x.getAttribute('debug-id')==='data-type-group-section').map(s=>({
    t:(s.innerText||'').replace(/\\n+/g,' | ').slice(0,500),
    btns:[...s.querySelectorAll('button,a,[role=button]')].map(b=>({tag:b.tagName,t:(b.innerText||'').trim().slice(0,40),aria:b.getAttribute('aria-label'),cls:(b.className||'').slice(0,40)})).slice(0,12)
  }))`);
  console.log(JSON.stringify(out, null, 1));
  s.close();
})();
