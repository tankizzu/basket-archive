// FILE GENERATO da estrai_drawing.py da Index.html: non modificare a mano.
// Origine: Index.html (sha256 18f2fa0f14dd...).
// Modulo Creator: Index.html righe 1108-3499. Nomi globali esterni usati: home (in adattatore.js).
const Creator = (() => {
  const TPL = `<div class="top-bar">
  <button id="home" type="button" class="go">\u2190 Home</button>
  <span class="apptitle">Basket Drawing tool</span>
  <button id="tourbtn" type="button" class="go">Tutorial</button>
</div>

<div id="fdesc-wrap" hidden>
  <input type="text" id="fdesc" placeholder="Aggiungi una descrizione per questo frame (apparir\u00e0 nell&#39;animazione video)..." autocomplete="off" aria-label="Descrizione del frame">
</div>

<div class="stage">
  <div id="macro-guide" hidden><span id="mg-text"></span><button id="mg-cancel" type="button">Annulla</button></div>
  
  <div class="logo" aria-hidden="true"><svg width="46" height="46" viewBox="0 0 32 32"><rect x="1" y="1" width="30" height="30" rx="8" fill="#1d4f8c"/><circle cx="9" cy="23" r="3.6" fill="#fff"/><path d="M12 19.5C13 10 19 8.5 23 10" fill="none" stroke="#e8892b" stroke-width="2.4" stroke-linecap="round" stroke-dasharray="4 3"/><path d="M21 5.8 27 10.2 21 14.4Z" fill="#e8892b"/><path d="M21 21l6 6M27 21l-6 6" stroke="#fff" stroke-width="2.4" stroke-linecap="round"/></svg></div>
  <div id="tl" role="group" aria-label="Frame"></div>
  
  <div id="tctl">
    <button id="descbtn" type="button" title="Mostra/Nascondi Descrizione Frame" aria-label="Descrizione Frame" style="width:100%; height:16px; border-radius:4px;">
      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round"><path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><polyline points="14 2 14 8 20 8"/><line x1="16" y1="13" x2="8" y2="13"/><line x1="16" y1="17" x2="8" y2="17"/><polyline points="10 9 9 9 8 9"/></svg>
    </button>
    <div style="display:flex; gap:4px; width:100%; height:34px;">
      <button id="play" type="button" style="flex:1; height:100%;"></button>
      <button id="tdel" type="button" title="Elimina il frame selezionato" class="warn" aria-label="Elimina il frame selezionato" style="flex:1; height:100%;">
         <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg>
      </button>
    </div>
  </div>
  
  <div class="col l" role="toolbar" aria-label="Elementi">
    <button id="courtbtn" type="button" aria-haspopup="true" aria-expanded="false" title="Tipo di campo"><svg width="24" height="24" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="4" y="5" width="22" height="20" rx="1"/><path d="M11 5v8h8V5"/><path d="M9 25a6 6 0 0 1 12 0"/></svg></button>
    <button data-tool="att" title="Attacco (ruotabile)" aria-label="Attacco" aria-pressed="true"><svg width="44" height="22" viewBox="-46 -20 92 46"><path d="M-26.7 -11.6 L-25.7 -7.9 L-24.5 -4.5 L-23.1 -1.3 L-21.7 1.7 L-20.1 4.5 L-18.4 7.0 L-16.6 9.4 L-14.7 11.5 L-12.6 13.3 L-10.4 14.9 L-8.0 16.2 L-5.4 17.2 L-2.7 17.8 L0.0 18.0 L2.7 17.8 L5.4 17.2 L8.0 16.2 L10.4 14.9 L12.6 13.3 L14.7 11.5 L16.6 9.4 L18.4 7.0 L20.1 4.5 L21.7 1.7 L23.1 -1.3 L24.5 -4.5 L25.7 -7.9 L26.7 -11.6 L25.3 -12.4 L22.6 -9.8 L20.1 -7.3 L17.7 -5.1 L15.5 -3.2 L13.3 -1.5 L11.3 -0.0 L9.4 1.1 L7.6 2.1 L6.0 2.8 L4.5 3.3 L3.2 3.7 L2.0 3.9 L1.0 4.0 L0.0 4.0 L-1.0 4.0 L-2.0 3.9 L-3.2 3.7 L-4.5 3.3 L-6.0 2.8 L-7.6 2.1 L-9.4 1.1 L-11.3 -0.0 L-13.3 -1.5 L-15.5 -3.2 L-17.7 -5.1 L-20.1 -7.3 L-22.6 -9.8 L-25.3 -12.4Z" fill="#1d4f8c" stroke="#1d4f8c" stroke-width="1.5" stroke-linejoin="round"/><circle r="14" fill="#fff" stroke="#1d4f8c" stroke-width="3"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#1d4f8c" font-family="system-ui">1</text></svg></button>
    <button data-tool="dif" title="Difesa (ruotabile)" aria-label="Difesa" aria-pressed="false"><svg width="44" height="22" viewBox="-46 -20 92 46"><path d="M-40.5 -5.4 L-38.3 -2.1 L-35.9 0.9 L-33.3 3.6 L-30.7 6.1 L-28.0 8.5 L-25.2 10.6 L-22.3 12.5 L-19.3 14.2 L-16.2 15.6 L-13.0 16.8 L-9.8 17.8 L-6.6 18.5 L-3.3 18.9 L0.0 19.0 L3.3 18.9 L6.6 18.5 L9.8 17.8 L13.0 16.8 L16.2 15.6 L19.3 14.2 L22.3 12.5 L25.2 10.6 L28.0 8.5 L30.7 6.1 L33.3 3.6 L35.9 0.9 L38.3 -2.1 L40.5 -5.4 L39.5 -6.6 L36.0 -4.9 L32.7 -3.3 L29.5 -1.8 L26.4 -0.5 L23.4 0.6 L20.6 1.6 L17.7 2.5 L15.0 3.2 L12.4 3.8 L9.8 4.2 L7.3 4.6 L4.8 4.8 L2.4 5.0 L0.0 5.0 L-2.4 5.0 L-4.8 4.8 L-7.3 4.6 L-9.8 4.2 L-12.4 3.8 L-15.0 3.2 L-17.7 2.5 L-20.6 1.6 L-23.4 0.6 L-26.4 -0.5 L-29.5 -1.8 L-32.7 -3.3 L-36.0 -4.9 L-39.5 -6.6Z" fill="#c0392b" stroke="#c0392b" stroke-width="1.5" stroke-linejoin="round"/><circle r="14" fill="#fff" stroke="#c0392b" stroke-width="3"/><text y="5" text-anchor="middle" font-size="14" font-weight="700" fill="#c0392b" font-family="system-ui">D1</text></svg></button>
    <button data-tool="cono" title="Cono" aria-label="Cono" aria-pressed="false"><svg width="30" height="30" viewBox="0 0 30 30"><path d="M15 3 L25 27 H5 Z" fill="#e8892b" stroke="#13202c" stroke-width="1.5" stroke-linejoin="round"/></svg></button>
    <button data-tool="palla" title="Palla" aria-label="Palla" aria-pressed="false"><svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="#13202c" stroke-width="1.3"><circle cx="12" cy="12" r="10" fill="#e8892b"/><path d="M12 2v20M2 12h20M5 4.5c4 3.5 4 11.500 0 15M19 4.5c-4 3.5-4 11.500 0 15"/></svg></button>
    <button data-tool="staff" id="staffbtn" title="Staff: allenatore [C], assistente [AC], appoggio [A]" aria-label="Staff" aria-pressed="false"><svg width="30" height="30" viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" rx="4" fill="#2e7d32"/><text x="15" y="19.5" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="system-ui">C</text></svg></button>
    <button data-tool="" title="Sposta" aria-label="Sposta" aria-pressed="false"><svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M18 11V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2"/><path d="M14 10V4a2 2 0 0 0-2-2a2 2 0 0 0-2 2v2"/><path d="M10 10.5V6a2 2 0 0 0-2-2a2 2 0 0 0-2 2v8"/><path d="M18 8a2 2 0 1 1 4 0v6a8 8 0 0 1-8 8h-2c-2.8 0-4.5-.86-5.99-2.34l-3.6-3.6a2 2 0 0 1 2.83-2.82L7 15"/></svg></button>
    
    <button id="magnetbtn" type="button" class="tg" aria-pressed="false" title="Magnete: fissa gli attaccanti alle zone colorate del campo">
        <svg class="mg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"><path class="mgl" d="M12 15a3 3 0 0 1-3-3V3H4v9a8 8 0 0 0 8 8z"/><path class="mgr" d="M12 15a3 3 0 0 0 3-3V3h5v9a8 8 0 0 1-8 8z"/><path class="mgt" d="M4 3h5v5H4zM15 3h5v5h-5z"/></svg>
    </button>
    
    <div class="botw">
      <button id="del" type="button" class="warn" title="Elimina l&#39;elemento selezionato" aria-label="Elimina l&#39;elemento selezionato"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 6h18M8 6V4h8v2M19 6l-1 14H6L5 6M10 11v6M14 11v6"/></svg></button>
      <div class="rotrow">
      <button id="rotl" type="button" title="Ruota il campo a sinistra" aria-label="Ruota il campo a sinistra"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M3 4v6h6"/><path d="M3.5 10A9 9 0 1 1 4 15"/></svg></button>
      <button id="rotr" type="button" title="Ruota il campo a destra" aria-label="Ruota il campo a destra"><svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 4v6h-6"/><path d="M20.5 10A9 9 0 1 0 20 15"/></svg></button>
      </div>
      <button id="mode" type="button"></button>
    </div>
  </div>
  
  <div id="cvwrap"><canvas id="c" width="680" height="640" aria-label="Campo: tocca per aggiungere, trascina per spostare"></canvas><div id="radial" hidden></div><button id="zmode" type="button" aria-pressed="false" title="Scorri la pagina o disegna">Scorri</button><button id="zreset" type="button" hidden aria-label="Zoom 1\u00d7" title="Torna alla vista intera">1\u00d7</button></div>
  
  <div class="col r" role="toolbar" aria-label="Frecce e azioni">
    <div class="botr"><div style="display:contents"><button id="undo" title="Annulla"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 5.5 5.5a5.5 5.5 0 0 1-5.5 5.5H11"/></svg></button><button id="redo" title="Ripeti"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="m15 14 5-5-5-5"/><path d="M20 9H9.5A5.5 5.5 0 0 0 4 14.5A5.5 5.5 0 0 0 9.5 20H13"/></svg></button></div></div>
    <div style="display:contents"><button id="ghostP" class="tg" type="button" aria-pressed="false" title="Ghost viola: frame precedente"><svg width="26" height="22" viewBox="0 0 30 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(6 0)"><path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/></g><path d="M5 9 1.5 12 5 15"/></svg></button><button id="ghostN" class="tg" type="button" aria-pressed="false" title="Ghost verde: frame successivo"><svg width="26" height="22" viewBox="0 0 30 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><g transform="translate(0 0)"><path d="M9 10h.01M15 10h.01M12 2a8 8 0 0 0-8 8v12l3-3 2.5 2.5L12 19l2.5 2.5L17 19l3 3V10a8 8 0 0 0-8-8z"/></g><path d="M25 9 28.5 12 25 15"/></svg></button></div>
    <button id="loop" class="tg wide" type="button" aria-pressed="false" title="Ripetizione: play riparte da capo"><svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="m17 2 4 4-4 4M3 11v-1a4 4 0 0 1 4-4h14M7 22l-4-4 4-4M21 13v1a4 4 0 0 1-4 4H3"/></svg></button>
    <hr>
    
    <button id="arrbtn" type="button" class="wide" aria-haspopup="true" aria-expanded="false" aria-pressed="false" title="Frecce"><svg width="42" height="24" viewBox="0 0 42 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12 H30"/><path d="M40 12 L30 7 V17 Z" fill="currentColor"/></svg><svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 7 8 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg></button>

    <button id="symbtn" type="button" class="wide" aria-haspopup="true" aria-expanded="false" aria-pressed="false" title="Simboli: rimbalzo, consegnato, giro frontale/dorsale">
      <svg width="24" height="24" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><rect x="4" y="4" width="13" height="13" rx="1.5"/><path d="M21 8v8M25 8v8" /><path d="M10 25a6 6 0 1 1 8-8"/></svg>
      <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 7 8 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
    <button id="stopsbtn" type="button" class="wide" aria-haspopup="true" aria-expanded="false" aria-pressed="false" title="Arresti">
      <svg width="24" height="24" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round" style="margin-right:2px;"><path d="M10 8v14M20 8v14"/></svg>
      <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 7 8 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
    
    <hr>

    <button id="speedbtn" type="button" class="wide" title="Velocit\u00e0 del play: normale" aria-label="Velocit\u00e0 del play: normale">1\u00d7</button>
    <button id="autobtn" type="button" class="wide" title="Auto-Anima" style="color:#fff; background:#e8892b; border-color:#e8892b;">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"/><polyline points="3.29 7 12 12 20.71 7"/><line x1="12" y1="22" x2="12" y2="12"/></svg>
    </button>
    
    <button id="macrobtn" type="button" class="wide" aria-haspopup="true" aria-expanded="false" aria-pressed="false" title="Macro">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M5 12 L12 5 L19 19"/><circle cx="5" cy="12" r="2"/><circle cx="12" cy="5" r="2"/><circle cx="19" cy="19" r="2"/></svg>
      <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 7 8 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
    
    <button id="formbtn" type="button" class="wide" aria-haspopup="true" aria-expanded="false" title="Formazioni pronte">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="currentColor"><circle cx="12" cy="4.5" r="2.3"/><circle cx="4.5" cy="9" r="2.3"/><circle cx="19.5" cy="9" r="2.3"/><circle cx="7.5" cy="18" r="2.3"/><circle cx="16.5" cy="18" r="2.3"/></svg>
      <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 7 8 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
    <button id="mirrorbtn" type="button" class="wide" title="Specchio: ribalta il diagramma da sinistra a destra" aria-label="Specchio">
      <svg width="26" height="22" viewBox="0 0 28 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round" stroke-linecap="round"><path d="M12 4 3 20h9z"/><path d="M16 4l9 16h-9z" fill="currentColor" fill-opacity=".25"/><path d="M14 2v20" stroke-dasharray="2 3"/></svg>
    </button>
    <button id="posbtn" type="button" class="wide" aria-haspopup="true" aria-expanded="false" title="Posizioni Rapide" style="display:none;">
      <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M12 2 C8 2 5 5 5 9 c0 5 7 13 7 13 s7 -8 7 -13 c0 -4 -3 -7 -7 -7 Z" /><circle cx="12" cy="9" r="2.5" /></svg>
      <svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 7 8 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>
    </button>
  </div>

  <div id="amenu" role="menu" aria-label="Frecce" hidden><button id="at_dribble" data-tool="dribble" role="menuitem" aria-pressed="false" title="Freccia del palleggio"><svg width="42" height="24" viewBox="0 0 42 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M2 12 L6 6 L10 18 L14 6 L18 18 L22 6 L26 12 L30 12"/><path d="M40 12 L30 7 V17 Z" fill="currentColor"/></svg><span>Palleggio</span></button><button id="at_pass" data-tool="pass" role="menuitem" aria-pressed="false" title="Freccia del passaggio"><svg width="42" height="24" viewBox="0 0 42 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12 H30" stroke-dasharray="5 4"/><path d="M40 12 L30 7 V17 Z" fill="currentColor"/></svg><span>Passaggio</span></button><button id="at_shot" data-tool="shot" role="menuitem" aria-pressed="false" title="Freccia del tiro"><svg width="42" height="24" viewBox="0 0 42 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12 H30"/><path d="M7 7.500V16.500M12 7.500V16.500M17 7.500V16.500M22 7.500V16.500M27 7.500V16.500" stroke-width="1.8"/><path d="M40 12 L30 7 V17 Z" fill="currentColor"/></svg><span>Tiro</span></button><button id="at_slide" data-tool="slide" role="menuitem" aria-pressed="false" title="Freccia dello scivolamento"><svg width="42" height="24" viewBox="0 0 42 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M2 12 H30" stroke-dasharray="6 4 0.1 4"/><path d="M40 12 L30 7 V17 Z" fill="currentColor"/></svg><span>Scivolamento</span></button><button id="at_cut" data-tool="cut" role="menuitem" aria-pressed="false" title="Movimento senza palla"><svg width="42" height="24" viewBox="0 0 42 24" fill="none" stroke="currentColor" stroke-width="2.2"><path d="M2 12 H30"/><path d="M40 12 L30 7 V17 Z" fill="currentColor"/></svg><span>Movimento senza palla</span></button><button id="at_screen" data-tool="screen" role="menuitem" aria-pressed="false" title="Movimento con blocco"><svg width="42" height="24" viewBox="0 0 42 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M2 12 H34"/><path d="M34 4 V20"/></svg><span>Movimento con blocco</span></button></div>
  <div id="ymenu" role="menu" aria-label="Simboli" hidden>
    <button data-tool="reb" role="menuitem"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.4"><rect x="5" y="5" width="20" height="20" rx="1.5"/><text x="15" y="21" text-anchor="middle" font-size="15" font-weight="800" fill="currentColor" stroke="none" font-family="system-ui">R</text></svg><span>Rimbalzo [R]</span></button>
    <button data-tool="hand" role="menuitem"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M7 9v12M15 9v12M23 9v12"/></svg><span>Consegnato</span></button>
    <button data-tool="turn" role="menuitem"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M22.8 10.5A9 9 0 1 1 7.2 10.5"/><path d="M9.7 6.2L10.0 15.6L1.4 10.6Z" fill="currentColor"/></svg><span>Giro Frontale/Dorsale</span></button>
  </div>
  <div id="smenu" role="menu" aria-label="Arresti" hidden>
    <button data-tool="stop1" role="menuitem"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M10 8v14M20 8v14"/></svg><span>1 Tempo</span></button>
    <button data-tool="stop2" role="menuitem"><svg width="30" height="30" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round"><path d="M20 4v14M10 12v14"/></svg><span>2 Tempi</span></button>
  </div>
  <div id="mmenu" role="menu" aria-label="Macro" hidden><button data-macro="daievai" role="menuitem"><span>Dai e Vai</span></button><button data-macro="pnr" role="menuitem"><span>Pick & Roll</span></button><button data-macro="handoff" role="menuitem"><span>Consegna</span></button></div>
  <div id="fmenu" role="menu" aria-label="Formazioni" hidden>
    <div class="fh">Attacco</div>
    <button data-form="a_5out" role="menuitem"><span>5 out</span></button>
    <button data-form="a_4out1" role="menuitem"><span>4 out 1 in</span></button>
    <button data-form="a_box" role="menuitem"><span>Box</span></button>
    <button data-form="a_14high" role="menuitem"><span>1-4 alto</span></button>
    <div class="fh">Difesa</div>
    <button data-form="d_man" role="menuitem"><span>A uomo</span></button>
    <button data-form="d_23" role="menuitem"><span>Zona 2-3</span></button>
    <button data-form="d_32" role="menuitem"><span>Zona 3-2</span></button>
    <button data-form="d_131" role="menuitem"><span>Zona 1-3-1</span></button>
    <button data-form="d_p1211" role="menuitem"><span>Pressing 1-2-1-1</span></button>
    <button data-form="d_p221" role="menuitem"><span>Pressing 2-2-1</span></button>
  </div>
  <div id="stmenu" role="menu" aria-label="Staff" hidden>
    <button data-staff="C" role="menuitem"><svg width="26" height="26" viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" rx="4" fill="#2e7d32"/><text x="15" y="19.5" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="system-ui">C</text></svg><span>Allenatore [C]</span></button>
    <button data-staff="AC" role="menuitem"><svg width="26" height="26" viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" rx="4" fill="#00838f"/><text x="15" y="19.5" text-anchor="middle" font-size="12" font-weight="800" fill="#fff" font-family="system-ui">AC</text></svg><span>Assistente allenatore [AC]</span></button>
    <button data-staff="A" role="menuitem"><svg width="26" height="26" viewBox="0 0 30 30"><rect x="3" y="3" width="24" height="24" rx="4" fill="#6d4c9f"/><text x="15" y="19.5" text-anchor="middle" font-size="13" font-weight="800" fill="#fff" font-family="system-ui">A</text></svg><span>Appoggio [A]</span></button>
  </div>
  <div id="ctmenu" role="menu" aria-label="Tipo di campo" hidden>
    <button data-court="std" role="menuitem"><span>Campo standard</span></button>
    <button data-court="zone" role="menuitem"><span>Campo con zone colorate</span></button>
    <button data-court="mini" role="menuitem"><span>Campo minibasket</span></button>
    <button data-court="3x3" role="menuitem"><span>Campo 3x3</span></button>
  </div>
  <div id="cmenu" role="menu" aria-label="Tipo di cono" hidden>
    <button data-cone="cono" role="menuitem"><svg width="26" height="26" viewBox="0 0 30 30"><path d="M15 3 L25 27 H5 Z" fill="#e8892b" stroke="#13202c" stroke-width="1.5" stroke-linejoin="round"/></svg><span>Cono</span></button>
    <button data-cone="birillo" role="menuitem"><svg width="26" height="26" viewBox="0 0 30 30"><ellipse cx="15" cy="26" rx="8" ry="2.8" fill="#e8892b" stroke="#13202c" stroke-width="1.4"/><rect x="12.5" y="3" width="5" height="23" fill="#e8892b" stroke="#13202c" stroke-width="1.4"/><rect x="12.5" y="9" width="5" height="5" fill="#fff" stroke="#13202c" stroke-width="1.2"/></svg><span>Birillo</span></button>
    <button data-cone="cinesino" role="menuitem"><svg width="26" height="26" viewBox="0 0 30 30"><circle cx="15" cy="15" r="11" fill="#e8892b" stroke="#13202c" stroke-width="1.5"/><circle cx="15" cy="15" r="4" fill="#fff" stroke="#13202c" stroke-width="1.3"/></svg><span>Cinesino</span></button>
  </div>
  <div id="pmenu" role="menu" aria-label="Posizioni" hidden>
    <div class="ctx-grid">
      <button data-ctx="top" style="grid-column:1/3;">Centro / Top</button>
      <button data-ctx="g_sx">G SX</button><button data-ctx="g_dx">G DX</button>
      <button data-ctx="a_sx">Ala SX</button><button data-ctx="a_dx">Ala DX</button>
      <button data-ctx="ph_sx">P. Alto SX</button><button data-ctx="ph_dx">P. Alto DX</button>
      <button data-ctx="pm_sx">P. Medio SX</button><button data-ctx="pm_dx">P. Medio DX</button>
      <button data-ctx="pb_sx">P. Basso SX</button><button data-ctx="pb_dx">P. Basso DX</button>
      <button data-ctx="c_sx">Angolo SX</button><button data-ctx="c_dx">Angolo DX</button>
      <button data-ctx="tl">Tiro Libero</button><button data-ctx="sc">Sotto Can.</button>
    </div>
  </div>
  
  <div id="bar"><button id="clr" type="button" class="warn" title="Svuota tutto il campo">Svuota</button><button id="mk" type="button" class="go"></button><button id="gif" type="button" class="go"></button><button id="vid" type="button" class="go"></button></div>
  <div id="expanel" hidden role="group" aria-label="Opzioni di esportazione"><strong id="ex_title"></strong><label class="opt"><input type="checkbox" id="ex_arr"> Anima le frecce</label><label class="opt"><input type="checkbox" id="ex_desc"> Mostra le descrizioni</label><button id="ex_go" type="button" class="go">Crea</button><button id="ex_no" type="button">Annulla</button></div>
</div>
<p id="tut" class="tut"></p><p id="msg" class="cmsg" aria-live="polite"></p><p class="keys">Scorciatoie: Ctrl+Z annulla \u00b7 Ctrl+Y ripeti \u00b7 Canc (o il cestino) elimina l\u2019elemento selezionato \u00b7 Spazio play/pausa \u00b7 \u2190 \u2192 cambia frame \u00b7 Esc deseleziona</p><div id="res"></div>
<div id="tour" hidden><div id="tspot"></div><div id="tcard" role="dialog" aria-label="Tutorial"><p id="ttitle"></p><p id="ttext"></p><div class="trow"><span id="tcount"></span><button id="tprev" type="button">Indietro</button><button id="tnext" type="button" class="go">Avanti</button><button id="tclose" type="button">Chiudi</button></div></div></div>`;
  function mount(host, OPTS) {
    host.innerHTML = TPL;


const S = 40, M = 40, W = 15, PI = Math.PI, MAXP = 20, MAXF = 20, STEP = 1000, ARR = ['dribble', 'pass', 'shot', 'slide', 'cut', 'screen'], STOPS = ['stop1', 'stop2'], SYMS = ['reb', 'hand', 'turn'], MARKS = STOPS.concat(SYMS);
const $ = id => host.querySelector('#' + id);
const cv = $('c'), tutEl = $('tut'), msgEl = $('msg'), tl = $('tl');
let st = { els: [], arrows: [], desc: [''], nF: 1 }, cur = 0, full = false, tool = 'att', sel = null, drag = null, hist = [], redo = [], play = null, nid = 1;
let mac = { on: false, k: '', step: 0, p1: null }; 
let magnetOn = false, conoV = 'cono', pick = null, speed = 1, courtT = 'std', rot = 0, msel = [], staffV = 'C';
let g = cv.getContext('2d');
const Hm = () => full ? 28 : (courtT === '3x3' ? 11 : 14);
const baseW = () => 2 * M + W * S, baseH = () => 2 * M + Hm() * S;
function sizeCv() { if (rot % 2) { cv.width = baseH(); cv.height = baseW(); } else { cv.width = baseW(); cv.height = baseH(); } }
function vb() { g.save(); const bw = baseW(), bh = baseH(); if (rot === 1) g.setTransform(0, 1, -1, 0, bh, 0); else if (rot === 2) g.setTransform(-1, 0, 0, -1, bw, bh); else if (rot === 3) g.setTransform(0, -1, 1, 0, 0, bw); }
function ve() { g.restore(); }
function fwd(bx, by) { const bw = baseW(), bh = baseH(); if (rot === 1) return { x: bh - by, y: bx }; if (rot === 2) return { x: bw - bx, y: bh - by }; if (rot === 3) return { x: by, y: bw - bx }; return { x: bx, y: by }; }
function utxt(t, x, y) { if (!rot) { g.fillText(t, x, y); return; } g.save(); g.translate(x, y); g.rotate(-rot * Math.PI / 2); g.fillText(t, 0, 0); g.restore(); }
const px = m => M + m * S;
const isP = it => it.t === 'att' || it.t === 'dif';
const isMark = a => MARKS.includes(a.k);
let sayT = 0;
const say = t => { msgEl.textContent = t; if (host.classList.contains('ph')) { clearTimeout(sayT); sayT = setTimeout(() => { if (msgEl.textContent === t) msgEl.textContent = ''; }, 4000); } };
let tourOn = false, ghostP = false, ghostN = false, loop = false, spaceHeld = false;
const busy = () => { if (play && play.rec) { say('Aspetta: sto creando il video o la GIF.'); return true; } return false; };
const HOME_URL = ''; 

function updDesc() { const has = !!(st.desc[cur] && st.desc[cur].trim()); $('descbtn').classList.toggle('on', has); if (has) $('fdesc-wrap').hidden = false; }
$('fdesc').addEventListener('input', e => { st.desc[cur] = e.target.value; updDesc(); });
// zona del campo dal punto di vista dell attaccante che guarda il canestro (x < 7.5 = sinistra); nel campo intero la meta lontana e speculare
function zoneName(x, y) {
  if (full && y > 14) { x = W - x; y = 28 - y; }
  const dx = x - 7.5, ax = Math.abs(dx), dy = y - 1.575, sx = dx < 0 ? 'sinistr' : 'destr';
  if (Hm() !== 11 && y >= 12.5) return 'metà campo';
  if (Math.hypot(dx, dy) <= 1.6) return 'sotto canestro';
  if (Math.hypot(ax - 2.45, y - 5.8) <= 1.2) return 'gomito ' + sx + 'o';
  if (y >= 4.6 && Math.hypot(dx, y - 5.8) <= 1.8) return 'lunetta';
  if (y <= 4 && ax >= 1.2 && ax <= 3.7) return 'post basso ' + sx + 'o';
  if (ax <= 2.45 && y <= 5.8) return 'area';
  if (y <= 3.2) return 'angolo ' + sx + 'o';
  if (Math.atan2(ax, dy) < 20 * PI / 180) return 'punta';
  return 'ala ' + sx + 'a';
}
// m: 'v' dopo verso, 'd' con da (dalla, dall...), 'i' luogo (in, al, a)
function zoneTxt(z, m) {
  if (z === 'sotto canestro') return m === 'v' ? 'il canestro' : m === 'd' ? 'da sotto canestro' : 'sotto canestro';
  const A = [['ala', 'l’', 'dall’', 'in '], ['angolo', 'l’', 'dall’', 'in '], ['area', 'l’', 'dall’', 'in '], ['post', 'il ', 'dal ', 'in '], ['gomito', 'il ', 'dal ', 'al '], ['lunetta', 'la ', 'dalla ', 'in '], ['punta', 'la ', 'dalla ', 'in '], ['met', 'la ', 'da ', 'a ']];
  const r = A.find(q => z.indexOf(q[0]) === 0) || ['', '', 'da ', 'in '];
  return r[m === 'v' ? 1 : m === 'd' ? 2 : 3] + z;
}
// frase automatica del frame f: solo azioni dell attacco, frecce e simboli in ordine di creazione
function describeFrame(f) {
  const lab = e => e.role || (e.n != null && e.n !== '' ? String(e.n) : 'un giocatore'), MOV = ['dribble', 'cut', 'screen', 'slide'], ends = new Map(), out = [];
  const near = (e, x, y) => { const r = rs(e, f); let d = Math.hypot(r.x - x, r.y - y); (ends.get(e.id) || []).forEach(q => { d = Math.min(d, Math.hypot(q.x - x, q.y - y)); }); return d; };
  const best = (x, y, lim, ok) => { let b = null, bd = lim; st.els.forEach(e => { if (!ok(e)) return; const d = near(e, x, y); if (d < bd) { bd = d; b = e; } }); return b; };
  const list = st.arrows.filter(a => a.f === f);
  // chi esegue la freccia: stessa ricerca di Auto-Anima (elemento piu vicino alla partenza entro 2 m), in piu i punti di arrivo dei movimenti gia letti nel frame
  const acts = list.map(a => {
    if (isMark(a)) return null;
    const e = best(a.x, a.y, 2, el => el.t !== 'cono' && el.t !== 'palla' && el.t !== 'staff');
    if (e && MOV.includes(a.k)) { if (!ends.has(e.id)) ends.set(e.id, []); ends.get(e.id).push({ x: a.x2, y: a.y2 }); }
    return e;
  });
  const isA = e => e.t === 'att', ball = st.els.find(e => e.t === 'palla');
  const add = (e, k, txt, z, join) => {
    const last = out[out.length - 1];
    if (join && last && last.id === e.id && last.k !== 'pass' && last.k !== 'hand') { last.parts.push(typeof join === 'function' ? join(last) : join); if (z) last.z = z; return; }
    out.push({ id: e.id, k, parts: [lab(e) + ' ' + txt], z });
  };
  list.forEach((a, i) => {
    let e = acts[i];
    if (a.k === 'pass') {
      if (!e || !isA(e)) return;
      const z = zoneName(a.x2, a.y2), rec = best(a.x2, a.y2, 1.5, o => isA(o) && o !== e);
      add(e, a.k, rec ? 'passa a ' + lab(rec) + ' ' + zoneTxt(z, 'i') : 'passa verso ' + zoneTxt(z, 'v'), null);
    } else if (a.k === 'dribble') {
      if (!e || !isA(e)) return;
      const z = zoneName(a.x2, a.y2); add(e, a.k, 'palleggia verso ' + zoneTxt(z, 'v'), z);
    } else if (a.k === 'cut' || a.k === 'slide') {
      if (!e || !isA(e)) return;
      const z0 = zoneName(a.x, a.y), z = zoneName(a.x2, a.y2), cv0 = z === 'sotto canestro' || z === 'area' ? 'il canestro' : zoneTxt(z, 'v');
      add(e, a.k, a.k === 'slide' ? 'si sposta verso ' + zoneTxt(z, 'v') : z0 === z ? 'si sposta ' + zoneTxt(z, 'i') : 'taglia ' + zoneTxt(z0, 'd') + ' verso ' + cv0, z);
    } else if (a.k === 'screen') {
      if (!e || !isA(e)) return;
      const z = zoneName(a.x2, a.y2), rec = best(a.x2, a.y2, 2, o => isA(o) && o !== e);
      add(e, a.k, 'porta un blocco ' + (rec ? 'per ' + lab(rec) + ' ' : '') + zoneTxt(z, 'i'), z);
    } else if (a.k === 'shot') {
      if (!e || !isA(e)) return;
      const z = zoneName(a.x, a.y);
      add(e, a.k, 'tira ' + zoneTxt(z, 'd'), null, last => last.z === z ? 'tira' : 'tira ' + zoneTxt(z, 'd'));
    } else if (a.k === 'stop1' || a.k === 'stop2') {
      e = best(a.x, a.y, 1.6, o => o.t === 'att' || o.t === 'dif'); if (!e || !isA(e)) return;
      const t = a.k === 'stop1' ? 'si arresta a un tempo' : 'si arresta a due tempi'; add(e, a.k, t, null, t);
    } else if (a.k === 'turn') {
      const pv = a.pv || a; e = best(pv.x, pv.y, 1.1, o => o.t === 'att' || o.t === 'dif'); if (!e || !isA(e)) return;
      add(e, a.k, 'fa un giro sul piede perno', null, 'fa un giro sul piede perno');
    } else if (a.k === 'reb') {
      e = best(a.x, a.y, 1.6, isA); if (!e) return;
      add(e, a.k, 'prende il rimbalzo', null, 'prende il rimbalzo');
    } else if (a.k === 'hand') {
      const hid = ball && ball.p[f].h, H = hid && st.els.find(o => o.id === hid);
      if (!H || !isA(H) || near(H, a.x, a.y) > 3.2) return;
      const rec = best(a.x, a.y, 3.2, o => isA(o) && o !== H);
      add(H, a.k, 'consegna la palla' + (rec ? ' a ' + lab(rec) : ''), null);
    }
  });
  const txt = out.map(o => o.parts.length < 2 ? o.parts[0] : o.parts.slice(0, -1).join(', ') + ' e ' + o.parts[o.parts.length - 1]);
  return txt.length ? txt.join('. ') + '.' : '';
}
$('descbtn').onclick = () => { const w = $('fdesc-wrap'); w.hidden = !w.hidden; if (!w.hidden) $('fdesc').focus(); };

const ZONES = [
  {id:'top', x:7.5, y:9.5, c:'rgba(231,76,60,0.15)'},
  {id:'g_sx', x:3.5, y:11.5, c:'rgba(52,152,219,0.15)'},
  {id:'g_dx', x:11.5, y:11.5, c:'rgba(52,152,219,0.15)'},
  {id:'a_sx', x:1.5, y:6, c:'rgba(46,204,113,0.15)'},
  {id:'a_dx', x:13.5, y:6, c:'rgba(46,204,113,0.15)'},
  {id:'ph_sx', x:5.1, y:5.8, c:'rgba(155,89,182,0.15)'},
  {id:'ph_dx', x:9.9, y:5.8, c:'rgba(155,89,182,0.15)'},
  {id:'pm_sx', x:4.5, y:3.8, c:'rgba(230,126,34,0.15)'},
  {id:'pm_dx', x:10.5, y:3.8, c:'rgba(230,126,34,0.15)'},
  {id:'pb_sx', x:5.05, y:1.75, c:'rgba(211,84,0,0.15)'},
  {id:'pb_dx', x:9.95, y:1.75, c:'rgba(211,84,0,0.15)'},
  {id:'c_sx', x:0.45, y:1.5, c:'rgba(241,196,15,0.15)'},
  {id:'c_dx', x:14.55, y:1.5, c:'rgba(241,196,15,0.15)'},
  {id:'tl', x:7.5, y:6.3, c:'rgba(26,188,156,0.15)'},
  {id:'sc', x:7.5, y:1.575, c:'rgba(52,73,94,0.15)'}
];

const mgEl = $('macro-guide'), mgText = $('mg-text');
const showMacroGuide = (text) => { mgText.textContent = text; mgEl.hidden = false; };
const hideMacroGuide = () => { mgEl.hidden = true; };
$('mg-cancel').onclick = () => { pick = null; mac = { on: false, k: '', step: 0, p1: null }; hideMacroGuide(); $('macrobtn').setAttribute('aria-pressed', 'false'); say('Annullato.'); render(); };

$('magnetbtn').onclick = () => {
  magnetOn = !magnetOn;
  $('magnetbtn').setAttribute('aria-pressed', String(magnetOn));
  say(magnetOn ? 'Magnete attivato: gli attaccanti si fissano alle zone del campo.' : 'Magnete disattivato.');
  render();
};

function arc(cx, cy, r, a, b, dash) { g.setLineDash(dash ? [7, 6] : []); g.beginPath(); g.arc(px(cx), px(cy), r * S, a, b); g.stroke(); g.setLineDash([]); }
function lines(mini) {
  g.strokeRect(px(7.5 - 2.45), px(0), 4.9 * S, 5.8 * S);
  arc(7.5, 5.8, 1.8, 0, PI, false); arc(7.5, 5.8, 1.8, PI, 2 * PI, true);
  arc(7.5, 1.575, 1.25, 0, PI, false);
  g.beginPath(); [1.75, 2.6, 3.45, 4.3].forEach(y => { g.moveTo(px(5.05), px(y)); g.lineTo(px(4.8), px(y)); g.moveTo(px(9.95), px(y)); g.lineTo(px(10.2), px(y)); }); g.stroke();
  if (!mini) {
    g.beginPath(); g.moveTo(px(0.9), px(0)); g.lineTo(px(0.9), px(2.99));
    g.arc(px(7.5), px(1.575), 6.75 * S, Math.atan2(1.415, -6.6), Math.atan2(1.415, 6.6), true);
    g.lineTo(px(14.1), px(0)); g.stroke();
  }
  g.beginPath(); g.moveTo(px(6.6), px(1.2)); g.lineTo(px(8.4), px(1.2)); g.stroke();
  g.beginPath(); g.arc(px(7.5), px(1.575), 0.225 * S, 0, 2 * PI); g.stroke();
}
const ZL = { top: 'T', g_sx: 'G-SX', g_dx: 'G-DX', a_sx: 'A-SX', a_dx: 'A-DX', ph_sx: 'PA-SX', ph_dx: 'PA-DX', pm_sx: 'PM-SX', pm_dx: 'PM-DX', pb_sx: 'PB-SX', pb_dx: 'PB-DX', c_sx: 'C-SX', c_dx: 'C-DX', tl: 'TL', sc: 'SC' };
function zoneAtM(x, y) {
  const dx = x - 7.5, sx = dx < 0 ? 'sx' : 'dx', d = Math.hypot(dx, y - 1.575);
  const inside = y <= 2.99 ? (x >= 0.9 && x <= 14.1) : d <= 6.75;
  if (inside) {
    if (Math.abs(dx) <= 2.45) return y <= 3.45 ? 'sc' : 'tl';
    return (y <= 2.6 ? 'pb_' : (y <= 4.3 ? 'pm_' : 'ph_')) + sx;
  }
  if (y <= 2.99) return 'c_' + sx;
  const phi = Math.abs(Math.atan2(dx, y - 1.575)) * 180 / PI;
  if (phi <= 14) return 'top';
  return (phi <= 40 ? 'g_' : 'a_') + sx;
}
let zcache = null;
function zoneCache() {
  if (zcache) return zcache;
  const w = Math.round(W * S), h = Math.round(14 * S), cvs = document.createElement('canvas'); cvs.width = w; cvs.height = h;
  const c = cvs.getContext('2d'), im = c.createImageData(w, h), ids = new Array(w * h), acc = {}, col = {};
  ZONES.forEach(z => { const m = /rgba\((\d+),(\d+),(\d+)/.exec(z.c); col[z.id] = [+m[1], +m[2], +m[3]]; });
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const x = (i + 0.5) / S, y = (j + 0.5) / S, id = zoneAtM(x, y); ids[j * w + i] = id;
    const q = acc[id] || (acc[id] = { x: 0, y: 0, n: 0 }); q.x += x; q.y += y; q.n++;
  }
  const put = (i, j, r, g2, b2, a) => { const o = (j * w + i) * 4; im.data[o] = r; im.data[o + 1] = g2; im.data[o + 2] = b2; im.data[o + 3] = a; };
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) { const k = col[ids[j * w + i]]; put(i, j, k[0], k[1], k[2], 150); }
  for (let j = 0; j < h; j++) for (let i = 0; i < w; i++) {
    const id = ids[j * w + i];
    if (i < w - 1 && ids[j * w + i + 1] !== id) { put(i, j, 19, 32, 44, 200); put(i + 1, j, 19, 32, 44, 200); }
    if (j < h - 1 && ids[(j + 1) * w + i] !== id) { put(i, j, 19, 32, 44, 200); put(i, j + 1, 19, 32, 44, 200); }
  }
  c.putImageData(im, 0, 0);
  const labels = Object.keys(acc).map(id => ({ id, x: acc[id].x / acc[id].n, y: acc[id].y / acc[id].n }));
  return zcache = { cvs, labels };
}
function court(zones = true) {
  const zc = courtT === 'zone', mini = courtT === 'mini';
  if (zc) {
    const Z = zoneCache(); g.drawImage(Z.cvs, px(0), px(0));
    if (full) { g.save(); g.translate(0, 2 * M + 28 * S); g.scale(1, -1); g.drawImage(Z.cvs, px(0), px(0)); g.restore(); }
  }
  g.strokeStyle = '#13202c'; g.lineWidth = 2; g.setLineDash([]);
  g.strokeRect(px(0), px(0), W * S, Hm() * S);
  lines(mini);
  if (full) {
    g.beginPath(); g.moveTo(px(0), px(14)); g.lineTo(px(W), px(14)); g.stroke();
    arc(7.5, 14, 1.8, 0, 2 * PI, false);
    g.save(); g.translate(0, 2 * M + 28 * S); g.scale(1, -1); lines(mini); g.restore();
  } else if (courtT !== '3x3') arc(7.5, 14, 1.8, PI, 2 * PI, false);
  g.save(); g.fillStyle = 'rgba(19,32,44,.55)'; g.textAlign = 'center'; g.textBaseline = 'middle';
  if (mini) { g.font = 'bold 20px system-ui'; utxt('mini-B', px(7.5), full ? px(14) : px(13.0)); }
  if (courtT === '3x3') { g.font = 'bold 24px system-ui'; utxt('3x3', px(7.5), px(9.8)); }
  g.restore();
  if (zc) {
    g.save(); g.textAlign = 'center'; g.textBaseline = 'middle'; g.font = 'bold 13px system-ui'; g.fillStyle = '#13202c';
    zoneCache().labels.forEach(l => { utxt(ZL[l.id] || '', px(l.x), px(l.y)); if (full) utxt(ZL[l.id] || '', px(l.x), px(28 - l.y)); });
    g.restore();
  }
  if (zones && magnetOn && !play) {
    g.save();
    ZONES.forEach(z => {
      g.fillStyle = z.c;
      g.beginPath(); g.arc(px(z.x), px(z.y), 1.2 * S, 0, 2 * PI); g.fill();
      if (full) { g.beginPath(); g.arc(px(z.x), px(28 - z.y), 1.2 * S, 0, 2 * PI); g.fill(); }
    });
    g.restore();
  }
}

function geom(a) {
  const x1 = px(a.x), y1 = px(a.y), x2 = px(a.x2), y2 = px(a.y2);
  let cx = (x1 + x2) / 2, cy = (y1 + y2) / 2;
  if (a.bx != null) { cx = 2 * px(a.bx) - cx; cy = 2 * px(a.by) - cy; }
  const pts = [{ x: x1, y: y1, s: 0 }]; let L = 0;
  for (let i = 1; i <= 48; i++) {
    const t = i / 48, u = 1 - t, x = u * u * x1 + 2 * u * t * cx + t * t * x2, y = u * u * y1 + 2 * u * t * cy + t * t * y2, q = pts[pts.length - 1];
    L += Math.hypot(x - q.x, y - q.y); pts.push({ x, y, s: L });
  }
  return { pts, L };
}
function at(G, s) {
  s = Math.max(0, Math.min(G.L, s)); let i = 1;
  while (i < G.pts.length - 1 && G.pts[i].s < s) i++;
  const p = G.pts[i - 1], q = G.pts[i], t = (s - p.s) / ((q.s - p.s) || 1), l = Math.hypot(q.x - p.x, q.y - p.y) || 1;
  return { x: p.x + (q.x - p.x) * t, y: p.y + (q.y - p.y) * t, tx: (q.x - p.x) / l, ty: (q.y - p.y) / l };
}
function drawMark(a, hl) {
  const ang = a.a == null ? -PI / 2 : a.a;
  if (a.k === 'reb') {
    g.save(); g.translate(px(a.x), px(a.y)); g.setLineDash([]);
    if (hl) { g.fillStyle = 'rgba(185,119,47,.28)'; g.beginPath(); g.arc(0, 0, 26, 0, 2 * PI); g.fill(); }
    g.fillStyle = '#fff'; g.strokeStyle = '#13202c'; g.lineWidth = 2.5; g.fillRect(-15, -15, 30, 30); g.strokeRect(-15, -15, 30, 30);
    g.fillStyle = '#13202c'; g.font = 'bold 19px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; utxt('R', 0, 1); g.restore(); return;
  }
  if (a.k === 'turn' && a.pv) {
    g.save(); g.strokeStyle = '#13202c'; g.fillStyle = '#13202c'; g.lineWidth = 1.5; g.setLineDash([3, 3]);
    g.beginPath(); g.moveTo(px(a.x), px(a.y)); g.lineTo(px(a.pv.x), px(a.pv.y)); g.stroke(); g.setLineDash([]);
    g.beginPath(); g.arc(px(a.pv.x), px(a.pv.y), 3.5, 0, 2 * PI); g.fill(); g.restore();
  }
  g.save(); g.translate(px(a.x), px(a.y)); g.rotate(ang + PI / 2); g.setLineDash([]);
  if (hl) { g.fillStyle = 'rgba(185,119,47,.28)'; g.beginPath(); g.arc(0, 0, 24, 0, 2 * PI); g.fill(); }
  g.strokeStyle = '#13202c'; g.lineWidth = 4; g.lineCap = 'round';
  const sd = a.m ? -1 : 1, seg = (cx, cy) => { g.beginPath(); g.moveTo(cx, cy - 7); g.lineTo(cx, cy + 7); g.stroke(); };
  if (a.k === 'stop2') { seg(8 * sd, -6); seg(-8 * sd, 6); }
  else if (a.k === 'hand') { seg(-10, 0); seg(0, 0); seg(10, 0); }
  else if (a.k === 'turn') {
    g.scale(sd, 1); g.lineWidth = 3.5; g.lineJoin = 'round';
    const t0 = -PI / 6, t1 = PI * 7 / 6, R = 14;
    g.beginPath(); g.arc(0, 0, R, t0, t1); g.stroke();
    const ex = R * Math.cos(t1), ey = R * Math.sin(t1), tx = -Math.sin(t1), ty = Math.cos(t1), nx = -ty, ny = tx;
    const bx = ex - tx * 3, by = ey - ty * 3;
    g.fillStyle = '#13202c'; g.beginPath(); g.moveTo(ex + tx * 7, ey + ty * 7); g.lineTo(bx + nx * 7, by + ny * 7); g.lineTo(bx - nx * 7, by - ny * 7); g.closePath(); g.fill();
  }
  else { seg(8, 0); seg(-8, 0); }
  g.restore();
}
function drawArrow(a, hl, progress = 1) {
  if (isMark(a)) { drawMark(a, hl); return; }
  const G = geom(a); if (G.L < 3) return;
  const k = a.k, head = k !== 'screen';
  const E = head ? Math.max(0, G.L * progress - 12) : G.L * progress;
  if (progress < 0.05) return;
  
  g.save(); g.strokeStyle = g.fillStyle = hl ? '#b9772f' : '#13202c';
  g.lineWidth = 3; g.lineCap = 'round'; g.lineJoin = 'round';
  g.setLineDash(k === 'pass' ? [10, 8] : k === 'slide' ? [10, 6, 0.1, 6] : []);
  g.beginPath(); g.moveTo(G.pts[0].x, G.pts[0].y);
  if (k === 'dribble') {
    const n = Math.max(1, Math.floor(E / 10));
    for (let i = 1; i <= n; i++) { const p = at(G, E * i / n), o = i === n ? 0 : (i % 2 ? 6 : -6); g.lineTo(p.x - p.ty * o, p.y + p.tx * o); }
  } else { G.pts.forEach(p => { if (p.s > 0 && p.s <= E) g.lineTo(p.x, p.y); }); const e = at(G, E); g.lineTo(e.x, e.y); }
  g.stroke(); g.setLineDash([]);
  if (k === 'shot') {
    g.lineWidth = 2.5; g.beginPath();
    for (let s = 9; s < E - 3; s += 11) { const p = at(G, s); g.moveTo(p.x - p.ty * 7, p.y + p.tx * 7); g.lineTo(p.x + p.ty * 7, p.y - p.tx * 7); }
    g.stroke();
  }
  const f = at(G, E), nx = -f.ty, ny = f.tx;
  if (head) { g.beginPath(); g.moveTo(f.x, f.y); g.lineTo(f.x - f.tx * 14 + nx * 7, f.y - f.ty * 14 + ny * 7); g.lineTo(f.x - f.tx * 14 - nx * 7, f.y - f.ty * 14 - ny * 7); g.closePath(); g.fill(); }
  else { g.beginPath(); g.moveTo(f.x + nx * 13, f.y + ny * 13); g.lineTo(f.x - nx * 13, f.y - ny * 13); g.stroke(); }
  g.restore();
}
function arrowDist(p, a) {
  if (isMark(a)) return Math.hypot(px(p.x) - px(a.x), px(p.y) - px(a.y));
  const G = geom(a), x = px(p.x), y = px(p.y); let d = 1e9;
  for (let i = 1; i < G.pts.length; i++) {
    const A = G.pts[i - 1], B = G.pts[i], dx = B.x - A.x, dy = B.y - A.y, l2 = dx * dx + dy * dy || 1;
    const t = Math.min(1, Math.max(0, ((x - A.x) * dx + (y - A.y) * dy) / l2));
    d = Math.min(d, Math.hypot(x - (A.x + t * dx), y - (A.y + t * dy)));
  }
  return d;
}

function brush(P0, C, P2, wmax) {
  const N = 28, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const t = i / N, u = 1 - t;
    const x = u * u * P0[0] + 2 * u * t * C[0] + t * t * P2[0], y = u * u * P0[1] + 2 * u * t * C[1] + t * t * P2[1];
    const dx = 2 * u * (C[0] - P0[0]) + 2 * t * (P2[0] - C[0]), dy = 2 * u * (C[1] - P0[1]) + 2 * t * (P2[1] - C[1]), l = Math.hypot(dx, dy) || 1;
    const h = 0.5 * (1.5 + (wmax - 1.5) * Math.pow(Math.sin(PI * t), 0.8)), nx = -dy / l, ny = dx / l;
    L.push([x + nx * h, y + ny * h]); R.push([x - nx * h, y - ny * h]);
  }
  g.beginPath(); L.forEach((p, i) => i ? g.lineTo(p[0], p[1]) : g.moveTo(p[0], p[1]));
  R.reverse().forEach(p => g.lineTo(p[0], p[1])); g.closePath(); g.fill(); g.stroke();
}

function drawItem(it, hl) {
  const x = px(it.x), y = px(it.y);
  g.setLineDash([]);
  if (hl && !isP(it)) { g.strokeStyle = '#b9772f'; g.lineWidth = 4; g.beginPath(); g.arc(x, y, 25, 0, 2 * PI); g.stroke(); }
  g.lineWidth = 3;
  if (isP(it)) {
    const a = it.t === 'att', col = it.col || (a ? '#1d4f8c' : '#c0392b'), ang = it.a == null ? -PI / 2 : it.a;
    g.save(); g.translate(x, y); g.rotate(ang + PI / 2);
    if (hl) { g.fillStyle = 'rgba(185,119,47,.28)'; g.beginPath(); g.arc(0, 6, 44, 0, 2 * PI); g.fill(); }
    g.fillStyle = col; g.strokeStyle = col; g.lineWidth = 1.5; g.lineJoin = 'round';
    if (a) brush([-26, -12], [0, 34], [26, -12], 14); else brush([-40, -6], [0, 30], [40, -6], 14);
    g.fillStyle = '#fff'; g.lineWidth = 3; g.beginPath(); g.arc(0, 0, 14, 0, 2 * PI); g.fill(); g.stroke();
    g.restore();
    const lab = it.role ? it.role : (a ? String(it.n) : 'D' + it.n);
    g.fillStyle = col; g.font = 'bold ' + (lab.length > 2 ? 11 : 14) + 'px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    utxt(lab, x, y + 1);
  } else if (it.t === 'cono') {
    g.fillStyle = '#e8892b'; g.strokeStyle = '#13202c'; g.lineWidth = 2; g.lineJoin = 'round';
    if (it.v === 'birillo') {
      g.beginPath(); g.ellipse(x, y + 13, 9, 3.5, 0, 0, 2 * PI); g.fill(); g.stroke();
      g.beginPath(); g.rect(x - 3, y - 16, 6, 29); g.fill(); g.stroke();
      g.fillStyle = '#fff'; g.fillRect(x - 3, y - 9, 6, 6); g.strokeRect(x - 3, y - 9, 6, 6);
    } else if (it.v === 'cinesino') {
      g.beginPath(); g.arc(x, y, 10, 0, 2 * PI); g.fill(); g.stroke();
      g.beginPath(); g.arc(x, y, 3.5, 0, 2 * PI); g.fillStyle = '#fff'; g.fill(); g.stroke();
    } else {
      g.beginPath(); g.moveTo(x, y - 16); g.lineTo(x + 10, y + 14); g.lineTo(x - 10, y + 14); g.closePath(); g.fill(); g.stroke();
    }
  } else if (it.t === 'staff') {
    const v = it.v || 'C', cc = v === 'C' ? '#2e7d32' : v === 'AC' ? '#00838f' : '#6d4c9f';
    const bw = 30, bh = 30, rr = 5;
    g.beginPath(); g.moveTo(x - bw / 2 + rr, y - bh / 2); g.lineTo(x + bw / 2 - rr, y - bh / 2); g.quadraticCurveTo(x + bw / 2, y - bh / 2, x + bw / 2, y - bh / 2 + rr);
    g.lineTo(x + bw / 2, y + bh / 2 - rr); g.quadraticCurveTo(x + bw / 2, y + bh / 2, x + bw / 2 - rr, y + bh / 2); g.lineTo(x - bw / 2 + rr, y + bh / 2);
    g.quadraticCurveTo(x - bw / 2, y + bh / 2, x - bw / 2, y + bh / 2 - rr); g.lineTo(x - bw / 2, y - bh / 2 + rr); g.quadraticCurveTo(x - bw / 2, y - bh / 2, x - bw / 2 + rr, y - bh / 2); g.closePath();
    g.fillStyle = cc; g.fill(); g.strokeStyle = '#fff'; g.lineWidth = 2.5; g.stroke();
    g.fillStyle = '#fff'; g.font = 'bold ' + (v.length > 1 ? 14 : 18) + 'px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle'; utxt(v, x, y + 1);
  } else {
    g.beginPath(); g.arc(x, y, 13, 0, 2 * PI); g.fillStyle = '#e8892b'; g.fill(); g.strokeStyle = '#13202c'; g.lineWidth = 1.6; g.stroke();
    g.beginPath(); g.moveTo(x, y - 13); g.lineTo(x, y + 13); g.moveTo(x - 13, y); g.lineTo(x + 13, y);
    g.moveTo(x - 9, y - 9.5); g.quadraticCurveTo(x - 3, y, x - 9, y + 9.5); g.moveTo(x + 9, y - 9.5); g.quadraticCurveTo(x + 3, y, x + 9, y + 9.5); g.stroke();
  }
}

const ballAt = (H, hs) => { const s = hs || 1; return { x: H.x + Math.cos(H.a) * 0.35 - Math.sin(H.a) * 0.75 * s, y: H.y + Math.sin(H.a) * 0.35 + Math.cos(H.a) * 0.75 * s }; };
const BASK = y => ({ x: 7.5, y: (full && y > 14) ? 26.425 : 1.575 });
const backA = (x, y) => { const B = BASK(y); return Math.atan2(y - B.y, x - B.x); };
// Magneti del difensore attorno all'attaccante (angolo rispetto alla linea attaccante-canestro):
// 0 davanti, ±4 tre quarti davanti, ±1 di lato, ±5 di fianco, ±3 diagonale alle spalle, ±6 quasi alle spalle, 2 alle spalle
const DSLOT = { 4: 0.475, 1: 0.95, 5: PI / 2, 3: PI - 0.95, 6: PI - 0.475 };
const DSLOTS = [0, 4, -4, 1, -1, 5, -5, 3, -3, 6, -6, 2];
const difAt = (H, idx = 0, total = 1, side = 0) => {
  const B = BASK(H.y); let ang = Math.atan2(B.y - H.y, B.x - H.x), dist = 0.95;
  if (side === 2) ang += PI;
  if (DSLOT[Math.abs(side)]) { ang += Math.sign(side) * DSLOT[Math.abs(side)]; dist = 1.0; }
  else if (total === 2) { ang += (idx === 0 ? 0.65 : -0.65); dist = 1.05; }
  else if (total >= 3) { if (idx === 1) ang += 1.0; else if (idx === 2) ang -= 1.0; dist = 1.1; }
  const x = H.x + Math.cos(ang) * dist, y = H.y + Math.sin(ang) * dist;
  return { x, y, a: Math.atan2(H.y - y, H.x - x) };
};
const centerDefs = (f, hid, exceptId, grp = 0) => st.els.filter(e => e.t === 'dif' && e.id !== exceptId && e.p[f].h === hid && (e.p[f].hs || 0) === grp).sort((a, b) => a.id - b.id);
const sideOf = (A, pos) => { const B = BASK(A.y), d = dA(Math.atan2(pos.y - A.y, pos.x - A.x), Math.atan2(B.y - A.y, B.x - A.x)); const ad = Math.abs(d), sg = d > 0 ? 1 : -1;
  return ad < 0.2375 ? 0 : ad < 0.7125 ? 4 * sg : ad < 1.26 ? sg : ad < 1.88 ? 5 * sg : ad < 2.43 ? 3 * sg : ad < 2.905 ? 6 * sg : 2; };
function difSlot(A, f, pos, selfId) {   // posizione del magnete piu' vicino attorno all'attaccante A (guarda l'attaccante)
  const rA = rs(A, f), sd = sideOf(rA, pos), grp = sd === 2 ? 2 : 0, inGrp = sd === 0 || sd === 2, cd = centerDefs(f, A.id, selfId, grp);
  return Object.assign(difAt(rA, inGrp ? cd.length : 0, inGrp ? cd.length + 1 : 1, sd), { sd });
}
function attNear(x, y, f, range) { let best = null, bd = range; st.els.forEach(a => { if (a.t !== 'att') return; const q = rs(a, f), d = Math.hypot(q.x - x, q.y - y); if (d < bd) { bd = d; best = a; } }); return best; }


const rs = (el, f) => {
  const p = el.p[f], r = { t: el.t, n: el.n, v: el.v, col: el.col, role: el.role, x: p.x, y: p.y, a: p.a, h: p.h || 0 };
  if (el.t === 'palla' && p.h) { 
      const H = st.els.find(e => e.id === p.h); 
      if (H && H.p[f]) Object.assign(r, ballAt(H.p[f], p.hs)); 
  }
  if (el.t === 'dif' && p.h) { 
      const H = st.els.find(e => e.id === p.h); 
      if (H && H.p[f]) {
          const defs = centerDefs(f, p.h, -1, p.hs === 2 ? 2 : 0);
          const idx = defs.findIndex(e => e.id === el.id);
          Object.assign(r, difAt(rs(H, f), Math.max(0, idx), defs.length, p.hs || 0)); 
      }
  }
  return r;
};
const dA = (a, b) => Math.atan2(Math.sin(a - b), Math.cos(a - b));
const same = (a, b) => Math.abs(a.x - b.x) < 1e-3 && Math.abs(a.y - b.y) < 1e-3 && Math.abs(dA(a.a, b.a)) < 1e-3 && (a.h || 0) === (b.h || 0);

function setPose(el, f, patch) {
  Object.assign(el.p[f], patch, { o: true });
  if ('x' in patch || 'y' in patch) delete el.p[f].tj;
  if ('x' in patch || 'y' in patch || 'a' in patch) { delete el.p[f].sp; delete el.p[f].pv; }
  for (let j = f + 1; j < el.p.length && !el.p[j].o; j++) { el.p[j].x = el.p[f].x; el.p[j].y = el.p[f].y; el.p[j].a = el.p[f].a; el.p[j].h = el.p[f].h; if(el.p[f].hs !== undefined) el.p[j].hs = el.p[f].hs; }
}
const norm = el => { el.p[0].o = true; for (let f = 1; f < el.p.length; f++) if (!el.p[f].o && !same(el.p[f], el.p[f - 1])) el.p[f].o = true; };

const BODY = {};
function bodyPoly(t) {
  if (BODY[t]) return BODY[t];
  const P = t === 'att' ? [[-26, -12], [0, 34], [26, -12]] : [[-40, -6], [0, 30], [40, -6]], N = 28, L = [], R = [];
  for (let i = 0; i <= N; i++) {
    const u = i / N, v = 1 - u, x = v * v * P[0][0] + 2 * v * u * P[1][0] + u * u * P[2][0], y = v * v * P[0][1] + 2 * v * u * P[1][1] + u * u * P[2][1];
    const dx = 2 * v * (P[1][0] - P[0][0]) + 2 * u * (P[2][0] - P[1][0]), dy = 2 * v * (P[1][1] - P[0][1]) + 2 * u * (P[2][1] - P[1][1]), l = Math.hypot(dx, dy) || 1;
    const h = 0.5 * (1.5 + 12.5 * Math.pow(Math.sin(PI * u), 0.8));
    L.push([x - dy / l * h, y + dx / l * h]); R.push([x + dy / l * h, y - dx / l * h]);
  }
  return BODY[t] = L.concat(R.reverse());
}
function inBody(t, a, wx, wy) {
  const X = wx * S, Y = wy * S, th = a + PI / 2, c = Math.cos(th), sn = Math.sin(th), lx = X * c + Y * sn, ly = -X * sn + Y * c;
  if (lx * lx + ly * ly <= 17 * 17) return true;
  const poly = bodyPoly(t); let ins = false;
  for (let i = 0, j = poly.length - 1; i < poly.length; j = i++) {
    const xi = poly[i][0], yi = poly[i][1], xj = poly[j][0], yj = poly[j][1];
    if ((yi > ly) !== (yj > ly) && lx < (xj - xi) * (ly - yi) / (yj - yi) + xi) ins = !ins;
  }
  return ins;
}
function barDist(t, a, ux, uy) {
  const nx = -uy, ny = ux;
  for (let r = 2.4; r > 0.05; r -= 0.02) for (let k = -0.36; k <= 0.361; k += 0.06) if (inBody(t, a, ux * r + nx * k, uy * r + ny * k)) return r;
  return 0.4;
}
function bodyDist(t, a, ux, uy) { for (let r = 2.2; r > 0.05; r -= 0.02) if (inBody(t, a, ux * r, uy * r)) return r; return 0.4; }
const R0 = { att: 0.45, dif: 0.45, palla: 0.35, cono: 0.35 };
function snapArrow(k, x0, y0, x1, y1, free) {
  const els = st.els.map(e => ({ e, r: rs(e, cur) }));
  const noDif = k === 'dribble' || k === 'pass';   // attrezzatura mai agganciata; palleggio e passaggio non si agganciano ai difensori
  const near = (x, y, skip, noBall) => { let b = null, bd = 1.0; els.forEach(o => { if (o.e === skip || (noBall && o.e.t === 'palla') || o.e.t === 'cono' || (noDif && o.e.t === 'dif')) return; const d = Math.hypot(o.r.x - x, o.r.y - y); if (d < bd) { bd = d; b = o; } }); return b; };
  const A = near(x0, y0, null, false), cs = A ? A.r : { x: x0, y: y0 };
  let B = null, ce = { x: x1, y: y1 };
  if (k === 'shot') { if (!free) { ce = BASK(cs.y); B = 'hoop'; } }
  else if (k === 'pass' || k === 'screen') { const o = near(x1, y1, A && A.e, true); if (o) { B = o; ce = o.r; } }
  let dx = ce.x - cs.x, dy = ce.y - cs.y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
  const out = { x: cs.x, y: cs.y, x2: ce.x, y2: ce.y };
  if (A) { const r0 = (A.e.t === 'att' || A.e.t === 'dif') ? bodyDist(A.e.t, A.r.a, dx, dy) + 0.05 : (R0[A.e.t] || 0.4); out.x = cs.x + dx * r0; out.y = cs.y + dy * r0; }
  if (B === 'hoop') { out.x2 = ce.x - dx * 0.3; out.y2 = ce.y - dy * 0.3; }
  else if (B) { const rr = (B.e.t === 'att' || B.e.t === 'dif') ? (k === 'screen' ? barDist(B.e.t, B.r.a, -dx, -dy) + 0.15 : bodyDist(B.e.t, B.r.a, -dx, -dy) + 0.12) : 0.4; out.x2 = ce.x - dx * rr; out.y2 = ce.y - dy * rr; }
  return out;
}
function endPose(ar) { const G = geom(ar), e = at(G, G.L); return { x: ar.x2, y: ar.y2, a: Math.atan2(e.ty, e.tx) }; }
function placeEnd(m, ar) { const o = endPose(ar); m.x = m.x2 = o.x; m.y = m.y2 = o.y; m.a = o.a; m.at = ar.id; }
function turnSnap(x, y) {
  let best = null, bd = 1.8;
  st.els.forEach(e => { if (e.t !== 'att' && e.t !== 'dif') return; const r = rs(e, cur), d = Math.hypot(r.x - x, r.y - y); if (d < bd) { bd = d; best = { e, r }; } });
  if (!best) return null;
  const r = best.r; let bk = 0, pd = 1e9;
  for (let k = 0; k < 8; k++) { const an = (r.a || 0) + k * PI / 4, d = Math.hypot(r.x + Math.cos(an) * 0.9 - x, r.y + Math.sin(an) * 0.9 - y); if (d < pd) { pd = d; bk = k; } }
  const an = (r.a || 0) + bk * PI / 4, ux = Math.cos(an), uy = Math.sin(an), reach = Math.max(0.45, bodyDist(r.t, r.a || 0, ux, uy));
  const mx = r.x + ux * (reach + 0.6), my = r.y + uy * (reach + 0.6);
  return { x: mx, y: my, pv: { x: r.x + ux * 0.45, y: r.y + uy * 0.45 }, a: Math.atan2(r.y - my, r.x - mx) };
}
function markSnap(x, y, k) { if (k === 'reb' || k === 'turn') return null; let b = null, bd = 1.5; st.arrows.forEach(a => { if (a.f !== cur || isMark(a)) return; const d = Math.hypot(a.x2 - x, a.y2 - y); if (d < bd) { bd = d; b = a; } }); return b ? { ar: b } : null; }
function nearestAtt(el, f, range = 1.3) {
  const b = rs(el, f); let best = null, bd = range;
  st.els.forEach(a => { if (a.t !== 'att') return; const q = rs(a, f), d = Math.hypot(q.x - b.x, q.y - b.y); if (d < bd) { bd = d; best = a; } });
  return best;
}
function magnet(el, f) {
  const a = nearestAtt(el, f, el.t === 'dif' ? 1.6 : 1.3);
  if (a) { 
    if (el.t === 'palla') {
        const rAtt = rs(a, f);
        const rBall = el.p[f];
        const relA = Math.atan2(rBall.y - rAtt.y, rBall.x - rAtt.x) - rAtt.a;
        const side = Math.sin(relA) > 0 ? 1 : -1;
        const b = ballAt(rs(a, f), side); 
        setPose(el, f, { h: a.id, hs: side, x: b.x, y: b.y }); 
    } else if (el.t === 'dif') {
        setPose(el, f, { h: a.id, hs: sideOf(rs(a, f), el.p[f]) }); 
    }
  } else if (el.p[f].h) setPose(el, f, { h: 0 });
}
function releaseHolder(id) {
  st.els.forEach(b => { 
      if (b.t === 'palla' || b.t === 'dif') { 
          b.p.forEach((p, f) => { 
              if (p.h === id) { 
                  const r = rs(b, f); p.h = 0; p.x = r.x; p.y = r.y; if (r.a !== undefined) p.a = r.a; 
              } 
          }); 
      } 
  });
}
const state = () => JSON.stringify({ st, cur, full, nid });
const snap = () => { hist.push(state()); if (hist.length > 60) hist.shift(); redo = []; };
function updateCtxMenus() {
  const isPlayerSel = sel && sel.k === 'el' && st.els.find(e => e.id === sel.id && isP(e));
  $('posbtn').style.display = isPlayerSel ? 'flex' : 'none';
}
function restore(j) { 
  const o = JSON.parse(j); st = o.st; cur = o.cur; nid = o.nid; 
  if (!st.desc) st.desc = Array.from({length: st.nF}, () => '');
  setFull(o.full); sel = null; updateCtxMenus(); buildTl(); render(); 
}

const ICON_FULL = '<svg width="26" height="26" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="2" width="14" height="26" rx="1"/><path d="M8 15h14"/><circle cx="15" cy="15" r="3"/><rect x="11.500" y="2" width="7" height="6"/><rect x="11.500" y="22" width="7" height="6"/></svg>', ICON_HALF = '<svg width="26" height="26" viewBox="0 0 30 30" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="8" y="7" width="14" height="16" rx="1"/><rect x="11.500" y="7" width="7" height="6"/><path d="M12 23a3 3 0 0 1 6 0"/></svg>';
function placeBotw() {
  const bw = host.querySelector('.botw'); if (!bw || !cv.clientWidth) return;
  const hh = cv.clientHeight * Math.min(1, (2 * M + 14 * S) / cv.height), mg = $('magnetbtn');
  bw.style.top = Math.max(mg.offsetTop + mg.offsetHeight + 6, hh - bw.offsetHeight) + 'px';
  const br = host.querySelector('.botr'), col = br && br.parentNode;
  if (br) { let low = 0; Array.from(col.children).forEach(c => { if (c !== br && c.offsetParent) low = Math.max(low, c.offsetTop + c.offsetHeight); }); br.style.top = Math.max(low + 8, cv.clientHeight - br.offsetHeight) + 'px'; }
}
window.addEventListener('resize', function rz_placeBotw() { if (!host.isConnected) { window.removeEventListener('resize', rz_placeBotw); return; } placeBotw(); });
function setFull(f) {
  if (window.zoomReset) window.zoomReset();
  if (f && courtT === '3x3') { f = false; say('Il campo 3x3 \u00e8 solo a met\u00e0 campo.'); }
  full = f; sizeCv(); phFit();
  const b = $('mode'); b.innerHTML = full ? ICON_HALF : ICON_FULL;
  const t = full ? 'Passa a met\u00e0 campo' : 'Passa a tutto campo'; b.title = t; b.setAttribute('aria-label', t); placeBotw();
}

function handles() {
  if (!sel || play) return [];
  if (sel.k === 'ar') {
    const it = st.arrows.find(a => a.id === sel.id); if (!it || it.f !== cur) return [];
    if (isMark(it)) {
      const an = it.a == null ? -PI / 2 : it.a, r = [{ k: 'rot', x: px(it.x) + Math.cos(an) * 40, y: px(it.y) + Math.sin(an) * 40 }];
      if (it.k === 'stop2' || it.k === 'turn') r.push({ k: 'flip', x: px(it.x) - Math.cos(an) * 34, y: px(it.y) - Math.sin(an) * 34 });
      return r;
    }
    const x1 = px(it.x), y1 = px(it.y), x2 = px(it.x2), y2 = px(it.y2), c = it.bx != null;
    const r = [{ k: 'mid', x: c ? px(it.bx) : (x1 + x2) / 2, y: c ? px(it.by) : (y1 + y2) / 2 }];
    if (!ARR.includes(tool)) r.push({ k: 'start', x: x1, y: y1 }, { k: 'end', x: x2, y: y2 });
    return r;
  }
  const el = st.els.find(e => e.id === sel.id); if (!el || !isP(el)) return [];
  const p = rs(el, cur); return [{ k: 'rot', x: px(p.x) + Math.cos(p.a) * 40, y: px(p.y) + Math.sin(p.a) * 40 }];
}
function drawHandles() {
  handles().forEach(h => {
    if (h.k === 'flip') {
      g.beginPath(); g.arc(h.x, h.y, 10, 0, 2 * PI); g.fillStyle = '#fff'; g.fill(); g.strokeStyle = '#b9772f'; g.lineWidth = 2.5; g.setLineDash([]); g.stroke();
      g.beginPath(); g.moveTo(h.x - 5, h.y - 3); g.lineTo(h.x + 5, h.y - 3); g.moveTo(h.x + 2, h.y - 6); g.lineTo(h.x + 5, h.y - 3); g.lineTo(h.x + 2, h.y);
      g.moveTo(h.x + 5, h.y + 3); g.lineTo(h.x - 5, h.y + 3); g.moveTo(h.x - 2, h.y); g.lineTo(h.x - 5, h.y + 3); g.lineTo(h.x - 2, h.y + 6); g.stroke(); return;
    }
    const big = h.k === 'mid' || h.k === 'rot';
    g.beginPath(); g.arc(h.x, h.y, big ? 8 : 6, 0, 2 * PI); g.fillStyle = big ? '#b9772f' : '#fff'; g.fill();
    g.strokeStyle = big ? '#fff' : '#b9772f'; g.lineWidth = 2.5; g.setLineDash([]); g.stroke();
  });
}
const gbuf = document.createElement('canvas');
function ghostLayer(f, color) {
  const main = g; gbuf.width = baseW(); gbuf.height = baseH(); g = gbuf.getContext('2d');
  st.els.forEach(el => drawItem(rs(el, f), false));
  g.globalCompositeOperation = 'source-atop'; g.fillStyle = color; g.fillRect(0, 0, gbuf.width, gbuf.height);
  g = main; g.save(); g.globalAlpha = 0.35; g.drawImage(gbuf, 0, 0); g.restore();
}

function drawDescOverlay(text) {
  g.save();
  g.fillStyle = 'rgba(0, 0, 0, 0.55)';
  g.fillRect(0, 0, cv.width, cv.height);
  g.fillStyle = '#fff';
  g.font = 'bold 24px system-ui';
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  
  let words = text.split(' '), line = '', lines = [];
  for(let i = 0; i < words.length; i++) {
     let testLine = line + words[i] + ' ';
     if (g.measureText(testLine).width > cv.width - 60 && i > 0) { lines.push(line); line = words[i] + ' '; }
     else line = testLine;
  }
  lines.push(line);
  let startY = cv.height/2 - (lines.length * 34)/2;
  lines.forEach(l => { g.fillText(l.trim(), cv.width/2, startY); startY += 34; });
  g.restore();
}

function render(showSel = true, preview) {
  g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); vb(); court(showSel);
  st.arrows.filter(a => a.f === cur).forEach(a => drawArrow(a, showSel && sel && sel.k === 'ar' && sel.id === a.id));
  if (preview) drawArrow(preview, false);
  if (showSel && !play) { if (ghostP && cur > 0) ghostLayer(cur - 1, '#8e44ad'); if (ghostN && cur < st.nF - 1) ghostLayer(cur + 1, '#27ae60'); }
  msel = msel.filter(id => st.els.some(e => e.id === id));
  st.els.forEach(el => drawItem(rs(el, cur), showSel && ((sel && sel.k === 'el' && sel.id === el.id) || msel.includes(el.id))));
  if (showSel && drag && drag.box) {
    g.save(); g.setLineDash([6, 4]); g.strokeStyle = '#1d4f8c'; g.fillStyle = 'rgba(29,79,140,.12)'; g.lineWidth = 2;
    const bx = px(Math.min(drag.x0, drag.x1)), by = px(Math.min(drag.y0, drag.y1)), bw = Math.abs(drag.x1 - drag.x0) * S, bh = Math.abs(drag.y1 - drag.y0) * S;
    g.fillRect(bx, by, bw, bh); g.strokeRect(bx, by, bw, bh); g.restore();
  }
  
  if (showSel && drag && drag.el && drag.el.t === 'palla' && drag.moved) {
    const f0 = drag.fresh ? 0 : cur, c = nearestAtt(drag.el, f0);
    if (c) { const q = rs(c, f0); g.save(); g.strokeStyle = '#b9772f'; g.lineWidth = 3; g.setLineDash([6, 4]); g.beginPath(); g.arc(px(q.x), px(q.y), 30, 0, 2 * PI); g.stroke(); g.restore(); }
  }
  
  if (showSel && drag && drag.el && drag.el.t === 'dif' && drag.moved) {
    const f0 = drag.fresh ? 0 : cur, c = nearestAtt(drag.el, f0, 1.6);
    if (c) { const q = rs(c, f0); g.save(); g.strokeStyle = '#b9772f'; g.lineWidth = 3; g.setLineDash([6, 4]); g.beginPath(); g.arc(px(q.x), px(q.y), 30, 0, 2 * PI); g.stroke();
      const cur0 = sideOf(q, rs(drag.el, f0)); g.setLineDash([]);
      DSLOTS.forEach(k => { const d = difAt(q, 0, 1, k); g.fillStyle = k === cur0 ? '#e8892b' : 'rgba(185,119,47,.45)'; g.beginPath(); g.arc(px(d.x), px(d.y), k === cur0 ? 6 : 4, 0, 2 * PI); g.fill(); });
      g.restore(); }
  }

  if (showSel) drawHandles();
  if (pick && showSel) drawPick();
  ve(); if (showSel) { updRadial(); updAuto(); }
}
function frameAt(i, moveProgress = 1) {
  i = Math.max(0, Math.min(i, st.nF - 2));
  const u = Math.min(1, Math.max(0, moveProgress));
  const e = u < .5 ? 2 * u * u : 1 - 2 * (1 - u) * (1 - u);
  const items = st.els.map(el => { 
      const A = rs(el, i), B = rs(el, i + 1); 
      let x = A.x + (B.x - A.x) * e, y = A.y + (B.y - A.y) * e;
      const tj = el.p[i + 1].tj, ar = tj && st.arrows.find(q => q.id === tj && q.f === i && !isMark(q));
      if (ar) {
        const G = geom(ar), m = v => ({ x: (v.x - M) / S, y: (v.y - M) / S }), P0 = m(at(G, 0)), P1 = m(at(G, G.L)), Pe = m(at(G, G.L * e));
        x = Pe.x + (1 - e) * (A.x - P0.x) + e * (B.x - P1.x); y = Pe.y + (1 - e) * (A.y - P0.y) + e * (B.y - P1.y);
      }
      const spn = el.p[i + 1].sp, pvt = el.p[i + 1].pv;
      if (pvt && spn !== undefined) { const q = spn * e, dx = A.x - pvt.x, dy = A.y - pvt.y; x = pvt.x + Math.cos(q) * dx - Math.sin(q) * dy; y = pvt.y + Math.sin(q) * dx + Math.cos(q) * dy; }
      return { t: el.t, n: el.n, v: el.v, col: el.col, role: el.role, x, y, a: spn !== undefined ? A.a + spn * e : A.a + dA(B.a, A.a) * e }; 
  });
  st.els.forEach((el, k) => {
    const hA = el.t === 'palla' && el.p[i].h;
    if (hA && hA === el.p[i + 1].h) { const hi = st.els.findIndex(q => q.id === hA); if (hi >= 0) Object.assign(items[k], ballAt(items[hi], el.p[i].hs)); }
    const hD = el.t === 'dif' && el.p[i].h;
    if (hD && hD === el.p[i + 1].h) { const hi = st.els.findIndex(q => q.id === hD); if (hi >= 0) { const defs = centerDefs(i, hD, -1, el.p[i].hs === 2 ? 2 : 0); Object.assign(items[k], difAt(items[hi], Math.max(0, defs.findIndex(e => e.id === el.id)), defs.length, el.p[i].hs || 0)); } }
    else if (el.t === 'dif' && el.p[i + 1].h) { const hi = st.els.findIndex(q => q.id === el.p[i + 1].h); if (hi >= 0) items[k].a = Math.atan2(items[hi].y - items[k].y, items[hi].x - items[k].x); }
  });
  return items;
}
function renderPlay(pos, animSettings) { 
  const { animArrows = false, showDesc = false } = animSettings || {};
  g.fillStyle = '#fff'; g.fillRect(0, 0, cv.width, cv.height); vb(); court(); 
  
  const i = Math.min(Math.floor(pos), st.nF - 2 < 0 ? 0 : st.nF - 2);
  let local_p = pos - i;
  if (st.nF < 2) local_p = 0;
  
  let arrowProgress = 1, showOverlay = false, moveProgress = local_p;
  const hasDesc = showDesc && st.desc[i] && st.desc[i].trim() !== '';
  
  if ((animArrows || showDesc) && st.nF >= 2) {
      let p_arrow = animArrows ? 0.3 : 0;
      let p_pause = hasDesc ? 0.4 : (animArrows ? 0.05 : 0);
      let p_move = 1.0 - p_arrow - p_pause;
      
      if (local_p < p_arrow) { 
         arrowProgress = local_p / p_arrow; 
         moveProgress = 0; 
      } else if (local_p < p_arrow + p_pause) { 
         arrowProgress = 1; 
         moveProgress = 0; 
         if (hasDesc) showOverlay = true; 
      } else { 
         arrowProgress = 1; 
         moveProgress = (local_p - p_arrow - p_pause) / p_move; 
      }
  }
  
  st.arrows.filter(a => a.f === i).forEach(a => drawArrow(a, false, arrowProgress));
  
  if (st.nF >= 2) {
      frameAt(i, moveProgress).forEach(it => drawItem(it, false));
  } else {
      st.els.forEach(el => drawItem(rs(el, 0), false));
  }
  
  ve();
  if (showOverlay) {
      drawDescOverlay(st.desc[i]);
  }
}

