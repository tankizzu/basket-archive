// Service worker: mette in cache i file dell'app.
// File dell'app (FILES) e pagine: "prima la cache". In un caricamento arrivano tutti dalla stessa cache, riempita
// in blocco all'installazione (addAll: o tutti o nessuno), quindi mai index.html nuovo con ponte.js vecchio.
// Aggiornamento: il browser ricontrolla sw.js; se e' cambiato installa il nuovo service worker con una cache nuova
// completa, che prende il controllo; la pagina si ricarica (controllerchange, codice aggiunto in fondo a index.html
// da costruisci_web.py) con la nuova versione.
// QUINDI: a ogni modifica di un file dell'app (anche index.html rigenerato) cambiare CACHE, altrimenti l'app
// installata non si aggiorna. Se si aggiungono file all'app, aggiungerli a FILES.
// Gli altri file dello stesso sito (vecchia app in vecchia\, collegamento.html): prima la rete (3 secondi).
// Dati: arrivano dal ponte (POST a script.google.com) e non passano di qui; li salva ponte.js nella cache CACHE_DATI
// (prima la rete, la copia salvata solo senza rete).
// Immagini di Drive (miniature e GIF): passano di qui e restano nella cache CACHE_IMG (vedi daImmagine).
// Le cache dei caratteri, dei dati e delle immagini restano tra una versione e l'altra dell'app;
// dati e immagini si cancellano con "Scollega questo dispositivo" (ponte.js).
const PREFISSO = 'basket-archive-';
const CACHE = PREFISSO + 'v34';
// stessi nomi usati in ponte.js
const CACHE_DATI = PREFISSO + 'dati';
const CACHE_IMG = PREFISSO + 'img-v1';
const ATTESA = 3000;
// immagini della Wiki (copie di wiki\immagini\ in app\www\wiki\): in FILES cosi' la Wiki funziona offline
const WIKI = ['01_blocchi_generici', '02a_portare_blocco_palla', '02b_portare_blocco_senza_palla',
  '03_pick_and_roll_completo', '03_pick_and_roll_completo_2', '04_pick_and_pop', '04_pick_and_pop_2',
  '05_blocchi_in_serie', '05_blocchi_in_serie_2', '06_difesa_sopra_e_uscita',
  '07_insegnare_passo1_senza_difesa', '07_insegnare_passo1_senza_difesa_2', '08_passo2_difesa_passiva',
  '08_passo2_difesa_passiva_2', '09_passo3_2contro2', '09_passo3_2contro2_2', '09_passo3_2contro2_3',
  '10_passo4_3contro3', '10_passo4_3contro3_2', '00_legenda_simboli', '10_blocco_verticale',
  '10_blocco_verticale_2', '11_dai_e_vai', '11_dai_e_vai_2', '12_ribaltamento', '12_ribaltamento_2',
  '13_coppie_da_fermi', '14_coppie_in_corsa', '14_coppie_in_corsa_2', '14_coppie_in_corsa_3',
  '15_due_contro_uno', '16_passa_e_segui', '16_passa_e_segui_2', '17_passaggio_tre_tempi',
  '19_tipi_di_passaggio', '20_smarcarsi_a_v', '20_smarcarsi_a_v_2', '21_taglio_dietro', '21_taglio_dietro_2',
  '22_difesa_sotto', '23_difesa_cambio', '24_difesa_uscita_forte', '25_difesa_contenimento_basso',
  '26_difesa_raddoppio', '27_difesa_forzare_fondo', '28_angolo_cieco', '28_angolo_cieco_2',
  '29_angolo_orizzontale', '29_angolo_orizzontale_2', '30_usare_ricciolo', '31_usare_uscita_fuori',
  '32_posizione_bloccante', '33_distanze_blocco', '34_tenere_la_palla', '35_terzo_tempo',
  '36_tiro_dopo_ricezione', '38_tiro_vicino', '39_mikan', '40_tiro_a_coppie', '40_tiro_a_coppie_2',
  '41_terzo_tempo_in_fila', '42_tiro_intorno_al_mondo', '43_palleggio_protezione', '44_palleggio_attaccare',
  '45_palleggio_angolo', '45_palleggio_angolo_2', '46_slalom_coni', '47_arresto_perno', '49_palla_uomo_io',
  '50_uscita_sul_tiratore', '51_aiuto_e_recupero', '51_aiuto_e_recupero_2', '52_tagliafuori',
  '52_tagliafuori_2', '53_scivolamenti_zig_zag', '54_esercizio_uscita', '55_quattro_contro_quattro',
  '55_quattro_contro_quattro_2'].map(n => 'wiki/' + n + '.png');
