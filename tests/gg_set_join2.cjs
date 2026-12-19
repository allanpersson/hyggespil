const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  const send = s.p.send;
  const key = async (k, code, vk) => { await send('Input.dispatchKeyEvent', { type:'keyDown', key:k, code, windowsVirtualKeyCode:vk }); await send('Input.dispatchKeyEvent', { type:'keyUp', key:k, code, windowsVirtualKeyCode:vk }); await sleep(350); };
  // open join select
  console.log(await s.ev(`(() => { const o=[...document.querySelectorAll('[role=option]')].find(e=>(e.innerText||'').trim()==='Kun inviterede brugere'); if(!o)return 'ikke fundet'; o.click(); return 'åbnet'; })()`));
  await sleep(800);
  await key('ArrowDown', 'ArrowDown', 40);
  await key('ArrowDown', 'ArrowDown', 40);
  await key('Enter', 'Enter', 13);
  await sleep(1200);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('[aria-selected=true]')].filter(e=>e.getBoundingClientRect().width>100).map(e=>(e.innerText||'').trim().slice(0,30)))`));
  s.close();
})();
