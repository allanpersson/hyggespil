const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('twelvetesters.com');
  const set = async (sel, val) => s.ev(`(() => {
    const e = document.querySelector(${JSON.stringify(sel)});
    if (!e) return 'mangler ' + ${JSON.stringify(sel)};
    const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
    Object.getOwnPropertyDescriptor(proto, 'value').set.call(e, ${JSON.stringify(val)});
    e.dispatchEvent(new Event('input', { bubbles: true }));
    e.dispatchEvent(new Event('change', { bubbles: true }));
    return e.value;
  })()`);
  console.log(await set('input[placeholder="Jane Doe"]', 'Pepe Software'));
  console.log(await set('input[placeholder="JD Apps"]', 'Pepe Software'));
  console.log(await set('input[placeholder="Germany"]', 'Denmark'));
  console.log(await set('input[placeholder="Europe/London"]', 'Europe/Copenhagen'));
  console.log(await set('input[placeholder^="English, German"]', 'Danish, English'));
  console.log(await set('input[placeholder^="Productivity, Games"]', 'Games, Trivia, Word games, Party games'));
  await sleep(500);
  console.log(await s.ev(`(() => { const b=[...document.querySelectorAll('button')].find(b=>b.offsetParent && /Save and continue/i.test(b.innerText||'')); if(!b)return 'knap mangler'; b.click(); return 'klikket gem'; })()`));
  await sleep(4500);
  console.log('URL', await s.ev('location.href'));
  console.log((await s.ev('document.body.innerText')).slice(0, 1800));
  s.close();
})();
