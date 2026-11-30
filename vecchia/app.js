// Interfaccia della nuova app Basket Archive (primo APK di prova, vedi APP_PRIMO_APK.md).
// Usa: DB (db.js) per i dati, Creator (drawing/drawing.js) per il Drawing tool,
// OPT (drawing/opt.js) per le liste di scelta. drawing.js e opt.js sono generati da Index.html.
(() => {
'use strict';
const app = document.getElementById('app'), cfm = document.getElementById('cfm');

function h(tag, attrs, ...kids) {   // come h() di Index.html
  const e = document.createElement(tag);
  Object.entries(attrs || {}).forEach(([k, v]) => v == null ? 0 : k.startsWith('on') ? e.addEventListener(k.slice(2), v) : e.setAttribute(k, v));
  kids.flat(Infinity).forEach(k => e.append(k && k.nodeType ? k : document.createTextNode(k == null ? '' : k)));
  return e;
}
const norm = v => String(v).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const split = v => String(v || '').split(',').map(x => x.trim()).filter(Boolean);
const msgErr = err => (err && err.message) || String(err);
const LISTE = typeof OPT !== 'undefined' ? OPT : {};
const ETA = 'Età/Categoria';
const GRUPPI = [['Fondamentale', 'Fondamentale'], [ETA, 'Età / Categoria'], ['Fase allenamento', 'Fase dell’allenamento']];
const COLORE = { Fondamentale: 'tf', [ETA]: 'te' };   // classe colore delle etichette per gruppo (Fase = neutra)
const PERIODI = [['', 'Sempre'], ['7', 'Ultimi 7 giorni'], ['30', 'Ultimo mese'], ['90', 'Ultimi 3 mesi'], ['anno', 'Quest’anno'], ['annoprec', 'Anno scorso'], ['date', 'Scegli date…']];
const ORDINI = [['desc', 'Più recenti'], ['asc', 'Più vecchi']];
const MAX_FILE = 100 * 1024 * 1024;   // file da importare: oltre non si legge
const ICO = {
  schede: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="3" width="7.5" height="7.5" rx="1"/><rect x="3" y="13.5" width="7.5" height="7.5" rx="1"/><rect x="13.5" y="13.5" width="7.5" height="7.5" rx="1"/></svg>',
  compatta: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="4" width="18" height="6" rx="1"/><rect x="3" y="14" width="18" height="6" rx="1"/></svg>',
  obiettivi: '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'
};
const VISTE = [['schede', 'Vista a schede'], ['compatta', 'Vista compatta'], ['obiettivi', 'Solo obiettivi']];

const ls = {
  get: k => { try { return localStorage.getItem(k); } catch (e) { return null; } },
  set: (k, v) => { try { localStorage.setItem(k, v); } catch (e) {} }
};
let vista = VISTE.some(v => v[0] === ls.get('ba_vista')) ? ls.get('ba_vista') : 'schede';
let DATI = [];
const filtriVuoti = () => ({ sel: Object.fromEntries(GRUPPI.map(g => [g[0], []])), per: '', d1: '', d2: '', ord: 'desc' });
let F = Object.assign(filtriVuoti(), { q: '' });
let ridisegna = () => {};

// ---------------------------------------------------------------- cronologia (tasto indietro)
// Ogni livello aperto (scheda, Drawing tool, pannello Filtri, menu) aggiunge una voce di
// cronologia con la sua funzione di chiusura. Il tasto indietro del browser/telefono chiude
// l'ultimo livello aperto, come il pulsante dell'app.
const Storia = (() => {
  const pila = [];
  let salta = 0;   // popstate da ignorare: voci tolte dall'app stessa con history.go()
  function apri(chiudi) { pila.push(chiudi); history.pushState({ ba: pila.length }, ''); }
  function togli(chiudi) {   // chiusura avviata dall'app (pulsante, Esc, Salva...): toglie anche la voce
    const i = pila.lastIndexOf(chiudi); if (i < 0) return;
    const n = pila.length - i; pila.splice(i); salta++; history.go(-n);
  }
  window.addEventListener('popstate', () => {
    if (salta > 0) { salta--; return; }
    if (!pila.length) return;
    if (cfm.open) { cfm.dispatchEvent(new Event('cancel')); history.pushState({ ba: pila.length }, ''); return; }   // prima si chiude la finestra di conferma
    pila.pop()(true);
  });
  return { apri, togli };
})();

// ---------------------------------------------------------------- utilita'
let toastT = 0;
function toast(msg, err) {
  const t = document.getElementById('toast');
  t.setAttribute('role', err ? 'alert' : 'status');
  t.textContent = msg; t.className = err ? 'err' : ''; t.hidden = false;
  clearTimeout(toastT); toastT = setTimeout(() => { t.hidden = true; }, err ? 7000 : 4000);
}
function conferma(testo, ok, pericolo) {
  return new Promise(fine => {
    const chiudi = v => { if (cfm.open) cfm.close(); fine(v); };
    cfm.replaceChildren(h('div', { class: 'cfmbox' }, h('p', {}, testo), h('div', { class: 'riga' },
      h('button', { class: 'btn', type: 'button', onclick: () => chiudi(false) }, 'Annulla'),
      h('button', { class: 'btn ' + (pericolo ? 'danger' : 'go'), type: 'button', onclick: () => chiudi(true) }, ok))));
    cfm.oncancel = e => { e.preventDefault(); chiudi(false); };
    cfm.showModal();
  });
}
function mostra(nodi, cls) { app.className = cls || ''; app.replaceChildren(...nodi); window.scrollTo(0, 0); }
const titolo = e => String(e.Obiettivo || '').trim().split('\n')[0].slice(0, 120) || 'Esercizio senza obiettivo';
const dataIt = v => { const d = new Date(v); return isNaN(d) ? '' : d.toLocaleDateString('it-IT'); };
const giornoIt = v => { const p = String(v).split('-'); return p.length === 3 ? p[2] + '/' + p[1] + '/' + p[0] : v; };
const oggi = () => { const d = new Date(); return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0'); };
const tms = e => { const x = new Date(e.Data).getTime(); return isNaN(x) ? null : x; };
const grow = t => { t.style.height = 'auto'; t.style.height = t.scrollHeight + 2 + 'px'; };
const offline = () => h('span', { class: 'offline', role: 'status', hidden: navigator.onLine ? '' : null }, 'offline');
const aggiornaRete = () => document.querySelectorAll('.offline').forEach(x => { x.hidden = navigator.onLine; });
window.addEventListener('online', aggiornaRete); window.addEventListener('offline', aggiornaRete);

let menuChiudi = null;   // chiusura del menu ⋮ aperto
const chiudiMenu = focus => { if (menuChiudi) menuChiudi(false, focus); };
document.addEventListener('click', e => { if (!(e.target.closest && e.target.closest('.ddwrap'))) chiudiMenu(); });
document.addEventListener('keydown', e => { if (e.key === 'Escape' && menuChiudi && !cfm.open) { e.preventDefault(); chiudiMenu(true); } });

// ---------------------------------------------------------------- filtri
const ymd = (v, fine) => { const p = String(v).split('-').map(Number); return fine ? new Date(p[0], p[1] - 1, p[2], 23, 59, 59, 999).getTime() : new Date(p[0], p[1] - 1, p[2]).getTime(); };   // ora locale
function intervallo(f) {   // come range() in archive() di Index.html; null = nessun filtro di data
  const now = new Date(), y = now.getFullYear(), v = f.per;
  if (v === '7' || v === '30' || v === '90') return [now.getTime() - Number(v) * 864e5, Infinity];
  if (v === 'anno') return [new Date(y, 0, 1).getTime(), Infinity];
  if (v === 'annoprec') return [new Date(y - 1, 0, 1).getTime(), new Date(y, 0, 1).getTime() - 1];
  if (v === 'date' && (f.d1 || f.d2)) return [f.d1 ? ymd(f.d1) : -Infinity, f.d2 ? ymd(f.d2, true) : Infinity];
  return null;
}
// Ordine per data; gli esercizi senza data restano sempre in fondo.
function perData(sg) {
  return (a, b) => { const x = tms(a), y = tms(b); return x == null ? (y == null ? 0 : 1) : y == null ? -1 : sg * (x - y); };
}
// Dentro un gruppo basta uno dei valori scelti; tra gruppi diversi valgono tutti.
function filtra(dati, f) {
  const parole = norm(f.q || '').split(/\s+/).filter(Boolean), r = intervallo(f);
  return dati.filter(e => GRUPPI.every(([k]) => !f.sel[k].length || split(e[k]).some(v => f.sel[k].includes(v))) &&
    (!parole.length || (t => parole.every(p => t.includes(p)))(norm([e.Obiettivo, e.Svolgimento, e.Fondamentale, e[ETA], e['Fase allenamento']].join(' ')))) &&
    (!r || (x => x != null && x >= r[0] && x <= r[1])(tms(e))))
    .sort(perData(f.ord === 'asc' ? 1 : -1));
}
const periodoAttivo = f => !!f.per && (f.per !== 'date' || !!(f.d1 || f.d2));
const nAttivi = f => GRUPPI.reduce((n, [k]) => n + f.sel[k].length, 0) + (periodoAttivo(f) ? 1 : 0);
function etichettaPeriodo(f) {
  if (f.per !== 'date') return (PERIODI.find(p => p[0] === f.per) || ['', ''])[1];
  return (f.d1 ? 'Dal ' + giornoIt(f.d1) : '') + (f.d1 && f.d2 ? ' ' : '') + (f.d2 ? (f.d1 ? 'al ' : 'Fino al ') + giornoIt(f.d2) : '');
}
function valoriDi(k) {   // liste di OPT, poi gli altri valori presenti negli esercizi ("Altro")
  const base = (LISTE[k] || []).slice(), extra = new Set();
  DATI.forEach(e => split(e[k]).forEach(v => { if (!base.includes(v)) extra.add(v); }));
  return base.concat([...extra].sort((a, b) => a.localeCompare(b, 'it')));
}
const scelta = (testo, on, fn) => { const b = h('button', { type: 'button', class: 'scelta', 'aria-pressed': String(!!on) }, testo); b.onclick = () => fn(b); return b; };

function apriFiltri() {
  const da = document.activeElement;   // il fuoco torna qui alla chiusura
  const w = JSON.parse(JSON.stringify(F));   // copia di lavoro: vale solo con "Mostra"
  const velo = h('div', { class: 'velo' }), corpo = h('div', { class: 'fcorpo' });
  const mostraBtn = h('button', { class: 'btn go', type: 'button' });
  const conta = () => { mostraBtn.textContent = 'Mostra ' + filtra(DATI, w).length; };
  const gruppo = (titolo, ...kids) => h('section', { class: 'fgr' }, h('h3', {}, titolo), ...kids);
  const costruisci = () => {
    const parti = GRUPPI.map(([k, lab]) => gruppo(lab, h('div', { class: 'scelte' }, valoriDi(k).map(v => scelta(v, w.sel[k].includes(v), b => {
      const i = w.sel[k].indexOf(v); if (i < 0) w.sel[k].push(v); else w.sel[k].splice(i, 1);
      b.setAttribute('aria-pressed', String(i < 0)); conta();
    })))));
    const date = [];
    if (w.per === 'date') {
      const d1 = h('input', { type: 'date', 'aria-label': 'Modificati dal' }), d2 = h('input', { type: 'date', 'aria-label': 'Modificati fino al' });
      d1.value = w.d1; d2.value = w.d2;
      d1.onchange = () => { w.d1 = d1.value; conta(); }; d2.onchange = () => { w.d2 = d2.value; conta(); };
      date.push(h('div', { class: 'date' }, h('label', {}, 'Dal', d1), h('label', {}, 'al', d2)));
    }
    parti.push(gruppo('Modificati', h('div', { class: 'scelte' }, PERIODI.map(([v, lab]) => scelta(lab, w.per === v, () => { w.per = v; if (v !== 'date') { w.d1 = ''; w.d2 = ''; } costruisci(); }))), date));
    parti.push(gruppo('Ordine', h('div', { class: 'scelte' }, ORDINI.map(([v, lab]) => scelta(lab, w.ord === v, () => { w.ord = v; costruisci(); })))));
    corpo.replaceChildren(...parti); conta();
  };
  const esc = e => { if (e.key === 'Escape' && !cfm.open) { e.preventDefault(); chiudi(false); } };
  // daPop = chiusura dal tasto indietro (la voce di cronologia e' gia' tolta)
  const chiudi = daPop => {
    velo.remove(); foglio.remove(); document.removeEventListener('keydown', esc);
    if (!daPop) Storia.togli(chiudi);
    if (da && da.isConnected && da.focus) da.focus();
  };
  const foglio = h('div', { class: 'foglio', role: 'dialog', 'aria-modal': 'true', 'aria-label': 'Filtri' },
    h('div', { class: 'ftesta' }, h('h2', {}, 'Filtri'), h('button', { class: 'btn ico', type: 'button', 'aria-label': 'Chiudi', onclick: () => chiudi(false) }, '×')),
    corpo,
    h('div', { class: 'fpiede' }, h('button', { class: 'btn', type: 'button', onclick: () => { Object.assign(w, filtriVuoti()); costruisci(); } }, 'Azzera'), mostraBtn));
  mostraBtn.onclick = () => { F = Object.assign(w, { q: F.q }); chiudi(false); ridisegna(); };
  velo.onclick = () => chiudi(false);
  document.addEventListener('keydown', esc);
  costruisci();
  document.body.append(velo, foglio);
  Storia.apri(chiudi);
  mostraBtn.focus();
}

// ---------------------------------------------------------------- elenco
function voce(e) {
  // segni per la sincronizzazione con l'app attuale: prima dei tag delle fasi
  const segni = [e.Conflitto ? h('span', { class: 'tag sync conf' }, 'In conflitto') : '', e.Modificato ? h('span', { class: 'tag sync' }, 'Da sincronizzare') : ''];
  const fasi = [segni, split(e['Fase allenamento']).map(x => h('span', { class: 'tag' }, x))];
  const b = h('button', { type: 'button', class: 'es', onclick: () => scheda(e) });
  const img = DB.anteprimaSicura(e.Anteprima);
  if (vista === 'schede') b.append(img ? h('img', { src: img, alt: '', loading: 'lazy' }) : h('div', { class: 'noimg' }, e.Diagramma ? 'Diagramma' : 'Nessun diagramma'),
    h('div', { class: 'txt' }, h('b', {}, titolo(e)), h('small', {}, dataIt(e.Data)), h('span', { class: 'tags' }, fasi)));
  else if (vista === 'compatta') b.append(h('b', {}, titolo(e)), h('span', { class: 'tags' }, fasi));
  else b.append(e.Modificato || e.Conflitto ? h('span', { class: e.Conflitto ? 'punto conf' : 'punto', title: e.Conflitto ? 'In conflitto' : 'Da sincronizzare', 'aria-hidden': 'true' }, '● ') : '', titolo(e));
  return b;
}
function menuPunti() {
  let pronto = null;   // esportazione preparata all'apertura del menu (la condivisione va avviata subito dopo il tocco)
  const btn = h('button', { class: 'btn ico', type: 'button', 'aria-label': 'Menu', title: 'Menu', 'aria-haspopup': 'true', 'aria-expanded': 'false' }, '⋮');
  const voceM = (txt, fn) => h('button', { type: 'button', class: 'ddi', role: 'menuitem', onclick: () => { chiudiMenu(); fn(pronto); } }, txt);
  const cond = voceM('Condividi il file', condividi);
  const m = h('div', { class: 'ddmenu', role: 'menu', hidden: '' }, voceM('Esporta tutto', esporta), voceM('Importa da file', importa), cond);
  const nascondi = (daPop, focus) => {
    m.hidden = true; btn.setAttribute('aria-expanded', 'false'); menuChiudi = null;
    if (!daPop) Storia.togli(nascondi);
    if (focus && btn.isConnected) btn.focus();
  };
  btn.onclick = () => {
    if (!m.hidden) { nascondi(false); return; }
    chiudiMenu();
    cond.hidden = !puoCondividere();
    pronto = cond.hidden ? null : DB.esporta().catch(() => null);
    m.hidden = false; btn.setAttribute('aria-expanded', 'true');
    menuChiudi = nascondi; Storia.apri(nascondi);
    const primo = m.querySelector('.ddi:not([hidden])'); if (primo) primo.focus();
  };
  return h('div', { class: 'ddwrap' }, btn, m);
}
async function elenco() {
  try { DATI = await DB.elenco(); } catch (err) { mostra([h('p', { class: 'msg err', role: 'alert' }, 'Non riesco ad aprire l’archivio locale: ' + msgErr(err))]); return; }
  const q = h('input', { type: 'search', placeholder: 'Cerca negli esercizi…', 'aria-label': 'Cerca' }); q.value = F.q;
  const fbtn = h('button', { class: 'btn', type: 'button', onclick: apriFiltri });
  const chips = h('div', { class: 'chips' }), conta = h('p', { class: 'conta' }), lista = h('div', {});
  const vbtn = VISTE.map(([k, lab]) => {
    const b = h('button', { class: 'btn ico', type: 'button', title: lab, 'aria-label': lab, 'aria-pressed': String(vista === k) });
    b.innerHTML = ICO[k];
    b.onclick = () => { vista = k; ls.set('ba_vista', k); vbtn.forEach((x, i) => x.setAttribute('aria-pressed', String(VISTE[i][0] === k))); disegna(); };
    return b;
  });
  const chip = (testo, togli, cls) => h('span', { class: cls ? 'chip ' + cls : 'chip' }, testo, h('button', { type: 'button', 'aria-label': 'Togli ' + testo, onclick: () => { togli(); disegna(); fbtn.focus(); } }, '×'));
  const disegna = () => {
    const n = nAttivi(F); fbtn.textContent = n ? 'Filtri (' + n + ')' : 'Filtri';
    const c = [];
    GRUPPI.forEach(([k]) => F.sel[k].forEach(v => c.push(chip(v, () => { F.sel[k] = F.sel[k].filter(x => x !== v); }, COLORE[k]))));
    if (periodoAttivo(F)) c.push(chip(etichettaPeriodo(F), () => { F.per = ''; F.d1 = ''; F.d2 = ''; }));
    chips.replaceChildren(...c); chips.hidden = !c.length;
    const l = filtra(DATI, F);
    lista.className = 'lista v-' + vista;
    lista.replaceChildren(...(l.length ? l.map(voce) : [h('p', { class: 'msg' }, DATI.length ? 'Nessun esercizio corrisponde a ricerca e filtri.' : 'Nessun esercizio. Tocca + per crearne uno.')]));
    conta.textContent = DATI.length ? l.length + (l.length === 1 ? ' esercizio' : ' esercizi') + (l.length !== DATI.length ? ' su ' + DATI.length : '') : '';
  };
  q.addEventListener('input', () => { F.q = q.value; disegna(); });
  ridisegna = disegna;
  mostra([
    h('header', { class: 'hdr' }, h('h1', {}, 'Basket ', h('span', {}, 'Archive')), offline(), menuPunti()),
    h('div', { class: 'cerca' }, q, fbtn, h('div', { class: 'viste', role: 'group', 'aria-label': 'Vista' }, vbtn)),
    chips, conta, lista,
    h('button', { class: 'fab', type: 'button', 'aria-label': 'Nuovo esercizio', title: 'Nuovo esercizio', onclick: () => scheda(null) }, '+')
  ]);
  disegna();
}

// ---------------------------------------------------------------- esporta / importa / condividi
const nomeFile = () => 'basket-archive-' + oggi() + '.json';
async function esporta() {
  try {
    const d = await DB.esporta(), nome = nomeFile();
    const url = URL.createObjectURL(new Blob([JSON.stringify(d)], { type: 'application/json' }));
    const a = h('a', { href: url, download: nome }); document.body.append(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    const el = d.esercizi.filter(e => e.Eliminato).length;
    toast('Esportati ' + (d.esercizi.length - el) + ' esercizi' + (el ? ' (più ' + el + ' eliminazioni da sincronizzare)' : '') + ' nel file ' + nome + '.');
  } catch (err) { toast('Esportazione non riuscita: ' + msgErr(err), true); }
}
function importa() {
  document.querySelectorAll('input.ba-file').forEach(x => x.remove());   // resti di una scelta annullata
  const inp = h('input', { type: 'file', class: 'ba-file', accept: '.json,application/json', hidden: '' });
  inp.addEventListener('cancel', () => inp.remove());
  inp.onchange = async () => {
    const f = inp.files && inp.files[0]; inp.remove(); if (!f) return;
    if (f.size > MAX_FILE) { toast('Il file è troppo grande (oltre 100 MB): non lo importo.', true); return; }
    let dati, lista;
    try { dati = JSON.parse(await f.text()); lista = DB.leggiFile(dati); } catch (err) { toast('File non valido: ' + msgErr(err), true); return; }
    if (!await conferma('Importare ' + lista.length + (lista.length === 1 ? ' esercizio' : ' esercizi') + ' dal file “' + f.name + '”? Un esercizio già presente (stesso ID) viene sostituito solo se nel file è più recente.', 'Importa')) return;
    try {
      const r = await DB.importa(dati);
      toast(r.aggiunti + ' aggiunti, ' + r.aggiornati + ' aggiornati' + (r.invariati ? ', ' + r.invariati + ' già aggiornati' : '') +
        (r.eliminati ? ', ' + r.eliminati + ' eliminati' : '') + (r.sincronizzati ? ', ' + r.sincronizzati + ' già riportati nel foglio tolti' : '') + (r.sostituiti ? ', ' + r.sostituiti + ' sostituiti dalla nuova versione' : '') +
        (r.conflitti ? ', ' + r.conflitti + ' in conflitto (tenute entrambe le versioni)' : '') + (r.collegati ? ', ' + r.collegati + ' collegati al foglio' : '') +
        (r.scartati ? ', ' + r.scartati + ' scartati (ID mancante o non valido)' : '') + (r.ridotti ? ', ' + r.ridotti + ' con testi troppo lunghi accorciati' : '') +
        (r.diagrammiScartati ? ', ' + r.diagrammiScartati + ' diagrammi non validi tolti' : '') + '.');
      elenco();
    } catch (err) { toast('Importazione non riuscita: ' + msgErr(err), true); }
  };
  document.body.append(inp); inp.click();
}
function puoCondividere() {
  try { return !!(navigator.share && navigator.canShare && navigator.canShare({ files: [new File(['{}'], 'basket-archive.json', { type: 'application/json' })] })); } catch (e) { return false; }
}
async function condividi(pronto) {
  try {
    const d = (pronto && await pronto) || await DB.esporta(), nome = nomeFile();
    const file = new File([JSON.stringify(d)], nome, { type: 'application/json' });
    if (!navigator.canShare({ files: [file] })) { toast('Su questo dispositivo non si può condividere il file: usa Esporta tutto.', true); return; }
    await navigator.share({ files: [file], title: nome });
  } catch (err) { if (!err || err.name !== 'AbortError') toast('Condivisione non riuscita: ' + msgErr(err), true); }
}

// ---------------------------------------------------------------- scheda esercizio
let bozza = null, sporca = false, inDisegno = false;
let inAttesa = [];   // testi scritti in "Altro..." senza premere Aggiungi: si aggiungono prima di salvare
const vuoto = () => Object.fromEntries(DB.CAMPI.map(k => [k, '']));
const esciScheda = () => { sporca = false; elenco(); };
// chiusura dal tasto indietro: con modifiche chiede conferma, se si resta rimette la voce di cronologia
async function chiudiSchedaDaPop() {
  if (sporca && !await conferma('Ci sono modifiche non salvate. Uscire senza salvare?', 'Esci senza salvare', true)) { Storia.apri(chiudiSchedaDaPop); return; }
  esciScheda();
}
// uscita avviata dall'app (pulsante, Salva, Elimina): toglie la voce della scheda
const lasciaScheda = () => { Storia.togli(chiudiSchedaDaPop); esciScheda(); };
function scheda(e) { bozza = Object.assign(vuoto(), e || {}); sporca = false; Storia.apri(chiudiSchedaDaPop); disegnaScheda(); }
function campoMulti(k, lab) {
  const scelti = new Set(split(bozza[k])), opz = (LISTE[k] || []).slice();
  scelti.forEach(v => { if (!opz.includes(v)) opz.push(v); });
  const scrivi = () => { bozza[k] = opz.filter(v => scelti.has(v)).join(', '); sporca = true; };
  const btn = v => scelta(v, scelti.has(v), b => { if (scelti.has(v)) scelti.delete(v); else scelti.add(v); b.setAttribute('aria-pressed', String(scelti.has(v))); scrivi(); });
  const box = h('div', { class: 'scelte' }, opz.map(btn));
  const altro = h('input', { type: 'text', placeholder: 'Altro…', maxlength: '200', 'aria-label': lab + ': altro valore' });
  altro.addEventListener('input', () => { if (altro.value.trim()) sporca = true; });
  const aggiungi = () => {
    const v = altro.value.replace(/,/g, ' ').replace(/\s+/g, ' ').trim(); altro.value = '';   // la virgola separa i valori
    if (!v) return;
    if (!opz.includes(v)) { opz.push(v); box.append(btn(v)); }
    if (!scelti.has(v)) { scelti.add(v); box.querySelectorAll('.scelta').forEach(b => { if (b.textContent === v) b.setAttribute('aria-pressed', 'true'); }); }
    scrivi();
  };
  inAttesa.push(aggiungi);
  altro.addEventListener('keydown', e => { if (e.key === 'Enter') { e.preventDefault(); aggiungi(); } });
  return h('section', { class: 'campo' }, h('h3', {}, lab), box,
    h('div', { class: 'altro' }, altro, h('button', { class: 'btn', type: 'button', onclick: aggiungi }, 'Aggiungi')));
}
function testo(k, lab, ph) {
  const t = h('textarea', { 'aria-label': lab, placeholder: ph, rows: '2', maxlength: String(DB.MAX_TESTO) }); t.value = bozza[k];
  t.addEventListener('input', () => { bozza[k] = t.value; sporca = true; grow(t); });
  requestAnimationFrame(() => grow(t));
  return h('section', { class: 'campo' }, h('h3', {}, lab), t);
}
const completaAltro = () => inAttesa.forEach(f => f());
// Esercizio in conflitto (due versioni tenute dall'importazione): toglie solo il segno, le modifiche in corso restano.
function riquadroConflitto() {
  const b = h('button', { class: 'btn', type: 'button' }, 'Segna come risolto');
  const box = h('section', { class: 'campo' }, h('h3', {}, 'In conflitto'),
    h('p', {}, 'Esiste anche un’altra versione di questo esercizio (nell’elenco ha l’etichetta “In conflitto”). Confrontale, tieni o elimina quella che preferisci, poi segna come risolto.'), b);
  b.onclick = async () => {
    b.disabled = true;
    try { await DB.risolvi(bozza.ID); bozza.Conflitto = false; box.remove(); toast('Conflitto segnato come risolto.'); }
    catch (err) { b.disabled = false; toast('Non riesco a segnare il conflitto come risolto: ' + msgErr(err), true); }
  };
  return box;
}
function disegnaScheda() {
  const nuovo = !bozza.ID;
  inAttesa = [];
  const indietro = async () => { completaAltro(); if (sporca && !await conferma('Ci sono modifiche non salvate. Uscire senza salvare?', 'Esci senza salvare', true)) return; lasciaScheda(); };
  const salvaBtn = h('button', { class: 'btn go', type: 'button' }, 'Salva');
  salvaBtn.onclick = async () => {
    completaAltro();
    if (!bozza.Obiettivo.trim() && !bozza.Svolgimento.trim() && !bozza.Diagramma) { toast('Scrivi almeno l’obiettivo o disegna il diagramma.', true); return; }
    salvaBtn.disabled = true;
    try { bozza = await DB.salva(bozza); sporca = false; toast('Esercizio salvato.'); lasciaScheda(); }
    catch (err) { salvaBtn.disabled = false; toast('Non riesco a salvare: ' + msgErr(err), true); }
  };
  const img = DB.anteprimaSicura(bozza.Anteprima);
  const anteprima = img ? h('img', { src: img, alt: 'Anteprima del diagramma' })
    : h('div', { class: 'noimg' }, bozza.Diagramma ? 'Anteprima non disponibile' : 'Nessun diagramma');
  const parti = [
    h('header', { class: 'hdr' }, h('button', { class: 'btn ico', type: 'button', 'aria-label': 'Indietro', title: 'Indietro', onclick: indietro }, '←'),
      h('h2', {}, nuovo ? 'Nuovo esercizio' : 'Esercizio'), offline(), salvaBtn),
    ...(!nuovo && bozza.Conflitto ? [riquadroConflitto()] : []),
    testo('Obiettivo', 'Obiettivo', 'Obiettivo dell’esercizio'),
    h('section', { class: 'campo diag' }, h('h3', {}, 'Diagramma'), anteprima,
      h('button', { class: 'btn', type: 'button', onclick: disegno }, bozza.Diagramma ? 'Modifica diagramma' : 'Disegna il diagramma')),
    ...GRUPPI.map(([k, lab]) => campoMulti(k, lab)),
    testo('Svolgimento', 'Note', 'Svolgimento, varianti, punti chiave…')
  ];
  if (!nuovo) parti.push(h('div', { class: 'elimina' }, h('button', { class: 'btn danger', type: 'button', onclick: async () => {
    if (!await conferma('Eliminare questo esercizio dall’archivio del dispositivo? L’operazione non si può annullare.' +
      (bozza.IDBase ? ' L’eliminazione verrà riportata all’app attuale alla prossima sincronizzazione.' : ''), 'Elimina', true)) return;
    try { await DB.elimina(bozza.ID); sporca = false; toast('Esercizio eliminato.'); lasciaScheda(); } catch (err) { toast('Non riesco a eliminare: ' + msgErr(err), true); }
  } }, 'Elimina esercizio')));
  mostra(parti, 'w-form');
}

// ---------------------------------------------------------------- Drawing tool
// Come openCreator() di Index.html in modalita' "embed": il tool restituisce il JSON di slim()
// (null se supera 45.000 caratteri) e le immagini dei frame; qui si tiene il primo frame come anteprima.
// Il tasto indietro chiude il tool come il suo pulsante "<- Esercizio" (senza conferma, come in Index.html);
// il tool fa da se' la pulizia al primo evento che lo trova fuori dalla pagina.
const chiudiDisegnoDaPop = () => { inDisegno = false; disegnaScheda(); };
const lasciaDisegno = () => { Storia.togli(chiudiDisegnoDaPop); inDisegno = false; disegnaScheda(); };
function disegno() {
  if (typeof Creator === 'undefined') { toast('Drawing tool mancante: esegui app\\tools\\estrai_drawing.py e ricarica.', true); return; }
  completaAltro();   // la scheda viene ridisegnata al ritorno: non perdere il testo in "Altro..."
  const host = h('div', { class: 'cr' });
  mostra([host], 'w-cr');
  inDisegno = true; Storia.apri(chiudiDisegnoDaPop);
  Creator.mount(host, {
    embed: true, back: lasciaDisegno, backLabel: '← Esercizio', to: 'all’esercizio', room: null,
    load: bozza.Diagramma || null,
    add: (imgs, json) => usaDiagramma(json, imgs && imgs[0] && imgs[0].src),
    addGif: (gif, png, json) => {   // la GIF non si conserva in questa versione: restano diagramma e anteprima
      if (gif && gif.src) URL.revokeObjectURL(gif.src);
      if (usaDiagramma(json, png && png.src)) toast('Diagramma pronto (la GIF non viene conservata in questa versione): ricorda di salvare.');
    }
  });
}
function usaDiagramma(json, png) {
  if (!json) { toast('Il diagramma è troppo grande (oltre 45.000 caratteri) e non può essere salvato: riduci frame o elementi.', true); return false; }
  bozza.Diagramma = json; bozza.Anteprima = DB.anteprimaSicura(png); sporca = true;
  lasciaDisegno();   // toglie il tool dalla pagina: il Drawing tool poi fa la sua pulizia (phCleanup)
  toast('Diagramma pronto: ricorda di salvare l’esercizio.');
  return true;
}

// ---------------------------------------------------------------- avvio
window.addEventListener('beforeunload', e => { if (sporca || inDisegno) { e.preventDefault(); e.returnValue = ''; } });
// Chiede al browser di non cancellare da solo l'archivio quando manca spazio (StorageManager.persist).
async function chiediPersistenza() {
  try {
    if (!navigator.storage || !navigator.storage.persist) return;
    if (navigator.storage.persisted && await navigator.storage.persisted()) return;
    if (!await navigator.storage.persist() && !ls.get('ba_avviso_persist')) {
      ls.set('ba_avviso_persist', '1');
      toast('Il browser potrebbe cancellare i dati dell’app se manca spazio: ogni tanto usa ⋮ → Esporta tutto.');
    }
  } catch (e) {}
}
window.BA = { home: () => { if (bozza && document.querySelector('main#app.w-cr')) lasciaDisegno(); else elenco(); } };
const manca = [typeof Creator === 'undefined' ? 'drawing/drawing.js' : '', typeof OPT === 'undefined' ? 'drawing/opt.js' : ''].filter(Boolean);
elenco().then(() => { if (manca.length) toast('Mancano ' + manca.join(' e ') + ': esegui app\\tools\\estrai_drawing.py.', true); else chiediPersistenza(); });
if ('serviceWorker' in navigator) {
  // Nuova versione dell'app: sw.js usa skipWaiting/clients.claim, quindi il nuovo service worker prende il
  // controllo della pagina aperta (evento controllerchange). Si ricarica una volta per non tenere in memoria il
  // codice vecchio; non al primo avvio (prima non c'era un service worker) e non con modifiche non salvate.
  const cera = !!navigator.serviceWorker.controller;
  let ricaricata = false;
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    if (!cera || ricaricata) return;
    if (sporca || inDisegno) { toast('Nuova versione dell’app pronta: salva l’esercizio e ricarica la pagina.'); return; }
    ricaricata = true; location.reload();
  });
  window.addEventListener('load', () => { navigator.serviceWorker.register('../sw.js').catch(err => console.warn('Service worker non registrato:', err)); });
}
})();
