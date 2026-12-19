const { åbn } = require('./cdp_dump.cjs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
(async () => {
  const p = await åbn('admob.google.com');
  await p.send('Page.bringToFront').catch(()=>{});
  const ev = e => p.evalJs(e);
  for (const t of ['Android', 'Nej']) {
    const r = await ev("(() => { const e=[...document.querySelectorAll('label,div,span,[role=radio]')].find(e=>e.offsetParent && (e.innerText||'').trim()===" + JSON.stringify(t) + "); if(!e)return 'ikke fundet'; const target=e.closest('label,[role=radio]')||e; target.click(); return 'klikket ' + target.tagName + ' ' + (target.getAttribute('aria-checked')||''); })()");
    console.log(t, r);
    await sleep(700);
  }
  console.log(await ev("(() => { const b=[...document.querySelectorAll('button,[role=button],material-button')].find(e=>e.offsetParent && (e.innerText||'').trim()==='Fortsæt'); if(!b)return 'fortsæt ikke fundet'; b.click(); return 'fortsæt klikket'; })()"));
  await sleep(4000);
  console.log(await ev('location.href'));
  console.log((await ev('document.body.innerText')).slice(-1800));
  p.close();
})();
