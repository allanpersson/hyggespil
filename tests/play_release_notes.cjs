const { side, sleep } = require('./play_lib.cjs');
const notes = `<en-US>
First Google Play closed test of Hygge Games.
- 90+ party games, quizzes, riddles and word games
- Danish and English interface
- Works offline; no account required
- Small banner on the home screen only - never during a game
Send feedback via the app's feedback button.
</en-US>
<da-DK>
Første lukkede test på Google Play af Hygge Games.
- Over 90 selskabsspil, quizzer, gåder og ordspil
- Dansk og engelsk brugerflade
- Virker offline; ingen konto kræves
- Lille banner kun på forsiden - aldrig under et spil
Send gerne feedback via appens feedback-knap.
</da-DK>`;
(async () => {
  const s = await side('releases/1/prepare');
  console.log(await s.ev(`(() => {
    const ta=document.querySelector('textarea');
    const d=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value');
    d.set.call(ta, ${JSON.stringify(notes)});
    ta.dispatchEvent(new Event('input',{bubbles:true})); ta.dispatchEvent(new Event('change',{bubbles:true}));
    return 'noter længde ' + ta.value.length;
  })()`));
  await sleep(2000);
  console.log((await s.ev('document.body.innerText')).slice(-500));
  console.log(await s.ev(`JSON.stringify([...document.querySelectorAll('button')].filter(b=>b.offsetParent && /^(Next|Save as draft|Discard draft release)$/.test(b.innerText.trim())).map(b=>({t:b.innerText.trim(),d:b.disabled})))`));
  s.close();
})();
