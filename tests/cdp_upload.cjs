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
  const doc = await send('DOM.getDocument');
  const node = await send('DOM.querySelector', { nodeId: doc.root.nodeId, selector: 'input[type=file]' });
  console.log('file input node', JSON.stringify(node));
  if (!node.nodeId) { ws.close(); return; }
  await send('DOM.setFileInputFiles', { nodeId: node.nodeId, files: [file] });
  await new Promise(r => setTimeout(r, 1500));
  const r = await send('Runtime.evaluate', { expression: `(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Import' && b.offsetParent); if(!b)return 'import knap ikke fundet'; return 'import disabled=' + b.disabled;})()`, returnByValue: true });
  console.log(r.result.value);
  const click = await send('Runtime.evaluate', { expression: `(()=>{const b=[...document.querySelectorAll('button')].find(b=>b.innerText.trim()==='Import' && b.offsetParent); if(!b)return 'ikke fundet'; b.click(); return 'klikket import';})()`, returnByValue: true });
  console.log(click.result.value);
  await new Promise(r => setTimeout(r, 6000));
  const st = await send('Runtime.evaluate', { expression: `document.body.innerText.slice(-1800)`, returnByValue: true });
  console.log(st.result.value);
  ws.close();
})();
