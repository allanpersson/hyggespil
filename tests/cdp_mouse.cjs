const { getList } = require('./cdp_dump.cjs');
(async () => {
  const [urlDel, x, y] = process.argv.slice(2);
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
  const X = Number(x), Y = Number(y);
  await send('Input.dispatchMouseEvent', { type: 'mouseMoved', x: X, y: Y });
  await send('Input.dispatchMouseEvent', { type: 'mousePressed', x: X, y: Y, button: 'left', clickCount: 1 });
  await send('Input.dispatchMouseEvent', { type: 'mouseReleased', x: X, y: Y, button: 'left', clickCount: 1 });
  console.log('klikket', X, Y);
  await new Promise(r => setTimeout(r, 7000));
  ws.close();
})();
