const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const tab = process.argv[2];
  console.log(await s.ev(`(() => {
    const els=[...document.querySelectorAll('button,a,[role=tab],[role=button],div,span')].filter(e=>e.children.length<3 && (e.innerText||'').trim()===${JSON.stringify(tab)} && e.offsetParent!==null);
    const e=els[els.length-1];
    if(!e) return 'fane ikke fundet';
    (e.closest('button,a,[role=tab],[role=button]')||e).click(); return 'klikket ' + ${JSON.stringify(tab)};
  })()`));
  await sleep(3500);
  console.log(s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 2500));
  s.close();
})();
