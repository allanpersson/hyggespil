/* Systemtest: indstillinger, første gangs start, aldersport og Play-tilstand.
 * Kør: node tests/system.mjs  (forudsætter node tools/serve.js 8899)
 */
import { chromium } from 'playwright';

const BASE = process.env.HS_URL || 'http://127.0.0.1:8899/hs.html';
const browser = await chromium.launch();
const fejl = [];
let antal = 0;

const nySide = async (init) => {
  const ctx = await browser.newContext({ viewport: { width: 390, height: 844 } });
  const page = await ctx.newPage();
  page.on('pageerror', e => fejl.push('sidefejl: ' + e.message));
  page.on('console', m => { if (m.type() === 'error') fejl.push('konsol: ' + m.text()); });
  page.on('dialog', d => d.dismiss().catch(() => {}));
  await page.addInitScript(init);
  await page.goto(BASE);
  await page.waitForSelector('button.gc', { timeout: 10000 });
  return { ctx, page };
};
const ok = (navn, ja) => { antal++; console.log((ja ? 'OK  ' : 'FEJL') + '  ' + navn); if (!ja) process.exitCode = 1; };

/* ---------- 1) indstillinger i et spil ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 }]));
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_indst', 'true');
  });
  await page.evaluate(() => window.hsStart('harry'));
  const s = page.locator('#hsv-startspil'); if (await s.count()) await s.click();
  await page.waitForSelector('#main .card');
  await page.click('#hsv-stil');
  await page.waitForTimeout(500);
  ok('indstillinger åbner i spillet', await page.evaluate(() => {
    const m = document.querySelector('.modal');
    return !!m && /Indstillinger til/.test(m.innerText);
  }));
  await ctx.close();
}

/* ---------- 1b) Gaming er ét samlet kort ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 }]));
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_indst', 'true');
  });
  const antal = await page.evaluate(() => [...document.querySelectorAll('button.gc')]
    .filter(b => /gamingmix|gamingquiz|konsolquiz|spilnavn|gaminghistorie|gamingleg/.test(b.getAttribute('onclick') || '')).length);
  const navn = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button.gc')].find(x => (x.getAttribute('onclick') || '').includes('gamingmix'));
    return b ? b.querySelector('.t').textContent : '';
  });
  ok('Gaming vises som ét samlet kort', antal === 1 && navn === 'Gaming');
  await ctx.close();
}

/* ---------- 2) første gangs start: ingen 🔞-kode ---------- */
{
  const { ctx, page } = await nySide(() => localStorage.clear());
  await page.waitForSelector('#fn1', { timeout: 6000 }).catch(() => {});
  await page.waitForTimeout(200);
  ok('ny installation viser velkomst', await page.locator('.modal').count() > 0);
  ok('velkomsten kræver ingen 🔞-kode', (await page.locator('.modal input[type=password]').count()) === 0);
  await page.fill('#fn1', 'Anna');
  await page.fill('#fn2', 'Bo');
  await page.click('#fok');
  await page.waitForTimeout(500);
  ok('spillet starter uden kode', (await page.locator('.modal').count()) === 0);

  /* aldersport */
  await page.click('#menubtn');
  await page.waitForSelector('[data-m="voksen"]');
  await page.click('[data-m="voksen"]');
  await page.waitForTimeout(300);
  ok('🔞 kræver aldersbekræftelse først', (await page.locator('#xalder').count()) === 1);
  ok('der vises ingen kode før alderen er bekræftet', (await page.locator('.modal input[type=password]').count()) === 0);
  await page.fill('#xalder', '2015');
  await page.click('#xaok');
  await page.waitForTimeout(200);
  ok('under 18 afvises', /fyldt 18/.test(await page.locator('#xamsg').innerText()));
  await page.fill('#xalder', '1985');
  await page.click('#xaok');
  await page.waitForTimeout(300);
  ok('18+ giver kodevalg', (await page.locator('.modal input[type=password]').count()) === 2);
  await ctx.close();
}

/* ---------- 3) Play-tilstand: ingen køb uden for butikken ---------- */
{
  const { ctx, page } = await nySide(() => {
    window.HSA = { play: true };
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 }]));
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_indst', 'true');
  });
  ok('Play-tilstand er aktiv', await page.evaluate(() => window.HSPLAY === true));
  ok('ingen link til køb uden for butikken', await page.evaluate(() =>
    [...document.querySelectorAll('a')].every(a => !(a.href || '').includes('buymeacoffee'))));
  await page.click('#fstotte');
  await page.waitForTimeout(300);
  ok('Støt-dialogen åbner', (await page.locator('#stotte').count()) === 1);
  await ctx.close();
}

