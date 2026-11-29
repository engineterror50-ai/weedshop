// Salvataggio, stato della partita e formule (atmosfera, incassi, prezzi).

const arcDone = id => {
  const a = ARCS.find(x => x.id === id);
  return !!a && (st.story[id] || 0) >= a.ch.length;
};
const arcReq = arc =>
  !arc.req ||
  [].concat(arc.req).every(r => r.split('|').some(x => (x.includes('=') ? arcDone(x.split('=')[0]) && checkFlag(x) : arcDone(x))));
const arcEnd = arc => {
  if (arc.end) {
    const e = Object.entries(arc.end).find(([f]) => checkFlag(f));
    if (e) return e[1];
  }
  return { perk: arc.perk, pt: arc.pt };
};
const KEY = 'weed_pioggia_v2',
  KEY1 = 'weed_pioggia_v1';
const DEF = {
  v: 2,
  mfin: 'acciaio', // macchina del caffè: finitura in uso, finiture comprate, adesivo, adesivi comprati, accessori comprati e nascosti
  mfinOwn: ['acciaio'],
  mdec: '',
  mdecOwn: [],
  macc: [],
  maccOff: [],
  recipes: [], // ricette scoperte nel laboratorio
  neonOwn: [], // insegne al neon comprate e dove sono installate { punto: insegna }
  neonAt: {},
  name: '',
  found: {},
  chalk: '',
  station: 0,
  heard: 1,
  flower: 0,
  rainbow: 0,
  bigMoon: 0,
  midDay: 0,
  rareDay: 0,
  coins: 0,
  hearts: 0,
  space: 1,
  tables: 1,
  chairs: 0,
  decor: 0,
  music: 0,
  neon: 0,
  wifi: 0,
  cat: 0,
  barista: 0,
  waiter: 0,
  cook: 0,
  manager: 0,
  machine: 0,
  menu: 1,
  theme: 'neon',
  themes: ['neon'],
  district: 'centro',
  frStars: 0,
  runEarned: 0,
  story: {},
  rt: {},
  flags: {},
  fdone: [],
  perks: {},
  regs: [],
  rel: {},
  reviews: [],
  log: [],
  day: 1,
  tod: 0,
  wx: 'pioggia',
  wx2: null,
  ev: null,
  evT: 0,
  evDone: 0,
  nwx: null,
  nev: null,
  ds: null,
  quests: [],
  perfect: 0,
  grinder: 0,
  stove: 0,
  cappa: 0, // cappa aspirafumo
  collezione: 0, // vetrina dei bong da collezione
  dispenser: 0, // distributore di cartine e accendini
  semi: 0, // banca dei semi
  lampade: 0, // lampade da coltivazione della serra
  umbr: 0,
  vetrina: 0,
  lav: 0,
  served: 0,
  earned: 0,
  cleaned: 0,
  tapServe: 0,
  specials: 0,
  last: 0,
  ips: 0,
  sound: 1,
  musicOn: 1,
  autoBuy: 1,
  newStory: 0
};
let st = JSON.parse(JSON.stringify(DEF));
function load() {
  // «Ricomincia» ricarica con ?nuova=1: si riparte da zero anche se il browser non ha ancora scritto su disco la cancellazione
  try {
    if (new URLSearchParams(location.search).has('nuova')) {
      [KEY, KEY1, KEY + '_bak'].forEach(k => localStorage.removeItem(k));
      history.replaceState(null, '', location.pathname);
      return;
    }
  } catch (e) {}
  for (const k of [KEY, KEY + '_bak']) {
    try {
      const s = JSON.parse(localStorage.getItem(k));
      if (s && typeof s === 'object' && s.name) {
        st = Object.assign(JSON.parse(JSON.stringify(DEF)), s);
        return;
      }
    } catch (e) {}
  }
  try {
    const o = JSON.parse(localStorage.getItem(KEY1));
    if (o && o.name) {
      ['name', 'coins', 'hearts', 'chairs', 'neon', 'barista', 'waiter', 'machine', 'cat'].forEach(k => {
        if (o[k] != null) st[k] = o[k];
      });
      st.space = clamp(o.space || 1, 1, 4);
      st.tables = clamp(o.tables || 1, 1, st.space * 2);
      st.decor = Math.min(o.decor || 0, 6);
      st.music = Math.min(o.music || 0, 4);
      st.menu = clamp(o.menu || 1, 1, 7);
      st.story = o.story || {};
      st.migrated = 1;
    }
  } catch (e) {}
}
let bakT = 0,
  resetting = false; // dopo «Ricomincia» non si salva più nulla, anche se qualcosa prova a farlo prima del ricaricamento