const FILES = ['./', 'index.html', 'ponte.js', 'manifest.webmanifest', 'icona.svg',
  'icona-192.png', 'icona-512.png', 'icona-maskable-192.png', 'icona-maskable-512.png', 'icona-apple-180.png', ...WIKI];

// Caratteri Google (Barlow): cache a parte, che resta tra una versione e l'altra dell'app.
// FONT_CSS deve essere identico all'indirizzo del <link> in Index.html (e in vecchia\index.html).
const CACHE_FONT = PREFISSO + 'font-v1';
const FONT_HOST = ['fonts.googleapis.com', 'fonts.gstatic.com'];
const FONT_CSS = 'https://fonts.googleapis.com/css2?family=Barlow+Condensed:wght@700;800&family=Barlow:wght@400;600;700&display=swap';

// Al primo avvio la pagina chiede i caratteri prima che il service worker la controlli:
// qui si scaricano subito foglio di stile e file dei caratteri, cosi' sono gia' in cache al primo uso offline.
// Se non riesce (rete assente, risposta non leggibile) si riprova da soli alle aperture successive.
function precaricaFont() {
  return caches.open(CACHE_FONT).then(c => fetch(FONT_CSS).then(res => {
    if (!res.ok) return;
    return res.clone().text().then(css => {
      const urls = [...new Set([...css.matchAll(/url\((https:\/\/fonts\.gstatic\.com\/[^)\s'"]+)\)/g)].map(m => m[1]))];
      return c.put(FONT_CSS, res).then(() => Promise.all(urls.map(u => c.match(u).then(m => m || c.add(u)).catch(() => {}))));
    });
  })).catch(err => console.warn('Caratteri non in cache:', err));
}

self.addEventListener('install', e => {
  // file dell'app tutti insieme: se uno manca l'installazione fallisce e resta in uso la versione precedente
  // (completa); i caratteri non trattengono l'installazione oltre 10 secondi
  e.waitUntil(Promise.all([
    caches.open(CACHE).then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'no-cache' })))),
    Promise.race([precaricaFont(), new Promise(ok => setTimeout(ok, 10000))])
  ]).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  // solo le cache di questa app (altre app sullo stesso indirizzo restano intatte); caratteri, dati e immagini restano
  const restano = [CACHE, CACHE_FONT, CACHE_DATI, CACHE_IMG];
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(PREFISSO) && !restano.includes(n)).map(n => caches.delete(n)))).then(() => self.clients.claim()));
});

// Caratteri: prima la cache (gli indirizzi dei file di Google cambiano a ogni nuova versione dei caratteri).
// Senza cache si va in rete con lo stesso limite di 3 secondi; se manca la rete il foglio di stile torna vuoto
// (il <link> blocca la prima visualizzazione: meglio non farlo attendere) e il browser usa i caratteri di sistema.
// Le risposte "opache" (status 0, foglio di stile chiesto senza CORS) si tengono comunque, come nella ricetta
// Google Fonts di Workbox.
function daFont(r) {
  const css = new URL(r.url).hostname === 'fonts.googleapis.com';
  const ripiego = () => css ? new Response('', { headers: { 'Content-Type': 'text/css' } }) : Response.error();
  return caches.open(CACHE_FONT).then(c => c.match(r, { ignoreVary: true }).then(m => m || Promise.race([
    fetch(r).then(res => { if (res && (res.ok || res.type === 'opaque')) c.put(r, res.clone()).catch(() => {}); return res; }),
    new Promise(ok => setTimeout(ok, ATTESA))
  ]).then(res => res || ripiego(), ripiego))).catch(ripiego);
}

