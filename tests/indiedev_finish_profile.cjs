const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('indiedevtest.com');
  console.log(await s.ev(`(() => {
    const set = (sel, val) => { const e = document.querySelector(sel); if (!e) return 'mangler ' + sel; const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, val); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return e.value; };
    return set('textarea[name=bio]', 'Indie Android developer behind Hygge Games – a free Danish party game with 90+ quiz, word and party games.');
  })()`));
  await sleep(500);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent && /Finish setup/i.test(x.innerText)); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket Finish setup'; })()`));
  await sleep(4500);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 2200));
  s.close();
})();
