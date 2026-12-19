const fs = require('fs');
const http = require('http');
const { getList } = require('./cdp_dump.cjs');
(async () => {
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes('data-privacy-security'));
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    const h = e => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', h); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const dl = 'C:\\Users\\konta\\AppData\\Local\\Temp\\opencode\\dlsample';
  fs.rmSync(dl, { recursive: true, force: true }); fs.mkdirSync(dl, { recursive: true });
  await send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dl });
  await send('Runtime.evaluate', { expression: `(()=>{const a=[...document.querySelectorAll('a,button')].find(e=>/Download sample CSV/i.test(e.innerText||'')); if(!a)return 'ikke fundet'; a.click(); return 'klikket';})()` });
  await new Promise(r => setTimeout(r, 4000));
  console.log(fs.readdirSync(dl));
  for (const f of fs.readdirSync(dl)) console.log(fs.readFileSync(dl + '\\' + f, 'utf8').slice(0, 4000));
  ws.close();
})();
