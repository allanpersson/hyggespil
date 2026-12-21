const { side, sleep } = require('./play_lib.cjs');
(async () => {
  const [urlDel, x, y] = process.argv.slice(2);
  const s = await side(urlDel);
  const X = Math.round(+x), Y = Math.round(+y);
  await s.p.send('Input.dispatchMouseEvent', { type:'mouseMoved', x:X, y:Y });
  await s.p.send('Input.dispatchMouseEvent', { type:'mousePressed', x:X, y:Y, button:'left', clickCount:1 });
  await s.p.send('Input.dispatchMouseEvent', { type:'mouseReleased', x:X, y:Y, button:'left', clickCount:1 });
  await sleep(3500);
  console.log((await s.ev('document.body.innerText')).slice(0, 1200));
  s.close();
})();
