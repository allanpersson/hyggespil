const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  const send = s.p.send;
  async function fill(aria, text) {
    const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input,textarea')].find(e=>e.offsetParent && e.getAttribute('aria-label')===${JSON.stringify(aria)}); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
    if (!info) { console.log('felt ikke fundet', aria); return; }
    const x=Math.round(info.x), y=Math.round(info.y);
    await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(200);
    await send('Input.insertText', { text });
    await sleep(500);
  }
  await fill('Gruppens navn', 'Hygge Games testere');
  await fill('Mailpræfiks for gruppe', 'hygge-games-testere');
  await fill('Gruppebeskrivelse', 'Official tester group for Hygge Games (Android). Join to help test the closed release for 14 days. Free party game with quiz, riddles and word games.');
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent && /Gruppens navn|Mailpræfiks|Gruppebeskrivelse/.test(e.getAttribute('aria-label')||'')).map(e=>e.value))"));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Næste'); if(!b)return 'næste ikke fundet'; b.click(); return 'klikket næste'; })()`));
  await sleep(4000);
  console.log((await s.ev('document.body.innerText')).slice(0,1600));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,select,button,textarea')].filter(e=>e.offsetParent).map((e,i)=>({i,tag:e.tagName,type:e.type||'',val:(e.value||'').slice(0,40),t:(e.innerText||'').trim().slice(0,40),aria:e.getAttribute('aria-label')})).slice(0,30))"));
  s.close();
})();
