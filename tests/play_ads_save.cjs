const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('ads-declaration');
  console.log(await s.clickText('Ja, min app indeholder annoncer', 'label'));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input[type=radio]')].map(r=>r.checked))"));
  console.log(await s.clickButton('Gem'));
  await sleep(2500);
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.body(1500));
  s.close();
})();
