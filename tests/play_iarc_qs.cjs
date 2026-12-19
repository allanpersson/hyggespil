const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input[type=radio]')].map((r,i)=>({i,checked:r.checked,label:(r.closest('label')&&r.closest('label').innerText.trim())||r.parentElement.innerText.trim().slice(0,30)})))"));
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('legend,h1,h2,h3,h4,[role=heading],.question,label')].map(e=>(e.innerText||'').trim()).filter(t=>t.length>20).slice(0,30))"));
  s.close();
})();
