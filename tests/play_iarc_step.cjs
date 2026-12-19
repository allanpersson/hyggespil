const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  const svar = process.argv[2];
  if (svar) {
    console.log(await s.clickText(svar, 'label'));
    const valgt = await s.ev("JSON.stringify([...document.querySelectorAll('input[type=radio]')].map(r=>({checked:r.checked,label:(r.closest('label')&&r.closest('label').innerText.trim())||''})))");
    console.log(valgt);
    console.log(await s.clickButton('Næste'));
    await sleep(4000);
  }
  console.log('URL:', await s.ev('location.href'));
  const tekst = await s.ev('document.body.innerText');
  console.log(tekst.slice(tekst.indexOf('Appindhold'), tekst.indexOf('Produktopdateringer')));
  s.close();
})();
