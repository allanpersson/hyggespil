const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('androidtesters.today');
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('input,button')].filter(e=>e.offsetParent).map((e,i)=>({i,tag:e.tagName,type:e.type||'',t:(e.innerText||'').trim().slice(0,40),ph:e.placeholder||'',val:(e.value||'').slice(0,60)})))`));
  console.log(await s.ev(`(() => {
    const inp=[...document.querySelectorAll('input')].filter(e=>e.offsetParent).find(e=>/groups\\.google\\.com|group/i.test((e.placeholder||'')+' '+(e.getAttribute('aria-label')||'')+' '+(e.name||''))) || [...document.querySelectorAll('input')].filter(e=>e.offsetParent && (e.type==='url'||e.type==='text'))[0];
    if(!inp)return 'input ikke fundet';
    const proto = inp.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto,'value').set.call(inp,'https://groups.google.com/g/hygge-games-testere');
    inp.dispatchEvent(new Event('input',{bubbles:true})); inp.dispatchEvent(new Event('change',{bubbles:true}));
    return 'fyldt: '+inp.value;
  })()`));
  await sleep(500);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(e=>e.offsetParent && /^Verify$/i.test(e.innerText.trim())); if(!b)return 'verify ikke fundet'; b.click(); return 'klikket verify'; })()`));
  await sleep(6000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 2200));
  s.close();
})();