function injectFrame() { 
  st.els.forEach(el => { const n = Object.assign({}, el.p[el.p.length - 1], { o: false }); delete n.tj; delete n.sp; delete n.pv; el.p.push(n); }); 
  st.desc.push('');
  st.nF++; cur = st.nF - 1;
}
function afterEdit() { buildTl(); render(); }
function addFrame() { if (st.nF >= MAXF) return; if (busy()) return; if (play) stopPlay(); snap(); injectFrame(); sel = null; updateCtxMenus(); afterEdit(); }
// copia del frame corrente subito dopo: tra i due frame nessun movimento (via tj, sp, pv); il movimento verso il frame seguente segue le frecce copiate
function dupFrame() {
  if (st.nF >= MAXF) return; if (busy()) return; if (play) stopPlay(); snap();
  const i = cur, j = i + 1, idm = new Map();
  st.arrows.forEach(a => { if (a.f > i) a.f++; });
  const cp = st.arrows.filter(a => a.f === i).map(a => { const c = JSON.parse(JSON.stringify(a)); c.id = nid++; c.f = j; idm.set(a.id, c.id); return c; });
  cp.forEach(c => { if (c.at != null && idm.has(c.at)) c.at = idm.get(c.at); });
  st.arrows.push(...cp);
  st.els.forEach(el => {
    const n = Object.assign({}, el.p[i], { o: true }); delete n.tj; delete n.sp; delete n.pv; el.p.splice(j, 0, n);   // o true = posa propria: spostando un giocatore nel frame originale la copia non cambia (con il + invece resta collegata)
    const nx = el.p[j + 1]; if (nx && nx.tj != null && idm.has(nx.tj)) nx.tj = idm.get(nx.tj);
    norm(el);
  });
  st.desc.splice(j, 0, st.desc[i] || '');
  st.nF++; cur = j; sel = null; updateCtxMenus(); afterEdit();
}
// transizione dal frame t-1 al frame t dopo Elimina/Sposta frame: tj deve indicare una freccia del frame t-1, altrimenti si cerca una freccia equivalente (stesso tipo, stessi estremi) o si toglie tj;
// il giro (sp, pv) resta solo se la posa di partenza non cambia, perche frameAt ruota la posa di partenza attorno al perno: con un altro punto di partenza il giocatore salterebbe a fine movimento
function fixTr(t, gone, A0) {
  if (t < 1 || t >= st.nF) return;
  const nr = (a, b) => a != null && b != null && Math.abs(a - b) < 0.05, ok = id => st.arrows.some(q => q.id === id && q.f === t - 1 && !isMark(q));
  st.els.forEach(el => {
    const k = el.p[t]; if (!k) return;
    if (k.tj != null && !ok(k.tj)) {
      const o = st.arrows.find(q => q.id === k.tj) || (gone || []).find(q => q.id === k.tj);
      const cu = (u, v) => (u == null && v == null) || nr(u, v);
      const eq = o && st.arrows.find(q => q.f === t - 1 && !isMark(q) && q.k === o.k && nr(q.x, o.x) && nr(q.y, o.y) && nr(q.x2, o.x2) && nr(q.y2, o.y2) && cu(q.bx, o.bx) && cu(q.by, o.by));
      if (eq) k.tj = eq.id; else delete k.tj;
    }
    if (k.sp !== undefined || k.pv) {
      const a0 = A0 && A0.get(el.id), a1 = rs(el, t - 1);
      if (!a0 || !nr(a0.x, a1.x) || !nr(a0.y, a1.y) || !((a0.a == null && a1.a == null) || Math.abs(dA(a0.a, a1.a)) < 0.05)) { delete k.sp; delete k.pv; }
    }
  });
}
function moveFrame(i, j) {
  if (j < 0 || j >= st.nF) return; if (busy()) return; if (play) stopPlay(); snap();
  const T = [Math.min(i, j), Math.max(i, j), Math.max(i, j) + 1], oi = t => t === i ? j : t === j ? i : t;
  const A0 = T.map(t => { const f = oi(t) - 1; return f >= 0 && f < st.nF ? new Map(st.els.map(el => [el.id, rs(el, f)])) : null; });
  st.els.forEach(el => { [el.p[i], el.p[j]] = [el.p[j], el.p[i]]; norm(el); });
  st.arrows.forEach(a => { if (a.f === i) a.f = j; else if (a.f === j) a.f = i; });
  T.forEach((t, n) => fixTr(t, null, A0[n])); st.els.forEach(el => { delete el.p[0].tj; delete el.p[0].sp; delete el.p[0].pv; });   // il primo frame non ha transizione
  let temp = st.desc[i]; st.desc[i] = st.desc[j]; st.desc[j] = temp;
  cur = j; afterEdit();
}
function delFrame() {
  if (st.nF < 2) return; if (busy()) return; if (play) stopPlay(); snap(); const i = cur;
  const gone = st.arrows.filter(a => a.f === i), A0 = new Map(st.els.map(el => [el.id, rs(el, i)]));
  st.els.forEach(el => { el.p.splice(i, 1); norm(el); });
  st.arrows = st.arrows.filter(a => a.f !== i); st.arrows.forEach(a => { if (a.f > i) a.f--; });
  st.desc.splice(i, 1);
  st.nF--; fixTr(i, gone, A0); st.els.forEach(el => { delete el.p[0].tj; delete el.p[0].sp; delete el.p[0].pv; }); cur = Math.min(cur, st.nF - 1); sel = null; updateCtxMenus(); afterEdit();
}
const mkb = (txt, cls, fn, dis, label) => { const b = document.createElement('button'); b.type = 'button'; b.className = cls || ''; b.textContent = txt; b.setAttribute('aria-label', label); b.disabled = !!dis; b.onclick = fn; return b; };
function buildTl() {
  tl.replaceChildren();
  for (let i = 0; i < st.nF; i++) {
    if (i === cur) {
      const wrap = document.createElement('div'); wrap.className = 'frs-wrap';
      const w = document.createElement('div'); w.className = 'frs';
      w.append(mkb('\u2039', '', () => moveFrame(i, i - 1), i === 0, 'Sposta a sx'), mkb(String(i + 1), 'num', () => {}, false, 'Frame ' + (i + 1)), mkb('\u203a', '', () => moveFrame(i, i + 1), i === st.nF - 1, 'Sposta a dx'));
      wrap.append(w);
      tl.append(wrap);
    } else tl.append(mkb(String(i + 1), 'fr', () => { if (busy()) return; if (play) stopPlay(); cur = i; sel = null; updateCtxMenus(); afterEdit(); }, false, 'Vai al frame ' + (i + 1)));
  }
  if (st.nF < MAXF) { tl.append(mkb('+', 'fr', addFrame, false, 'Aggiungi un frame')); const dp = mkb(String.fromCharCode(10697), 'fr', dupFrame, false, 'Duplica il frame'); dp.title = 'Duplica il frame'; tl.append(dp); }
  $('tdel').disabled = st.nF < 2;
  
  $('fdesc').value = st.desc[cur] || '';
  updDesc();
  if (host.classList.contains('ph')) phSync();   // classe e non isPh: buildTl potrebbe girare prima che isPh sia definita
}
const PLAY_I = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M7 4l13 8-13 8z"/></svg>', PAUSE_I = '<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M6 4h4v16H6zM14 4h4v16h-4z"/></svg>';
function updPlay() { const b = $('play'); b.innerHTML = play ? PAUSE_I : PLAY_I; b.setAttribute('aria-label', play ? 'Pausa' : 'Riproduci'); b.title = play ? 'Pausa' : 'Riproduci l\'animazione'; }
function togglePlay() {
  if (play) { if (play.rec) say('Sto creando il video: aspetta.'); else stopPlay(); return; }
  if (st.nF < 2) { say('Aggiungi almeno un secondo frame con il pulsante + per vedere l\u2019animazione.'); return; }
  sel = null; updateCtxMenus(); let P = cur >= st.nF - 1 ? 0 : cur, lt = null, last = -1;
  play = { raf: 0 }; updPlay(); say('Riproduzione\u2026');
  const tick = now => {
    if (!host.isConnected) return;
    if (lt === null) lt = now;
    P += Math.min(100, Math.max(0, now - lt)) / STEP * speed; lt = now;
    let pos = P;
    if (pos >= st.nF - 1) {
      if (!loop) { cur = st.nF - 1; stopPlay(); return; }
      if (pos >= st.nF - 1 + 0.5) { P = 0; pos = 0; } else pos = st.nF - 1;
    }
    cur = Math.floor(pos); if (cur !== last) { last = cur; buildTl(); }
    renderPlay(pos, { animArrows: false }); play.raf = requestAnimationFrame(tick);
  };
  play.raf = requestAnimationFrame(tick);
}
function stopPlay() { if (play && play.rec) return; if (play) cancelAnimationFrame(play.raf); play = null; updPlay(); say(''); buildTl(); render(); }

