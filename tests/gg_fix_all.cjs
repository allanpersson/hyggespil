const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  const send = s.p.send;
  async function clickText(t) {
    const r = await s.ev(`(() => { const sp=[...document.querySelectorAll('span,div,button,[role=button]')].filter(e=>e.offsetParent && (e.innerText||'').trim()===${JSON.stringify(t)}).pop(); if(!sp)return 'ikke fundet'; (sp.closest('[role=button],button')||sp).click(); return 'klikket'; })()`);
    console.log(t, r);
    await sleep(2500);
  }
  async function fill(aria, text) {
    const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input,textarea')].find(e=>e.offsetParent && e.getAttribute('aria-label')===${JSON.stringify(aria)}); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
    if (!info) { console.log('felt ikke fundet', aria); return; }
    const x=Math.round(info.x), y=Math.round(info.y);
    await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(150);
    await send('Input.dispatchKeyEvent', { type:'keyDown', key:'a', code:'KeyA', modifiers:2, windowsVirtualKeyCode:65 });
    await send('Input.dispatchKeyEvent', { type:'keyUp', key:'a', code:'KeyA', modifiers:2, windowsVirtualKeyCode:65 });
    await send('Input.dispatchKeyEvent', { type:'keyDown', key:'Backspace', code:'Backspace', windowsVirtualKeyCode:8 });
    await send('Input.dispatchKeyEvent', { type:'keyUp', key:'Backspace', code:'Backspace', windowsVirtualKeyCode:8 });
    await sleep(150);
    await send('Input.insertText', { text });
    await sleep(400);
  }
  await clickText('Tilbage');
  const vals = await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent && /Gruppens navn|Mailpræfiks|Gruppebeskrivelse/.test(e.getAttribute('aria-label')||'')).map(e=>e.value))");
  console.log('før', vals);
  await fill('Gruppens navn', 'Hygge Games testere');
  await fill('Mailpræfiks for gruppe', 'hygge-games-testere');
  await fill('Gruppebeskrivelse', 'Official tester group for Hygge Games (Android). Join to help test the closed release for 14 days. Free party game with quiz, riddles and word games.');
  console.log('efter', await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent && /Gruppens navn|Mailpræfiks|Gruppebeskrivelse/.test(e.getAttribute('aria-label')||'')).map(e=>e.value))"));
  s.close();
})();
