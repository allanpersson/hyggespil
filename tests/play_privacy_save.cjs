const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('privacy-policy');
  console.log(await s.fill('input[aria-label="Webadresse til privatlivspolitik"]', 'https://allanpersson.github.io/hyggespil/privacy.html'));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('button')].map(b=>({t:(b.innerText||'').trim().slice(0,30),d:b.disabled})))"));
  const r = await s.clickButton('Gem');
  console.log(r);
  await sleep(3000);
  await s.dump(2000);
  s.close();
})();
