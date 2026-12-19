const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  const send = s.p.send;
  // open the join select by clicking its current selected option
  console.log(await s.ev(`(() => { const o=[...document.querySelectorAll('[role=option]')].find(e=>(e.innerText||'').trim()==='Kun inviterede brugere'); if(!o)return 'ikke fundet'; o.click(); return 'åbnet'; })()`));
  await sleep(1000);
  const key = async (k, code, vk) => { await send('Input.dispatchKeyEvent', { type:'keyDown', key:k, code, windowsVirtualKeyCode:vk }); await send('Input.dispatchKeyEvent', { type:'keyUp', key:k, code, windowsVirtualKeyCode:vk }); };
  await key('ArrowDown', 'ArrowDown', 40);
  await key('ArrowDown', 'ArrowDown', 40);
  await key('Enter', 'Enter', 13);
  await sleep(1500);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('[role=option]')].filter(e=>['Kun inviterede brugere','Alle kan anmode','Alle kan deltage'].includes((e.innerText||'').trim())).map(e=>({t:(e.innerText||'').trim(),sel:e.getAttribute('aria-selected')})))`));
  s.close();
})();
