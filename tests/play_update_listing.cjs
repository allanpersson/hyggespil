const fs = require('fs');
const { side, sleep } = require('./play_lib.cjs');
const base = 'C:/Users/konta/Documents/opencode/homeassistant/hyggespil-android/fastlane/metadata/android';
const lang = process.argv[2] || 'en';
const dir = lang === 'da' ? 'da-DK' : 'en-US';
const short = fs.readFileSync(`${base}/${dir}/short_description.txt`, 'utf8').replace(/\r?\n/g, '').trim();
const full = fs.readFileSync(`${base}/${dir}/full_description.txt`, 'utf8').replace(/\r\n/g, '\n').trim();
(async () => {
  const s = await side('4974273949173264374/store-listings/default/edit');
  const res = await s.ev(`(() => {
    const set = (e, v) => { const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    const inputs = [...document.querySelectorAll('input[type=text]')].filter(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < 1400; });
    const ta = [...document.querySelectorAll('textarea')].find(e => { const r = e.getBoundingClientRect(); return r.width > 0 && r.height > 0 && r.top < 2400; });
    if (!inputs.length || !ta) return 'felter mangler: inputs=' + inputs.length + ' ta=' + !!ta;
    set(inputs[0], 'Hygge Games');
    set(inputs[1], ${JSON.stringify(short)});
    set(ta, ${JSON.stringify(full)});
    const langBtn = [...document.querySelectorAll('button')].find(b => /Default|English|Danish|Dansk/i.test(b.getAttribute('aria-label') || ''));
    return JSON.stringify({lang: langBtn ? langBtn.getAttribute('aria-label') : '?', name: inputs[0].value, short: inputs[1].value.length, full: ta.value.length, shortText: inputs[1].value});
  })()`);
  console.log(res);
  await sleep(1500);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('App name'), t.indexOf('App name') + 450));
  s.close();
})();
