const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const [urlDel, url, waitArg, reloadArg, lenArg] = process.argv.slice(2);
  const wait = +(waitArg || 8000);
  const s = await side(urlDel);
  await s.ev('location.href=' + JSON.stringify(url));
  await sleep(wait);
  let text = await s.ev('document.body.innerText');
  if (reloadArg === 'reload' || /^Loading dashboard/i.test(text.trim())) {
    await s.ev('location.reload()');
    await sleep(wait);
    text = await s.ev('document.body.innerText');
  }
  console.log('URL:', await s.ev('location.href'));
  console.log(text.slice(0, +(lenArg || 2000)));
  s.close();
})();
