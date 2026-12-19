const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('button')].filter(b=>/Næste|Gem|Tilbage|Send|Indsend|Afslut|Beregn/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})))"));
  console.log(await s.clickButton('Næste'));
  await sleep(4000);
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.body(5000));
  s.close();
})();
