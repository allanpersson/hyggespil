const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('app-content');
  await s.goto('https://play.google.com/console/u/0/developers/8820945240247995778/app/4974273949173264374/app-content/overview');
  const aria = process.argv[2];
  console.log(await s.click(`[aria-label="${aria}"]`));
  await sleep(3500);
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.body(4500));
  s.close();
})();
