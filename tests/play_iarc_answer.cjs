const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  const svar = process.argv[2];
  const info = await s.ev(`(() => {
    const qs = [...document.querySelectorAll('question')];
    const q = qs.find(x => (x.innerText || '').trim() && [...x.querySelectorAll('input[type=radio]')].length > 0 && ![...x.querySelectorAll('input[type=radio]')].some(r => r.checked));
    if (!q) return JSON.stringify({ færdig: true });
    q.scrollIntoView({ block: 'center' });
    const labels = [...q.querySelectorAll('label')].map(l => l.innerText.trim());
    const idx = qs.indexOf(q);
    if (${JSON.stringify(svar || '')}) {
      const lab = [...q.querySelectorAll('label')].find(l => l.innerText.trim() === ${JSON.stringify(svar || '')});
      if (lab) lab.click(); else return JSON.stringify({ fejl: 'label ikke fundet', labels });
    }
    return JSON.stringify({ idx, tekst: q.innerText.trim(), labels, valgt: [...q.querySelectorAll('input[type=radio]')].map(r => r.checked) });
  })()`);
  console.log(info);
  if (svar) {
    console.log(await s.clickButton('Næste'));
    await sleep(3500);
    console.log('Efter Næste URL:', await s.ev('location.href'));
    const tekst = await s.ev('document.body.innerText');
    console.log('SIDSTE:', tekst.slice(Math.max(0, tekst.indexOf('Produktopdateringer') - 1200), tekst.indexOf('Produktopdateringer')));
  }
  s.close();
})();
