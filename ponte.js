// ponte.js: sostituto di google.script per la versione dell'app servita fuori da Apps Script (GitHub Pages, APK).
// Index.html usa google.script.run / history / url; qui le stesse chiamate passano dal progetto "ponte"
// (POST text/plain con { fn, args, chiave }, risposta { ok, r } oppure { ok:false, errore }).
// Dentro Apps Script google.script esiste gia': questo file non fa nulla.
// Indirizzo del ponte e chiave NON sono nel codice: li inserisce l'utente nella schermata di collegamento
// e restano solo nel localStorage del dispositivo (stesse chiavi di collegamento.html).
(function () {
  'use strict';
  if (window.google && window.google.script) return;

  const K_URL = 'ba_ponte_url', K_CHIAVE = 'ba_ponte_chiave';
  // indirizzo di un deployment App web: https://script.google.com/macros/s/<ID>/exec
  const RE_URL = /^https:\/\/script\.google\.com\/macros\/s\/[A-Za-z0-9_-]+\/exec$/;
  const ATTESA = 60000, ATTESA_LUNGA = 300000;
  // Funzioni che possono durare a lungo (PDF, ricerca doppioni, caricamento di immagini e GIF su Drive, sincronizzazione).
  // Per le scritture un limite breve sarebbe pericoloso: l'app direbbe "non riuscito" mentre il server sta ancora salvando.
  const LENTE = new Set(['trainingPdf', 'findDuplicates', 'addExercise', 'replaceExercise', 'duplicateExercise',
    'sincronizzaDaApp', 'esportaPerApp']);
  const MSG_RETE = 'Connessione al server non riuscita. Controlla la rete e riprova.';
  const MSG_TEMPO = 'Il server non ha risposto in tempo. Se stavi salvando, controlla l\'archivio prima di riprovare.';
  const MSG_RISPOSTA = 'Risposta del server non valida. Riprova tra poco.';
  const DA_COLLEGARE = new Set(['Chiave non valida.', 'Collegamento non attivo.']);

  function leggi(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function scrivi(k, v) { try { localStorage.setItem(k, v); return true; } catch (e) { return false; } }
  function togli(k) { try { localStorage.removeItem(k); } catch (e) { /* memoria non disponibile */ } }

  let url = leggi(K_URL), chiave = leggi(K_CHIAVE);
  if (url && !RE_URL.test(url)) url = null;
  // fermo = nessuna chiamata parte finche' il collegamento non e' fatto (le chiamate restano in attesa)
  let fermo = !(url && chiave);
  const sospese = [];   // chiamate arrivate mentre l'app era ferma: ripartono se il collegamento si rifa' senza ricaricare

  // ------------------------------------------------------------------ chiamata al ponte
  function posta(fn, args, u, k) {
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    let scaduto = false;
    const timer = setTimeout(() => { scaduto = true; if (ctl) ctl.abort(); }, LENTE.has(fn) ? ATTESA_LUNGA : ATTESA);
    // Solo Content-Type text/plain: richiesta "semplice" per CORS, senza richiesta preliminare (OPTIONS)
    // che Apps Script non gestisce. Apps Script risponde con un reindirizzamento a script.googleusercontent.com.
    return fetch(u, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' },
      body: JSON.stringify({ fn, args, chiave: k }), redirect: 'follow', signal: ctl ? ctl.signal : undefined })
      .then(res => res.text(), () => { throw new Error(scaduto ? MSG_TEMPO : MSG_RETE); })
      .then(testo => {
        let q = null;
        try { q = JSON.parse(testo); } catch (e) { q = null; }
        if (!q || typeof q !== 'object' || Array.isArray(q)) throw new Error(MSG_RISPOSTA);
        return q;
      }, e => { throw (e && (e.message === MSG_TEMPO || e.message === MSG_RETE)) ? e : new Error(scaduto ? MSG_TEMPO : MSG_RETE); })
      .finally(() => clearTimeout(timer));
  }

  // ------------------------------------------------------------------ consultazione offline
  // Letture: prima la rete; a ogni risposta riuscita il risultato si salva sul dispositivo (Cache API, cache
  // CACHE_DATI, chiave sintetica di questo sito = funzione + argomenti; mai indirizzo del ponte o chiave).
  // La copia salvata si usa solo senza rete (navigator.onLine falso, oppure MSG_RETE / MSG_TEMPO).
  // Scritture: senza rete nessuna chiamata (la coda delle modifiche offline non c'e' ancora).
  // Nomi delle cache uguali a quelli di sw.js, che non le cancella agli aggiornamenti.
  const LETTURE = new Set(['getConfig', 'getExercises', 'getDiagram', 'getVarDiagram', 'getSedute']);
  const SOLO_RETE = new Set(['ping', 'checkSimilar', 'findDuplicates', 'trainingPdf', 'esportaPerApp']);   // letture non salvate
  const CACHE_DATI = 'basket-archive-dati', CACHE_IMG = 'basket-archive-img-v1';
  const MSG_NON_SALVATI = 'Sei offline e questi dati non sono ancora stati salvati su questo dispositivo: aprili una volta con la rete.';
  const MSG_SCRITTURA = 'Sei offline: per ora creare e modificare richiede la rete.';
  const MSG_SOLO_RETE = 'Sei offline: questa funzione richiede la rete.';
  const MSG_AVVISO = 'Offline: stai vedendo i dati salvati';
  const MSG_AVVISO_SERVER = 'Server non raggiungibile: stai vedendo i dati salvati';   // rete presente, ponte no
  const MSG_AGGIORNA = 'Dati salvati, aggiornamento in corso…';
  const MSG_NUOVI = 'Ci sono dati nuovi: tocca per aggiornare';
  const MSG_NUOVI_LAVORO = 'Ci sono dati nuovi: salva o chiudi il lavoro aperto, poi tocca qui';
  // APERTURA RAPIDA: elenchi e impostazioni. Se il ponte non risponde entro PRESTO ms e c'e' una copia salvata,
  // si mostra la copia (avviso MSG_AGGIORNA) e la risposta vera, quando arriva, si salva per la volta dopo;
  // se e' diversa da quella mostrata l'avviso diventa MSG_NUOVI (tocco = ricarica la pagina, mai con lavoro aperto).
  // Diagrammi (getDiagram, getVarDiagram) esclusi: servono per modificare e devono essere quelli del foglio.
  // Solo alla prima chiamata di ogni funzione e argomenti nella pagina, e mai dopo che e' partita una scrittura
  // (anche se non riuscita o scaduta: potrebbe essere arrivata al server): dopo un salvataggio, una duplicazione
  // o un'eliminazione l'elenco deve arrivare dal foglio, non da una copia di prima.
  const RAPIDE = new Set(['getConfig', 'getExercises']);
  const PRESTO = 4000;
  let scritto = false;
  const giaRapide = new Set();
  const conCache = typeof caches !== 'undefined';   // Cache API: solo su https (GitHub Pages) o localhost (APK)
  const senzaRete = () => navigator.onLine === false;
  // epoca: cresce a ogni "Scollega"; i salvataggi partiti prima non scrivono piu'
  let epoca = 0, codaDati = Promise.resolve();

  function chiaveDati(fn, args) {
    try { return new URL('__dati/' + encodeURIComponent(fn) + '?a=' + encodeURIComponent(JSON.stringify(args || [])), location.href).href; }
    catch (e) { return ''; }
  }
  // salvataggi in fila: una risposta arrivata prima non sovrascrive una piu' recente
  function salvaDati(fn, args, r, ep) {
    const k = conCache ? chiaveDati(fn, args) : '';
    if (!k) return;
    let corpo;
    try { corpo = JSON.stringify({ r }); } catch (e) { return; }
    codaDati = codaDati.then(() => ep !== epoca ? null : caches.open(CACHE_DATI)
      .then(c => c.put(k, new Response(corpo, { headers: { 'Content-Type': 'application/json' } }))))
      .catch(e => console.warn('Dati non salvati su questo dispositivo:', e));
  }
  // risultato salvato come { r }, oppure undefined se manca
  function leggiDati(fn, args) {
    const k = conCache ? chiaveDati(fn, args) : '';
    if (!k) return Promise.resolve(undefined);
    return caches.open(CACHE_DATI).then(c => c.match(k)).then(m => m ? m.json() : undefined)
      .then(x => x && typeof x === 'object' ? x : undefined, () => undefined);
  }
  function daSalvati(fn, args, errore) {
    return leggiDati(fn, args).then(x => {
      if (x) { avvisoOffline(true); return x.r; }
      throw (errore && !senzaRete()) ? errore : new Error(MSG_NON_SALVATI);
    });
  }
  // cancella dati e immagini salvati ("Scollega"): dopo le scritture gia' in fila
  function cancellaSalvati() {
    epoca++;
    inAttesa = 0; nuovi = false; disegnaAvviso();   // copie e dati nuovi di prima non contano piu'
    codaImg.length = 0; visteImg.clear();
    if (!conCache) return Promise.resolve();
    codaDati = codaDati.then(() => Promise.all([caches.delete(CACHE_DATI), caches.delete(CACHE_IMG)]))
      .catch(e => console.warn('Dati salvati non cancellati:', e));
    return codaDati;
  }

  // Avviso discreto in basso, non blocca i tocchi. Regione live gia' presente e vuota: il testo arriva dopo,
  // cosi' i lettori di schermo lo annunciano. Sparisce alla prima chiamata riuscita in rete.
  // Il testo dipende da navigator.onLine e si aggiorna agli eventi online/offline.
  const STILE_AVVISO = '#ba-offline{position:fixed;left:50%;bottom:calc(12px + env(safe-area-inset-bottom,0px));transform:translateX(-50%);z-index:2147483000;max-width:calc(100% - 24px);padding:6px 12px;border:2px solid var(--wood,#c2410c);border-radius:4px;background:var(--card,#fff);color:var(--ink,#1a1410);font-weight:600;font-size:.9rem;line-height:1.3;text-align:center;pointer-events:none;box-shadow:0 1px 4px rgba(0,0,0,.15)}'
    + '#ba-offline:empty{padding:0;border:0;box-shadow:none}'
    + '#ba-offline button{min-height:32px;margin:0;padding:2px 4px;border:0;background:none;color:inherit;font:inherit;text-decoration:underline;cursor:pointer}'
    + '#ba-offline button:focus-visible{outline:3px solid var(--wood,#c2410c);outline-offset:2px}';
  // nuovi = arrivati dal ponte dati diversi da quelli mostrati (resta fino al tocco); inAttesa = copie rapide
  // mostrate la cui risposta vera non e' ancora arrivata
  let inSalvati = false, avviso = null, nuovi = false, inAttesa = 0;
  function avvisoOffline(si) {
    inSalvati = si;
    disegnaAvviso();
  }
  function testoAvviso() {
    if (nuovi) return lavoroAperto() ? MSG_NUOVI_LAVORO : MSG_NUOVI;
    if (inSalvati) return senzaRete() ? MSG_AVVISO : MSG_AVVISO_SERVER;
    return inAttesa > 0 ? MSG_AGGIORNA : '';
  }
  function tocco() {
    if (!nuovi) return;
    if (lavoroAperto()) { disegnaAvviso(); return; }   // il lavoro aperto non si perde: prima va salvato o chiuso
    location.reload();
  }
  function disegnaAvviso() {
    if (!avviso) {
      if (!testoAvviso()) return;
      if (!document.body) { document.addEventListener('DOMContentLoaded', disegnaAvviso, { once: true }); return; }
      if (!document.getElementById('ba-offline-stile')) { const s = el('style', { id: 'ba-offline-stile' }); s.textContent = STILE_AVVISO; document.head.appendChild(s); }
      avviso = el('div', { id: 'ba-offline', role: 'status', 'aria-live': 'polite' });
      document.body.appendChild(avviso);
      setTimeout(disegnaAvviso, 100);
      return;
    }
    const t = testoAvviso(), pulsante = avviso.querySelector('button');
    // stesso testo e stessa forma: non si riscrive (niente annunci ripetuti)
    if (avviso.textContent !== t || !!pulsante !== nuovi) {
      // solo l'avviso dei dati nuovi si tocca: e' un pulsante vero (tastiera e lettori di schermo);
      // gli altri lasciano passare i tocchi alla pagina
      avviso.textContent = '';
      if (nuovi) { const b = el('button', { type: 'button' }, t); b.addEventListener('click', tocco); avviso.appendChild(b); }
      else avviso.textContent = t;
    }
    avviso.style.pointerEvents = nuovi ? 'auto' : '';
  }
  window.addEventListener('online', () => { if (avviso) disegnaAvviso(); });
  window.addEventListener('offline', () => { if (avviso) disegnaAvviso(); });

  // Precaricamento delle immagini statiche (campo Immagine e immagini delle variabili: img, dimg) dopo una
  // lista arrivata dalla rete: miniatura da 1000 (thumb() predefinito di Index.html), 3 alla volta, qualche
  // secondo dopo e a pagina ferma. La richiesta passa dal service worker, che la salva in CACHE_IMG.
  // GIF, video e file JSON dei diagrammi no: le GIF si salvano solo quando si guardano.
  const RE_ID = /[-\w]{25,}/;   // come thumb() in Index.html
  const codaImg = [], visteImg = new Set();
  let attiviImg = 0;
  function idImmagini(lista) {
    const ids = new Set();
    const metti = v => { const m = String(v == null ? '' : v).match(RE_ID); if (m) ids.add(m[0]); };
    (Array.isArray(lista) ? lista : []).forEach(d => {
      if (!d || typeof d !== 'object') return;
      String(d['Immagine'] == null ? '' : d['Immagine']).split(/\s+/).forEach(metti);
      let vv = d['Variabili'];
      if (typeof vv === 'string') { try { vv = JSON.parse(vv || '[]'); } catch (e) { vv = []; } }
      if (Array.isArray(vv)) vv.forEach(v => { if (v && typeof v === 'object') [].concat(v.img || [], v.dimg || []).forEach(metti); });
    });
    return [...ids];
  }
  function programmaPrecarico(lista, ep) {
    if (!conCache || !navigator.serviceWorker || !navigator.serviceWorker.controller) return;   // senza service worker non si salverebbe
    const ids = idImmagini(lista).filter(id => !visteImg.has(id));
    if (!ids.length) return;
    ids.forEach(id => visteImg.add(id));
    setTimeout(() => {
      if (ep !== epoca) return;
      codaImg.push(...ids);
      if (typeof requestIdleCallback === 'function') requestIdleCallback(avantiImg, { timeout: 10000 }); else avantiImg();
    }, 3000);
  }
  function avantiImg() {
    while (attiviImg < 3 && codaImg.length) {
      if (senzaRete()) { codaImg.splice(0).forEach(id => visteImg.delete(id)); return; }   // si riprova alla prossima lista
      const id = codaImg.shift(), u = 'https://drive.google.com/thumbnail?id=' + id + '&sz=w1000';
      attiviImg++;
      caches.open(CACHE_IMG).then(c => c.match(u))
        .then(m => m || fetch(u, { mode: 'no-cors', credentials: 'include' }))
        .catch(() => { visteImg.delete(id); })
        .finally(() => { attiviImg--; avantiImg(); });
    }
  }

  // Finche' la chiave non e' confermata da una risposta del ponte, parte una chiamata alla volta:
  // con una chiave revocata si consuma un solo tentativo (il ponte blocca tutto dopo 10 chiavi sbagliate).
  let verificata = false, inProva = null;
  function chiama(fn, args) {
    if (fermo) return new Promise((ok, ko) => { sospese.push({ fn, args, ok, ko }); });
    // senza rete non si aspetta il ponte (e non si consuma un tentativo di chiave)
    if (senzaRete()) return LETTURE.has(fn) ? daSalvati(fn, args, null) : Promise.reject(new Error(SOLO_RETE.has(fn) ? MSG_SOLO_RETE : MSG_SCRITTURA));
    if (!verificata && inProva) { const dopo = () => chiama(fn, args); return inProva.then(dopo, dopo); }
    if (!LETTURE.has(fn) && !SOLO_RETE.has(fn) && fn !== 'ping') scritto = true;   // da qui niente copie rapide
    const ep = epoca;
    const p = posta(fn, args, url, chiave).then(q => {
      const err = String(q.errore || 'Errore del server.');
      if (q.ok === true || !DA_COLLEGARE.has(err)) verificata = true;   // il ponte ha accettato la chiave
      if (q.ok === true) {
        avvisoOffline(false);
        if (LETTURE.has(fn) && ep === epoca) salvaDati(fn, args, q.r, ep);
        if (fn === 'getExercises' && ep === epoca) programmaPrecarico(q.r, ep);
        return q.r;
      }
      if (DA_COLLEGARE.has(err)) {
        // chiave revocata o ponte senza chiave: si ferma tutto e si chiede il collegamento;
        // la chiamata resta in attesa e riparte con la chiave nuova (il ponte non ha eseguito nulla)
        fermo = true; verificata = false;
        mostraCollegamento(err === 'Collegamento non attivo.'
          ? 'Il ponte non ha ancora una chiave (esegui creaChiaveApp nel progetto del ponte), poi inseriscila qui.'
          : 'La chiave salvata su questo dispositivo non è più valida: inserisci quella nuova.');
        return new Promise((ok, ko) => { sospese.push({ fn, args, ok, ko }); });
      }
      throw new Error(err);
    }, e => {
      // rete assente o server muto: per le letture la copia salvata, se c'e'
      if (LETTURE.has(fn) && e && (e.message === MSG_RETE || e.message === MSG_TEMPO)) return daSalvati(fn, args, e);
      throw e;
    });
    if (!verificata) { inProva = p; const fine = () => { if (inProva === p) inProva = null; }; p.then(fine, fine); }
    const kr = fn + '|' + JSON.stringify(args || []);
    if (!RAPIDE.has(fn) || !conCache || scritto || giaRapide.has(kr)) return p;
    giaRapide.add(kr);
    return rapida(fn, args, p, ep);
  }
  // p = chiamata al ponte gia' partita. Prima risposta tra p e la copia salvata dopo PRESTO ms (senza copia si aspetta p).
  function rapida(fn, args, p, ep) {
    return new Promise((ok, ko) => {
      let fatto = false, mostrata = null;
      const t = setTimeout(() => {
        leggiDati(fn, args).then(x => {
          if (fatto || !x || ep !== epoca) return;
          fatto = true;
          try { mostrata = JSON.stringify(x.r); } catch (e) { mostrata = null; }
          inAttesa++; disegnaAvviso();
          ok(x.r);
        });
      }, PRESTO);
      const dopo = r => {
        if (ep !== epoca) return;   // dopo "Scollega": contatore gia' azzerato, dati cancellati
        inAttesa--;
        let diversi = false;
        try { diversi = mostrata !== JSON.stringify(r); } catch (e) { diversi = true; }
        if (diversi) nuovi = true;
        disegnaAvviso();
      };
      p.then(r => {
        clearTimeout(t);
        if (!fatto) { fatto = true; ok(r); } else dopo(r);
      }, e => {
        clearTimeout(t);
        if (!fatto) { fatto = true; ko(e); } else if (ep === epoca) { inAttesa--; avvisoOffline(true); }   // copia gia' mostrata: resta, con l'avviso del server non raggiungibile
      });
    });
  }

  // ------------------------------------------------------------------ google.script.run
  // Ogni with...() restituisce un nuovo oggetto, come le catene d'uso di Index.html:
  // google.script.run.withSuccessHandler(ok).withFailureHandler(ko)[fn](...args)
  const NON_FUNZIONI = new Set(['then', 'catch', 'finally', 'constructor', 'toJSON', 'valueOf', 'toString']);
  function corridore(ok, ko, uo) {
    const base = {
      withSuccessHandler: f => corridore(f, ko, uo),
      withFailureHandler: f => corridore(ok, f, uo),
      withUserObject: o => corridore(ok, ko, o)
    };
    return new Proxy(base, {
      get(t, nome) {
        if (typeof nome !== 'string') return undefined;
        if (Object.prototype.hasOwnProperty.call(t, nome)) return t[nome];
        if (NON_FUNZIONI.has(nome)) return undefined;   // evita che l'oggetto sembri una Promise
        // qualunque altro nome = funzione del server (se non e' ammessa risponde il ponte: "Funzione non ammessa.")
        return (...args) => {
          chiama(nome, args).then(r => { if (ok) ok(r, uo); },
            e => { if (ko) ko(e instanceof Error ? e : new Error(String(e)), uo); else console.error(e); });
        };
      }
    });
  }

  // ------------------------------------------------------------------ google.script.history / url
  // Apps Script passa l'hash SENZA '#'; route() in Index.html toglie comunque un eventuale '#'.
  const hashOra = () => String(location.hash || '').replace(/^#/, '');
  const gestori = [];
  let ultimo = hashOra();
  function avvisa() {
    const h = hashOra();
    if (h === ultimo) return;   // popstate e hashchange possono arrivare insieme per lo stesso cambio
    ultimo = h;
    const ev = { state: history.state, location: { hash: h, parameter: {}, parameters: {} } };
    gestori.forEach(f => { try { f(ev); } catch (e) { console.error(e); } });
  }
  window.addEventListener('popstate', avvisa);
  window.addEventListener('hashchange', avvisa);
  const storia = {
    // come in Apps Script, push non richiama il gestore dei cambi (pushState non genera popstate/hashchange)
    push(state, params, hash) {
      const h = String(hash == null ? '' : hash).replace(/^#/, '');
      ultimo = h;
      try { history.pushState(state == null ? null : state, '', h ? '#' + h : location.pathname + location.search); }
      catch (e) { location.hash = h; }
    },
    replace(state, params, hash) {
      const h = String(hash == null ? '' : hash).replace(/^#/, '');
      ultimo = h;
      try { history.replaceState(state == null ? null : state, '', h ? '#' + h : location.pathname + location.search); }
      catch (e) { location.replace('#' + h); }
    },
    setChangeHandler(f) { if (typeof f === 'function') gestori.push(f); }
  };
  const indirizzo = {
    getLocation(cb) {
      const h = hashOra();
      setTimeout(() => cb({ hash: h, parameter: {}, parameters: {} }), 0);   // in Apps Script la risposta arriva dopo
    }
  };

  window.google = window.google || {};
  window.google.script = { run: corridore(null, null, undefined), history: storia, url: indirizzo, host: {} };

  // ------------------------------------------------------------------ schermata di collegamento
  // Lavoro non salvato aperto (modulo o Drawing tool): in quel caso non si ricarica la pagina.
  const lavoroAperto = () => !!document.querySelector('main#app form, main#app .cr');
  window.baLavoroAperto = lavoroAperto;

  const STILE = [
    '#ba-ponte{position:fixed;inset:0;width:100%;height:100%;max-width:none;max-height:none;margin:0;padding:0;border:0;border-radius:0;background:var(--paper,#f4efe6);color:var(--ink,#1a1410);overflow:auto}',
    '#ba-ponte::backdrop{background:var(--paper,#f4efe6)}',
    '#ba-ponte .bp-in{max-width:560px;margin:0 auto;padding:calc(16px + env(safe-area-inset-top,0px)) 16px calc(32px + env(safe-area-inset-bottom,0px))}',
    '#ba-ponte h1{margin:8px 0 18px;font-family:var(--fcond,"Arial Narrow",sans-serif);font-size:clamp(2rem,8vw,2.6rem);line-height:1;font-weight:800;letter-spacing:.02em;text-transform:uppercase}',
    '#ba-ponte h1 span{color:var(--wood,#c2410c)}',
    '#ba-ponte h1::after{content:"";display:block;height:6px;margin:12px 0 0;background:repeating-linear-gradient(90deg,#c99a63 0 24px,#b9864f 24px 48px)}',
    '#ba-ponte form{display:block;max-width:none;background:var(--card,#fff);border:2px solid var(--line,#e2d6c4);border-radius:4px;padding:14px}',
    '#ba-ponte .bp-et{display:block;font-weight:700;margin:0 0 6px}',
    '#ba-ponte .bp-nota{margin:4px 0 14px;color:var(--mute,#6b5d4f);font-size:.9rem;white-space:normal}',
    '#ba-ponte input{width:100%;min-height:44px;padding:8px 10px;border:2px solid var(--line,#e2d6c4);border-radius:4px;background:var(--paper,#f4efe6);color:var(--ink,#1a1410);font:inherit}',
    '#ba-ponte .bp-riga{display:flex;gap:8px;align-items:center}',
    '#ba-ponte .bp-riga input{flex:1;min-width:0}',
    '#ba-ponte button{min-height:44px;padding:8px 14px;border:2px solid var(--lane,#1e3a5f);border-radius:4px;background:var(--card,#fff);color:var(--lane,#1e3a5f);font:inherit;font-weight:700;cursor:pointer;line-height:1.2}',
    '#ba-ponte button.bp-go{background:var(--lane,#1e3a5f);color:var(--on-lane,#fff)}',
    '#ba-ponte button.bp-via{border-color:var(--danger,#b91c1c);color:var(--danger,#b91c1c)}',
    '#ba-ponte button:disabled{opacity:.5;cursor:default}',
    '#ba-ponte .bp-azioni{display:flex;flex-wrap:wrap;gap:8px;margin-top:16px}',
    '#ba-ponte .bp-azioni .bp-go{flex:1 1 200px}',
    '#ba-ponte .bp-msg{min-height:1.4em;margin:12px 0 0;font-weight:600;white-space:normal}',
    '#ba-ponte .bp-msg.bp-err{color:var(--danger,#b91c1c)}',
    '#ba-ponte .bp-msg.bp-ok{color:var(--ok,#15803d)}',
    '#ba-ponte input:focus-visible,#ba-ponte button:focus-visible{outline:3px solid var(--wood,#c2410c);outline-offset:2px}'
  ].join('\n');

  function controllaUrl(u) {
    if (!u) return 'Inserisci l\'indirizzo del ponte.';
    if (!u.startsWith('https://script.google.com/macros/s/')) return 'L\'indirizzo deve iniziare con https://script.google.com/macros/s/';
    if (!u.endsWith('/exec')) return 'L\'indirizzo deve finire con /exec (non /dev: quello funziona solo per chi modifica il progetto).';
    if (!RE_URL.test(u)) return 'L\'indirizzo contiene caratteri non validi: copialo di nuovo da Gestisci deployment.';
    return '';
  }

  function el(tag, attr, testo) {
    const e = document.createElement(tag);
    Object.keys(attr || {}).forEach(k => e.setAttribute(k, attr[k]));
    if (testo != null) e.textContent = testo;
    return e;
  }

  let dlg = null;
  function mostraCollegamento(avviso) {
    if (!document.body) { document.addEventListener('DOMContentLoaded', () => mostraCollegamento(avviso), { once: true }); return; }
    if (dlg) { if (avviso) dlg.baMsg(avviso, 'bp-err'); return; }
    if (!document.getElementById('ba-ponte-stile')) { const s = el('style', { id: 'ba-ponte-stile' }); s.textContent = STILE; document.head.appendChild(s); }

    dlg = el('dialog', { id: 'ba-ponte', 'aria-labelledby': 'bp-tit' });
    const dentro = el('div', { class: 'bp-in' });
    const h1 = el('h1', { id: 'bp-tit' }, 'Collega ');
    h1.appendChild(el('span', {}, 'l\'archivio'));
    const intro = el('p', { class: 'bp-nota' }, 'Per usare l\'app da qui serve il collegamento al server: indirizzo del ponte e chiave. Si inseriscono una volta sola su ogni dispositivo.');
    const form = el('form', { novalidate: '', autocomplete: 'off' });
    const iUrl = el('input', { type: 'url', id: 'bp-url', inputmode: 'url', spellcheck: 'false', autocapitalize: 'off', placeholder: 'https://script.google.com/macros/s/.../exec' });
    const iCh = el('input', { type: 'password', id: 'bp-chiave', spellcheck: 'false', autocapitalize: 'off', autocomplete: 'off' });
    const mostra = el('button', { type: 'button', 'aria-pressed': 'false', 'aria-controls': 'bp-chiave' }, 'Mostra');
    const riga = el('div', { class: 'bp-riga' });
    riga.append(iCh, mostra);
    const collega = el('button', { type: 'submit', class: 'bp-go' }, 'Collega');
    const via = el('button', { type: 'button', class: 'bp-via' }, 'Scollega questo dispositivo');
    const azioni = el('div', { class: 'bp-azioni' });
    azioni.append(collega, via);
    const msg = el('p', { class: 'bp-msg', role: 'status', 'aria-live': 'polite' });
    form.append(el('label', { class: 'bp-et', for: 'bp-url' }, 'Indirizzo del ponte'), iUrl,
      el('p', { class: 'bp-nota' }, 'Si trova in Apps Script, progetto del ponte: Esegui il deployment > Gestisci deployment > URL dell\'app web.'),
      el('label', { class: 'bp-et', for: 'bp-chiave' }, 'Chiave'), riga,
      el('p', { class: 'bp-nota' }, 'Si trova nel progetto del ponte: Impostazioni progetto > Proprietà script > CHIAVE_APP.'),
      azioni, msg);
    dentro.append(h1, intro, form);
    dlg.appendChild(dentro);
    document.body.appendChild(dlg);

    const scrivi_msg = (t, c) => { msg.textContent = t || ''; msg.className = 'bp-msg' + (c ? ' ' + c : ''); };
    dlg.baMsg = scrivi_msg;
    iUrl.value = leggi(K_URL) || '';
    iCh.value = leggi(K_CHIAVE) || '';
    if (avviso) scrivi_msg(avviso, 'bp-err');

    dlg.addEventListener('cancel', e => e.preventDefault());   // Esc non chiude: senza collegamento l'app non funziona
    mostra.addEventListener('click', () => {
      const vedi = iCh.type === 'password';
      iCh.type = vedi ? 'text' : 'password';
      mostra.textContent = vedi ? 'Nascondi' : 'Mostra';
      mostra.setAttribute('aria-pressed', String(vedi));
    });
    via.addEventListener('click', () => {
      togli(K_URL); togli(K_CHIAVE);
      url = null; chiave = null; fermo = true;
      iUrl.value = ''; iCh.value = '';
      avvisoOffline(false);
      scrivi_msg('Cancellazione in corso…');
      cancellaSalvati().then(() => scrivi_msg('Indirizzo, chiave, dati e immagini salvati cancellati da questo dispositivo.', 'bp-ok'));
    });
    iUrl.addEventListener('input', () => scrivi_msg(''));
    form.addEventListener('submit', ev => {
      ev.preventDefault();
      const u = iUrl.value.trim(), k = iCh.value.trim();
      const e1 = controllaUrl(u);
      if (e1) { scrivi_msg(e1, 'bp-err'); iUrl.focus(); return; }
      if (!k) { scrivi_msg('Inserisci la chiave.', 'bp-err'); iCh.focus(); return; }
      collega.disabled = true; via.disabled = true;
      collega.textContent = 'Collegamento in corso…';
      scrivi_msg('');
      posta('ping', [], u, k).then(q => {
        if (q.ok !== true) { scrivi_msg('Il ponte risponde: ' + String(q.errore || 'errore senza messaggio'), 'bp-err'); return; }
        if (!scrivi(K_URL, u) || !scrivi(K_CHIAVE, k)) { scrivi_msg('Collegamento riuscito, ma non riesco a salvarlo su questo dispositivo (memoria del browser non disponibile).', 'bp-err'); return; }
        url = u; chiave = k;
        if (!lavoroAperto()) { scrivi_msg('Collegato. Caricamento dell\'app…', 'bp-ok'); location.reload(); return; }
        // modulo o disegno aperto: niente ricarica (si perderebbe il lavoro); le chiamate in attesa ripartono
        fermo = false; verificata = true;   // il ping con la chiave nuova e' riuscito
        dlg.close(); dlg.remove(); dlg = null;
        sospese.splice(0).forEach(c => chiama(c.fn, c.args).then(c.ok, c.ko));
      }, e => scrivi_msg(String(e && e.message || e), 'bp-err'))
        .finally(() => { if (dlg) { collega.disabled = false; via.disabled = false; collega.textContent = 'Collega'; } });
    });

    try { dlg.showModal(); } catch (e) { dlg.setAttribute('open', ''); }   // showModal: sopra anche ai dialog gia' aperti dall'app
    (iUrl.value ? iCh : iUrl).focus();
  }

  // Svuota indirizzo, chiave, dati e immagini salvati di questo dispositivo e riapre la schermata di collegamento.
  window.baScollega = function () {
    togli(K_URL); togli(K_CHIAVE);
    url = null; chiave = null; fermo = true;   // nessuna chiamata nuova mentre si cancella
    cancellaSalvati().then(() => location.reload());
  };

  // Avvio senza collegamento (anche subito dopo "Scollega", che ricarica): seconda cancellazione di dati e
  // immagini, per togliere cio' che il service worker potrebbe aver scritto mentre si cancellava.
  if (fermo && conCache) Promise.all([caches.delete(CACHE_DATI), caches.delete(CACHE_IMG)]).catch(() => {});
  if (fermo) mostraCollegamento('');
})();
