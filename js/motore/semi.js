/* ---------------- Storie a pezzi: il gioco inventa situazioni nuove ---------------- */
// Guarda chi frequenta il locale (passioni, carattere, legami, storie vissute insieme) e, con i SEMI
// di js/dati/semi.js, costruisce storie che nessuno ha scritto prima: battute scelte per lo stile di chi parla,
// argomento preso dalle passioni in comune. Le storie costruite vivono in st.trGen finché sono in corso,
// poi finiscono nel Diario come tutte le storie nate da sole (st.trF).

const SEMI_TEMI = () => Object.keys(ARGO);
const comuni = (a, b) => interessi(a).filter(x => interessi(b).includes(x) && ARGO[x]);
const aCaso = l => (l.length ? pick(l) : null);
const SEMI_CAST = {
  // due che si conoscono e hanno la stessa passione
  sfida: () =>
    coppieDove((R, a, b) => ['conoscenti', 'amici', 'migliori', 'rivali'].includes(R.k) && a.id < b.id && comuni(a, b).length).map(
      ([a, b]) => ({ a, b, T: aCaso(comuni(a, b)) })
    ),
  // a sa una cosa che b non sa, e b è curios{o}
  lezione: () =>
    coppieDove((R, a, b) => ['conoscenti', 'amici', 'migliori', 'famiglia'].includes(R.k) && pers(b).ape >= 0.45).flatMap(([a, b]) => {
      const T = aCaso(interessi(a).filter(x => ARGO[x] && !interessi(b).includes(x)));
      return T ? [{ a, b, T }] : [];
    }),
  // a è amic{o} di b e di c, che non si conoscono ma hanno la stessa passione
  presenta: () =>
    st.regs
      .filter(a => pers(a).soc >= 0.45)
      .flatMap(a => {
        const v = vicini(a, ['amici', 'migliori']),
          out = [];
        v.forEach(b =>
          v.forEach(c => {
            if (b.id < c.id && !relDi(b, c) && comuni(b, c).length) out.push({ a, b, c, T: aCaso(comuni(b, c)) });
          })
        );
        return out;
      }),
  // a vuole bene a b e conosce le sue passioni
  regalo: () =>
    coppieDove(
      (R, a) =>
        ['amici', 'migliori', 'cotta', 'coppia', 'fidanzati', 'sposati'].includes(R.k) &&
        ((R.a || 0) >= 35 || (R.at || 0) >= 35) &&
        pers(a).cal >= 0.45
    ).flatMap(([a, b]) => {
      const T = aCaso(interessi(b).filter(x => ARGO[x]));
      return T ? [{ a, b, T }] : [];
    }),
  // b insegue un sogno (un progetto), a gli dà una mano
  tifo: () =>
    st.regs
      .filter(b => pjDi(b) && b.pj.s < pjDi(b).passi)
      .flatMap(b =>
        vicini(b)
          .filter(a => pers(a).cal >= 0.45 || pers(a).ene >= 0.6)
          .map(a => ({ a, b }))
      ),
  // due che hanno vissuto insieme una storia nata da sola: se la ricordano
  ricordo: () =>
    coppieDove((R, a, b) => CLOSE.includes(R.k) && a.id < b.id).flatMap(([a, b]) => {
      const F = (st.trF || []).filter(x => x.ids && x.ids.includes(a.id) && x.ids.includes(b.id) && st.day - x.d >= 5);
      return F.length ? [{ a, b, R: pick(F).t }] : [];
    }),
  // chi è sensibile si fa un film: crede che l'amico ce l'abbia con lui
  malinteso: () =>
    coppieDove((R, a) => ['amici', 'migliori', 'conoscenti'].includes(R.k) && (R.fi || 0) < 75 && pers(a).sens >= 0.5).map(([a, b]) => ({
      a,
      b
    })),
  // due amici che scherzano scommettono sul tempo
  scommessa: () =>
    coppieDove((R, a, b) => CLOSE.includes(R.k) && a.id < b.id && Math.max(pers(a).iro, pers(b).iro, pers(a).ene) >= 0.5).map(([a, b]) => ({
      a,
      b
    })),
  // a è timid{o} e brav{o} in qualcosa, b se ne accorge
  talento: () =>
    st.regs
      .filter(a => pers(a).soc < 0.55)
      .flatMap(a => {
        const T = aCaso(interessi(a).filter(x => ['arte', 'musica', 'cibo', 'libri', 'giochi', 'stelle', 'sport', 'film'].includes(x)));
        return T ? vicini(a, ['amici', 'migliori', 'coppia', 'fidanzati', 'sposati', 'famiglia']).map(b => ({ a, b, T })) : [];
      })
};
// esiti calcolati: il primo passo di una sfida vede chi ha più grinta; la scommessa guarda fuori dalla finestra
const SEMI_CALC = {
  sfida: W => {
    const r = Math.random();
    return r < 0.15 ? '@pari' : r < 0.575 ? '@a' : '@b';
  },
  pioggia: () => (['pioggia', 'temporale'].includes(st.wx) ? '@si' : '@no')
};
const SEMI_PESO = { tifo: 3, presenta: 2.5, ricordo: 2.5, talento: 2, regalo: 2, lezione: 2, sfida: 1.6, malinteso: 1.4, scommessa: 1.2 };

