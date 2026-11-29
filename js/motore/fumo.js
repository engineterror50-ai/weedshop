/* ---------------- Il fumo: ogni gesto di chi fuma, da quando si siede a quando è cotto ---------------- */
// Chi compra le cime se le lavora al tavolo: apre la bustina, macina col grinder, prepara cartina e filtro,
// carica, rolla, lecca, chiude, accende. Poi fuma a tiri: porta la canna alla bocca, la brace si accende,
// trattiene, butta fuori (dalla bocca, dal naso, ad anelli), picchietta la cenere, la canna si accorcia,
// finisce e si spegne nel posacenere. Il bong si carica, si accende la ciotola, l'acqua gorgoglia, la camera
// si riempie di fumo, si tira e a volte si tossisce. Il vapo è il pallone del vaporizzatore da tavolo,
// che si sgonfia a ogni tiro. Chi è fatto ride, si guarda le mani, viaggia, fissa le lampade, ha fame,
// a volte va in para, e alla fine sprofonda nel divanetto.
// Stato in c.smk = { ph, t, len (quanto resta della canna), cen (cenere), hold, es (espira), et (tipo),
//   pal (pallone), tap, az (cosa fa chi è fatto), azT, n (tiri di questa canna o carica) }.

const FASI_CANNA = [
  ['apre', 0.7],
  ['grinda', 2.4],
  ['cartina', 0.9],
  ['carica', 1.4],
  ['rolla', 1.8],
  ['lecca', 0.8],
  ['chiude', 0.7],
  ['accende', 1.5]
];
const FASI_BONG = [
  ['apre', 0.6],
  ['grinda', 1.8],
  ['carica', 1.3]
];
const prossimaFase = (L, ph) => {
  const i = L.findIndex(x => x[0] === ph);
  return i >= 0 && i + 1 < L.length ? L[i + 1] : null;
};
// le boccate di fumo: un filo che esce piano dalla bocca, non uno sbuffo tutto insieme
function esala(c, S, k) {
  const f = c.face || 1,
    mx = c.x + f * 5,
    my = c.y - 21 + (c.smk && c.smk.affonda ? 1 : 0);
  S.es -= 0;
  const tipo = S.et;
  if (tipo === 'naso') {
    for (const d of [0, 1])
      parts.push({ x: mx - f * (1 + d), y: my - 1, vx: f * rnd(1, 3), vy: rnd(1, 3), ay: -9, t: 1.8, max: 1.8, k: 'filo' });
  } else if (tipo === 'anelli') {
    if (Math.random() < 0.35) parts.push({ x: mx + f, y: my, vx: f * rnd(4, 6), vy: rnd(-3, -1), t: 2.6, max: 2.6, k: 'anello' });
  } else if (k === 'vapo') {
    for (let i = 0; i < 3; i++)
      parts.push({ x: mx + f * rnd(0, 2), y: my + rnd(-1, 1), vx: f * rnd(5, 10), vy: rnd(-4, 0), t: 1.3, max: 1.3, k: 'vapore' });
  } else {
    const n = k === 'bong' ? 3 : 1;
    for (let i = 0; i < n; i++)
      parts.push({
        x: mx + f * rnd(0, 1),
        y: my + rnd(-1, 0),
        vx: f * rnd(4, k === 'bong' ? 11 : 7),
        vy: rnd(-5, -1),
        t: k === 'bong' ? 3.2 : 2.6,
        max: k === 'bong' ? 3.2 : 2.6,
        k: k === 'bong' ? 'nube' : 'filo'
      });
  }
}
// trattiene il fumo, poi lo butta fuori piano; la tosse
function respira(c, S, k, dt) {
  const f = c.face || 1;
  if (S.hold > 0) {
    S.hold -= dt;
    if (S.hold <= 0) {
      S.es = S.et === 'anelli' ? 1.6 : k === 'bong' ? 1.4 : 1;
      if (S.tosseDopo) {
        S.tosseDopo = 0;
        c.tosse = 1.4;
        S.es = 0.4;
      }
    }
  }
  if (S.es > 0) {
    S.es -= dt;
    if (Math.random() < dt * (S.et === 'anelli' ? 3 : 18)) esala(c, S, k);
  }
  if (c.tosse > 0) {
    c.tosse -= dt;
    if (Math.random() < dt * 10)
      parts.push({ x: c.x + f * 5, y: c.y - 21, vx: f * rnd(3, 9), vy: rnd(-6, 2), t: 1.4, max: 1.4, k: k === 'bong' ? 'nube' : 'filo' });
  }
}
function fumoTick(c, dt, tbl) {
  const k = fumoKind(c);
  if (!k) return false;
  const f = c.face || 1;
  if (!c.smk) {
    // chi ha chiesto la canna già girata (o il vapo) parte da lì; gli altri si rollano tutto
    const pronta = c.req && c.req.mg === 'latte';
    c.smk =
      k === 'canna'
        ? pronta
          ? { ph: 'accende', t: 1.5, len: 1, cen: 0, n: 0 }
          : { ph: 'apre', t: 0.7, len: 1, cen: 0, n: 0 }
        : k === 'bong'
          ? { ph: 'apre', t: 0.6, n: 0 }
          : { ph: 'scalda', t: 1.6, pal: 0, n: 0 };
  }
  const S = c.smk;
  // chi sta fumando fa solo quello: telefono, libro e computer aspettano
  if (c.act && c.act !== 'sip' && S.ph !== 'finito') c.act = '';
  // le fasi della preparazione
  if (S.ph !== 'fuma' && S.ph !== 'finito') {
    S.t -= dt;
    c.sip = 0;
    const hx = c.x + f * 6;
    if (S.ph === 'grinda' && Math.random() < dt * 5)
      parts.push({ x: hx + rnd(-1, 1), y: c.y - 10, vx: rnd(-2, 2), vy: 6, t: 0.5, max: 0.5, k: 'erba' });
    if (S.ph === 'carica' && Math.random() < dt * 7)
      parts.push({ x: hx + rnd(0, 2), y: c.y - 12, vx: rnd(-1, 1), vy: 9, t: 0.35, max: 0.35, k: 'erba' });
    if (S.ph === 'accende' && S.t < 0.8 && Math.random() < dt * 6)
      parts.push({ x: c.x + f * 8, y: c.y - 21, vx: f * rnd(1, 3), vy: -5, t: 1.2, max: 1.2, k: 'filo' });
    if (S.ph === 'scalda') S.pal = Math.min(1, S.pal + dt / 1.6);
    if (S.t <= 0) {
      const L = k === 'canna' ? FASI_CANNA : FASI_BONG,
        nx = k === 'vapo' ? null : prossimaFase(L, S.ph);
      if (nx) Object.assign(S, { ph: nx[0], t: nx[1] });
      else {
        S.ph = 'fuma';
        S.n = 0;
        if (k === 'vapo') S.pal = 1;
        c.sipT = rnd(0.4, 1.2);
        if (k === 'canna') {
          S.len = 1;
          S.cen = 0;
          // la prima boccata, appena accesa
          S.es = 0.7;
          S.et = 'bocca';
        }
      }
    }
    return true;
  }
  if (S.ph === 'finito') {
    // ha finito: si gode l'effetto, ogni tanto ne rolla un'altra se resta a lungo
    S.t -= dt;
    if (S.t <= 0 && c.sitT > 25 && Math.random() < 0.5)
      Object.assign(S, { ph: k === 'canna' ? 'grinda' : 'carica', t: 2, len: 1, cen: 0, n: 0 });
    c.sip = 0;
    respira(c, S, k, dt); // l'ultima boccata finisce di uscire
    fattoTick(c, S, dt);
    return true;
  }
  // dopo il tiro (c.sip è finito): trattiene il fumo, poi lo butta fuori piano
  if (c.puffNow && !c.sleep) {
    c.puffNow = 0;
    S.n++;
    S.hold = k === 'bong' ? rnd(0.9, 1.5) : rnd(0.5, 1.1);
    const fatto = (c.tiri || 0) >= 3,
      iro = c.reg ? pers(c.reg).iro : 0.4;
    S.et = k === 'vapo' ? 'vapo' : Math.random() < (fatto ? 0.25 + iro * 0.3 : 0.08) ? 'anelli' : Math.random() < 0.22 ? 'naso' : 'bocca';
    if (k === 'canna') {
      S.len = Math.max(0, S.len - rnd(0.13, 0.19));
      S.cen = Math.min(3, (S.cen || 0) + 1);
    }
    if (k === 'vapo') S.pal = Math.max(0, S.pal - 0.26);
    // il bong a volte fa tossire (di più se è il primo)
    if (k === 'bong' && Math.random() < (S.n === 1 ? 0.5 : 0.3)) S.tosseDopo = 1;
  }
  respira(c, S, k, dt);
  // la canna: la cenere si picchietta nel posacenere, e quando è finita si spegne
  if (k === 'canna') {
    if (S.tap > 0) S.tap -= dt;
    else if (S.cen >= 2 && c.sip <= 0 && !(S.hold > 0) && Math.random() < dt * 0.6) {
      S.tap = 0.6;
      S.cen = 0;
      for (let i = 0; i < 3; i++)
        parts.push({ x: c.x + f * 7 + rnd(-1, 1), y: c.y - 11, vx: rnd(-1, 1), vy: rnd(4, 8), t: 0.5, max: 0.5, k: 'cenere' });
    }
    if (S.len <= 0.08 && c.sip <= 0 && !(S.hold > 0)) {
      S.ph = 'finito';
      S.spegni = 0.9;
      S.t = rnd(8, 16);
      tbl.cicche = Math.min(4, (tbl.cicche || 0) + 1);
    }
  }
  if (k === 'bong' && S.n >= 3 && c.sip <= 0 && !(S.hold > 0)) Object.assign(S, { ph: 'carica', t: 1.3, n: 0 });
  if (k === 'vapo' && S.pal <= 0 && c.sip <= 0 && !(S.hold > 0)) Object.assign(S, { ph: 'scalda', t: 2, pal: 0 });
  if (S.spegni > 0) S.spegni -= dt;
  // tra amici allo stesso tavolo la canna gira: la passi, l'altro fa il tiro
  if (c.senzaT > 0) c.senzaT -= dt;
  else if (k === 'canna' && c.sip <= 0 && !(S.hold > 0) && Math.random() < dt * 0.05) {
    const o = tbl.seats
      .map(q => q.occ)
      .find(o => o && o !== c && o.state === 'sit' && fumoKind(o) === 'canna' && o.smk && o.smk.ph === 'fuma' && !(o.senzaT > 0));
    if (o) {
      const ax = c.x + f * 4,
        bx = o.x + o.face * 4;
      parts.push({ x: ax, y: c.y - 11, vx: (bx - ax) / 0.9, vy: -10, ay: 22, t: 0.9, max: 0.9, k: 'canna' });
      c.senzaT = 6;
      c.sipT = Math.max(c.sipT, 6);
      o.sipT = 1;
      if (Math.random() < 0.3 && bubCount() < 4)
        say(c, pick(['Tieni, passa.', 'Gira, gira.', 'Vai tu, fra’.', '*gliela passa*']), 2, c.reg ? c.name : '');
    }
  }
  // la brace che fuma da sola tra un tiro e l'altro
  if (k === 'canna' && c.sip <= 0 && !(c.senzaT > 0) && Math.random() < dt * 1.2)
    parts.push({ x: c.x + f * (7 + Math.round(S.len * 3)), y: c.y - 11, vx: rnd(-1, 1), vy: -5, ay: 0, t: 2.2, max: 2.2, k: 'filo' });
  fattoTick(c, S, dt);
  return true;
}
// chi è fatto: ridarella, mani, viaggio, lampade, fame chimica, para, e alla fine sprofonda
function fattoTick(c, S, dt) {
  if ((c.tiri || 0) < 3 || c.sleep) return;
  if (!c.fatto) c.sitT += rnd(6, 12); // sprofondato nel divanetto: resta un po' di più
  c.fatto = 1;
  S.affonda = (c.tiri || 0) >= 6 ? 1 : 0;
  if (c.ride > 0) c.ride -= dt;
  if (S.azT > 0) {
    S.azT -= dt;
    if (S.az === 'trip' && Math.random() < dt * 6)
      parts.push({ x: c.x + rnd(-6, 6), y: c.y - 30 + rnd(-3, 3), vx: rnd(-3, 3), vy: rnd(-4, -1), t: 1.1, max: 1.1, k: 'trip' });
    if (S.az === 'para' && Math.random() < dt * 1.5)
      parts.push({ x: c.x - (c.face || 1) * 4, y: c.y - 24, vx: 0, vy: 6, t: 0.6, max: 0.6, k: 'sudore' });
    if (S.azT <= 0) S.az = '';
    return;
  }
  if (c.emo || c.scene || c.story || c.tut || Math.random() > dt * 0.12) return;
  const r = Math.random(),
    cotto = (c.tiri || 0) >= 6;
  if (r < 0.26) {
    c.ride = 2;
    emo(c, 'ride', 2);
    if (Math.random() < 0.3 && bubCount() < 4)
      say(
        c,
        pick([
          'Ahahah... no, niente.',
          'Perché sto ridendo? AHAH',
          '*ride da solo guardando il posacenere*',
          'Il gatto... il gatto mi ha guardato. AHAH'
        ]),
        2.2,
        c.reg ? c.name : ''
      );
  } else if (r < 0.44) {
    S.az = 'mani';
    S.azT = 3.2;
    if (Math.random() < 0.35 && bubCount() < 4)
      say(
        c,
        pick(['Ma le mani... le hai mai guardate davvero?', 'Cinque dita. Pazzesco.', '*si guarda le mani come se fossero nuove*']),
        2.6,
        c.reg ? c.name : ''
      );
  } else if (r < 0.62) {
    S.az = 'trip';
    S.azT = 4;
    if (Math.random() < 0.35 && bubCount() < 4)
      say(
        c,
        pick([
          'E se la pioggia fosse il cielo che ci saluta?',
          'Sto viaggiando, fra’. Tipo nello spazio.',
          'Siamo tutti... polvere di stelle. Con le patatine.',
          '*sorride al soffitto*'
        ]),
        2.8,
        c.reg ? c.name : ''
      );
  } else if (r < 0.74) {
    S.az = 'lampada';
    S.azT = 3;
  } else if (r < 0.9) {
    // la fame chimica: alza la mano e si compra qualcosa dalla vetrina
    emo(c, 'fame', 2.4);
    const dolci = availMenu().filter(m => m.s === 'v');
    if (dolci.length && !c.tut && !c.story) {
      const d = pick(dolci),
        p = Math.round(priceOf(d) * 0.8);
      addCoins(p, c.x, c.y - 26);
      logSale(p);
      if (Math.random() < 0.4 && bubCount() < 4)
        say(
          c,
          conItem(
            pick([
              'Mi porti un {item}? Ho una fame...',
              'Fame chimica. Emergenza. Un {item}, grazie.',
              '*fissa la vetrina degli edibili con gli occhi a cuore*'
            ]),
            d
          ),
          2.4,
          c.reg ? c.name : ''
        );
    }
  } else if (cotto) {
    S.az = 'para';
    S.azT = 2.6;
    if (Math.random() < 0.5 && bubCount() < 4)
      say(
        c,
        pick(['Ma mi stanno guardando tutti?', 'Ok. Respira. È tutto a posto.', 'Sono in para, fra’. Due minuti e passa.']),
        2.4,
        c.reg ? c.name : ''
      );
  }
  if (hour() >= 24 && c.tiri >= 6 && Math.random() < 0.08) c.sleep = 1;
}
// sguardo di chi è fatto (lo usa drawPerson): 'su' alle lampade, 'lato' in para, 'mani' alle mani
const sguardoFumo = c => {
  const S = c.smk;
  if (!S || !(S.azT > 0)) return '';
  return S.az === 'lampada' ? 'su' : S.az === 'para' ? 'lato' : S.az === 'mani' ? 'mani' : '';
};

