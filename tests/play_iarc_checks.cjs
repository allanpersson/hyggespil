const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  const matches = process.argv.slice(2);
  console.log(await s.ev(`(() => {
    const qs = [...document.querySelectorAll('question')].filter(x => (x.innerText || '').trim() && [...x.querySelectorAll('input[type=radio]')].length === 0);
    const q = qs.find(x => ${JSON.stringify(matches)}.some(m => [...x.querySelectorAll('label')].some(l => l.innerText.trim().includes(m))));
    if (!q) return 'intet matchende checkbox-spørgsmål';
    const out = [];
    for (const m of ${JSON.stringify(matches)}) {
      const lab = [...q.querySelectorAll('label')].find(l => l.innerText.trim().includes(m));
      if (!lab) { out.push('IKKE FUNDET: ' + m); continue; }
      lab.click(); out.push('klikket: ' + lab.innerText.trim().slice(0, 60));
    }
    return out.join('\\n');
  })()`));
  await sleep(2000);
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('question')].map((q,i)=>({i,t:(q.innerText||'').trim().slice(0,100),radios:[...q.querySelectorAll('input[type=radio]')].map(r=>r.checked),boxes:[...q.querySelectorAll('input[type=checkbox]')].map(c=>c.checked)})).filter(x=>x.t))"));
  s.close();
})();
