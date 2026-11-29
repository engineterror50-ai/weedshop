// Musica generata e suoni.

let AC = null,
  master,
  sfxG, // effetti (tazzine, porta, monete...)
  ambG, // ambiente (pioggia, voci in sala, uccellini)
  musG,
  rainG,
  chatG = null,
  noiseBuf,
  nextBar = 0,
  barI = 0,
  musE = null;
function initAudio() {
  if (AC) {
    if (AC.state === 'suspended') AC.resume().catch(() => {});
    return;
  }
  try {
    AC = new (window.AudioContext || window.webkitAudioContext)();
  } catch (e) {
    return;
  }
  master = AC.createGain();
  master.gain.value = st.sound ? 1 : 0;
  master.connect(AC.destination);
  const len = AC.sampleRate * 3,
    b = AC.createBuffer(1, len, AC.sampleRate),
    d = b.getChannelData(0);
  let l = 0;
  for (let i = 0; i < len; i++) {
    const w = Math.random() * 2 - 1;
    l = (l + 0.02 * w) / 1.02;
    d[i] = l * 3 + w * 0.12;
  }
  noiseBuf = b;
  sfxG = AC.createGain();
  sfxG.connect(master);
  ambG = AC.createGain();
  ambG.connect(master);
  applyVol(true);
  const n = AC.createBufferSource();
  n.buffer = b;
  n.loop = true;
  const f = AC.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 1500;
  rainG = AC.createGain();
  rainG.gain.value = 0;
  n.connect(f).connect(rainG).connect(ambG);
  n.start();
  const cn = AC.createBufferSource();
  cn.buffer = b;
  cn.loop = true;
  const cf = AC.createBiquadFilter();
  cf.type = 'bandpass';
  cf.frequency.value = 480;
  cf.Q.value = 0.9;
  chatG = AC.createGain();
  chatG.gain.value = 0;
  cn.connect(cf).connect(chatG).connect(ambG);
  cn.start(0, 1.3);
  musG = AC.createGain();
  musG.gain.value = 0;
  const mf = AC.createBiquadFilter();
  mf.type = 'lowpass';
  mf.frequency.value = 6500;
  // un compressore: la musica si sente bene anche dagli altoparlanti del telefono, senza gracchiare
  const mc = AC.createDynamicsCompressor();
  mc.threshold.value = -20;
  mc.ratio.value = 4;
  mc.attack.value = 0.01;
  mc.release.value = 0.2;
  const mo = AC.createGain();
  mo.gain.value = 1.6;
  musG.connect(mf).connect(mc).connect(mo).connect(master);
  // l'eco del dub: quello che entra in musE rimbalza e si spegne piano
  const eIn = AC.createGain(),
    dt = AC.createDelay(2),
    fb = AC.createGain(),
    ef = AC.createBiquadFilter();
  dt.delayTime.value = 0.6;
  fb.gain.value = 0.5;
  ef.type = 'lowpass';
  ef.frequency.value = 1800;
  eIn.connect(musG);
  eIn.connect(dt);
  dt.connect(ef).connect(fb).connect(dt);
  ef.connect(musG);
  eIn.dt = dt;
  musE = eIn;
  nextBar = AC.currentTime + 0.5;
}
// volumi da 0 a 100, scelti nelle Impostazioni (musica, effetti, ambiente)
const VOL0 = { m: 70, s: 80, a: 80 };
const vol = k => ((st.vol && st.vol[k] != null ? st.vol[k] : VOL0[k]) / 100) * (st.sound ? 1 : 0);
function applyVol(now) {
  if (!AC) return;
  const t0 = AC.currentTime;
  master.gain.value = st.sound ? 1 : 0;
  if (now) {
    sfxG.gain.value = vol('s');
    ambG.gain.value = vol('a');
  } else {
    sfxG.gain.setTargetAtTime(vol('s'), t0, 0.05);
    ambG.gain.setTargetAtTime(vol('a'), t0, 0.1);
  }
}
const mtof = m => 440 * Math.pow(2, (m - 69) / 12);
function tone(dest, freq, t, dur, vol, type) {
  const o = AC.createOscillator(),
    gg = AC.createGain();
  o.type = type || 'triangle';
  o.frequency.value = freq;
  o.detune.value = rnd(-7, 7);
  gg.gain.setValueAtTime(0, t);
  gg.gain.linearRampToValueAtTime(vol, t + 0.03);
  gg.gain.exponentialRampToValueAtTime(0.0008, t + dur);
  o.connect(gg).connect(dest);
  o.start(t);
  o.stop(t + dur + 0.05);
}
function kick(t) {
  const o = AC.createOscillator(),
    gg = AC.createGain();
  o.frequency.setValueAtTime(110, t);
  o.frequency.exponentialRampToValueAtTime(40, t + 0.18);
  gg.gain.setValueAtTime(0.32, t);
  gg.gain.exponentialRampToValueAtTime(0.001, t + 0.25);
  o.connect(gg).connect(musG);
  o.start(t);
  o.stop(t + 0.3);
}
function hat(t, v) {
  const s = AC.createBufferSource();
  s.buffer = noiseBuf;
  const f = AC.createBiquadFilter();
  f.type = 'highpass';
  f.frequency.value = 6500;
  const gg = AC.createGain();
  gg.gain.setValueAtTime(v, t);
  gg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  s.connect(f).connect(gg).connect(musG);
  s.start(t, rnd(0, 2));
  s.stop(t + 0.07);
}
// strumenti della musica: rullante, colpo sul bordo, fruscio del vinile (tutti sul canale musica)
function mNoise(t, type, freq, v, dur, q) {
  const src = AC.createBufferSource();
  src.buffer = noiseBuf;
  const f = AC.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  if (q) f.Q.value = q;
  const gg = AC.createGain();
  gg.gain.setValueAtTime(v, t);
  gg.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f).connect(gg).connect(musG);
  src.start(t, rnd(0, 2));
  src.stop(t + dur + 0.02);
}
const snare = (t, v) => (mNoise(t, 'bandpass', 1900, v, 0.18, 0.8), tone(musG, 190, t, 0.08, v * 0.6, 'triangle'));
const rim = (t, v) => mNoise(t, 'highpass', 3200, v, 0.04);
const ACC = { m: [0, 3, 7], M: [0, 4, 7], m7: [0, 3, 7, 10], M7: [0, 4, 7, 11], 7: [0, 4, 7, 10] };
const accordo = ([r, k]) => ACC[k].map(x => r + x);
// la scaletta: ogni brano dura un tot di battute, poi tocca al successivo della stessa stazione
let mSong = 0,
  mBar = 0,
  mSt = -1;
