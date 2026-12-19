const fs = require('fs');
const path = require('path');
const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const [keyword, ...files] = process.argv.slice(2);
  const s = await side('store-listings');
  const payload = files.map(f => ({ name: path.basename(f), mime: f.toLowerCase().endsWith('.png') ? 'image/png' : 'image/jpeg', b64: fs.readFileSync(f).toString('base64') }));
  const expr = `(() => {
    const zones = [...document.querySelectorAll('.container-v2.pc-card-lowest.pc-full-width')].filter(e => e.offsetParent !== null && (e.innerText || '').includes('Add assets from asset library'));
    let el = null;
    for (const z of zones) {
      let p = z;
      for (let k = 0; k < 8 && p; k++) {
        p = p.parentElement;
        if (p && (p.innerText || '').includes(${JSON.stringify(keyword)}) && (p.innerText || '').length < 2500) { el = z; break; }
      }
      if (el) break;
    }
    if (!el) return 'dropzone ikke fundet for ' + ${JSON.stringify(keyword)};
    el.scrollIntoView({ block: 'center' });
    const dt = new DataTransfer();
    const arr = ${JSON.stringify(payload)};
    for (const f of arr) {
      const bin = atob(f.b64); const u8 = new Uint8Array(bin.length);
      for (let i = 0; i < bin.length; i++) u8[i] = bin.charCodeAt(i);
      dt.items.add(new File([u8], f.name, { type: f.mime }));
    }
    for (const type of ['dragenter', 'dragover', 'drop']) {
      el.dispatchEvent(new DragEvent(type, { bubbles: true, cancelable: true, dataTransfer: dt }));
    }
    return 'droppet ' + arr.map(f => f.name).join(', ');
  })()`;
  console.log(await s.ev(expr));
  await sleep(6000);
  console.log((await s.ev('document.body.innerText')).slice(0, 400));
  s.close();
})();
