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

  // Finche' la chiave non e' confermata da una risposta del ponte, parte una chiamata alla volta:
  // con una chiave revocata si consuma un solo tentativo (il ponte blocca tutto dopo 10 chiavi sbagliate).
  let verificata = false, inProva = null;
  function chiama(fn, args) {
    if (fermo) return new Promise((ok, ko) => { sospese.push({ fn, args, ok, ko }); });
    if (!verificata && inProva) { const dopo = () => chiama(fn, args); return inProva.then(dopo, dopo); }
    const p = posta(fn, args, url, chiave).then(q => {
      const err = String(q.errore || 'Errore del server.');
      if (q.ok === true || !DA_COLLEGARE.has(err)) verificata = true;   // il ponte ha accettato la chiave
      if (q.ok === true) return q.r;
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
    });
    if (!verificata) { inProva = p; const fine = () => { if (inProva === p) inProva = null; }; p.then(fine, fine); }
    return p;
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
      scrivi_msg('Indirizzo e chiave cancellati da questo dispositivo.', 'bp-ok');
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

  // Svuota indirizzo e chiave di questo dispositivo e riapre la schermata di collegamento.
  window.baScollega = function () {
    togli(K_URL); togli(K_CHIAVE);
    location.reload();
  };

  if (fermo) mostraCollegamento('');
})();
