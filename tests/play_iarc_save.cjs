const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  console.log(await s.clickButton('Gem'));
  await sleep(4000);
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('button')].filter(b=>/Næste|Gem|Tilbage|Send|Indsend/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})))"));
  const tekst = await s.ev('document.body.innerText');
  console.log(tekst.slice(-700));
  s.close();
})();
