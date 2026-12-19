const { side, sleep } = require('./play_lib.cjs');
const desc = 'Free party game for Android with 90+ games: quizzes, riddles, word games, music and film quizzes, and challenges for one shared screen. Main content is in Danish; the interface is in Danish and English. Small banner ad on the home screen only, never during a game. Please join the Google Group, opt in, install, and keep the app installed and opted in for 14 days. Feedback via the app or GitHub Issues.';
(async () => {
  const s = await side('12apptesters');
  console.log('desc len', desc.length);
  const res = await s.ev(`(() => {
    const setVal = (e, v) => { const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; const d = Object.getOwnPropertyDescriptor(proto, 'value'); d.set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    const inp = n => document.querySelector('input[name="' + n + '"]');
    setVal(inp('name'), 'Hygge Games');
    setVal(document.querySelector('textarea[name="description"]'), ${JSON.stringify(desc)});
    setVal(inp('group_url'), 'https://groups.google.com/g/hygge-games-testere');
    setVal(inp('optin_url'), 'https://play.google.com/apps/testing/dk.allanpersson.hyggespil');
    const cat = document.querySelector('select[name="category"]');
    cat.value = 'game';
    cat.dispatchEvent(new Event('change', { bubbles: true }));
    return JSON.stringify([...document.querySelectorAll('input[name],textarea[name],select[name]')].map(e => e.name + '=' + String(e.value).slice(0, 60)));
  })()`);
  console.log(res);
  await sleep(500);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button,input[type=submit]')].find(e=>/^List your app$/i.test((e.innerText||e.value||'').trim())); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket list'; })()`));
  await sleep(6000);
  console.log(await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1600));
  s.close();
})();
