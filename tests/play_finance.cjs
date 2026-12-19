const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('finance');
  console.log(await s.ev("(()=>{const cs=[...document.querySelectorAll('input[type=checkbox]')]; const c=cs[cs.length-1]; c.click(); return 'checkbox '+ (cs.length-1) + '=' + c.checked;})()"));
  await sleep(1000);
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('button')].filter(b=>/Næste|Gem|Tilbage/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})))"));
  console.log(await s.clickButton('Næste'));
  await sleep(3500);
  console.log(await s.body(1800));
  s.close();
})();
