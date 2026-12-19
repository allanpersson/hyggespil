const { side, sleep } = require('./play_lib.cjs');
const short = '90+ party games for one screen — quiz, riddles, word games and challenges.';
const full = `Hygge Games brings people together around one screen — phone, tablet or TV. Play quizzes, riddles, word games, music and film quizzes, children's games and party challenges together.

• More than 90 games and tens of thousands of questions, tasks and cards
• Quizzes, true/false, riddles, word games, guessing games and party challenges
• Music and film quizzes by decade, genre and theme
• Children's games with age-adjusted questions
• Play together on one device — or from separate phones with a shared room
• Game data stays on your device and no account is required
• Works offline, so the evening is not interrupted by a bad connection

The main content is in Danish, and the interface is available in Danish and English.

Hygge Games is made for cozy evenings with friends and family. The Android app is free and supported by a small banner on the home screen — never during a game.

The Home Assistant edition adds light automation, shared rooms and read-aloud through Home Assistant.`;
(async () => {
  const s = await side('store-listings');
  const res = await s.ev(`(() => {
    const set = (e, v) => { const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; const d = Object.getOwnPropertyDescriptor(proto, 'value'); d.set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    const vis = e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < 1200; };
    const inputs = [...document.querySelectorAll('input[type=text]')].filter(vis);
    const ta = [...document.querySelectorAll('textarea')].find(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < 2500; });
    const rows = [...document.querySelectorAll('input[type=text]')].filter(vis);
    set(rows[0], 'Hygge Games');
    set(rows[1], ${JSON.stringify(short)});
    if (ta) set(ta, ${JSON.stringify(full)});
    return 'rows=' + rows.length + ' name=' + rows[0].value + ' short=' + rows[1].value.length + ' full=' + (ta ? ta.value.length : 'ingen');
  })()`);
  console.log(res);
  await sleep(2500);
  console.log((await s.ev('document.body.innerText')).slice(450, 1500));
  s.close();
})();
