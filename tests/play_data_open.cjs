const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const aria = process.argv[2];
  console.log(await s.ev(`(() => {
    const b=[...document.querySelectorAll('button')].find(b=>(b.getAttribute('aria-label')||'')===${JSON.stringify(aria)} && (b.className||'').includes('mdc-button--text'));
    if(!b) return 'ikke fundet: ' + ${JSON.stringify(aria)};
    b.scrollIntoView({block:'center'}); b.click(); return 'klikket';
  })()`));
  await sleep(3000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('App content'), t.indexOf('Product updates')));
  s.close();
})();
