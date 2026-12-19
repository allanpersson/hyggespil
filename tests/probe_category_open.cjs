const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('[role=button]')].find(b=>b.offsetParent && b.innerText.trim().startsWith('Not selected')); if(!b)return 'knap ikke fundet'; b.click(); return 'åbnet'; })()`));
  await sleep(2000);
  const info = await s.ev(`[...document.querySelectorAll('*')].filter(e=>(e.textContent||'').trim()==='Trivia' && e.children.length===0).map(e=>({tag:e.tagName,cls:(e.className||'').toString().slice(0,40),vis:getComputedStyle(e).visibility,disp:getComputedStyle(e).display,rect:(()=>{const r=e.getBoundingClientRect();return [Math.round(r.x),Math.round(r.y),Math.round(r.width),Math.round(r.height)]})()}))`);
  console.log(JSON.stringify(info));
  console.log((await s.ev('document.body.innerText')).slice(-500));
  s.close();
})();
