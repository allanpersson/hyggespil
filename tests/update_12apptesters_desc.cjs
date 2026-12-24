const { side, sleep } = require('./play_lib.cjs');
const desc = "Hygge Games is a cozy party game for family and friends – an international edition with a dedicated Danish section. Interface in English and Danish; the growing English section has 13 games (guessing, true/false, riddles, word hunt, forbidden words, conversation games), and the Danish section adds 90+ games and tens of thousands of questions, tasks and cards. Play at home or on the go, offline, no account. Free; small banner on home screen only. Join the group and keep it 14 days.";
(async () => {
  console.log('desc length', desc.length);
  const s = await side('12apptesters');
  console.log(await s.ev(`(() => {
    const e = document.querySelector('textarea[name="description"]');
    if (!e) return 'textarea mangler';
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype, 'value').set.call(e, ${JSON.stringify(desc)});
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    return 'sat længde ' + e.value.length + ' max=' + e.maxLength;
  })()`));
  await sleep(500);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button,input[type=submit]')].find(e=>e.offsetParent && /Save changes/i.test((e.innerText||e.value||''))); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket Save changes'; })()`));
  await sleep(4000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1200));
  s.close();
})();
