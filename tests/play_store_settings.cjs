const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  const idx = Number(process.argv[2] || 0);
  console.log(await s.ev(`(() => { const bs=[...document.querySelectorAll('button')].filter(e=>e.offsetParent && e.innerText.trim()==='Edit'); if(!bs[${idx}])return 'edit ikke fundet'; bs[${idx}].click(); return 'klikket edit'; })()`));
  await sleep(3500);
  console.log(await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 3000));
  const info = await s.ev(`[...document.querySelectorAll('input,select,textarea,[role=combobox],material-select')].filter(e=>e.offsetParent!==null).map((e,i)=>({i,tag:e.tagName,type:e.type||'',id:e.id,val:(e.value||'').slice(0,40),aria:e.getAttribute('aria-label'),t:(e.innerText||'').trim().slice(0,40)}))`);
  console.log(JSON.stringify(info));
  s.close();
})();
