const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.clickButton('Import from CSV'));
  await sleep(2000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(-2500));
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('button,a')].filter(b=>/download|template|choose|select|upload|import|export/i.test((b.innerText||'')+' '+(b.getAttribute('aria-label')||''))).map(b=>({tag:b.tagName,t:(b.innerText||'').trim().slice(0,50),aria:b.getAttribute('aria-label')})).slice(-20)`)));
  s.close();
})();
