const { åbn } = require('./cdp_dump.cjs');
(async () => {
  const p = await åbn('data-privacy-security');
  await p.navigate('https://play.google.com/console/u/0/developers/8820945240247995778/app/4974273949173264374/app-content/data-privacy-security?hl=en');
  await new Promise(r => setTimeout(r, 4000));
  console.log('URL:', await p.evalJs('location.href'));
  const t = await p.evalJs('document.body.innerText');
  console.log(t.slice(t.indexOf('Overview') >= 0 ? t.indexOf('Overview') : t.indexOf('Oversigt'), t.indexOf('Product updates') >= 0 ? t.indexOf('Product updates') : t.indexOf('Produktopdateringer')).slice(0, 4000));
  p.close();
})();
