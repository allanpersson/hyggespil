const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side(process.argv[2] || 'target-audience');
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('button')].filter(b=>!/notifications|dock_to_right|more_vert|home|badge/i.test((b.innerText||'').trim())).map(b=>({t:(b.innerText||'').trim().slice(0,40),d:b.disabled})).slice(-12))"));
  const knap = process.argv[3] || 'Gem';
  console.log(await s.clickButton(knap));
  await sleep(3500);
  console.log('URL:', await s.ev('location.href'));
  const tekst = await s.ev('document.body.innerText');
  console.log(tekst.slice(tekst.indexOf('Appindhold'), tekst.indexOf('Produktopdateringer')));
  s.close();
})();