function save() {
  if (!st.name || resetting) return;
  try {
    st.last = Date.now();
    st.ips = ips();
    const j = JSON.stringify(st);
    localStorage.setItem(KEY, j);
    if (Date.now() - bakT > 120000) {
      bakT = Date.now();
      localStorage.setItem(KEY + '_bak', j);
    }
  } catch (e) {}
}
load();
const TH = () => THEMES[st.theme] || THEMES.neon;
const hour = () => 7 + st.tod * 19;
function nightF() {
  const h = hour();
  if (h < 8) return lerp(0.55, 0, h - 7);
  if (h < 18) return 0;
  if (h < 21) return (h - 18) / 3;
  return 1;
}
const curWx = () => (st.wx2 && st.tod >= 0.5 ? st.wx2 : st.wx);
const rainy = () => {
  const w = curWx();
  return w === 'pioggia' || w === 'temporale';
};
const blackout = () => st.ev === 'blackout' && hour() >= 19.5;
let musicianOn = false,
  hypeT = 0,
  paused = false;
function perkAtm() {
  let a = 0;
  if (st.perks.libro) a += 5;
  if (st.perks.scacchi) a += 3;
  if (st.perks.giovedi) a += 4;
  if (st.perks.valigie) a += 2;
  if (st.perks.veterinaria) a += 6;
  if (st.perks.band) a += 5;
  if (st.perks.cartoline) a += 4;
  if (st.perks.calendario) a += 3;
  if (st.perks.torneo) a += 3;
  if (st.perks.targa) a += 7;
  if (st.perks.cuore) a += 4;
  if (st.perks.festa) a += 6;
  if (st.perks.nozze) a += 5;
  if (st.perks.lezioni) a += 3;
  if (st.perks.club) a += 3;
  if (st.perks.postino) a += 4;
  if (st.perks.seguito) a += 4;
  if (st.perks.davide && !checkFlag('davide=crisi')) a += 3;
  if (st.perks.yusuf) a += 4;
  if (st.perks.alice) a += 4;
  if (st.perks.leo) a += 3;
  if (st.perks.corrado) a += 3;
  if (st.perks.fanzine) a += 3;
  ['campagna', 'orto', 'taxi', 'palco'].forEach(k => st.perks[k] && (a += 4));
  ['cuscini', 'lavagna', 'tatuaggi', 'rampa', 'gemelle', 'papa', 'commissario'].forEach(k => st.perks[k] && (a += 3));
  a += clubAtm(); // la serata di un club
  return a;
}
function machAtm() {
  return (st.mfinOwn || []).length - 1 + (st.mdecOwn || []).length + (st.macc || []).length;
}
function atm() {
  return (
    machAtm() +
    neonAtm() +
    st.chairs * 4 +
    st.decor * 4 +
    st.music * 5 +
    st.cat * 8 +
    Math.min(st.tables, 14) +
    (st.space - 1) * 2 +
    Math.min(15, st.hearts) +
    (st.themes.length - 1) * 2 +
    st.wifi * 2 +
    st.stove * 6 +
    (st.cappa || 0) * 5 +
    (st.collezione || 0) * 4 +
    (st.dispenser || 0) * 2 +
    st.umbr * 2 +
    st.lav * 3 +
    st.vetrina * 2 +
    perkAtm() +
    (blackout() ? 10 : 0) +
    (musicianOn ? 5 : 0) +
    calAtm() // feste
  );
}
function rating() {
  const r = st.reviews;
  if (!r.length) return 3.5;
  let s = 0,
    w = 0;
  for (const x of r) {
    s += x.s * (x.w || 1);
    w += x.w || 1;
  }
  return clamp(s / w + (st.perks.giovedi ? 0.15 : 0) + (st.perks.commissario ? 0.1 : 0), 1, 5);
}
const mult = () => (1 + 0.04 * st.hearts) * (1 + 0.5 * st.frStars);
const tapPow = () => (0.34 + 0.12 * st.machine) * (1 + 0.25 * st.grinder) * (boostT > 0 ? 2 : 1);
const baristaLv = () => st.barista + (st.perks.ruggero ? 1 : 0);
const baristaRate = () => {
  const l = baristaLv();
  return l ? 0.3 * l * (1 + 0.06 * st.machine) : 0;
};
const cookRate = () =>
  st.cook ? 0.4 * st.cook * (st.perks.cucina ? 1.3 : 1) * (st.perks.campagna ? 1.2 : 1) * (1 + 0.25 * (st.lampade || 0)) : 0;
