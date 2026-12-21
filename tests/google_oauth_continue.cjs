const { getList } = require('./cdp_dump.cjs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes('accounts.google.com'));
  if (!t) { console.log('ingen google-konto-side'); return; }
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    const h = e => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', h); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const ev = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;
  try { await send('Page.bringToFront'); } catch (e) {}
  console.log('URL', await ev('location.href.slice(0,140)'));
  console.log('TEXT', (await ev('document.body.innerText')).slice(0, 900));
  const mode = process.argv[2] || 'choose';
  if (mode === 'choose') {
    console.log(await ev(`(() => { const e=[...document.querySelectorAll('[data-identifier]')].find(x=>x.getAttribute('data-identifier')==='allanpersson81@gmail.com'); if(!e)return 'konto ikke fundet'; e.click(); return 'valgt allanpersson81@gmail.com'; })()`));
    await sleep(5000);
  } else if (mode === 'continue') {
    console.log(await ev(`(() => { const b=[...document.querySelectorAll('button')].filter(e=>e.offsetParent).find(e=>/Fortsæt|Continue|Tillad|Allow/i.test((e.innerText||'').trim())); if(!b)return JSON.stringify([...document.querySelectorAll('button')].filter(e=>e.offsetParent).map(e=>e.innerText.trim().slice(0,30))); b.click(); return 'klikket ' + b.innerText.trim(); })()`));
    await sleep(6000);
  }
  console.log('URL2', await ev('location.href.slice(0,140)').catch(() => 'lukket'));
  console.log('TEXT2', (await ev('document.body.innerText').catch(() => '')).slice(0, 700));
  ws.close();
})();
