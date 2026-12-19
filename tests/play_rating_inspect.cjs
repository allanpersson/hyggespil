const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].map((e,i)=>({i,tag:e.tagName,type:e.type,aria:e.getAttribute('aria-label'),ph:e.placeholder,id:e.id,value:e.value})))"));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('label,[role=radio],[role=checkbox],button')].filter(e=>/Spil|Socialt|andre apptyper|Næste/i.test((e.innerText||'').trim())).map((e,i)=>({tag:e.tagName,t:(e.innerText||'').replace(/\\s+/g,' ').trim().slice(0,50),aria:e.getAttribute('aria-label'),role:e.getAttribute('role'),for:e.getAttribute('for')})))"));
  s.close();
})();
