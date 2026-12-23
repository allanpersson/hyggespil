const { side, sleep } = require('./play_lib.cjs');
const file = 'C:\\Users\\konta\\AppData\\Local\\Temp\\opencode\\data_safety_answers.csv';
(async () => {
  const s = await side('data-privacy-security');
  // åbn import-dialogen med tastatur (rigtig brugerhandling)
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Import from CSV/i.test(b.innerText||'')); if(!b)return 'knap ikke fundet'; b.focus(); return document.activeElement===b; })()`));
  await s.p.send('Input.dispatchKeyEvent', { type:'keyDown', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await s.p.send('Input.dispatchKeyEvent', { type:'char', key:'Enter', text:'\r', windowsVirtualKeyCode:13 });
  await s.p.send('Input.dispatchKeyEvent', { type:'keyUp', key:'Enter', code:'Enter', windowsVirtualKeyCode:13 });
  await sleep(2000);
  const doc = await s.p.send('DOM.getDocument', { depth: -1, pierce: true });
  const inputs = await s.p.send('DOM.querySelectorAll', { nodeId: doc.root.nodeId, selector: 'input[type=file]' });
  console.log('file inputs', JSON.stringify(inputs.nodeIds));
  if (!inputs.nodeIds.length) { console.log((await s.ev('document.body.innerText')).slice(-700)); s.close(); return; }
  await s.p.send('DOM.setFileInputFiles', { nodeId: inputs.nodeIds[inputs.nodeIds.length - 1], files: [file] });
  for (const pause of [500, 1000, 2500, 5000]) {
    await sleep(pause);
    console.log('--- pause', pause, '---');
    console.log('TEXT', (await s.ev('document.body.innerText')).slice(-900));
    console.log('BTNS', await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>({t:(b.innerText||'').replace(/\\s+/g,' ').trim().slice(0,30),d:b.disabled})).slice(-10))`));
  }
  s.close();
})();
