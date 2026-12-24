const { side, sleep } = require('./play_lib.cjs');
const desc = "Hygge Games is a cozy party game for family and friends – an international edition with a dedicated Danish section. The interface is in English and Danish. The growing English section has 13 games ready in English: guessing games, true/false, riddles, word hunt, forbidden words, would you rather, most likely to, never have I ever and deep conversations. The dedicated Danish section adds 90+ games and tens of thousands of questions, tasks and cards, including music and film quizzes, children's games, party challenges and holiday quizzes. Play on one phone, tablet or TV at home or on the go; works offline, no account, and a small banner on the home screen only – never during a game. Please install the app, keep it installed and opted in for the test period, and try a few games.";
const instr = "Join the Google Group and closed test with the same Google account, install Hygge Games, and keep it installed for 15 days. On each testing day, open the app for at least 15 seconds and enter the one-time SDK code shown in the app on Twelve Testers for automatic check-ins. Try a quiz, a word game and a party challenge, and send feedback via the app or GitHub Issues.";
(async () => {
  const s = await side('indiedevtest.com');
  console.log(await s.ev(`(() => {
    const set = (name, val) => { const e = document.querySelector('textarea[name="' + name + '"]'); if (!e) return 'mangler ' + name; const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, val); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); return e.value.length; };
    return JSON.stringify({desc: set('description', ${JSON.stringify(desc)}), instr: set('testerInstructions', ${JSON.stringify(instr)})});
  })()`));
  await sleep(700);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(e=>e.offsetParent && /Save changes/i.test(e.innerText||'')); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket Save changes'; })()`));
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1400));
  s.close();
})();
