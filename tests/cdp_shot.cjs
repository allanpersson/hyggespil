const fs = require('fs');
const { getList } = require('./cdp_dump.cjs');
(async () => {
  const [urlDel, out, scrollExpr] = process.argv.slice(2);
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
  if (scrollExpr) {
    await send('Runtime.evaluate', { expression: scrollExpr });
    await new Promise(r => setTimeout(r, 1200));
  }
  const r = await send('Page.captureScreenshot', { format: 'png' });
  fs.writeFileSync(out, Buffer.from(r.data, 'base64'));
  console.log('gemt', out);
  ws.close();
})();
