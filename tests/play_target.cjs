const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('target-audience');
  console.log('URL:', await s.ev('location.href'));
  for (const t of ['13-15', '16-17', '18 år og derover']) {
    console.log(await s.clickText(t, 'label'));
  }
  console.log(await s.ev("JSON.stringify([...document.querySelectorAll('input[type=checkbox]')].map(c=>({c:c.checked,lab:(c.closest('label')&&c.closest('label').innerText.trim())||''})))"));
  console.log(await s.clickButton('Næste'));
  await sleep(3000);
  console.log('URL:', await s.ev('location.href'));
  console.log(await s.body(4500));
  s.close();
})();
