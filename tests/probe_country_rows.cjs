const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  // open dialog if needed
  const hasDialog = await s.ev(`document.body.innerText.includes('Row targeted')`);
  console.log('dialog?', hasDialog);
  const info = await s.ev(`[...document.querySelectorAll('*')].filter(e=>(e.innerText||'').trim()==='Not targeted' && e.children.length<3).slice(0,4).map(e=>{let p=e, arr=[]; for(let k=0;k<4&&p;k++){arr.push(p.tagName+' cls='+(p.className||'').toString().slice(0,40)); p=p.parentElement;} return arr.join(' < ');})`);
  console.log(JSON.stringify(info, null, 1));
  s.close();
})();
