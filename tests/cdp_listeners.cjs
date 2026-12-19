const { getList } = require('./cdp_dump.cjs');
(async () => {
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes('data-privacy-security'));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    const h = e => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', h); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const r = await send('Runtime.evaluate', { expression: `(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Import'); const chain=[]; let p=b; for(let i=0;i<4&&p;i++){ chain.push(p); p=p.parentElement; } return chain; })()` });
  let objIds = [];
  if (r.result.objectId) {
    const props = await send('Runtime.getProperties', { objectId: r.result.objectId, ownProperties: true });
    for (const pr of props.result) if (/^\d+$/.test(pr.name)) objIds.push(pr.value.objectId);
  } else console.log('ingen objectId', JSON.stringify(r));
  // try getting listeners via objectGroup? Use query from page with side effect returning elements array
  const arr = await send('Runtime.evaluate', { expression: `(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Import'); const a=[]; let p=b; for(let i=0;i<4&&p;i++){ a.push(p); p=p.parentElement; } return a; })()` });
  const p2 = await send('Runtime.getProperties', { objectId: arr.result.objectId, ownProperties: true });
  for (const pr of p2.result) {
    if (/^\d+$/.test(pr.name) && pr.value && pr.value.objectId) {
      const ev = await send('DOMDebugger.getEventListeners', { objectId: pr.value.objectId });
      console.log(pr.name, 'listeners:', ev.listeners.map(l => l.type + ':' + l.useCapture).join(', '));
    }
  }
  ws.close();
})();
