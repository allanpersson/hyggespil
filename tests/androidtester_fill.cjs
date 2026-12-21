const { side, sleep } = require('./play_lib.cjs');
const title = 'Hygge Games – free Danish party game (quiz, riddles, word games) needs 12 testers';
const description = `**Hygge Games** is a free Danish party game for Android with 90+ games: quizzes, riddles, word games, music and film quizzes, and challenges for one shared screen. The main content is in Danish; the interface is in Danish and English.

I am looking for 12 testers for the 14-day closed test on Google Play. Please join the Google Group and opt in with the same Google account, install the app and keep it installed for 14 days. There is a small banner ad on the home screen only, never during a game.

**How to join**
1. Join the Google Group: https://groups.google.com/g/hygge-games-testere
2. Opt in on Google Play: https://play.google.com/apps/testing/dk.allanpersson.hyggespil
3. Install from Google Play and open the app.
4. Try a few games over the next two weeks: a quiz, a word game and a party challenge.

**What to test**
- Start a quiz and answer a few questions.
- Try a word game or a party challenge.
- Check that scores and player names are saved when you reopen the app.

**Feedback**
Use the feedback button in the app or open an issue at https://github.com/allanpersson/hyggespil/issues. No store rating needed. Thank you!`;
const tasks = `1. Join the Google Group "Hygge Games testere" (https://groups.google.com/g/hygge-games-testere) with the same Google account you use on Google Play.
2. Open https://play.google.com/apps/testing/dk.allanpersson.hyggespil, accept the invite and install Hygge Games from Google Play.
3. Open the app, enter two player names and try a few games: a quiz, a word game and a party challenge.
4. Keep the app installed and stay opted in for 14 days. Please open it on several days and send feedback via the feedback button or GitHub Issues.`;
const expected = 'The app opens without errors, quizzes, word games and challenges load and show answers, player scores work, and the app reopens with saved data.';
(async () => {
  const s = await side('androidtester.io');
  const set = async (sel, val, idx) => s.ev(`(() => {
    const all = [...document.querySelectorAll(${JSON.stringify(sel)})].filter(e => e.offsetParent);
    const e = ${idx === undefined ? 'all[0]' : 'all[' + idx + ']'};
    if (!e) return 'mangler ' + ${JSON.stringify(sel)};
    const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, ${JSON.stringify(val)});
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    return e.value.slice(0, 50);
  })()`);
  console.log('name', await set('input[placeholder="FitTracker Pro"]', 'Hygge Games'));
  console.log('pkg', await set('input[placeholder="com.example.app"]', 'dk.allanpersson.hyggespil'));
  console.log('store', await set('input[placeholder^="https://play.google.com/store"]', 'https://play.google.com/store/apps/details?id=dk.allanpersson.hyggespil'));
  console.log('ver', await set('input[placeholder="e.g. 1.4.2"]', '0.2.174.7'));
  console.log('optin', await set('input[placeholder^="https://play.google.com/apps/testing"]', 'https://play.google.com/apps/testing/dk.allanpersson.hyggespil'));
  console.log('group', await set('input[placeholder^="https://groups.google.com/g/your-group"]', 'https://groups.google.com/g/hygge-games-testere'));
  console.log('tasks', (await set('textarea[placeholder^="How to install"]', tasks)).length);
  console.log('expected', (await set('textarea[placeholder^="What should testers see"]', expected)).length);
  console.log('min', await set('input[placeholder="e.g. 10"]', '10'));
  console.log('device', await set('input[placeholder^="e.g. Android 12+"]', 'Android 7.0+ phone or tablet'));
  console.log('lang', await set('input[placeholder^="e.g. English, Korean"]', 'Danish, English'));
  console.log('account', await set('select', 'not_required'));
  console.log('title', await set('input[placeholder^="Looking for testers"]', title));
  console.log('desc', (await set('textarea[placeholder^="Describe your app"]', description)).length);
  console.log('tags', await set('input[placeholder="game, productivity, fitness"]', 'game, trivia, party game, danish, quiz, word game'));
  await sleep(700);
  console.log(await s.ev(`JSON.stringify({
    radios:[...document.querySelectorAll('input[type=radio]')].map(r=>r.checked),
    checks:[...document.querySelectorAll('input[type=checkbox]')].map(r=>r.checked),
    title:document.querySelector('input[placeholder^="Looking for testers"]').value,
    publish:[...document.querySelectorAll('button')].filter(b=>b.offsetParent && /Publish Thread/i.test(b.innerText)).map(b=>({t:b.innerText.trim(),d:b.disabled}))
  })`));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Publish Thread/i.test(b.innerText||'')); if(!b)return 'publish ikke fundet'; b.click(); return 'klikket publish'; })()`));
  await sleep(6000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1800));
  s.close();
})();
