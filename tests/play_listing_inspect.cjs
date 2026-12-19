const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  const info = await s.ev(`[...document.querySelectorAll('button,[role=button],input[type=file],a')].filter(e=>e.offsetParent!==null || e.tagName==='INPUT').map((e,i)=>({tag:e.tagName,t:(e.innerText||'').trim().slice(0,40),aria:e.getAttribute('aria-label'),title:e.getAttribute('title'),cls:(e.className||'').toString().slice(0,60),type:e.type})).filter(x=>x.t||x.aria||x.title||x.type==='file')`);
  console.log(JSON.stringify(info, null, 1).slice(0, 8000));
  s.close();
})();
