const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('groups.google.com');
  await s.goto('https://groups.google.com/u/0/', 4000);
  console.log(await s.ev(`(() => { const bs=[...document.querySelectorAll('button,[role=button]')].filter(e=>e.offsetParent && /Opret gruppe/i.test((e.innerText||'').trim())); if(!bs.length)return 'ingen knap'; bs[0].click(); return 'klikket ' + bs.length; })()`));
  await sleep(2500);
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].filter(e=>e.offsetParent && /Gruppens navn|Mailpræfiks|Gruppebeskrivelse/.test(e.getAttribute('aria-label')||'')).map(e=>({aria:e.getAttribute('aria-label'),val:e.value})))"));
  console.log((await s.ev('document.body.innerText')).slice(-700));
  s.close();
})();