/* ---------------- Disegno ---------------- */
// P(dx, dy, w, h): coordinate pensate per chi guarda a destra; per chi guarda a sinistra si specchiano
function drawFumo(c, L, x, f, ty, ey, ax) {
  const k = fumoKind(c),
    S = c.smk || { ph: 'fuma' },
    br = shade(L.c1, 0.75),
    pelle = L.s,
    P = (dx, dy, w, h, col) => {
      g.fillStyle = col;
      g.fillRect(f > 0 ? x + dx : x - dx - w + 1, dy, w, h);
    },
    tick = n => Math.floor(T * n),
    my = ey + 5, // la bocca
    tavolo = ty + 4; // il piano del tavolino
  // il braccio alla bocca: spalla, avambraccio, mano vicino alle labbra
  const allaBocca = () => {
      P(0, ty + 1, 2, 2, br);
      P(2, ey + 7, 2, 2, br);
      P(3, my, 2, 2, pelle);
    },
    // le mani sul tavolino davanti a sé
    mani = (a, b) => {
      P(1, ty + 1, 2, 3, br);
      P(a, tavolo - 1, 1, 1, pelle);
      if (b != null) P(b, tavolo - 1, 1, 1, pelle);
    },
    brace = (dx, dy, forte) => {
      P(dx, dy, 1, 1, forte ? '#ffe066' : tick(3) % 2 ? '#ffb040' : '#ff7a30');
      if (forte) {
        g.fillStyle = 'rgba(255,140,50,.35)';
        g.fillRect((f > 0 ? x + dx : x - dx) - 1, dy - 1, 3, 3);
      }
    },
    accendino = (dx, dy) => {
      P(dx, dy + 1, 1, 2, '#e63946');
      P(dx, dy - (tick(14) % 2), 1, 1, tick(17) % 3 ? '#ffd166' : '#ff9f43');
      if (tick(9) % 2) P(dx, dy - 1, 1, 1, 'rgba(255,240,180,.8)');
    };
  // chi è fatto e si guarda le mani: la mano davanti agli occhi, le dita che si muovono
  if (S.az === 'mani' && S.azT > 0 && !(c.sip > 0)) {
    P(0, ty + 1, 2, 2, br);
    P(2, ey + 7, 2, 2, br);
    P(4, ey + 3, 2, 3, pelle);
    P(4 + (tick(4) % 2), ey + 2, 1, 1, pelle);
    P(6, ey + 4 - (tick(3) % 2), 1, 1, pelle);
    disegnaTavolo();
    return;
  }
  if (S.az === 'trip' && S.azT > 0) viaggio(x, ey - 7);
  function disegnaTavolo() {
    // cosa resta sul tavolino davanti a chi fuma
    if (k === 'bong' && !(c.sip > 0) && S.ph !== 'grinda') bongSulTavolo(8);
    if (k === 'vapo' && !(c.sip > 0)) pallone(7, tavolo, S.pal == null ? 1 : S.pal);
  }
  function bongSulTavolo(dx) {
    // il bong in piedi sul tavolino: tubo, base con l'acqua, ciotola di lato
    P(dx, tavolo - 11, 3, 8, 'rgba(170,235,200,.78)');
    P(dx, tavolo - 11, 1, 3, 'rgba(255,255,255,.65)');
    P(dx, tavolo - 12, 3, 1, 'rgba(120,200,160,.9)');
    P(dx - 1, tavolo - 4, 5, 4, 'rgba(170,235,200,.85)');
    P(dx - 1, tavolo - 2, 5, 2, 'rgba(60,170,110,.85)');
    P(dx - 3, tavolo - 5, 2, 1, '#9a9aaa');
    P(dx - 4, tavolo - 6, 2, 1, S.ph === 'carica' ? '#3a3a3a' : S.ph === 'fuma' && S.n ? '#6a6a6a' : '#5cc07a');
  }
  function pallone(dx, base, q) {
    // il pallone del vaporizzatore: si gonfia quando si scalda, si sgonfia a ogni tiro
    const h = Math.max(2, Math.round(2 + q * 7)),
      w = Math.max(3, Math.round(3 + q * 3));
    P(dx, base - h - 1, w, h, 'rgba(235,240,250,.6)');
    P(dx + 1, base - h, 1, Math.max(1, h - 2), 'rgba(255,255,255,.8)');
    P(dx, base - 1, w, 1, 'rgba(200,210,230,.7)');
    P(dx + Math.floor(w / 2), base - h - 3, 1, 2, '#e63946');
  }
  switch (S.ph) {
    case 'apre': {
      // la bustina di plastica con le cime: la tira su, la apre, la annusa
      const su = tick(2) % 2;
      P(1, ty + 1, 2, 2, br);
      P(3, ty + 1 - su, 2, 2, pelle);
      P(4, ty - 3 - su, 4, 5, 'rgba(225,238,250,.75)');
      P(4, ty - 3 - su, 4, 1, '#ffffff');
      P(5, ty - su, 2, 2, '#5cc07a');
      P(6, ty - 1 - su, 1, 1, '#ff9f43');
      return;
    }
    case 'grinda': {
      // il grinder tra le due mani, davanti al petto: il coperchio gira avanti e indietro
      const gx = 4,
        gy = ty,
        rot = tick(10) % 4;
      P(1, ty + 1, 2, 2, br);
      P(gx - 1, gy + 2, 1, 2, pelle);
      P(gx + 4, gy - (rot % 2), 1, 2, pelle);
      P(gx, gy + 2, 4, 2, '#8a8fa8');
      P(gx, gy + 2, 4, 1, '#6a6f88');
      P(gx, gy, 4, 2, '#dfe3f0');
      P(gx + rot, gy, 1, 1, '#4a4f68');
      P(gx + ((rot + 2) % 4), gy + 1, 1, 1, '#4a4f68');
      return;
    }
    case 'cartina':
      // tira fuori la cartina lunga e arrotola il filtro di cartoncino
      P(1, ty + 1, 2, 2, br);
      P(3, ty + 1, 2, 2, pelle);
      P(4, ty - 1, 6, 2, '#f4f1de');
      P(4, ty, 6, 1, '#e0d8c4');
      P(9, ty + 1 - (tick(6) % 2), 2, 2, '#c9a27a');
      return;
    case 'carica':
      if (k === 'bong') {
        // pressa le cime nella ciotola del bong col pollice
        bongSulTavolo(8);
        P(1, ty + 1, 2, 3, br);
        P(5, tavolo - 7 + (tick(6) % 2), 2, 2, pelle);
        return;
      }
      // la cartina aperta tra le dita, ci sbriciola sopra le cime macinate
      P(1, ty + 1, 2, 2, br);
      P(3, ty + 2, 2, 2, pelle);
      P(4, ty + 1, 6, 2, '#f4f1de');
      P(4, ty + 1, clamp(1 + Math.round((1 - S.t / 1.4) * 6), 1, 6), 1, '#5cc07a');
      P(6 + (tick(4) % 3), ty - 2, 2, 2, pelle);
      if (tick(8) % 2) P(7 + (tick(4) % 3), ty, 1, 1, '#7bd389');
      return;
    case 'rolla': {
      // le due mani rollano: la cartina si chiude su sé stessa, avanti e indietro coi pollici
      const r = Math.round(Math.sin(T * 10));
      P(1, ty + 1, 2, 2, br);
      P(4, ty + 1, 6, 2, '#f4f1de');
      P(4, ty + 1 + (r > 0 ? 0 : 1), 6, 1, '#e0d8c4');
      P(5, ty + 1, 4, 1, r > 0 ? '#7bd389' : '#f4f1de');
      P(3 + (r > 0 ? 1 : 0), ty, 2, 3, pelle);
      P(9 - (r > 0 ? 1 : 0), ty, 2, 3, pelle);
      return;
    }
    case 'lecca':
      // la canna orizzontale davanti alla bocca: la lingua passa sul bordo della cartina
      allaBocca();
      P(4, my + 1, 5, 1, '#f4f1de');
      P(4 + (tick(5) % 4), my + 1, 1, 1, '#ff8fab');
      return;
    case 'chiude':
      // attorciglia la punta e la picchietta sul tavolino per assestare
      P(1, ty + 1, 2, 3, br);
      P(5, tavolo - 5 + (tick(7) % 2), 1, 4, '#f4f1de');
      P(5, tavolo - 6 + (tick(7) % 2), 1, 1, '#e8dcc0');
      P(4, tavolo - 3, 1, 1, pelle);
      return;
    case 'accende':
      // in bocca, l'altra mano a coppa con l'accendino sotto la punta
      allaBocca();
      P(4, my, 4, 1, '#f4f1de');
      brace(8, my, S.t < 0.9);
      P(7, my + 2, 2, 2, pelle);
      if (S.t > 0.4) accendino(8, my + 1);
      return;
    case 'scalda':
      // il vaporizzatore da tavolo riempie il pallone
      P(1, ty + 1, 2, 3, br);
      P(5, tavolo - 1, 1, 1, pelle);
      pallone(6, tavolo, S.pal || 0);
      P(5, tavolo - 1, 1, 1, tick(4) % 2 ? '#c77dff' : '#ff9f43');
      return;
    case 'finito':
      if (S.spegni > 0) {
        // schiaccia il mozzicone nel posacenere
        mani(6);
        P(6, tavolo - 2 + (tick(10) % 2), 2, 1, '#e8dcc0');
        if (tick(6) % 2) P(7, tavolo - 3, 1, 1, '#9a9aaa');
        return;
      }
      // a mani vuote, rilassato
      P(1, ty + 1, 2, 3, br);
      P(2, ty + 4, 1, 1, pelle);
      disegnaTavolo();
      return;
  }
  // fuma
  const durante = c.sip > 0,
    trattiene = S.hold > 0;
  if (k === 'canna') {
    const lung = Math.max(1, Math.round((S.len == null ? 1 : S.len) * 4));
    if (durante && !(c.senzaT > 0)) {
      // il tiro: la canna alla bocca, la brace che si accende forte
      allaBocca();
      P(4, my, lung, 1, '#f4f1de');
      P(4, my, 1, 1, '#e8dcc0');
      if (S.cen) P(4 + lung, my, 1, 1, '#9a9aaa');
      brace(4 + lung + (S.cen ? 1 : 0), my, c.sip < 0.75);
      if (c.sip < 0.5 && Math.random() < 0.1)
        parts.push({ x: f > 0 ? x + 6 + lung : x - 6 - lung, y: my, vx: rnd(-2, 2), vy: -6, t: 0.4, max: 0.4, k: 'spark' });
      return;
    }
    if (c.senzaT > 0) {
      P(1, ty + 1, 2, 3, br);
      P(2, ty + 4, 1, 1, pelle);
      return;
    }
    // tra un tiro e l'altro: la mano sul ginocchio, la canna tra le dita (picchietta la cenere)
    const tap = S.tap > 0 ? tick(12) % 2 : 0;
    P(1, ty + 1, 2, 3, br);
    P(3, ty + 3 + tap, 1, 1, pelle);
    P(4, ty + 3 + tap, lung, 1, '#f4f1de');
    if (S.cen) P(4 + lung, ty + 3 + tap, S.cen > 1 ? 2 : 1, 1, '#9a9aaa');
    brace(4 + lung + (S.cen ? Math.min(2, S.cen) : 0), ty + 3 + tap);
    if (trattiene) P(4, my, 1, 1, shade(pelle, 1.05)); // le guance gonfie
    return;
  }
  if (k === 'bong') {
    if (durante) {
      // il bong davanti alla faccia: prima l'accendino sulla ciotola, l'acqua che gorgoglia e la camera che si
      // riempie di fumo bianco; poi si sfila lo scivolo e si tira tutto
      const fase = c.sip > 0.45 ? 0 : 1,
        bx = 4,
        top = my,
        base = tavolo - 1,
        h = base - top;
      P(0, ty + 1, 2, 2, br);
      P(2, ty + 2, 2, 2, pelle);
      P(bx, top, 2, h - 3, 'rgba(170,235,200,.8)');
      P(bx - 1, base - 3, 4, 4, 'rgba(170,235,200,.85)');
      P(bx - 1, base - 2, 4, 3, 'rgba(70,180,120,.8)');
      // le bolle
      if (fase === 0) for (let i = 0; i < 2; i++) if (Math.random() < 0.8) P(bx - 1 + ri(0, 3), base - 2 + ri(0, 2), 1, 1, '#ffffff');
      // la camera si riempie (o si svuota quando tira)
      const lv = fase === 0 ? Math.round((1 - (c.sip - 0.45) / 0.45) * (h - 4)) : Math.round(((c.sip / 0.45) * (h - 4)) / 2);
      if (lv > 0) P(bx, base - 3 - lv, 2, lv, 'rgba(235,240,235,.85)');
      // la ciotola e l'accendino
      P(bx + 2, base - 4, 2, 1, '#9a9aaa');
      P(bx + 4, base - 5, 1, 1, fase === 0 ? '#ff9f43' : '#6a6a6a');
      if (fase === 0) {
        P(bx + 5, base - 3, 2, 2, pelle);
        accendino(bx + 5, base - 6);
      }
      return;
    }
    // a riposo: il bong sul tavolino, la mano libera
    P(1, ty + 1, 2, 3, br);
    P(2, ty + 4, 1, 1, pelle);
    bongSulTavolo(8);
    if (trattiene) P(4, my, 1, 1, shade(pelle, 1.05));
    return;
  }
  // vapo: il pallone del vaporizzatore
  if (durante) {
    P(0, ty + 1, 2, 2, br);
    P(2, ey + 7, 2, 2, br);
    P(3, my + 1, 1, 1, '#e63946');
    pallone(4, my + 3 + Math.round((1 - (S.pal || 0)) * 2), Math.max(0, (S.pal || 0) - (0.9 - c.sip) * 0.3));
    return;
  }
  P(1, ty + 1, 2, 3, br);
  P(2, ty + 4, 1, 1, pelle);
  pallone(6, tavolo, S.pal == null ? 1 : S.pal);
  if (trattiene) P(4, my, 1, 1, shade(pelle, 1.05));
}
// il viaggio: una spirale di colori sopra la testa, con un pianetino che gira
function viaggio(cx, cy) {
  const n = 8;
  for (let i = 0; i < n; i++) {
    const a = T * 2.4 + (i / n) * Math.PI * 2,
      r = 4 + Math.sin(T * 3 + i) * 1.2;
    g.fillStyle = `hsl(${Math.round((T * 120 + i * 45) % 360)},85%,65%)`;
    g.fillRect(Math.round(cx + Math.cos(a) * r), Math.round(cy + Math.sin(a) * r * 0.6), 1, 1);
  }
  const pa = -T * 1.3;
  g.fillStyle = '#ffd166';
  g.fillRect(Math.round(cx + Math.cos(pa) * 7), Math.round(cy - 2 + Math.sin(pa) * 3), 2, 2);
  g.fillStyle = '#c77dff';
  g.fillRect(Math.round(cx + Math.cos(pa) * 7) - 1, Math.round(cy - 1 + Math.sin(pa) * 3), 4, 1);
}
// le particelle del fumo (le disegna drawParts)
function drawPartFumo(p, x, y, a) {
  if (p.k === 'filo') {
    // un filo di fumo che si allarga e ondeggia salendo
    const r = Math.round(1 + (1 - a) * 3),
      w = Math.round(Math.sin(T * 3 + p.max * 9 + y * 0.3) * (1 - a) * 2);
    g.fillStyle = `rgba(222,230,222,${Math.min(1, a * 1.5) * 0.38})`;
    g.fillRect(x - (r >> 1) + w, y - (r >> 1), r, r);
    return true;
  }
  if (p.k === 'nube') {
    // la nuvola densa del bong
    const r = Math.round(2 + (1 - a) * 5);
    g.fillStyle = `rgba(232,238,232,${Math.min(1, a * 1.3) * 0.42})`;
    g.fillRect(x - (r >> 1), y - (r >> 1), r, r);
    g.fillRect(x - (r >> 1) - 1, y, r + 2, Math.max(1, r - 2));
    return true;
  }
  if (p.k === 'vapore') {
    // il vapore: bianco, spesso, sparisce in fretta
    const r = Math.round(2 + (1 - a) * 4);
    g.fillStyle = `rgba(250,250,255,${a * 0.55})`;
    g.fillRect(x - (r >> 1), y - (r >> 1), r, r);
    return true;
  }
  if (p.k === 'trip') {
    g.fillStyle = `hsla(${Math.round((T * 200 + x * 13) % 360)},90%,70%,${a})`;
    g.fillRect(x, y, 1, 1);
    if (a > 0.6) {
      g.fillRect(x - 1, y, 1, 1);
      g.fillRect(x + 1, y, 1, 1);
    }
    return true;
  }
  if (p.k === 'sudore') {
    g.fillStyle = `rgba(140,210,255,${a})`;
    g.fillRect(x, y, 1, 2);
    return true;
  }
  return false;
}
// le cicche nel posacenere del tavolino
function drawCicche(sl) {
  if (!sl.cicche) return;
  for (let i = 0; i < sl.cicche; i++) {
    g.fillStyle = '#e8dcc0';
    g.fillRect(sl.x - 1 + (i % 3), sl.y - 10, 1, 1);
  }
}

