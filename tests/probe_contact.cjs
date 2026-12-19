const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('app-dashboard');
  await s.goto('https://play.google.com/console/u/0/developers/8820945240247995778/app/4974273949173264374/store-settings?hl=en', 4500);
  console.log(await s.ev(`(() => { const bs=[...document.querySelectorAll('button')].filter(e=>e.offsetParent && e.innerText.trim()==='Edit'); if(bs.length<2)return 'kun ' + bs.length; bs[1].click(); return 'åbnet kontakt'; })()`));
  await sleep(3500);
  const vals = await s.ev(`[...document.querySelectorAll('input[type=text]')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200;}).map(e=>e.value)`);
  console.log('felter', JSON.stringify(vals));
  console.log((await s.ev('document.body.innerText')).slice(-300));
  s.close();
})();
