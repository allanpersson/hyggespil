const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  const match = process.argv[2];
  console.log(await s.ev(`(() => {
    const qs = [...document.querySelectorAll('question')];
    const q = qs.find(x => (x.innerText || '').trim() && [...x.querySelectorAll('input[type=radio]')].length === 0 && ![...x.querySelectorAll('input[type=radio]')].some(r => r.checked));
    if (!q) return 'ingen ubesvaret checkbox-spørgsmål';
    const lab = [...q.querySelectorAll('label')].find(l => l.innerText.trim().includes(${JSON.stringify(match)}));
    if (!lab) return 'label ikke fundet: ' + [...q.querySelectorAll('label')].map(l=>l.innerText.trim()).join(' | ');
    lab.click();
    return 'klikket: ' + lab.innerText.trim().slice(0, 80);
  })()`));
  await sleep(1500);
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('question')].map((q,i)=>({i,t:(q.innerText||'').trim().slice(0,100),radios:[...q.querySelectorAll('input[type=radio]')].map(r=>r.checked),boxes:[...q.querySelectorAll('input[type=checkbox]')].map(c=>c.checked)})).filter(x=>x.t))"));
  s.close();
})();
