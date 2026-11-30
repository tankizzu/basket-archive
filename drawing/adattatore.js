// Adattatore tra il Drawing tool estratto (drawing.js, generato da Index.html) e la nuova app.
// Fornisce i nomi globali che in Index.html appartengono all'app attuale e che il modulo
// Creator usa. Questo file si scrive a mano; drawing.js invece si rigenera sempre.
//
// home: in Index.html torna alla Home. Il Drawing tool la chiama solo se OPTS.back manca
// (pulsante "<- Home"); la nuova app passa sempre OPTS.back, quindi qui basta un rinvio.
function home() {
  if (window.BA && typeof window.BA.home === 'function') window.BA.home();
}
