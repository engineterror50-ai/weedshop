// Menu, stili del locale, quartieri, meteo, eventi, arredi, richieste speciali, radio e minigiochi.

const MENU = [
  { id: 'caffe', n: 'Critical della casa', a: 'Una', p: 3, c: 0, s: 'm', t: 1, i: 'joint' },
  { id: 'capp', n: 'Lemon Haze', a: 'Una', p: 5, c: 50, s: 'm', t: 1.1, i: 'jlemon', pr: { m: 2.2 } },
  { id: 'corn', n: 'brownie alla cannabis', a: 'Un', p: 6, c: 150, s: 'v', t: 0.6, i: 'brownie', pr: { m: 2.5 } },
  // per chi guida o non fuma: in ogni coffeeshop c'è qualcosa senza THC (la ordinano Gaia, Bastiano, Aurelio, Mira…)
  { id: 'matcha', n: 'tisana della casa', a: 'Una', p: 8, c: 400, s: 'b', t: 1.2, i: 'teacup' },
  { id: 'iced', n: 'Milkshake Herbs', a: 'Un', p: 9, c: 900, s: 'b', t: 1.1, i: 'milkshake', pr: { sun: 3, rain: 0.3, snow: 0.1 } },
  { id: 'cake', n: 'space cake', a: 'Una', p: 14, c: 2000, s: 'v', t: 0.7, i: 'cake', pr: { a: 1.8 } },
  { id: 'choc', n: 'White Widow', a: 'Una', p: 15, c: 4000, s: 'm', t: 1.2, i: 'jwhite', pr: { rain: 2, snow: 3.5 } },
  { id: 'toast', n: 'Wedding Cake della serra', a: 'Una', p: 17, c: 7000, s: 'k', t: 1.6, i: 'jwed', pr: { a: 2 } },
  { id: 'smooth', n: 'Donut Hash', a: 'Un', p: 19, c: 12000, s: 'v', t: 0.8, i: 'donut', pr: { n: 1.8 } },
  { id: 'pancake', n: 'Tangie della serra', a: 'Una', p: 22, c: 20000, s: 'k', t: 1.7, i: 'jtang', pr: { sun: 2.5 } },
  { id: 'bubble', n: 'bong di Blueberry', a: 'Un', p: 25, c: 32000, s: 'b', t: 1.3, i: 'bong' },
  { id: 'tira', n: 'Lemon Pie', a: 'Una', p: 29, c: 50000, s: 'v', t: 0.7, i: 'pie', pr: { sun: 1.6 } },
  { id: 'ramen', n: 'Skunk di mezzanotte', a: 'Una', p: 46, c: 90000, s: 'k', t: 2, i: 'jskunk', pr: { n: 3.5, early: 0.1 } },
  { id: 'affo', n: 'Orange Bud al vapo', a: 'Una', p: 38, c: 150000, s: 'm', t: 1.2, i: 'vape', pr: { sun: 1.8 } },
  // le riserve premium: piccole farm artigianali, barattolo di vetro e sigillo dorato
  { id: 'prem1', n: 'Gelato #33 di Nebbia Farms', a: 'Una', p: 64, c: 320000, s: 'm', t: 1.3, i: 'jp1', pr: { a: 1.6 } },
  { id: 'prem2', n: 'Purple Punch di Lupo Selvatico', a: 'Una', p: 92, c: 800000, s: 'm', t: 1.4, i: 'jp2', pr: { n: 2 } },
  { id: 'prem3', n: 'Mimosa Reserve di Tetti Verdi Co.', a: 'Una', p: 135, c: 2000000, s: 'm', t: 1.5, i: 'jp3', pr: { m: 1.8, sun: 1.5 } }
];
const THEMES = {
  neon: {
    n: 'Serra al neon',
    c: 0,
    wall: '#1c2a26',
    str: '#203230',
    wai: '#1d2e28',
    trim: '#3f6a52',
    f1: '#2a2420',
    f2: '#221c1a',
    ft: 'p',
    wd: '#6a4a32',
    wt: '#94684a',
    cn: '#1d3a2e',
    ct: '#7bd389',
    lamp: '#c77dff',
    acc: '#7bd389'
  },
  bosco: {
    n: 'Capanna nel bosco',
    c: 2500,
    wall: '#3d2b1f',
    str: '#45311f',
    wai: '#2f4a2a',
    trim: '#7a5530',
    f1: '#6b4a2e',
    f2: '#5a3d25',
    ft: 'p',
    wd: '#8a5a32',
    wt: '#b07a45',
    cn: '#3a2a1a',
    ct: '#9ad08a',
    lamp: '#e0a84a',
    acc: '#7bd389'
  },
  sakura: {
    n: 'Giardino zen',
    c: 9000,
    wall: '#e3d0bc',
    str: '#dbc6b0',
    wai: '#4a6a4a',
    trim: '#a8604a',
    f1: '#c9b07a',
    f2: '#9e8550',
    ft: 't',
    wd: '#5a3a2a',
    wt: '#7a503a',
    cn: '#3a5a3a',
    ct: '#d9b48a',
    lamp: '#fff2dc',
    acc: '#ff9fc8'
  },
  retro: {
    n: "Psichedelico anni '70",
    c: 25000,
    wall: '#5a2a6a',
    str: '#6a3070',
    wai: '#e8833a',
    trim: '#ffd166',
    f1: '#3a2a1a',
    f2: '#e8833a',
    ft: 'c',
    wd: '#c8783a',
    wt: '#ffd166',
    cn: '#2a6a5a',
    ct: '#ff6fb5',
    lamp: '#ff9f43',
    acc: '#ff6fb5'
  },
  reggae: {
    n: 'Reggae',
    c: 15000,
    wall: '#2a1f14',
    str: '#33261a',
    wai: '#1f4a2a',
    trim: '#e63946',
    f1: '#3a2a1a',
    f2: '#2e2014',
    ft: 'p',
    wd: '#8a5a32',
    wt: '#b07a45',
    cn: '#1f4a2a',
    ct: '#ffd166',
    lamp: '#ffd166',
    acc: '#2ec46b'
  },
  amsterdam: {
    n: 'Coffeeshop di Amsterdam',
    c: 40000,
    wall: '#3a2420',
    str: '#432a24',
    wai: '#1f3a4a',
    trim: '#e8833a',
    f1: '#4a3a2a',
    f2: '#3a2c20',
    ft: 'c',
    wd: '#6a4a32',
    wt: '#94684a',
    cn: '#1f3a4a',
    ct: '#e8833a',
    lamp: '#ffcf8a',
    acc: '#e8833a'
  },
  jungla: {
    n: 'Giungla verde',
    c: 80000,
    wall: '#163024',
    str: '#1a382a',
    wai: '#24402c',
    trim: '#5cc07a',
    f1: '#2a3a24',
    f2: '#22301e',
    ft: 't',
    wd: '#6a4a2a',
    wt: '#8a6a3a',
    cn: '#24402c',
    ct: '#a8e08a',
    lamp: '#d6ffb0',
    acc: '#a8e08a'
  },
  natale: {
    n: 'Natale in serra',
    c: 60000,
    wall: '#5a1e24',
    str: '#621f27',
    wai: '#2c4a33',
    trim: '#d9b441',
    f1: '#5e3a26',
    f2: '#4e2f1e',
    ft: 'p',
    wd: '#8a5a32',
    wt: '#b07a45',
    cn: '#2c4a33',
    ct: '#d9b441',
    lamp: '#ffcf6a',
    acc: '#2ec46b'
  }
};
const DIST = {
  centro: { n: 'Centro al neon', d: 'Grattacieli, insegne e pioggia' },
  porto: { n: 'Porto vecchio', d: 'Nebbia, barche e un faro' },
  montagna: { n: 'Borgo di montagna', d: 'Neve, baite e camini accesi' },
  spiaggia: { n: 'Lungomare', d: 'Tramonti, palme e salsedine' }
};
const WXW = {
  centro: { sereno: 3, nuvoloso: 2, pioggia: 4, temporale: 1.2, nebbia: 1, neve: 0.6 },
  porto: { sereno: 3, nuvoloso: 2, pioggia: 3, temporale: 1.5, nebbia: 2.5, neve: 0.3 },
  montagna: { sereno: 3, nuvoloso: 2, pioggia: 1.5, temporale: 0.8, nebbia: 1.5, neve: 4 },
  spiaggia: { sereno: 6, nuvoloso: 2, pioggia: 1.5, temporale: 1, nebbia: 0.5, neve: 0 }
};
const WXN = { sereno: 'Sereno', nuvoloso: 'Nuvoloso', pioggia: 'Pioggia', temporale: 'Temporale', nebbia: 'Nebbia', neve: 'Neve' };
const EVENTS = {
  festival: { n: 'Festival in città', d: 'Molti più clienti oggi' },
  studenti: { n: 'Fine della sessione d’esami', d: 'Arrivano tantissimi universitari a festeggiare' },
  critico: { n: 'Visita del critico', d: 'Oggi passa il critico di una rivista sulla canapa: trattalo bene!' },
  blackout: { n: 'Blackout serale', d: 'Dalle 19:30 solo candele (+10 Atmosfera)' },
  turisti: { n: 'Pullman di turisti', d: 'Turisti curiosi e mance generose' },
  concerto: { n: 'Notte reggae', d: 'Musicisti di strada passano a suonare' },
  innamorati: { n: 'Festa degli innamorati', d: 'Coppie ovunque' },
  openmic: { n: 'Microfono aperto', d: 'Tonio rappa e fa ridere dalle 20:30' }
};
const CHAIRN = [
  'Pouf di stoffa',
  'Cuscinoni a terra',
  'Poltroncine morbide',
  'Divanetti',
  'Divani di velluto',
  'Poltrone a sacco giganti',
  'Troni del relax'
];
const DECN = [
  'Piante di canapa',
  'Lucine colorate',
  'Tappeto persiano',
  'Pacchetti di cartine',
  'Poster e arazzi',
  'Lanterne di carta',
  'Jukebox reggae',
  'Lampada lava'
];
const SUGG = [
  'Fumo sotto la pioggia',
  'Neon Leaf',
  'Il Gatto Nero',
  'Lofi Haze',
  'Foglia di Luna',
  'Mezzanotte & Fumo',
  'Pioggia Verde',
  'La Nuvola',
  'Foglia Felice',
  'La Tana'
];
const REQS = [
  {
    k: 'fretta',
    t: 'Da portar via!',
    w: 3,
    ok: c => true,
    lines: ['Passo al volo, stasera sono di corsa!', 'Sono in ritardo pazzesco. Mi salvi?', 'Ho dieci minuti di pausa. Ce la facciamo?']
  },
  {
    k: 'doppio',
    t: 'Bella carica',
    w: 2,
    ok: c => c.order.s === 'm' && c.order.i !== 'vape',
    lines: ['Oggi è stata lunga: fammela bella carica.', 'È una di quelle giornate.']
  },
  {
    k: 'schiuma',
    t: 'Temperatura giusta',
    w: 2,
    mg: 'monta',
    ok: c => c.order.i === 'vape',
    lines: ['Me la scaldi nel vaporizzatore? Né troppo né poco.', 'La voglio alla temperatura giusta, mi raccomando!']
  },
  {
    k: 'forma',
    t: 'Disegno col fumo',
    w: 1.6,
    mg: 'mano',
    ok: c => ['capp', 'choc', 'prem1', 'prem2', 'prem3'].includes(c.order.id),
    lines: ['Mi disegni {forma} col fumo?', 'Col fumo vorrei {forma}. Si può?', 'È per una persona speciale: mi fai {forma} di fumo?']
  },
  {
    k: 'dedica',
    t: 'Girata a regola d’arte',
    w: 1.5,
    mg: 'latte',
    ok: c => c.order.s === 'm' && c.order.i !== 'vape',
    lines: ['Me la giri tu, bella chiusa? È per una persona speciale.', 'È il mio compleanno... me la giri come si deve?']
  },
  {
    k: 'crema',
    t: 'Tiraggio perfetto',
    w: 1.5,
    mg: 'monta',
    ok: c => c.order.s === 'm',
    lines: ['La voglio che tiri perfetta, né troppo stretta né troppo larga.', 'Sono di Amsterdam. Non deludermi.']
  },
  {
    k: 'cotto',
    t: 'Cima perfetta',
    w: 2,
    mg: 'padella',
    ok: c => c.order.s === 'k',
    lines: ['Me la scegli tu, la cima? Bella resinosa.', 'Voglio quella più profumata della serra.']
  },
  {
    k: 'sorpresa',
    t: 'Sorprendimi',
    w: 2,
    mg: 'vetrina',
    ok: c => c.order.s === 'v',
    lines: ['E aggiungi tre dolcetti misti per gli amici. Scegli tu!', 'E un piattino di dolci a sorpresa: ho la fame chimica.']
  },
  {
    k: 'fresco',
    t: 'Bello freddo',
    w: 2,
    mg: 'shaker',
    ok: c => ['milkshake', 'bong'].includes(c.order.i),
    lines: ['Bello freddo, per favore: ho la bocca impastata.', 'Con tanto ghiaccio, ho la bocca secca.']
  }
];
// Le stazioni del giradischi e del jukebox. I brani sono originali: il gioco li suona da solo, nota per nota.
// stile: lofi, reggae (one drop e accordi in levare), rap (boom bap), dub (basso e eco), jazz.
// prog: un accordo per battuta, [nota midi della radice, tipo] (m minore, M maggiore, m7, M7, 7).
const STATIONS = [
  {
    n: 'Lofi sotto la pioggia',
    stile: 'lofi',
    songs: [
      {
        t: 'Gocce sul vetro',
        bpm: 84,
        prog: [
          [48, 'M7'],
          [45, 'm7'],
          [50, 'm7'],
          [43, '7']
        ]
      },
      {
        t: 'Nuvola verde',
        bpm: 80,
        prog: [
          [53, 'M7'],
          [52, 'm7'],
          [50, 'm7'],
          [48, 'M7']
        ]
      },
      {
        t: 'Ore 2:47',
        bpm: 76,
        prog: [
          [50, 'm7'],
          [43, '7'],
          [48, 'M7'],
          [45, 'm7']
        ]
      },
      {
        t: 'Ombrelli gialli',
        bpm: 88,
        prog: [
          [45, 'm7'],
          [50, 'm7'],
          [43, '7'],
          [48, 'M7']
        ]
      }
    ]
  },
  {
    n: 'Radio Reggae',
    stile: 'reggae',
    songs: [
      {
        t: 'Fumo in levare',
        bpm: 76,
        prog: [
          [57, 'm'],
          [57, 'm'],
          [62, 'M'],
          [62, 'M']
        ]
      },
      {
        t: 'Kingston sotto la pioggia',
        bpm: 80,
        prog: [
          [48, 'M'],
          [53, 'M'],
          [55, 'M'],
          [53, 'M']
        ]
      },
      {
        t: 'Erba di montagna',
        bpm: 72,
        prog: [
          [55, 'm'],
          [48, 'm'],
          [55, 'm'],
          [50, '7']
        ]
      },
      {
        t: 'Respira piano',
        bpm: 78,
        prog: [
          [52, 'm'],
          [57, 'm'],
          [50, 'M'],
          [55, 'M']
        ]
      }
    ]
  },
  {
    n: 'Rap del divanetto',
    stile: 'rap',
    songs: [
      {
        t: 'Turno di notte',
        bpm: 88,
        prog: [
          [57, 'm7'],
          [50, 'm7'],
          [52, 'm7'],
          [57, 'm7']
        ]
      },
      {
        t: 'Fame chimica',
        bpm: 92,
        prog: [
          [53, 'M7'],
          [52, 'm7'],
          [50, 'm7'],
          [48, 'M7']
        ]
      },
      {
        t: 'Cartine lunghe',
        bpm: 85,
        prog: [
          [48, 'm7'],
          [53, 'm7'],
          [55, 'm7'],
          [53, 'm7']
        ]
      },
      {
        t: 'Occhi rossi',
        bpm: 90,
        prog: [
          [51, 'M7'],
          [50, 'm7'],
          [48, 'm7'],
          [46, '7']
        ]
      }
    ]
  },
  {
    n: 'Dub notturno',
    stile: 'dub',
    songs: [
      {
        t: 'Eco nella serra',
        bpm: 70,
        prog: [
          [57, 'm'],
          [57, 'm'],
          [55, 'M'],
          [55, 'M']
        ]
      },
      {
        t: 'Basso viola',
        bpm: 68,
        prog: [
          [50, 'm'],
          [50, 'm'],
          [48, 'M'],
          [57, 'm']
        ]
      },
      {
        t: 'Nuvola 420',
        bpm: 72,
        prog: [
          [52, 'm'],
          [48, 'M'],
          [52, 'm'],
          [50, 'M']
        ]
      }
    ]
  },
  {
    n: 'Jazz di mezzanotte',
    stile: 'jazz',
    songs: [
      {
        t: 'Blue haze',
        bpm: 100,
        prog: [
          [50, 'm7'],
          [43, '7'],
          [48, 'M7'],
          [48, 'M7']
        ]
      },
      {
        t: 'Fumo e velluto',
        bpm: 92,
        prog: [
          [53, 'M7'],
          [50, 'm7'],
          [52, 'm7'],
          [45, '7']
        ]
      },
      {
        t: 'Il sassofono del vicino',
        bpm: 104,
        prog: [
          [45, 'm7'],
          [50, '7'],
          [43, 'M7'],
          [48, 'M7']
        ]
      }
    ]
  }
];
const MGI = {
  mano: { t: 'Disegna col fumo', x: 'Disegna col dito la forma che vedi con una nuvola di fumo, poi tocca «Fatto!».', b: 'Fatto!' },
  latte: { t: 'Gira la canna', x: 'Tocca quando la lancetta è nel verde: dosa, gira e chiudi.', b: 'Gira!' },
  monta: { t: 'Scalda il vaporizzatore', x: 'Tieni premuto per scaldare, lascia quando è nel verde. Tre tirate.', b: 'Tieni premuto' },
  padella: { t: 'Essicca le cime', x: 'Tocca quando la cima è pronta: né umida né troppo secca. Tre cime.', b: 'Raccogli!' },
  shaker: { t: 'Shakera!', x: 'Tocca velocissimo per riempire, ma quando scade il tempo devi essere nel verde.', b: 'Shake!' },
  vetrina: { t: 'Dalla vetrina', x: "Guarda bene l'ordine dei dolci: poi toccali nella stessa sequenza.", b: '' }
};
const MGEND = {
  mano: ['Diciamo che è... arte moderna.', 'Si riconosce! Mancia extra.', 'Un capolavoro di fumo! Mancia tripla.'],
  latte: ['Un po’ storta, con un grumo... pazienza.', 'Bella dritta. Mancia extra.', 'Chiusa da dio, un cannone perfetto! Mancia tripla.'],
  monta: ['Un po’ troppo calda... pazienza.', 'Quasi perfetta. Mancia extra.', 'Temperatura perfetta! Mancia tripla.'],
  padella: ['Un po’ troppo secca... si fuma lo stesso.', 'Ben essiccata. Mancia extra.', 'Cima perfetta, profumatissima! Mancia tripla.'],
  shaker: ['Troppo poco... o troppo!', 'Bello cremoso. Mancia extra.', 'Consistenza perfetta! Mancia tripla.'],
  vetrina: ['Hai sbagliato dolce...', 'Quasi tutto giusto. Mancia extra.', 'Memoria perfetta! Mancia tripla.']
};
const SWEETS = [
  ['croissant', 'Brownie'],
  ['cake', 'Space cake'],
  ['donut', 'Ciambella'],
  ['muffin', 'Muffin'],
  ['cookie', 'Biscotto']
].map(([k, n]) => [pxSvg(PXS[k].r, PXS[k].p), n]);

