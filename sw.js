// Service worker: mette in cache i file dell'app.
// File dell'app (FILES) e pagine: "prima la cache". In un caricamento arrivano tutti dalla stessa cache, riempita
// in blocco all'installazione (addAll: o tutti o nessuno), quindi mai index.html nuovo con ponte.js vecchio.
// Aggiornamento: il browser ricontrolla sw.js; se e' cambiato installa il nuovo service worker con una cache nuova
// completa, che prende il controllo; la pagina si ricarica (controllerchange, codice aggiunto in fondo a index.html
// da costruisci_web.py) con la nuova versione.
// QUINDI: a ogni modifica di un file dell'app (anche index.html rigenerato) cambiare CACHE, altrimenti l'app
// installata non si aggiorna. Se si aggiungono file all'app, aggiungerli a FILES.
// Gli altri file dello stesso sito (vecchia app in vecchia\, collegamento.html): prima la rete (3 secondi).
// I dati arrivano dal ponte (POST a script.google.com) e le immagini da Drive (altri domini): non passano di qui.
const PREFISSO = 'basket-archive-';
const CACHE = PREFISSO + 'v7';
const ATTESA = 3000;
const FILES = ['./', 'index.html', 'ponte.js', 'manifest.webmanifest', 'icona.svg'];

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
  // solo le cache di questa app (altre app sullo stesso indirizzo restano intatte); quella dei caratteri resta
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(PREFISSO) && n !== CACHE && n !== CACHE_FONT).map(n => caches.delete(n)))).then(() => self.clients.claim()));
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
