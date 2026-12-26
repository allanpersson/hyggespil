const { side, sleep } = require('./play_lib.cjs');
const notes = `<en-US>
Closed test update 0.2.175.2:
- Updated to TwelveTesters SDK 0.6.2 for even more reliable automatic daily check-ins
- 90+ party games, quizzes, riddles and word games
- Small banner on the home screen only - never during a game
</en-US>
<da-DK>
Opdatering til lukket test 0.2.175.2:
- Opdateret til TwelveTesters SDK 0.6.2 for endnu mere stabil automatisk daglig check-in
- Over 90 selskabsspil, quizzer, gåder og ordspil
- Lille banner kun på forsiden - aldrig under et spil
</da-DK>`;
(async () => {
  const s = await side('releases/6/prepare');
  console.log(await s.ev(`(() => {
    const ta=document.querySelector('textarea');
    Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta, ${JSON.stringify(notes)});
    ta.dispatchEvent(new Event('input',{bubbles:true})); ta.dispatchEvent(new Event('change',{bubbles:true}));
    const nm=document.querySelector('input[aria-label="Release name"]');
    return 'noter=' + ta.value.length + ' navn=' + (nm?nm.value:'?');
  })()`));
  await sleep(1500);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && b.innerText.trim()==='Next' && !b.disabled); if(!b)return 'Next ikke mulig'; b.click(); return 'klikket Next'; })()`));
  await sleep(7000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0,600));
  s.close();
})();
