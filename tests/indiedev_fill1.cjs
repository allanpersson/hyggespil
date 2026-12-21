const { side, sleep } = require('./play_lib.cjs');
const desc = 'Free Danish party game for Android with 90+ games: quizzes, riddles, word games, music and film quizzes, and challenges for one shared screen. Main content is in Danish; the interface is in Danish and English. Please join the closed test, install the app, keep it installed and opted in for 14 days, and try a few games (quiz, word games and challenges). Small banner ad on the home screen only, never during a game. Feedback via GitHub Issues: https://github.com/allanpersson/hyggespil/issues';
(async () => {
  const s = await side('indiedevtest.com');
  const setVal = (sel, val) => s.ev(`(() => {
    const e = document.querySelector(${JSON.stringify(sel)});
    if (!e) return 'mangler ' + ${JSON.stringify(sel)};
    const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, ${JSON.stringify(val)});
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    return e.value;
  })()`);
  // Eventuel lille onboarding-undersøgelse
  if (await s.ev("!!document.querySelector('[name=heard_from]')")) {
    console.log('survey heard', await setVal('[name=heard_from]', 'google'));
    console.log('survey why', await setVal('[name=why_joined]', 'Need 12 testers for our closed Google Play test of Hygge Games'));
    const r = await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent && x.innerText.trim()==='Send answers'); if(!b)return 'ingen send answers'; b.click(); return 'sendt svar'; })()`);
    console.log(r);
    await sleep(1800);
  }
  console.log('name', await setVal('input[name=name]', 'Hygge Games'));
  console.log('category', await setVal('select[name=category]', 'game'));
  console.log('desc', (await setVal('textarea[name=description]', desc)).length);
  console.log('optin', await setVal('input[name=testingAccessUrl]', 'https://play.google.com/apps/testing/dk.allanpersson.hyggespil'));
  console.log('group', await setVal('input[name=googleGroupUrl]', 'https://groups.google.com/g/hygge-games-testere'));
  console.log('radio', await s.ev("JSON.stringify([...document.querySelectorAll('input[type=radio]')].map(r=>({v:r.value,c:r.checked})))"));
  console.log('check', await s.ev("JSON.stringify([...document.querySelectorAll('input[type=checkbox]')].map(r=>({n:r.name,c:r.checked})))"));
  await sleep(600);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(x=>x.offsetParent && /Continue to logo and screenshots/i.test(x.innerText)); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket fortsæt'; })()`));
  await sleep(3500);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 2200));
  s.close();
})();