function executeMacro(k, p1, p2) {
  if (st.nF + 2 > MAXF) { say('Non ci sono abbastanza frame liberi per la macro.'); return; }
  snap();
  const ball = st.els.find(e => e.t === 'palla');
  if (k === 'daievai') {
    injectFrame();
    if (ball) setPose(ball, cur, { h: p2.id, hs: 1 });
    injectFrame();
    const canestroY = full ? 14 : 1.575, canestroX = 7.5;
    setPose(p1, cur, { x: canestroX, y: canestroY + (full ? 0 : 2) });
  } else if (k === 'handoff') {
    const r1 = rs(p1, cur), r2 = rs(p2, cur), B = BASK(r2.y), face = q => Math.atan2(BASK(q.y).y - q.y, 7.5 - q.x);
    let dx = r1.x - r2.x, dy = r1.y - r2.y; const L = Math.hypot(dx, dy) || 1; dx /= L; dy /= L;
    const H = clampP({ x: r2.x + dx * 1.1, y: r2.y + dy * 1.1 });
    let nx = -dy, ny = dx; if ((B.x - H.x) * nx + (B.y - H.y) * ny < 0) { nx = -nx; ny = -ny; }
    const R1 = clampP({ x: H.x + nx * 0.9, y: H.y + ny * 0.9 });
    injectFrame();
    setPose(p1, cur, { x: H.x, y: H.y, a: face(H) }); setPose(p2, cur, { x: R1.x, y: R1.y, a: face(R1) });
    injectFrame();
    if (ball) setPose(ball, cur, { h: p2.id, hs: 1 });
    const bx = B.x - R1.x, by = B.y - R1.y, bl = Math.hypot(bx, by) || 1, run = Math.min(3, Math.max(0, bl - 2.5));
    const R2 = { x: R1.x + bx / bl * run, y: R1.y + by / bl * run };
    setPose(p2, cur, { x: R2.x, y: R2.y, a: face(R2) });
  } else if (k === 'pnr') {
    injectFrame();
    const r1 = rs(p1, cur);
    const dx = r1.x < 7.5 ? 0.8 : -0.8;
    setPose(p2, cur, { x: r1.x + dx, y: r1.y + 0.8 });
    injectFrame();
    setPose(p1, cur, { x: r1.x + dx * 2.5, y: r1.y - 2 });
    setPose(p2, cur, { x: 7.5, y: (full ? 14 : 1.575) + 3 });
  }
  sel = null; updateCtxMenus(); afterEdit();
}

