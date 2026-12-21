const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('twelvetesters.com');
  const code = process.argv[2];
  console.log(await s.ev(`(() => {
    const inp=document.querySelector('input[type=text],input[inputmode=numeric],input[name=code]');
    if(!inp)return 'input mangler: ' + JSON.stringify([...document.querySelectorAll('input')].map(e=>e.outerHTML.slice(0,120)));
    const proto = inp.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto,'value').set.call(inp, ${JSON.stringify(code)});
    inp.dispatchEvent(new Event('input',{bubbles:true})); inp.dispatchEvent(new Event('change',{bubbles:true}));
    return 'kode sat længde ' + inp.value.length;
  })()`));
  await sleep(400);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Verify and continue/i.test(b.innerText||'')); if(!b)return 'knap mangler'; b.click(); return 'klikket verify'; })()`));
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1900));
  s.close();
})();
