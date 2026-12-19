const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  console.log(await s.fill('input[type=email]', 'allanpersson81@gmail.com'));
  console.log(await s.clickText('Spil', 'label'));
  const bokse = await s.ev("(() => { const b=document.querySelector('input[type=checkbox]'); if(!b.checked) b.click(); return 'checkbox=' + b.checked; })()");
  console.log(bokse);
  console.log(await s.clickButton('Næste'));
  await sleep(4000);
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.body(5000));
  s.close();
})();
