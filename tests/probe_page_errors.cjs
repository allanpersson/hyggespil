const { getList } = require('./cdp_dump.cjs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const urlDel = process.argv[2] || 'twelvetesters.com/dashboard/apps/cmxxk51xy10bqn12sfv5xkc29/sdk';
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes(urlDel));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const waiters = new Map();
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; waiters.set(i, m => m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.id && waiters.has(m.id)) { waiters.get(m.id)(m); waiters.delete(m.id); return; }
    if (m.method === 'Runtime.exceptionThrown') console.log('EXC', JSON.stringify(m.params.exceptionDetails).slice(0, 700));
    if (m.method === 'Runtime.consoleAPICalled') console.log('CONSOLE', m.params.type, m.params.args.map(a => a.value || a.description || '').join(' ').slice(0, 500));
    if (m.method === 'Network.loadingFailed') console.log('FAIL', m.params.errorText, m.params.blockedReason || '', m.params.type || '');
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) console.log('RESP', m.params.response.status, m.params.response.url.slice(0, 180));
  };
  await send('Runtime.enable'); await send('Network.enable'); await send('Page.enable');
  await send('Page.reload', { ignoreCache: true });
  for (let i = 0; i < 10; i++) {
    await sleep(1500);
    const r = await send('Runtime.evaluate', { expression: 'document.body.innerText.slice(0,160)', returnByValue: true });
    console.log(i, JSON.stringify(r.result.value));
  }
  ws.close();
})();
