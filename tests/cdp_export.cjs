const fs = require('fs');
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
  const dl = 'C:\\Users\\konta\\AppData\\Local\\Temp\\opencode\\dlexport';
  fs.rmSync(dl, { recursive: true, force: true }); fs.mkdirSync(dl, { recursive: true });
  await send('Page.setDownloadBehavior', { behavior: 'allow', downloadPath: dl });
  const r = await send('Runtime.evaluate', { expression: `(()=>{const b=[...document.querySelectorAll('button')].find(e=>/Export to CSV/i.test(e.innerText||'')); if(!b)return 'ikke fundet'; b.click(); return 'klikket';})()`, returnByValue: true });
  console.log(r.result.value);
  await new Promise(r => setTimeout(r, 5000));
  console.log(fs.readdirSync(dl));
  for (const f of fs.readdirSync(dl)) {
    const txt = fs.readFileSync(dl + '\\' + f, 'utf8');
    console.log(txt.split('\n').filter(l => l.includes(',true,') || l.includes(',false,') || l.includes('PSL_DATA_COLLECTION') || l.includes('PSL_DATA_TYPES')).slice(0, 40).join('\n'));
  }
  ws.close();
})();
