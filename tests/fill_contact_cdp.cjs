const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  // focus first visible text input and type via trusted CDP input
  await s.ev(`(() => { const inp=[...document.querySelectorAll('input[type=text]')].find(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200;}); inp.focus(); inp.select(); return document.activeElement === inp; })()`);
  await s.p.send('Input.insertText', { text: 'allanpersson81@gmail.com' });
  await sleep(1500);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('input[type=text]')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200;}).map(e=>e.value))`));
  // blur
  await s.ev(`document.activeElement && document.activeElement.blur()`);
  await sleep(1000);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Discard)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save'));
  await sleep(3500);
  console.log((await s.ev('document.body.innerText')).slice(-350));
  // close if needed and reopen verify
  await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.getAttribute('aria-label')==='Close'); if(b)b.click(); return 1; })()`);
  await sleep(1500);
  await s.goto('https://play.google.com/console/u/0/developers/8820945240247995778/app/4974273949173264374/store-settings?hl=en', 4000);
  console.log(await s.ev(`(() => { const bs=[...document.querySelectorAll('button')].filter(e=>e.offsetParent && e.innerText.trim()==='Edit'); bs[1].click(); return 'åbnet'; })()`));
  await sleep(3000);
  console.log('efter genåbning:', await s.ev(`JSON.stringify([...document.querySelectorAll('input[type=text]')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200;}).map(e=>e.value))`));
  s.close();
})();