function ovl(t1, a1, x1, y1, t2, a2, x2, y2) {
  if (t1 === 'cono' || t2 === 'cono') {
    const [ct, ca, cx, cy, ot, oa, ox, oy] = t1 === 'cono' ? [t1, a1, x1, y1, t2, a2, x2, y2] : [t2, a2, x2, y2, t1, a1, x1, y1];
    if (ot === 'cono') return Math.hypot(cx - ox, cy - oy) < 0.7;
    for (let k = 0; k < 8; k++) { const q = k * PI / 4; if (inBody(ot, oa, cx + Math.cos(q) * 0.3 - ox, cy + Math.sin(q) * 0.3 - oy)) return true; }
    return inBody(ot, oa, cx - ox, cy - oy);
  }
  const chk = (ta, aa, xa, ya, tb, ab, xb, yb) => {
    const th = aa + PI / 2, c = Math.cos(th), sn = Math.sin(th);
    return bodyPoly(ta).concat([[0, 0]]).some(q => inBody(tb, ab, (q[0] * c - q[1] * sn) / S + xa - xb, (q[0] * sn + q[1] * c) / S + ya - yb));
  };
  return chk(t1, a1, x1, y1, t2, a2, x2, y2) || chk(t2, a2, x2, y2, t1, a1, x1, y1);
}
function resolveEnd(f, arrs, baseCur) {
  const solid = e => e.t === 'att' || e.t === 'dif' || e.t === 'cono';
  const pose = e => { const r = rs(e, f); return { x: r.x, y: r.y, a: r.a || 0 }; };
  const clash = (e, q) => st.els.some(o => o !== e && solid(o) && (() => { const r = pose(o); return Math.hypot(r.x - q.x, r.y - q.y) < 2.4 && ovl(e.t, q.a, q.x, q.y, o.t, r.a, r.x, r.y); })());
  const moved = [];
  st.els.forEach(e => { if (!solid(e) || e.t === 'cono') return; if (e.t === 'dif' && e.p[f].h) return; const A = rs(e, baseCur), B = rs(e, f); if (Math.hypot(A.x - B.x, A.y - B.y) > 0.01 || Math.abs(dA(B.a, A.a)) > 0.01) moved.push(e); });
  moved.forEach(e => {
    const q0 = pose(e); if (!clash(e, q0)) return;
    let best = null;
    for (let d = 0; d <= 1.6 && !best; d += 0.1) {
      const dirs = d === 0 ? [0] : Array.from({ length: 16 }, (_, k) => k * PI / 8);
      let bc = 1e9;
      dirs.forEach(dir => [0, 0.26, -0.26, 0.52, -0.52, 0.8, -0.8, 1.1, -1.1].forEach(da => {
        const q = clampP({ x: q0.x + Math.cos(dir) * d, y: q0.y + Math.sin(dir) * d }); q.a = q0.a + da;
        const cost = Math.hypot(q.x - q0.x, q.y - q0.y) + Math.abs(da) * 0.35;
        if (cost < bc && !clash(e, q)) { bc = cost; best = q; }
      }));
    }
    if (best) setPose(e, f, { x: best.x, y: best.y, a: best.a });
  });
}
$('autobtn').onclick = () => {
  if (busy()) return; if (play) stopPlay();
  const chk0 = autoCheck(); if (!chk0.ok) { say(chk0.why); return; }
  const arrs = st.arrows.filter(a => a.f === cur && !isMark(a));
  const syms = st.arrows.filter(a => a.f === cur && SYMS.includes(a.k));
  if (!arrs.length && !syms.length) { say('Disegna almeno una freccia o un simbolo (consegnato, giro, rimbalzo) per usare Auto-Anima.'); return; }
  if (st.nF >= MAXF) { say('Hai raggiunto il limite massimo di frame.'); return; }
  if (cur !== st.nF - 1) { say('Auto-Anima parte dall\u2019ultimo frame: selezionalo e riprova.'); return; }
  snap();
  const baseCur = cur;
  injectFrame();
  const newF = st.nF - 1;
  const ball = st.els.find(e => e.t === 'palla');
  
  arrs.forEach(a => {
    let bestDist = 2, actor = null;
    st.els.forEach(el => {
       if (el.t === 'cono' || el.t === 'palla' || el.t === 'staff') return;
       const r = rs(el, baseCur); 
       const d = Math.hypot(r.x - a.x, r.y - a.y);
       if (d < bestDist) { bestDist = d; actor = el; }
    });
    
    const x = a.x2, y = a.y2;
    const G = geom(a);
    const last = G.pts[G.pts.length - 1], prev = G.pts[Math.max(0, G.pts.length - 5)];
    const ang = Math.atan2(last.y - prev.y, last.x - prev.x);
    
    if (a.k === 'pass' || a.k === 'shot') {
       if (ball) {
           if (a.k === 'shot') {
               { let bx = x, by = y; const ry = (full && y > 14) ? 26.425 : 1.575; if (Math.hypot(x - 7.5, y - ry) < 0.7) { bx = 7.5; by = ry; } setPose(ball, newF, { h: 0, hs: 1, x: bx, y: by }); ball.p[newF].tj = a.id; }
           } else {
               let rec = null, rDist = 2;
               st.els.forEach(e => {
                 if (e.t !== 'att') return;
                 const r = rs(e, baseCur);
                 const d = Math.hypot(r.x - x, r.y - y);
                 if (d < rDist) { rDist = d; rec = e; }
               });
               if (rec) setPose(ball, newF, { h: rec.id, hs: 1 });
               else setPose(ball, newF, { h: 0, hs: 1, x: x, y: y });
               ball.p[newF].tj = a.id;
           }
       }
    } else if (actor) {
       setPose(actor, newF, { x: x, y: y, a: ang }); actor.p[newF].tj = a.id;
    }
  });
  const normA = v => Math.atan2(Math.sin(v), Math.cos(v)), notes = [];
  syms.forEach(m => {
    if (m.k === 'turn') {
      const pv0 = m.pv || { x: m.x, y: m.y };
      let best = null, bd = 1.1;
      st.els.forEach(e => { if (e.t !== 'att' && e.t !== 'dif') return; const r = rs(e, baseCur), d = Math.hypot(r.x - pv0.x, r.y - pv0.y); if (d < bd) { bd = d; best = e; } });
      if (!best) return;
      const r0 = rs(best, baseCur), r1 = rs(best, newF), sp = (m.m ? -1 : 1) * PI;
      if (best.t === 'dif' && best.p[newF].h) setPose(best, newF, { h: 0, hs: 0, x: r1.x, y: r1.y, a: r1.a });
      const dx = r0.x - pv0.x, dy = r0.y - pv0.y, rx = pv0.x + Math.cos(sp) * dx - Math.sin(sp) * dy, ry = pv0.y + Math.sin(sp) * dx + Math.cos(sp) * dy, nx = Math.min(W, Math.max(0, rx)), ny = Math.min(Hm(), Math.max(0, ry));
      // se il limite del campo sposta il punto di arrivo o se l arco esce dal campo, niente rotazione: movimento rettilineo fino al punto limitato (evita il salto a fine giro)
      let inC = Math.hypot(nx - rx, ny - ry) <= 0.05;
      for (let s = 1; s < 16 && inC; s++) { const q = sp * s / 16, ax = pv0.x + Math.cos(q) * dx - Math.sin(q) * dy, ay = pv0.y + Math.sin(q) * dx + Math.cos(q) * dy; if (ax < -0.05 || ax > W + 0.05 || ay < -0.05 || ay > Hm() + 0.05) inC = false; }
      setPose(best, newF, { x: nx, y: ny, a: normA(r0.a + sp) }); if (inC) { best.p[newF].sp = sp; best.p[newF].pv = { x: pv0.x, y: pv0.y }; } notes.push('giro');
    } else if (m.k === 'hand' && ball) {
      if (ball.p[newF].h !== ball.p[baseCur].h) return;
      const hid = ball.p[baseCur].h, H = hid && st.els.find(e => e.id === hid); if (!H) return;
      const dm = r => Math.hypot(r.x - m.x, r.y - m.y), hA = rs(H, baseCur), hB = rs(H, newF);
      if (Math.min(dm(hA), dm(hB)) > 3.2) return;
      const cand = st.els.filter(e => e.t === 'att' && e.id !== hid && Math.min(dm(rs(e, baseCur)), dm(rs(e, newF))) < 3.2);
      if (!cand.length) return;
      cand.sort((a, b2) => Math.min(dm(rs(a, baseCur)), dm(rs(a, newF))) - Math.min(dm(rs(b2, baseCur)), dm(rs(b2, newF))));
      const rec = cand[0], rr = rs(rec, newF), rel = Math.atan2(hB.y - rr.y, hB.x - rr.x) - rr.a;
      setPose(ball, newF, { h: rec.id, hs: Math.sin(rel) > 0 ? 1 : -1 }); notes.push('consegna');
    } else if (m.k === 'reb' && ball) {
      let rec = null, rd = 1.6;
      st.els.forEach(e => { if (e.t !== 'att') return; const r = rs(e, newF), d = Math.hypot(r.x - m.x, r.y - m.y); if (d < rd) { rd = d; rec = e; } });
      if (rec) { const rr = rs(rec, newF), rel = Math.atan2(m.y - rr.y, m.x - rr.x) - rr.a; setPose(ball, newF, { h: rec.id, hs: Math.sin(rel) > 0 ? 1 : -1 }); }
      else setPose(ball, newF, { h: 0, hs: 1, x: m.x, y: m.y });
      notes.push('rimbalzo');
    }
  });
  resolveEnd(newF, arrs, baseCur);
  sel = null; updateCtxMenus(); afterEdit();
  say('Fatto! Clicca Play per vedere l\'azione.');
};

const FORMS = {
  a_5out: { kind: 'att', name: '5 out', pos: [[7.5, 9.4], [2.6, 7.6], [12.4, 7.6], [0.5, 2.4], [14.5, 2.4]] },
  a_4out1: { kind: 'att', name: '4 out 1 in', pos: [[7.5, 9.4], [2.6, 7.6], [12.4, 7.6], [14.5, 2.4], [5.05, 1.75]] },
  a_box: { kind: 'att', name: 'Box', pos: [[7.5, 9.4], [5.1, 5.8], [9.9, 5.8], [5.05, 1.75], [9.95, 1.75]] },
  a_14high: { kind: 'att', name: '1-4 alto', pos: [[7.5, 9.4], [2.5, 6.3], [5.2, 6.3], [9.8, 6.3], [12.5, 6.3]] },
  d_man: { kind: 'def', man: true, name: 'Difesa a uomo' },
  d_23: { kind: 'def', name: 'Zona 2-3', pos: [[5.0, 5.6], [10.0, 5.6], [3.5, 2.4], [7.5, 2.9], [11.5, 2.4]] },
  d_32: { kind: 'def', name: 'Zona 3-2', pos: [[3.8, 6.0], [7.5, 6.8], [11.2, 6.0], [5.5, 2.7], [9.5, 2.7]] },
  d_131: { kind: 'def', name: 'Zona 1-3-1', pos: [[7.5, 7.0], [3.2, 4.6], [7.5, 4.2], [11.8, 4.6], [7.5, 2.5]] },
  d_p1211: { kind: 'def', press: true, name: 'Pressing 1-2-1-1', pos: [[7.5, 3.5], [4.5, 8.0], [10.5, 8.0], [7.5, 13.5], [7.5, 19.5]] },
  d_p221: { kind: 'def', press: true, name: 'Pressing 2-2-1', pos: [[5.5, 3.2], [9.5, 3.2], [3.5, 9.0], [11.5, 9.0], [7.5, 16.5]] }
};
const PICKC = ['rgba(41,128,185,.32)', 'rgba(230,126,34,.32)'];
function buildRegs(def) {
  const L = px(0), R = px(W), M2 = px(7.5), T = px(0), B = px(Hm()), MID = px(14);
  if (def.press) return [
    { x0: L, y0: T, x1: R, y1: MID, end: 'top', side: 'sx', label: 'MET\u00c0 ALTA', c: PICKC[0] },
    { x0: L, y0: MID, x1: R, y1: B, end: 'bottom', side: 'sx', label: 'MET\u00c0 BASSA', c: PICKC[1] }];
  if (!full) return [
    { x0: L, y0: T, x1: M2, y1: B, end: 'top', side: 'sx', label: 'SINISTRA', c: PICKC[0] },
    { x0: M2, y0: T, x1: R, y1: B, end: 'top', side: 'dx', label: 'DESTRA', c: PICKC[1] }];
  return [
    { x0: L, y0: T, x1: M2, y1: MID, end: 'top', side: 'sx', label: 'ALTO SINISTRA', c: PICKC[0] },
    { x0: M2, y0: T, x1: R, y1: MID, end: 'top', side: 'dx', label: 'ALTO DESTRA', c: PICKC[1] },
    { x0: L, y0: MID, x1: M2, y1: B, end: 'bottom', side: 'sx', label: 'BASSO SINISTRA', c: PICKC[1] },
    { x0: M2, y0: MID, x1: R, y1: B, end: 'bottom', side: 'dx', label: 'BASSO DESTRA', c: PICKC[0] }];
}
function drawPick() {
  g.save();
  pick.regs.forEach(r => {
    g.fillStyle = r.c; g.fillRect(r.x0, r.y0, r.x1 - r.x0, r.y1 - r.y0);
    g.strokeStyle = '#fff'; g.lineWidth = 3; g.setLineDash([]); g.strokeRect(r.x0, r.y0, r.x1 - r.x0, r.y1 - r.y0);
    g.fillStyle = '#13202c'; g.font = 'bold 22px system-ui'; g.textAlign = 'center'; g.textBaseline = 'middle';
    utxt(r.label, (r.x0 + r.x1) / 2, (r.y0 + r.y1) / 2);
  });
  g.restore();
}
function startPick(def) {
  if (busy()) return; if (play) stopPlay();
  sel = null; updateCtxMenus(); mac = { on: false, k: '', step: 0, p1: null }; $('macrobtn').setAttribute('aria-pressed', 'false');
  pick = { def, regs: buildRegs(def) };
  showMacroGuide(def.press ? 'Scegli la met\u00e0 del campo dove parte il pressing' : 'Scegli il lato: clicca una delle met\u00e0 colorate');
  render();
}
function applyForm(def, reg) {
  if (busy()) return;
  const mir = !!(reg && reg.side === 'dx'), bot = !!(reg && reg.end === 'bottom');
  const P = pt => ({ x: mir ? W - pt[0] : pt[0], y: bot ? 28 - pt[1] : pt[1] });
  const mk = (t, n, q, a, h) => ({ id: nid++, t, n, p: Array.from({ length: st.nF }, (_, f) => ({ x: q.x, y: q.y, a, o: f === 0, h: h || 0, hs: t === 'palla' ? 1 : 0 })) });
  if (def.man) {
    const atts = st.els.filter(e => e.t === 'att').sort((a, b) => a.n - b.n);
    if (!atts.length) { say('Per la difesa a uomo servono gli attaccanti: scegli prima una formazione d\u2019attacco.'); return; }
    snap(); st.els = st.els.filter(e => e.t !== 'dif');
    atts.slice(0, MAXP).forEach(a => { const d = difAt(rs(a, 0), 0, 1, 0); st.els.push(mk('dif', a.n, d, d.a, a.id)); });
  } else if (def.kind === 'att') {
    snap();
    st.els.filter(e => e.t === 'att').forEach(e => releaseHolder(e.id));
    st.els = st.els.filter(e => e.t !== 'att');
    const made = def.pos.map((pt, i) => { const q = P(pt), B = BASK(q.y), el = mk('att', i + 1, q, Math.atan2(B.y - q.y, 7.5 - q.x)); st.els.push(el); return el; });
    let ball = st.els.find(e => e.t === 'palla');
    if (!ball) { ball = mk('palla', 1, { x: 7.5, y: 12 }, 0); st.els.push(ball); }
    ball.p.forEach(p => { p.h = made[0].id; p.hs = 1; });
  } else {
    snap(); st.els = st.els.filter(e => e.t !== 'dif');
    if (def.press && !full) setFull(true);
    def.pos.forEach((pt, i) => { const q = P(pt); st.els.push(mk('dif', i + 1, q, def.press ? (bot ? PI / 2 : -PI / 2) : backA(q.x, q.y))); });
  }
  sel = null; updateCtxMenus(); afterEdit(); say(def.name + ' applicata.');
}
host.querySelectorAll('[data-form]').forEach(b => b.addEventListener('click', () => {
  const def = FORMS[b.dataset.form]; closeMenu();
  if (def.man) applyForm(def, null); else startPick(def);
}));
function raw(e) {
  const r = cv.getBoundingClientRect(), cx = (e.clientX - r.left) * cv.width / r.width, cy = (e.clientY - r.top) * cv.height / r.height;
  let bx = cx, by = cy; const bw = baseW(), bh = baseH();
  if (rot === 1) { bx = cy; by = bh - cx; } else if (rot === 2) { bx = bw - cx; by = bh - cy; } else if (rot === 3) { bx = bw - cy; by = cx; }
  return { cx: bx, cy: by, x: (bx - M) / S, y: (by - M) / S };
}
const kz = () => { const w = cv.getBoundingClientRect().width; return w > 0 ? w / cv.width : 1; };
const clampP = p => ({ x: Math.min(W, Math.max(0, p.x)), y: Math.min(Hm(), Math.max(0, p.y)) });
function hit(p, withArrows) {
  for (let i = st.els.length - 1; i >= 0; i--) { const r = rs(st.els[i], cur); if (Math.hypot(r.x - p.x, r.y - p.y) < Math.max(st.els[i].t === 'palla' ? 0.5 : 0.9, (st.els[i].t === 'palla' ? 18 : 24) / (S * kz()))) return { k: 'el', id: st.els[i].id }; }
  if (withArrows) for (let i = st.arrows.length - 1; i >= 0; i--) if (st.arrows[i].f === cur && arrowDist(p, st.arrows[i]) < Math.max(24, 26 / kz())) return { k: 'ar', id: st.arrows[i].id };
  return null;
}
function nextN(t) {
  const used = st.els.filter(e => e.t === t).map(e => e.n);
  for (let n = 1; n <= MAXP; n++) if (!used.includes(n)) return n;
  return 0;
}

