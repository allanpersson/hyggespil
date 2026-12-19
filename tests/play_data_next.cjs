const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side(process.argv[2] || 'data-safety');
  const knap = process.argv[3] || 'Næste';
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('button')].filter(b=>/Næste|Gem|Tilbage|Kassér|udkast|Indsend|Send/i.test((b.innerText||'').trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})).slice(-10))"));
  console.log(await s.clickButton(knap));
  await sleep(3500);
  console.log('URL:', await s.ev('location.href'));
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Eksporter'), t.indexOf('Produktopdateringer')));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea,select')].slice(0,30).map((e,i)=>({i,type:e.type||e.tagName,c:e.checked,id:e.id,aria:e.getAttribute('aria-label'),val:e.value})).slice(0,20))"));
  s.close();
})();
