const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const focused = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Import from CSV/i.test(b.innerText||'')); if(!b)return 'ikke fundet'; b.focus(); return document.activeElement===b; })()`);
  console.log('focused', focused);
  await s.p.send('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await s.p.send('Input.dispatchKeyEvent', { type:'char', key:'Enter', text:'\r', windowsVirtualKeyCode:13 });
  await s.p.send('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log('TAIL', (await s.ev('document.body.innerText')).slice(-1400));
  console.log('FILES', await s.ev(`JSON.stringify([...document.querySelectorAll('input[type=file]')].map(e=>({acc:e.accept,outer:e.outerHTML.slice(0,160)})))`));
  console.log('DIALOGS', await s.ev(`JSON.stringify([...document.querySelectorAll('[role=dialog],dialog,.modal')].filter(e=>e.offsetParent).map(e=>(e.innerText||'').slice(0,300)))`));
  s.close();
})();