cv.addEventListener('pointerdown', e => {
  if (play) return;
  const r = raw(e), p = clampP(r);
  

  if (pick) {
    const rg = pick.regs.find(q => r.cx >= q.x0 && r.cx <= q.x1 && r.cy >= q.y0 && r.cy <= q.y1);
    if (rg) { const d = pick.def; pick = null; hideMacroGuide(); applyForm(d, rg); } else say('Clicca dentro il campo, su una delle met\u00e0 colorate.');
    return;
  }
  if (mac.on) {
    const hs = hit(p, false);
    if (hs && hs.k === 'el') {
      const el = st.els.find(q => q.id === hs.id);
      if (el.t === 'att') {
        if (mac.step === 0) {
          mac.p1 = el; mac.step = 1;
          showMacroGuide('Passo 2: Clicca sul secondo giocatore');
        } else if (mac.step === 1 && el.id !== mac.p1.id) {
          showMacroGuide('Creazione in corso...');
          setTimeout(() => {
            executeMacro(mac.k, mac.p1, el);
            mac = { on: false, k: '', step: 0, p1: null };
            $('macrobtn').setAttribute('aria-pressed', 'false');
            hideMacroGuide();
            say('Macro applicata! Premi Play per vederla.');
          }, 300);
        }
      } else showMacroGuide('Errore: devi cliccare su un ATTACCANTE.');
    } else showMacroGuide('Errore: devi cliccare su un ATTACCANTE.');
    return;
  }
  // telefono: se il tocco e piu vicino al centro del giocatore selezionato che al pallino di rotazione, vince il corpo (si sposta, non si ruota)
  const phSelEl = isPh() && sel && sel.k === 'el' ? st.els.find(q => q.id === sel.id) : null, phC = phSelEl ? rs(phSelEl, cur) : null;
  const hh = handles().find(h => Math.hypot(h.x - r.cx, h.y - r.cy) < Math.max(18, 26 / kz()) && !(phC && h.k === 'rot' && Math.hypot(px(phC.x) - r.cx, px(phC.y) - r.cy) <= Math.hypot(h.x - r.cx, h.y - r.cy)));
  if (hh) {
    const tar = sel.k === 'ar' ? st.arrows.find(q => q.id === sel.id) : null;
    if (hh.k === 'flip') { snap(); tar.m = tar.m ? 0 : 1; say(tar.k !== 'stop2' ? 'Verso del giro invertito.' : tar.m ? 'Arresto sinistro: il piede perno \u00e8 a sinistra.' : 'Arresto destro: il piede perno \u00e8 a destra.'); render(); return; }
    drag = { h: hh.k, tel: sel.k === 'el' ? st.els.find(q => q.id === sel.id) : null, tar, moved: false }; cv.setPointerCapture(e.pointerId); return;
  }
  if (ARR.includes(tool)) {
    const hs = hit(p, true);
    drag = { arrow: true, x: p.x, y: p.y, rx: p.x, ry: p.y, x2: p.x, y2: p.y, k: tool, pend: hs, was: !!(hs && sel && sel.k === hs.k && sel.id === hs.id), movedFar: false, free: false };
    if (tool === 'shot') { const d0 = drag; d0.holdT = setTimeout(() => { if (drag === d0 && !d0.movedFar) { d0.free = true; say('Direzione libera: trascina per scegliere dove tirare.'); } }, 450); }
    if (!hs) { sel = null; updateCtxMenus(); }
    cv.setPointerCapture(e.pointerId); render(); return;
  }
  if (!tool) {
    const h0 = hit(p, true);
    if (h0 && h0.k === 'el' && msel.length > 1 && msel.includes(h0.id)) {
      drag = { group: true, sx: p.x, sy: p.y, moved: false, orig: new Map(msel.map(id => { const el = st.els.find(q => q.id === id), r0 = rs(el, cur); return [id, { x: r0.x, y: r0.y }]; })) };
      cv.setPointerCapture(e.pointerId); return;
    }
    if (!h0) { sel = null; msel = []; updateCtxMenus(); drag = { box: true, x0: p.x, y0: p.y, x1: p.x, y1: p.y }; cv.setPointerCapture(e.pointerId); render(); return; }
    msel = [];
  }
  let s = hit(p, !tool), fresh = false;
  if (MARKS.includes(tool)) { const hm = st.arrows.slice().reverse().find(q => q.f === cur && isMark(q) && arrowDist(p, q) < 24); s = hm ? { k: 'ar', id: hm.id } : null; }
  if (!s && MARKS.includes(tool)) {
    snap(); const by = p.y <= 14 ? 1.575 : 26.425;
    const mk = { id: nid++, f: cur, k: tool, x: p.x, y: p.y, x2: p.x, y2: p.y, a: Math.atan2(by - p.y, 7.5 - p.x), m: 0 };
    const ms = markSnap(p.x, p.y, tool); if (ms) placeEnd(mk, ms.ar); else if (tool === 'turn') { const ts = turnSnap(p.x, p.y); if (ts) { mk.x = mk.x2 = ts.x; mk.y = mk.y2 = ts.y; mk.pv = ts.pv; mk.a = ts.a; } }
    st.arrows.push(mk); s = { k: 'ar', id: mk.id }; fresh = true;
    say(ms ? 'Arresto agganciato alla fine della freccia.' : 'Simbolo aggiunto a questo frame. Trascina il pallino arancione per ruotarlo.');
  } else if (!s && tool) {
    const n = (tool === 'att' || tool === 'dif') ? nextN(tool) : 1;
    if (!n) { say('Massimo ' + MAXP + ' giocatori per squadra.'); return; }
    if (tool === 'staff' && st.els.filter(e => e.t === 'staff').length >= 8) { say('Massimo 8 elementi staff.'); return; }
    snap(); const by = p.y <= 14 ? 1.575 : 26.425;
    let a0 = Math.atan2(by - p.y, 7.5 - p.x);
    let px0 = p.x, py0 = p.y;
    let holder = 0, side0 = 0;
    
    if (tool === 'att') {
        a0 = Math.atan2(by - py0, 7.5 - px0);
    } else if (tool === 'dif') {
        const A = attNear(p.x, p.y, cur, 1.6);
        if (A) {
            holder = A.id; const rA = rs(A, cur), sd = sideOf(rA, p); side0 = sd;
            const grp = sd === 2 ? 2 : 0, cd = centerDefs(cur, A.id, -1, grp), inGrp = sd === 0 || sd === 2, d = difAt(rA, inGrp ? cd.length : 0, inGrp ? cd.length + 1 : 1, sd);
            px0 = d.x; py0 = d.y; a0 = d.a;
        } else a0 = backA(p.x, p.y);
    }
    
    const el = { id: nid++, t: tool, n, v: tool === 'cono' ? conoV : tool === 'staff' ? staffV : undefined, p: Array.from({ length: st.nF }, (_, f) => ({ x: px0, y: py0, a: a0, o: f === 0, h: holder, hs: side0 })) };
    st.els.push(el); s = { k: 'el', id: el.id }; fresh = true;
    say(isP(el) ? 'Aggiunto in tutti i frame. Trascina il pallino arancione per ruotarlo.' : 'Aggiunto in tutti i frame.');
  }
  sel = s;
  updateCtxMenus();
  
  if (s && s.k === 'el') { 
     const el = st.els.find(q => q.id === s.id), q = rs(el, cur); 
     drag = { el, fresh, moved: false, dx: q.x - p.x, dy: q.y - p.y }; 
     
     cv.setPointerCapture(e.pointerId); 
  } else if (s && s.k === 'ar') { 
     const tm = st.arrows.find(q => q.id === s.id); 
     if (tm && isMark(tm)) { drag = { mark: tm, fresh, moved: false, dx: tm.x - p.x, dy: tm.y - p.y }; cv.setPointerCapture(e.pointerId); } 
  }
  render();
});

cv.addEventListener('pointermove', e => {
  if (!drag) return;
  const r = raw(e), p = clampP(r);
  if (drag.box) { drag.x1 = p.x; drag.y1 = p.y; render(); return; }
  if (drag.group) {
    const dx = p.x - drag.sx, dy = p.y - drag.sy;
    if (!drag.moved) {
      if (Math.hypot(dx, dy) < 0.15) return;
      snap(); drag.moved = true;
      msel.forEach(id => { const el = st.els.find(q => q.id === id); if (el && (el.t === 'palla' || el.t === 'dif') && el.p[cur].h && !msel.includes(el.p[cur].h)) { const r0 = rs(el, cur); setPose(el, cur, { h: 0, hs: el.t === 'palla' ? 1 : 0, x: r0.x, y: r0.y, a: r0.a }); } });
    }
    msel.forEach(id => {
      const el = st.els.find(q => q.id === id); if (!el || ((el.t === 'palla' || el.t === 'dif') && el.p[cur].h)) return;
      const o = drag.orig.get(id), nx = Math.min(W, Math.max(0, o.x + dx)), ny = Math.min(Hm(), Math.max(0, o.y + dy));
      let na = rs(el, cur).a; if (el.t === 'att') na = Math.atan2(BASK(ny).y - ny, 7.5 - nx); else if (el.t === 'dif') na = backA(nx, ny);
      setPose(el, cur, { x: nx, y: ny, a: na });
    });
    render(); return;
  }

  if (drag.arrow && !drag.movedFar && Math.hypot(p.x - drag.rx, p.y - drag.ry) > 0.3) { drag.movedFar = true; clearTimeout(drag.holdT); }
  if (drag.arrow && drag.pend) {
    if (Math.hypot(p.x - drag.x, p.y - drag.y) < 0.4) return;
    const hs = drag.pend;
    if (hs.k === 'el' && drag.was && st.els.find(q => q.id === hs.id).t === 'cono') { const el = st.els.find(q => q.id === hs.id), q = rs(el, cur); drag = { el, fresh: false, moved: false, dx: q.x - drag.x, dy: q.y - drag.y }; }
    else { drag.pend = null; sel = null; updateCtxMenus(); }
  }
  if (drag.arrow) {
    const o = snapArrow(drag.k, drag.rx, drag.ry, p.x, p.y, drag.free);
    drag.x = o.x; drag.y = o.y; drag.x2 = o.x2; drag.y2 = o.y2;
    render(true, drag); return;
  }
  if (!drag.moved) {
    if (!drag.fresh && !drag.h) snap(); if (drag.h) snap(); drag.moved = true;
    if (drag.el && (drag.el.t === 'palla')) { 
        const f0 = drag.fresh ? 0 : cur; 
        if (drag.el.p[f0].h) { 
            const r0 = rs(drag.el, f0); 
            setPose(drag.el, f0, { h: 0, hs: 1, x: r0.x, y: r0.y, a: r0.a }); 
        } 
    }
    const dEl = drag.el && drag.el.t === 'dif' ? drag.el : (drag.tel && drag.tel.t === 'dif' ? drag.tel : null);
    if (dEl) { const f0 = (drag.el && drag.fresh) ? 0 : cur; if (dEl.p[f0].h) { const r0 = rs(dEl, f0); setPose(dEl, f0, { h: 0, hs: 0, x: r0.x, y: r0.y, a: r0.a }); } }
  }
  if (drag.h) {
    if (drag.h === 'rot') {
      const an = (cx, cy) => Math.round(Math.atan2(r.y - cy, r.x - cx) / (PI / 12)) * (PI / 12);
      if (drag.tar) { drag.tar.a = an(drag.tar.x, drag.tar.y); delete drag.tar.at; } else { const c = rs(drag.tel, cur); setPose(drag.tel, cur, { a: an(c.x, c.y) }); }
    }
    else if (drag.h === 'mid') { drag.tar.bx = r.x; drag.tar.by = r.y; }
    else if (drag.h === 'start') { drag.tar.x = p.x; drag.tar.y = p.y; }
    else { drag.tar.x2 = p.x; drag.tar.y2 = p.y; }
    if (drag.tar && !isMark(drag.tar)) st.arrows.forEach(m => { if (m.at === drag.tar.id) placeEnd(m, drag.tar); });
  } else {
    let nx = Math.min(W, Math.max(0, p.x + drag.dx));
    let ny = Math.min(Hm(), Math.max(0, p.y + drag.dy));
    let na = drag.el ? drag.el.p[drag.fresh ? 0 : cur].a : 0, difSnap = false;

    if (drag.el && drag.el.t === 'att') {
        let bx = 7.5, byy = (full && ny > 14) ? 26.425 : 1.575;
        na = Math.atan2(byy - ny, bx - nx);
    }

    if (magnetOn && drag.el && drag.el.t === 'att') {
        let best = null, bd = 1.5;
        ZONES.forEach(z => {
            let zy = (full && ny > 14) ? 28 - z.y : z.y;
            let d = Math.hypot(z.x - nx, zy - ny);
            if (d < bd) { bd = d; best = {x: z.x, y: zy}; }
        });
        if (best) { 
            nx = best.x; ny = best.y; 
            let bx = 7.5, byy = (full && ny > 14) ? 26.425 : 1.575;
            na = Math.atan2(byy - ny, bx - nx);
        }
    }

    if (drag.el && drag.el.t === 'dif') {
      na = backA(nx, ny);
      const A = attNear(nx, ny, drag.fresh ? 0 : cur, 1.6);
      if (A) { const q = difSlot(A, drag.fresh ? 0 : cur, { x: nx, y: ny }, drag.el.id); nx = q.x; ny = q.y; na = q.a; }
    }
    if (drag.mark) { const ms = markSnap(nx, ny, drag.mark.k); if (ms) placeEnd(drag.mark, ms.ar); else { const ts = drag.mark.k === 'turn' ? turnSnap(nx, ny) : null, q = ts || { x: nx, y: ny }; drag.mark.x = drag.mark.x2 = q.x; drag.mark.y = drag.mark.y2 = q.y; if (ts) { drag.mark.pv = ts.pv; drag.mark.a = ts.a; } else delete drag.mark.pv; delete drag.mark.at; } } 
    else setPose(drag.el, drag.fresh ? 0 : cur, { x: nx, y: ny, a: na });
  }
  render();
});
['pointerup', 'pointercancel'].forEach(ev => cv.addEventListener(ev, () => {
  if (drag && drag.box) {
    const x0 = Math.min(drag.x0, drag.x1), x1 = Math.max(drag.x0, drag.x1), y0 = Math.min(drag.y0, drag.y1), y1 = Math.max(drag.y0, drag.y1);
    const ids = (x1 - x0 < 0.3 && y1 - y0 < 0.3) ? [] : st.els.filter(el => { const r0 = rs(el, cur); return r0.x >= x0 && r0.x <= x1 && r0.y >= y0 && r0.y <= y1; }).map(e => e.id);
    if (ids.length === 1) { sel = { k: 'el', id: ids[0] }; msel = []; }
    else if (ids.length > 1) { msel = ids; sel = null; say(ids.length + ' elementi selezionati: trascinali per spostarli, il cestino li elimina.'); }
    else msel = [];
    updateCtxMenus(); drag = null; render(); return;
  }
  if (drag && drag.group) { drag = null; render(); return; }
  if (drag && drag.arrow) clearTimeout(drag.holdT);
  if (drag && drag.arrow && drag.pend && drag.k === 'shot' && drag.pend.k === 'el') {
    const o = snapArrow('shot', drag.rx, drag.ry, drag.rx, drag.ry, false);
    if (Math.hypot(o.x2 - o.x, o.y2 - o.y) >= 0.8) { snap(); const a = { id: nid++, f: cur, k: 'shot', x: o.x, y: o.y, x2: o.x2, y2: o.y2 }; st.arrows.push(a); sel = { k: 'ar', id: a.id }; updateCtxMenus(); say('Freccia del tiro verso il canestro.'); }
    else { sel = drag.pend; updateCtxMenus(); }
    render();
  }
  else if (drag && drag.arrow && drag.pend) { sel = drag.pend; updateCtxMenus(); render(); }
  else if (drag && drag.arrow) {
    if (Math.hypot(drag.x2 - drag.x, drag.y2 - drag.y) >= 0.8) { snap(); const a = { id: nid++, f: cur, k: drag.k, x: drag.x, y: drag.y, x2: drag.x2, y2: drag.y2 }; st.arrows.push(a); sel = { k: 'ar', id: a.id }; updateCtxMenus(); say('Freccia aggiunta a questo frame. Trascina il pallino arancione per curvarla.'); }
    else say('Trascina per disegnare la freccia.');
    render();
  } else if (drag && drag.el && (drag.el.t === 'palla' || drag.el.t === 'dif') && (drag.moved || (drag.fresh && !(drag.el.t === 'dif' && drag.el.p[0].h)))) { magnet(drag.el, drag.fresh ? 0 : cur); render(); }
  drag = null; updRadial();
}));

host.querySelectorAll('[data-ctx]').forEach(b => {
  b.addEventListener('click', e => {
    e.stopPropagation();
    if (!sel || sel.k !== 'el') return;
    const el = st.els.find(q => q.id === sel.id);
    if (!el || !isP(el)) return;
    
    snap();
    const q = rs(el, cur);
    const by = q.y <= 14 ? 1.575 : 26.425;
    const action = b.dataset.ctx;
    
    let z = ZONES.find(z => z.id === action);
    let nx = q.x, ny = q.y;
    if (z) {
       nx = z.x;
       ny = (full && q.y > 14) ? 28 - z.y : z.y;
    }
    
    let na = Math.atan2(by - ny, 7.5 - nx);
    
    setPose(el, cur, { x: nx, y: ny, a: na });
    $('pmenu').hidden = true;
    $('posbtn').setAttribute('aria-expanded', 'false');
    say('Giocatore riposizionato nel frame corrente.');
    render();
  });
});

const AT = ' La freccia resta nel frame in cui la disegni. Non si aggancia a coni e attrezzatura. Tocca un elemento per selezionarlo; per spostarlo scegli lo strumento Sposta (la manina).';
const TUT = {
  att: 'Attacco: tocca il campo per aggiungere un giocatore (fino a 20). Compare in tutti i frame. Trascinalo per spostarlo. Guarda automaticamente verso il canestro.',
  dif: 'Difesa: tocca il campo per aggiungere un difensore (fino a 20). Avvicinalo a un attaccante: compare il cerchio arancione con 12 magneti (i pallini) e il difensore si aggancia al pi\u00f9 vicino: davanti, tre quarti, di lato, di fianco, in diagonale alle spalle, alle spalle. Da agganciato guarda sempre l\u2019attaccante, anche nell\u2019animazione. Lontano dagli attaccanti ha le spalle a canestro.',
  staff: 'Staff: tocca il campo per aggiungere un allenatore [C], un assistente allenatore [AC] o un appoggio [A]. Con il menu accanto al pulsante scegli quale.',
  cono: 'Cono: tocca il campo per posizionarlo. Dal menu accanto al pulsante scegli cono, birillo o cinesino. Compare in tutti i frame.',
  palla: 'Palla: tocca il campo per posizionarla. Avvicinala a destra o sinistra di un attaccante per agganciarla alla mano corrispondente.',
  '': 'Sposta: tocca un elemento per selezionarlo e trascinalo. Trascina su un punto vuoto per selezionare pi\u00f9 elementi con un rettangolo, poi spostali insieme o eliminali. Con un giocatore selezionato compare un menu a cerchio (colore, attacco/difesa, numero, ruolo) e il pulsante delle posizioni rapide.',
  dribble: 'Palleggio: trascina dal punto di partenza a quello di arrivo, poi curva con il pallino arancione. Non si aggancia ai difensori.' + AT,
  pass: 'Passaggio: trascina da chi passa a chi riceve. La freccia parte dall\u2019elemento da cui inizi e si ferma sul bordo di quello di arrivo. Non si aggancia ai difensori.' + AT,
  shot: 'Tiro: clicca un giocatore per creare la freccia verso il canestro, oppure trascina: va comunque al canestro. Tieni premuto un istante prima di trascinare per scegliere tu la direzione.' + AT,
  slide: 'Scivolamento: trascina dal punto di partenza a quello di arrivo, poi curva con il pallino arancione.' + AT,
  cut: 'Movimento senza palla: trascina dal punto di partenza a quello di arrivo, poi curva con il pallino arancione.' + AT,
  reb: 'Rimbalzo [R]: tocca il campo per mettere il simbolo del rimbalzo (di solito vicino al canestro). Resta solo nel frame in cui lo metti.',
  hand: 'Consegnato: tre segmenti affiancati. Tocca dove avviene la consegna; vicino alla punta di una freccia si aggancia da solo. Si ruota col pallino arancione. Resta solo nel frame in cui lo metti.',
  turn: 'Giro Frontale/Dorsale: freccia curva con la punta finale. Tocca vicino al giocatore (attacco o difesa): il simbolo si aggancia al corpo in 8 punti (davanti, dietro, lati e diagonali) e quel punto \u00e8 il piede perno attorno a cui ruota con Auto-Anima. Il simbolo ti mostra sempre l\u2019apertura della freccia verso il giocatore. Con il pallino \u21c4 dietro inverti il verso (orario / antiorario).',
  stop1: 'Arresto a 1 tempo: due piedi alla stessa altezza. Resta solo nel frame in cui lo metti. Si ruota col pallino arancione. Cliccando vicino alla punta di una freccia si aggancia da solo.',
  stop2: 'Arresto a 2 tempi: il piede pi\u00f9 avanti \u00e8 il perno. Ruotalo col pallino arancione; il pallino \u21c4 dietro passa da arresto destro a sinistro. Cliccando vicino alla punta di una freccia si aggancia da solo.',
  screen: 'Movimento con blocco: trascina fino al difensore: la linea si ferma a contatto, senza sovrapporsi.' + AT
};
const showTut = () => { const b = document.createElement('strong'); b.textContent = 'Tutorial: '; tutEl.replaceChildren(b, document.createTextNode(TUT[tool])); };
const amenu = $('amenu'), arrbtn = $('arrbtn'), mmenu = $('mmenu'), macrobtn = $('macrobtn'), cmenu = $('cmenu'), fmenu = $('fmenu'), formbtn = $('formbtn'), smenu = $('smenu'), stopsbtn = $('stopsbtn'), pmenu = $('pmenu'), posbtn = $('posbtn');
const CARET = '<svg width="10" height="10" viewBox="0 0 10 10"><path d="M2 3.5 5 7 8 3.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
const closeMenu = () => { 
  amenu.hidden = true; arrbtn.setAttribute('aria-expanded', 'false'); 
  mmenu.hidden = true; macrobtn.setAttribute('aria-expanded', 'false'); 
  smenu.hidden = true; stopsbtn.setAttribute('aria-expanded', 'false'); $('ymenu').hidden = true; $('symbtn').setAttribute('aria-expanded', 'false'); 
  pmenu.hidden = true; posbtn.setAttribute('aria-expanded', 'false');
  cmenu.hidden = true; fmenu.hidden = true; formbtn.setAttribute('aria-expanded', 'false'); $('stmenu').hidden = true; $('ctmenu').hidden = true; $('courtbtn').setAttribute('aria-expanded', 'false');
};
const openMenu = (menu, btn) => {
  const sr = menu.parentNode && menu.parentNode.getBoundingClientRect ? menu.parentNode.getBoundingClientRect() : { top: 0, right: 0 }, br = btn.getBoundingClientRect();
  menu.style.top = Math.max(0, br.top - sr.top) + 'px'; menu.style.right = Math.max(0, sr.right - br.left + 6) + 'px';
  menu.hidden = false; btn.setAttribute('aria-expanded', 'true');
};
const updArrowBtn = () => {
  arrbtn.setAttribute('aria-pressed', String(ARR.includes(tool)));
  stopsbtn.setAttribute('aria-pressed', String(STOPS.includes(tool))); $('symbtn').setAttribute('aria-pressed', String(SYMS.includes(tool)));
  host.querySelectorAll('[data-tool]').forEach(x => {
    if (x.id !== 'del' && x.id !== 'mode') x.setAttribute('aria-pressed', x.dataset.tool === tool ? 'true' : 'false');
  });
  if (ARR.includes(tool)) { const b = $('at_' + tool), s = b && b.querySelector && b.querySelector('svg'); if (s) arrbtn.innerHTML = s.outerHTML + CARET; }
  if (SYMS.includes(tool)) { const b = $('ymenu').querySelector('[data-tool="' + tool + '"]'), s2 = b && b.querySelector('svg'); if (s2) $('symbtn').innerHTML = s2.outerHTML.replace('width="30" height="30"', 'width="24" height="24"') + CARET; }
  if (STOPS.includes(tool)) { const b = smenu.querySelector('[data-tool="'+tool+'"]'), s = b && b.querySelector && b.querySelector('svg'); if (s) stopsbtn.innerHTML = s.outerHTML + CARET; }
  if (host.classList.contains('ph')) phAltro();
};
host.querySelectorAll('[data-tool]').forEach(b => {
  b.addEventListener('click', () => {
    tool = b.dataset.tool; msel = []; mac.on = false; pick = null; macrobtn.setAttribute('aria-pressed', 'false'); hideMacroGuide();
    host.querySelectorAll('[data-tool]').forEach(x => {
        if (x.id !== 'del' && x.id !== 'mode') x.setAttribute('aria-pressed', x === b ? 'true' : 'false');
    });
    updArrowBtn(); closeMenu(); showTut(); say(''); render();
  });
});

