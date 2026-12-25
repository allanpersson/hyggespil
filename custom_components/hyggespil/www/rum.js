/* Hyggespil: spil sammen fra hver sin telefon.
 *
 * Rummet ligger i Home Assistant (tjenesten hyggespil.rum), så alle telefoner ser
 * samme spil og samme spørgsmål. Kun den spiller, hvis tur det er, kan svare, og
 * det rigtige svar ligger på serveren indtil runden afsløres – ingen telefon kan
 * kigge det ud af sensoren på forhånd.
 *
 * To måder at være med:
 *   1) Tavlen viser spillet, de andre telefoner er buzzere.
 *   2) Fælles quiz: alle har hver sin skærm, og turen går på omgang.
 */
(function () {
  if (window.__rum) return; window.__rum = true;
  const ANDROID = window.HSPLATFORM === 'android';

  const NOEGLE = 'hs_rum', ENHED = 'hs_enhed';
  let enhed = '';
  try { enhed = localStorage.getItem(ENHED) || ''; } catch (e) {}
  if (!enhed) {
    enhed = 'e' + Math.random().toString(36).slice(2, 10);
    try { localStorage.setItem(ENHED, enhed); } catch (e) {}
  }
  let med = null;
  try { med = JSON.parse(localStorage.getItem(NOEGLE) || 'null'); } catch (e) { med = null; }
  if (med) med.enhed = enhed;
  const gemMed = v => { med = v; try { localStorage.setItem(NOEGLE, JSON.stringify(v)); } catch (e) {} };

  /* privat nøgle: bruges til at låse og åbne spillerens eget kort. Den forlader
     aldrig telefonen – serveren gemmer den og bruger den til at kryptere netop
     dette korts indhold, så de andre telefoner kun ser volapyk. */
  const PRIV = 'hs_privn';
  let noegle = '';
  try { noegle = localStorage.getItem(PRIV) || ''; } catch (e) {}
  if (!noegle) {
    noegle = 'k' + Math.random().toString(36).slice(2, 14);
    try { localStorage.setItem(PRIV, noegle); } catch (e) {}
  }
  function rc4(key, bytes) {
    const s = new Uint8Array(256);
    for (let i = 0; i < 256; i++) s[i] = i;
    let j = 0;
    for (let i = 0; i < 256; i++) { j = (j + s[i] + key.charCodeAt(i % key.length)) & 255; const t = s[i]; s[i] = s[j]; s[j] = t; }
    let i = 0; j = 0;
    const ud = new Uint8Array(bytes.length);
    for (let n = 0; n < bytes.length; n++) {
      i = (i + 1) & 255; j = (j + s[i]) & 255;
      const t = s[i]; s[i] = s[j]; s[j] = t;
      ud[n] = bytes[n] ^ s[(s[i] + s[j]) & 255];
    }
    return ud;
  }
  function åbn(b64) {
    try {
      const bin = atob(b64);
      const arr = Uint8Array.from(bin, c => c.charCodeAt(0));
      return JSON.parse(new TextDecoder('utf-8').decode(rc4(noegle, arr)));
    } catch (e) { return null; }
  }

  /* puljer der kan bruges i den fælles quiz (samme format: [q, [svar], korrekt, note]) */
  const QUIZ = [
    ['mus60', 'Musikquiz – 60’erne'], ['mus70', 'Musikquiz – 70’erne'], ['mus80', 'Musikquiz – 80’erne'],
    ['mus90', 'Musikquiz – 90’erne'], ['mus00', 'Musikquiz – 00’erne'], ['mus10', 'Musikquiz – 10’erne'],
    ['musdk', 'Musikquiz – kun dansk'], ['mgp', 'Musikquiz – Grand Prix'], ['bmgp', 'Musikquiz – børnenes Grand Prix'],
    ['film80', 'Filmquiz – 80’erne'], ['film90', 'Filmquiz – 90’erne'], ['film00', 'Filmquiz – 00’erne'],
    ['film10', 'Filmquiz – 10’erne'], ['filmdk', 'Filmquiz – dansk film'], ['harry', 'Filmquiz – Troldmandsfilmene'],
    ['kpop', 'Filmquiz – K-pop og dæmoner'], ['serier', 'Seriequiz'], ['disney', 'Tegnefilmsquiz'],
    ['roller', 'Hvem spillede rollen?'], ['fb_dk', 'Dansk fodbold'], ['fb_int', 'International fodbold'],
    ['reality', 'Dansk reality'], ['forklar', 'Forklar ordet (Taboo)'],
  ];

  const CSS = '.rumkode{font-size:clamp(40px,12vw,72px);font-weight:900;letter-spacing:.18em;text-align:center;'
    + 'padding:10px 0;border-radius:18px;background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.2)}'
    + '.rumbuzz{width:100%;padding:30px 10px;border-radius:24px;font-size:clamp(22px,6vw,34px);font-weight:900;'
    + 'background:linear-gradient(135deg,#ff3d6e,#c9184a);color:#fff;box-shadow:0 12px 40px rgba(255,61,110,.45);border:0}'
    + '.rumbuzz[disabled]{opacity:.5}'
    + '.rumliste{display:flex;flex-direction:column;gap:8px;margin:10px 0}'
    + '.rumliste .r{display:flex;align-items:center;gap:10px;padding:10px 14px;border-radius:14px;background:rgba(255,255,255,.07);border:1px solid rgba(255,255,255,.12);font-weight:800}'
    + '.rumliste .r.mig{outline:2px solid #ffb703}.rumliste .r .n{width:26px;height:26px;border-radius:50%;display:grid;place-items:center;background:#8f6bff;color:#fff;font-size:14px}'
    + '.rumliste .r .p{margin-left:auto;font-weight:900;color:#ffb703}'
    + '#rumspil{position:fixed;inset:0;z-index:97;display:none;overflow:auto;padding:16px;background:rgba(12,8,32,.97)}'
    + '#rumspil .rp{max-width:720px;margin:0 auto}'
    + '#rumspil .top{display:flex;align-items:center;gap:10px;flex-wrap:wrap;margin-bottom:10px}'
    + '#rumspil .top .sp{flex:1;font-weight:900;font-size:18px}'
    + '#rumspil .hvem{font-weight:900;font-size:clamp(16px,4vw,22px);padding:8px 14px;border-radius:14px;background:rgba(255,255,255,.08);display:inline-block;margin-bottom:10px}'
    + '#rumspil .hvem.mig{background:rgba(255,183,3,.25);outline:2px solid #ffb703}'
    + '#rumspil .q{font-size:clamp(20px,5vw,32px);font-weight:900;text-align:center;margin:10px 0 14px}'
    + '#rumspil .svar{display:grid;grid-template-columns:1fr;gap:10px;margin:10px 0}'
    + '@media(min-width:560px){#rumspil .svar{grid-template-columns:1fr 1fr}}'
    + '#rumspil .svar button{display:flex;gap:10px;align-items:center;padding:15px;border-radius:16px;font-weight:800;font-size:16px;'
    + 'background:rgba(255,255,255,.08);border:1px solid rgba(255,255,255,.18);text-align:left}'
    + '#rumspil .svar button .k{width:30px;height:30px;border-radius:50%;display:grid;place-items:center;background:#8f6bff;flex:0 0 30px}'
    + '#rumspil .svar button[disabled]{opacity:.45}'
    + '#rumspil .svar button.korrekt{background:rgba(46,196,182,.25);border-color:#2ec4b6}'
    + '#rumspil .svar button.fejl{background:rgba(230,57,70,.25);border-color:#e63946}'
    + '#rumspil .point{display:flex;gap:8px;flex-wrap:wrap;margin-top:12px;justify-content:center}'
    + '#rumspil .point span{padding:6px 12px;border-radius:999px;background:rgba(255,255,255,.08);font-weight:800}';
  const stil = document.createElement('style'); stil.textContent = CSS; document.head.appendChild(stil);

  function hass() {
    try { const el = window.parent.document.querySelector('home-assistant'); return (el && el.hass) || null; } catch (e) { return null; }
  }
  function kald(data) {
    const h = hass();
    if (h && h.callService) return h.callService('hyggespil', 'rum', Object.assign({ enhed, noegle }, data));
    if (window.HSRUM) return window.HSRUM.kald(data);
    return Promise.reject(new Error('kræver Home Assistant eller internet'));
  }
  function data() {
    const h = hass();
    if (!h || !h.states) {
      const d = window.HSRUM ? window.HSRUM.data() : null;
      if (!d) return null;
      return {
        kode: d.rum || d.kode || '', aktiv: !!d.rum_aktiv, buzzere: d.rum_buzzere || [],
        spillere: d.rum_spillere || [], tur: d.rum_tur, turNavn: d.rum_tur_navn || '',
        vaert: d.rum_vaert || '', fase: d.rum_fase || 'lobby', spil: d.rum_spil || '',
        spoergsmaal: d.rum_spoergsmaal || null, korrekt: d.rum_korrekt, svar: d.rum_svar,
        svarer: d.rum_svarer || {}, svaret: d.rum_svaret || [],
        privat: d.rum_privat || {},
      };
    }
    const e = h.states['sensor.hyggespil_spil'];
    if (!e || !e.attributes) return { spillere: [] };
    const a = e.attributes;
    return {
      kode: a.rum || '', aktiv: !!a.rum_aktiv, buzzere: a.rum_buzzere || [],
      spillere: a.rum_spillere || [], tur: a.rum_tur, turNavn: a.rum_tur_navn || '',
      vaert: a.rum_vaert || '', fase: a.rum_fase || 'lobby', spil: a.rum_spil || '',
      spoergsmaal: a.rum_spoergsmaal || null, korrekt: a.rum_korrekt, svar: a.rum_svar,
      svarer: a.rum_svarer || {}, svaret: a.rum_svaret || [],
      privat: a.rum_privat || {},
    };
  }
  function erVaert() { const d = data(); return !!d && !!enhed && d.vaert === enhed; }
  function mitNavn() { return med ? med.navn : ''; }
  function erMinTur() { const d = data(); return !!d && d.tur != null && d.spillere[d.tur] && d.spillere[d.tur].enhed === enhed; }
  function gruppeInfo() {
    try {
      const navn = (window.hsGruppeNavn && hsGruppeNavn()) || '';
      const ps = (typeof players !== 'undefined' && Array.isArray(players) ? players : [])
        .map(p => p && p.n).filter(Boolean);
      return { navn, ps };
    } catch (e) { return { navn: '', ps: [] }; }
  }
  function kendteNavne() {
    const ud = [], set = new Set();
    const add = n => { const t = String(n || '').trim(); if (!t) return; const k = t.toLowerCase(); if (!set.has(k)) { set.add(k); ud.push(t); } };
    try { if (typeof players !== 'undefined' && Array.isArray(players)) players.forEach(p => add(p && p.n)); } catch (e) {}
    try {
      const g = JSON.parse(localStorage.getItem('hs_groups') || 'null');
      if (g && Array.isArray(g.list)) g.list.forEach(x => (x.players || []).forEach(p => add(p && p.n)));
    } catch (e) {}
    return ud;
  }
  function personNavne() {
    const ud = [], set = new Set();
    const add = n => { const t = String(n || '').trim().toLowerCase(); if (t && !set.has(t)) { set.add(t); ud.push(t); } };
    kendteNavne().forEach(add);
    try { const d = data(); if (d && Array.isArray(d.spillere)) d.spillere.forEach(p => add(p && p.navn)); } catch (e) {}
    return ud;
  }
  const normId = s => String(s || '').toLowerCase().replace(/[^a-zæøå0-9]/g, '');
  function historikSæt(navne) {
    return navne.map(n => {
      try { return new Set((JSON.parse(localStorage.getItem('hs_set_n:' + n) || '[]') || []).map(normId)); }
      catch (e) { return new Set(); }
    });
  }
  function huskID(navne, id) {
    navne.forEach(n => {
      try {
        const k = 'hs_set_n:' + n, arr = JSON.parse(localStorage.getItem(k) || '[]') || [];
        if (!arr.includes(id)) arr.push(id);
        localStorage.setItem(k, JSON.stringify(arr.slice(-1000)));
      } catch (e) {}
    });
  }
  function svarErRigtig(svar, facit) {
    const txt = s => String(s == null ? '' : s).trim().toLowerCase().replace(/\s+/g, ' ').replace(/[.,!?;:"'«»()\-–]/g, '');
    const a = txt(svar), b = txt(facit);
    if (!a) return false;
    if (a === b) return true;
    const tal = s => { const m = String(s == null ? '' : s).trim().replace(/\s/g, '').replace(',', '.').match(/-?\d+(?:\.\d+)?/); return m ? parseFloat(m[0]) : null; };
    const ta = tal(svar), tb = tal(facit);
    if (ta != null && tb != null && Math.abs(ta - tb) < 1e-9) return true;
    try {
      if (typeof parseNumForAnswer === 'function') {
        const ref = Number(String(facit == null ? '' : facit).replace(',', '.'));
        if (isFinite(ref)) { const v = parseNumForAnswer(String(svar == null ? '' : svar), ref); if (v != null && Math.abs(v - ref) < 1e-9) return true; }
      }
    } catch (e) {}
    return false;
  }
  function biplyd(f) {
    try {
      const c = new (window.AudioContext || window.webkitAudioContext)();
      const o = c.createOscillator(), g = c.createGain();
      o.frequency.value = f || 880; g.gain.value = 0.14;
      o.connect(g); g.connect(c.destination); o.start(); o.stop(c.currentTime + 0.12);
    } catch (e) {}
  }
  function toast(t) {
    const b = document.createElement('div');
    b.textContent = t;
    b.style.cssText = 'position:fixed;left:50%;bottom:80px;transform:translateX(-50%);z-index:130;padding:10px 18px;'
      + 'border-radius:20px;background:#2ec4b6;color:#06221f;font-weight:900;box-shadow:0 8px 26px rgba(0,0,0,.4)';
    document.body.appendChild(b); setTimeout(() => b.remove(), 2200);
  }

  /* ---------------- fælles quiz-skærm ---------------- */
  function spilEl() {
    let el = document.getElementById('rumspil');
    if (!el) { el = document.createElement('div'); el.id = 'rumspil'; document.body.appendChild(el); }
    return el;
  }
  function tegnSpil(d) {
    const el = spilEl();
    const vis = d && d.fase && d.fase !== 'lobby' && d.spoergsmaal;
    el.style.display = vis ? 'block' : 'none';
    if (vis) { const dlg = document.querySelector('.modal'); if (dlg && dlg.querySelector('#rum-close')) { if (dlg._ryd) dlg._ryd(); dlg.remove(); } }
    if (!vis) return;
    const q = d.spoergsmaal;
    if (q.slags === 'privat' || d.spil === 'forklar') { tegnForklar(el, d); return; }
    const minTur = erMinTur(), afsloeret = d.fase === 'afsloret';
    const valg = Array.isArray(q.o) ? q.o : null;
    let indhold = '';
    if (q.slags === 'kort') {
      indhold = '<div class="q" style="font-size:clamp(24px,6vw,40px)">' + esc(q.tekst) + '</div>';
    } else if (q.slags === 'hellere') {
      indhold = '<div class="q">' + (window.HSLANG === 'en' ? 'Would you rather…' : 'Hvad ville du helst?') + '</div>'
        + '<div class="svar"><button disabled>A · ' + esc(q.a) + '</button><button disabled>B · ' + esc(q.b) + '</button></div>';
    } else if (q.slags === 'svar') {
      const en = window.HSLANG === 'en';
      indhold = '<div class="q">' + esc(q.q) + '</div>'
        + (q.u ? '<div class="hint unit" style="text-align:center;margin:-6px 0 8px;font-weight:700;color:#ffe9b0">' + (en ? 'Unit: ' : 'Enhed: ') + esc(q.u) + '</div>' : '');
      if (afsloeret) {
        const facit = d.korrekt == null ? '' : String(d.korrekt);
        const svar = d.svar == null ? '' : String(d.svar);
        const harSvar = svar.trim() !== '';
        const rigtigt = harSvar && svarErRigtig(svar, facit);
        const svarSpiller = d.spillere[d.tur];
        const svarNavn = (svarSpiller && svarSpiller.navn) || d.turNavn || '';
        const mitSvar = !!svarSpiller && svarSpiller.enhed === enhed;
        const hvemSvar = mitSvar ? (en ? 'your answer: ' : 'dit svar: ') : (en ? svarNavn + "'s answer: " : 'svar fra ' + svarNavn + ': ');
        indhold += '<div class="ans">' + esc(facit) + (q.u ? ' ' + esc(q.u) : '') + '</div>'
          + '<p class="hint" style="text-align:center;margin-bottom:6px">' + (harSvar
            ? (rigtigt ? (en ? '✅ Correct answer' : '✅ Rigtigt svar') : (en ? '❌ Wrong answer' : '❌ Forkert svar')) + ' – ' + esc(hvemSvar) + esc(svar) + (q.u ? ' ' + esc(q.u) : '')
            : (en ? 'No answer given' : 'Intet svar')) + '</p>';
      } else if (minTur) {
        indhold += '<p class="hint" style="text-align:center;margin:4px 0 8px">' + (en ? 'Write your answer below.' : 'Skriv dit svar herunder.') + '</p>'
          + '<div class="row" style="justify-content:center;gap:8px"><input class="in" id="rum-svarfelt" autocomplete="off" placeholder="' + (en ? 'Your answer' : 'Dit svar') + (q.u ? ' (' + esc(q.u) + ')' : '') + '" style="max-width:300px;font-size:19px"><button type="button" class="btn green" id="rum-send">' + (en ? 'Answer' : 'Svar') + '</button></div>';
      } else {
        indhold += '<p class="hint" style="text-align:center;margin:10px 0">⏳ ' + (en ? 'Waiting for ' : 'Vent på ') + esc(d.turNavn) + '…</p>';
      }
    } else if (q.slags === 'gaet') {
      const en = window.HSLANG === 'en';
      const mitIndex = d.spillere.findIndex(p => p.enhed === enhed);
      const harSvaret = mitIndex >= 0 && (d.svaret || []).map(Number).includes(mitIndex);
      const antalSvar = (d.svaret || []).length;
      const visTal = v => { const n = Number(String(v == null ? '' : v).replace(',', '.')); return isFinite(n) && typeof fmt === 'function' ? fmt(n) : String(v == null ? '' : v); };
      indhold = '<div class="q">' + esc(q.q) + '</div>'
        + (q.u ? '<div class="hint unit" style="text-align:center;margin:-6px 0 8px;font-weight:700;color:#ffe9b0">' + (en ? 'Unit: ' : 'Enhed: ') + esc(q.u) + '</div>' : '');
      if (afsloeret) {
        const facit = d.korrekt == null ? '' : String(d.korrekt);
        const facitTal = Number(facit.replace(',', '.'));
        const svarer = d.svarer || {};
        let bedste = null;
        if (isFinite(facitTal)) Object.values(svarer).forEach(v => { const n = Number(String(v).replace(',', '.')); if (isFinite(n)) { const dd = Math.abs(n - facitTal); if (bedste == null || dd < bedste) bedste = dd; } });
        const rows = d.spillere.map((p, i) => {
          const raw = svarer[i];
          if (raw == null || String(raw).trim() === '') return '<div class="r"><span class="n">' + (i + 1) + '</span>' + esc(p.navn) + '<span class="p">–</span></div>';
          const n = Number(String(raw).replace(',', '.'));
          const vinder = bedste != null && isFinite(n) && Math.abs(Math.abs(n - facitTal) - bedste) < 1e-9;
          return '<div class="r' + (i === mitIndex ? ' mig' : '') + '"><span class="n">' + (i + 1) + '</span>' + esc(p.navn) + (vinder ? ' 🏆' : '') + '<span class="p">' + esc(visTal(raw) + (q.u ? ' ' + q.u : '')) + '</span></div>';
        }).join('');
        indhold += '<div class="ans">' + esc(isFinite(facitTal) ? visTal(facit) : facit) + (q.u ? ' ' + esc(q.u) : '') + '</div>'
          + '<div class="rumliste">' + rows + '</div>';
      } else {
        indhold += '<p class="hint" style="text-align:center;margin:2px 0 8px">' + (en ? 'Everyone guesses from their own phone. Closest guess wins.' : 'Alle gætter fra hver sin telefon. Tættest på vinder.') + '</p>';
        if (mitIndex >= 0 && !harSvaret) {
          indhold += '<div class="row" style="justify-content:center;gap:8px"><input class="in" id="rum-gaetfelt" autocomplete="off" inputmode="decimal" placeholder="' + (en ? 'Your guess' : 'Dit gæt') + (q.u ? ' (' + esc(q.u) + ')' : '') + '" style="max-width:280px;font-size:20px"><button type="button" class="btn green" id="rum-gaetknap">' + (en ? 'Guess' : 'Gæt') + '</button></div>';
        } else if (mitIndex >= 0) {
          indhold += '<div class="card glass" style="padding:12px;text-align:center;margin:8px 0"><b>✅ ' + (en ? 'Your guess is in' : 'Dit gæt er sendt') + '</b><div class="hint" style="margin-top:4px">' + (en ? 'Waiting for the others' : 'Venter på de andre') + ' (' + antalSvar + '/' + d.spillere.length + ')</div></div>';
        }
        if (erVaert()) indhold += '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost" id="rum-afsloer" style="padding:8px 14px;font-size:14px">' + (en ? 'Reveal now' : 'Afslør nu') + '</button></div>';
      }
    } else {
      indhold = '<div class="q">' + esc(q.q) + '</div><div class="svar">' + (valg || []).map((t, i) => {
        const korrekt = afsloeret && i === d.korrekt, fejl = afsloeret && i === d.svar && i !== d.korrekt;
        return '<button data-s="' + i + '"' + ((!minTur || afsloeret) ? ' disabled' : '') + ' class="' + (korrekt ? 'korrekt' : fejl ? 'fejl' : '') + '">'
          + '<span class="k">' + (korrekt ? '✓' : fejl ? '✗' : 'ABCD'[i]) + '</span><span>' + esc(t) + '</span></button>';
      }).join('') + '</div>';
    }
    const gammelGaet = (!afsloeret && q.slags === 'gaet') ? document.getElementById('rum-gaetfelt') : null;
    const gaetVal = gammelGaet ? gammelGaet.value : '';
    const gaetFokus = !!gammelGaet && document.activeElement === gammelGaet;
    const gammelSvar = (!afsloeret && q.slags === 'svar') ? document.getElementById('rum-svarfelt') : null;
    const svarVal = gammelSvar ? gammelSvar.value : '';
    const svarFokus = !!gammelSvar && document.activeElement === gammelSvar;
    el.innerHTML = '<div class="rp"><div class="top">'
      + '<div class="sp">' + (function(){try{const gx=(window.gm?gm(d.spil):null);return gx?(window.hsNavn?hsNavn(gx.id,'t',gx.t):gx.t):(window.HSLANG==='en'?'Shared game':'Fælles spil')}catch(e){return window.HSLANG==='en'?'Shared game':'Fælles spil'}})() + '</div>'
      + '<span style="opacity:.7">' + (window.HSLANG === 'en' ? 'Room ' : 'Rum ') + esc(d.kode) + '</span>'
      + '<button class="btn ghost" id="rum-aabn">' + (window.HSLANG === 'en' ? 'Room' : 'Rum') + '</button>'
      + (erVaert() ? '<button class="btn ghost" id="rum-luk-spil">' + (window.HSLANG === 'en' ? 'End' : 'Afslut') + '</button>' : '')
      + (med ? '<button class="btn ghost" id="rum-forlad2">' + (window.HSLANG === 'en' ? 'Leave' : 'Forlad') + '</button>' : '')
      + '</div>'
      + '<div class="hvem' + ((q.slags === 'gaet' || afsloeret) ? '' : (minTur ? ' mig' : '')) + '">' + (q.slags === 'gaet'
        ? (afsloeret ? (window.HSLANG === 'en' ? 'Answer' : 'Svaret') : (window.HSLANG === 'en' ? '🎯 Everyone guesses at the same time' : '🎯 Alle gætter samtidig'))
        : (afsloeret
          ? (valg ? (d.svar === d.korrekt ? (window.HSLANG === 'en' ? '✅ Correct' : '✅ Rigtigt svar') : (window.HSLANG === 'en' ? '❌ Wrong' : '❌ Forkert svar'))
            : (d.svar != null && String(d.svar).trim() ? (svarErRigtig(d.svar, d.korrekt) ? (window.HSLANG === 'en' ? '✅ Correct answer' : '✅ Rigtigt svar') : (window.HSLANG === 'en' ? '❌ Wrong answer' : '❌ Forkert svar')) : (window.HSLANG === 'en' ? 'Answer' : 'Svaret')))
          : (minTur ? (window.HSLANG === 'en' ? '🎯 Your turn' : '🎯 Det er din tur') : '⏳ ' + (window.HSLANG === 'en' ? 'Waiting for ' : 'Det er ') + esc(d.turNavn) + (window.HSLANG === 'en' ? '' : 's tur')))) + '</div>'
      + indhold
      + '<div class="point">' + d.spillere.map((p, i) => '<span' + (i === d.tur ? ' style="outline:2px solid #ffb703"' : '') + '>' + esc(p.navn) + ': ' + esc(p.point) + '</span>').join('') + '</div>'
      + (erVaert() && q.slags === 'svar' && !afsloeret ? '<div class="row" style="margin-top:10px"><button class="btn ghost" id="rum-vis" style="padding:8px 14px;font-size:14px">' + (window.HSLANG === 'en' ? 'Skip' : 'Spring over') + '</button></div>' : '')
      + (erVaert() ? '<div class="row" style="margin-top:14px"><button class="btn big green" id="rum-naeste">' + (window.HSLANG === 'en' ? 'Next →' : 'Næste →') + '</button></div>' : '')
      + '</div>';
    if (gammelGaet && gaetVal) {
      const nyGaet = document.getElementById('rum-gaetfelt');
      if (nyGaet) { nyGaet.value = gaetVal; if (gaetFokus) { nyGaet.focus(); try { nyGaet.setSelectionRange(gaetVal.length, gaetVal.length); } catch (e) {} } }
    }
    if (gammelSvar && svarVal) {
      const nySvar = document.getElementById('rum-svarfelt');
      if (nySvar) { nySvar.value = svarVal; if (svarFokus) { nySvar.focus(); try { nySvar.setSelectionRange(svarVal.length, svarVal.length); } catch (e) {} } }
    }
    if (minTur && !afsloeret && valg) {
      el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => {
        kald({ handling: 'svar', svar: +b.dataset.s }).then(() => biplyd(560)).catch(e => toast(e.message));
      });
    }
    if (minTur && !afsloeret && q.slags === 'svar') {
      const inp = document.getElementById('rum-svarfelt'), send = document.getElementById('rum-send');
      const sendSvar = () => {
        const val = inp ? inp.value.trim() : '';
        if (!val) return toast(window.HSLANG === 'en' ? 'Write an answer first' : 'Skriv et svar først');
        kald({ handling: 'svar', svar: val }).then(() => { tegnNu(); biplyd(560); }).catch(e => toast(e.message));
      };
      if (send) send.onclick = sendSvar;
      if (inp) inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sendSvar(); } };
    }
    if (!afsloeret && q.slags === 'gaet') {
      const inp = document.getElementById('rum-gaetfelt'), send = document.getElementById('rum-gaetknap');
      const sendGaet = () => {
        const val = inp ? inp.value.trim() : '';
        if (!val) return toast(window.HSLANG === 'en' ? 'Write a guess first' : 'Skriv et gæt først');
        if (!/^-?[\d.,]+$/.test(val)) return toast(window.HSLANG === 'en' ? 'Write a number' : 'Skriv et tal');
        kald({ handling: 'svar', svar: val }).then(() => { tegnNu(); biplyd(560); }).catch(e => toast(e.message));
      };
      if (send) send.onclick = sendGaet;
      if (inp) inp.onkeydown = e => { if (e.key === 'Enter') { e.preventDefault(); sendGaet(); } };
    }
    const afsloerKnap = document.getElementById('rum-afsloer');
    if (afsloerKnap) afsloerKnap.onclick = () => kald({ handling: 'afsloer' }).catch(e => toast(e.message));
    const visSvar = document.getElementById('rum-vis');
    if (visSvar) visSvar.onclick = () => kald({ handling: 'svar', svar: (q.slags === 'svar' ? null : 0) }).catch(e => toast(e.message));
    const nx = document.getElementById('rum-naeste');
    if (nx) nx.onclick = () => naesteRunde();
    const aabn = document.getElementById('rum-aabn');
    if (aabn) aabn.onclick = dialog;
    const luk = document.getElementById('rum-luk-spil');
    if (luk) luk.onclick = () => kald({ handling: 'afslut' }).catch(e => toast(e.message));
    const fl = document.getElementById('rum-forlad2');
    if (fl) fl.onclick = () => kald({ handling: 'forlad' }).then(() => { gemMed(null); el.style.display = 'none'; });
  }

  /* Taboo: kun den spiller, hvis tur det er, kan åbne sit private kort */
  function tegnForklar(el, d) {
    const i = d.spillere.findIndex(p => p.enhed === enhed);
    const mit = (i >= 0) ? åbn(d.privat[String(i)] || '') : null;
    const minTur = i >= 0 && i === d.tur;
    const navn = d.turNavn;
    el.innerHTML = '<div class="rp"><div class="top">'
      + '<div class="sp">🗣️ Forklar ordet</div>'
      + '<span style="opacity:.7">Rum ' + esc(d.kode) + '</span>'
      + '<button class="btn ghost" id="rum-aabn">Rum</button>'
      + (erVaert() ? '<button class="btn ghost" id="rum-luk-spil">Afslut</button>' : '')
      + (med ? '<button class="btn ghost" id="rum-forlad2">Forlad</button>' : '')
      + '</div>'
      + '<div class="hvem' + (minTur ? ' mig' : '') + '">' + (minTur
        ? '🎯 Du forklarer – vis ikke telefonen til de andre'
        : '⏳ ' + esc(navn) + ' forklarer') + '</div>'
      + (minTur && mit
        ? '<div class="q" style="font-size:clamp(30px,10vw,64px);letter-spacing:.02em">' + esc(mit.w) + '</div>'
          + '<p class="hint" style="text-align:center">Du må ikke sige:</p>'
          + '<div class="point">' + (mit.f || []).map(f => '<span style="background:rgba(230,57,70,.25);border:1px solid #e63946">' + esc(f) + '</span>').join('') + '</div>'
        : '<div class="q" style="opacity:.8">Lyt og gæt – ordet er hemmeligt for dig' + (minTur ? ' (venter på kortet)' : '') + '</div>')
      + '<div class="point">' + d.spillere.map((p, k) => '<span' + (k === d.tur ? ' style="outline:2px solid #ffb703"' : '') + '>' + esc(p.navn) + ': ' + esc(p.point) + '</span>').join('') + '</div>'
      + (erVaert() ? '<div class="row" style="margin-top:14px"><button class="btn green" id="rum-giv">Giv point</button>'
        + '<button class="btn big green" id="rum-naeste">Næste →</button></div>' : '')
      + '</div>';
    const nx = document.getElementById('rum-naeste');
    if (nx) nx.onclick = () => naesteRunde();
    const giv = document.getElementById('rum-giv');
    if (giv) giv.onclick = () => kald({ handling: 'giv' }).then(() => biplyd(640)).catch(e => toast(e.message));
    const aabn2 = document.getElementById('rum-aabn');
    if (aabn2) aabn2.onclick = dialog;
    const luk = document.getElementById('rum-luk-spil');
    if (luk) luk.onclick = () => kald({ handling: 'afslut' }).catch(e => toast(e.message));
  }

  /* ---------------- dialog ---------------- */
  /* ---------- hvilke spil kan spilles i et rum ---------- */
  function slagsAf(it) {
    if (typeof it === 'string') return 'kort';
    if (Array.isArray(it)) return (it.length >= 3 && Array.isArray(it[1])) ? 'quiz' : '?';
    if (!it || typeof it !== 'object') return '?';
    if (it.w != null && Array.isArray(it.f)) return 'privat';
    if (it.s != null && it.t != null) return 'tf';
    if (it.a != null && it.b != null && it.q == null) return 'hellere';
    if (it.q && Array.isArray(it.o)) return 'quiz';
    if (it.o && it.a != null && !it.q) return 'odd';
    if (it.q && Array.isArray(it.a)) return 'to';
    if (it.q && it.a != null) return 'svar';
    return '?';
  }
  function mulige() {
    const ud = [], set = new Set();
    for (const g of (window.GAMES || [])) {
      if (!g || !g.key || g.skjult || g.kind === 'mix' || g.kind === 'menu') continue;
      if (set.has(g.key)) continue;
      let liste = [];try{liste=pool(g.key)}catch(e){}
      if (liste.length < 10) continue;
      if (slagsAf(liste[0]) === '?') continue;
      set.add(g.key);
      ud.push([g.key, (window.hsNavn ? hsNavn(g.id, 't', g.t) : g.t)]);
    }
    return ud.sort((a, b) => a[1].localeCompare(b[1]));
  }

  function naesteRunde(valgtNoegle) {
    if (typeof valgtNoegle !== 'string') valgtNoegle = '';
    const d = data();
    const key = valgtNoegle || (d && d.spil) || 'harry';
    let liste = [];try{liste=pool(key)||[]}catch(e){}
    if (!liste.length) { toast(window.HSLANG === 'en' ? 'The pool is empty' : 'Puljen er tom'); return; }
    const personer = personNavne(), hist = historikSæt(personer);
    const idAf = it => { try { return typeof idOf === 'function' ? idOf(it) : JSON.stringify(it); } catch (e) { return JSON.stringify(it); } };
    const setAf = it => { const id = normId(idAf(it)); return hist.some(h => h.has(id)); };
    let bag = [];
    try { bag = JSON.parse(localStorage.getItem('hs_rum_bag_' + key) || '[]'); } catch (e) {}
    if (!bag.length) bag = liste.map((_, i) => i).sort(() => Math.random() - 0.5);
    while (bag.length && (!liste[bag[bag.length - 1]] || setAf(liste[bag[bag.length - 1]]))) bag.pop();
    if (!bag.length) {
      bag = liste.map((_, i) => i).filter(i => !setAf(liste[i])).sort(() => Math.random() - 0.5);
      if (!bag.length) bag = liste.map((_, i) => i).sort(() => Math.random() - 0.5);
    }
    const idx = bag.pop();
    try { localStorage.setItem('hs_rum_bag_' + key, JSON.stringify(bag)); } catch (e) {}
    const it = liste[idx];
    try { huskID(personer, idAf(it)); } catch (e) {}
    const sl = slagsAf(it);
    let spoergsmaal = null, korrekt = null, privat = {};
    if (sl === 'quiz') {
      const q = Array.isArray(it) ? it[0] : it.q, o = Array.isArray(it) ? it[1] : it.o, a = Array.isArray(it) ? it[2] : it.a;
      spoergsmaal = { slags: 'quiz', q, o: o.map(String) }; korrekt = a;
    } else if (sl === 'tf') {
      spoergsmaal = { slags: 'tf', q: it.s, o: [(window.HSLANG === 'en' ? 'True' : 'Sandt'), (window.HSLANG === 'en' ? 'False' : 'Falsk')] };
      korrekt = it.t ? 0 : 1;
    } else if (sl === 'odd') {
      spoergsmaal = { slags: 'odd', q: (window.HSLANG === 'en' ? 'Which statement is the lie?' : 'Hvilken påstand er løgn?'), o: it.o.map(String) }; korrekt = it.a;
    } else if (sl === 'to') {
      spoergsmaal = { slags: 'to', q: it.q, o: it.a.map(String) }; korrekt = it.c;
    } else if (sl === 'svar') {
      if ((key === 'num' || key === 'kest') && typeof it.a === 'number') {
        spoergsmaal = { slags: 'gaet', q: it.q, u: it.u || '' };
      } else {
        spoergsmaal = { slags: 'svar', q: it.q, u: it.u || '' };
      }
      korrekt = String(it.a);
    } else if (sl === 'kort') {
      spoergsmaal = { slags: 'kort', tekst: String(it) };
    } else if (sl === 'hellere') {
      spoergsmaal = { slags: 'hellere', a: String(it.a), b: String(it.b) };
    } else if (sl === 'privat') {
      const antal = d && d.spillere.length ? d.spillere.length : 1;
      const maal = (d && d.fase !== 'lobby') ? (d.tur + 1) % antal : 0;
      privat[maal] = { w: it.w, f: it.f };
      spoergsmaal = { slags: 'privat', q: (window.HSLANG === 'en' ? 'Explain the word – without saying the forbidden words' : 'Forklar ordet – uden at sige de forbudte ord') };
    } else {
      toast('Dette spil kan ikke deles'); return;
    }
    kald({
      handling: (d && d.fase === 'lobby') ? 'start' : 'naeste',
      spil: (sl === 'privat' ? 'forklar' : key),
      spoergsmaal, korrekt, privat,
    }).then(() => biplyd(760)).catch(e => toast(e.message));
  }

  function dialog() {
    const online = !hass();
    const T = (da, en) => (window.HSLANG === 'en' ? en : da);
    if (online && (!window.HSRUM || !window.HSRUM.kan())) { toast(T('Kræver internet eller Home Assistant', 'Requires internet or Home Assistant')); return; }
    const gammel = document.querySelector('.modal #rum-close');
    if (gammel) { const m = gammel.closest('.modal'); if (m) { if (m._ryd) m._ryd(); m.remove(); } }
    const el = document.createElement('div');
    el.className = 'modal'; el.style.zIndex = '99';
    el.innerHTML = '<div class="mbox" style="width:min(560px,100%);max-height:92vh;overflow:auto">'
      + '<h2 style="margin:0 0 6px">📱 ' + T('Spil sammen', 'Play together') + '</h2>'
      + '<p class="hint" style="text-align:left;margin-top:0">' + T('Spil sammen fra hver telefon – én telefon opretter et rum, og de andre deltager med koden.', 'Play together from each phone – one phone creates a room and the others join with the code.') + '</p>'
      + '<div id="rum-gruppe" class="hint" style="text-align:left;margin:0 0 4px"></div>'
      + '<div id="rum-kodevis"></div>'
      + '<div class="rumliste" id="rum-spillere" style="margin-top:8px"></div>'
      + '<div id="rum-vaert" style="margin-top:10px"></div>'
      + '<div id="rum-mig"></div>'
      + '<details style="margin-top:12px;text-align:left"><summary class="hint" style="cursor:pointer">' + T('Sådan virker det', 'How it works') + '</summary><p class="hint" style="margin:6px 0 0">' + T('Rummet virker over internettet via en åben beskedtjeneste. Indholdet er krypteret med rumkoden, og der sendes kun kaldenavn og et tilfældigt enheds-id.', 'The room works over the internet via an open message service. Content is encrypted with the room code; only a nickname and a random device id are sent.') + '</p></details>'
      + '<div class="row" style="margin-top:14px"><button type="button" class="btn ghost" id="rum-close">' + T('Luk', 'Close') + '</button></div>'
      + '</div>';
    document.body.appendChild(el);
    const $ = id => el.querySelector('#' + id);
    let travl = false, sidsteNoegle = '';
    let hostNavn = gruppeInfo().ps[0] || T('Vært', 'Host');
    const ryd = () => { clearInterval(refresh); try { el.remove(); } catch (e) {} };
    el._ryd = ryd;
    const meld = t => toast(t);
    const kopiér = kode => {
      try { navigator.clipboard.writeText(kode).then(() => toast(T('Koden er kopieret', 'Code copied')), () => toast(T('Markér koden og kopiér den', 'Select the code and copy it'))); }
      catch (e) { toast(T('Markér koden og kopiér den', 'Select the code and copy it')); }
    };
    const opretRum = async () => {
      if (travl) return;
      const gi = gruppeInfo();
      const vsel = $('rum-vert-navn');
      const navn = (vsel && vsel.value) || hostNavn || gi.ps[0] || T('Vært', 'Host');
      hostNavn = navn;
      travl = true; tegn(true);
      try {
        if (online && window.HSRUM) {
          await window.HSRUM.opret();
          const k = String((data() || {}).kode || window.HSRUM.kode || '').trim();
          if (!k) throw new Error(T('Kunne ikke oprette rummet', 'Could not create the room'));
          gemMed({ kode: k, navn: navn, enhed: enhed });
          await kald({ handling: 'deltag', kode: k, navn: navn });
        } else {
          const k = String(Math.floor(1000 + Math.random() * 9000));
          await kald({ handling: 'opret', kode: k });
          const k2 = String((data() || {}).kode || k);
          gemMed({ kode: k2, navn: navn, enhed: enhed });
          await kald({ handling: 'deltag', kode: k2, navn: navn });
        }
        biplyd();
      } catch (e) {
        meld(e && e.message ? e.message : T('Kunne ikke oprette rummet', 'Could not create the room'));
      } finally { travl = false; tegn(true); }
    };
    const joinRum = async () => {
      if (travl) return;
      const ki = $('rum-kode'), ni = $('rum-navn');
      const kodeVal = String(ki ? ki.value : '').trim().toUpperCase(), navn = String(ni ? ni.value : '').trim();
      if (!/^\d{3,8}$/.test(kodeVal) && !/^[0-9]{4}-?[A-Za-z]{2}$/.test(kodeVal)) return meld(T('Skriv koden fra værten', 'Enter the code from the host'));
      if (!navn) return meld(T('Skriv dit navn', 'Enter your name'));
      travl = true; tegn(true);
      try {
        if (online && window.HSRUM) {
          await window.HSRUM.deltag(kodeVal, navn);
          gemMed({ kode: String(window.HSRUM.kode || kodeVal).trim(), navn: navn, enhed: enhed });
        } else {
          gemMed({ kode: kodeVal, navn: navn, enhed: enhed });
          await kald({ handling: 'deltag', kode: kodeVal, navn: navn });
        }
        biplyd();
      } catch (e) {
        meld(e && e.message ? e.message : T('Kunne ikke deltage i rummet', 'Could not join the room'));
      } finally { travl = false; tegn(true); }
    };
    function tegn(tvang) {
      const d = data() || { spillere: [], buzzere: [], kode: '' };
      const gi = gruppeInfo();
      const gg = $('rum-gruppe');
      if (gg) gg.textContent = gi.navn ? T('Gruppe: ', 'Group: ') + gi.navn : '';
      const haRum = !!d.kode;
      const medKode = med && med.kode ? String(med.kode) : '';
      const visKode = haRum ? d.kode : (medKode || (window.HSRUM && window.HSRUM.kode) || '');
      const jegErVaert = online ? !!(window.HSRUM && window.HSRUM.erVaert()) : (haRum && d.vaert === enhed);
      const key = JSON.stringify([visKode, haRum, jegErVaert, !!med, travl, d.spillere.map(p => [p.navn, p.point || 0, p.enhed === enhed]), d.tur, d.spil]);
      if (!tvang && key === sidsteNoegle) return;
      sidsteNoegle = key;
      const dlg = document.querySelector('.modal #rum-close');
      const kodevis = $('rum-kodevis'), liste = $('rum-spillere'), vaert = $('rum-vaert'), mig = $('rum-mig');
      if (!kodevis) return;
      if (visKode && (haRum || jegErVaert || medKode)) {
        kodevis.innerHTML = '<div class="rumkode">' + esc(visKode) + '</div>'
          + '<div class="row" style="margin-top:8px"><button type="button" class="btn ghost" id="rum-copy" style="padding:8px 14px;border-radius:12px">📋 ' + T('Kopiér kode', 'Copy code') + '</button></div>'
          + '<p class="hint" style="margin:6px 0 0">' + (jegErVaert ? T('Dit rum – del koden med de andre.', 'Your room – share the code with the others.') : (haRum ? T('Du er med i rummet.', 'You are in the room.') : T('Finder rummet…', 'Looking for the room…'))) + '</p>';
        $('rum-copy').onclick = () => kopiér(visKode);
      } else {
        const navnValg = gi.ps.length > 1
          ? '<label class="hint" style="display:block;text-align:left;margin:8px 0 2px">' + T('Du deltager som', 'You join as') + '</label>'
            + '<select class="in" id="rum-vert-navn" style="font-size:16px;text-align:left;max-width:220px">'
            + gi.ps.map(n => '<option' + (n === hostNavn ? ' selected' : '') + '>' + esc(n) + '</option>').join('') + '</select>'
          : (gi.ps.length === 1 ? '<p class="hint" style="text-align:left;margin:2px 0 8px">' + T('Du deltager som ', 'You join as ') + '<b>' + esc(gi.ps[0]) + '</b></p>' : '');
        kodevis.innerHTML = '<div class="card" style="padding:14px;text-align:left;margin:10px 0">'
          + '<b style="font-size:16px">' + T('Opret et rum', 'Create a room') + '</b>'
          + '<p class="hint" style="text-align:left;margin:4px 0 10px">' + T('Du bliver vært og får en kode, som de andre kan deltage med.', 'You become host and get a code the others can join with.') + '</p>'
          + navnValg
          + '<button type="button" class="btn green" id="rum-nyt"' + (travl ? ' disabled' : '') + '>' + (travl ? T('Opretter rum…', 'Creating room…') : '➕ ' + T('Opret rum', 'Create room')) + '</button></div>';
        $('rum-nyt').onclick = opretRum;
        if ($('rum-vert-navn')) $('rum-vert-navn').onchange = e => { hostNavn = e.target.value; };
      }
      if (haRum) {
        liste.innerHTML = d.spillere.length ? d.spillere.map((p, i) =>
          '<div class="r' + (p.enhed === enhed ? ' mig' : '') + '"><span class="n">' + (i + 1) + '</span>' + esc(p.navn)
          + (d.tur === i ? ' <span style="opacity:.7">' + T('(tur)', '(turn)') + '</span>' : '') + '<span class="p">' + esc(p.point || 0) + ' ' + T('point', 'pts') + '</span></div>').join('')
          : '<p class="hint" style="text-align:left;margin:4px 0">' + T('Ingen deltagere endnu – del koden.', 'No one has joined yet – share the code.') + '</p>';
      } else liste.innerHTML = '';
      if (haRum && jegErVaert) {
        const iGang = !!d.fase && d.fase !== 'lobby';
        vaert.innerHTML = '<div class="card" style="padding:12px 14px;text-align:left;margin:8px 0">'
          + '<b>🎮 ' + (iGang ? T('Spil i gang', 'Game in progress') : T('Vælg spil på forsiden', 'Choose a game on the home screen')) + '</b>'
          + '<p class="hint" style="text-align:left;margin:4px 0 8px">' + (iGang
            ? T('Afslut spillet for at vælge et nyt. Du kan også lukke vinduet og se spillet.', 'End the game to choose a new one. You can also close this window and see the game.')
            : T('Luk dette vindue, og tryk på et spilkort – så starter spillet på alle telefoner. Spørgsmålene går på omgang, og kun den, hvis tur det er, svarer.', 'Close this window and tap a game card – then the game starts on all phones. Questions take turns, and only the player whose turn it is answers.')) + '</p>'
          + '<div class="row" style="justify-content:flex-start">'
          + (iGang ? '<button type="button" class="btn ghost" id="rum-afslut" style="padding:8px 12px">' + T('Afslut spillet', 'End game') + '</button>' : '')
          + '<button type="button" class="btn green" id="rum-vaelg" style="padding:8px 14px">' + (iGang ? T('Luk', 'Close') : T('Luk og vælg spil', 'Close and choose a game')) + '</button>'
          + '</div></div>';
        if ($('rum-vaelg')) $('rum-vaelg').onclick = ryd;
        if ($('rum-afslut')) $('rum-afslut').onclick = () => {
          kald({ handling: 'afslut' }).catch(e => toast(e.message)).finally(() => { const sp = document.getElementById('rumspil'); if (sp) sp.style.display = 'none'; ryd(); });
        };
      } else if (haRum) {
        vaert.innerHTML = '<p class="hint" style="text-align:left;margin:6px 0">⏳ ' + T('Venter på at værten starter et spil… Du kan lukke vinduet og kigge rundt på forsiden imens.', 'Waiting for the host to start a game… You can close this window and browse the home screen meanwhile.') + '</p>';
      } else vaert.innerHTML = '';
      if (med && med.kode) {
        mig.innerHTML = '<div class="card" style="padding:12px 14px;text-align:left;margin:10px 0"><b>' + esc(med.navn) + '</b> <span class="hint">' + T('– i rum ', '– in room ') + esc(med.kode) + '</span>'
          + (!haRum ? '<div class="hint" style="margin-top:4px">' + T('Finder rummet…', 'Looking for the room…') + '</div>' : '')
          + '<div class="row" style="justify-content:flex-start;margin-top:8px">'
          + (jegErVaert ? '<button type="button" class="btn ghost" id="rum-luk" style="padding:7px 12px;font-size:13px">' + T('Luk rum', 'Close room') + '</button>' : '<button type="button" class="btn ghost" id="rum-forlad" style="padding:7px 12px;font-size:13px">' + T('Forlad rummet', 'Leave room') + '</button>')
          + '</div></div>'
          + '<details style="margin-top:6px"><summary class="hint" style="cursor:pointer">' + T('Buzzere', 'Buzzers') + '</summary>'
          + '<div class="row" style="justify-content:flex-start;margin-top:6px"><button type="button" class="rumbuzz" id="rum-buzz" style="padding:16px 12px;font-size:18px">' + T('JEG VED DET!', 'I KNOW IT!') + '</button>'
          + (jegErVaert ? '<button type="button" class="btn ghost" id="rum-ryd" style="padding:8px 12px">' + T('Ryd buzzere', 'Clear buzzers') + '</button>' : '') + '</div></details>';
        $('rum-buzz').onclick = () => {
          kald({ handling: 'buzz', kode: med.kode, navn: med.navn })
            .then(() => { biplyd(); try { navigator.vibrate && navigator.vibrate(40); } catch (e) {} })
            .catch(e => toast(e && e.message ? e.message : T('Kunne ikke sende', 'Could not send')));
        };
        if ($('rum-forlad')) $('rum-forlad').onclick = () => {
          kald({ handling: 'forlad' }).catch(() => {}).finally(() => { if (window.HSRUM) { try { window.HSRUM.forlad(); } catch (e) {} } gemMed(null); travl = false; tegn(true); });
        };
        if ($('rum-luk')) $('rum-luk').onclick = () => {
          kald({ handling: 'luk' }).catch(() => {}).finally(() => { if (window.HSRUM) { try { window.HSRUM.forlad(); } catch (e) {} } gemMed(null); ryd(); });
        };
        if ($('rum-ryd')) $('rum-ryd').onclick = () => kald({ handling: 'ryd' }).then(() => setTimeout(() => tegn(true), 200)).catch(e => toast(e.message));
      } else {
        const kn = kendteNavne();
        const navnChips = kn.length
          ? '<div class="hint" style="text-align:left;margin:8px 0 4px">' + T('Kendte personer – tryk for at vælge navn:', 'Known people – tap to choose a name:') + '</div>'
            + '<div class="row" style="justify-content:flex-start">' + kn.map(n => '<button type="button" class="btn ghost rumnavn" data-navn="' + esc(n) + '" style="padding:6px 10px;border-radius:10px;font-size:13px">' + esc(n) + '</button>').join('') + '</div>'
          : '';
        mig.innerHTML = '<div class="card" style="padding:14px;text-align:left;margin:10px 0"><b style="font-size:16px">' + T('Har du en kode? Deltag i et rum', 'Have a code? Join a room') + '</b>'
          + '<p class="hint" style="text-align:left;margin:4px 0 8px">' + T('Skriv koden fra værten og dit navn.', 'Enter the code from the host and your name.') + '</p>'
          + '<div class="row" style="justify-content:flex-start"><input class="in" id="rum-kode" maxlength="9" placeholder="' + T('Rumkode', 'Room code') + '" autocomplete="off" style="max-width:150px;text-align:center;text-transform:uppercase;font-size:17px">'
          + '<input class="in" id="rum-navn" maxlength="16" placeholder="' + T('Dit navn', 'Your name') + '" autocomplete="off" style="font-size:17px;flex:1;min-width:110px;max-width:190px">'
          + '<button type="button" class="btn" id="rum-join"' + (travl ? ' disabled' : '') + '>' + (travl ? T('Deltager…', 'Joining…') : T('Deltag', 'Join')) + '</button></div>'
          + navnChips + '</div>';
        $('rum-join').onclick = joinRum;
        if ($('rum-kode')) $('rum-kode').onkeydown = e => { if (e.key === 'Enter') joinRum(); };
        if ($('rum-navn')) $('rum-navn').onkeydown = e => { if (e.key === 'Enter') joinRum(); };
        el.querySelectorAll('.rumnavn').forEach(b => b.onclick = () => { const inp = $('rum-navn'); if (inp) { inp.value = b.dataset.navn; inp.focus(); } });
      }
    }
    $('rum-close').onclick = ryd;
    tegn(true);
    const refresh = setInterval(() => { try { if (!travl) tegn(); } catch (e) {} }, 700);
    /* Efter genstart: en gæst, der allerede var med i et rum, finder rummet igen. */
    if (online && med && med.kode && window.HSRUM && !window.HSRUM.kode && !travl) {
      travl = true; tegn(true);
      window.HSRUM.deltag(med.kode, med.navn).then(() => { travl = false; tegn(true); })
        .catch(e => { travl = false; toast(e && e.message ? e.message : T('Fandt ikke rummet', 'Room not found')); tegn(true); });
    }
  }

  /* ---------------- altid opdateret ---------------- */
  let sidste = '';
  let sidsteBuzz = 0;
  function tegnNu() {
    const d = data();
    if (!d) return;
    sidste = '';
    try { tegnSpil(d); } catch (e) {}
  }
  setInterval(() => {
    const d = data();
    if (!d) return;
    const nøgle = JSON.stringify([d.fase, d.tur, d.korrekt, d.svar, d.spillere.length, d.spil, (d.svaret || []).join(',')]);
    if (nøgle !== sidste) {
      sidste = nøgle;
      try { tegnSpil(d); } catch (e) {}
    }
    if (d.buzzere.length > sidsteBuzz) { if (sidsteBuzz) biplyd(1000); sidsteBuzz = d.buzzere.length; }
  }, 1200);

  window.hsRum = dialog;
  window.hsRumInfo = () => {
    try {
      const d = data() || {};
      return {
        med: med ? { kode: med.kode, navn: med.navn } : null,
        erVaert: erVaert(),
        iAktivtRum: !!(med && med.kode && ((d && d.kode === med.kode) || (window.HSRUM && window.HSRUM.kode))),
        kode: d.kode || (window.HSRUM && window.HSRUM.kode) || '',
      };
    } catch (e) { return null; }
  };
  window.hsRumNaeste = key => naesteRunde(key);
  const home0 = window.home;
  window.home = function () {
    const r = home0.apply(this, arguments);
    try {
      if (!med || !med.kode) return r;
      const m = document.getElementById('main');
      if (!m || document.getElementById('rumbanner')) return r;
      const en = window.HSLANG === 'en', T = (da, e) => en ? e : da;
      const d0 = data() || { spillere: [] };
      const gi = gruppeInfo();
      const online = !hass();
      const iRum = (d0 && d0.kode === med.kode) || (window.HSRUM && window.HSRUM.kode);
      const jegErVaert = online ? !!(window.HSRUM && window.HSRUM.erVaert()) : (d0 && d0.vaert === enhed);
      const antal = d0.spillere ? d0.spillere.length : 0;
      const d = document.createElement('div');
      d.id = 'rumbanner'; d.className = 'card glass';
      d.style.cssText = 'margin:0 0 14px;padding:12px 14px;display:flex;align-items:center;gap:10px;flex-wrap:wrap';
      d.innerHTML = '<b>📱 ' + T('Rum ', 'Room ') + esc(med.kode) + '</b>'
        + '<span class="hint" style="flex:1;min-width:140px;text-align:left">'
        + (gi.navn ? esc(gi.navn) + ' · ' : '') + (iRum ? antal + ' ' + T('med', 'joined') + ' · ' : '')
        + (jegErVaert ? T('Tryk på et spil nedenfor for at starte', 'Tap a game below to start') : T('Værten vælger spillet', 'The host chooses the game'))
        + '</span>'
        + '<button type="button" class="btn" id="rum-banner-open" style="padding:7px 12px;font-size:13px">' + T('Åbn rum', 'Open room') + '</button>'
        + '<button type="button" class="btn ghost" id="rum-banner-forlad" style="padding:7px 12px;font-size:13px">' + (jegErVaert ? T('Luk rum', 'Close room') : T('Forlad', 'Leave')) + '</button>';
      m.insertBefore(d, m.firstChild);
      d.querySelector('#rum-banner-open').onclick = () => dialog();
      d.querySelector('#rum-banner-forlad').onclick = () => {
        kald({ handling: jegErVaert ? 'luk' : 'forlad' }).catch(() => {}).finally(() => {
          if (window.HSRUM) { try { window.HSRUM.forlad(); } catch (e) {} }
          gemMed(null); render();
        });
      };
    } catch (e) {}
    return r;
  };
  window.hsRumKan = () => !!(window.HSRUM && window.HSRUM.kan());
})();


/* I et rum kan værten starte et spil direkte fra forsiden – alle telefoner følger med. */
(function () {
  if (!window.hsStart) return;
  const hs0 = window.hsStart;
  window.hsStart = function (id) {
    try {
      const en = window.HSLANG === 'en';
      const info = window.hsRumInfo ? window.hsRumInfo() : null;
      if (info && info.iAktivtRum) {
        const g = (window.GAMES || []).find(x => x.id === id);
        let l = [];
        try { if (g && g.key) l = pool(g.key) || []; } catch (e) {}
        const kanDeles = !!(g && g.key && g.kind !== 'mix' && g.kind !== 'menu' && l.length >= 10);
        if (info.erVaert) {
          if (kanDeles) { if (window.hsRumNaeste) window.hsRumNaeste(g.key); return; }
          toast(en ? 'This game cannot be played in the room – choose another' : 'Dette spil kan ikke spilles i rummet – vælg et andet');
          return;
        }
        toast(en ? 'The host chooses the game – feel free to browse meanwhile' : 'Værten vælger spillet – du kan kigge rundt imens');
        return;
      }
    } catch (e) {}
    return hs0.apply(this, arguments);
  };
})();
