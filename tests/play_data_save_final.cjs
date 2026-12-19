const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Save as draft|Back|Discard)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save'));
  await sleep(6000);
  console.log('URL:', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 2500));
  s.close();
})();
