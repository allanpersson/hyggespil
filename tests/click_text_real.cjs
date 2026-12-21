const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const [urlDel, ...texts] = process.argv.slice(2);
  const s = await side(urlDel);
  for (const text of texts) {
    const info = await s.ev(`(() => {
      const sel=${JSON.stringify(text)};
      const els=[...document.querySelectorAll('*')].filter(e=>{const r=e.getBoundingClientRect();return r.width>0&&r.height>0&&e.children.length===0&&(e.innerText||'').trim()===sel;});
      if(!els.length)return null;
      const e=els[0]; const t=e.closest('button,a,[role=button]')||e; t.scrollIntoView({block:'center'}); const r=t.getBoundingClientRect();
      return {x:r.x+r.width/2,y:r.y+r.height/2,w:r.width,h:r.height,tag:t.tagName};
    })()`);
    console.log('target', text, JSON.stringify(info));
    if (!info) continue;
    const x=Math.round(info.x), y=Math.round(info.y);
    await s.p.send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await s.p.send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await s.p.send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(2500);
  }
  console.log((await s.ev('document.body.innerText')).slice(0,1200));
  s.close();
})();
