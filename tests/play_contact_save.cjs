const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const s = await side('store-settings');
  const res = await s.ev(`(() => {
    const set = (e, v) => { const d = Object.getOwnPropertyDescriptor(HTMLInputElement.prototype, 'value'); d.set.call(e, v); e.dispatchEvent(new Event('input', { bubbles: true })); e.dispatchEvent(new Event('change', { bubbles: true })); };
    const inputs = [...document.querySelectorAll('input[type=text]')].filter(e => { const r=e.getBoundingClientRect(); return r.width>0 && r.top>0 && r.top<1200; });
    set(inputs[0], 'allanpersson81@gmail.com');
    return 'email=' + inputs[0].value;
  })()`);
  console.log(res);
  await sleep(1200);
  console.log(await s.clickButton('Save'));
  await sleep(3500);
  console.log((await s.ev('document.body.innerText')).slice(0, 800));
  s.close();
})();
