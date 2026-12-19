const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('releases/');
  const n = await s.ev(`(() => {
    const els=[...document.querySelectorAll('button,[role=button]')].filter(e=>e.offsetParent && /^Show more$/i.test((e.innerText||'').trim()));
    els.forEach(e=>e.click());
    return els.length;
  })()`);
  console.log('klikket', n);
  await sleep(2000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Errors, warnings'), t.indexOf('Release delivery')));
  s.close();
})();