// ------------------------------------------------------------------ immagini di Drive
// Indirizzi usati da Index.html: thumb() = drive.google.com/thumbnail?id=<ID>&sz=w<larghezza>,
// gifSrc() = lh3.googleusercontent.com/d/<ID> oppure drive.google.com/uc?export=view&id=<ID>.
// Il contenuto di un ID Drive non cambia (una nuova immagine ha un ID nuovo): prima la cache, poi la rete.
// Oltre alla copia sotto l'indirizzo esatto, per ogni ID si tiene un indice (chiave __img/<ID> di questo sito,
// mai richiesta dalla rete) con gli indirizzi salvati: senza rete, se manca la larghezza chiesta,
// si cerca la copia piu' grande dello stesso ID senza scorrere tutta la cache.
const RE_ID_IMG = /^[-\w]{25,}$/;
function idImmagine(u) {
  let id = '';
  if (u.hostname === 'drive.google.com' && (u.pathname === '/thumbnail' || u.pathname === '/uc')) id = u.searchParams.get('id') || '';
  else if (u.hostname === 'lh3.googleusercontent.com' && u.pathname.startsWith('/d/')) id = u.pathname.slice(3);
  return RE_ID_IMG.test(id) ? id : '';
}
const indiceImg = id => new URL('__img/' + id, self.registration.scope).href;
// larghezza della copia: le miniature hanno sz=w<numero>, gli originali (GIF) valgono come "piu' grandi"
function misura(k) {
  try {
    const u = new URL(k);
    if (u.pathname !== '/thumbnail') return Infinity;
    const m = /\d+/.exec(u.searchParams.get('sz') || '');
    return m ? Number(m[0]) : 0;
  } catch (e) { return 0; }
}

// Risposte "opache" (senza CORS): Chrome le conta nella quota con un'aggiunta fissa di diversi MB ciascuna.
// drive.google.com/thumbnail non concede CORS, lh3.googleusercontent.com/d/<ID> si' (prova del 2026-12-01):
// il tentativo CORS (senza cookie: file condivisi con "chiunque abbia il link") va sempre all'equivalente lh3.
//   thumbnail ...&sz=w<N>  ->  lh3 /d/<ID>=w<N>   (se l'originale e' piu' piccolo lh3 da' l'originale)
//   uc ...id=<ID> e lh3 /d/<ID> (GIF)  ->  lh3 /d/<ID> senza suffisso: con =w<N> la GIF perderebbe l'animazione
// La copia si salva comunque sotto l'indirizzo chiesto dalla pagina. Se lh3 non risponde con un'immagine
// si ripiega sulla richiesta originale (opaca, con cookie): si mostra ma non si salva (contenuto non
// verificabile e spazio extra nella quota). Nessun dominio viene escluso dopo un errore:
// lh3 concede CORS, un errore e' di solito momentaneo e escluderlo renderebbe opache tutte le immagini successive.
function indirizzoCors(u, id) {
  const base = 'https://lh3.googleusercontent.com/d/' + id;
  if (u.pathname !== '/thumbnail') return base;
  const m = /^w(\d+)$/.exec(u.searchParams.get('sz') || '');
  return m ? base + '=w' + m[1] : base;
}
function scaricaImg(r, u, id) {
  const opaca = () => fetch(r);
  return fetch(indirizzoCors(u, id), { mode: 'cors', credentials: 'omit' }).then(res => {
    if (res.ok && /^image\//i.test(res.headers.get('Content-Type') || '')) return res;
    return opaca();
  }, opaca);
}
// si salvano solo immagini verificate (CORS, ok, Content-Type image/*); mai le opache
const salvabile = res => !!res && res.type !== 'opaque' && res.ok && /^image\//i.test(res.headers.get('Content-Type') || '');

// l'indice di un ID si aggiorna leggendo e riscrivendo: una scrittura alla volta, per non perdere indirizzi
let codaIndice = Promise.resolve();
function salvaImg(c, k, id, res) {
  return c.put(k, res).then(() => {
    codaIndice = codaIndice.then(() => {
      const ki = indiceImg(id);
      return c.match(ki).then(m => m ? m.json() : null).catch(() => null).then(x => {
        const elenco = x && Array.isArray(x.u) ? x.u : [];
        if (elenco.includes(k)) return;
        elenco.push(k);
        return c.put(ki, new Response(JSON.stringify({ u: elenco }), { headers: { 'Content-Type': 'application/json' } }));
      });
    }).catch(err => console.warn('Indice immagini non aggiornato:', err));
    return codaIndice;
  }).catch(err => console.warn('Immagine non salvata:', err));   // es. spazio esaurito
}
// senza rete: la copia piu' grande dello stesso ID (indirizzi dall'indice)
function altraMisura(c, id) {
  return c.match(indiceImg(id)).then(m => m ? m.json() : null).then(x => {
    const elenco = (x && Array.isArray(x.u) ? x.u : []).slice().sort((a, b) => { const ma = misura(a), mb = misura(b); return mb > ma ? 1 : mb < ma ? -1 : 0; });
    return elenco.reduce((p, k) => p.then(t => t || c.match(k)), Promise.resolve(undefined));
  }).catch(() => undefined);
}

// Copia in cache (sempre verificata): si usa. Altrimenti rete: CORS da lh3 salvata se valida, ripiego opaco
// solo mostrato. Rete assente: la copia piu' grande dello stesso ID, se c'e'.
function daImmagine(e, r, u, id) {
  return caches.open(CACHE_IMG).then(c => c.match(r.url).then(m => {
    if (m) return m;
    return scaricaImg(r, u, id).then(res => {
      if (salvabile(res)) e.waitUntil(salvaImg(c, r.url, id, res.clone()));
      return res;
    }, () => altraMisura(c, id).then(a => a || Response.error()));
  })).catch(() => fetch(r));
}

const dallaCache = r => caches.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? caches.match('index.html') : undefined));
const APP = new Set(FILES.map(f => new URL(f, self.location.href).href));   // indirizzi dei file dell'app, senza ?parametri

