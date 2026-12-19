const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  const tekst = await s.ev('document.body.innerText');
  const start = tekst.indexOf('Spørgeskema');
  const slut = tekst.indexOf('Produktopdateringer');
  console.log(tekst.slice(Math.max(0, start), slut > 0 ? slut : undefined).slice(-2500));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input,textarea')].map((e,i)=>({i,type:e.type,id:e.id,checked:e.checked,value:e.value,aria:e.getAttribute('aria-label')})))"));
  s.close();
})();
