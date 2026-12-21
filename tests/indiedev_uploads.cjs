const { getList } = require('./cdp_dump.cjs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const urlDel = process.argv[2] || 'indiedevtest.com';
  const files = process.argv.slice(3);
  const list = await getList();
  const t = list.find(x => x.type === 'page' && x.url.includes(urlDel));
  if (!t) throw new Error('side ikke fundet');
  const ws = new WebSocket(t.webSocketDebuggerUrl);
  await new Promise((res, rej) => { ws.onopen = res; ws.onerror = rej; });
  let id = 0;
  const send = (method, params = {}) => new Promise((res, rej) => {
    const i = ++id;
    const h = e => { const m = JSON.parse(e.data); if (m.id === i) { ws.removeEventListener('message', h); m.error ? rej(new Error(JSON.stringify(m.error))) : res(m.result); } };
    ws.addEventListener('message', h);
    ws.send(JSON.stringify({ id: i, method, params }));
  });
  const evalJs = async expr => (await send('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true })).result.value;
  const doc = await send('DOM.getDocument', { depth: -1, pierce: true });
  const all = await send('DOM.querySelectorAll', { nodeId: doc.root.nodeId, selector: 'input[type=file]' });
  console.log('file inputs', all.nodeIds.length);
  // Logo er første input (multiple=false), screenshots er andet (multiple=true)
  const logoIdx = 0;
  const shotIdx = 1;
  const logo = files[0];
  const shots = files.slice(1);
  console.log(await evalJs(`document.querySelectorAll('input[type=file]')[0].multiple`));
  await send('DOM.setFileInputFiles', { nodeId: all.nodeIds[logoIdx], files: [logo] });
  await sleep(2500);
  console.log('efter logo:', (await evalJs('document.body.innerText')).slice(0, 500));
  if (shots.length) {
    await send('DOM.setFileInputFiles', { nodeId: all.nodeIds[shotIdx], files: shots });
    await sleep(3500);
  }
  console.log('URL', await evalJs('location.href'));
  console.log((await evalJs('document.body.innerText')).slice(0, 1300));
  console.log(JSON.stringify(await evalJs(`[...document.querySelectorAll('img')].map(i=>[i.alt,i.src.slice(0,90),i.naturalWidth])`)));
  ws.close();
})();
