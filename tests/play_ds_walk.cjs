const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  for (let i = 0; i < 5; i++) {
    const info = await s.ev(`JSON.stringify({
      step: (document.body.innerText.match(/Step \\d of 5[^\\n]*/) || [''])[0],
      tail: document.body.innerText.slice(-500,-300),
      btns: [...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>({t:(b.innerText||'').replace(/\\s+/g,' ').trim().slice(0,30),d:b.disabled})).slice(-8)
    })`);
    console.log(i, info);
    const next = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Next' && !b.disabled); if(!b)return 'ingen Next'; b.click(); return 'Next'; })()`);
    if (next !== 'Next') break;
    await sleep(2200);
  }
  console.log('FINAL TAIL', (await s.ev('document.body.innerText')).slice(-1200));
  s.close();
})();
