const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('4974273949173264374/publishing');
  console.log('BEFORE:\n' + (await s.ev('document.body.innerText')).slice(350,1300));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Submit \\d+ changes? for review/i.test(b.innerText||'') && !b.disabled); if(!b)return 'ingen submit-knap'; const t=b.innerText.trim(); b.click(); return 'klikket: '+t; })()`));
  await sleep(2500);
  console.log('DIALOG:\n' + (await s.ev('document.body.innerText')).slice(-500));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /^(Send changes for review|Send \\d+ changes for review|Restart review|Send changes)$/i.test((b.innerText||'').trim())); if(!b)return 'ingen bekræftelsesknap: '+JSON.stringify([...document.querySelectorAll('button')].filter(x=>x.offsetParent).map(x=>x.innerText.trim()).slice(-8)); const t=b.innerText.trim(); b.click(); return 'klikket: '+t; })()`));
  await sleep(7000);
  console.log('AFTER URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0,1500));
  s.close();
})();
