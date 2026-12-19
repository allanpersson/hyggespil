const { åbn } = require('./cdp_dump.cjs');
(async () => {
  const p = await åbn(process.argv[2] || 'app-content');
  const sel = process.argv[3];
  const res = await p.evalJs(`(() => { const e = document.querySelector(${JSON.stringify(sel)}); if (!e) return 'IKKE FUNDET'; e.scrollIntoView(); e.click(); return 'klikket: ' + (e.innerText || e.getAttribute('aria-label') || ''); })()`);
  console.log(res);
  await new Promise(r => setTimeout(r, 4000));
  console.log('URL:', await p.evalJs('location.href'));
  console.log((await p.evalJs('document.body.innerText')).slice(0, 3500));
  p.close();
})();
