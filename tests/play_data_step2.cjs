const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.clickText('Ja', 'label'));
  await sleep(2000);
  console.log(await s.ev("JSON.stringify({radios:[...document.querySelectorAll('input[type=radio]')].map(r=>({c:r.checked,id:r.id,lab:(r.closest('label,div')||r.parentElement).innerText.trim().slice(0,90)})),texts:[...document.querySelectorAll('input[type=text]')].map(t=>({aria:t.getAttribute('aria-label'),ph:t.placeholder,val:t.value}))})"));
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Trin 2'), t.indexOf('Produktopdateringer')));
  s.close();
})();