// Personalizzazione del vaporizzatore del bancone (scheda Stili). Ogni oggetto comprato dà +1 Atmosfera.
// fin: finiture (una alla volta) con colori corpo/ombra/riflesso; dec: adesivi (uno alla volta); acc: accessori (si possono avere tutti)
const MACH = {
  fin: [
    { id: 'acciaio', n: 'Acciaio', c: 0, b: '#8a8fa8', d: '#5a5f78', t: '#cfd3e6' },
    { id: 'rame', n: 'Rame', c: 800, b: '#c87a4a', d: '#8a4a2a', t: '#ffd0a0' },
    { id: 'rosa', n: 'Rosa pastello', c: 2500, b: '#f4a0c0', d: '#c06a8a', t: '#fff0f6' },
    { id: 'menta', n: 'Verde menta', c: 6000, b: '#8ad8c0', d: '#4a9a8a', t: '#e8fff8' },
    { id: 'nera', n: 'Nera opaca', c: 12000, b: '#3a3842', d: '#1e1c24', t: '#8a8fa8' },
    { id: 'canapa', n: 'Verde canapa', c: 18000, b: '#3f9a5c', d: '#2a6a3a', t: '#a8e08a' },
    { id: 'haze', n: 'Purple Haze', c: 26000, b: '#8e5ea2', d: '#5a3a6a', t: '#e0c0ff' },
    { id: 'oro', n: 'Oro', c: 40000, b: '#d9b441', d: '#a8822a', t: '#fff3c4' }
  ],
  dec: [
    { id: 'cuore', n: 'Adesivo a cuore', c: 300 },
    { id: 'stella', n: 'Adesivo a stella', c: 600 },
    { id: 'gatto', n: 'Adesivo col gatto', c: 1200 },
    { id: 'fulmine', n: 'Fulmine al neon', c: 3000 },
    { id: 'foglia', n: 'Adesivo con la foglia', c: 4000 },
    { id: 'pace', n: 'Simbolo della pace', c: 5000 },
    { id: 'alieno', n: 'Alieno sorridente', c: 7000 }
  ],
  acc: [
    { id: 'tazze', n: 'Barattoli delle varietà', d: 'Tre barattoli di vetro con le varietà del giorno sopra il vaporizzatore', c: 400 },
    { id: 'lattiera', n: 'Grinder', d: 'Un grinder di metallo accanto al vaporizzatore', c: 900 },
    { id: 'piantina', n: 'Piantina', d: "Un vasetto con una piantina di canapa, per un po' di verde", c: 1500 },
    { id: 'manometro', n: 'Termometro', d: 'Il termometro della temperatura, con la lancetta che balla', c: 2500 },
    { id: 'lucine', n: 'Lucine', d: 'Un filo di lucine colorate sopra il vaporizzatore', c: 5000 },
    { id: 'insegna', n: 'Insegna «Relax»', d: 'Una piccola insegna al neon sopra il vaporizzatore', c: 9000 },
    { id: 'bong', n: 'Bong di vetro', d: 'Un bong colorato accanto al vaporizzatore, con le bolle', c: 12000 },
    { id: 'lava', n: 'Mini lampada lava', d: 'Una lampadina lava sul bancone, con le bolle che salgono piano', c: 16000 }
  ]
};

