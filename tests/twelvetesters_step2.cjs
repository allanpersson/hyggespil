const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('twelvetesters.com');
  console.log(await s.ev(`(() => {
    const c=[...document.querySelectorAll('input[type=checkbox]')].filter(e=>e.offsetParent).find(e=>/joined the group/i.test(e.closest('label')?.innerText||e.parentElement.innerText||''));
    if(!c)return 'checkbox mangler';
    if(!c.checked)c.click();
    return 'checkbox checked=' + c.checked;
  })()`));
  await sleep(400);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Next' && !b.disabled); if(!b)return 'Next ikke mulig'; b.click(); return 'klikket Next'; })()`));
  await sleep(2000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 2400));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('input,textarea,select,button')].filter(e=>e.offsetParent).map((e,i)=>({i,tag:e.tagName,type:e.type||'',t:(e.innerText||'').trim().replace(/\\s+/g,' ').slice(0,40),ph:e.placeholder||'',val:(e.value||'').slice(0,40)})).slice(0,35))`));
  s.close();
})();
