// Livello dati: archivio locale degli esercizi in IndexedDB.
// L'interfaccia (app.js) usa solo queste funzioni, cosi' in futuro si potra' affiancare
// o sostituire la sincronizzazione senza toccare le schermate.
const DB = (() => {
  const NOME = 'basket-archive', VERSIONE = 1, ARCHIVIO = 'esercizi';
  // Stessi nomi delle colonne del foglio "Esercizi" dell'app attuale (per la migrazione);
  // "Anteprima" e' nuovo: immagine (data URL) del primo frame del diagramma.
  const CAMPI = ['ID', 'Data', 'Obiettivo', 'Svolgimento', 'Fondamentale', 'Età/Categoria', 'Fase allenamento', 'Diagramma', 'Anteprima'];
  // Campi per la sincronizzazione con l'app attuale (scambio di file):
  // IDBase/DataBase = ID e Data della versione del foglio da cui deriva l'esercizio (vuoti se nato qui);
  // Sostituisce = ID della versione precedente nel foglio (nell'app attuale ogni modifica crea un nuovo ID);
  // Modificato = creato o modificato qui dopo l'ultima importazione dal foglio; Eliminato = cancellazione
  // da riportare al foglio (il record resta, nascosto); Conflitto = modificato qui mentre nel foglio
  // nasceva una nuova versione (si tengono entrambe); Precedenti = ID di tutte le versioni precedenti nel foglio.
  // Non sono colonne del foglio "Esercizi".
  const SYNC = ['IDBase', 'DataBase', 'Sostituisce'];
  // Campi confrontati per capire se due versioni dello stesso esercizio sono diverse (l'anteprima puo'
  // cambiare a parita' di diagramma, per esempio miniatura di Drive contro immagine fatta qui)
  const CONTENUTO = ['Obiettivo', 'Svolgimento', 'Fondamentale', 'Età/Categoria', 'Fase allenamento', 'Diagramma'];
  // Limiti dei campi per i file importati (numero di caratteri; MAX_PRECEDENTI = numero di ID)
  const MAX_TESTO = 10000, MAX_DIAGRAMMA = 200000, MAX_ANTEPRIMA = 5 * 1024 * 1024, MAX_ID = 64, MAX_FRAME = 20, MAX_PRECEDENTI = 50;
  const IMMAGINI = ['data:image/png;base64,', 'data:image/jpeg;base64,', 'data:image/webp;base64,', 'data:image/gif;base64,'];
  let aperto = null;

  function apri() {
    if (!aperto) aperto = new Promise((ok, ko) => {
      if (!window.indexedDB) { ko(new Error('Questo browser non offre IndexedDB: impossibile salvare in locale.')); return; }
      const r = indexedDB.open(NOME, VERSIONE);
      r.onupgradeneeded = () => { const db = r.result; if (!db.objectStoreNames.contains(ARCHIVIO)) db.createObjectStore(ARCHIVIO, { keyPath: 'ID' }); };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => { aperto = null; ko(r.error || new Error('Archivio locale non disponibile.')); };
      r.onblocked = () => ko(new Error('Archivio bloccato da un’altra scheda dell’app: chiudila e riprova.'));
    });
    return aperto;
  }
  const esito = r => new Promise((ok, ko) => { r.onsuccess = () => ok(r.result); r.onerror = () => ko(r.error || new Error('Lettura non riuscita.')); });
  const leggiArchivio = async () => (await apri()).transaction(ARCHIVIO, 'readonly').objectStore(ARCHIVIO);
  // Scrittura: si considera riuscita solo quando la transazione e' completata (dati su disco).
  async function scrivi(fn) {
    const db = await apri();
    return new Promise((ok, ko) => {
      const t = db.transaction(ARCHIVIO, 'readwrite');
      t.oncomplete = () => ok();
      t.onerror = () => ko(t.error || new Error('Scrittura non riuscita.'));
      t.onabort = () => ko(t.error || new Error('Scrittura annullata.'));
      // un errore a meta' non deve lasciare scritture parziali
      try { fn(t.objectStore(ARCHIVIO)); } catch (err) { try { t.abort(); } catch (e) {} ko(err); }
    });
  }

  // Solo immagini incorporate (data URL) dei tipi previsti: nient'altro finisce in <img src>.
  const anteprimaSicura = v => { const s = String(v || ''); return IMMAGINI.some(p => s.startsWith(p)) ? s : ''; };
  // Tiene solo i campi noti: testi come testo, Eliminato/Modificato come vero/falso.
  // Modificato assente (record salvati prima di questa versione, file dell'app attuale o file vecchi):
  // falso se l'esercizio viene dal foglio (IDBase presente), vero se e' nato qui e non e' mai stato nel foglio.
  function pulisci(e) {
    const o = {};
    CAMPI.concat(SYNC).forEach(k => { const v = e && e[k]; o[k] = v == null ? '' : String(v); });
    o.Anteprima = anteprimaSicura(o.Anteprima);
    o.Eliminato = !!e && e.Eliminato === true;
    o.Conflitto = !!e && e.Conflitto === true;
    o.Modificato = e && typeof e.Modificato === 'boolean' ? e.Modificato : !o.IDBase;
    o.Precedenti = listaId(e && e.Precedenti, o.ID);
    return o;
  }
  // Elenco di ID (Precedenti): solo testi non vuoti lunghi al massimo MAX_ID, senza ripetizioni, al massimo 50.
  function listaId(v, id) {
    if (!Array.isArray(v)) return [];
    const s = new Set();
    v.slice(0, MAX_PRECEDENTI).forEach(x => { if (typeof x !== 'string') return; const t = x.trim(); if (t && t.length <= MAX_ID && t !== id) s.add(t); });
    return [...s];
  }
  // Data in formato ISO (come toISOString o "aaaa-mm-gg") e valida.
  const isoValida = v => /^\d{4}-\d{2}-\d{2}(T\d{2}:\d{2}(:\d{2}(\.\d{1,3})?)?(Z|[+-]\d{2}:?\d{2})?)?$/.test(v) && !isNaN(new Date(v).getTime());
  // Diagramma accettato solo se ha la forma prodotta da slim(): { st: { els: [], arrows: [], nF } }
  function diagrammaValido(j) {
    try {
      const L = JSON.parse(j), st = L && L.st;
      return !!st && Array.isArray(st.els) && Array.isArray(st.arrows) && Number.isInteger(st.nF) && st.nF >= 1 && st.nF <= MAX_FRAME;
    } catch (e) { return false; }
  }

  // ID come newId_ di Code.gs: 8 caratteri esadecimali, almeno una lettera a-d o f
  // (il foglio non lo scambia per un numero), diverso da quelli esistenti.
  function id8() {
    if (window.crypto && crypto.randomUUID) return crypto.randomUUID().slice(0, 8);
    // crypto.randomUUID esiste solo in contesti sicuri (https, localhost): altrimenti getRandomValues
    const b = new Uint8Array(4); crypto.getRandomValues(b);
    return Array.from(b, x => x.toString(16).padStart(2, '0')).join('');
  }
  async function nuovoId() {
    const usati = new Set(await esito((await leggiArchivio()).getAllKeys()));
    for (let t = 0; t < 50; t++) { const id = id8(); if (/[a-df]/i.test(id) && !usati.has(id)) return id; }
    throw new Error('Impossibile creare un nuovo ID: riprova.');
  }

  // tutti() comprende le eliminazioni registrate; elenco() e leggi() solo gli esercizi visibili.
  async function tutti() { return (await esito((await leggiArchivio()).getAll())).map(pulisci); }
  async function elenco() { return (await tutti()).filter(e => !e.Eliminato); }
  async function leggi(id) { const e = await esito((await leggiArchivio()).get(String(id))); return e && e.Eliminato !== true ? pulisci(e) : null; }

  // Salva (nuovo o modificato): assegna l'ID se manca, aggiorna sempre la Data e segna Modificato.
  // IDBase, DataBase, Sostituisce e Conflitto si prendono dall'archivio, mai dalla scheda: una modifica locale non li cambia.
  async function salva(e) {
    const o = pulisci(e);
    const prima = o.ID ? await esito((await leggiArchivio()).get(o.ID)) : null, p = prima ? pulisci(prima) : null;
    if (!o.ID) o.ID = await nuovoId();
    SYNC.forEach(k => { o[k] = p ? p[k] : ''; });
    o.Precedenti = p ? p.Precedenti : [];
    o.Conflitto = !!p && p.Conflitto;   // il conflitto si chiude solo con "Segna come risolto" (risolvi)
    o.Data = new Date().toISOString();
    o.Modificato = true; o.Eliminato = false;
    await scrivi(s => s.put(o));
    return o;
  }
  // Un esercizio che viene dal foglio (IDBase uguale all'ID) non si cancella: resta nascosto con Eliminato, per
  // riportare la cancellazione al foglio. Uno nato qui, o una copia nata da un conflitto (ID diverso da IDBase:
  // la scheda del foglio e' l'altra versione), si cancella davvero.
  async function elimina(id) {
    const k = String(id), e = await esito((await leggiArchivio()).get(k));
    if (!e || e.Eliminato === true) throw new Error('Esercizio non trovato.');
    const o = pulisci(e);
    if (o.IDBase && o.IDBase === o.ID) await scrivi(s => s.put(Object.assign(o, { Eliminato: true, Modificato: true, Data: new Date().toISOString() })));
    else await scrivi(s => s.delete(k));
  }
  // "Segna come risolto": toglie solo il segno di conflitto (Data e Modificato restano come sono).
  async function risolvi(id) {
    const e = await esito((await leggiArchivio()).get(String(id)));
    if (!e || e.Eliminato === true) throw new Error('Esercizio non trovato.');
    const o = Object.assign(pulisci(e), { Conflitto: false });
    await scrivi(s => s.put(o));
    return o;
  }

  // Esporta anche le eliminazioni registrate (Eliminato: true), per portarle all'app attuale o a un altro dispositivo.
  async function esporta() {
    return { app: 'basket-archive', versione: 1, esportato: new Date().toISOString(), esercizi: await tutti() };
  }

  // Controlla un file di esportazione; restituisce l'elenco degli esercizi.
  function leggiFile(dati) {
    if (!dati || dati.app !== 'basket-archive' || !Array.isArray(dati.esercizi)) throw new Error('Il file non è un’esportazione di Basket Archive.');
    if (!(Number(dati.versione) >= 1)) throw new Error('Versione del file non riconosciuta.');
    if (Number(dati.versione) > 1) throw new Error('Il file è stato creato da una versione più recente dell’app: aggiorna l’app e riprova.');
    return dati.esercizi;
  }

  // Esercizio letto da un file: limiti dei campi, diagramma controllato, data nel futuro corretta.
  function daFile(x, r) {
    const e = pulisci(x);
    let ridotto = false;
    CAMPI.forEach(k => { if (k !== 'Diagramma' && k !== 'Anteprima' && k !== 'ID' && e[k].length > MAX_TESTO) { e[k] = e[k].slice(0, MAX_TESTO); ridotto = true; } });
    if (e.Anteprima.length > MAX_ANTEPRIMA) { e.Anteprima = ''; ridotto = true; }
    if (e.Diagramma && (e.Diagramma.length > MAX_DIAGRAMMA || !diagrammaValido(e.Diagramma))) { e.Diagramma = ''; r.diagrammiScartati++; }
    // Campi di sincronizzazione: IDBase troppo lungo scarta l'esercizio (controllo in importa), il resto si azzera se non valido.
    e.ID = e.ID.trim(); e.IDBase = e.IDBase.trim(); e.Sostituisce = e.Sostituisce.trim();
    e.Precedenti = listaId(x.Precedenti, e.ID);
    if (e.Sostituisce.length > MAX_ID || e.Sostituisce === e.ID) e.Sostituisce = '';
    if (e.DataBase && !isoValida(e.DataBase)) e.DataBase = '';
    if (typeof x.Modificato !== 'boolean') e.Modificato = !e.IDBase;   // file dell'app attuale: arriva non modificato
    const x0 = new Date(e.Data).getTime();
    if (!isNaN(x0) && x0 > Date.now() + 864e5) e.Data = new Date().toISOString();
    if (ridotto) r.ridotti++;
    return e;
  }

  // Regole di unione (in ordine):
  // 1. Stesso ID ripetuto nel file: vale il record con la Data piu' recente.
  // 2. Conflitto sullo stesso ID (regola "si tengono entrambe"): il locale e' modificato qui, il contenuto e' diverso,
  //    il record del file non e' una pulizia della Sincronizza, e il file e' piu' recente oppure il locale e' nato qui
  //    (IDBase vuoto) e il file viene dal foglio (stesso ID per caso). La versione del file prende l'ID; quella
  //    locale passa a un ID nuovo (stessi IDBase/DataBase); entrambe con Conflitto. Un'eliminazione nel file su un
  //    locale modificato qui e' conflitto anche se piu' vecchia: l'eliminazione resta registrata, il locale passa a un ID nuovo.
  // 3. Altrimenti vince la Data piu' recente (anche contro un'eliminazione registrata). Un'eliminazione vince
  //    anche a parita' di Data su un locale non modificato qui (eliminazioni dal foglio). Chi vince porta con se'
  //    Modificato (assente = non modificato se viene dal foglio).
  // 4. Pulizia (Eliminato + Sincronizzato: true, file di ritorno della Sincronizza): toglie la copia locale
  //    anche se modificata qui, purche' non modificata dopo (Data).
  // 5. Sostituisce/Precedenti: gli esercizi locali con ID o IDBase tra le versioni precedenti vengono tolti se
  //    non modificati qui, altrimenti restano segnati Conflitto.
  //    Conferma (Sincronizzato senza Eliminato): sostituisce la copia locale senza conflitto se e' quella riportata
  //    (DataSincronizzata) o non e' modificata qui; altrimenti regole normali.
  // 6. Stessa versione gia' presente ma salvata quando l'app non conservava IDBase: la si collega al foglio.
  async function importa(dati) {
    const lista = leggiFile(dati), ora = new Map((await tutti()).map(e => [e.ID, e]));
    const tempo = v => { const x = new Date(v).getTime(); return isNaN(x) ? -Infinity : x; };
    const diverso = (a, b) => a.Eliminato !== b.Eliminato || CONTENUTO.some(k => a[k] !== b[k]);
    const r = { aggiunti: 0, aggiornati: 0, invariati: 0, scartati: 0, ridotti: 0, diagrammiScartati: 0, eliminati: 0, collegati: 0, sostituiti: 0, conflitti: 0, sincronizzati: 0 };
    const file = new Map();   // ID -> { e, pulizia }
    lista.forEach(x => {
      if (!x || typeof x !== 'object') { r.scartati++; return; }
      const e = daFile(x, r);
      if (!e.ID || e.ID.length > MAX_ID || e.IDBase.length > MAX_ID) { r.scartati++; return; }
      const p = file.get(e.ID);
      if (p && tempo(e.Data) <= tempo(p.e.Data)) { r.invariati++; return; }
      // record della Sincronizza (Sincronizzato: true): pulizia se Eliminato, altrimenti conferma (versione del foglio
      // che conferma la copia locale con lo stesso ID)
      const pulizia = e.Eliminato && x.Sincronizzato === true, conferma = !e.Eliminato && x.Sincronizzato === true;
      // per la pulizia conta anche la Data originale del file (daFile corregge le date nel futuro all'ora del dispositivo)
      // DataSincronizzata = Data della copia locale riportata nel foglio (solo nei record della Sincronizza; null se manca o non valida)
      const ds = (pulizia || conferma) && typeof x.DataSincronizzata === 'string' && isoValida(x.DataSincronizzata.trim()) ? tempo(x.DataSincronizzata.trim()) : null;
      file.set(e.ID, { e, pulizia, conferma, ds, t: pulizia ? Math.max(tempo(e.Data), tempo(x.Data)) : tempo(e.Data) });
    });
    // ID nuovi per le copie locali in conflitto: diversi da quelli dell'archivio e del file
    const usati = new Set([...ora.keys(), ...file.keys()]);
    const idLibero = () => {
      for (let t = 0; t < 50; t++) { const id = id8(); if (/[a-df]/i.test(id) && !usati.has(id)) { usati.add(id); return id; } }
      throw new Error('Impossibile creare un nuovo ID: riprova.');
    };
    const metti = new Map(), togli = new Set(), visti = new Set();
    const segna = v => { const c = metti.get(v.ID) || v; if (!c.Conflitto) metti.set(v.ID, Object.assign({}, c, { Conflitto: true })); r.conflitti++; };
    const precedenti = e => {
      const S = new Set(e.Precedenti); if (e.Sostituisce) S.add(e.Sostituisce); S.delete(e.ID);
      if (!S.size) return;
      ora.forEach(v => {
        if (v.ID === e.ID || v.Eliminato || file.has(v.ID) || visti.has(v.ID) || !(S.has(v.ID) || (v.IDBase && S.has(v.IDBase)))) return;
        visti.add(v.ID);
        // versione vecchia non modificata qui: nel foglio e' gia' sostituita o eliminata, si cancella davvero
        if (!v.Modificato) { togli.add(v.ID); if (e.Eliminato) r.eliminati++; else r.sostituiti++; }
        else segna(v);
      });
    };
    file.forEach(({ e, pulizia, conferma, ds, t }) => {
      const loc = ora.get(e.ID), vivo = !!loc && !loc.Eliminato;
      // conferma: sostituisce la copia locale senza conflitto se e' quella riportata nel foglio (Data uguale a
      // DataSincronizzata, tolleranza 1 s) o se non e' modificata qui; se e' stata modificata dopo, regola normale
      if (conferma && loc && (!loc.Modificato || (ds != null && Math.abs(tempo(loc.Data) - ds) <= 1000))) {
        e.Conflitto = false; e.Modificato = false; metti.set(e.ID, e);
        if (vivo) r.sincronizzati++; else r.aggiunti++;
        precedenti(e);
        return;
      }
      if (pulizia) {
        // conferma della Sincronizza: la copia locale e' gia' nel foglio e si toglie anche se modificata qui.
        // Con DataSincronizzata: si tiene (senza conflitto, resta da sincronizzare) solo se modificata qui e con
        // Data diversa da quella riportata nel foglio (tolleranza 1 s). Senza: si tiene se la Data locale e' piu' recente.
        const tieni = !!loc && (ds != null ? loc.Modificato && Math.abs(tempo(loc.Data) - ds) > 1000 : tempo(loc.Data) > t);
        if (tieni) { r.invariati++; return; }
        e.Modificato = false; e.Conflitto = false;
        if (e.IDBase) metti.set(e.ID, e); else if (loc) togli.add(e.ID);
        if (vivo) r.sincronizzati++; else r.invariati++;
        return;
      }
      const vince = !loc || tempo(e.Data) > tempo(loc.Data) || (e.Eliminato && vivo && !loc.Modificato && tempo(e.Data) >= tempo(loc.Data));
      // un'eliminazione (non di pulizia) su un esercizio modificato qui e' sempre un conflitto, qualunque sia la Data
      if (vivo && loc.Modificato && !pulizia && diverso(loc, e) && (vince || e.Eliminato || (!loc.IDBase && !!e.IDBase))) {
        if (e.Eliminato && !e.IDBase) segna(loc);   // eliminazione di un esercizio mai stato nel foglio: resta il locale
        else {
          const nuovo = idLibero();
          metti.set(nuovo, Object.assign({}, loc, { ID: nuovo, Conflitto: true }));
          metti.set(e.ID, e.Eliminato ? e : Object.assign(e, { Conflitto: true }));
          r.conflitti++;
        }
        precedenti(e);
        return;
      }
      if (!vince) {
        if (e.IDBase && !loc.IDBase && !loc.Eliminato && isFinite(tempo(e.Data)) && tempo(e.Data) === tempo(loc.Data)) {
          metti.set(e.ID, Object.assign({}, loc, { IDBase: e.IDBase, DataBase: e.DataBase, Sostituisce: e.Sostituisce, Precedenti: e.Precedenti, Modificato: e.Modificato }));
          r.collegati++;
        } else r.invariati++;
        return;
      }
      // file senza i campi nuovi (versione precedente dell'app): non toglie il legame con il foglio
      if (!e.IDBase && loc && loc.IDBase) { e.IDBase = loc.IDBase; e.DataBase = loc.DataBase; e.Sostituisce = e.Sostituisce || loc.Sostituisce; if (!e.Precedenti.length) e.Precedenti = loc.Precedenti; }
      if (e.Eliminato) {
        // con IDBase l'eliminazione resta registrata (blocca file piu' vecchi); senza, si cancella e basta
        if (e.IDBase) metti.set(e.ID, e); else if (loc) togli.add(e.ID);
        if (vivo) r.eliminati++; else r.invariati++;
      } else { metti.set(e.ID, e); if (vivo) r.aggiornati++; else r.aggiunti++; }
      precedenti(e);
    });
    // prima le cancellazioni, poi le scritture: se un ID fosse in entrambe, i dati restano
    if (metti.size || togli.size) await scrivi(s => { togli.forEach(k => { if (!metti.has(k)) s.delete(k); }); metti.forEach(e => s.put(e)); });
    return r;
  }

  return { CAMPI, MAX_TESTO, elenco, leggi, salva, elimina, risolvi, esporta, importa, leggiFile, nuovoId, anteprimaSicura };
})();
