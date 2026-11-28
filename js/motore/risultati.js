// Animazione del risultato dei minigiochi: alla fine compare quello che hai preparato, diverso a seconda di com'è venuto.
// La canna rollata (dritta o storta), il pallone del vaporizzatore, il disegno di fumo, la cima essiccata (verde e resinosa o secca),
// bicchiere con bolle, i dolci della vetrina che saltellano sul piatto. q: 2 perfetto, 1 buono, 0 andato male.

const RES_N = 32; // il disegno è 32x32 pixel, ingrandito dal CSS
let resRaf = 0;

function startResult(m) {
  const cv = $('#mcan');
  cv.width = cv.height = RES_N;
  cv.hidden = false;
  const t0 = performance.now(),
    item = (m.c && m.c.order) || MENU[0],
    seed = Math.random() * 99;
  cancelAnimationFrame(resRaf);
  const loop = () => {
    if (mini !== m || !m.done) return;
    drawResult(cv.getContext('2d'), m.k, item, m.q, (performance.now() - t0) / 1000, m.seq || [], seed, m.drawPx);
    resRaf = requestAnimationFrame(loop);
  };
  loop();
}
function stopResult() {
  cancelAnimationFrame(resRaf);
}

function drawResult(x, kind, item, q, t, seq, seed, drawPx) {
  x.clearRect(0, 0, RES_N, RES_N);
  const R = (px, py, w, h, c) => {
      x.fillStyle = c;
      x.fillRect(Math.round(px), Math.round(py), w, h);
    },
    disc = (cx, cy, r, c, sy) => {
      x.fillStyle = c;
      for (let dy = -r; dy <= r; dy++) {
        const w = Math.round(Math.sqrt(r * r - dy * dy) / (sy || 1)) || 0;
        if (w) x.fillRect(cx - w, Math.round(cy + dy * (sy ? 1 : 1)), w * 2, 1);
      }
    },
    ellipse = (cx, cy, rx, ry, c) => {
      x.fillStyle = c;
      for (let dy = -ry; dy <= ry; dy++) {
        const w = Math.round(rx * Math.sqrt(1 - (dy * dy) / (ry * ry)));
        if (w) x.fillRect(cx - w, cy + dy, w * 2, 1);
      }
    },
    steam = (cx, top, n, col) => {
      for (let i = 0; i < n; i++) {
        const ph = (t * 0.9 + i / n) % 1,
          sx = cx + (i - (n - 1) / 2) * 4 + Math.sin(ph * 6 + i) * 1.5,
          sy = top - ph * 12;
        x.globalAlpha = (1 - ph) * 0.7;
        R(sx, sy, 1, 2, col || '#ffffff');
      }
      x.globalAlpha = 1;
    },
    sparkles = () => {
      if (q < 2) return;
      [
        [4, 5],
        [27, 7],
        [26, 25],
        [5, 24]
      ].forEach(([sx, sy], i) => {
        const a = (Math.sin(t * 5 + i * 1.7) + 1) / 2;
        x.globalAlpha = a;
        R(sx, sy - 1, 1, 3, '#ffd166');
        R(sx - 1, sy, 3, 1, '#ffd166');
        x.globalAlpha = 1;
      });
    },
    smoke = (cx, top) => {
      if (q > 0) return;
      for (let i = 0; i < 3; i++) {
        const ph = (t * 0.6 + i / 3) % 1;
        x.globalAlpha = (1 - ph) * 0.6;
        disc(Math.round(cx + Math.sin(ph * 5 + i) * 3), Math.round(top - ph * 10), 1 + Math.round(ph * 2), '#a89cb8');
      }
      x.globalAlpha = 1;
    },
    bob = Math.round(Math.sin(t * 2.4) * 0.6);

  if (kind === 'mano') {
    // cielo di notte: il disegno di fumo si allarga e ondeggia piano
    disc(16, 16, 14, '#2a1a3c');
    disc(16, 16, 12, '#1b1230');
    const open = Math.min(1, t * 1.2),
      wob = Math.sin(t * 1.6) * 0.6;
    x.globalAlpha = open * 0.85;
    for (const v of drawPx || []) {
      const px = v % RES_N,
        py = (v / RES_N) | 0;
      if (Math.hypot(px - 16, py - 16) < 12) R(px + wob, py - Math.min(1, t * 0.3), 1, 1, '#e6ece6');
    }
    x.globalAlpha = 1;
    R(4, 28, 8, 1, '#f4f1de');
    R(3, 28, 1, 1, '#e0b070');
    R(12, 28, 1, 1, Math.sin(t * 6) > 0 ? '#ff7a30' : '#ffb040');
    sparkles();
  } else if (kind === 'latte') {
    // la canna appena rollata: dritta e perfetta (q2), un po' a cono (q1), storta con l'erba che scappa (q0)
    ellipse(16, 25, 14, 3, '#5a5a6a');
    ellipse(16, 25, 12, 2, '#6a6a7a');
    const open = Math.min(1, t * 1.4),
      L = Math.round(4 + open * 16);
    for (let i = 0; i < L; i++) {
      const th = q === 2 ? 2 : q === 1 ? 1 + Math.round(i / 10) : 2 + (i % 4 === 0 ? 1 : 0),
        dy = q === 0 ? Math.round(Math.sin(i * 0.7) * 1.2) : 0;
      R(6 + i, 21 - th + dy + bob, 1, th, '#f4f1de');
      if (q === 0 && i % 5 === 2) R(6 + i, 20 - th + dy + bob, 1, 1, '#5cc07a');
    }
    R(5, 19 + bob, 2, 2, '#e0b070');
    if (open >= 1) {
      R(6 + L, 19 + bob, 1, 2, Math.sin(t * 6) > 0 ? '#ff7a30' : '#ffd166');
      steam(7 + L, 17 + bob, q === 0 ? 1 : 3, '#d6ded6');
    }
    if (q === 0) for (let i = 0; i < 3; i++) R(10 + i * 5, 23 + ((Math.floor(t * 3) + i) % 2), 1, 1, '#3f9a5c');
    sparkles();
  } else if (kind === 'monta') {
    // il vaporizzatore con il pallone: pieno di vapore bianco (q2), a metà (q1), fumo scuro, troppo caldo (q0)
    R(9, 22, 14, 6, '#8a8fa8');
    R(9, 22, 14, 1, '#cfd3e6');
    R(12, 24, 8, 2, '#1b2a22');
    R(13, 24, 2, 1, q === 0 ? '#e63946' : '#7bd389');
    R(16, 24, 3, 1, q === 0 ? '#e63946' : '#7bd389');
    R(14, 20, 4, 2, '#5a5f78');
    const h = q === 2 ? 12 : q === 1 ? 8 : 6,
      col = q === 0 ? 'rgba(90,80,90,.75)' : 'rgba(235,242,238,.7)';
    for (let j = 0; j < h; j++) {
      const w = Math.round(Math.sin(((j + 1) / (h + 1)) * Math.PI) * (q === 2 ? 6 : 4)) + 1;
      R(16 - w, 19 - j + bob, w * 2, 1, col);
    }
    R(13, 19 - h + 2 + bob, 1, Math.max(1, h - 4), 'rgba(255,255,255,.6)');
    if (q === 0) smoke(16, 19 - h + bob);
    else steam(16, 18 - h + bob, 2, '#e6ece6');
    sparkles();
  } else if (kind === 'padella') {
    // la cima appena essiccata, sul vassoio: verde e resinosa (q2), un po' chiara (q1), secca e bruna (q0)
    ellipse(16, 25, 14, 3, '#5a5a6a');
    ellipse(16, 25, 12, 2, '#7a7a8a');
    const col = q === 2 ? '#5cc07a' : q === 1 ? '#a8c870' : '#8a7a3a',
      dk = q === 2 ? '#2f7a4a' : q === 1 ? '#6a8a3a' : '#5a4a20';
    const B = ['....##....', '...####...', '..######..', '.########.', '.########.', '..######..', '..######..', '...####...', '....##....'];
    B.forEach((row, j) =>
      [...row].forEach((ch, i) => {
        if (ch !== '#') return;
        R(11 + i, 12 + j + bob, 1, 1, (i + j) % 3 === 0 ? dk : col);
      })
    );
    // i pistilli arancioni
    if (q > 0)
      [
        [13, 14],
        [17, 13],
        [15, 17],
        [18, 18]
      ].forEach(([px, py]) => R(px, py + bob, 1, 1, '#ff9f43'));
    else for (let i = 0; i < 4; i++) R(9 + i * 4, 23 + ((Math.floor(t * 3) + i) % 2), 1, 1, '#8a7a3a');
    // tricomi che luccicano
    if (q === 2)
      for (let i = 0; i < 5; i++) {
        const a = (Math.sin(t * 4 + i * 1.3) + 1) / 2;
        x.globalAlpha = a;
        R(12 + ((i * 3) % 8), 13 + ((i * 5) % 8) + bob, 1, 1, '#ffffff');
        x.globalAlpha = 1;
      }
    R(10, 12 + bob, 1, 3, '#3f9a5c');
    sparkles();
  } else if (kind === 'shaker') {
    // bicchiere alto con la bevanda del colore giusto
    const C = { smooth: '#ff6fa0', iced: '#c9a27a', matcha: '#7bd389', choc: '#7a4a2a', bubble: '#e8c8a0' }[item.id] || '#ff6fa0';
    R(10, 6, 12, 21, 'rgba(220,235,255,.55)');
    R(10, 26, 12, 1, '#c8d8f0');
    const lvl = q === 0 ? 12 : 16;
    if (q === 0) {
      // separato: due strati
      R(11, 26 - lvl, 10, lvl / 2, shade(C, 1.25));
      R(11, 26 - lvl / 2, 10, lvl / 2, shade(C, 0.7));
      R(21, 12 + Math.floor((t * 4) % 10), 1, 2, C);
    } else {
      R(11, 26 - lvl, 10, lvl, C);
      R(11, 26 - lvl, 10, 2, q === 2 ? '#ffffff' : shade(C, 1.3));
      for (let i = 0; i < 4; i++) {
        const ph = (t * 0.7 + i / 4) % 1;
        R(12 + ((i * 3) % 8), 25 - ph * (lvl - 3), 1, 1, 'rgba(255,255,255,.8)');
      }
    }
    if (item.id === 'bubble') for (let i = 0; i < 5; i++) R(12 + i * 2, 24 - (i % 2), 1, 1, '#3a2020');
    if (item.id === 'iced' || item.id === 'smooth')
      for (let i = 0; i < 3; i++) R(12 + i * 3, 14 + (i % 2) * 3, 2, 2, 'rgba(255,255,255,.7)');
    R(18, 2, 1, 10, '#ff4fa3');
    R(18, 2, 3, 1, '#ff4fa3');
    if (q === 2) disc(10, 9, 2, '#ff6f6f');
    sparkles();
  } else {
    // vetrina: i tre dolci scelti saltellano sul piatto, uno dopo l'altro
    ellipse(16, 26, 14, 3, '#e8dcf0');
    ellipse(16, 26, 12, 2, '#fffaf2');
    const keys = ['croissant', 'cake', 'donut', 'muffin', 'cookie'];
    (seq.length ? seq : [0, 1, 2]).slice(0, 3).forEach((si, i) => {
      const P = PXS[keys[si]];
      if (!P) return;
      const jump = Math.max(0, Math.sin(t * 4 - i * 1.1)) * 3,
        tip = q === 0 && i === 2;
      P.r.forEach((row, j) =>
        [...row].forEach((ch, k) => {
          if (ch === '.' || ch === ' ') return;
          const px = 1 + i * 10 + (tip ? j * 0.3 : 0) + k * 0.75,
            py = 14 + j * 0.75 - jump + (tip ? 2 : 0);
          R(px, py, 1, 1, P.p[ch]);
        })
      );
    });
    if (q === 0) for (let i = 0; i < 4; i++) R(22 + i * 2, 25, 1, 1, '#c98030');
    sparkles();
  }
}

