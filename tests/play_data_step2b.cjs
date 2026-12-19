const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  console.log(await s.ev(`(() => {
    const lab = [...document.querySelectorAll('label')].find(l => l.innerText.trim() === 'Ja' && l.getAttribute('for') !== 'aE2E74033-ACB9-4ECF-986D-3AF6DF800FF7--31' && l.offsetParent);
    if (!lab) return 'encryption Ja ikke fundet';
    lab.click(); return 'klikket encryption Ja for=' + lab.getAttribute('for');
  })()`));
  await sleep(800);
  console.log(await s.clickText('Brugerne har ikke mulighed for at oprette en konti i min app', 'label'));
  await sleep(1500);
  console.log(JSON.stringify(await s.ev(`[...document.querySelectorAll('label')].filter(l=>l.offsetParent && /^(Ja|Nej|Brugerne har)/.test(l.innerText.trim())).map(l=>({t:l.innerText.trim().slice(0,50),for:l.getAttribute('for'),checked:(document.getElementById(l.getAttribute('for'))||{}).checked}))`)));
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Indsamler'), t.indexOf('Du er muligvis')));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>/Næste|Tilbage|Gem/i.test(b.innerText||'')).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  s.close();
})();
