/* Hyggespil: fælles spil fra hver sin telefon – uden Home Assistant.
 *
 * Værten har sandheden: spillerlisten, turen, spørgsmålet og pointene. De andre
 * telefoner sender handlinger og tegner den offentlige tilstand. Alt går gennem
 * ntfy.sh (en åben beskedtjeneste) i to emner pr. rum, og indholdet er krypteret
 * med rumkoden, så tjenesten kun ser volapyk.
 *
 * Der er ingen konto, ingen e-mail og ingen sporing. Kun kaldenavn og et
 * tilfældigt enheds-id forlader telefonen.
 */
(function () {
  if (window.HSRUM) return;

  /* Flere åbne beskedtjenester med samme ntfy-protokol. ntfy.sh afviser i
     perioder POST fra visse netværk, så vi prøver en stabil rækkefølge og
     falder tilbage, hvis den første ikke kan svare. Alle rum bruger samme
     valgte server, og gæsten finder den automatisk ud fra rumkoden. */
  const BASER = ['https://ntfy.mzte.de', 'https://ntfy.adminforge.de', 'https://ntfy.sh'];
  /* På en lokal udviklingsserver (tools/serve.js) bruges dens eget lille relay,
     så fælles spil kan prøves uden en ekstern tjeneste. */
  const LOKAL = /^(127\.0\.0\.1|localhost)$/.test(location.hostname) && !window.HSRUM_TVING_ONLINE;
  const ENHED = 'hs_enhed', PRIV = 'hs_privn';
  const netFejl = () => (window.HSLANG === 'en' ? 'Could not connect to the game server. Check your internet connection.' : 'Kunne ikke få forbindelse til spilserveren. Tjek din internetforbindelse.');
  const rumFejl = () => (window.HSLANG === 'en' ? 'Room not found. Check the code and try again.' : 'Fandt ikke rummet. Tjek koden, og prøv igen.');
  let enhed = '', noegle = '';
  try { enhed = localStorage.getItem(ENHED) || ''; } catch (e) {}
  if (!enhed) { enhed = 'e' + Math.random().toString(36).slice(2, 10); try { localStorage.setItem(ENHED, enhed); } catch (e) {} }
  try { noegle = localStorage.getItem(PRIV) || ''; } catch (e) {}
  if (!noegle) { noegle = 'k' + Math.random().toString(36).slice(2, 14); try { localStorage.setItem(PRIV, noegle); } catch (e) {} }

  let rum = null;          // værternes lokale sandhed
  let offentlig = null;    // seneste offentlige tilstand
  let kode = '';
  let base = '';           // valgt beskedserver (tom = lokal relay eller endnu ikke valgt)
  let wsS = null, wsA = null, hjerte = null, synkTimer = null;
  let forbindelser = [];

  /* ---------- kryptering (samme RC4 som spillet bruger til private kort) ---------- */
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
  const tilBytes = t => new TextEncoder().encode(t);
  const fraBytes = b => new TextDecoder('utf-8').decode(b);
  function krypt(obj) {
    const b = rc4('hsrum|' + kode, tilBytes(JSON.stringify(obj)));
    let s = ''; b.forEach(x => s += String.fromCharCode(x));
    return btoa(s);
  }
  function afkrypt(b64) {
    try {
      const bin = atob(b64);
      const arr = Uint8Array.from(bin, c => c.charCodeAt(0));
      return JSON.parse(fraBytes(rc4('hsrum|' + kode, arr)));
    } catch (e) { return null; }
  }
  function kryptPrivat(spiller, indhold) {
    if (!spiller || !spiller.noegle || !indhold) return '';
    const b = rc4(spiller.noegle, tilBytes(JSON.stringify(indhold)));
    let s = ''; b.forEach(x => s += String.fromCharCode(x));
    return btoa(s);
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

  const emneS = () => 'hyggespil-' + kode.toLowerCase().replace(/[^a-z0-9]/g, '') + '-s';
  const emneA = () => 'hyggespil-' + kode.toLowerCase().replace(/[^a-z0-9]/g, '') + '-a';
  const kan = () => typeof navigator === 'undefined' || navigator.onLine !== false;

  async function sendBase(b, topic, objekt) {
    const krop = krypt(objekt);
    const ctrl = typeof AbortController !== 'undefined' ? new AbortController() : null;
    const tid = ctrl ? setTimeout(() => { try { ctrl.abort(); } catch (e) {} }, 8000) : null;
    try {
      const r = await fetch(b + '/' + topic, {
        method: 'POST',
        headers: { 'Content-Type': 'text/plain; charset=utf-8', 'X-Title': 'Hyggespil' },
        body: krop,
        signal: ctrl ? ctrl.signal : undefined,
      });
      if (!r.ok) throw new Error(r.status === 429
        ? (window.HSLANG === 'en' ? 'Too many messages right now – try again in a moment.' : 'for mange beskeder lige nu – prøv igen om lidt')
        : netFejl());
    } catch (e) {
      if (e && e.name === 'AbortError') throw new Error(netFejl());
      if (e && /Failed to fetch|NetworkError|Load failed/i.test(String(e.message || ''))) throw new Error(netFejl());
      throw e;
    } finally { if (tid) clearTimeout(tid); }
  }
  async function sendLokal(topic, objekt) {
    const krop = krypt(objekt);
    const r = await fetch('/rum/pub?t=' + encodeURIComponent(topic), { method: 'POST', body: krop });
    if (!r.ok) throw new Error(window.HSLANG === 'en' ? 'Could not send to the room.' : 'Kunne ikke sende til rummet.');
  }
  async function send(topic, objekt) {
    if (LOKAL) return sendLokal(topic, objekt);
    if (!base) throw new Error(netFejl());
    return sendBase(base, topic, objekt);
  }
  /* Abonnerer på et emne hos en bestemt server og giver den rå (krypterede) tekst videre. */
  function abonnerBase(b, topic, cb, vedLuk) {
    const w = new WebSocket(b.replace(/^http/, 'ws') + '/' + topic + '/ws');
    w.onmessage = e => {
      try { const m = JSON.parse(e.data); if (m.event === 'message' && m.message) cb(m.message); } catch (err) {}
    };
    w.onclose = () => { if (vedLuk) setTimeout(vedLuk, 2000); };
    return w;
  }
  function abonnerLokal(topic, cb, vedLuk) {
    const es = new EventSource('/rum/sub?t=' + encodeURIComponent(topic));
    es.onmessage = e => cb(e.data);
    es.onerror = () => { try { es.close(); } catch (e) {} setTimeout(() => { if (vedLuk) vedLuk(); }, 2000); };
    return es;
  }
  function lukForbindelser() {
    for (const x of forbindelser) { try { x.ws && x.ws.close && x.ws.close(); } catch (e) {} }
    forbindelser = [];
  }
  function lukAlle() {
    try { wsS && wsS.close && wsS.close(); } catch (e) {}
    try { wsA && wsA.close && wsA.close(); } catch (e) {}
    wsS = wsA = null; lukForbindelser();
  }

  /* ---------- værternes spillogik (samme regler som HA-tjenesten) ---------- */
  function nulstil(valgtKode) {
    rum = {
      kode: valgtKode || (String(Math.floor(1000 + Math.random() * 9000)) + '-' +
        String.fromCharCode(65 + Math.floor(Math.random() * 26)) + String.fromCharCode(65 + Math.floor(Math.random() * 26))),
      aktiv: true, buzzere: [], spillere: [], vaert: enhed, spil: '', fase: 'lobby',
      tur: 0, spoergsmaal: null, korrekt: null, svar: null, svarer: {}, privat_raw: {},
    };
    kode = rum.kode;
  }
  const find = id => rum && rum.spillere.find(p => p.enhed === id);
  function offentliggoer() {
    const sp = rum.spillere, tur = sp.length ? rum.tur : null, afsloeret = rum.fase === 'afsloret';
    const privat = {};
    for (let i = 0; i < sp.length; i++) {
      const indhold = rum.privat_raw[String(i)];
      if (indhold) privat[String(i)] = kryptPrivat(sp[i], indhold);
    }
    return {
      kode: rum.kode, rum_aktiv: !!rum.aktiv, rum_buzzere: rum.buzzere.map(b => b.navn),
      rum_spillere: sp.map(p => ({ navn: p.navn, point: p.point || 0, enhed: p.enhed })),
      rum_tur: tur, rum_tur_navn: tur != null ? sp[tur].navn : '', rum_vaert: rum.vaert,
      rum_fase: rum.fase, rum_spil: rum.spil,
      rum_spoergsmaal: (rum.fase === 'spoergsmaal' || rum.fase === 'afsloret') ? rum.spoergsmaal : null,
      rum_korrekt: afsloeret ? rum.korrekt : null,
      rum_svar: afsloeret ? rum.svar : null,
      rum_svarer: afsloeret ? (rum.svarer || {}) : {},
      rum_svaret: Object.keys(rum.svarer || {}).filter(k => rum.spillere[Number(k)]).map(Number),
      rum_privat: privat,
    };
  }
  function publicer() {
    if (!rum || !kode) return Promise.resolve();
    const d = offentliggoer();
    offentlig = d;
    return send(emneS(), d);
  }

  function afsloerGaet() {
    if (!rum || rum.fase !== 'spoergsmaal' || !rum.spoergsmaal || rum.spoergsmaal.slags !== 'gaet') return;
    const facit = Number(String(rum.korrekt == null ? '' : rum.korrekt).replace(',', '.'));
    const svarer = rum.svarer || {};
    if (isFinite(facit)) {
      const gyldige = Object.keys(svarer).map(k => ({ i: Number(k), v: Number(String(svarer[k]).replace(',', '.')) }))
        .filter(x => x.i >= 0 && x.i < rum.spillere.length && isFinite(x.v));
      if (gyldige.length) {
        const mindst = Math.min(...gyldige.map(x => Math.abs(x.v - facit)));
        gyldige.forEach(x => { if (Math.abs(Math.abs(x.v - facit) - mindst) < 1e-9) rum.spillere[x.i].point = (rum.spillere[x.i].point || 0) + 1; });
      }
    }
    rum.fase = 'afsloret';
  }
  function anvend(a) {
    if (!rum) return;
    const navn = String(a.navn || '').slice(0, 24);
    switch (a.handling) {
      case 'deltag': {
        if (!rum.aktiv || !a.enhed || !navn) break;
        if (!find(a.enhed) && rum.spillere.length < 8) {
          const brugte = new Set(rum.spillere.map(p => p.navn));
          let unikt = navn, n = 2;
          while (brugte.has(unikt)) unikt = navn + ' ' + n++;
          rum.spillere.push({ enhed: a.enhed, navn: unikt, point: 0, noegle: String(a.noegle || '').slice(0, 64) });
        }
        break;
      }
      case 'forlad':
        rum.spillere = rum.spillere.filter(p => p.enhed !== a.enhed);
        if (rum.tur >= rum.spillere.length) rum.tur = 0;
        break;
      case 'buzz':
        if (!navn || rum.buzzere.some(b => b.navn === navn)) break;
        rum.buzzere.push({ navn, tid: new Date().toISOString() });
        rum.buzzere = rum.buzzere.slice(-12);
        break;
      case 'ryd': rum.buzzere = []; break;
      case 'luk': rum = null; return;
      case 'start':
        if (!rum.spillere.length || (rum.vaert && a.enhed !== rum.vaert)) break;
        rum.spil = String(a.spil || '');
        rum.fase = 'spoergsmaal'; rum.tur = 0;
        rum.spoergsmaal = a.spoergsmaal || null;
        rum.korrekt = a.korrekt; rum.svar = null; rum.svarer = {};
        rum.privat_raw = a.privat || {};
        rum.spillere.forEach(p => { p.point = 0; });
        break;
      case 'svar': {
        if (rum.fase !== 'spoergsmaal' || !rum.spillere.length) break;
        if (rum.spoergsmaal && rum.spoergsmaal.slags === 'gaet') {
          const idx = rum.spillere.findIndex(p => p.enhed === a.enhed);
          if (idx < 0) break;
          const valg = a.svar == null ? '' : String(a.svar).trim();
          if (!valg) break;
          rum.svarer = rum.svarer || {};
          if (rum.svarer[idx] == null) rum.svarer[idx] = valg;
          if (rum.spillere.every((_, i) => rum.svarer[i] != null && String(rum.svarer[i]).trim() !== '')) afsloerGaet();
          break;
        }
        const aktiv = rum.spillere[rum.tur];
        if (!aktiv || aktiv.enhed !== a.enhed) break;
        if (rum.spoergsmaal && rum.spoergsmaal.slags === 'svar') {
          const svar = a.svar == null ? '' : String(a.svar);
          rum.svar = svar.trim() ? svar : null;
          if (svar.trim() && svarErRigtig(svar, rum.korrekt)) aktiv.point = (aktiv.point || 0) + 1;
        } else {
          rum.svar = a.svar;
          if (a.svar != null && Number(a.svar) === Number(rum.korrekt)) aktiv.point = (aktiv.point || 0) + 1;
        }
        rum.fase = 'afsloret';
        break;
      }
      case 'afsloer':
        if ((!rum.vaert || a.enhed === rum.vaert) && rum.spoergsmaal && rum.spoergsmaal.slags === 'gaet') afsloerGaet();
        break;
      case 'naeste':
        if (!rum.spillere.length || (rum.vaert && a.enhed !== rum.vaert)) break;
        rum.tur = (rum.tur + 1) % rum.spillere.length;
        rum.spil = String(a.spil || rum.spil || '');
        rum.fase = 'spoergsmaal';
        rum.spoergsmaal = a.spoergsmaal || rum.spoergsmaal;
        rum.korrekt = a.korrekt; rum.svar = null; rum.svarer = {};
        rum.privat_raw = a.privat || {};
        break;
      case 'giv': {
        if (!rum.spillere.length || (rum.vaert && a.enhed !== rum.vaert)) break;
        const idx = a.spiller == null ? rum.tur : Number(a.spiller);
        if (idx >= 0 && idx < rum.spillere.length) rum.spillere[idx].point = (rum.spillere[idx].point || 0) + 1;
        break;
      }
      case 'afslut':
        rum.fase = 'lobby'; rum.spoergsmaal = null; rum.korrekt = null; rum.svar = null; rum.svarer = {};
        rum.spil = ''; rum.privat_raw = {};
        break;
      default: break;
    }
  }

  /* ---------- lytning ---------- */
  function stopSynk() { if (synkTimer) { clearInterval(synkTimer); synkTimer = null; } }
  function synk() {
    if (!kode) return Promise.resolve();
    const besked = { kode, enhed, handling: 'sync' };
    if (LOKAL) return sendLokal(emneA(), besked).catch(() => {});
    if (!base) return Promise.resolve();
    return sendBase(base, emneA(), besked).catch(() => {});
  }
  let synkLytter = false;
  function startSynk() {
    stopSynk();
    if (synkLytter) return;
    synkLytter = true;
    try {
      document.addEventListener('visibilitychange', () => { if (!document.hidden && kode) synk(); });
    } catch (e) {}
  }
  function lytStateLokal() {
    if (wsS || !kode) return;
    wsS = abonnerLokal(emneS(), tekst => {
      const d = afkrypt(tekst);
      if (d && d.kode === kode) offentlig = d;
    }, () => { wsS = null; if (kode && !rum) lytStateLokal(); });
  }
  function lytStateBase() {
    if (wsS || !kode || !base || LOKAL) return;
    wsS = abonnerBase(base, emneS(), tekst => {
      const d = afkrypt(tekst);
      if (d && d.kode === kode) offentlig = d;
    }, () => { wsS = null; if (kode && !rum && base) setTimeout(() => { if (kode && !rum && base && !wsS) lytStateBase(); }, 1500); });
  }
  function lytAktioner() {
    if (wsA || !kode) return;
    if (LOKAL) {
      wsA = abonnerLokal(emneA(), tekst => {
        const a = afkrypt(tekst);
        if (!a || a.kode !== kode) return;
        if (a.handling === 'sync') { publicer().catch(() => {}); return; }
        anvend(a);
        publicer().catch(() => {});
      }, () => { wsA = null; if (rum) lytAktioner(); });
      return;
    }
    if (!base) return;
    wsA = abonnerBase(base, emneA(), tekst => {
      const a = afkrypt(tekst);
      if (!a || a.kode !== kode) return;
      if (a.handling === 'sync') { publicer().catch(() => {}); return; }
      anvend(a);
      publicer().catch(() => {});
    }, () => { wsA = null; if (rum && kode && base) setTimeout(() => { if (rum && kode && base && !wsA) lytAktioner(); }, 1500); });
  }
  function startHjerte() {
    if (hjerte) return;
    hjerte = setInterval(() => { if (rum) publicer().catch(() => {}); }, 60000);
  }

  /* ---------- offentligt API til rum.js ---------- */
  function kald(data) {
    if (!kan()) return Promise.reject(new Error(window.HSLANG === 'en' ? 'No internet connection' : 'der er ingen internetforbindelse'));
    const besked = Object.assign({ kode, enhed, noegle }, data);
    if (rum) {
      anvend(Object.assign({ enhed, noegle }, data));
      return publicer().catch(() => { throw new Error(netFejl()); });
    }
    if (!kode) return Promise.reject(new Error(window.HSLANG === 'en' ? 'Create or join a room first' : 'opret eller deltag i et rum først'));
    if (LOKAL) return sendLokal(emneA(), besked).catch(() => { throw new Error(window.HSLANG === 'en' ? 'Could not send to the room.' : 'Kunne ikke sende til rummet.'); });
    if (base) return sendBase(base, emneA(), besked).catch(() => { throw new Error(netFejl()); });
    return Promise.allSettled(BASER.map(b => sendBase(b, emneA(), besked))).then(rs => {
      if (rs.some(r => r.status === 'fulfilled')) return;
      throw new Error(netFejl());
    });
  }
  function data() { return offentlig; }

  async function opret(valgtKode) {
    lukAlle();
    if (hjerte) { clearInterval(hjerte); hjerte = null; }
    stopSynk();
    nulstil(valgtKode);
    base = '';
    const d = offentliggoer();
    if (LOKAL) {
      offentlig = d; lytAktioner(); startHjerte();
      try { await sendLokal(emneS(), d); } catch (e) { rum = null; kode = ''; offentlig = null; throw e; }
      return;
    }
    let sidsteFejl = null, valgt = '';
    for (const b of BASER) {
      try { await sendBase(b, emneS(), d); valgt = b; break; }
      catch (e) { sidsteFejl = e; }
    }
    if (!valgt) {
      rum = null; kode = ''; offentlig = null; base = '';
      throw new Error(sidsteFejl && sidsteFejl.message && !/Failed to fetch/i.test(sidsteFejl.message) ? sidsteFejl.message : netFejl());
    }
    base = valgt; offentlig = d; lytAktioner(); startHjerte();
  }

  async function deltag(valgtKode, navn) {
    if (rum) { kode = rum.kode; return kald({ handling: 'deltag', navn }); }
    const nyKode = String(valgtKode || '').trim().toUpperCase();
    if (nyKode !== kode) { kode = nyKode; offentlig = null; base = ''; lukAlle(); }
    if (LOKAL) {
      lytStateLokal(); startSynk();
      await kald({ handling: 'deltag', navn });
      return synk();
    }
    return new Promise((resolve, reject) => {
      let færdig = false, sendtOk = 0, sendtFærdig = 0;
      const givOp = fejl => {
        if (færdig) return;
        færdig = true; clearTimeout(timer);
        lukForbindelser(); wsS = null; base = ''; offentlig = null; kode = '';
        reject(new Error(fejl));
      };
      const timer = setTimeout(() => givOp(sendtFærdig >= BASER.length && sendtOk === 0 ? netFejl() : rumFejl()), 10000);
      const vælg = (b, d, ws) => {
        if (færdig) return;
        færdig = true; clearTimeout(timer);
        base = b; offentlig = d; wsS = ws;
        for (const x of forbindelser) { if (x.ws !== ws) { try { x.ws.close(); } catch (e) {} } }
        forbindelser = [];
        resolve(d);
      };
      for (const b of BASER) {
        const ws = abonnerBase(b, emneS(), tekst => {
          let d = null; try { d = afkrypt(tekst); } catch (e) {}
          if (!d || d.kode !== kode) return;
          if (!færdig) vælg(b, d, ws);
          else if (base === b) offentlig = d;
        }, () => {
          if (base === b && kode && !rum) {
            wsS = null;
            setTimeout(() => { if (kode && !rum && base && !wsS) lytStateBase(); }, 1500);
          }
        });
        forbindelser.push({ base: b, ws });
      }
      for (const b of BASER) {
        sendBase(b, emneA(), { kode, enhed, noegle, handling: 'deltag', navn })
          .then(() => { sendtOk++; })
          .catch(() => {})
          .finally(() => {
            sendtFærdig++;
            if (!færdig && sendtFærdig >= BASER.length && sendtOk === 0) givOp(netFejl());
          });
      }
    });
  }

  function forlad() {
    const k = kode;
    lukAlle();
    if (hjerte) { clearInterval(hjerte); hjerte = null; }
    stopSynk();
    rum = null; offentlig = null; kode = ''; base = '';
    return k;
  }

  window.HSRUM = {
    kan, kald, data,
    get enhed() { return enhed; },
    get kode() { return kode; },
    get base() { return base; },
    erVaert() { return !!rum && rum.vaert === enhed; },
    opret, deltag, forlad,
    sync() { return synk(); },
  };
})();
