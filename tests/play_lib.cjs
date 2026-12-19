const { åbn } = require('./cdp_dump.cjs');
const sleep = ms => new Promise(r => setTimeout(r, ms));
async function side(urlDel) {
  const p = await åbn(urlDel);
  try { await p.send('Page.bringToFront'); await sleep(400); } catch (e) {}
  const ev = expr => p.evalJs(expr);
  return {
    p,
    ev,
    async goto(url, vent = 3500) { await p.navigate(url); await sleep(vent); },
    async fill(selector, value) {
      const r = await ev(`(() => {
        const e = document.querySelector(${JSON.stringify(selector)});
        if (!e) return 'IKKE FUNDET: ' + ${JSON.stringify(selector)};
        const proto = e.tagName === 'TEXTAREA' ? HTMLTextAreaElement.prototype : HTMLInputElement.prototype;
        const s = Object.getOwnPropertyDescriptor(proto, 'value').set;
        e.focus();
        s.call(e, ${JSON.stringify(value)});
        e.dispatchEvent(new Event('input', { bubbles: true }));
        e.dispatchEvent(new Event('change', { bubbles: true }));
        e.blur();
        return 'udfyldt: ' + e.value.slice(0, 80);
      })()`);
      await sleep(500);
      return r;
    },
    async click(selector) {
      const r = await ev(`(() => {
        const e = document.querySelector(${JSON.stringify(selector)});
        if (!e) return 'IKKE FUNDET: ' + ${JSON.stringify(selector)};
        e.scrollIntoView({ block: 'center' });
        e.click();
        return 'klikket: ' + ((e.innerText || e.getAttribute('aria-label') || '').trim().slice(0, 60));
      })()`);
      await sleep(1500);
      return r;
    },
    async clickText(tekst, tag = '*') {
      const r = await ev(`(() => {
        const els = [...document.querySelectorAll(${JSON.stringify(tag)})].filter(e => e.children.length === 0 && (e.innerText || '').trim() === ${JSON.stringify(tekst)});
        const e = els[0];
        if (!e) return 'IKKE FUNDET tekst: ' + ${JSON.stringify(tekst)};
        (e.closest('button,a,label,[role=button],[role=radio],[role=checkbox]') || e).click();
        return 'klikket tekst: ' + ${JSON.stringify(tekst)};
      })()`);
      await sleep(1000);
      return r;
    },
    async clickButton(text) {
      const r = await ev(`(() => {
        const els = [...document.querySelectorAll('button,a,[role=button]')].filter(e => (e.innerText || '').trim() === ${JSON.stringify(text)});
        const e = els.find(x => !x.disabled && x.getAttribute('aria-disabled') !== 'true');
        if (!e) return 'IKKE FUNDET knap: ' + ${JSON.stringify(text)} + ' (fundet ' + els.length + ')';
        e.scrollIntoView({ block: 'center' }); e.click();
        return 'klikket knap: ' + ${JSON.stringify(text)};
      })()`);
      await sleep(1500);
      return r;
    },
    async body(n = 5000) { return (await ev('document.body.innerText')).slice(0, n); },
    async dump(n = 5000) { console.log('URL:', await ev('location.href')); console.log(await this.body(n)); },
    close() { p.close(); },
  };
}
module.exports = { side, sleep };