function arrival() {
  let m =
    (1 + 0.18 * st.neon + 0.1 * st.music + 0.03 * Math.min(30, st.hearts) + 0.02 * st.decor + 0.25 * st.frStars) * (0.7 + 0.12 * rating());
  const e = st.ev,
    h = hour();
  if (e === 'festival') m *= 1.6;
  if (e === 'turisti') m *= 1.3;
  if (e === 'innamorati') m *= 1.2;
  if (e === 'openmic' && h >= 20.5) m *= 1.4;
  if (hypeT > 0) m *= 1.5;
  if (st.perks.podcast) m *= 1.08; // gli ascoltatori del podcast di Gianni
  m *= { sereno: 1.05, nuvoloso: 1, pioggia: 1.1, temporale: 0.8, nebbia: 0.9, neve: 0.95 }[curWx()] || 1;
  m *= h < 8.5 ? 0.75 : h > 24.5 ? 0.6 : 1;
  if (st.perks.kenjiShop && h >= 19) m *= 1.25;
  if (st.served < 60) m *= 1.5; // i primi clienti arrivano più spesso: l'inizio non deve essere lento
  return 5.5 / rushArrival(m);
}
const availMenu = () =>
  MENU.slice(0, st.menu)
    .filter(it => it.s !== 'k' || st.cook > 0)
    .concat(RICETTE.filter(r => (st.recipes || []).includes(r.id)));
