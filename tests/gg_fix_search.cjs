const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  const send = s.p.send;
  const el = await s.ev(`(() => { const o=[...document.querySelectorAll('[role=option][aria-selected=true]')].find(e=>(e.innerText||'').trim()==='Alle på nettet'); if(!o)return 'ikke fundet'; o.click(); return 'åbnet'; })()`);
  console.log(el);
  await sleep(800);
  const key = async (k, code, vk) => { await send('Input.dispatchKeyEvent', { type:'keyDown', key:k, code, windowsVirtualKeyCode:vk }); await send('Input.dispatchKeyEvent', { type:'keyUp', key:k, code, windowsVirtualKeyCode:vk }); };
  await key('ArrowUp', 'ArrowUp', 38);
  await key('Enter', 'Enter', 13);
  await sleep(1200);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('[aria-selected=true]')].filter(e=>e.getBoundingClientRect().width>100).map(e=>(e.innerText||'').trim().slice(0,30)))`));
  s.close();
})();
