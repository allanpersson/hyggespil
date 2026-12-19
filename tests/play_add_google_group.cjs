const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const send = s.p.send;
  const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input')].find(e=>e.offsetParent && e.getAttribute('aria-label')==='Enter Google Group email addresses'); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
  console.log('input', JSON.stringify(info));
  if (info) {
    const x=Math.round(info.x), y=Math.round(info.y);
    await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(250);
    for (const ch of 'hygge-games-testere@googlegroups.com') { await send('Input.dispatchKeyEvent', { type:'char', text: ch }); await sleep(10); }
    await sleep(800);
    await send('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
    await send('Input.dispatchKeyEvent', { type:'char', key:'Enter', text:'\r', windowsVirtualKeyCode:13 });
    await send('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
    await sleep(1500);
  }
  console.log(await s.ev(`JSON.stringify({val:[...document.querySelectorAll('input')].filter(e=>e.offsetParent && e.getAttribute('aria-label')==='Enter Google Group email addresses').map(e=>e.value), btns:[...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Discard)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})), tail:document.body.innerText.slice(-450)})`));
  const save = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Save' && !b.disabled); if(!b)return 'save ikke mulig'; b.click(); return 'klikket save'; })()`);
  console.log(save);
  await sleep(5000);
  console.log((await s.ev('document.body.innerText')).slice(-600));
  s.close();
})();