const itemOf = id => MENU.find(m => m.id === id) || RICETTE.find(m => m.id === id);
const dailyItem = () => {
  const m = availMenu();
  return st.lav && m.length > 1 ? m[(st.day * 7 + 3) % m.length] : null;
};
const priceOf = it => {
  const d = dailyItem();
  return Math.round(
    it.p *
      mult() *
      (it.id === 'ramen' && st.perks.ramen ? 1.5 : 1) *
      (it.s === 'v' ? 1 + 0.15 * st.vetrina : 1) *
      (it.s === 'v' && st.perks.furgone ? 1.2 : 1) *
      (it.s === 'k' ? 1 + 0.2 * (st.lampade || 0) : 1) *
      (st.collezione && (it.i === 'bong' || it.i === 'vape') ? 1.15 : 1) *
      (FUMABILI.includes(it.i) ? 1 + 0.1 * (st.semi || 0) : 1) *
      (d && d.id === it.id ? 1.6 : 1) *
      (st.perks.alleanza ? 1.1 : 1)
  );
};
function ips() {
  const cut = T - 40;
  while (earnLog.length && earnLog[0][0] < cut) earnLog.shift();
  const s = earnLog.reduce((a, e) => a + e[1], 0);
  return started && T > 15 ? s / Math.min(40, T) : st.ips || 0;
}
// chi ha in mano qualcosa da fumare (canne, bong, vaporizzate)
// le varietà: canne con il filtro del loro colore (jp* = riserve premium, con il sigillo dorato)
const STRAIN_COL = {
  jlemon: '#ffd166',
  jwhite: '#f4f1de',
  jwed: '#ff9fc8',
  jtang: '#ff9f43',
  jskunk: '#9ad08a',
  jp1: '#c77dff',
  jp2: '#8e5ea2',
  jp3: '#ffb347'
};
const FUMABILI = ['joint', 'bong', 'vape'].concat(Object.keys(STRAIN_COL));
// chi ha preso da mangiare o da bere spesso si accende lo stesso una canna (tranne i personaggi delle storie)
const fuma = c => {
  const it = c && c.order && itemOf(c.order.id);
  if (!it) return false;
  if (FUMABILI.includes(it.i)) return true;
  if (c.fA == null) c.fA = !(c.reg && c.reg.key) && !c.tut && Math.random() < 0.5 ? 1 : 0;
  return !!c.fA;
};
// mette il nome di quello che si ordina al posto di {item}, con articoli e aggettivi giusti
// (le frasi sono scritte al maschile: «il {item} è caldo» → «la canna è calda», «i pancake sono caldi»)
const ITEM_ART = {
  il: ['la', 'i'],
  un: ['una', 'dei'],
  'un altro': ['un’altra', 'altri'],
  del: ['della', 'dei'],
  al: ['alla', 'ai'],
  nel: ['nella', 'nei'],
  col: ['con la', 'coi'],
  sul: ['sulla', 'sui'],
  dal: ['dalla', 'dai'],
  mio: ['mia', 'miei'],
  tuo: ['tua', 'tuoi'],
  suo: ['sua', 'suoi'],
  nostro: ['nostra', 'nostri'],
  vostro: ['vostra', 'vostri'],
  altro: ['altra', 'altri'],
  primo: ['prima', 'primi'],
  solito: ['solita', 'soliti'],
  questo: ['questa', 'questi'],
  quel: ['quella', 'quei'],
  buon: ['buona', 'buoni'],
  nuovo: ['nuova', 'nuovi']
};
const ITEM_AGG = ['caldo', 'carico', 'pronto', 'perfetto', 'buono', 'freddo', 'ottimo', 'buonissimo', 'speciale'];
function conItem(t, it) {
  const n = (it && it.n) || 'canna',
    g = !it || it.a === 'Una' ? 1 : it.a === 'Dei' ? 2 : 0;
  t = String(t);
  if (!g) return t.replace(/\{item\}/g, n);
  t = t.replace(
    /(^|[^\wàèéìòù])(un altro|il|un|del|al|nel|col|sul|dal|mio|tuo|suo|nostro|vostro|altro|primo|solito|questo|quel|buon|nuovo) \{item\}/gi,
    (m, pre, a) => {
      let r = ITEM_ART[a.toLowerCase()][g - 1];
      if (a[0] !== a[0].toLowerCase()) r = r[0].toUpperCase() + r.slice(1);
      return pre + r + ' {item}';
    }
  );
  // gli aggettivi subito dopo (anche con «è», «era», «sembra» in mezzo)
  t = t.replace(/\{item\}((?: (?:è|era|sembra|sono))?(?: più| meno)? )(\w+)/g, (m, mid, w) => {
    if (!ITEM_AGG.includes(w)) return m;
    if (g === 2) mid = mid.replace(/ (è|era|sembra) /, (x, v) => ' ' + { è: 'sono', era: 'erano', sembra: 'sembrano' }[v] + ' ');
    return '{item}' + mid + (g === 1 ? w.replace(/o$/, 'a') : w.replace(/o$/, 'i').replace(/e$/, 'i'));
  });
  return t.replace(/\{item\}/g, n);
}
// cosa sta fumando: 'canna', 'bong', 'vapo' (o niente)
const fumoKind = c => {
  if (!fuma(c)) return '';
  const it = itemOf(c.order.id);
  return it.i === 'bong' ? 'bong' : it.i === 'vape' ? 'vapo' : 'canna';
};
