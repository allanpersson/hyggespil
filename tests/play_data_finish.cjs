const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  for (let i = 0; i < 5; i++) {
    const state = await s.ev(`JSON.stringify({step:document.body.innerText.match(/Step (\d) of 5/)?.[1]||'', btns:[...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Next|Save|Submit|Publish|Done|Send for review)$/i.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled}))})`);
    console.log(i, state);
    const next = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Next' && !b.disabled); if(!b)return false; b.click(); return true; })()`);
    if (!next) break;
    await sleep(4000);
  }
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(-2500));
  s.close();
})();
