const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-listings');
  // ensure Don't label assets selected
  const r = await s.ev(`(() => {
    const lab=[...document.querySelectorAll('label')].find(l=>l.innerText.trim()==="Don't label assets");
    if(!lab) return 'ingen ai-label';
    const id=lab.getAttribute('for'); const inp=id?document.getElementById(id):null;
    if(inp && inp.checked) return 'allerede valgt';
    lab.click(); return 'valgt';
  })()`);
  console.log('AI:', r);
  await sleep(800);
  console.log(await s.clickButton('Save'));
  await sleep(5000);
  console.log(await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 400));
  s.close();
})();
