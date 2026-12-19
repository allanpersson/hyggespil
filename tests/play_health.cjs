const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side(process.argv[2]);
  console.log(await s.ev("(()=>{const cs=[...document.querySelectorAll('input[type=checkbox]')]; const c=cs[cs.length-1]; c.click(); return 'checkbox '+ (cs.length-1) + '=' + c.checked;})()"));
  await sleep(1000);
  console.log(await s.clickButton('Næste'));
  await sleep(3000);
  console.log(await s.body(1200));
  const btns = await s.ev("JSON.stringify([...document.querySelectorAll('button')].filter(b=>/Gem|Næste|Tilbage/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})))");
  console.log(btns);
  console.log(await s.clickButton('Gem'));
  await sleep(2500);
  console.log((await s.body(1400)).slice(-700));
  s.close();
})();
