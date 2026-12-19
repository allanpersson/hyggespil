const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const state = async () => s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b => b.offsetParent && /^(Save draft|Next|Discard changes)$/.test(b.innerText.trim())).map(b => ({ t: b.innerText.trim(), d: b.disabled })))`);
  console.log(await state());
  console.log(await s.clickButton('Save draft'));
  await sleep(4000);
  console.log(await state());
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(-400));
  s.close();
})();
