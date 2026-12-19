const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b => b.offsetParent && /Save|Next|Discard|Publish|Send/i.test(b.innerText.trim())).map(b => ({ t: b.innerText.trim().slice(0, 30), d: b.disabled })))`));
  console.log(await s.clickButton(process.argv[2] || 'Next'));
  await sleep(4000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(-2500));
  s.close();
})();
