const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('4974273949173264374/publishing');
  for (let i = 0; i < 12; i++) {
    const st = await s.ev(`JSON.stringify({
      quick: /quick checks/i.test(document.body.innerText),
      submit: [...document.querySelectorAll('button')].filter(b=>b.offsetParent && /Submit 1 change/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})),
      inreview: /Changes in review|Your changes are now in review/.test(document.body.innerText),
      text: document.body.innerText.slice(450,1150)
    })`);
    console.log(i, st);
    const p = JSON.parse(st);
    if (p.submit && p.submit.length && !p.submit[0].d) break;
    if (p.inreview) break;
    await sleep(5000);
  }
  const click = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Submit 1 change/i.test(b.innerText||'') && !b.disabled); if(!b)return 'submit ikke mulig'; b.click(); return 'klikket submit'; })()`);
  console.log(click);
  await sleep(2500);
  console.log((await s.ev('document.body.innerText')).slice(-350));
  const send = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Send changes for review'); if(!b)return 'ingen send-knap'; b.click(); return 'klikket send'; })()`);
  console.log(send);
  await sleep(6000);
  console.log((await s.ev('document.body.innerText')).slice(0,1100));
  s.close();
})();