host.querySelectorAll('[data-macro]').forEach(b => {
  b.addEventListener('click', () => {
    let atts = st.els.filter(e => e.t === 'att');
    let ball = st.els.find(e => e.t === 'palla');
    let missing = false;

    if (atts.length < 2 || !ball) {
      snap();
    }

    while (atts.length < 2) {
      const n = nextN('att');
      const ax = atts.length === 0 ? 7.5 : 2.5;
      const ay = atts.length === 0 ? 10 : 7;
      const el = { id: nid++, t: 'att', n, p: Array.from({ length: st.nF }, (_, f) => ({ x: ax, y: ay, a: -PI / 2, o: f === 0 })) };
      st.els.push(el);
      atts.push(el);
      missing = true;
    }
    
    if (!ball) {
      const firstAttId = atts[0].id;
      const el = { id: nid++, t: 'palla', n: 1, p: Array.from({ length: st.nF }, (_, f) => ({ x: 7.5, y: 12, a: 0, o: f === 0, h: firstAttId, hs: 1 })) };
      st.els.push(el);
      ball = el;
      missing = true;
    }

    if (missing) {
      say('Giocatori e palla posizionati in automatico! Segui la guida arancione in alto.');
    }

    mac = { on: true, k: b.dataset.macro, step: 0, p1: null }; tool = '';
    host.querySelectorAll('[data-tool]').forEach(x => {
        if (x.id !== 'del' && x.id !== 'mode') x.setAttribute('aria-pressed', 'false');
    });
    macrobtn.setAttribute('aria-pressed', 'true'); arrbtn.setAttribute('aria-pressed', 'false'); stopsbtn.setAttribute('aria-pressed', 'false');
    if (host.classList.contains('ph')) phAltro();
    closeMenu();
    showMacroGuide('Passo 1: Clicca sul primo giocatore (' + b.querySelector('span').textContent + ')'); 
    render();
  });
});

arrbtn.onclick = () => { if (amenu.hidden) { closeMenu(); openMenu(amenu, arrbtn); } else closeMenu(); };
stopsbtn.onclick = () => { if (smenu.hidden) { closeMenu(); openMenu(smenu, stopsbtn); } else closeMenu(); };
$('symbtn').onclick = () => { const m = $('ymenu'); if (m.hidden) { closeMenu(); openMenu(m, $('symbtn')); } else closeMenu(); };
macrobtn.onclick = () => { if (mmenu.hidden) { closeMenu(); openMenu(mmenu, macrobtn); } else closeMenu(); };
posbtn.onclick = () => { if (pmenu.hidden) { closeMenu(); openMenu(pmenu, posbtn); } else closeMenu(); };

const onDocClick = e => {
  if (tourOn) return;
  if (typeof host !== 'undefined' && !host.isConnected) { document.removeEventListener('click', onDocClick); return; }
  
  if (!fmenu.hidden && e.target && !(fmenu.contains && fmenu.contains(e.target)) && !(formbtn.contains && formbtn.contains(e.target))) fmenu.hidden = true;
  [['stmenu', 'staffbtn'], ['ctmenu', 'courtbtn'], ['ymenu', 'symbtn']].forEach(q => { const m = $(q[0]), b = $(q[1]); if (!m.hidden && e.target && !m.contains(e.target) && !b.contains(e.target)) m.hidden = true; });
  if (!cmenu.hidden && e.target && !(cmenu.contains && cmenu.contains(e.target)) && !(conoBtn.contains && conoBtn.contains(e.target))) cmenu.hidden = true;
  if (!amenu.hidden && e.target && !(amenu.contains && amenu.contains(e.target)) && !(arrbtn.contains && arrbtn.contains(e.target))) amenu.hidden = true;
  if (!smenu.hidden && e.target && !(smenu.contains && smenu.contains(e.target)) && !(stopsbtn.contains && stopsbtn.contains(e.target))) smenu.hidden = true;
  if (!mmenu.hidden && e.target && !(mmenu.contains && mmenu.contains(e.target)) && !(macrobtn.contains && macrobtn.contains(e.target))) mmenu.hidden = true;
  if (!pmenu.hidden && e.target && !(pmenu.contains && pmenu.contains(e.target)) && !(posbtn.contains && posbtn.contains(e.target))) pmenu.hidden = true;
};
document.addEventListener('click', onDocClick);
const zw = $('cvwrap'), zr = $('zreset'), Z = { s: 1, x: 0, y: 0 }, tp = new Map();
let pinch = null, pre = null, swallow = false;
function zApply() {
  const w = cv.clientWidth, h = cv.clientHeight;
  Z.s = Math.min(3, Math.max(1, Z.s)); Z.x = Math.min(0, Math.max(w * (1 - Z.s), Z.x)); Z.y = Math.min(0, Math.max(h * (1 - Z.s), Z.y));
  cv.style.transformOrigin = '0 0'; cv.style.transform = Z.s === 1 ? '' : 'translate(' + Z.x + 'px,' + Z.y + 'px) scale(' + Z.s + ')';
  zr.hidden = Z.s === 1; zr.textContent = Z.s.toFixed(1).replace('.', ',') + '\u00d7';
}
const zm = $('zmode'), narrow = window.matchMedia ? window.matchMedia('(max-width:720px)') : { matches: false };
let scrollMode = narrow.matches;
const phQ = window.matchMedia ? window.matchMedia('(pointer:coarse) and (max-width:720px), (pointer:coarse) and (max-height:500px)') : { matches: false };
const isPh = () => host.classList.contains('ph');
function zMode() {
  const on = scrollMode && narrow.matches && !isPh();
  cv.style.touchAction = zw.style.touchAction = on ? 'pan-y' : 'none';
  zm.textContent = scrollMode ? 'Scorri' : 'Disegna'; zm.setAttribute('aria-pressed', String(!scrollMode));
  zm.title = scrollMode ? 'Modalit\u00e0 scorrimento: il dito fa scorrere la pagina. Tocca per disegnare.' : 'Modalit\u00e0 disegno: il dito sposta gli elementi. Tocca per scorrere la pagina.';
}
zm.onclick = () => { scrollMode = !scrollMode; zMode(); say(scrollMode ? 'Scorrimento: trascina per far scorrere la pagina; tocca per aggiungere.' : 'Disegno: trascina gli elementi; la pagina non scorre sul campo.'); };
if (narrow.addEventListener) narrow.addEventListener('change', zMode);
zMode();
zr.onclick = () => { Z.s = 1; Z.x = Z.y = 0; zApply(); };
window.zoomReset = zr.onclick;
// Telefono (classe ph): i pulsanti originali vengono spostati (non copiati) nella riga #phsub (Sposta), nella riga alta #phtop e nel pannello Altro #phmore.
// Un segnaposto vuoto tiene il loro posto: quando ph si spegne tornano esattamente dove erano, con i loro eventi.
const phEl = (tag, id, cls) => { const e = document.createElement(tag); if (id) e.id = id; if (cls) e.className = cls; return e; };
const phTools = phEl('div', 'phtools'); phTools.setAttribute('role', 'toolbar'); phTools.setAttribute('aria-label', 'Strumenti');
const phTop = phEl('div', 'phtop');
const phVeil = phEl('div', 'phveil'); phVeil.hidden = true;
const phMore = phEl('div', 'phmore'); phMore.hidden = true; phMore.setAttribute('role', 'dialog'); phMore.setAttribute('aria-label', 'Altri strumenti');
const phMoreBtn = phEl('button', 'phmorebtn'); phMoreBtn.type = 'button'; phMoreBtn.dataset.phl = 'Altro'; phMoreBtn.title = 'Altri strumenti';
phMoreBtn.setAttribute('aria-label', 'Altri strumenti'); phMoreBtn.setAttribute('aria-expanded', 'false'); phMoreBtn.setAttribute('aria-controls', 'phmore');
phMoreBtn.innerHTML = '<svg width="28" height="28" viewBox="0 0 24 24" fill="currentColor"><circle cx="5" cy="12" r="2.2"/><circle cx="12" cy="12" r="2.2"/><circle cx="19" cy="12" r="2.2"/></svg>';
const phTutBtn = document.createElement('button'); phTutBtn.type = 'button'; phTutBtn.id = 'phtutbtn'; phTutBtn.textContent = '?';
phTutBtn.title = 'Mostra o nasconde la spiegazione dello strumento'; phTutBtn.setAttribute('aria-label', phTutBtn.title); phTutBtn.setAttribute('aria-pressed', 'false');
phTutBtn.onclick = () => { const on = !host.classList.contains('phtut'); host.classList.toggle('phtut', on); phTutBtn.setAttribute('aria-pressed', String(on)); };
tutEl.addEventListener('click', () => { if (isPh() && host.classList.contains('phtut')) phTutBtn.onclick(); });
// sposta il frame: i pulsanti originali sono ricreati da buildTl a ogni cambio, quindi qui si usano due pulsanti che li cliccano
const phFrBtn = (id, txt, lab, last) => {
  const b = phEl('button', id); b.type = 'button'; b.textContent = txt; b.dataset.phl = lab; b.setAttribute('aria-label', lab);
  b.onclick = () => { const f = tl.querySelector('.frs'), o = f && (last ? f.lastElementChild : f.firstElementChild); if (o) o.click(); phSync(); };
  return b;
};
const phFl = phFrBtn('phfl', String.fromCharCode(8249), 'Frame a sx', false), phFr = phFrBtn('phfr', String.fromCharCode(8250), 'Frame a dx', true);
const phDup = phEl('button', 'phdup'); phDup.type = 'button'; phDup.textContent = String.fromCharCode(10697); phDup.dataset.phl = 'Duplica frame'; phDup.title = 'Duplica il frame'; phDup.setAttribute('aria-label', 'Duplica il frame'); phDup.onclick = () => dupFrame();
function phSync() { const f = tl.querySelector('.frs'), a = f && f.firstElementChild, z = f && f.lastElementChild; phFl.disabled = !a || a.disabled; phFr.disabled = !z || z.disabled; phDup.disabled = st.nF >= MAXF; }
// barra telefono: 3 pulsanti a gruppi (Giocatore, Palla, Frecce). Il tocco apre il popup con le scelte; il pulsante mostra la ultima scelta del gruppo.
// Gli originali (att, dif, palla, cono, staff, voci dei menu frecce) restano nascosti al loro posto e vengono cliccati da qui.
const PH_G = { gio: ['att', 'dif'], pal: ['palla', 'cono', 'staff'], arr: ARR.concat(SYMS, STOPS) };
const phLast = { gio: 'att', pal: 'palla', arr: 'pass' };
const PH_TABS = [['Frecce', 'amenu'], ['Simboli', 'ymenu'], ['Arresti', 'smenu']];
const phOrig = t => host.querySelector('[role=menuitem][data-tool="' + t + '"]') || host.querySelector('[data-tool="' + t + '"]');
// nome breve dello strumento (preso dalla voce di menu o dal pulsante); per alcune frecce un nome breve fisso, il popup mostra il nome completo
const PH_SHORT = { slide: 'Scivolam.', cut: 'Taglio', screen: 'Blocco', turn: 'Giro' };
function phName(t, def) {
  if (PH_SHORT[t]) return PH_SHORT[t];
  const b = phOrig(t), sp = b && b.querySelector('span');
  let lab = ((sp && sp.textContent) || (b && (b.getAttribute('aria-label') || b.title)) || def).split(' [')[0].trim() || def;
  if (lab.length > 10) lab = lab.slice(0, 9).trim() + '…';
  return lab;
}
const phBarBtn = id => { const b = phEl('button', id); b.type = 'button'; return b; };
const phGio = phBarBtn('phgio'), phPal = phBarBtn('phpal'), phArr = phBarBtn('pharr');
const phSub = phEl('div', 'phsub');
const phPopVeil = phEl('div', 'phpopveil'); phPopVeil.hidden = true;
const phPop = phEl('div', 'phpop'); phPop.hidden = true; phPop.setAttribute('role', 'dialog'); phPop.setAttribute('aria-label', 'Scegli lo strumento');
let phPopBtn = null, phPopW = 0;
const phPopIsOpen = () => phPop.isConnected && !phPop.hidden;
function phPopClose() {
  phPop.hidden = phPopVeil.hidden = true;
  if (phPopBtn) phPopBtn.setAttribute('aria-expanded', 'false');
  phPopBtn = null;
}
function phPopPlace(btn) {
  const hr = host.getBoundingClientRect(), br = btn.getBoundingClientRect(), tr = phTools.getBoundingClientRect(), w = phPop.offsetWidth, h = phPop.offsetHeight;
  const cl = (v, a, z) => Math.max(a, Math.min(z, v));
  let x, y;
  if (tr.height > tr.width) { x = br.left - hr.left - w - 8; y = br.top - hr.top + br.height / 2 - h / 2; }   // barra verticale: popup a sinistra
  else { x = br.left - hr.left + br.width / 2 - w / 2; y = br.top - hr.top - h - 8; }   // barra in basso: popup sopra
  phPop.style.left = cl(x, 8, hr.width - w - 8) + 'px'; phPop.style.top = cl(y, 8, hr.height - h - 8) + 'px';
}
// voce del popup: clicca il pulsante o la voce di menu originale, quindi la logica resta quella esistente (il menu originale resta nascosto)
function phPopItem(t) {
  const o = phOrig(t); if (!o) return null;
  const b = phEl('button'), sp = o.querySelector('span'), s = o.querySelector('svg'), lab = phEl('span');
  b.type = 'button'; lab.textContent = ((sp && sp.textContent) || o.getAttribute('aria-label') || o.title || t).trim();
  if (s) b.append(s.cloneNode(true));
  b.append(lab); b.setAttribute('aria-pressed', String(tool === t));
  // stopPropagation: altrimenti onDocClick chiuderebbe subito il menu di cono o staff appena aperto
  b.onclick = e => { e.stopPropagation(); phPopClose(); o.click(); };
  return b;
}
function phPopTab(i) {
  const list = phPop.querySelector('.phpl'); if (!list) return;
  phPop.querySelectorAll('[role=tab]').forEach((x, k) => x.setAttribute('aria-selected', String(k === i)));
  list.replaceChildren();
  $(PH_TABS[i][1]).querySelectorAll('[role=menuitem][data-tool]').forEach(o => { const b = phPopItem(o.dataset.tool); if (b) list.append(b); });
}
function phPopOpen(g, btn) {
  if (!phTools.isConnected) return;
  closeMenu(); phPopClose();
  phPop.replaceChildren(); phPop.classList.toggle('phpa', g === 'arr');
  if (g === 'arr') {
    const bar = phEl('div', '', 'phtabs'), list = phEl('div', '', 'phpl'), t = PH_G.arr.includes(tool) ? tool : phLast.arr;
    bar.setAttribute('role', 'tablist');
    PH_TABS.forEach((q, i) => {
      const b = phEl('button'); b.type = 'button'; b.textContent = q[0]; b.setAttribute('role', 'tab');
      b.onclick = e => { e.stopPropagation(); phPopTab(i); if (phPopBtn) phPopPlace(phPopBtn); };
      bar.append(b);
    });
    phPop.append(bar, list);
    phPopTab(Math.max(0, PH_TABS.findIndex(q => !!$(q[1]).querySelector('[data-tool="' + t + '"]'))));
  } else PH_G[g].forEach(t => { const b = phPopItem(t); if (b) phPop.append(b); });
  phPop.hidden = phPopVeil.hidden = false; phPopBtn = btn; phPopW = innerWidth; btn.setAttribute('aria-expanded', 'true');
  phPopPlace(btn);
}
// tocco: apre il popup con le scelte del gruppo; se il popup e gia aperto su questo pulsante lo chiude
function phGroupBtn(b, g) {
  b.classList.add('phlp'); b.setAttribute('aria-haspopup', 'dialog'); b.setAttribute('aria-expanded', 'false');
  b.addEventListener('contextmenu', e => e.preventDefault());
  b.addEventListener('click', () => { if (phPopIsOpen() && phPopBtn === b) { phPopClose(); return; } phPopOpen(g, b); });
}
phGroupBtn(phGio, 'gio'); phGroupBtn(phPal, 'pal'); phGroupBtn(phArr, 'arr');
phPopVeil.addEventListener('click', phPopClose);
phPopVeil.addEventListener('contextmenu', e => e.preventDefault());
// i 3 pulsanti mostrano la scelta del gruppo e si accendono se lo strumento attivo ne fa parte;
// Altro si accende (con il nome breve) solo per strumenti fuori dai gruppi
function phAltro() {
  const g = Object.keys(PH_G).find(k => PH_G[k].includes(tool));
  if (g) phLast[g] = tool;
  const inBar = tool === '' || !!g;
  phMoreBtn.dataset.phl = inBar ? 'Altro' : phName(tool, 'Altro'); phMoreBtn.setAttribute('aria-pressed', String(!inBar));
  [[phGio, 'gio', 'Giocatore'], [phPal, 'pal', 'Palla'], [phArr, 'arr', 'Frecce']].forEach(q => {
    const b = q[0], t = phLast[q[1]], o = phOrig(t), s = o && o.querySelector('svg'), lab = phName(t, q[2]);
    b.replaceChildren(); if (s) b.append(s.cloneNode(true));
    b.dataset.phl = lab; b.title = q[2] + ': ' + lab + '. Tocca per scegliere.'; b.setAttribute('aria-label', b.title);
    b.setAttribute('aria-pressed', String(q[1] === g));
  });
}
const PH_BAR = [['[data-tool=""]', 'Sposta']];
const PH_GROUPS = [   // [titolo, 2 colonne?, [[selettore o pulsante, etichetta]]]
  ['Campo', 0, [['#mode', 'Metà / tutto'], ['#rotl', 'Ruota sx'], ['#rotr', 'Ruota dx'], ['#mirrorbtn', 'Specchio'], ['#courtbtn', 'Tipo campo'], ['#magnetbtn', 'Magnete']]],
  ['Elementi', 0, [['#formbtn', 'Formazioni'], ['#macrobtn', 'Macro'], ['#posbtn', 'Posizioni'], ['#redo', 'Ripeti'], ['#del', 'Elimina']]],
  ['Animazione', 0, [['#autobtn', 'Auto-Anima'], ['#ghostP', 'Frame prima'], ['#ghostN', 'Frame dopo'], ['#loop', 'Play in loop'], ['#speedbtn', 'Velocità'], [phFl], [phFr], [phDup], ['#descbtn', 'Descrizione'], ['#tdel', 'Elimina frame']]],
  ['Condividi', 1, [['#mk'], ['#gif'], ['#vid'], ['#clr']]],
  ['Aiuto', 1, [[phTutBtn, 'Spiegazione'], ['#tourbtn']]]
];
const phGrip = phEl('div', '', 'phgrip'); phGrip.setAttribute('aria-hidden', 'true'); phGrip.onclick = () => phShow(false);
phMore.append(phGrip);
const phBoxes = PH_GROUPS.map(gr => {
  const t = phEl('div', '', 'fh'), b = phEl('div', '', gr[1] ? 'phg phg2' : 'phg');
  t.textContent = gr[0]; b.setAttribute('role', 'group'); b.setAttribute('aria-label', gr[0]); phMore.append(t, b); return b;
});
const phMoved = [];
function phPut(box, s, lab) {
  const n = typeof s === 'string' ? host.querySelector(s) : s; if (!n) return;
  if (typeof s === 'string') { const mk = document.createTextNode(''); n.before(mk); phMoved.push([n, mk]); }
  if (lab) n.dataset.phl = lab;
  box.append(n);
}
function phOn() {
  PH_BAR.forEach(q => phPut(phSub, q[0], q[1])); phTools.append(phGio, phPal, phArr, phMoreBtn);
  phPut(phTop, '#undo'); phPut(phTop, '#play');
  PH_GROUPS.forEach((gr, i) => gr[2].forEach(q => phPut(phBoxes[i], q[0], q[1])));
  host.querySelector('.top-bar').append(phTop); host.querySelector('.stage').append(phSub, phTools); host.append(phVeil, phMore, phPopVeil, phPop);
  phAltro();
}
function phOff() {
  phShow(false); phPopClose();
  phMoved.forEach(q => { q[1].replaceWith(q[0]); q[0].removeAttribute('data-phl'); }); phMoved.length = 0;
  [phTools, phTop, phSub, phVeil, phMore, phPopVeil, phPop].forEach(n => n.remove());
  host.classList.remove('phtut'); phTutBtn.setAttribute('aria-pressed', 'false');
}
function phShow(on) {
  if (on) phSync();
  phMore.hidden = phVeil.hidden = !on; phMoreBtn.setAttribute('aria-expanded', String(on)); host.classList.toggle('phmore', on);
  if (on) phMore.scrollTop = 0;
}
const phOpen = () => phMore.isConnected && !phMore.hidden;
phMoreBtn.onclick = () => phShow(!phOpen());
phVeil.addEventListener('click', () => { closeMenu(); phShow(false); });
// il pannello si chiude prima che parta la scelta: strumento, voce di un menu, esportazione, spiegazione, tutorial, descrizione
host.addEventListener('click', e => {
  if (!phOpen() || !e.target.closest) return;
  const b = e.target.closest('button'); if (!b) return;
  if (b.id === 'tdel') setTimeout(phSync);
  if (b.matches('[role=menuitem], .ctx-grid button, #mk, #gif, #vid, #phtutbtn, #tourbtn, #descbtn') || (phMore.contains(b) && b.matches('[data-tool]') && !b.matches('#staffbtn, [data-tool=cono]'))) phShow(false);
}, true);
function phKey(e) {
  if (!host.isConnected) { phCleanup(); return; }
  if (e.key !== 'Escape' || !isPh()) return;
  if (phPopIsOpen()) { e.preventDefault(); e.stopImmediatePropagation(); phPopClose(); return; }
  // prima si chiude il menu aperto (anche sopra il pannello), al tasto successivo il pannello
  if (host.querySelector('[role=menu]:not([hidden])')) { e.preventDefault(); e.stopImmediatePropagation(); closeMenu(); return; }
  if (!phOpen()) return;
  e.preventDefault(); e.stopImmediatePropagation(); phShow(false);
}
document.addEventListener('keydown', phKey);
const phResX = document.createElement('button'); phResX.type = 'button'; phResX.id = 'phresx'; phResX.textContent = 'Chiudi';
phResX.onclick = () => { const rs0 = $('res'); rs0.querySelectorAll('a[href^="blob:"]').forEach(a => URL.revokeObjectURL(a.href)); rs0.replaceChildren(); };
$('res').after(phResX);
function phFit() {
  if (!isPh()) { cv.style.width = cv.style.height = zw.style.width = zw.style.height = ''; return; }
  zw.style.width = zw.style.height = ''; cv.style.width = cv.style.height = '0px';
  zw.style.alignSelf = zw.style.justifySelf = 'stretch';
  const aw = zw.clientWidth, ah = zw.clientHeight;
  zw.style.alignSelf = zw.style.justifySelf = '';
  const k = Math.min((aw - 2) / cv.width, (ah - 2) / cv.height);   // 2 = bordo di 1px del canvas (box-sizing:border-box)
  if (!(k > 0)) { cv.style.width = cv.style.height = ''; return; }
  const w = (Math.floor(cv.width * k) + 2) + 'px', hh = (Math.floor(cv.height * k) + 2) + 'px';
  cv.style.width = zw.style.width = w; cv.style.height = zw.style.height = hh;
}
function phSet() {
  if (!host.isConnected) { phCleanup(); return; }
  const on = !!phQ.matches;
  host.classList.toggle('ph', on);
  if (phPopIsOpen()) phPopClose();
  if (on && !phTools.isConnected) phOn();
  else if (!on && phTools.isConnected) phOff();
  closeMenu(); zMode(); if (window.zoomReset) window.zoomReset(); phFit(); placeBotw();
}
let phRO = null;
// pulizia unica quando il Drawing tool esce dalla pagina (Home/indietro, oppure al primo evento che trova host scollegato)
function phCleanup() {
  if (phQ.removeEventListener) phQ.removeEventListener('change', phSet);
  if (narrow.removeEventListener) narrow.removeEventListener('change', zMode);
  if (phRO) { phRO.disconnect(); phRO = null; }
  document.removeEventListener('keydown', phKey);
}
if (phQ.addEventListener) phQ.addEventListener('change', phSet);
if (window.ResizeObserver) {
  phRO = new ResizeObserver(() => { if (!host.isConnected) { phCleanup(); return; } if (isPh()) { if (phPopIsOpen() && innerWidth !== phPopW) phPopClose(); phFit(); zApply(); } });
  [host, host.querySelector('.stage'), $('fdesc-wrap')].forEach(n => phRO.observe(n));
}
phSet();
const tpts = () => Array.from(tp.values());
zw.addEventListener('pointerdown', e => {
  if (e.pointerType !== 'touch' || e.target === zr || e.target === zm || (e.target.closest && e.target.closest('#radial'))) return;
  tp.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (tp.size === 1) { pre = { s: state(), hl: hist.length }; swallow = false; return; }
  if (tp.size === 2) {
    if (drag) { if (drag.holdT) clearTimeout(drag.holdT); drag = null; if (pre) { hist.length = pre.hl; restore(pre.s); } }
    const [a, b] = tpts(), r = zw.getBoundingClientRect();
    pinch = { d: Math.hypot(a.x - b.x, a.y - b.y) || 1, s: Z.s, cx: ((a.x + b.x) / 2 - r.left - Z.x) / Z.s, cy: ((a.y + b.y) / 2 - r.top - Z.y) / Z.s };
    swallow = true;
  }
  if (swallow) { e.stopPropagation(); e.preventDefault(); }
}, true);
zw.addEventListener('pointermove', e => {
  if (!tp.has(e.pointerId)) return;
  tp.set(e.pointerId, { x: e.clientX, y: e.clientY });
  if (!swallow) return;
  e.stopPropagation(); e.preventDefault();
  if (pinch && tp.size >= 2) {
    const [a, b] = tpts(), r = zw.getBoundingClientRect(), d = Math.hypot(a.x - b.x, a.y - b.y) || 1;
    Z.s = Math.min(3, Math.max(1, pinch.s * d / pinch.d));
    Z.x = (a.x + b.x) / 2 - r.left - pinch.cx * Z.s; Z.y = (a.y + b.y) / 2 - r.top - pinch.cy * Z.s;
    zApply();
  }
}, true);
['pointerup', 'pointercancel'].forEach(ev => zw.addEventListener(ev, e => {
  if (!tp.has(e.pointerId)) return;
  if (e.type === 'pointercancel' && scrollMode && narrow.matches && !isPh() && !swallow && tp.size === 1 && pre && state() !== pre.s) { if (drag && drag.holdT) clearTimeout(drag.holdT); drag = null; hist.length = pre.hl; restore(pre.s); }
  tp.delete(e.pointerId);
  if (tp.size < 2) pinch = null;
  if (swallow) { e.stopPropagation(); if (tp.size === 0) swallow = false; }
}, true));
window.addEventListener('resize', function rz_zApply() { if (!host.isConnected) { window.removeEventListener('resize', rz_zApply); phCleanup(); return; } if (isPh() && phPopIsOpen() && innerWidth !== phPopW) phPopClose(); phFit(); zApply(); });
formbtn.onclick = () => {
  if (!fmenu.hidden) { closeMenu(); return; }
  closeMenu(); openMenu(fmenu, formbtn);
  const sr = fmenu.parentNode.getBoundingClientRect(), br = formbtn.getBoundingClientRect();
  fmenu.style.top = Math.max(0, br.top - sr.top - (fmenu.offsetHeight - br.height)) + 'px';
};
const SPEEDS = [[1, '1\u00d7', 'normale'], [2, '2\u00d7', 'veloce'], [0.5, '0,5\u00d7', 'lenta']];
$('speedbtn').onclick = () => {
  const i = SPEEDS.findIndex(q => q[0] === speed), n = SPEEDS[(i + 1) % SPEEDS.length];
  speed = n[0]; const b = $('speedbtn'); b.textContent = n[1]; b.title = b.ariaLabel = 'Velocit\u00e0 del play: ' + n[2];
  b.setAttribute('aria-label', 'Velocit\u00e0 del play: ' + n[2]);
  say('Velocit\u00e0 ' + n[2] + ' (' + n[1] + '): vale per il play, la GIF e il video.');
};
const conoBtn = host.querySelector('[data-tool="cono"]');
conoBtn.addEventListener('click', () => {
  const sr = cmenu.parentNode.getBoundingClientRect(), br = conoBtn.getBoundingClientRect();
  cmenu.style.left = (br.right - sr.left + 6) + 'px'; cmenu.style.top = (br.top - sr.top) + 'px'; cmenu.hidden = false;
});
host.querySelectorAll('[data-cone]').forEach(b => b.addEventListener('click', () => {
  conoV = b.dataset.cone; tool = 'cono'; mac.on = false; hideMacroGuide();
  if (sel && sel.k === 'el') { const el = st.els.find(q => q.id === sel.id); if (el && el.t === 'cono' && el.v !== conoV) { snap(); el.v = conoV; } }
  conoBtn.innerHTML = b.querySelector('svg').outerHTML.replace('width="26" height="26"', 'width="30" height="30"');
  updArrowBtn(); closeMenu(); showTut(); render();
}));
const staffBtn = $('staffbtn');
staffBtn.addEventListener('click', () => {
  const m = $('stmenu'), sr = m.parentNode.getBoundingClientRect(), br = staffBtn.getBoundingClientRect();
  m.style.left = (br.right - sr.left + 6) + 'px'; m.style.top = (br.top - sr.top) + 'px'; m.hidden = false;
});
host.querySelectorAll('[data-staff]').forEach(b => b.addEventListener('click', () => {
  staffV = b.dataset.staff; tool = 'staff'; mac.on = false; hideMacroGuide();
  staffBtn.innerHTML = b.querySelector('svg').outerHTML.replace('width="26" height="26"', 'width="30" height="30"');
  updArrowBtn(); closeMenu(); showTut(); render();
}));
function viewChanged() { if (window.zoomReset) window.zoomReset(); sizeCv(); phFit(); render(); placeBotw(); }
$('rotl').onclick = () => { if (busy()) return; rot = (rot + 3) % 4; viewChanged(); say('Campo ruotato.'); };
$('rotr').onclick = () => { if (busy()) return; rot = (rot + 1) % 4; viewChanged(); say('Campo ruotato.'); };
const courtBtn = $('courtbtn');
courtBtn.addEventListener('click', () => {
  const m = $('ctmenu'); if (!m.hidden) { closeMenu(); return; }
  closeMenu(); m.hidden = false; courtBtn.setAttribute('aria-expanded', 'true');
  const sr = m.parentNode.getBoundingClientRect(), br = courtBtn.getBoundingClientRect();
  m.style.left = (br.right - sr.left + 6) + 'px'; m.style.top = Math.max(0, br.top - sr.top) + 'px';
});
host.querySelectorAll('[data-court]').forEach(b => b.addEventListener('click', () => {
  if (busy()) return; if (play) stopPlay();
  const t = b.dataset.court; closeMenu();
  if (t === '3x3') {
    snap(); const c = v => Math.min(11, v);
    st.els.forEach(el => el.p.forEach(k => { k.y = c(k.y); if (k.pv) k.pv = { x: k.pv.x, y: c(k.pv.y) }; }));
    st.arrows.forEach(a => { a.y = c(a.y); a.y2 = c(a.y2); if (a.by != null) a.by = c(a.by); if (a.pv) a.pv = { x: a.pv.x, y: c(a.pv.y) }; });
    // giro: se dopo il limite la rotazione (come in frameAt) non arriva alla posa o esce dal campo 3x3, la transizione diventa rettilinea
    st.els.forEach(el => el.p.forEach((k, f) => {
      if (!f || !k.pv || k.sp === undefined) return;
      const A = rs(el, f - 1), dx = A.x - k.pv.x, dy = A.y - k.pv.y, rx = k.pv.x + Math.cos(k.sp) * dx - Math.sin(k.sp) * dy, ry = k.pv.y + Math.sin(k.sp) * dx + Math.cos(k.sp) * dy;
      if (Math.hypot(rx - k.x, ry - k.y) > 0.05 || ry > 11) { delete k.sp; delete k.pv; }
    }));
    courtT = t; if (full) setFull(false); else sizeCv();
  } else { courtT = t; sizeCv(); }
  $('mode').style.display = courtT === '3x3' ? 'none' : '';
  if (window.zoomReset) window.zoomReset(); phFit(); render(); placeBotw();
  say({ std: 'Campo standard.', zone: 'Campo con zone colorate: T top, G guardie, A ali, PA/PM/PB post alto/medio/basso, C angoli, TL tiro libero, SC sotto canestro.', mini: 'Campo minibasket (senza linea dei 3 punti).', '3x3': 'Campo 3x3 (solo met\u00e0 campo).' }[t]);
}));
function mirrorAll() {
  if (busy()) return; if (play) stopPlay(); snap();
  const na = a => { a = PI - a; return Math.atan2(Math.sin(a), Math.cos(a)); };
  st.els.forEach(el => el.p.forEach(k => {
    k.x = W - k.x; if (k.a != null) k.a = na(k.a);
    if (k.pv) k.pv = { x: W - k.pv.x, y: k.pv.y }; if (k.sp != null) k.sp = -k.sp;   // giro: perno ribaltato, verso della rotazione invertito
    if (el.t === 'palla') k.hs = -(k.hs || 1); else if (el.t === 'dif' && DSLOT[Math.abs(k.hs || 0)]) k.hs = -k.hs;
  }));
  st.arrows.forEach(a => { a.x = W - a.x; a.x2 = W - a.x2; if (a.bx != null) a.bx = W - a.bx; if (a.a != null) a.a = na(a.a); if (a.pv) a.pv = { x: W - a.pv.x, y: a.pv.y }; if (isMark(a)) a.m = a.m ? 0 : 1; });
  sel = null; updateCtxMenus(); render(); say('Diagramma ribaltato da sinistra a destra.');
}
$('mirrorbtn').onclick = mirrorAll;

