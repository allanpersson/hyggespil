const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('testing-credentials');
  console.log(await s.clickText('Nej', 'label'));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input[type=radio]')].map(r=>r.checked))"));
  console.log(await s.clickButton('Gem'));
  await sleep(2500);
  console.log(await s.body(700));
  s.close();
})();
