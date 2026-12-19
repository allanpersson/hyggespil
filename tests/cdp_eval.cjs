const { åbn } = require('./cdp_dump.cjs');
(async () => {
  const p = await åbn(process.argv[2] || 'app-dashboard');
  const expr = process.argv[3] || 'document.body.innerText';
  try {
    const val = await p.evalJs(expr);
    console.log(typeof val === 'string' ? val : JSON.stringify(val, null, 1));
  } catch (e) { console.error(String(e)); process.exitCode = 1; }
  p.close();
})();
