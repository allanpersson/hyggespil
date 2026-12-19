const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating');
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('button,a')].map(e=>(e.innerText||'').trim()).filter(Boolean).slice(-20))"));
  console.log(await s.clickButton('Start spørgeskema'));
  await sleep(5000);
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.body(5000));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,button,select,[role=radio],[role=button]')].slice(0,30).map(e=>({tag:e.tagName,type:e.type,t:(e.innerText||'').trim().slice(0,40),aria:e.getAttribute('aria-label'),role:e.getAttribute('role')})))"));
  s.close();
})();
