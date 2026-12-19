const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const send = s.p.send;
  const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input')].find(e=>e.offsetParent && e.getAttribute('aria-label')==='Add email addresses'); if(!inp)return null; inp.scrollIntoView({block:'center'}); inp.focus(); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2,val:inp.value}; })()`);
  console.log('før', JSON.stringify(info));
  if (!info) { s.close(); return; }
  const x = Math.round(info.x), y = Math.round(info.y);
  await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
  await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
  await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
  await sleep(200);
  // select all + delete
  await send('Input.dispatchKeyEvent', { type:'keyDown', key:'a', code:'KeyA', modifiers:2, windowsVirtualKeyCode:65 });
  await send('Input.dispatchKeyEvent', { type:'keyUp', key:'a', code:'KeyA', modifiers:2, windowsVirtualKeyCode:65 });
  await send('Input.dispatchKeyEvent', { type:'keyDown', key:'Backspace', code:'Backspace', windowsVirtualKeyCode:8 });
  await send('Input.dispatchKeyEvent', { type:'keyUp', key:'Backspace', code:'Backspace', windowsVirtualKeyCode:8 });
  await sleep(300);
  await send('Input.insertText', { text:'allanpersson81@gmail.com' });
  await sleep(600);
  console.log('efter skriv', await s.ev(`JSON.stringify([...document.querySelectorAll('input')].filter(e=>e.offsetParent && e.getAttribute('aria-label')==='Add email addresses').map(e=>e.value))`));
  await send('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await send('Input.dispatchKeyEvent', { type:'char', key:'Enter', text:'\r', windowsVirtualKeyCode:13 });
  await send('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await sleep(1500);
  console.log(await s.ev(`JSON.stringify({val:[...document.querySelectorAll('input')].filter(e=>e.offsetParent && e.getAttribute('aria-label')==='Add email addresses').map(e=>e.value), btns:[...document.querySelectorAll('button')].filter(b=>b.offsetParent && /Save changes/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})), tail:document.body.innerText.slice(-250)})`));
  s.close();
})();
