const { side, sleep } = require('./play_lib.cjs');
const notes = `<en-US>
Closed test update:
- Real AdMob banner on the home screen only - never during a game
- Consent dialog before ads load, plus an Ad settings link to change consent
- Privacy policy updated for ads
- 90+ party games, quizzes, riddles and word games
</en-US>
<da-DK>
Opdatering til lukket test:
- Rigtigt AdMob-banner kun på forsiden - aldrig under et spil
- Samtykkedialog før annoncer, plus linket Annonceindstillinger til at ændre samtykke
- Privatlivspolitik opdateret med annoncer
- Over 90 selskabsspil, quizzer, gåder og ordspil
</da-DK>`;
(async () => {
  const s = await side('releases/3/prepare');
  console.log(await s.ev(`(() => {
    const ta=document.querySelector('textarea');
    const d=Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value');
    d.set.call(ta, ${JSON.stringify(notes)});
    ta.dispatchEvent(new Event('input',{bubbles:true})); ta.dispatchEvent(new Event('change',{bubbles:true}));
    return 'noter længde ' + ta.value.length;
  })()`));
  await sleep(2000);
  console.log((await s.ev('document.body.innerText')).slice(-300));
  s.close();
})();
