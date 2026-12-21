const fs = require('fs');
const { side, sleep } = require('./play_lib.cjs');
const pw = fs.readFileSync('C:/Users/konta/AppData/Local/Temp/opencode/twelvetesters-credentials.txt', 'utf8').match(/password: (.+)/)[1].trim();
(async () => {
  const s = await side('twelvetesters.com');
  const set = async (sel, val) => s.ev(`(() => {
    const e = document.querySelector(${JSON.stringify(sel)});
    if (!e) return 'mangler ' + ${JSON.stringify(sel)};
    const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : e.tagName === 'SELECT' ? HTMLSelectElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, ${JSON.stringify(val)});
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    return e.value.length;
  })()`);
  console.log('email', await set('input[type=email]', 'allanpersson81@gmail.com'));
  console.log('pw1', await set('input[placeholder="At least 8 characters"]', pw));
  console.log('pw2', await set('input[placeholder="Re-enter your password"]', pw));
  console.log('select', await set('select', 'google'));
  await sleep(500);
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent).map(b=>({t:b.innerText.trim().slice(0,30),d:b.disabled})))`));
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Create account/i.test(b.innerText||'')); if(!b)return 'ikke fundet'; b.click(); return 'klikket create account'; })()`));
  await sleep(5000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1600));
  s.close();
})();
