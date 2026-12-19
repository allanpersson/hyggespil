const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const idxs = process.argv.slice(2).map(Number);
  for (const i of idxs) {
    console.log(await s.ev(`(() => { const r=[...document.querySelectorAll('input[type=radio]')][${i}]; r.scrollIntoView({block:'center'}); r.click(); return ${i} + ': ' + r.checked; })()`));
    await sleep(400);
  }
  await sleep(1500);
  const radios = await s.ev(`[...document.querySelectorAll('input[type=radio]')].map((r,i)=>({i, c:r.checked, grp:(r.closest('material-radio-group')||r.parentElement).innerText.trim().replace(/\\n+/g,' | ').slice(0,80)}))`);
  console.log(JSON.stringify(radios));
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Indsamler'), t.indexOf('Du er muligvis')));
  s.close();
})();