// una storia (scritta a mano o costruita) dal suo id
const trDi = id => TRAME.find(x => x.id === id) || (st.trGen && st.trGen[id]) || null;

// i candidati: per ogni seme, un cast a caso tra quelli liberi e non ancora vissuti
function semiCandidati() {
  const out = [];
  SEMI.forEach(S => {
    const f = SEMI_CAST[S.cast];
    if (!f) return;
    const ok = f().filter(x => {
      const rs = ['a', 'b', 'c'].map(k => x[k]).filter(Boolean);
      if (!rs.every(disponibile)) return false;
      x.firma = 'g:' + S.id + ':' + rs.map(r => r.id).join('|') + ':' + (x.T || x.R || '');
      return !st.trFatte[x.firma];
    });
    if (ok.length) out.push({ S, x: pick(ok), w: SEMI_PESO[S.id] || 1 });
  });
  return out;
}
// di + la musica = della musica, su + i giochi = sui giochi, a + l’arte = all’arte
const ART_P = [
  ['il ', 'l '],
  ['lo ', 'llo '],
  ['la ', 'lla '],
  ['l’', 'll’'],
  ['gli ', 'gli '],
  ['i ', 'i '],
  ['le ', 'lle ']
];
function artP(pre, t) {
  const A = ART_P.find(([a]) => t.startsWith(a));
  return A ? pre + A[1] + t.slice(A[0].length) : (pre === 'de' ? 'di' : pre) + ' ' + t;
}
const capI = s => (s ? s[0].toUpperCase() + s.slice(1) : s);
// riempie gli argomenti ({T}, {gara}, {dono}…) subito; i nomi e i generi li mette trFill al momento del racconto
function semiTesto(t, x) {
  if (!t) return t;
  const A = ARGO[x.T] || {},
    P = pjDi(x.b) || pjDi(x.a),
    v = {
      T: A.n || '',
      gara: A.gara || '',
      dono: (A.dono || [])[0] || '',
      dono2: (A.dono || [])[1] || (A.dono || [])[0] || '',
      impara: A.impara || '',
      cosa: A.cosa || '',
      posto: A.posto || '',
      R: x.R || '',
      P: P ? P.t : 'quel sogno'
    };
  for (const [k, pre] of [
    ['di', 'de'],
    ['su', 'su'],
    ['a', 'a']
  ])
    v['T_' + k] = artP(pre, v.T);
  return t.replace(/\{(\w+?)(_cap)?\}/g, (m, k, c) => (k in v ? (c ? capI(v[k]) : v[k]) : m));
}
// costruisce la storia: per ogni battuta sceglie una frase adatta allo stile di chi parla
function semiCostruisci(S, x) {
  st.trGenN = (st.trGenN || 0) + 1;
  const id = 'g' + st.trGenN,
    frase = (k, ruolo) => {
      const r = x[ruolo],
        M = S.fr[k] || {},
        pool = (M[r ? stileDi(r) : 'caldo'] || []).concat(M.tutti || []);
      return semiTesto(scegli(pool, 'semi:' + S.id + ':' + k, r) || '', x);
    },
    riga = (l, who) => [l[0], frase(l[1], who[l[0]]), l[2]].filter(v => v !== undefined);
  const TR = {
    id,
    seme: S.id,
    t: semiTesto(pick(S.t), x),
    gen: 1,
    passi: S.passi.map(P => ({
      who: P.who,
      gap: P.gap || 0,
      calc: P.calc,
      fx: P.fx,
      l: P.l.map(l =>
        Array.isArray(l)
          ? riga(l, P.who)
          : {
              c: {
                q: semiTesto(l.c.q, x),
                o: l.c.o.map(o => ({ t: semiTesto(o.t, x), f: o.f, r: o.r.map(rr => riga(rr, P.who)) }))
              }
            }
      )
    })),
    d: semiTesto(pick(S.d), x)
  };
  st.trGen = st.trGen || {};
  st.trGen[id] = TR;
  return TR;
}
// gli effetti scritti come dati: ['rel', 'a', 'b', {a: 5}], {s: '@scelta', fx: [...]}
function semiFx(fx, W, cast) {
  (fx || []).forEach(e => {
    if (!Array.isArray(e)) {
      if (e && W.scelta(e.s.slice(1))) semiFx(e.fx, W, cast);
      return;
    }
    const [k, ...a] = e;
    if (k === 'spinta') {
      const r = cast[a[0]];
      if (r && r.pj) r.pj.ok = Math.min(0.5, (r.pj.ok || 0) + a[1]);
    } else if (typeof W[k] === 'function') W[k](...a);
  });
}
// ripulisce le storie costruite che non sono più in corso
function semiPulisci() {
  if (!st.trGen) return;
  const vive = new Set((st.tr || []).map(T => T.id));
  for (const k in st.trGen) if (!vive.has(k)) delete st.trGen[k];
}
