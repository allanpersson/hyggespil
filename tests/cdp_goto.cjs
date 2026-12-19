const { åbn } = require('./cdp_dump.cjs');
(async () => {
  const [target, url] = process.argv.slice(2);
  const p = await åbn(target);
  await p.navigate(url);
  await new Promise(r => setTimeout(r, 4000));
  console.log('URL:', await p.evalJs('location.href'));
  console.log((await p.evalJs('document.body.innerText')).slice(0, 300));
  p.close();
})();
