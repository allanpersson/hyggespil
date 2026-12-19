const { side } = require('./play_lib.cjs');
(async () => {
  const s = await side('content-rating-iarc');
  console.log(await s.ev("JSON.stringify([...[...document.querySelectorAll('question')][3].querySelectorAll('label')].map(l=>({t:l.innerText.trim(),for:l.getAttribute('for'),inp:(l.querySelector('input')||{}).type})))"));
  s.close();
})();