// File dell'app e pagine: solo dalla cache di questa versione; la rete solo se nella cache manca (non dovrebbe accadere).
function daApp(r) {
  return caches.open(CACHE).then(c => c.match(r, { ignoreSearch: true }).then(m => m || (r.mode === 'navigate' ? c.match('index.html') : undefined)))
    .then(m => m || fetch(r));
}

self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET') return;
  const u = new URL(r.url);
  if (FONT_HOST.includes(u.hostname)) { e.respondWith(daFont(r)); return; }
  // immagini di Drive: solo le richieste senza CORS (come quelle di <img> senza crossorigin, l'unico uso in
  // Index.html), a cui si puo' rispondere sia con copie CORS sia opache; mai richieste parziali (Range)
  const idImg = r.mode === 'no-cors' && !r.headers.has('range') ? idImmagine(u) : '';
  if (idImg) { e.respondWith(daImmagine(e, r, u, idImg)); return; }
  if (u.origin !== self.location.origin) return;
  // solo i file dell'app dalla cache; le altre pagine del sito (es. collegamento.html) prima dalla rete
  if (APP.has(u.origin + u.pathname)) { e.respondWith(daApp(r)); return; }
  e.respondWith(new Promise(fine => {
    let fatto = false;
    const usaCache = () => dallaCache(r).then(m => m || null);
    const timer = setTimeout(() => {   // rete lenta: se c'e' una copia in cache di questa pagina si usa quella (non l'app al suo posto)
      caches.match(r, { ignoreSearch: true }).then(m => { if (m && !fatto) { fatto = true; fine(m); } });
    }, ATTESA);
    // cache: 'no-cache' = il browser ricontrolla sempre col server invece di usare la sua cache HTTP
    // per le pagine (mode "navigate") si riparte dall'indirizzo, cosi' l'opzione si applica in tutti i browser
    fetch(r.mode === 'navigate' ? new Request(r.url, { cache: 'no-cache' }) : new Request(r, { cache: 'no-cache' })).then(res => {
      clearTimeout(timer);
      if (res && res.ok) { const copia = res.clone(); caches.open(CACHE).then(c => c.put(r, copia)); }
      if (!fatto) { fatto = true; fine(res); }
    }).catch(() => {
      clearTimeout(timer);
      usaCache().then(m => { if (!fatto) { fatto = true; fine(m || Response.error()); } });
    });
  }));
});
