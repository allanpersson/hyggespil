const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`(() => {
    const ms=[...document.querySelectorAll('material-checkbox')].filter(m=>m.offsetParent);
    const out=[];
    for (const t of ${JSON.stringify(process.argv.slice(2))}) {
      const m=ms.find(x=>x.innerText.trim().split('\\n')[0]===t);
      if(!m){ out.push('ikke fundet: '+t); continue; }
      const inp=m.querySelector('input'); if(!inp.checked) inp.click(); out.push(t+'='+inp.checked);
    }
    return out.join(', ');
  })()`));
  await sleep(1500);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.lastIndexOf('Approximate location')));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent&&/^(Save|Discard changes)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  s.close();
})();
