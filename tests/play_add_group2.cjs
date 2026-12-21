const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const email = 'twelvetesters--closed-testing@googlegroups.com';
  const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input')].find(e=>e.offsetParent && e.getAttribute('aria-label')==='Enter Google Group email addresses'); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
  console.log('input', JSON.stringify(info));
  if (!info) { s.close(); return; }
  const x=Math.round(info.x), y=Math.round(info.y);
  await s.p.send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
  await s.p.send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
  await s.p.send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
  await sleep(300);
  for (const ch of email) { await s.p.send('Input.dispatchKeyEvent', { type:'char', text: ch }); await sleep(12); }
  await sleep(800);
  await s.p.send('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await s.p.send('Input.dispatchKeyEvent', { type:'char', key:'Enter', text:'\r', windowsVirtualKeyCode:13 });
  await s.p.send('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await sleep(1800);
  console.log(await s.ev(`JSON.stringify({
    val:[...document.querySelectorAll('input')].filter(e=>e.offsetParent && e.getAttribute('aria-label')==='Enter Google Group email addresses').map(e=>e.value),
    text:document.body.innerText.slice(document.body.innerText.indexOf('Email addresses'), document.body.innerText.indexOf('Email addresses')+400),
    btns:[...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Discard)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled}))
  })`));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Save' && !b.disabled); if(!b)return 'save ikke mulig'; b.click(); return 'klikket save'; })()`));
  await sleep(5000);
  console.log((await s.ev('document.body.innerText')).slice(-600));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Go to overview/i.test(b.innerText||'')); if(!b)return 'ingen overview-dialog'; b.click(); return 'klikket overview'; })()`));
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1300));
  s.close();
})();
