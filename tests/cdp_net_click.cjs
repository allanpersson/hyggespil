const { getList } = require('./cdp_dump.cjs');
(async () => {
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes('data-privacy-security'));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => ws.send(JSON.stringify({ id: ++id, method, params }));
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.method === 'Network.responseReceived') console.log('RESP', m.params.response.status, m.params.response.url.slice(0, 180));
    if (m.method === 'Network.loadingFailed') console.log('FAIL', m.params.errorText, m.params.blockedReason || '', m.params.corsErrorStatus ? JSON.stringify(m.params.corsErrorStatus) : '');
  };
  send('Network.enable');
  await new Promise(r => setTimeout(r, 800));
  // Click Show for App info and performance
  const r = await new Promise((res) => {
    const i = ++id;
    const h = e => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', h); res(m); } };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: i, method: 'Runtime.evaluate', params: { expression: `(()=>{const b=[...document.querySelectorAll('button')].find(b=>(b.className||'').includes('mdc-button--text') && /content: App info and performance/.test(b.getAttribute('aria-label')||'')); if(!b)return 'ikke fundet'; b.click(); return b.getAttribute('aria-label');})()`, returnByValue: true } }));
  });
  console.log('klik:', JSON.stringify(r.result));
  await new Promise(r => setTimeout(r, 5000));
  ws.close();
})();
