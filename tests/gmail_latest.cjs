const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('mail.google.com');
  await s.goto('https://mail.google.com/mail/u/0/#inbox', 4000);
  await sleep(2000);
  const rows = await s.ev(`JSON.stringify([...document.querySelectorAll('tr.zA')].slice(0, 6).map(tr => tr.innerText.replace(/\\s+/g, ' ').slice(0, 220)))`);
  console.log(rows);
  s.close();
})();
