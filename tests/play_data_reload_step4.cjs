const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  await s.goto('https://play.google.com/console/u/0/developers/8820945240247995778/app/4974273949173264374/app-content/data-privacy-security?hl=en', 5000);
  for (let i = 0; i < 3; i++) {
    const b = await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>/^(Next|Save draft|Discard changes)$/.test((b.innerText||'').trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`);
    console.log('før', i, b);
    console.log(await s.clickButton('Next'));
    await sleep(3500);
  }
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Data usage and handling'), t.indexOf('Product updates')));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>/^(Next|Back|Save draft|Discard changes)$/.test((b.innerText||'').trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  s.close();
})();
