const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('tracks/469881');
  // make sure Countries tab active and click Add countries
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Add countries/i.test(b.innerText||'')); if(!b)return 'add ikke fundet'; b.click(); return 'åbnet'; })()`));
  await sleep(3000);
  const info = await s.ev(`(() => {
    const rows=[...document.querySelectorAll('*')].filter(e=>(e.innerText||'').trim()==='Not targeted' && e.children.length<3);
    const r=rows[0]; if(!r)return 'ingen rækker';
    let p=r; let arr=[]; for(let k=0;k<8&&p;k++){arr.push(p.tagName+' cls='+(p.className||'').toString().slice(0,40)+' role='+p.getAttribute('role')); p=p.parentElement;}
    const tr=r.closest('tr,[role=row],console-table-row,.row');
    return JSON.stringify({arr, tr: tr ? tr.outerHTML.replace(/<!---->/g,'').slice(0,1500) : 'ingen tr', n:rows.length});
  })()`);
  console.log(info);
  s.close();
})();
