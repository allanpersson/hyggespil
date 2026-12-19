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
    if (m.method === 'Network.requestWillBeSent' && /console|googleapis|play\.google/i.test(m.params.request.url)) console.log('REQ', m.params.request.method, m.params.request.url.slice(0, 200));
    if (m.method === 'Network.responseReceived' && /console|googleapis|play\.google/i.test(m.params.response.url)) console.log('RESP', m.params.response.status, m.params.response.url.slice(0, 200));
    if (m.method === 'Network.loadingFailed') console.log('FAIL', m.params.errorText, m.params.blockedReason || '');
    if (m.method === 'Runtime.exceptionThrown') console.log('EXC', JSON.stringify(m.params.exceptionDetails).slice(0, 500));
    if (m.method === 'Runtime.consoleAPICalled' && ['error','warning'].includes(m.params.type)) console.log('CONSOLE', m.params.type, m.params.args.map(a=>a.value||a.description||'').join(' ').slice(0, 400));
  };
  send('Network.enable'); send('Runtime.enable');
  await new Promise(r => setTimeout(r, 800));
  send('Runtime.evaluate', { expression: `(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Import'); if(!b)return 'ikke fundet'; b.click(); return 'klikket'; })()`, returnByValue: true });
  await new Promise(r => setTimeout(r, 12000));
  ws.close();
})();
