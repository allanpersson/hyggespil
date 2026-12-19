const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const suffix = process.argv[2];
  console.log(await s.ev(`(() => {
    const l = [...document.querySelectorAll('label')].find(x => x.getAttribute('for') && x.getAttribute('for').endsWith('--${suffix}') && x.offsetParent);
    if (!l) return 'label ikke fundet --${suffix}';
    l.scrollIntoView({block:'center'}); l.click(); return 'klikket ' + l.innerText.trim().slice(0,60);
  })()`));
  await sleep(2000);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('material-radio-group')].filter(g=>g.offsetParent).map((g,i)=>({i,t:g.innerText.trim().replace(/\\n+/g,' | ').slice(0,70),checked:[...g.querySelectorAll('input[type=radio]')].map(r=>r.checked)})))`));
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Indsamler'), t.indexOf('Du er muligvis')));
  s.close();
})();
