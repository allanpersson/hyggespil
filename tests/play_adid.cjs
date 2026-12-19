const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('ad-id-declaration');
  for (const t of ['Appfunktionalitet', 'Analysefunktioner', 'Annoncering eller marketing', 'Sikkerhed, overholdelse og forebyggelse af svindel']) {
    console.log(await s.clickText(t, 'label'));
  }
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input[type=checkbox]')].map(c=>c.checked))"));
  console.log(await s.clickButton('Gem'));
  await sleep(3000);
  console.log((await s.body(1800)).slice(-800));
  s.close();
})();
