const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>/^(Next|Back|Save draft|Discard changes)$/.test((b.innerText||'').trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save draft'));
  await sleep(2500);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>/^(Next|Back|Save draft|Discard changes)$/.test((b.innerText||'').trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log((await s.body(1000)).slice(-400));
  s.close();
})();
