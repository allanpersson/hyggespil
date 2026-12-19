const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const idxs = process.argv.slice(2).map(Number);
  for (const i of idxs) {
    console.log(await s.ev(`(() => {
      const cs=[...document.querySelectorAll('input[type=checkbox]')].filter(c=>c.offsetParent!==null);
      const c=cs[${i}];
      if(!c) return 'ikke fundet ' + ${i} + ' (har ' + cs.length + ')';
      c.scrollIntoView({block:'center'});
      if(!c.checked) c.click();
      return ${i} + ': ' + c.checked;
    })()`));
    await sleep(600);
  }
  await sleep(1200);
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('input[type=checkbox]')].filter(c=>c.offsetParent!==null).map((c,i)=>c.checked?i:null).filter(x=>x!==null)`)));
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('button')].filter(b=>/Næste|Tilbage|Gem/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled}))`)));
  s.close();
})();