const radial = $('radial'); let rmode = 'main', rsel = 0;
const RSW = ['#1d4f8c', '#c0392b', '#2e7d32', '#e8892b', '#6d4c9f', '#13202c'], RROLES = ['PG', 'SG', 'SF', 'PF', 'C', '#'], RNAME = { PG: 'Point Guard', SG: 'Shooting Guard', SF: 'Small Forward (ala piccola)', PF: 'Power Forward (ala grande)', C: 'Center (centro)' };
function swapAD(el) {
  const to = el.t === 'att' ? 'dif' : 'att', n = nextN(to);
  if (!n) { say('Massimo ' + MAXP + ' giocatori per squadra.'); return; }
  snap();
  const fr = el.p.map((k, f) => rs(el, f));
  releaseHolder(el.id);
  el.t = to; el.n = n; delete el.col;
  el.p.forEach((k, f) => { k.x = fr[f].x; k.y = fr[f].y; k.h = 0; k.hs = 0; k.a = to === 'att' ? Math.atan2(BASK(k.y).y - k.y, 7.5 - k.x) : backA(k.x, k.y); delete k.tj; });
  sel = { k: 'el', id: el.id }; render(); say(to === 'att' ? 'Ora \u00e8 un attaccante.' : 'Ora \u00e8 un difensore.');
}
function autoCheck() {
  const arrs = st.arrows.filter(a => a.f === cur && !isMark(a)), turns = st.arrows.filter(a => a.f === cur && a.k === 'turn');
  const cnt = new Map(); let orphan = 0;
  arrs.forEach(a => {
    let best = null, bd = 2;
    st.els.forEach(el => { if (el.t === 'cono' || el.t === 'palla' || el.t === 'staff') return; const r = rs(el, cur), d = Math.hypot(r.x - a.x, r.y - a.y); if (d < bd) { bd = d; best = el; } });
    if (!best) orphan++; else cnt.set(best.id, (cnt.get(best.id) || 0) + 1);
  });
  turns.forEach(m => {
    const pv = m.pv || m; let best = null, bd = 1.1;
    st.els.forEach(el => { if (el.t !== 'att' && el.t !== 'dif') return; const r = rs(el, cur), d = Math.hypot(r.x - pv.x, r.y - pv.y); if (d < bd) { bd = d; best = el; } });
    if (best) cnt.set(best.id, (cnt.get(best.id) || 0) + 1);
  });
  if (orphan) return { ok: false, why: 'Auto-Anima non disponibile: c\u2019\u00e8 una freccia che non parte da nessun elemento. Fai partire ogni freccia da un giocatore.' };
  if (Array.from(cnt.values()).some(n => n > 1)) return { ok: false, why: 'Auto-Anima non disponibile: un elemento ha pi\u00f9 di un movimento (pi\u00f9 frecce, o freccia e giro). Per ora \u00e8 consentito un solo movimento per elemento in ogni frame.' };
  return { ok: true, why: '' };
}
function updAuto() {
  const b = $('autobtn'), c = autoCheck();
  b.classList.toggle('off', !c.ok); b.setAttribute('aria-disabled', String(!c.ok));
  b.title = c.ok ? 'Auto-Anima' : c.why;
}
function setNum(el, k) {
  if (el.n === k) return; snap();
  const old = el.n, o = st.els.find(e => e !== el && e.t === el.t && e.n === k);
  el.n = k;
  if (o) { const used = new Set(st.els.filter(e => e.t === el.t).map(e => e.n)); let m = 1; while (used.has(m)) m++; o.n = m > MAXP ? old : m; say('Numero ' + k + ' assegnato; l\u2019altro elemento \u00e8 diventato ' + o.n + '.'); }
  else say('Numero cambiato in ' + k + '.');
}
function updRadial() {
  const el = sel && sel.k === 'el' ? st.els.find(e => e.id === sel.id) : null;
  const ok = el && isP(el) && !play && !pick && !mac.on && !tourOn && !(drag && drag.moved) && !ARR.includes(tool) && !MARKS.includes(tool) && msel.length < 2;
  if (!ok) { radial.hidden = true; rsel = 0; return; }
  if (rsel !== el.id) { rsel = el.id; rmode = 'main'; }
  const q = rs(el, cur), c = fwd(px(q.x), px(q.y)), r = cv.getBoundingClientRect(), wr = $('cvwrap').getBoundingClientRect(), k = r.width / cv.width;
  const ox = r.left - wr.left + c.x * k, oy = r.top - wr.top + c.y * k, sa = (q.a == null ? -PI / 2 : q.a) + rot * PI / 2, back = sa + PI;
  if (rmode === 'num') {
    radial.replaceChildren();
    const gd = document.createElement('div'); gd.className = 'numgrid';
    for (let i = 1; i <= MAXP; i++) { const b = document.createElement('button'); b.type = 'button'; b.textContent = String(i); b.setAttribute('aria-label', 'Numero ' + i); if (i === el.n) b.setAttribute('aria-pressed', 'true'); b.onclick = ev => { ev.stopPropagation(); setNum(el, i); rmode = 'main'; render(); }; gd.append(b); }
    const bk = document.createElement('button'); bk.type = 'button'; bk.className = 'back'; bk.textContent = '\u2039 Indietro'; bk.onclick = ev => { ev.stopPropagation(); rmode = 'main'; render(); }; gd.append(bk);
    radial.append(gd); radial.hidden = false;
    const gw = gd.offsetWidth, gh = gd.offsetHeight, wr2 = $('cvwrap').getBoundingClientRect();
    gd.style.left = Math.min(wr2.width - gw - 4, Math.max(4, ox - gw / 2)) + 'px';
    gd.style.top = Math.max(4, Math.min(wr2.height - gh - 4, oy > wr2.height / 2 ? oy - 34 - gh : oy + 34)) + 'px';
    return;
  }
  const items = [];
  if (rmode === 'main') {
    items.push({ t: '\u25cf', tip: 'Colore', st: 'background:' + (el.col || (el.t === 'att' ? '#1d4f8c' : '#c0392b')) + ';color:#fff;border-color:#fff', fn: () => { rmode = 'col'; } });
    items.push({ t: '\u21c4', tip: el.t === 'att' ? 'Passa a difesa' : 'Passa ad attacco', fn: () => swapAD(el) });
    items.push({ t: String(el.n), tip: 'Cambia numero', fn: () => { rmode = 'num'; } });
    items.push({ t: el.role || 'R', tip: 'Ruolo al posto del numero', fn: () => { rmode = 'role'; } });
  } else if (rmode === 'col') {
    RSW.forEach(cc => items.push({ sw: 1, t: '', tip: 'Colore', st: 'background:' + cc, fn: () => { snap(); el.col = cc; rmode = 'main'; } }));
    items.push({ sw: 1, t: '\u21ba', tip: 'Colore di squadra', st: 'background:#fff;color:#13202c', fn: () => { snap(); delete el.col; rmode = 'main'; } });
    items.push({ t: '\u2039', tip: 'Indietro', fn: () => { rmode = 'main'; } });
  } else {
    RROLES.forEach(rr => items.push({ t: rr, tip: rr === '#' ? 'Torna al numero' : RNAME[rr], fn: () => { snap(); if (rr === '#') delete el.role; else el.role = rr; rmode = 'main'; } }));
    items.push({ t: '\u2039', tip: 'Indietro', fn: () => { rmode = 'main'; } });
  }
  const n = items.length, step = n <= 4 ? 0.85 : 0.62, R = n <= 4 ? 60 : 68, w = wr.width, h = wr.height;
  radial.replaceChildren();
  items.forEach((it, i) => {
    const an = back + (i - (n - 1) / 2) * step;
    let bx = ox + Math.cos(an) * R, by = oy + Math.sin(an) * R;
    bx = Math.min(w - 20, Math.max(20, bx)); by = Math.min(h - 20, Math.max(20, by));
    const b = document.createElement('button'); b.type = 'button'; b.textContent = it.t; b.title = it.tip; b.setAttribute('aria-label', it.tip);
    if (it.sw) b.className = 'sw'; b.style.left = bx + 'px'; b.style.top = by + 'px'; if (it.st) b.style.cssText += ';' + it.st;
    b.onclick = ev => { ev.stopPropagation(); it.fn(); render(); };
    radial.append(b);
  });
  radial.hidden = false;
}
$('undo').onclick = () => { if (busy()) return; if (play) stopPlay(); if (hist.length) { redo.push(state()); restore(hist.pop()); say('Annullato.'); } else say('Niente da annullare.'); };
$('redo').onclick = () => { if (busy()) return; if (play) stopPlay(); if (redo.length) { hist.push(state()); restore(redo.pop()); say('Ripetuto.'); } else say('Niente da ripetere.'); };
$('del').onclick = () => {
  if (msel.length > 1) { snap(); msel.forEach(id => releaseHolder(id)); st.els = st.els.filter(e => !msel.includes(e.id)); const n = msel.length; msel = []; sel = null; updateCtxMenus(); render(); say(n + ' elementi eliminati da tutti i frame.'); return; }
  if (!sel) { say('Seleziona prima un elemento (strumento Sposta).'); return; }
  snap(); if (sel.k === 'el') { releaseHolder(sel.id); st.els = st.els.filter(e => e.id !== sel.id); } else st.arrows = st.arrows.filter(a => a.id !== sel.id);
  sel = null; updateCtxMenus(); render(); say('Elemento eliminato da tutti i frame.');
};
$('clr').onclick = () => { if (!st.els.length && !st.arrows.length) return; if (busy()) return; if (play) stopPlay(); snap(); st.els = []; st.arrows = []; sel = null; updateCtxMenus(); render(); say('Campo svuotato (puoi premere Annulla).'); };
$('mode').onclick = () => {
  if (busy()) return; if (play) stopPlay();
  if (courtT === '3x3') { say('Il campo 3x3 \u00e8 solo a met\u00e0 campo: scegli un altro campo per il tutto campo.'); return; }
  snap();
  if (full) {
    let cl = false; const c = v => { if (v > 14) { cl = true; return 14; } return v; };
    st.els.forEach(el => el.p.forEach(k => { k.y = c(k.y); }));
    st.arrows.forEach(a => { a.y = c(a.y); a.y2 = c(a.y2); if (a.by != null) a.by = c(a.by); });
    say(cl ? 'Alcuni elementi erano oltre la met\u00e0 campo e sono stati riportati dentro.' : '');
  }
  setFull(!full); sel = null; updateCtxMenus(); render();
};
$('play').onclick = togglePlay;
$('tdel').onclick = delFrame;
const crcT = (() => { const t = []; for (let n = 0; n < 256; n++) { let c = n; for (let k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; t[n] = c >>> 0; } return t; })();
const crc32 = b => { let c = 0xFFFFFFFF; for (let i = 0; i < b.length; i++) c = crcT[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; };
function zip(files) {
  const enc = new TextEncoder(), parts = [], cen = [], u16 = n => [n & 255, (n >>> 8) & 255], u32 = n => [n & 255, (n >>> 8) & 255, (n >>> 16) & 255, (n >>> 24) & 255];
  let off = 0;
  files.forEach(f => {
    const nm = enc.encode(f.name), crc = crc32(f.data), sz = f.data.length;
    const lh = Uint8Array.from([0x50, 0x4b, 3, 4, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(sz), ...u32(sz), ...u16(nm.length), 0, 0]);
    parts.push(lh, nm, f.data);
    cen.push(Uint8Array.from([0x50, 0x4b, 1, 2, 20, 0, 20, 0, 0, 8, 0, 0, 0, 0, 0x21, 0, ...u32(crc), ...u32(sz), ...u32(sz), ...u16(nm.length), 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, ...u32(off)]), nm);
    off += lh.length + nm.length + sz;
  });
  const cs = cen.reduce((n, p) => n + p.length, 0);
  parts.push(...cen, Uint8Array.from([0x50, 0x4b, 5, 6, 0, 0, 0, 0, ...u16(files.length), ...u16(files.length), ...u32(cs), ...u32(off), 0, 0]));
  return new Blob(parts, { type: 'application/zip' });
}

const Q = s => (typeof host !== 'undefined' ? host : document).querySelector(s);
const TOUR = [
  { sel: '#c', t: 'Il campo', x: 'Qui disegni. Tocca il campo per aggiungere l\u2019elemento scelto a sinistra; trascina un elemento per spostarlo; toccalo per selezionarlo e far comparire le maniglie (il pallino arancione ruota o curva).' },
  { sel: '#autobtn', t: 'Auto-Anima', x: 'Disegna le frecce della tua giocata e clicca qui: il sistema crea un nuovo frame (parti dall\u2019ultimo) e muove i giocatori lungo il percorso delle frecce, curve comprese. Nel tiro si muove solo il pallone. Si disattiva (diventa grigio) se una freccia non parte da un elemento o se un elemento ha pi\u00f9 di un movimento nello stesso frame. Capisce anche i simboli: Consegnato (la palla passa al compagno vicino), Giro Frontale/Dorsale (il giocatore, attacco o difesa, ruota di mezzo giro nel verso della freccia) e Rimbalzo (la palla va al giocatore pi\u00f9 vicino o resta sul simbolo).' },
  { sel: '#macrobtn', t: 'Macro', x: 'Aggiunge azioni pronte (Dai e Vai, Pick & Roll, Consegna: il portatore va incontro al compagno, la palla passa di mano e il compagno parte verso il canestro). Cliccalo, scegli l\u2019azione e tocca gli attaccanti: se mancano giocatori o palla li crea lui.' },
  { sel: '#posbtn', force: true, t: 'Posizioni rapide', pre: () => { posbtn.style.display = 'flex'; }, post: () => updateCtxMenus(), x: 'Compare quando selezioni un giocatore: apre l\u2019elenco delle posizioni (Top, Guardie, Ali, Post, Angoli, Tiro libero, Sotto canestro) e ci porta il giocatore con un clic.' },
  { sel: '.frs', noph: 1, t: 'Frame selezionato', x: 'Le frecce \u2039 \u203a spostano il frame selezionato a sinistra o a destra nella sequenza.' },
  { sel: '[data-tool="att"]', t: 'Attacco', x: 'Aggiunge un giocatore in attacco (fino a 20), numerato. Compare in tutti i frame. Il pallino arancione lo ruota.' },
  { sel: '[data-tool="dif"]', t: 'Difesa', x: 'Aggiunge un difensore (D1, D2\u2026, fino a 20). Compare in tutti i frame. Avvicinalo a un attaccante per agganciarlo: davanti fa muro, di lato concede quel lato, dietro lo marca alle spalle. Guarda sempre l\u2019attaccante.' },
  { sel: '[data-tool="cono"]', t: 'Cono', x: 'Aggiunge un cono. Cliccando si apre un menu per scegliere cono, birillo o cinesino. Compare in tutti i frame.' },
  { sel: '[data-tool="palla"]', t: 'Palla', x: 'Avvicinala a un attaccante: si aggancia a lui e lo segue quando lo sposti o lo ruoti. Per un passaggio trascinala via: si stacca, e puoi agganciarla a un altro attaccante.' },
  { sel: '#phgio', t: 'Giocatore', x: 'Tocca per aprire la scelta tra Attacco e Difesa. Il pulsante mostra quello scelto per ultimo.' },
  { sel: '#phpal', t: 'Palla, cono, staff', x: 'Tocca per aprire la scelta tra Palla, Cono e Staff. Il pulsante mostra quello scelto per ultimo.' },
  { sel: '#pharr', t: 'Frecce, simboli, arresti', x: 'Tocca per aprire la scelta: in alto le linguette Frecce, Simboli e Arresti. Il pulsante mostra la freccia o il simbolo scelto per ultimo.' },
  { sel: '#symbtn', t: 'Simboli', x: 'Un solo pulsante con pi\u00f9 scelte: rimbalzo [R], consegnato (tre segmenti affiancati) e giro frontale/dorsale (freccia curva). Funzionano come gli arresti: restano nel frame in cui li metti e si ruotano col pallino arancione.' },
  { sel: '#stopsbtn', t: 'Arresti', x: 'Scegli Arresto a 1 o 2 tempi. Cliccando vicino alla punta di una freccia l\u2019arresto si aggancia da solo. Il pallino ruota l\u2019arresto; il pallino con le frecce cambia piede perno.' },
  { sel: '[data-tool=""]', t: 'Sposta', x: 'Seleziona e sposta gli elementi senza aggiungerne di nuovi. Trascina su un punto vuoto per selezionarne pi\u00f9 di uno con un rettangolo. Con un giocatore selezionato compare un menu a cerchio: colore, passa da attacco a difesa, ruolo al posto del numero.' },
  { sel: '#magnetbtn', t: 'Magnete', x: 'Serve solo a posizionare: con il magnete acceso gli attaccanti si fissano alle zone colorate del campo. Le frecce, la difesa e gli arresti si agganciano sempre da soli (le frecce non a coni e attrezzatura).' },
  { sel: '#del', t: 'Cestino', x: 'Elimina l\u2019elemento selezionato: un giocatore o la palla da tutti i frame, una freccia o un arresto solo dal loro frame. Vale anche il tasto Canc.' },
  { sel: '#mode', t: 'Tutto campo / met\u00e0 campo', x: 'Cambia il campo per tutto il diagramma. L\u2019icona mostra il campo a cui passerai.' },
  { sel: '#tl', t: 'Timeline dei frame', x: 'La Timeline. Scorri o clicca per navigare tra i frame e premi + per aggiungerne di nuovi.' },
  { sel: '#tl button[aria-label="Duplica il frame"]', t: 'Duplica frame', x: 'Crea una copia esatta del frame selezionato (giocatori, palla, frecce, simboli e descrizione) e la mette subito dopo. Comodo per partire dalla posizione attuale e cambiare solo quello che serve.' },
  { sel: '#descbtn', t: 'Descrizione Frame', x: 'Clicca \ud83d\udcdd per aggiungere testo a questo frame. Nel video/GIF esportati apparir\u00e0 a centro schermo come sottotitolo cinematico.' },
  { sel: '#play', t: 'Play', x: 'Riproduce l\u2019animazione: gli elementi si muovono da un frame al successivo.' },
  { sel: '#tdel', t: 'Elimina frame', x: 'Elimina il frame selezionato (pulsante rosso). Gli altri frame restano com\u2019erano.' },
  { sel: '#ghostP', t: 'Ghost viola', x: 'Mostra in trasparenza viola gli elementi del frame precedente, per posizionare bene quelli del frame attuale.' },
  { sel: '#ghostN', t: 'Ghost verde', x: 'Mostra in trasparenza verde gli elementi del frame successivo.' },
  { sel: '#staffbtn', t: 'Staff', x: 'Aggiunge un allenatore [C], un assistente allenatore [AC] o un appoggio [A]. Cliccando si apre un menu per scegliere.' },
  { sel: '#rotl', t: 'Ruota il campo', x: 'I due pulsanti ruotano il campo di un quarto di giro a sinistra o a destra. Gli elementi restano al loro posto sul campo.' },
  { sel: '#courtbtn', t: 'Tipo di campo', x: 'Scegli tra campo standard, campo con zone colorate (con le sigle), minibasket e 3x3.' },
  { sel: '#mirrorbtn', t: 'Specchio', x: 'Ribalta tutto il diagramma da sinistra a destra, in tutti i frame: utile per le giocate simmetriche.' },
  { sel: '#formbtn', t: 'Formazioni', x: 'Scegli una formazione d\u2019attacco (5 out, 4 out 1 in, box, 1-4 alto) o di difesa (a uomo, zone 2-3, 3-2, 1-3-1, pressing). Il campo si divide in met\u00e0 colorate: clicca il lato. Sostituisce i giocatori gi\u00e0 presenti; la difesa ha le spalle a canestro. La difesa a uomo si aggancia agli attaccanti gi\u00e0 in campo.' },
  { sel: '#speedbtn', t: 'Velocit\u00e0', x: 'Cambia la velocit\u00e0 del play tra normale (1\u00d7), veloce (2\u00d7) e lenta (0,5\u00d7). Vale anche per la GIF e il video.' },
  { sel: '#loop', t: 'Ripetizione', x: 'Se acceso, il play riparte da capo in loop, e la GIF creata si ripete.' },
  { sel: '#amenu', t: 'Frecce', pre: () => openMenu(amenu, arrbtn), post: () => closeMenu(), x: 'Scegli una freccia e disegna sul campo: parte dall\u2019elemento dove inizi; passaggio e blocco si fermano sull\u2019elemento dove finisci, le altre finiscono dove le lasci. Coni e attrezzatura non agganciano le frecce; palleggio e passaggio non si agganciano ai difensori, il blocco s\u00ec. Poi curva con il pallino arancione. Il tiro va da solo al canestro: clicca un giocatore per creare la freccia, o tieni premuto per scegliere la direzione.' },
  { sel: '#undo', t: 'Annulla', x: 'Annulla l\u2019ultima azione (Ctrl+Z).' },
  { sel: '#redo', t: 'Ripeti', x: 'Rimette l\u2019azione annullata (Ctrl+Y).' },
  { sel: '#clr', t: 'Svuota', x: 'Toglie tutto dal campo. Si pu\u00f2 annullare.' },
  { sel: '#mk', t: 'Immagini', x: () => /Aggiungi/.test($('mk').textContent) ? 'Aggiunge all\u2019esercizio un\u2019immagine per ogni frame.' : 'Crea un file ZIP con un\u2019immagine per ogni frame.' },
  { sel: '#gif', t: 'GIF animata', x: () => /Aggiungi/.test($('gif').textContent) ? 'Crea la GIF animata e la aggiunge all\u2019esercizio: nell\u2019archivio l\u2019anteprima \u00e8 il primo frame.' : 'Esporta la giocata. Dopo il clic scegli se animare le frecce e/o mostrare le descrizioni dei frame.' },
  { sel: '#vid', t: 'Video', x: 'Registra l\u2019animazione in un video (MP4 o WebM). Offre la stessa opzione cinematografica della GIF.' },
  { sel: '#tourbtn', t: 'Tutorial', x: 'Questo pulsante rilancia la guida quando vuoi. Buon lavoro!' }
];
let tourI = 0, tourSteps = [];
const tourEl = $('tour'), tspot = $('tspot'), tcard = $('tcard');
function tourPlace() {
  const s = tourSteps[tourI], el = Q(s.sel);
  // telefono: il layout ph occupa lo schermo e non scorre; scrollIntoView farebbe scorrere contenitori con overflow nascosto (o la pagina esterna) e il riquadro non coinciderebbe
  if (isPh()) {
    host.scrollTop = 0; host.scrollLeft = 0;
    const sc = el.closest('#tl, #phmore');   // elemento dentro la riga dei frame o nel pannello Altro: si scorre solo quel contenitore
    if (sc && sc !== el) {
      const cr = sc.getBoundingClientRect(), er = el.getBoundingClientRect();
      if (er.left < cr.left) sc.scrollLeft -= cr.left - er.left + 8; else if (er.right > cr.right) sc.scrollLeft += er.right - cr.right + 8;
      if (er.top < cr.top) sc.scrollTop -= cr.top - er.top + 8; else if (er.bottom > cr.bottom) sc.scrollTop += er.bottom - cr.bottom + 8;
    }
  }
  else if (el.scrollIntoView) el.scrollIntoView({ block: 'center', inline: 'nearest' });
  const r = el.getBoundingClientRect(), pad = 6, vw = window.innerWidth || 1000, vh = window.innerHeight || 800;
  tspot.style.left = (r.left - pad) + 'px'; tspot.style.top = (r.top - pad) + 'px'; tspot.style.width = (r.width + 2 * pad) + 'px'; tspot.style.height = (r.height + 2 * pad) + 'px';
  $('ttitle').textContent = s.t; $('ttext').textContent = typeof s.x === 'function' ? s.x() : s.x; $('tcount').textContent = (tourI + 1) + ' / ' + tourSteps.length;
  $('tprev').disabled = tourI === 0; $('tnext').textContent = tourI === tourSteps.length - 1 ? 'Fine' : 'Avanti';
  const cw = Math.min(320, vw - 16), ch = tcard.offsetHeight || 170;
  let left = r.right + 16, top;
  if (left + cw > vw - 8) left = r.left - cw - 16;
  if (left < 8) { left = Math.min(Math.max(8, r.left), vw - cw - 8); top = r.bottom + 16 + ch < vh ? r.bottom + 16 : Math.max(8, r.top - ch - 16); }
  else top = Math.min(Math.max(8, r.top + r.height / 2 - ch / 2), vh - ch - 8);
  tcard.style.left = left + 'px'; tcard.style.top = top + 'px';
}
// telefono: si salta il passo se il suo elemento non si vede davvero (trasparente, invisibile, senza dimensioni, nel pannello Altro chiuso) o se vale solo su PC (noph)
function tourHid(s, el) {
  if (s.noph) return true;
  const r = el.getBoundingClientRect(); if (r.width < 1 || r.height < 1) return true;
  if (phMore.contains(el) && !phOpen()) return true;
  for (let n = el; n && n.nodeType === 1; n = n.parentElement) { const cs = getComputedStyle(n); if (cs.visibility === 'hidden' || +cs.opacity === 0) return true; }
  return false;
}
function tourVis(s) { if (s.pre) s.pre(); const el = Q(s.sel), ok = !!el && el.getClientRects().length > 0 && !tourHid(s, el); if (!ok && s.post) s.post(); return ok; }
function tourGo(i) {
  const prev = tourSteps[tourI]; if (prev && prev.post && tourI !== i) prev.post();
  if (isPh()) {   // telefono: salta i passi il cui elemento non si vede, nel verso in cui si va
    const d = i < tourI ? -1 : 1;
    while (i >= 0 && i < tourSteps.length && !tourVis(tourSteps[i])) i += d;
    if (i >= tourSteps.length) { tourI = tourSteps.length; tourClose(); return; }
    if (i < 0) { i = tourI; if (tourSteps[i].pre) tourSteps[i].pre(); }
    tourI = i; tourPlace();
    if (window.requestAnimationFrame) requestAnimationFrame(() => { if (tourOn && tourI === i) tourPlace(); });   // rimisura dopo che il layout del telefono si e assestato
    return;
  }
  tourI = i; const s = tourSteps[i]; if (s.pre) s.pre(); tourPlace();
}
function tourNext() { if (tourI >= tourSteps.length - 1) tourClose(); else tourGo(tourI + 1); }
function tourPrev() { if (tourI > 0) tourGo(tourI - 1); }
const tourKey = e => {
  if (typeof host !== 'undefined' && !host.isConnected) { tourClose(); return; }
  if (e.key === 'ArrowRight') { e.preventDefault(); tourNext(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); tourPrev(); } else if (e.key === 'Escape') { e.preventDefault(); tourClose(); }
};
const tourResize = () => { if (tourOn) tourPlace(); };
function tourClose() {
  const s = tourSteps[tourI]; if (s && s.post) s.post();
  tourOn = false; tourEl.hidden = true; closeMenu();
  document.removeEventListener('keydown', tourKey, true); if (window.removeEventListener) window.removeEventListener('resize', tourResize);
}
function startTour() {
  if (busy()) return; if (play) stopPlay();
  tourSteps = TOUR.filter(s => { const el = Q(s.sel); return el && (s.force || !(el.style && el.style.display === 'none')); });
  if (isPh()) tourSteps = tourSteps.filter(s => { const ok = tourVis(s); if (ok && s.post) s.post(); return ok; });   // telefono: il contatore conta solo i passi visibili
  tourOn = true; tourEl.hidden = false; tourI = 0;
  document.addEventListener('keydown', tourKey, true); if (window.addEventListener) window.addEventListener('resize', tourResize);
  tourGo(0);
  if (!tourOn) say('Nessun passo del tutorial è visibile in questa vista.');
}
$('tnext').onclick = tourNext; $('tprev').onclick = tourPrev; $('tclose').onclick = tourClose; $('tourbtn').onclick = startTour;
$('mk').textContent = 'Crea immagine';
function descLines(c, text, maxW) {   // a capo automatico della didascalia, come in drawDescOverlay
  const words = [], lines = []; let line = '';
  String(text || '').trim().split(' ').filter(w => w).forEach(w => {   // parola piu larga del campo: spezzata a caratteri
    if (c.measureText(w).width <= maxW) { words.push(w); return; }
    let s = ''; for (const ch of w) { if (s && c.measureText(s + ch).width > maxW) { words.push(s); s = ''; } s += ch; } if (s) words.push(s);
  });
  words.forEach(w => { const t = line ? line + ' ' + w : w; if (line && c.measureText(t).width > maxW) { lines.push(line); line = w; } else line = t; });
  if (line) lines.push(line);
  return lines;
}
function descBand() {   // altezza della fascia didascalia delle PNG: uguale per tutti i frame (testo piu lungo); 0 se nessun frame ha descrizione
  if (!st.desc.slice(0, st.nF).some(t => t && t.trim())) return 0;
  const c = document.createElement('canvas').getContext('2d'); c.font = 'bold 24px system-ui';
  let n = 1; for (let f = 0; f < st.nF; f++) n = Math.max(n, descLines(c, st.desc[f], cv.width - 60).length);
  return n * 34 + 40;
}
function framePng(band) {   // PNG del frame corrente (dopo render(false)); con band > 0 la didascalia va in una fascia sotto il campo, su un canvas di appoggio
  if (!band) return cv.toDataURL('image/png');
  const P = document.createElement('canvas'); P.width = cv.width; P.height = cv.height + band;
  const p = P.getContext('2d');
  p.fillStyle = '#fff'; p.fillRect(0, 0, P.width, P.height); p.drawImage(cv, 0, 0);
  p.fillStyle = '#eef1f5'; p.fillRect(0, cv.height, P.width, band); p.fillStyle = '#c9d1dc'; p.fillRect(0, cv.height, P.width, 2);
  p.fillStyle = '#1f2a37'; p.font = 'bold 24px system-ui'; p.textAlign = 'center'; p.textBaseline = 'middle';
  const lines = descLines(p, st.desc[cur], cv.width - 60); let y = cv.height + band / 2 - (lines.length - 1) * 17;
  lines.forEach(l => { p.fillText(l, P.width / 2, y); y += 34; });
  return P.toDataURL('image/png');
}
function frameLink(res) {
  const keep = cur, files = [], band = descBand();
  for (let f = 0; f < st.nF; f++) {
    cur = f; render(false); const b = atob(framePng(band).split(',')[1]), u = new Uint8Array(b.length);
    for (let i = 0; i < b.length; i++) u[i] = b.charCodeAt(i);
    files.push({ name: 'diagramma-frame-' + (f + 1) + '.png', data: u });
  }
  cur = keep; render();
  const one = files.length === 1, url = URL.createObjectURL(one ? new Blob([files[0].data], { type: 'image/png' }) : zip(files));
  const a = document.createElement('a'); a.href = url; a.download = one ? files[0].name : 'diagramma-frames.zip';
  a.textContent = one ? 'Scarica l\u2019immagine' : 'Scarica tutti i frame separati (' + files.length + ' immagini, file ZIP)';
  res.append(a);
}
$('mk').onclick = () => {
  if (busy()) return; if (play) stopPlay();
  const res = $('res'); res.replaceChildren(); frameLink(res); say('Immagini pronte.');
};

function lzw(idx, minBits) {
  const clear = 1 << minBits, eoi = clear + 1, out = []; let next = eoi + 1, size = minBits + 1, table = new Map(), cur = 0, shift = 0;
  const emit = code => { cur |= code << shift; shift += size; while (shift >= 8) { out.push(cur & 255); cur >>>= 8; shift -= 8; } };
  emit(clear);
  let ib = idx[0];
  for (let i = 1; i < idx.length; i++) {
    const k = idx[i], key = (ib << 8) | k, c = table.get(key);
    if (c === undefined) {
      emit(ib);
      if (next === 4096) { emit(clear); next = eoi + 1; size = minBits + 1; table = new Map(); }
      else { if (next >= (1 << size)) size++; table.set(key, next++); }
      ib = k;
    } else ib = c;
  }
  emit(ib); emit(eoi); if (shift > 0) out.push(cur & 255);
  return out;
}
function gifBytes(frames, w, h, loop) {
  const o = [], u16 = n => [n & 255, (n >> 8) & 255];
  o.push(0x47, 0x49, 0x46, 0x38, 0x39, 0x61, ...u16(w), ...u16(h), 0xF7, 0, 0);
  for (let r = 0; r < 6; r++) for (let gg = 0; gg < 6; gg++) for (let b = 0; b < 6; b++) o.push(r * 51, gg * 51, b * 51);
  for (let i = 216; i < 256; i++) o.push(0, 0, 0);
  if (loop) o.push(0x21, 0xFF, 0x0B, 78, 69, 84, 83, 67, 65, 80, 69, 50, 46, 48, 3, 1, 0, 0, 0);
  frames.forEach(f => {
    o.push(0x21, 0xF9, 4, 4, ...u16(f.delay), 0, 0, 0x2C, 0, 0, 0, 0, ...u16(w), ...u16(h), 0, 8);
    const d = lzw(f.idx, 8);
    for (let i = 0; i < d.length; i += 255) { const n = Math.min(255, d.length - i); o.push(n); for (let j = 0; j < n; j++) o.push(d[i + j]); }
    o.push(0);
  });
  o.push(0x3B);
  return Uint8Array.from(o);
}
const GIF_MAX = 9 * 1024 * 1024;
async function makeGif(opt) {
  if (st.nF < 2) { say('Servono almeno 2 frame per creare una GIF.'); return null; }
  if (play) stopPlay();
  
  const animArrows = opt.animArrows, showDesc = opt.showDesc;
  const stepTime = ((animArrows || showDesc) ? 4000 : STEP) / speed;
  
  const W2 = 480, H2 = Math.round(cv.height * W2 / cv.width), FPS = 12.5, total = st.nF - 1, n = Math.round(total * FPS * stepTime / 1000);
  const FB = document.createElement('canvas'), SC = document.createElement('canvas'); SC.width = W2; SC.height = H2;
  const sg = SC.getContext('2d'), main = g, keep = cur, frames = [];
  sel = null; updateCtxMenus(); play = { raf: 0, rec: true };
  try {
    for (let i = 0; i <= n; i++) {
      const pos = Math.min(total, i / FPS * 1000 / stepTime);
      FB.width = cv.width; FB.height = cv.height; g = FB.getContext('2d'); renderPlay(pos, { animArrows, showDesc }); g = main;
      sg.fillStyle = '#fff'; sg.fillRect(0, 0, W2, H2); sg.drawImage(FB, 0, 0, W2, H2);
      const d = sg.getImageData(0, 0, W2, H2).data, idx = new Uint8Array(W2 * H2);
      for (let p = 0, q = 0; q < idx.length; p += 4, q++) idx[q] = Math.round(d[p] / 51) * 36 + Math.round(d[p + 1] / 51) * 6 + Math.round(d[p + 2] / 51);
      const dl = i === 0 ? 50 : i === n ? 70 : 8, pv = frames[frames.length - 1];
      let eq = !!pv; if (pv) { const o = pv.idx; for (let q = 0; q < o.length; q++) if (o[q] !== idx[q]) { eq = false; break; } }
      if (eq) pv.delay = Math.min(65535, pv.delay + dl); else frames.push({ idx, delay: dl });
      if (i % 3 === 0) { say('Creo la GIF\u2026 ' + Math.round(100 * i / n) + '%'); await new Promise(r => setTimeout(r)); }
    }
  } finally { g = main; play = null; updPlay(); cur = keep; render(); }
  const bytes = gifBytes(frames, W2, H2, loop);
  if (bytes.length > GIF_MAX) { say('La GIF pesa ' + (bytes.length / 1048576).toFixed(1) + ' MB: troppo. Riduci i frame o gli elementi.'); return null; }
  return { bytes, w: W2, h: H2 };
}
const toB64 = bytes => { let s = ''; for (let i = 0; i < bytes.length; i += 8192) s += String.fromCharCode.apply(null, bytes.subarray(i, i + 8192)); return btoa(s); };
$('gif').textContent = 'Crea GIF';
const doGif = async (opt) => {
  if (busy()) return;
  const r = await makeGif(opt); if (!r) return;
  const url = URL.createObjectURL(new Blob([r.bytes], { type: 'image/gif' })), res = $('res'); res.replaceChildren();
  const a = document.createElement('a'); a.href = url; a.download = 'diagramma.gif'; a.textContent = 'Scarica la GIF (' + (r.bytes.length / 1048576).toFixed(1) + ' MB)';
  const p = document.createElement('p'); p.textContent = 'Si apre su Windows, Android, iPhone e Mac. Da telefono: tieni premuto sull\u2019immagine per salvarla.';
  const im = document.createElement('img'); im.src = url; im.alt = 'Anteprima della GIF'; im.style.maxWidth = '320px'; im.style.display = 'block';
  res.append(a, p, im); frameLink(res); say('GIF pronta.');
};
$('vid').textContent = 'Crea video';
const doVid = (opt) => {
  if (busy()) return; if (play) stopPlay();
  if (st.nF < 2) { say('Servono almeno 2 frame per creare un video.'); return; }
  if (!window.MediaRecorder || !cv.captureStream) { say('Questo browser non pu\u00f2 creare video. Prova con Chrome o Safari aggiornati.'); return; }
  
  const animArrows = opt.animArrows, showDesc = opt.showDesc;
  const stepTime = ((animArrows || showDesc) ? 4000 : STEP) / speed;
  
  const type = ['video/mp4', 'video/webm;codecs=vp9', 'video/webm'].find(t => MediaRecorder.isTypeSupported(t)) || '';
  let rec; try { rec = new MediaRecorder(cv.captureStream(30), type ? { mimeType: type, videoBitsPerSecond: 2500000 } : undefined); } catch (e) { say('Non riesco ad avviare la registrazione del video.'); return; }
  const chunks = [], HOLD = 600, total = (st.nF - 1) * stepTime; sel = null; updateCtxMenus();
  rec.ondataavailable = e => { if (e.data && e.data.size) chunks.push(e.data); };
  rec.onstop = () => {
    const mime = rec.mimeType || type || 'video/webm', ext = /mp4/.test(mime) ? 'mp4' : 'webm', url = URL.createObjectURL(new Blob(chunks, { type: mime }));
    const res = $('res'); res.replaceChildren();
    const a = document.createElement('a'); a.href = url; a.download = 'diagramma.' + ext; a.textContent = 'Scarica il video (' + ext.toUpperCase() + ')';
    const n = document.createElement('p'); n.textContent = ext === 'webm' ? 'Formato WebM: si apre in Chrome e sul computer, ma su iPhone o in WhatsApp potrebbe non aprirsi.' : '';
    res.append(a, n); const keepP = play; frameLink(res); say('Video pronto.');
  };
  play = { raf: 0, rec: true }; updPlay(); say('Sto creando il video\u2026 non toccare il campo.');
  let t0 = null; rec.start();
  const tick = now => {
    if (!host.isConnected) return;
    if (t0 === null) t0 = now;
    const e = now - t0;
    if (e >= HOLD * 2 + total) { rec.stop(); play = null; updPlay(); cur = st.nF - 1; buildTl(); render(); return; }
    renderPlay(Math.min(st.nF - 1, Math.max(0, (e - HOLD) / stepTime)), { animArrows, showDesc }); play.raf = requestAnimationFrame(tick);
  };
  play.raf = requestAnimationFrame(tick);
};
let exKind = null;
const askExport = k => {
  if (busy()) return; if (play) stopPlay();
  if (st.nF < 2) { say('Servono almeno 2 frame per creare ' + (k === 'gif' ? 'una GIF.' : 'un video.')); return; }
  exKind = k; $('ex_title').textContent = k === 'gif' ? 'Crea GIF:' : 'Crea video:'; $('expanel').hidden = false;
};
$('gif').onclick = () => askExport('gif'); $('vid').onclick = () => askExport('vid');
$('ex_no').onclick = () => { $('expanel').hidden = true; };
$('ex_go').onclick = () => { const o = { animArrows: $('ex_arr').checked, showDesc: $('ex_desc').checked }; $('expanel').hidden = true; if (exKind === 'gif') doGif(o); else doVid(o); };
$('home').textContent = OPTS.backLabel || '\u2190 Home';
$('home').onclick = () => { if (busy()) return; if (play) stopPlay(); (OPTS.back || home)(); if (!host.isConnected) phCleanup(); };
$('ghostP').onclick = () => { ghostP = !ghostP; $('ghostP').setAttribute('aria-pressed', String(ghostP)); say(ghostP ? 'Ghost viola: vedi il frame prima in trasparenza.' : 'Ghost viola spento.'); render(); };
$('ghostN').onclick = () => { ghostN = !ghostN; $('ghostN').setAttribute('aria-pressed', String(ghostN)); say(ghostN ? 'Ghost verde: vedi il frame dopo in trasparenza.' : 'Ghost verde spento.'); render(); };
$('loop').onclick = () => { loop = !loop; $('loop').setAttribute('aria-pressed', String(loop)); say(loop ? 'Ripetizione attiva: il play riparte da capo in loop.' : 'Ripetizione spenta.'); };
document.addEventListener('keydown', function keyCr(e) {
  if (!host.isConnected) { document.removeEventListener('keydown', keyCr); return; }
  const tag = e.target && e.target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
  if (play && play.rec) return;
  if (tourOn) return;
  const mod = e.ctrlKey || e.metaKey, k = e.key, z = k === 'z' || k === 'Z';
  if (mod && z && !e.shiftKey) { e.preventDefault(); $('undo').onclick(); }
  else if (mod && (k === 'y' || k === 'Y' || (z && e.shiftKey))) { e.preventDefault(); $('redo').onclick(); }
  else if (mod || e.altKey) return;
  else if (k === 'Delete' || k === 'Backspace') { e.preventDefault(); $('del').onclick(); }
  else if (k === ' ' || e.code === 'Space') { e.preventDefault(); spaceHeld = true; if (!e.repeat) togglePlay(); }
  else if (k === 'ArrowLeft' || k === 'ArrowRight') {
    e.preventDefault(); const n = cur + (k === 'ArrowLeft' ? -1 : 1);
    if (n >= 0 && n < st.nF) { if (play) stopPlay(); cur = n; sel = null; updateCtxMenus(); afterEdit(); }
  } else if (k === 'Escape') { if (mac.on || pick) $('mg-cancel').onclick(); else if (!amenu.hidden || !smenu.hidden || !mmenu.hidden || !pmenu.hidden || !fmenu.hidden || !cmenu.hidden || !$('ymenu').hidden || !$('stmenu').hidden || !$('ctmenu').hidden) { closeMenu(); } else if (play) stopPlay(); else { sel = null; updateCtxMenus(); render(); } }
});
document.addEventListener('keyup', function upCr(e) { if (!host.isConnected) { document.removeEventListener('keyup', upCr); return; } if (e.code === 'Space' && spaceHeld) { spaceHeld = false; e.preventDefault(); } });

/* ===== SITO: salvataggio del diagramma e collegamento al modulo dell esercizio ===== */
// st.auto: frasi automatiche di ogni frame per lo Svolgimento della scheda (non toccano st.desc)
const slim = () => {   // se con le frasi si supera la soglia di 45000 caratteri, si salva senza frasi (il diagramma resta riapribile)
  const R = (k, v) => typeof v === 'number' ? Math.round(v * 1000) / 1000 : v;
  const auto = Array.from({ length: st.nF }, (_, f) => { try { return describeFrame(f); } catch (e) { return ''; } });
  const j = JSON.stringify({ st: Object.assign({}, st, { auto }), full, nid, courtT, rot }, R);
  return j.length > 45000 ? JSON.stringify({ st, full, nid, courtT, rot, noAuto: 1 }, R) : j;
};
let loadedFull = false;
if (OPTS.load) {   // riapre un diagramma salvato (anche quelli fatti con le versioni precedenti)
  try {
    const L = typeof OPTS.load === 'string' ? JSON.parse(OPTS.load) : OPTS.load;
    if (!L.st || !Array.isArray(L.st.els) || !Array.isArray(L.st.arrows) || !(L.st.nF >= 1)) throw new Error('forma');
    const nF = L.st.nF;
    L.st.els.forEach(el => { while (el.p.length < nF) el.p.push(Object.assign({}, el.p[el.p.length - 1], { o: false })); el.p.length = nF; });
    if (!Array.isArray(L.st.desc)) L.st.desc = [];
    while (L.st.desc.length < nF) L.st.desc.push(''); L.st.desc.length = nF;
    delete L.st.auto;   // le frasi automatiche si ricalcolano a ogni salvataggio
    st = L.st; nid = L.nid || (Math.max(0, ...st.els.map(e => e.id), ...st.arrows.map(a => a.id)) + 1);
    st.arrows.slice().forEach(a => {   // vecchi arresti (freccia con i piedi in fondo) -> movimento senza palla + simbolo di arresto
      if (!isMark(a) || a.a != null || Math.hypot(a.x2 - a.x, a.y2 - a.y) < 0.3) return;
      const k = a.k; a.k = 'cut';
      const mk = { id: nid++, f: a.f, k, x: a.x2, y: a.y2, x2: a.x2, y2: a.y2, m: 0 }; placeEnd(mk, a); st.arrows.push(mk);
    });
    st.arrows.forEach(a => { if (a.k === 'turnf' || a.k === 'turnb') a.k = 'turn'; });   // giro frontale/dorsale della versione precedente
    if (typeof L.courtT === 'string') courtT = L.courtT;
    if (L.rot >= 0 && L.rot < 4) rot = L.rot;
    cur = 0; loadedFull = !!L.full;
  } catch (err) { say('Non riesco a riaprire il diagramma salvato: si parte da uno nuovo.'); }
}
if (OPTS.embed) {   // dentro il modulo: immagini (una per frame) oppure GIF animata
  const TO = OPTS.to || 'all\u2019esercizio';
  $('vid').style.display = 'none';
  $('mk').textContent = 'Aggiungi immagini ' + TO; $('mk').title = 'Aggiunge ' + TO + ' un\u2019immagine per ogni frame';
  $('mk').onclick = () => {
    if (busy()) return; if (play) stopPlay();
    const room = OPTS.room ? OPTS.room() : MAXF;
    if (st.nF > room) { say('C\u2019\u00e8 posto per altre ' + room + ' immagini, ma il diagramma ha ' + st.nF + ' frame: elimina qualche frame o rimuovi delle immagini gi\u00e0 caricate.'); return; }
    const keep = cur, imgs = [], band = descBand(); sel = null;
    for (let f = 0; f < st.nF; f++) { cur = f; render(false); const url = framePng(band); imgs.push({ mime: 'image/png', data: url.split(',')[1], src: url }); }
    cur = keep; render();
    let json = slim(); if (json.length > 45000) json = null;
    OPTS.add(imgs, json);
    if (!host.isConnected) phCleanup();
  };
  $('gif').textContent = 'Aggiungi GIF ' + TO; $('gif').title = 'Crea la GIF animata e la aggiunge ' + TO + ': nell\u2019archivio l\u2019anteprima \u00e8 il primo frame';
  $('gif').onclick = () => {
    const room = OPTS.room ? OPTS.room() : MAXF;
    if (room < 1) { say('Non c\u2019\u00e8 posto per l\u2019immagine di anteprima: rimuovi un\u2019immagine gi\u00e0 caricata.'); return; }
    askExport('gif'); if (exKind === 'gif' && !$('expanel').hidden) $('ex_title').textContent = 'Aggiungi GIF:';
  };
  $('ex_go').onclick = async () => {
    const opt = { animArrows: $('ex_arr').checked, showDesc: $('ex_desc').checked }; $('expanel').hidden = true;
    if (exKind !== 'gif') { doVid(opt); return; }
    if (busy()) return;
    const r = await makeGif(opt); if (!r || !host.isConnected) return;
    const keep = cur; cur = 0; sel = null; render(false); const url0 = cv.toDataURL('image/png'); cur = keep; render();
    let json = slim(); if (json.length > 45000) json = null;
    OPTS.addGif({ mime: 'image/gif', data: toB64(r.bytes), src: URL.createObjectURL(new Blob([r.bytes], { type: 'image/gif' })) }, { mime: 'image/png', data: url0.split(',')[1], src: url0 }, json);
    if (!host.isConnected) phCleanup();
  };
  say(OPTS.load ? 'Diagramma riaperto: modificalo e poi aggiungi di nuovo immagini o GIF: sostituiscono quelle precedenti del diagramma.' : 'Aggiungi immagini (una per frame) oppure una GIF animata: nell\u2019archivio l\u2019anteprima sar\u00e0 il primo frame.');
}
setFull(loadedFull); buildTl(); updPlay(); showTut(); render(); updDesc();



  }
  return { mount };
})();
