const { åbn } = require('./cdp_dump.cjs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const p = await åbn('admob.google.com');
  await p.send('Page.bringToFront').catch(()=>{});
  const ev = e => p.evalJs(e);
  const info = await ev("(() => { const inp=[...document.querySelectorAll('input')].find(e=>e.offsetParent && (e.getAttribute('aria-label')||'').includes('Søg efter appnavn')); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()");
  console.log('input', JSON.stringify(info));
  if (info) {
    const x=Math.round(info.x), y=Math.round(info.y);
    await p.send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await p.send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await p.send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(300);
    await p.send('Input.insertText', { text:'dk.allanpersson.hyggespil' });
    await sleep(1000);
    console.log('val', await ev("JSON.stringify([...document.querySelectorAll('input')].filter(e=>e.offsetParent).map(e=>e.value))"));
  }
  console.log(await ev("(() => { const b=[...document.querySelectorAll('button,[role=button],material-button')].find(e=>e.offsetParent && (e.innerText||'').trim()==='Søg'); if(!b)return 'søg ikke fundet'; b.click(); return 'klikket søg'; })()"));
  await sleep(6000);
  console.log((await ev('document.body.innerText')).slice(-1200));
  p.close();
})();
