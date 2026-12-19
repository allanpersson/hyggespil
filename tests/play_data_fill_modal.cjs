const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('data-privacy-security');
  const clickAll = async (tag, match) => {
    const expr = `(() => {
      const ms = [...document.querySelectorAll('${tag}')].filter(x => x.offsetParent && x.innerText.trim().split('\\n')[0].startsWith(${JSON.stringify(match)}));
      const out = [];
      for (const m of ms) { const i = m.querySelector('input'); if (!i.checked) i.click(); out.push(i.checked); }
      return ${JSON.stringify(match)} + ': ' + out.length + ' (' + out.join(',') + ')';
    })()`;
    console.log(await s.ev(expr));
    await sleep(400);
  };
  for (const t of ['Collected', 'Shared']) await clickAll('material-checkbox', t);
  await sleep(1800);
  for (const t of ['No, this collected data is not processed ephemerally', 'Data collection is required']) await clickAll('material-radio', t);
  await sleep(1000);
  for (const t of ['Analytics', 'Advertising or marketing', 'Fraud prevention, security, and compliance']) await clickAll('material-checkbox', t);
  await sleep(1500);
  const btns = await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b => b.offsetParent && /^(Save|Discard changes)$/.test(b.innerText.trim())).map(b => ({ t: b.innerText.trim(), d: b.disabled })))`);
  console.log(btns);
  console.log(await s.clickButton('Save'));
  await sleep(4000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('Data usage and handling'), t.indexOf('Product updates')));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b => /^(Next|Back|Save draft|Discard changes)$/.test((b.innerText || '').trim()) && b.offsetParent).map(b => ({ t: b.innerText.trim(), d: b.disabled })))`));
  s.close();
})();
