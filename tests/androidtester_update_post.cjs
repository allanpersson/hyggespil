const { side, sleep } = require('./play_lib.cjs');
const title = 'Hygge Games – cozy party game with English and Danish sections (needs 12 testers)';
const desc = `**Hygge Games** is a cozy party game for family and friends – an international edition with a dedicated Danish section.

**Hygge** is the Danish art of cozy togetherness: slowing down, gathering around the table, sharing a laugh and enjoying each other's company. In Hygge Games, winning is optional – being together is the point. Play at home with the family or bring the game on the go.

The interface is in English and Danish. The growing English section has 13 games ready in English (guessing games, true/false, riddles, word hunt, forbidden words, would you rather, most likely to, never have I ever and deep conversations). The dedicated Danish section adds 90+ games and tens of thousands of questions, tasks and cards, including music and film quizzes, children's games, party challenges and holiday quizzes. Play on one phone, tablet or TV, or from separate phones with a shared room; works offline, no account, and there is only a small banner ad on the home screen – never during a game.

**How to join**
1. Join the Google Group: https://groups.google.com/g/hygge-games-testere
2. Opt in on Google Play: https://play.google.com/apps/testing/dk.allanpersson.hyggespil
3. Install from Google Play and open the app.
4. Link the app with the SDK code shown in the app for automatic daily check-ins (no screenshots needed), or upload a screenshot check-in if you prefer.
5. Keep the app installed and stay opted in for 14 days.

**What to test**
- Start a quiz and answer a few questions.
- Try a word game or a party challenge.
- Check that scores and player names are saved when you reopen the app.

**Feedback**
Use the feedback button in the app or open an issue at https://github.com/allanpersson/hyggespil/issues. No store rating needed. Thank you!`;
(async () => {
  const s = await side('hygge-games-free-danish-party-game-quiz-riddles-word-games-needs-p668');
  console.log(await s.ev(`(() => {
    const set = (e, v) => { const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    const ins = [...document.querySelectorAll('input')].filter(e => e.value.includes('Hygge Games'));
    const tas = [...document.querySelectorAll('textarea')].filter(e => e.value.includes('Hygge Games'));
    if (!ins.length || !tas.length) return 'felter mangler ' + ins.length + ' ' + tas.length;
    set(ins[0], ${JSON.stringify(title)});
    set(tas[0], ${JSON.stringify(desc)});
    return JSON.stringify({title: ins[0].value.length, desc: tas[0].value.length});
  })()`));
  await sleep(500);
  console.log(await s.ev(`(() => { const bs=[...document.querySelectorAll('button')].filter(e=>e.offsetParent && e.innerText.trim()==='Save post'); if(!bs.length)return 'ingen Save post'; bs[0].click(); return 'klikket Save post ('+bs.length+')'; })()`));
  await sleep(4000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1100));
  s.close();
})();