const branoOra = () => {
  const S0 = STATIONS[st.station || 0];
  return S0.songs[mSong % S0.songs.length];
};
// il basso si sente anche dal telefono: la nota sotto e la sua ottava sopra, morbida
function basso(t, m, dur, v) {
  tone(musG, mtof(m), t, dur, v, 'sine');
  tone(musG, mtof(m + 12), t, dur * 0.9, v * 0.45, 'triangle');
}
// la melodia del brano: sempre la stessa per lo stesso brano (nasce dal titolo), così si riconosce
const SCALA = [0, 3, 5, 7, 10, 12, 15];
function melodia(t, so, bar, bt, voce, tipo, v, dest) {
  const seme = parseInt(hT(so.t + (bar % 4)), 36),
    r = so.prog[bar % so.prog.length][0];
  for (let k = 0; k < 8; k++) {
    const x = (seme >> (k * 3)) & 7;
    if (x > 5 || (bar % 8 >= 6 && k > 3)) continue; // pause: la melodia respira
    const dur = bt * (x % 2 ? 0.45 : 0.9);
    tone(dest || musG, mtof(r + voce + SCALA[x % SCALA.length]), t + (k * bt) / 2, dur, v, tipo);
  }
}
function battuta(t, S0, so, bar) {
  const B = 240 / so.bpm,
    bt = B / 4,
    ch = so.prog[bar % so.prog.length],
    nn = accordo(ch),
    r = ch[0],
    sw = bt * 0.08; // un filo di swing
  if (S0.stile === 'reggae') {
    // one drop: cassa e rullante insieme sul terzo tempo; accordi corti in levare; basso che cammina
    kick(t + 2 * bt);
    rim(t + 2 * bt, 0.08);
    for (let k = 0; k < 8; k++) hat(t + (k * bt) / 2, k % 2 ? 0.02 : 0.012);
    // lo «skank» della chitarra in levare, ben presente, e l'organo che fa il bubble
    for (let k = 0; k < 4; k++) nn.forEach(m => tone(musG, mtof(m + 12), t + k * bt + bt / 2, 0.09, 0.05, 'square'));
    for (let k = 0; k < 8; k++) if (k % 2) nn.slice(0, 2).forEach(m => tone(musG, mtof(m), t + (k * bt) / 2, 0.08, 0.025, 'triangle'));
    [
      [0, 0, 0.9],
      [1.5, 7, 0.4],
      [2, 12, 0.4],
      [3, 10, 0.5]
    ].forEach(([b, x, d]) => basso(t + b * bt, r - 24 + x, bt * d * 2, 0.2));
    if (bar % 24 >= 4) melodia(t, so, bar, bt, 12, 'triangle', 0.06);
  } else if (S0.stile === 'rap') {
    // boom bap: cassa e rullante pesanti, charleston con swing, accordi da piano elettrico, fruscio del vinile
    const s16 = bt / 4;
    [0, 7, 10].forEach(p => kick(t + p * s16));
    [4, 12].forEach(p => snare(t + p * s16, 0.16));
    for (let k = 0; k < 8; k++) hat(t + (k * bt) / 2 + (k % 2 ? sw * 2 : 0), k % 2 ? 0.018 : 0.03);
    [0, 2.5].forEach(b =>
      nn.forEach(
        m => (tone(musG, mtof(m), t + b * bt, bt * 1.6, 0.045, 'sine'), tone(musG, mtof(m + 12), t + b * bt, bt * 0.8, 0.015, 'triangle'))
      )
    );
    [
      [0, 0],
      [1.75, 0],
      [2.5, 7]
    ].forEach(([b, x]) => basso(t + b * bt, r - 24 + x, bt * 0.9, 0.24));
    // il campione di piano che gira in loop
    if (bar % 24 >= 2) melodia(t, so, bar, bt, 12, 'sine', 0.07);
    for (let k = 0; k < 6; k++) if (Math.random() < 0.5) mNoise(t + rnd(0, B), 'highpass', 5000, 0.012, 0.01);
  } else if (S0.stile === 'dub') {
    // dub: tanto basso, poco tutto il resto, e gli accordi che rimbalzano nell'eco
    kick(t + 2 * bt);
    rim(t + 2 * bt, 0.06);
    for (let k = 1; k < 4; k += 2) nn.forEach(m => tone(musE, mtof(m + 12), t + k * bt, 0.1, 0.05, 'square'));
    [
      [0, 0, 1.4],
      [1.5, 0, 0.5],
      [2, 7, 0.9],
      [3.5, 5, 0.4]
    ].forEach(([b, x, d]) => basso(t + b * bt, r - 24 + x, bt * d, 0.28));
    // la melodica che entra e sparisce nell'eco
    if (bar % 8 < 4) melodia(t, so, bar, bt, 12, 'square', 0.03, musE);
    if (Math.random() < 0.3) rim(t + 3.75 * bt, 0.05);
  } else if (S0.stile === 'jazz') {
    // jazz: contrabbasso che cammina, piatto, accordi accennati
    for (let k = 0; k < 4; k++) {
      basso(t + k * bt, r - 24 + [0, 4, 7, 9][k], bt * 0.9, 0.18);
      hat(t + k * bt, 0.03);
      if (k % 2) hat(t + k * bt + bt * 0.66, 0.02);
    }
    [0.5, 2.66].forEach(b => nn.forEach(m => tone(musG, mtof(m), t + b * bt, bt * 0.6, 0.045, 'triangle')));
    // il sassofono (un dente di sega addolcito dal filtro)
    melodia(t + sw, so, bar, bt, 12, 'sawtooth', 0.035);
  } else {
    // lofi: accordi lunghi, cassa morbida, charleston sporco, qualche nota che cade come una goccia
    nn.forEach((m, i) => tone(musG, mtof(m), t + i * 0.03, B * 0.95, 0.06));
    basso(t, r - 12, B * 0.9, 0.16);
    if (bar % 24 >= 4) melodia(t, so, bar, bt * 1.5, 12, 'sine', 0.05);
    for (let k = 0; k < 4; k++) {
      if (k % 2 === 0) kick(t + k * bt + (k ? 0.03 : 0));
      else snare(t + k * bt + 0.02, 0.05);
      hat(t + k * bt + bt / 2 + 0.04, 0.04);
    }
    for (let k = 0; k < 3; k++) if (Math.random() < 0.6) hat(t + rnd(0, B), 0.008);
    if (st.music >= 1)
      for (let k = 0; k < 4; k++)
        if (Math.random() < 0.5) tone(musG, mtof(pick([72, 74, 76, 79, 81, 84])), t + k * bt + rnd(0, 0.1), 0.9, 0.028, 'sine');
  }
  return B;
}
function audioTick() {
  if (!AC) return;
  const w = curWx(),
    t0 = AC.currentTime;
  applyVol();
  // la pioggia respira: raffiche lente, e ogni tanto una goccia che batte sul vetro
  const rb = cine ? 0.3 : { pioggia: 0.3, temporale: 0.45, nebbia: 0.04, neve: 0.03 }[w] || 0;
  rainG.gain.setTargetAtTime(rb * (0.82 + 0.13 * Math.sin(t0 * 0.21) + 0.07 * Math.sin(t0 * 0.57)), t0, 0.8);
  if (st.sound && (w === 'pioggia' || w === 'temporale' || cine)) {
    const n = (w === 'temporale' ? 2.6 : 1.3) * Math.random();
    for (let i = 0; i < n; i++) drip(t0 + rnd(0, 0.2), w === 'temporale' ? 1.3 : 1);
  }
  if (chatG) {
    const seated = people.filter(p => p.state === 'sit').length;
    chatG.gain.setTargetAtTime(st.sound && started && !cine && !blackout() ? Math.min(0.07, seated * 0.007) : 0, t0, 1.5);
  }
  // la radio del locale suona da subito; il giradischi (miglioramento Musica) la rende più ricca
  const on = st.musicOn && st.sound && !blackout() && !cine;
  musG.gain.setTargetAtTime(on ? 0.75 * vol('m') : 0, t0, 0.6);
  if (st.sound && w === 'sereno' && hour() < 11 && Math.random() < 0.12) {
    const f = rnd(2600, 3600);
    tone(ambG, f, t0, 0.12, 0.012, 'sine');
    tone(ambG, f * 1.12, t0 + 0.1, 0.1, 0.01, 'sine');
  }
  if (!on) {
    nextBar = t0 + 0.3;
    return;
  }
  while (nextBar < t0 + 0.7) {
    const S0 = STATIONS[st.station || 0];
    if (mSt !== (st.station || 0)) {
      mSt = st.station || 0;
      mSong = 0;
      mBar = 0;
    }
    if (mBar >= 24) {
      // fine del brano: tocca al prossimo
      mBar = 0;
      mSong++;
    }
    const so = branoOra();
    if (musE) musE.dt.delayTime.setTargetAtTime((60 / so.bpm) * 0.75, nextBar, 0.1);
    nextBar += battuta(nextBar, S0, so, mBar);
    mBar++;
    barI++;
  }
}
setInterval(audioTick, 200);
let lastCoin = 0;
function sfx(k) {
  if (!AC || !st.sound) return;
  const t = AC.currentTime;
  if (k === 'door') {
    // il campanello sopra la porta: tre colpetti metallici che si spengono, e la porta di legno che si chiude
    [0, 0.11, 0.2].forEach((dt, j) => bell(t + dt, 0.034 * (1 - j * 0.3)));
    thud(t + 0.02, 0.07);
  } else if (k === 'accendino') {
    // l'accendino: lo scatto della rotella, la scintilla e il fruscio della fiamma
    noiseHit(t, 'highpass', 3200, 0.05, 0.04);
    clink(t + 0.03, 1.6, 0.01);
    noiseHit(t + 0.06, 'bandpass', 900, 0.03, 0.32);
  } else if (k === 'cup') {
    // la tazzina appoggiata sul piattino: ceramica, due tocchi
    clink(t, 1, 0.032);
    clink(t + 0.075, 0.82, 0.016);
  } else if (k === 'piatti') {
    // tazze e piattini impilati quando si pulisce il tavolo
    clink(t, 0.9, 0.022);
    clink(t + 0.09, 1.05, 0.018);
    clink(t + 0.16, 0.78, 0.014);
    noiseHit(t + 0.05, 'bandpass', 2400, 0.03, 0.25);
  } else if (k === 'crash') {
    // una tazza che cade e si rompe
    noiseHit(t, 'highpass', 1800, 0.13, 0.28);
    for (let j = 0; j < 6; j++) clink(t + 0.03 + j * rnd(0.02, 0.05), rnd(0.8, 1.6), 0.02 * (1 - j * 0.12));
  } else if (k === 'coin') {
    if (t - lastCoin < 0.08) return;
    lastCoin = t;
    tone(sfxG, 1320, t, 0.12, 0.035, 'square');
    tone(sfxG, 1760, t + 0.06, 0.18, 0.03, 'square');
  } else if (k === 'tap') tone(sfxG, rnd(500, 640), t, 0.08, 0.05, 'triangle');
  else if (k === 'buy') [660, 880, 1100].forEach((f, i) => tone(sfxG, f, t + i * 0.07, 0.25, 0.05, 'triangle'));
  else if (k === 'story') [523, 659, 784, 1047].forEach((f, i) => tone(sfxG, f, t + i * 0.12, 0.8, 0.05, 'sine'));
  else if (k === 'meow') {
    const o = AC.createOscillator(),
      gg = AC.createGain();
    o.type = 'sawtooth';
    o.frequency.setValueAtTime(700, t);
    o.frequency.linearRampToValueAtTime(950, t + 0.12);
    o.frequency.linearRampToValueAtTime(600, t + 0.35);
    const f = AC.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 1200;
    gg.gain.setValueAtTime(0, t);
    gg.gain.linearRampToValueAtTime(0.06, t + 0.05);
    gg.gain.exponentialRampToValueAtTime(0.001, t + 0.4);
    o.connect(f).connect(gg).connect(sfxG);
    o.start(t);
    o.stop(t + 0.45);
  } else if (k === 'thunder') {
    const s = AC.createBufferSource();
    s.buffer = noiseBuf;
    const f = AC.createBiquadFilter();
    f.type = 'lowpass';
    f.frequency.value = 170;
    const gg = AC.createGain();
    gg.gain.setValueAtTime(0, t);
    gg.gain.linearRampToValueAtTime(0.7, t + 0.3);
    gg.gain.exponentialRampToValueAtTime(0.001, t + 3);
    s.connect(f).connect(gg).connect(sfxG);
    s.start(t);
    s.stop(t + 3.1);
  } else if (k === 'good') [784, 988, 1175].forEach((f, i) => tone(sfxG, f, t + i * 0.06, 0.3, 0.05, 'triangle'));
  else if (k === 'meh') tone(sfxG, 330, t, 0.3, 0.05, 'triangle');
  else if (k === 'secret') [1047, 1319, 1568, 2093, 2637].forEach((f, i) => tone(sfxG, f, t + i * 0.07, 0.5, 0.03, 'sine'));
  else if (k === 'buzz') {
    tone(sfxG, 120, t, 0.25, 0.035, 'sawtooth');
    tone(sfxG, 180, t + 0.05, 0.15, 0.02, 'square');
  } else if (k === 'knock') {
    tone(sfxG, 190, t, 0.06, 0.09, 'triangle');
    tone(sfxG, 170, t + 0.13, 0.06, 0.09, 'triangle');
  } else if (k === 'bells') [1568, 1760, 1976, 2093, 2349, 2637, 3136].forEach((f, i) => tone(sfxG, f, t + i * 0.09, 0.6, 0.03, 'sine'));
  else if (k === 'pop') tone(sfxG, 880, t, 0.08, 0.05, 'square');
  else if (k === 'soffio') {
    const s = AC.createBufferSource();
    s.buffer = noiseBuf;
    const f = AC.createBiquadFilter();
    f.type = 'bandpass';
    f.frequency.value = 2600;
    const gg = AC.createGain();
    gg.gain.setValueAtTime(0.09, t);
    gg.gain.exponentialRampToValueAtTime(0.001, t + 0.45);
    s.connect(f);
    f.connect(gg);
    gg.connect(sfxG);
    s.start(t);
    s.stop(t + 0.5);
  } else if (k === 'woof') {
    tone(sfxG, 320, t, 0.09, 0.06, 'square');
    tone(sfxG, 260, t + 0.12, 0.12, 0.06, 'square');
  } else if (k === 'water') [900, 700, 820, 760].forEach((f, i) => tone(sfxG, f, t + i * 0.06, 0.08, 0.02, 'sine'));
  else if (k === 'chime') [784, 1047, 1319].forEach((f, i) => tone(sfxG, f, t + i * 0.28, 1.6, 0.04, 'sine'));
  else if (k === 'hiss') {
    const s = AC.createBufferSource();
    s.buffer = noiseBuf;
    const f = AC.createBiquadFilter();
    f.type = 'highpass';
    f.frequency.value = 3000;
    const gg = AC.createGain();
    gg.gain.setValueAtTime(0.05, t);
    gg.gain.exponentialRampToValueAtTime(0.001, t + 0.6);
    s.connect(f).connect(gg).connect(sfxG);
    s.start(t, rnd(0, 2));
    s.stop(t + 0.65);
  }
}

