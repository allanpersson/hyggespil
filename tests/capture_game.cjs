const fs = require('fs');
const { getList } = require('./cdp_dump.cjs');
(async () => {
  const [url, out, waitMs, evalExpr, postWait] = process.argv.slice(2);
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes('127.0.0.1:8765'));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    const h = e => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', h); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  await send('Page.enable'); await send('Runtime.enable');
  await send('Emulation.setDeviceMetricsOverride', { width: 360, height: 640, deviceScaleFactor: 3, mobile: true });
  await send('Emulation.setTouchEmulationEnabled', { enabled: true });
  if (url) { await send('Page.navigate', { url }); await new Promise(r => setTimeout(r, Number(waitMs || 5000))); }
  if (evalExpr) {
    try {
      const r = await send('Runtime.evaluate', { expression: evalExpr, awaitPromise: true, returnByValue: true });
      console.log('eval:', JSON.stringify(r.result && r.result.value).slice(0, 300));
    } catch (e) { console.log('eval fejl', String(e)); }
    await new Promise(r => setTimeout(r, Number(postWait || 2500)));
  }
  const shot = await send('Page.captureScreenshot', { format: 'png', captureBeyondViewport: false });
  fs.writeFileSync(out, Buffer.from(shot.data, 'base64'));
  console.log('gemt', out);
  ws.close();
})();