/* ---------------- Il budtender al lavoro ---------------- */
// pesa le cime (pinza dal barattolo, bilancia che fa i numeri, bustina), macina, gira le canne già pronte
function drawLavoroBudtender() {
  const R = (x, y, w, h, c) => {
    g.fillStyle = c;
    g.fillRect(Math.round(x), Math.round(y), w, h);
  };
  for (const b of baristas) {
    if (!b.job || b.moving) continue;
    const hx = Math.round(b.x + b.face * 5),
      y = 96,
      ph = (T * 0.8 + b.id) % 3;
    if (b.job === 'pesa') {
      // la bilancina: piatto, display che sale, la pinza che porta una cima dal barattolo
      R(hx - 3, y, 7, 1, '#3d405b');
      R(hx - 2, y - 1, 5, 1, '#cfd3e6');
      R(hx - 3, y + 1, 4, 1, '#0c1a12');
      R(hx - 3 + (Math.floor(T * 6) % 4), y + 1, 1, 1, '#7bd389');
      if (ph < 1) {
        // la pinza porta la cima
        const px = hx + 4 - Math.round(ph * 5);
        R(px, y - 4, 1, 3, '#9a9aaa');
        R(px - 1, y - 2, 2, 2, '#5cc07a');
      } else if (ph < 2) {
        R(hx - 1, y - 3, 3, 2, '#5cc07a');
        R(hx, y - 3, 1, 1, '#ff9f43');
        R(hx + 3, y - 3, 1, 2, b.look.s);
      } else {
        // la bustina con lo zip
        R(hx - 1, y - 4, 4, 4, 'rgba(230,240,250,.75)');
        R(hx - 1, y - 4, 4, 1, '#c9d3e6');
        R(hx, y - 2, 2, 1, '#5cc07a');
        R(hx + 3, y - 4 + (Math.floor(T * 6) % 2), 1, 2, b.look.s);
      }
    } else if (b.job === 'macina') {
      const rot = Math.floor(T * 8) % 4;
      R(hx - 2, y - 4, 4, 2, '#cfd3e6');
      R(hx - 2, y - 2, 4, 2, '#8a8fa8');
      R(hx - 2 + rot, y - 4, 1, 1, '#5a5f78');
      R(hx - 3, y - 3, 1, 2, b.look.s);
      R(hx + 2, y - 4 + (rot % 2), 1, 2, b.look.s);
      if (Math.random() < 0.06) parts.push({ x: hx, y: y + 1, vx: rnd(-2, 2), vy: 5, t: 0.5, max: 0.5, k: 'erba' });
    } else if (b.job === 'rolla') {
      // la canna già girata: cono di cartina che si riempie, poi si chiude e si picchietta
      const fill = Math.floor(T * 1.5) % 5;
      R(hx - 3, y - 1, 6, 1, '#f4f1de');
      R(hx - 3, y - 2, 1 + fill, 1, '#f4f1de');
      R(hx - 2, y - 2, Math.max(0, fill - 1), 1, '#5cc07a');
      R(hx - 4 + Math.round(Math.sin(T * 8)), y - 2, 1, 1, b.look.s);
      R(hx + 3 - Math.round(Math.sin(T * 8)), y - 2, 1, 1, b.look.s);
    } else if (b.job === 'bong') {
      // prepara il bong: acqua, ciotola, cime
      R(hx - 1, y - 8, 2, 6, 'rgba(170,235,200,.8)');
      R(hx - 2, y - 3, 4, 3, 'rgba(70,180,120,.8)');
      R(hx + 1, y - 4, 2, 1, '#9a9aaa');
      R(hx + 2, y - 5, 1, 1, '#5cc07a');
      R(hx + 3, y - 6 + (Math.floor(T * 6) % 2), 1, 2, b.look.s);
    }
  }
}