/* ----- disegno col fumo a mano libera ----- */
// Disegni col dito una nuvola di fumo nel buio. La forma si vede chiara per un attimo e poi resta appena accennata.
// Il punteggio confronta il disegno con la forma su una griglia 48x48 (con un po' di tolleranza):
// quanta parte del disegno sta sulla forma e quanta parte della forma hai coperto.
const MANO_N = 96;
let mano = null;
function manoStart(m) {
  const shape = (m.c.req && m.c.req.shape) || 'cuore',
    cv = $('#mdraw');
  mano = { m, shape, strokes: [], cur: null, t0: performance.now(), tpl: SHAPES[shape]() };
  cv.width = cv.height = MANO_N;
  cv.hidden = false;
  $('#mmeter').hidden = true;
  $('#mdots').hidden = true;
  $('#mtxt').textContent = `Disegna ${SHAPEN[shape]} col fumo, poi tocca «Fatto!».`;
  m.arm = true;
  const loop = () => {
    if (!mano || mano.m !== m || m.done) return;
    manoDraw();
    m.raf = requestAnimationFrame(loop);
  };
  loop();
}
function manoDraw() {
  const x = $('#mdraw').getContext('2d'),
    N = MANO_N,
    age = (performance.now() - mano.t0) / 1000;
  x.clearRect(0, 0, N, N);
  x.fillStyle = '#3a2a4c';
  x.beginPath();
  x.arc(N / 2, N / 2, N / 2, 0, 7);
  x.fill();
  x.fillStyle = '#2a1a3c';
  x.beginPath();
  x.arc(N / 2, N / 2, N * 0.44, 0, 7);
  x.fill();
  x.fillStyle = '#1b1230';
  x.beginPath();
  x.arc(N / 2, N / 2, N * 0.4, 0, 7);
  x.fill();
  // la forma: chiara all'inizio, poi solo un'ombra
  const show = age < 1.4 ? 0.6 : Math.max(0.12, 0.6 - (age - 1.4) * 0.8);
  x.strokeStyle = `rgba(255,255,255,${show})`;
  x.lineWidth = 2;
  x.setLineDash([3, 3]);
  x.lineCap = x.lineJoin = 'round';
  for (const s of mano.tpl) {
    x.beginPath();
    s.forEach(([a, b], i) => (i ? x.lineTo(a * N, b * N) : x.moveTo(a * N, b * N)));
    x.stroke();
  }
  x.setLineDash([]);
  x.strokeStyle = 'rgba(230,236,230,.8)';
  x.lineWidth = 6;
  for (const s of mano.strokes.concat(mano.cur ? [mano.cur] : [])) {
    x.beginPath();
    s.forEach(([a, b], i) => (i ? x.lineTo(a * N, b * N) : x.moveTo(a * N, b * N)));
    if (s.length === 1) x.lineTo(s[0][0] * N + 0.1, s[0][1] * N);
    x.stroke();
  }
}
function manoPoint(e) {
  const r = $('#mdraw').getBoundingClientRect();
  return [(e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height];
}
$('#mdraw').addEventListener('pointerdown', e => {
  if (!mano || mano.m.done) return;
  e.preventDefault();
  try {
    $('#mdraw').setPointerCapture(e.pointerId);
  } catch (err) {}
  mano.cur = [manoPoint(e)];
});
$('#mdraw').addEventListener('pointermove', e => {
  if (!mano || !mano.cur) return;
  const p = manoPoint(e),
    l = mano.cur[mano.cur.length - 1];
  if (Math.hypot(p[0] - l[0], p[1] - l[1]) > 0.008) mano.cur.push(p);
});
['pointerup', 'pointercancel'].forEach(ev =>
  $('#mdraw').addEventListener(ev, () => {
    if (mano && mano.cur) {
      mano.strokes.push(mano.cur);
      mano.cur = null;
    }
  })
);
// trasforma dei tratti in un insieme di caselle su una griglia GxG
function manoGrid(strokes, G) {
  const set = new Set();
  for (const s of strokes)
    for (let i = 0; i < s.length; i++) {
      const a = s[i],
        b = s[i + 1] || a,
        n = Math.max(1, Math.ceil(Math.hypot(b[0] - a[0], b[1] - a[1]) * G * 2));
      for (let k = 0; k <= n; k++) {
        const gx = Math.floor((a[0] + ((b[0] - a[0]) * k) / n) * G),
          gy = Math.floor((a[1] + ((b[1] - a[1]) * k) / n) * G);
        if (gx >= 0 && gy >= 0 && gx < G && gy < G) set.add(gy * G + gx);
      }
    }
  return set;
}
function manoGrow(set, G) {
  const out = new Set(set);
  for (const v of set) {
    const x = v % G,
      y = (v / G) | 0;
    for (let dy = -1; dy <= 1; dy++)
      for (let dx = -1; dx <= 1; dx++) if (x + dx >= 0 && y + dy >= 0 && x + dx < G && y + dy < G) out.add((y + dy) * G + x + dx);
  }
  return out;
}
// punteggio 0..1: media fra «quanto del disegno è sulla forma» e «quanto della forma hai disegnato»
function manoScore(strokes, tpl) {
  const G = 48,
    A = manoGrid(tpl, G),
    B = manoGrid(strokes, G);
  if (B.size < 4) return 0;
  const A2 = manoGrow(A, G),
    B2 = manoGrow(B, G);
  let inA = 0,
    cov = 0;
  for (const v of B) if (A2.has(v)) inA++;
  for (const v of A) if (B2.has(v)) cov++;
  const p = inA / B.size,
    r = cov / A.size;
  return p + r ? (2 * p * r) / (p + r) : 0;
}
// tocco su «Fatto!»
function manoDone() {
  if (!mano) return;
  if (mano.cur) (mano.strokes.push(mano.cur), (mano.cur = null));
  const pts = mano.strokes.reduce((a, s) => a + s.length, 0);
  if (pts < 6) {
    $('#mtxt').textContent = `Prima disegna ${SHAPEN[mano.shape]} col dito, con il fumo!`;
    sfx('meh');
    return;
  }
  const f = manoScore(mano.strokes, mano.tpl);
  // il cielo nell'animazione finale ha raggio 12 su 32: riportiamo il disegno a quella scala
  const k = 12 / RES_N / 0.44;
  mano.m.drawPx = [
    ...manoGrid(
      mano.strokes.map(st2 => st2.map(([a, b]) => [0.5 + (a - 0.5) * k, 0.5 + (b - 0.5) * k])),
      RES_N
    )
  ];
  mano.m.score = [f];
  miniEnd(f >= 0.72 ? 2 : f >= 0.45 ? 1 : 0);
}
function manoStop() {
  mano = null;
  const cv = $('#mdraw');
  if (cv) cv.hidden = true;
}

/* ----- mentre giochi: un disegno dal vivo sopra la lancetta ----- */
// La canna che si allunga a ogni giro di cartina, il pallone del vaporizzatore che si gonfia,
// la cima che passa da verde a dorata (e poi troppo secca) mentre si essicca.
function miniLive(m) {
  if (!['latte', 'monta', 'padella'].includes(m.k) || m.done) return;
  const cv = $('#mcan');
  if (cv.width !== RES_N) cv.width = cv.height = RES_N;
  cv.hidden = false;
  const x = cv.getContext('2d'),
    t = performance.now() / 1000,
    R = (px, py, w, h, c) => {
      x.fillStyle = c;
      x.fillRect(Math.round(px), Math.round(py), w, h);
    };
  x.clearRect(0, 0, RES_N, RES_N);
  if (m.k === 'latte') {
    // la cartina sul vassoio: a ogni giro riuscito la canna è più lunga e più chiusa
    R(4, 24, 24, 2, '#5a5a6a');
    const L = 6 + m.round * 6 + Math.round(m.pos * 2);
    R(5, 19, L, 3, '#f4f1de');
    R(5, 19, 2, 3, '#e0b070');
    if (m.round < 3) for (let i = 0; i < 4; i++) R(8 + ((i * 5 + Math.floor(t * 4)) % Math.max(4, L - 4)), 18 - (i % 2), 1, 1, '#5cc07a');
    R(5 + L + 1 + Math.round(Math.sin(t * 8)), 15, 2, 2, '#eab88f'); // il dito che gira
  } else if (m.k === 'monta') {
    // il vaporizzatore: il pallone si gonfia finché tieni premuto
    R(9, 22, 14, 6, '#8a8fa8');
    R(12, 24, 8, 2, '#1b2a22');
    const [a, b] = m.zone,
      troppo = m.pos > b,
      h = Math.round(2 + m.pos * 12);
    R(13, 24, 2, 1, troppo ? '#e63946' : m.pos >= a ? '#7bd389' : '#ffd166');
    const col = troppo ? 'rgba(120,100,110,.8)' : 'rgba(235,242,238,.7)';
    for (let j = 0; j < h; j++) {
      const w = Math.round(Math.sin(((j + 1) / (h + 1)) * Math.PI) * (2 + m.pos * 5)) + 1;
      R(16 - w, 21 - j, w * 2, 1, col);
    }
  } else {
    // la cima: verde, poi dorata al punto giusto, poi secca e bruna
    const p = m.pos,
      col = p < 0.5 ? mixc('#5cc07a', '#a8c870', p * 2) : mixc('#a8c870', '#6a5a2a', Math.min(1, (p - 0.5) * 2));
    const B = ['....##....', '...####...', '..######..', '.########.', '.########.', '..######..', '...####...', '....##....'];
    B.forEach((row, j) => [...row].forEach((ch, i) => ch === '#' && R(11 + i, 12 + j, 1, 1, (i + j) % 3 ? col : shade(col, 0.7))));
    R(4, 24, 24, 1, '#7a7a8a');
  }
}