// Insegne al neon da parete (scheda Stili). '#' colore principale, '+' secondo colore.
// Le scritte usano un carattere in pixel 3x5 (NEONFONT). Si installano in punti fissi dei muri (vedi wallSlots).
const NEONS = [
  { id: 'cuore', n: 'Cuore', c: 500, col: '#ff4fa3', r: ['.##.##.', '#######', '#######', '.#####.', '..###..', '...#...'] },
  {
    id: 'tazzina',
    n: 'Foglia',
    c: 800,
    col: '#7bd389',
    col2: '#ffffff',
    r: ['...#...', '...#...', '#..#..#', '.#.#.#.', '..###..', '##.#.##', '.##+##.', '...+...']
  },
  {
    id: 'ciambella',
    n: 'Canna',
    c: 1200,
    col: '#ffffff',
    col2: '#ff9f43',
    r: ['......#.', '.....#..', '......#.', '........', '#######+', '#######+']
  },
  { id: 'stella', n: 'Stella', c: 1500, col: '#ffd166', r: ['...#...', '...#...', '#######', '.#####.', '..###..', '.##.##.', '##...##'] },
  {
    id: 'luna',
    n: 'Luna',
    c: 2000,
    col: '#c8b6ff',
    col2: '#ffd166',
    r: ['..###..+', '.##....', '##......', '##..+...', '##......', '.##....', '..###...']
  },
  { id: 'nota', n: 'Nota musicale', c: 2500, col: '#ff9f43', r: ['..####', '..#..#', '..#..#', '..#..#', '###.##', '###.##'] },
  {
    id: 'gatto',
    n: 'Gatto',
    c: 3500,
    col: '#ff9f43',
    col2: '#4ff0ff',
    r: ['#.....#', '##...##', '#######', '#.+.+.#', '#..#..#', '.#####.']
  },
  { id: 'fulmine', n: 'Fulmine', c: 4000, col: '#ffd166', r: ['..###', '.##..', '####.', '..##.', '.##..', '##...', '#....'] },
  {
    id: 'cactus',
    n: 'Simbolo della pace',
    c: 5000,
    col: '#ffd166',
    r: ['..###..', '.#.#.#.', '#..#..#', '#.###.#', '##.#.##', '.#.#.#.', '..###..']
  },
  {
    id: 'alieno',
    n: 'Alieno',
    c: 5500,
    col: '#7bd389',
    col2: '#1b1420',
    r: ['..#####..', '.#######.', '##+###+##', '#++###++#', '.#######.', '..#####..', '...#.#...']
  },
  {
    id: 'bong',
    n: 'Bong',
    c: 7000,
    col: '#4ff0ff',
    col2: '#ff9f43',
    r: ['...#...', '...#...', '...#.+.', '...##..', '..###..', '.#####.', '.#####.', '..###..']
  },
  { id: 'w_caffe', n: 'Scritta «ERBA»', c: 6000, col: '#7bd389', word: 'ERBA' },
  { id: 'w_fumo', n: 'Scritta «FUMO»', c: 9000, col: '#c77dff', word: 'FUMO' },
  { id: 'w_high', n: 'Scritta «HIGH»', c: 14000, col: '#ffd166', word: 'HIGH' },
  { id: 'w_amore', n: 'Scritta «CHILL»', c: 8000, col: '#4ff0ff', word: 'CHILL' },
  { id: 'w_notte', n: 'Scritta «420»', c: 10000, col: '#7bd389', word: '420' },
  { id: 'w_piove', n: 'Scritta «PIOVE»', c: 12000, col: '#8ab8ff', word: 'PIOVE' },
  { id: 'w_ciao', n: 'Scritta «RELAX»', c: 15000, col: '#ff6fa0', word: 'RELAX' }
];
const NEONFONT = {
  A: ['###', '#.#', '###', '#.#', '#.#'],
  B: ['##.', '#.#', '##.', '#.#', '##.'],
  C: ['###', '#..', '#..', '#..', '###'],
  E: ['###', '#..', '##.', '#..', '###'],
  H: ['#.#', '#.#', '###', '#.#', '#.#'],
  G: ['###', '#..', '#.#', '#.#', '###'],
  U: ['#.#', '#.#', '#.#', '#.#', '###'],
  L: ['#..', '#..', '#..', '#..', '###'],
  X: ['#.#', '#.#', '.#.', '#.#', '#.#'],
  4: ['#.#', '#.#', '###', '..#', '..#'],
  2: ['###', '..#', '###', '#..', '###'],
  0: ['###', '#.#', '#.#', '#.#', '###'],
  È: ['.#.', '###', '#..', '##.', '###'],
  F: ['###', '#..', '##.', '#..', '#..'],
  I: ['#', '#', '#', '#', '#'],
  M: ['#...#', '##.##', '#.#.#', '#...#', '#...#'],
  N: ['#..#', '##.#', '#.##', '#..#', '#..#'],
  O: ['###', '#.#', '#.#', '#.#', '###'],
  P: ['###', '#.#', '###', '#..', '#..'],
  R: ['##.', '#.#', '##.', '#.#', '#.#'],
  T: ['###', '.#.', '.#.', '.#.', '.#.'],
  V: ['#.#', '#.#', '#.#', '#.#', '.#.']
};