/* ---------- 4) Android-tilstand: indstillinger uden HA-felter ---------- */
{
  const { ctx, page } = await nySide(() => {
    window.HSA = { android: true, play: true };
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 }]));
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_indst', 'true');
  });
  ok('telefonen bruger Android-tilstand', await page.evaluate(() => window.HSPLATFORM === 'android'));
  await page.evaluate(() => window.hsStart('harry'));
  const s = page.locator('#hsv-startspil'); if (await s.count()) await s.click();
  await page.waitForSelector('#main .card');
  await page.click('#hsv-stil');
  await page.waitForTimeout(400);
  const tekst = await page.evaluate(() => {
    const m = document.querySelector('.modal');
    return m ? m.innerText.replace(/\s+/g, ' ') : '';
  });
  ok('indstillinger åbner på Android', /Indstillinger til/.test(tekst));
  ok('ingen Music Assistant-felter på Android', !/Music Assistant/i.test(tekst));
  ok('ingen HA-højttaler på Android', !/Home Assistant-højttaler/i.test(tekst));
  await page.click('#hsv-startspil');
  await page.waitForTimeout(500);
  ok('«Start spil» virker fra indstillingerne', (await page.locator('.modal').count()) === 0);
  await ctx.close();
}

/* ---------- 5) solo: én spiller ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'Solo', c: '#ff5d8f', s: 0, age: 30 }]));
    localStorage.setItem('hs_indst', 'true');
  });
  ok('én spiller kræver ikke spillervalg', (await page.locator('.modal').count()) === 0);
  await page.evaluate(() => window.hsStart('tf'));
  const s = page.locator('#hsv-startspil'); if (await s.count()) await s.click();
  await page.waitForSelector('#main .card');
  ok('et solo-spil starter med én spiller', (await page.locator('#main .q').count()) === 1);
  await ctx.close();
}

/* ---------- 6) engelsk: menuer og indhold ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_lang', 'en');
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 }]));
    localStorage.setItem('hs_indst', 'true');
  });
  ok('siden skifter til engelsk', await page.evaluate(() => document.documentElement.lang === 'en'));
  ok('titlen er Hygge Games', (await page.title()) === 'Hygge Games');
  ok('kun spil med engelsk indhold vises', await page.evaluate(() => {
    const ids = [...document.querySelectorAll('button.gc')].map(b => (b.getAttribute('onclick') || '').match(/'([^']+)'/)?.[1]);
    return ids.length >= 10 && !ids.includes('zip') && !ids.includes('law') && !ids.includes('ftl') && ids.includes('tf');
  }));
  await page.evaluate(() => window.hsStart('tf'));
  const s = page.locator('#hsv-startspil'); if (await s.count()) await s.click();
  await page.waitForSelector('#main .card');
  const q = await page.evaluate(() => (document.querySelector('#main .q') || {}).textContent || '');
  ok('spørgsmålet er på engelsk', /[A-Za-z]/.test(q) && !/[æøå]/i.test(q));
  ok('knapperne er på engelsk', await page.evaluate(() =>
    [...document.querySelectorAll('#main .bar button')].some(b => /End game/.test(b.title || ''))));
  await ctx.close();
}

/* ---------- 5) Ordhjulet: bynavne og én linje ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 }]));
    localStorage.setItem('hs_indst', 'true');
  });
  await page.evaluate(() => window.hsStart('wheel'));
  const s = page.locator('#hsv-startspil'); if (await s.count()) await s.click();
  await page.waitForSelector('#main .wboard');
  const mål = await page.evaluate(() => {
    const prøv = t => {
      g.pz = { c: 'Dansk by', t }; g.ph = 'spin'; g.msg = ''; render();
      const ord = [...document.querySelectorAll('.wword')];
      const board = document.querySelector('.wboard');
      return {
        linjer: new Set(ord.map(w => Math.round(w.getBoundingClientRect().top))).size,
        over: board.scrollWidth > board.clientWidth + 1,
        side: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      };
    };
    return {
      kort: prøv('SVENSTRUP'),
      officielt: prøv('SVENSTRUP J'),
      langt: prøv('VESTER SKERNINGE'),
      navne: [hsByNavn('Svenstrup J'), hsByNavn('København K: Dagbladet Børsen'), hsByNavn('Nørre Nebel'), (window.HSZIPBY || []).includes('Svenstrup J')],
    };
  });
  ok('ordhjulet: ét ord står på én linje', mål.kort.linjer === 1 && !mål.kort.over && !mål.kort.side);
  ok('ordhjulet: officielt bynavn med distrikt står på én linje', mål.officielt.linjer === 1 && !mål.officielt.over && !mål.officielt.side);
  ok('ordhjulet: langt svar flyder ikke over', !mål.langt.over && !mål.langt.side);
  ok('ordhjulet: officielle bynavne bevares, posthuse frasorteres', mål.navne[0] === 'Svenstrup J' && mål.navne[1] === '' && mål.navne[2] === 'Nørre Nebel' && mål.navne[3] === true);
  await ctx.close();
}

/* ---------- 6) Tilbageknappen ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'A', c: '#ff5d8f', s: 0, age: 30 }, { n: 'B', c: '#ffb703', s: 0, age: 30 }]));
    localStorage.setItem('hs_indst', 'true');
  });
  await page.evaluate(() => window.hsStart('tf'));
  const s = page.locator('#hsv-startspil'); if (await s.count()) await s.click();
  await page.waitForSelector('#main .bar');
  const iSpil = await page.evaluate(() => window.hsTilbage());
  const hjemme = await page.evaluate(() => ({ tilbage: window.hsTilbage(), bar: !!document.querySelector('#main .bar') }));
  await page.click('#menubtn');
  await page.waitForSelector('.modal');
  const dialog = await page.evaluate(() => ({ tilbage: window.hsTilbage(), modal: !!document.querySelector('.modal') }));
  ok('tilbage: spil → hjem', iSpil === true && !hjemme.bar);
  ok('tilbage: hjemme lukker ikke appen', hjemme.tilbage === false);
  ok('tilbage: dialog lukkes', dialog.tilbage === true && !dialog.modal);
  await ctx.close();
}

/* ---------- 7) Samme person med ny makker ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'Allan', c: '#ff5d8f', s: 0, age: 40 }, { n: 'Datter', c: '#ffb703', s: 0, age: 12 }]));
    localStorage.setItem('hs_indst', 'true');
    localStorage.removeItem('hs_seen2_makker');
    localStorage.removeItem('hs_set_n:allan');
    localStorage.removeItem('hs_set_n:kaereste');
  });
  const r = await page.evaluate(() => {
    const P = Array.from({ length: 30 }, (_, i) => ({ q: 'M' + i }));
    const træk = n => { const a = []; for (let i = 0; i < n; i++) a.push(draw('makker', P).q); return a; };
    const medDatter = træk(8);
    players = [{ n: 'Allan', c: '#fff', s: 0, age: 40 }, { n: 'Kaereste', c: '#000', s: 0, age: 40 }];
    localStorage.removeItem('hs_seen2_makker');
    const medKaereste = træk(8);
    return {
      medDatter, medKaereste,
      overlap: medDatter.filter(x => medKaereste.includes(x)),
      historik: JSON.parse(localStorage.getItem('hs_set_n:allan') || '[]').length,
    };
  });
  ok('samme person får ikke samme spørgsmål med ny makker', r.overlap.length === 0);
  ok('spillerens historik huskes på tværs af makkere', r.historik >= 16);
  ok('trækket giver ikke gentagelser i samme pulje', new Set(r.medDatter).size === 8 && new Set(r.medKaereste).size === 8);
  await ctx.close();
}

/* ---------- 8) Spil der ikke længere kræver to ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'Solo', c: '#ff5d8f', s: 0, age: 40 }]));
    localStorage.setItem('hs_indst', 'true');
    localStorage.setItem('hs_16', 'ja');
    localStorage.setItem('hs_disclaimer', 'ja');
  });
  const nye = ['law', 'zip', 'mys', 'ftl', 'ftl_bil', 'ftl_cykel', 'ftl_fod', 'ftl_andre', 'dare', 'sqdal', 'sqdil', 'rat', 'inuit', 'lot', 'shagai', 'yut'];
  const min = await page.evaluate(ids => ids.map(id => {
    const g = (window.GAMES || []).find(x => x.id === id);
    return g ? g.min : -1;
  }), nye);
  ok('quiz, love og opgaver kan spilles alene', min.every(x => x === 1));

  const kortTekst = await page.evaluate(() => {
    const b = [...document.querySelectorAll('button.gc')].find(x => /Forbudte ord/.test(x.innerText));
    return b ? b.innerText : '';
  });
  ok('kortet viser tydeligt at spillet kræver 2', /Kræver 2 spillere/.test(kortTekst));

  await page.locator('button.gc', { hasText: 'Forbudte ord' }).first().click();
  await page.waitForSelector('.modal');
  const besked = await page.evaluate(() => (document.querySelector('.modal') || {}).innerText || '');
  ok('tydelig besked når et spil kræver flere', /kræver mindst 2 spillere/.test(besked) && /Tilføj spiller/.test(besked));
  await page.evaluate(() => document.querySelectorAll('.modal').forEach(m => m.remove()));

  const før = fejl.length;
  const soloFejl = [];
  for (const id of nye) {
    await page.evaluate(id => { try { window.hsStart(id); } catch (e) {} }, id);
    const s = page.locator('#hsv-startspil'); if (await s.count()) await s.click().catch(() => {});
    await page.waitForTimeout(220);
    if (!(await page.locator('#main .card').count())) soloFejl.push(id);
    await page.evaluate(() => { try { window.go('home'); } catch (e) {} });
    await page.waitForTimeout(80);
  }
  ok('alle de nye solo-spil kan åbnes med én spiller', soloFejl.length === 0);
  ok('ingen sidefejl i de nye solo-spil', fejl.length === før);
  await ctx.close();
}

/* ---------- 9) Ordjagten er strammet op ---------- */
{
  const { ctx, page } = await nySide(() => {
    localStorage.setItem('hs_forst', 'ja');
    localStorage.setItem('hs_xlock', JSON.stringify({ s: 'salt', k: 'kontrol' }));
    localStorage.setItem('hs_players', JSON.stringify([{ n: 'Solo', c: '#ff5d8f', s: 0, age: 40 }]));
    localStorage.setItem('hs_indst', 'true');
    localStorage.setItem('hs_16', 'ja');
    localStorage.setItem('hs_disclaimer', 'ja');
  });
  await page.evaluate(() => window.hsStart('ordjagt'));
  const s0 = page.locator('#hsv-startspil'); if (await s0.count()) await s0.click();
  await page.waitForSelector('#main .ojgrid');
  const liste = await page.evaluate(() => {
    const ord = (window.HSORD && HSORD.da.ord) || [];
    const skærmOrd = ['PI','EN','EG','ET','FE','ER','PO','NE','OL','BH','IN','AL'];
    return {
      afvist: skærmOrd.filter(w => ord.includes(w)),
      korte: ord.filter(w => w.length === 2),
      udenVokal: ord.filter(w => !/[AEIOUYÆØÅ]/.test(w)).length,
      john: ord.includes('JOHN'),
    };
  });
  ok('ordjagten: skærmfejl fra listen er væk', liste.afvist.length === 0 && liste.udenVokal === 0 && !liste.john);
  ok('ordjagten: kun få korte indholdsord er tilbage', JSON.stringify(liste.korte) === JSON.stringify(['BY','LE','SE','ØL','ÅL','SØ','ÅR','RO','HØ']));

  await page.evaluate(() => {
    const gitter = Array.from({ length: 9 }, () => Array(9).fill('X'));
    const sæt = (r, c, s) => s.split('').forEach((ch, i) => gitter[r][c + i] = ch);
    sæt(0, 0, 'BY'); sæt(1, 0, 'LE'); sæt(2, 0, 'ABE'); sæt(3, 0, 'PI');
    sæt(4, 0, 'BH'); sæt(5, 0, 'JOHN'); sæt(6, 0, 'HUND'); sæt(7, 0, 'EG'); sæt(8, 0, 'AL');
    g.oj.grid = gitter; g.oj.level = 0; g.oj.skjulte = ['BY'];
    g.oj.fundetSkjulte = 0; g.oj.fundne = new Set(); g.oj.fundneCeller = []; g.oj.sel = []; g.oj.msg = '';
    render();
  });
  const markér = async (r1, c1, r2, c2) => {
    await page.click(`.ojc[data-r="${r1}"][data-c="${c1}"]`);
    await page.click(`.ojc[data-r="${r2}"][data-c="${c2}"]`);
    await page.waitForTimeout(130);
    return page.evaluate(() => ({ point: players[0].s, fundne: [...g.oj.fundne], msg: g.oj.msg || '' }));
  };
  const før = fejl.length;
  const bySvar = await markér(0, 0, 0, 1);
  const leSvar = await markér(1, 0, 1, 1);
  const abeSvar = await markér(2, 0, 2, 2);
  const hundSvar = await markér(6, 0, 6, 3);
  const piSvar = await markér(3, 0, 3, 1);
  const bhSvar = await markér(4, 0, 4, 1);
  const johnSvar = await markér(5, 0, 5, 3);
  const egSvar = await markér(7, 0, 7, 1);
  const alSvar = await markér(8, 0, 8, 1);
  ok('ordjagten: by, le, abe og hund tæller', bySvar.point === 1 && leSvar.point === 2 && abeSvar.point === 3 && hundSvar.point === 4 && ['BY','LE','ABE','HUND'].every(w => hundSvar.fundne.includes(w)));
  ok('ordjagten: pi, bh, eg, al og john giver ingen point', piSvar.point === 4 && bhSvar.point === 4 && johnSvar.point === 4 && egSvar.point === 4 && alSvar.point === 4 && /står ikke/.test(piSvar.msg));
  ok('ingen sidefejl ved den stramme ordjagt', fejl.length === før);
  await ctx.close();
}

await browser.close();
console.log(antal + ' tjek, ' + fejl.length + ' sidefejl');
if (fejl.length) console.log(fejl.slice(0, 6).join('\n'));
if (fejl.length) process.exitCode = 1;
