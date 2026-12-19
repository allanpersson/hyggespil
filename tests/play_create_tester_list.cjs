const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const send = s.p.send;
  async function typeInto(aria, text, pressEnter = false) {
    const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input,textarea')].find(e=>e.offsetParent && e.getAttribute('aria-label')===${JSON.stringify(aria)}); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
    if (!info) { console.log('felt ikke fundet', aria); return false; }
    const x = Math.round(info.x), y = Math.round(info.y);
    await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(200);
    await send('Input.insertText', { text });
    await sleep(500);
    if (pressEnter) {
      await send('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
      await send('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
      await sleep(500);
    }
    return true;
  }
  console.log('navn', await typeInto('List name', 'Hygge Games testere'));
  console.log('email', await typeInto('Add email addresses', 'allanpersson81@gmail.com', true));
  await sleep(1500);
  console.log((await s.ev('document.body.innerText')).slice(-450));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /Save changes/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save changes'));
  await sleep(5000);
  console.log((await s.ev('document.body.innerText')).slice(-1200));
  s.close();
})();
