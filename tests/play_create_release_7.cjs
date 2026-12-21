const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  console.log(await s.ev(`(() => {
    const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Create new release/i.test(b.innerText||''));
    if(!b)return JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>b.innerText.trim()).slice(0,30));
    b.click(); return 'klikket Create new release';
  })()`));
  await sleep(6000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0,3000));
  s.close();
})();
