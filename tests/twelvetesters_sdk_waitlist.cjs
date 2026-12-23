const { side, sleep } = require('./play_lib.cjs');
const note = 'We want automatic daily check-ins for testers of Hygge Games via the SDK. We would also value an option for automatic check-ins when our developer tests partner apps in return, so screenshots are not needed every day. Hygge Games is a native Kotlin Android app with a WebView and AdMob.';
(async () => {
  const s = await side('twelvetesters.com/dashboard/apps/cmxxk51xy10bqn12sfv5xkc29/sdk');
  console.log(await s.ev(`(() => {
    const btns=[...document.querySelectorAll('button')].filter(b=>b.offsetParent);
    const kotlin=btns.filter(b=>b.innerText.trim()==='Kotlin').pop();
    if(kotlin) kotlin.click();
    const hygge=btns.find(b=>/Hygge Games/.test(b.innerText));
    if(hygge) hygge.click();
    const ta=[...document.querySelectorAll('textarea')].filter(e=>e.offsetParent)[0];
    if(ta){ Object.getOwnPropertyDescriptor(HTMLTextAreaElement.prototype,'value').set.call(ta, ${JSON.stringify(note)}); ta.dispatchEvent(new Event('input',{bubbles:true})); ta.dispatchEvent(new Event('change',{bubbles:true})); }
    return JSON.stringify({kotlin: !!kotlin, hygge: !!hygge, taLen: ta ? ta.value.length : 0});
  })()`));
  await sleep(600);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Join the waitlist/i.test(b.innerText||'')); if(!b)return 'knap ikke fundet'; b.click(); return 'klikket Join the waitlist'; })()`));
  await sleep(4000);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 2600));
  s.close();
})();
