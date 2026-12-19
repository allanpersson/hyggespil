const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input[type=text]')].find(e=>e.offsetParent); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2, val:inp.value}; })()`);
  console.log('input', JSON.stringify(info));
  if (!info) { s.close(); return; }
  const send = s.p.send; const x = Math.round(info.x), y = Math.round(info.y);
  await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
  await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
  await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
  await sleep(300);
  await send('Input.insertText', { text:'https://github.com/allanpersson/hyggespil/issues' });
  await sleep(1500);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('input[type=text]')].filter(e=>e.offsetParent).map(e=>e.value))`));
  const sav = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Save' && !b.disabled); if(!b)return null; const r=b.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
  console.log('save', JSON.stringify(sav));
  if (sav) await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Save' && !b.disabled); b.click(); return 'klikket'; })()`);
  await sleep(4000);
  console.log((await s.ev('document.body.innerText')).slice(-700));
  s.close();
})();
