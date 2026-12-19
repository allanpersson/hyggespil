const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  console.log(await s.ev(`(() => {
    const inp=[...document.querySelectorAll('input[type=text]')].filter(e=>{const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200;})[0];
    if(!inp) return 'email felt ikke fundet';
    const d=Object.getOwnPropertyDescriptor(HTMLInputElement.prototype,'value'); d.set.call(inp,'allanpersson81@gmail.com');
    inp.dispatchEvent(new Event('input',{bubbles:true})); inp.dispatchEvent(new Event('change',{bubbles:true})); inp.dispatchEvent(new Event('blur',{bubbles:true}));
    return 'sat ' + inp.value;
  })()`));
  await sleep(2000);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Save|Discard)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  console.log(await s.clickButton('Save'));
  await sleep(4000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(-800));
  s.close();
})();
