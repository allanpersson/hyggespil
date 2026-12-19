const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  // panel should be open
  const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input[type=text]')].find(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200;}); if(!inp) return null; const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2, rect:[r.x,r.y,r.width,r.height], val:inp.value, saveDisabled:[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Save')?.disabled}; })()`);
  console.log('info', JSON.stringify(info));
  if (!info) { s.close(); return; }
  const send = s.p.send;
  const x = Math.round(info.x), y = Math.round(info.y);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x, y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x, y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x, y, button: 'left', clickCount: 1 });
  await sleep(500);
  await send('Input.insertText', { text: 'allanpersson81@gmail.com' });
  await sleep(1500);
  console.log('efter typing', await s.ev(`JSON.stringify({vals:[...document.querySelectorAll('input[type=text]')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200;}).map(e=>e.value), saveDis:[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Save')?.disabled, tail:document.body.innerText.slice(-250)})`));
  // click Save via coordinates if enabled
  const sb = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Save' && !b.disabled); if(!b)return null; b.scrollIntoView({block:'center'}); const r=b.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2, dis:b.disabled}; })()`);
  console.log('save btn', JSON.stringify(sb));
  if (sb) {
    await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: Math.round(sb.x), y: Math.round(sb.y) });
    await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: Math.round(sb.x), y: Math.round(sb.y), button: 'left', clickCount: 1 });
    await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: Math.round(sb.x), y: Math.round(sb.y), button: 'left', clickCount: 1 });
  }
  await sleep(4000);
  console.log('efter gem', await s.ev(`JSON.stringify({tail:document.body.innerText.slice(-400), href:location.href})`));
  s.close();
})();
