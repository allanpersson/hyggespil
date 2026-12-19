const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  console.log(await s.ev(`(() => {
    const qs = [...document.querySelectorAll('question')];
    const out = [];
    for (let i = 18; i < qs.length; i++) {
      const q = qs[i];
      const radios = [...q.querySelectorAll('input[type=radio]')];
      if (radios.length) {
        const r = radios.find(x => x.checked) || radios[0];
        r.click();
        r.dispatchEvent(new Event('change', { bubbles: true }));
        r.dispatchEvent(new Event('input', { bubbles: true }));
        out.push(i + ':' + r.checked);
      }
    }
    return out.join(', ') + ' | check_circle=' + document.querySelectorAll('.material-icons').length;
  })()`));
  await sleep(2500);
  console.log(await s.ev("JSON.stringify({btns:[...document.querySelectorAll('button')].filter(b=>/Næste|Gem|Tilbage/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})), icons:[...document.querySelectorAll('.material-icons')].map(e=>e.innerText.trim()).filter(t=>t==='check_circle').length, qcount:document.querySelectorAll('question').length})"));
  s.close();
})();
