const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('indiedevtest.com');
  console.log(await s.ev(`JSON.stringify({
    dialogs:[...document.querySelectorAll('[role=dialog],dialog,.modal')].filter(e=>e.offsetParent).map(e=>(e.innerText||'').slice(0,300)),
    selects:[...document.querySelectorAll('select')].map(sel=>({name:sel.name, opts:[...sel.options].map(o=>[o.value,o.textContent.trim()])})),
    radios:[...document.querySelectorAll('input[type=radio]')].map(r=>({name:r.name,val:r.value,checked:r.checked})),
    checks:[...document.querySelectorAll('input[type=checkbox]')].map(r=>({name:r.name,checked:r.checked})),
    buttons:[...document.querySelectorAll('button')].filter(b=>b.offsetParent).map((b,i)=>i+':'+(b.innerText||'').trim().replace(/\\s+/g,' ').slice(0,40)+'|'+(b.getAttribute('type')||''))
  }, null, 2)`));
  s.close();
})();
