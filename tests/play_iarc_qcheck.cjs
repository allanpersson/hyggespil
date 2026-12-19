const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  const idx = Number(process.argv[2]);
  const matches = process.argv.slice(3);
  console.log(await s.ev(`(() => {
    const q = [...document.querySelectorAll('question')][${idx}];
    const out = [];
    for (const m of ${JSON.stringify(matches)}) {
      const lab = [...q.querySelectorAll('label')].find(l => l.innerText.trim().split('\\n')[0].trim() === m || l.innerText.trim().startsWith(m));
      if (!lab) { out.push('IKKE FUNDET: ' + m + ' i ' + [...q.querySelectorAll('label')].map(l=>l.innerText.trim()).join(' | ')); continue; }
      lab.click(); out.push('klikket: ' + m);
    }
    return out.join('\\n');
  })()`));
  await sleep(1500);
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('question')].map((q,i)=>({i,boxes:[...q.querySelectorAll('input[type=checkbox]')].map(c=>c.checked),radios:[...q.querySelectorAll('input[type=radio]')].map(r=>r.checked)})).filter(x=>x.boxes.some(Boolean)||x.radios.some(Boolean)).slice(-5))"));
  s.close();
})();
