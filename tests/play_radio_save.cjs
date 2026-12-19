const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const [target, valg, knap = 'Gem'] = process.argv.slice(2);
  const s = await side(target);
  console.log(await s.clickText(valg, 'label'));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input[type=radio]')].map(r=>r.checked))"));
  console.log(await s.clickButton(knap));
  await sleep(3000);
  console.log('URL:', await s.ev('location.href'));
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(-500));
  s.close();
})();
