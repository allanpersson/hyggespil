const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  console.log(await s.clickText("Don't label assets", 'label'));
  await sleep(1000);
  console.log(await s.clickButton('Save'));
  await sleep(5000);
  console.log(await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(-1200));
  s.close();
})();