// una goccia che batte sul vetro (nell'ambiente, con la pioggia)
function drip(t, v) {
  const src = AC.createBufferSource();
  src.buffer = noiseBuf;
  const f = AC.createBiquadFilter();
  f.type = 'bandpass';
  f.frequency.value = rnd(1800, 4200);
  f.Q.value = 9;
  const gg = AC.createGain();
  gg.gain.setValueAtTime(0.05 * v * rnd(0.4, 1), t);
  gg.gain.exponentialRampToValueAtTime(0.001, t + 0.05);
  src.connect(f).connect(gg).connect(ambG);
  src.start(t, rnd(0, 2.5));
  src.stop(t + 0.07);
}
// un colpo di rumore filtrato (cocci, panno, fruscio)
function noiseHit(t, type, freq, v, dur) {
  const src = AC.createBufferSource();
  src.buffer = noiseBuf;
  const f = AC.createBiquadFilter();
  f.type = type;
  f.frequency.value = freq;
  const gg = AC.createGain();
  gg.gain.setValueAtTime(v, t);
  gg.gain.exponentialRampToValueAtTime(0.001, t + dur);
  src.connect(f).connect(gg).connect(sfxG);
  src.start(t, rnd(0, 2));
  src.stop(t + dur + 0.02);
}
// ceramica: parziali non armoniche che si spengono in fretta
function clink(t, p, v) {
  [2350, 3720, 5240].forEach((f, i) => tone(sfxG, f * p * rnd(0.985, 1.015), t + i * 0.002, 0.22 - i * 0.06, v * (1 - i * 0.3), 'sine'));
}
// campanello di ottone
function bell(t, v) {
  [2093, 2660, 3530, 4210].forEach((f, i) => tone(sfxG, f * rnd(0.995, 1.005), t, 1 - i * 0.2, v * (1 - i * 0.22), 'sine'));
}
// legno che si chiude
function thud(t, v) {
  const o = AC.createOscillator(),
    gg = AC.createGain();
  o.frequency.setValueAtTime(140, t);
  o.frequency.exponentialRampToValueAtTime(60, t + 0.12);
  gg.gain.setValueAtTime(v, t);
  gg.gain.exponentialRampToValueAtTime(0.001, t + 0.16);
  o.connect(gg).connect(sfxG);
  o.start(t);
  o.stop(t + 0.2);
  noiseHit(t, 'lowpass', 300, v * 0.8, 0.12);
}
