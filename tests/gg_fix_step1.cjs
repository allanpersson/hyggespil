const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  const send = s.p.send;
  const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input')].find(e=>e.offsetParent && e.getAttribute('aria-label')==='Mailpræfiks for gruppe'); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
  console.log('info', JSON.stringify(info));
  if (info) {
    const x=Math.round(info.x), y=Math.round(info.y);
    await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(200);
    await send('Input.dispatchKeyEvent', { type:'keyDown', key:'a', code:'KeyA', modifiers:2, windowsVirtualKeyCode:65 });
    await send('Input.dispatchKeyEvent', { type:'keyUp', key:'a', code:'KeyA', modifiers:2, windowsVirtualKeyCode:65 });
    await send('Input.dispatchKeyEvent', { type:'keyDown', key:'Backspace', code:'Backspace', windowsVirtualKeyCode:8 });
    await send('Input.dispatchKeyEvent', { type:'keyUp', key:'Backspace', code:'Backspace', windowsVirtualKeyCode:8 });
    await sleep(200);
    await send('Input.insertText', { text:'hygge-games-testere' });
    await sleep(800);
  }
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent && /Gruppens navn|Mailpræfiks|Gruppebeskrivelse/.test(e.getAttribute('aria-label')||'')).map(e=>e.value))"));
  console.log(await s.ev(`(() => { const sp=[...document.querySelectorAll('span')].filter(e=>e.offsetParent && (e.innerText||'').trim()==='Næste').pop(); if(!sp)return 'næste ikke fundet'; (sp.closest('[role=button],button')||sp).click(); return 'klikket næste'; })()`));
  await sleep(4000);
  console.log((await s.ev('document.body.innerText')).slice(0,1500));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,select,button,textarea,[role=radio],[role=checkbox]')].filter(e=>e.offsetParent).map((e,i)=>({i,tag:e.tagName,type:e.type||'',val:(e.value||'').slice(0,40),t:(e.innerText||'').trim().slice(0,40),aria:e.getAttribute('aria-label')})).slice(0,40))"));
  s.close();
})();
