const { getList } = require('./cdp_dump.cjs');
(async () => {
  const [urlDel, file] = process.argv.slice(2);
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes(urlDel));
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
  const doc = await send('DOM.getDocument', { depth: -1 });
  const q = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: 'input[type=file][accept=".aab"]' });
  console.log('node', JSON.stringify(q));
  if (!q.nodeId) { ws.close(); return; }
  await send('DOM.setFileInputFiles', { nodeId: q.nodeId, files: [file] });
  await new Promise(r => setTimeout(r, 15000));
  const r = await send('Runtime.evaluate', { expression: `document.body.innerText.slice(0,1800)`, returnByValue: true });
  console.log(r.result.value);
  ws.close();
})();