/* ---------------- Gli edibili ---------------- */
// chi mangia un brownie o una space cake: qualche morso, poi aspetta… e dopo un po' sale, piano
function edibileTick(c, dt) {
  const it = c.order && itemOf(c.order.id);
  if (!it || it.s !== 'v' || c.tut) return;
  if (c.puffNow) {
    c.puffNow = 0;
    c.morsi = (c.morsi || 0) + 1;
    for (let i = 0; i < 3; i++)
      parts.push({ x: c.x + (c.face || 1) * 5, y: c.y - 19, vx: rnd(-2, 2), vy: rnd(2, 6), t: 0.5, max: 0.5, k: 'food' });
    if (c.morsi === 3) c.saleT = rnd(10, 16);
  }
  if (c.saleT > 0) {
    c.saleT -= dt;
    if (c.saleT <= 0) {
      c.tiri = Math.max(c.tiri || 0, 4);
      if (bubCount() < 4 && Math.random() < 0.6)
        say(
          c,
          pick(['Mmh. Sta salendo...', 'Ok, il brownie ha deciso di farsi sentire.', 'Non sentivo niente. Adesso sento TUTTO.']),
          2.4,
          c.reg ? c.name : ''
        );
    }
  }
  if ((c.tiri || 0) >= 3) fattoTick(c, c.smk || (c.smk = { ph: 'finito', t: 999 }), dt);
}

