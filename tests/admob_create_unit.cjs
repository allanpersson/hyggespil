const { åbn } = require('./cdp_dump.cjs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const p = await åbn('admob.google.com');
  await p.send('Page.bringToFront').catch(()=>{});
  const ev = e => p.evalJs(e);
  const info = await ev("(() => { const inp=[...document.querySelectorAll('input[type=text],textarea')].find(e=>e.offsetParent); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()");
  console.log('input', JSON.stringify(info));
  if (info) {
    const x = Math.round(info.x), y = Math.round(info.y);
    await p.send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await p.send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await p.send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(300);
    await p.send('Input.insertText', { text:'Hygge Games banner - hjem' });
    await sleep(1500);
    console.log(await ev("JSON.stringify([...document.querySelectorAll('input[type=text]')].filter(e=>e.offsetParent).map(e=>e.value))"));
  }
  console.log(await ev("(() => { const b=[...document.querySelectorAll('button,[role=button],material-button')].find(e=>e.offsetParent && (e.innerText||'').trim()==='Opret annonceenhed' && !e.disabled); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket opret'; })()"));
  await sleep(5000);
  console.log(await ev('location.href'));
  console.log((await ev('document.body.innerText')).slice(-1800));
  p.close();
})();
