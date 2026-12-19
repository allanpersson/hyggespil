const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const rows = await s.ev(`[...document.querySelectorAll('input[type=checkbox]')].filter(c=>c.offsetParent!==null).map((c,i)=>{
    let p=c, cat='?';
    for(let k=0;k<12&&p;k++){
      p=p.parentElement;
      if(!p) break;
      const b=p.querySelector('button[aria-label*=" content: "]');
      if(b && p.querySelectorAll('input[type=checkbox]').length <= 10){ cat=b.getAttribute('aria-label'); break; }
    }
    return {i, c:c.checked, cat};
  })`);
  console.log(JSON.stringify(rows));
  s.close();
})();
