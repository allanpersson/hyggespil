const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  for (const idx of [19, 20, 21, 22, 23, 24]) {
    const before = await s.ev(`(() => { const q=[...document.querySelectorAll('question')][${idx}]; return [...q.querySelectorAll('label')].map(l=>l.innerText.trim()).join('|'); })()`);
    // Click first label then second label to trigger change events
    for (const nr of [0, 1]) {
      await s.ev(`(() => { const q=[...document.querySelectorAll('question')][${idx}]; const ls=[...q.querySelectorAll('label')]; ls[${nr}].scrollIntoView({block:'center'}); ls[${nr}].click(); return ls[${nr}].innerText.trim(); })()`);
      await sleep(300);
    }
  }
  await sleep(1500);
  console.log(await s.ev("JSON.stringify({btns:[...document.querySelectorAll('button')].filter(b=>/Næste|Gem|Tilbage/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})), qs:[...document.querySelectorAll('question')].length, checked:[...document.querySelectorAll('question')].slice(19).map(q=>[...q.querySelectorAll('input[type=radio]')].map(r=>r.checked))})"));
  s.close();
})();