/* ---------------- Primi piani ---------------- */
// Solo a richiesta: tocchi un cliente seduto che sta facendo un gesto bello (macina, rolla, accende, tira dal bong,
// fa gli anelli, viaggia…) e in un angolo compare il suo primo piano ingrandito, con una didascalia, per qualche secondo.
// Mai da solo. Si spengono in Impostazioni (st.ppOff).
const PP = { c: null, t: 0, cd: 6, txt: '', a: 0, last: 0 };
function ppMomento(c) {
  const S = c.smk;
  if (!S) return c.ride > 0 ? 'ha la ridarella' : '';
  const k = fumoKind(c);
  if (S.az === 'trip' && S.azT > 1) return 'sta viaggiando…';
  if (S.az === 'mani' && S.azT > 1) return 'si guarda le mani. Da dieci minuti.';
  if (S.az === 'para' && S.azT > 1) return 'è un po’ in para';
  if (S.az === 'lampada' && S.azT > 1) return 'fissa la lampada';
  if (c.ride > 0.8) return 'ha la ridarella';
  if (S.ph === 'grinda' && S.t > 1.2) return k === 'bong' ? 'macina per il bong' : 'macina le cime';
  if (S.ph === 'carica' && S.t > 0.8) return k === 'bong' ? 'carica la ciotola' : 'carica la cartina';
  if (S.ph === 'rolla' && S.t > 1) return 'rolla';
  if (S.ph === 'lecca') return 'lecca la cartina';
  if (S.ph === 'accende' && S.t > 0.8) return 'accende';
  if (S.ph === 'scalda' && S.t > 0.8) return 'riempie il pallone del vapo';
  if (k === 'bong' && c.sip > 0.6) return 'tira dal bong';
  if (S.es > 0.8 && S.et === 'anelli') return 'fa gli anelli';
  if (c.tosse > 0.8) return 'tossisce. Il bong non perdona.';
  return '';
}
function ppTick(dt) {
  if (st.ppOff || !started || intro || tut || cine || panel || mini || (typeof regia !== 'undefined' && regia.live)) {
    PP.t = 0;
    PP.c = null;
    return;
  }
  if (PP.c && (PP.c.dead || PP.c.state !== 'sit')) PP.t = Math.min(PP.t, 0.3);
  if (PP.t > 0) {
    PP.t -= dt;
    return;
  }
  PP.c = null; // nessun primo piano automatico: compare solo se tocchi tu un cliente
}
// tocchi un cliente seduto: il primo piano è su di lui (se sta facendo qualcosa)
function ppTocca(c) {
  if (st.ppOff || !c || c.state !== 'sit') return;
  const t = ppMomento(c);
  if (!t) return;
  PP.c = c;
  PP.last = c.id;
  PP.txt = c.name + ' ' + t;
  PP.t = 5;
  PP.cd = 10;
}
let ppT0 = 0;
function drawPrimoPiano() {
  const now = performance.now() / 1000,
    dt = Math.min(0.1, now - (ppT0 || now));
  ppT0 = now;
  ppTick(dt);
  PP.a = clamp(PP.a + (PP.c && PP.t > 0.3 ? dt * 5 : -dt * 5), 0, 1);
  if (PP.a <= 0 || !PP.c) return;
  const c = PP.c,
    sw = 44,
    sh = 38,
    sx = clamp(Math.round(c.x + (c.face || 1) * 5 - camX - sw / 2), 0, VW - sw), // centrato sulle mani
    sy = clamp(Math.round(c.y - 33), 0, VH - sh),
    k = 1.9 * S * (0.85 + 0.15 * PP.a),
    w = sw * k,
    h = sh * k,
    x0 = 10 * S,
    y0 = 24 * S;
  ctx.save();
  ctx.globalAlpha = PP.a;
  ctx.fillStyle = 'rgba(8,16,12,.85)';
  ctx.fillRect(x0 - 3 * S * 0.5, y0 - 3 * S * 0.5, w + 3 * S, h + 3 * S + 9 * S);
  ctx.imageSmoothingEnabled = false;
  ctx.drawImage(lo, sx, sy, sw, sh, x0, y0, w, h);
  ctx.strokeStyle = '#5ee38a';
  ctx.lineWidth = Math.max(2, S * 0.6);
  ctx.strokeRect(x0, y0, w, h);
  ctx.fillStyle = '#5ee38a';
  ctx.font = `bold ${Math.round(4.6 * S)}px ${FONT}`;
  ctx.textAlign = 'left';
  ctx.textBaseline = 'middle';
  const txt = PP.txt.length > 40 ? PP.txt.slice(0, 39) + '…' : PP.txt;
  ctx.fillText(txt, x0 + 2 * S, y0 + h + 5 * S, w - 4 * S);
  ctx.restore();
}
