const { getList } = require('./cdp_dump.cjs');
(async () => {
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes(process.argv[2] || 'data-privacy-security'));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => ws.send(JSON.stringify({ id: ++id, method, params }));
  ws.onmessage = e => {
    const m = JSON.parse(e.data);
    if (m.method === 'Runtime.exceptionThrown') console.log('EXCEPTION:', JSON.stringify(m.params.exceptionDetails).slice(0, 800));
    if (m.method === 'Runtime.consoleAPICalled' && ['error','warning'].includes(m.params.type)) console.log('CONSOLE', m.params.type, m.params.args.map(a=>a.value||a.description||'').join(' ').slice(0, 500));
    if (m.method === 'Log.entryAdded' && ['error','warning'].includes(m.params.entry.level)) console.log('LOG', m.params.entry.level, (m.params.entry.text||'').slice(0, 500), (m.params.entry.url||'').slice(0,120));
    if (m.method === 'Network.responseReceived' && m.params.response.status >= 400) console.log('HTTP', m.params.response.status, m.params.response.url.slice(0, 180));
  };
  send('Runtime.enable'); send('Log.enable'); send('Network.enable'); send('Page.enable');
  setTimeout(() => send('Page.reload', { ignoreCache: false }), 500);
  await new Promise(r => setTimeout(r, 12000));
  ws.close();
})();
