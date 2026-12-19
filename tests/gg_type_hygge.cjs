const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  const send = s.p.send;
  async function focusInput(aria) {
    const info = await s.ev(`(() => { const inp=[...document.querySelectorAll('input,textarea')].find(e=>e.offsetParent && e.getAttribute('aria-label')===${JSON.stringify(aria)}); if(!inp)return null; inp.scrollIntoView({block:'center'}); const r=inp.getBoundingClientRect(); return {x:r.x+r.width/2,y:r.y+r.height/2}; })()`);
    if (!info) return false;
    const x=Math.round(info.x), y=Math.round(info.y);
    await send('Input.dispatchMouseEvent', { type:'mouseMoved', x, y });
    await send('Input.dispatchMouseEvent', { type:'mousePressed', x, y, button:'left', clickCount:1 });
    await send('Input.dispatchMouseEvent', { type:'mouseReleased', x, y, button:'left', clickCount:1 });
    await sleep(200);
    return true;
  }
  async function typeText(text) {
    for (const ch of text) {
      await send('Input.dispatchKeyEvent', { type:'char', text: ch });
      await sleep(8);
    }
  }
  if (!(await focusInput('Gruppens navn'))) { console.log('navn felt mangler'); s.close(); return; }
  await typeText('Hygge Games testere');
  await sleep(500);
  console.log('efter navn', await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent && /Gruppens navn|Mailpræfiks|Gruppebeskrivelse/.test(e.getAttribute('aria-label')||'')).map(e=>e.value))"));
  await focusInput('Gruppebeskrivelse');
  await typeText('Official tester group for Hygge Games (Android). Join to help test the closed release for 14 days. Free party game with quiz, riddles and word games.');
  await sleep(500);
  console.log('efter beskrivelse', await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent && /Gruppens navn|Mailpræfiks|Gruppebeskrivelse/.test(e.getAttribute('aria-label')||'')).map(e=>e.value))"));
  console.log(await s.ev(`(() => { const sp=[...document.querySelectorAll('span')].filter(e=>e.offsetParent && (e.innerText||'').trim()==='Næste').pop(); if(!sp)return 'næste ikke fundet'; (sp.closest('[role=button],button')||sp).click(); return 'klikket næste'; })()`));
  await sleep(3000);
  console.log('efter næste:\n' + (await s.ev('document.body.innerText')).slice(-800));
  s.close();
})();