// Forme da disegnare col fumo: tratti in coordinate 0..1 (il centro è 0.5, 0.5)
const SHAPEN = {
  cuore: 'un cuore',
  foglia: 'una foglia',
  stella: 'una stella',
  sole: 'un sole',
  gatto: 'un gatto',
  spirale: 'una spirale'
};
const SHAPES = {
  cuore: () => [
    Array.from({ length: 41 }, (_, i) => {
      const t = (i / 40) * Math.PI * 2;
      return [
        0.5 + (16 * Math.sin(t) ** 3) / 48,
        0.47 - (13 * Math.cos(t) - 5 * Math.cos(2 * t) - 2 * Math.cos(3 * t) - Math.cos(4 * t)) / 48
      ];
    })
  ],
  foglia: () => [
    [
      [0.5, 0.2],
      [0.5, 0.82]
    ],
    ...[0.3, 0.42, 0.54, 0.66].map(y => [
      [0.5 - 0.22 + y * 0.12, y - 0.08],
      [0.5, y + 0.04],
      [0.5 + 0.22 - y * 0.12, y - 0.08]
    ])
  ],
  stella: () => [
    Array.from({ length: 11 }, (_, i) => {
      const a = -Math.PI / 2 + (i * Math.PI) / 5,
        r = i % 2 ? 0.14 : 0.32;
      return [0.5 + Math.cos(a) * r, 0.52 + Math.sin(a) * r];
    })
  ],
  sole: () => [
    Array.from({ length: 21 }, (_, i) => [0.5 + Math.cos((i / 20) * Math.PI * 2) * 0.13, 0.5 + Math.sin((i / 20) * Math.PI * 2) * 0.13]),
    ...Array.from({ length: 8 }, (_, i) => {
      const a = (i / 8) * Math.PI * 2;
      return [
        [0.5 + Math.cos(a) * 0.2, 0.5 + Math.sin(a) * 0.2],
        [0.5 + Math.cos(a) * 0.32, 0.5 + Math.sin(a) * 0.32]
      ];
    })
  ],
  gatto: () => [
    Array.from({ length: 25 }, (_, i) => [0.5 + Math.cos((i / 24) * Math.PI * 2) * 0.22, 0.55 + Math.sin((i / 24) * Math.PI * 2) * 0.19]),
    [
      [0.32, 0.43],
      [0.3, 0.22],
      [0.43, 0.37]
    ],
    [
      [0.68, 0.43],
      [0.7, 0.22],
      [0.57, 0.37]
    ]
  ],
  spirale: () => [
    Array.from({ length: 50 }, (_, i) => [0.5 + Math.cos(i * 0.36) * (0.02 + i * 0.0062), 0.5 + Math.sin(i * 0.36) * (0.02 + i * 0.0062)])
  ]
};

