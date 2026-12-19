const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  console.log(await s.ev(`(() => { const e=[...document.querySelectorAll('material-select-item')].find(e=>(e.textContent||'').trim()==='Danish – da-DK'); if(!e)return 'ikke fundet'; e.click(); return 'valgt dansk'; })()`));
  await sleep(3500);
  console.log(await s.ev(`JSON.stringify({lang:(document.body.innerText.match(/Select a language to edit[\\s\\S]{0,80}/)||[''])[0], inputs:[...document.querySelectorAll('input[type=text]')].filter(e=>e.getBoundingClientRect().width>0&&e.getBoundingClientRect().top<1200).map(e=>e.value.slice(0,60)), ta:[...document.querySelectorAll('textarea')].map(e=>e.value.slice(0,80))})`));
  s.close();
})();
