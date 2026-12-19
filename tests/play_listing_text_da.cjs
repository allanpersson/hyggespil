const { side, sleep } = require('./play_lib.cjs');
const short = 'Selskabsspil til én skærm — quiz, gåder, ordspil og festlege.';
const full = `Hygge Games samler venner og familie om én skærm — telefon, tablet eller tv. Spil quiz, gåder, ordspil, musik- og filmquizzer, børnespil og festlege sammen.

• Over 90 spil og titusindvis af spørgsmål, opgaver og kort
• Quiz, sandt eller falsk, gåder, ordspil, gættelege og festlege
• Musik- og filmquizzer efter årti, genre og tema
• Børnespil med alderstilpassede spørgsmål
• Spil sammen på én enhed — eller fra hver sin telefon med et fælles rum
• Spillets data bliver på din enhed, og du behøver ingen konto
• Virker offline, så en dårlig forbindelse ikke stopper aftenen

Hovedindholdet er på dansk, og brugerfladen findes på dansk og engelsk.

Hygge Games er lavet til hyggelige aftener med venner og familie. Android-appen er gratis og støttes af et lille banner på forsiden — aldrig under et spil.

Home Assistant-udgaven tilføjer lysautomation, fælles rum og oplæsning via Home Assistant.`;
(async () => {
  const s = await side('store-listings');
  console.log('short len', short.length, 'full len', full.length);
  const res = await s.ev(`(() => {
    const set = (e, v) => { const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype; const d = Object.getOwnPropertyDescriptor(proto, 'value'); d.set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    const rows = [...document.querySelectorAll('input[type=text]')].filter(e => { const r=e.getBoundingClientRect(); return r.width>0 && r.height>0 && r.top<1200; });
    const ta = [...document.querySelectorAll('textarea')].find(e => { const r=e.getBoundingClientRect(); return r.width>0 && r.height>0 && r.top<2500; });
    set(rows[0], 'Hygge Games');
    set(rows[1], ${JSON.stringify(short)});
    if (ta) set(ta, ${JSON.stringify(full)});
    return 'rows=' + rows.length + ' name=' + rows[0].value + ' short=' + rows[1].value.length + ' full=' + (ta ? ta.value.length : 'ingen');
  })()`);
  console.log(res);
  await sleep(2000);
  const t = await s.ev('document.body.innerText');
  console.log(t.slice(t.indexOf('App name'), t.indexOf('Common visual assets')).slice(0, 1000));
  s.close();
})();