// Cucina degli edibili (scheda Menu): combini fino a tre ingredienti; se la ricetta è giusta, entra nel menu
// e i clienti la ordinano. h è l'indizio che dà l'ingrediente quando manca. (Gli id degli ingredienti restano
// quelli del vecchio laboratorio, per i salvataggi: caffe = burro di canapa, cannella = hash, ghiaccio = farina,
// arancia = limone, matcha = fragola.)
const INGR = {
  caffe: {
    n: 'Burro di canapa',
    h: 'di burroso',
    p: { a: '#e8d870', b: '#7bd389', c: '#c9b040' },
    r: ['..b...', '.bbb..', 'aaaaaa', 'aaaaac', 'aaaaac', 'cccccc']
  },
  latte: { n: 'Latte', h: 'di morbido', p: { a: '#f4f1de', b: '#8ab8ff' }, r: ['..bb..', '.aaaa.', '.aaaa.', '.aaaa.', '.aaaa.'] },
  cioccolato: {
    n: 'Cioccolato',
    h: 'di dolce e scuro',
    p: { a: '#5a2a18', b: '#8a4a2a' },
    r: ['aabbaa', 'aabbaa', 'bbbbbb', 'aabbaa', 'aabbaa']
  },
  cannella: {
    n: 'Hash',
    h: 'di resinoso',
    p: { a: '#6a4a28', b: '#9a7040', c: '#3a2818' },
    r: ['.aaaa.', 'abaaba', 'aaaaaa', 'aabaac', '.cccc.']
  },
  vaniglia: { n: 'Vaniglia', h: 'di profumato', p: { a: '#f4e8b0', b: '#3a2a20' }, r: ['..b...', '..b...', '.aab..', 'aaaa..', '.aa...'] },
  menta: { n: 'Menta', h: 'di fresco', p: { a: '#5cc07a', b: '#2f7a4a' }, r: ['..a..', '.aaa.', 'aabaa', '.aba.', '..b..'] },
  caramello: {
    n: 'Caramello',
    h: 'di appiccicoso',
    p: { a: '#e0a040', b: '#ffd166' },
    r: ['.aaaa.', 'abbbba', 'aaaaaa', '.a..a.', '.a....']
  },
  ghiaccio: {
    n: 'Farina',
    h: 'di polveroso',
    p: { a: '#f4efe4', b: '#c8b890' },
    r: ['..bb..', '.aaaa.', 'aaaaaa', 'aabbaa', 'aaaaaa', '.aaaa.']
  },
  panna: { n: 'Panna', h: 'di soffice', p: { a: '#fffaf2', b: '#e8dcf0' }, r: ['..a...', '.aaa..', 'aaaaa.', 'bbbbb.'] },
  arancia: { n: 'Limone', h: 'di aspro', p: { a: '#ffe14d', b: '#7bd389' }, r: ['...b..', '.aaaa.', 'aaaaaa', 'aaaaaa', '.aaaa.'] },
  miele: { n: 'Miele', h: 'di dorato', p: { a: '#ffc43d', b: '#c98a2a' }, r: ['.bbb..', 'aaaaa.', 'aaaaa.', 'aaaaa.', '.aaa..'] },
  matcha: {
    n: 'Fragola',
    h: 'di rosso e dolce',
    p: { a: '#e63946', b: '#7bd389', c: '#ffd166' },
    r: ['.bbb.', 'aaaaa', 'acaca', 'aaaaa', '.aca.', '..a..']
  }
};
const RICETTE = [
  {
    id: 'r_cannella',
    n: 'cookie al burro di canapa',
    a: 'Un',
    p: 18,
    s: 'v',
    t: 0.7,
    i: 'cookie',
    ing: ['caffe', 'ghiaccio', 'cioccolato']
  },
  { id: 'r_mocaccino', n: 'tartufo all’hash', a: 'Un', p: 20, s: 'v', t: 0.6, i: 'truffle', ing: ['cannella', 'cioccolato'] },
  {
    id: 'r_arancia',
    n: 'muffin al limone',
    a: 'Un',
    p: 16,
    s: 'v',
    t: 0.7,
    i: 'muffin',
    ing: ['caffe', 'arancia', 'ghiaccio'],
    pr: { m: 2 }
  },
  { id: 'r_caramel', n: 'caramello all’hash', a: 'Un', p: 24, s: 'v', t: 0.6, i: 'candy', ing: ['cannella', 'caramello'] },
  {
    id: 'r_mielecaffe',
    n: 'pancake fattone al miele',
    a: 'Un',
    p: 19,
    s: 'v',
    t: 0.8,
    i: 'pancake',
    ing: ['caffe', 'miele', 'ghiaccio'],
    pr: { m: 2.5 }
  },
  {
    id: 'r_freddo',
    n: 'gelato alla vaniglia e canapa',
    a: 'Un',
    p: 26,
    s: 'v',
    t: 0.7,
    i: 'gelato',
    ing: ['caffe', 'latte', 'vaniglia'],
    pr: { sun: 3, rain: 0.4 }
  },
  {
    id: 'r_mentacioc',
    n: 'brownie alla menta',
    a: 'Un',
    p: 28,
    s: 'v',
    t: 0.7,
    i: 'brownie',
    ing: ['cioccolato', 'menta', 'caffe'],
    pr: { n: 1.6 }
  },
  { id: 'r_arcioc', n: 'cheesecake al limone', a: 'Una', p: 30, s: 'v', t: 0.7, i: 'cake', ing: ['panna', 'arancia', 'caffe'] },
  { id: 'r_mieletti', n: 'barretta hash e miele', a: 'Una', p: 22, s: 'v', t: 0.6, i: 'candy', ing: ['cannella', 'miele'], pr: { a: 1.6 } },
  {
    id: 'r_matchafr',
    n: 'Milkshake Herbs alla fragola',
    a: 'Un',
    p: 32,
    s: 'b',
    t: 1.2,
    i: 'milkshake',
    ing: ['matcha', 'latte', 'caffe'],
    pr: { sun: 2.5 }
  },
  {
    id: 'r_granita',
    n: 'tiramisù di canapa',
    a: 'Un',
    p: 34,
    s: 'v',
    t: 0.7,
    i: 'tira',
    ing: ['caffe', 'panna', 'cioccolato'],
    pr: { n: 1.5 }
  },
  { id: 'r_vaniglia', n: 'crostata di fragole fattona', a: 'Una', p: 25, s: 'v', t: 0.7, i: 'pie', ing: ['matcha', 'ghiaccio', 'caffe'] }
];
