const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  const r = await s.ev(`(() => {
    window.__links = [];
    try { navigator.clipboard.writeText = (t) => { window.__links.push(t); return Promise.resolve(); }; } catch(e) {}
    const bs = [...document.querySelectorAll('button')].filter(b => b.offsetParent && /Copy link/i.test(b.innerText||''));
    bs.forEach(b => b.click());
    return JSON.stringify({ n: bs.length, links: window.__links });
  })()`);
  console.log(r);
  s.close();
})();
