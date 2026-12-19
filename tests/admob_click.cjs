const { åbn } = require('./cdp_dump.cjs');
(async () => {
  const p = await åbn('admob.google.com');
  await p.send('Page.bringToFront').catch(()=>{});
  const expr = process.argv[2];
  const r = await p.evalJs(expr);
  console.log(typeof r === 'string' ? r : JSON.stringify(r));
  p.close();
})();
