const { side, sleep } = require('./play_lib.cjs');
const desc = "Hygge Games is a cozy party game for family and friends – an international edition with a dedicated Danish section. The interface is in English and Danish: the growing English section has 13 games ready in English (guessing games, true/false, riddles, word hunt, forbidden words, would you rather, most likely to, never have I ever and deep conversations), and the Danish section adds 90+ games and tens of thousands of questions, tasks and cards, including music and film quizzes, children's games and party challenges. Play on one phone, tablet or TV at home or on the go; works offline, no account, and a small banner on the home screen only – never during a game. I am looking for testers for the closed test: please install the app, keep it installed and opted in, and try a few games over the test period.";
const doNotes = "Join the Google Group and closed test with the same Google account, install Hygge Games, and keep it installed for 15 days. Open the app on several days, enter the SDK code shown in the app on Twelve Testers for automatic check-ins, and try a few games (quiz, word game, party challenge). Use the feedback button in the app or GitHub Issues.";
const tellNotes = "Bugs, crashes, confusing screens or text that does not fit the screen. Mention your phone model and Android version if possible. Comments on the games and the English/Danish sections are welcome too.";
const known = "None known. The interface is in English and Danish, with a growing English section of 13 games and a dedicated Danish section with 90+ games. The app is free and shows a small banner on the home screen only, never during a game.";
(async () => {
  const s = await side('twelvetesters.com/dashboard');
  console.log(await s.ev(`(() => {
    const set = (e, v) => { const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    const tas = [...document.querySelectorAll('textarea')].filter(e => e.offsetParent);
    const vals = [${JSON.stringify(desc)}, ${JSON.stringify(doNotes)}, ${JSON.stringify(tellNotes)}, ${JSON.stringify(known)}];
    if (tas.length < 4) return 'for få textareas: ' + tas.length;
    vals.forEach((v, i) => set(tas[i], v));
    return JSON.stringify(tas.map(t => [t.maxLength, t.value.length]));
  })()`));
  await sleep(600);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(e=>e.offsetParent && /Save changes/i.test(e.innerText||'')); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket Save changes'; })()`));
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1700));
  s.close();
})();
