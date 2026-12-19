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
  const doc = await send('DOM.getDocument', { depth: -1, pierce: true });
  const all = await send('DOM.querySelectorAll', { nodeId: doc.root.nodeId, selector: 'input[type=file]' });
  console.log('inputs', JSON.stringify(all));
  const nodeId = all.nodeIds[all.nodeIds.length - 1];
  await send('DOM.setFileInputFiles', { nodeId, files: [file] });
  await new Promise(r => setTimeout(r, 3000));
  const r = await send('Runtime.evaluate', { expression: `JSON.stringify({txt:document.body.innerText.slice(-800), btn:[...document.querySelectorAll('button')].filter(b=>/Import|Discard/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled}))})`, returnByValue: true });
  console.log(r.result.value);
  ws.close();
})();
