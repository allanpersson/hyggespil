const https = require('http');
const getList = () => fetch('http://127.0.0.1:9222/json/list').then(r => r.json());

async function åbn(urlDel) {
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes(urlDel));
  if (!t) throw new Error('ingen side med ' + urlDel + ' i ' + list.map(x => x.url).join(' | '));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0; const vent = new Map();
  ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && vent.has(m.id)) { vent.get(m.id)(m); vent.delete(m.id); } };
  const send = (method, params = {}) => new Promise((res, rej) => { const i = ++id; vent.set(i, m => m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result)); ws.send(JSON.stringify({ id: i, method, params })); });
  const evalJs = async expr => { const r = await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(JSON.stringify(r.exceptionDetails)); return r.result.value; };
  const navigate = async url => { await send('Page.enable'); await send('Page.navigate', { url }); for (let i = 0; i < 40; i++) { await new Promise(r => setTimeout(r, 500)); try { const st = await evalJs('document.readyState'); if (st === 'complete' || st === 'interactive') { await new Promise(r => setTimeout(r, 3000)); return; } } catch (e) {} } };
  return { send, evalJs, navigate, close: () => ws.close(), t };
}
module.exports = { åbn, getList };
if (require.main === module) (async () => {
  const p = await åbn(process.argv[2] || 'app-dashboard');
  console.log('URL:', await p.evalJs('location.href'));
  console.log('TITLE:', await p.evalJs('document.title'));
  console.log((await p.evalJs('document.body.innerText')).slice(0, 3000));
  p.close();
})();
