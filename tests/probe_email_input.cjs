const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const send = s.p.send;
  const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input,textarea')].find(e=>e.offsetParent && e.getAttribute('aria-label')==='Add email addresses'); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2, rect:[r.x,r.y,r.width,r.height], tag:inp.tagName, type:inp.type, val:inp.value}; })()`);
  console.log('info', JSON.stringify(info));
  if (!info) { s.close(); return; }
  const x = Math.round(info.x), y = Math.round(info.y);
  await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
  await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
  await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
  await sleep(400);
  console.log('fokus', await s.ev(`JSON.stringify({tag:document.activeElement.tagName,aria:document.activeElement.getAttribute('aria-label'),val:document.activeElement.value})`));
  await send('Input.insertText', { text:'allanpersson81@gmail.com' });
  await sleep(800);
  console.log('efter tekst', await s.ev(`JSON.stringify([...document.querySelectorAll('input[type=email],input[aria-label="Add email addresses"],input[type=text]')].filter(e=>e.offsetParent).map(e=>({aria:e.getAttribute('aria-label'),val:e.value})))`));
  console.log('body tail', (await s.ev('document.body.innerText')).slice(-450));
  // press Enter
  await send('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await send('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await sleep(1200);
  console.log('efter enter', (await s.ev('document.body.innerText')).slice(-500));
  console.log('btn', await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /Save changes/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  s.close();
})();
