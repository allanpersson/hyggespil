const { getList } = require('./cdp_dump.cjs');
(async () => {
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes('store-listings'));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    const h = e => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', h); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  await send('Page.bringToFront');
  const ev = async expr => (await send('Runtime.evaluate', { expression: expr, returnByValue: true, awaitPromise: true })).result.value;
  // close any open menu, then open via JS and try keyboard
  await ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>(b.innerText||'').includes('English (United States)')); if(!b)return 'no'; if(b.getAttribute('aria-expanded')==='true') b.click(); return 'ok'; })()`);
  await new Promise(r => setTimeout(r, 500));
  await ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>(b.innerText||'').includes('English (United States)')); b.focus(); b.click(); return 'åbnet'; })()`);
  await new Promise(r => setTimeout(r, 800));
  const key = async (k, code, vk) => { await send('Input.dispatchKeyEvent', { type: 'keyDown', key: k, code, windowsVirtualKeyCode: vk }); await send('Input.dispatchKeyEvent', { type: 'keyUp', key: k, code, windowsVirtualKeyCode: vk }); };
  await key('ArrowDown', 'ArrowDown', 40);
  await key('Enter', 'Enter', 13);
  await new Promise(r => setTimeout(r, 3000));
  const txt = await ev('document.body.innerText.slice(-500)');
  console.log(txt);
  ws.close();
})();
