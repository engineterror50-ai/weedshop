// Personaggi: aspetto dei clienti casuali, tratti, tipi di cliente e i personaggi delle storie (CH).

const SKIN = ['#f6d2b0', '#eab88f', '#c98d63', '#9a633f', '#6b4129', '#f9e0c9', '#d9a07a'];
const HAIR = [
  '#1b1420',
  '#3b2418',
  '#7a4a22',
  '#d9a441',
  '#ece3d2',
  '#ff7eb6',
  '#6ad1ff',
  '#b44a2a',
  '#8a8aa0',
  '#9b6bff',
  '#2d2a3a',
  '#c46b3a'
];
const TOPS = [
  '#ffd166',
  '#ef476f',
  '#06d6a0',
  '#118ab2',
  '#8e7dff',
  '#ff9f43',
  '#2ec4b6',
  '#e76f51',
  '#f4f1de',
  '#5b6190',
  '#c77dff',
  '#7bd389',
  '#3d405b',
  '#ff8fab',
  '#90be6d'
];
const BOTS = ['#2b2d42', '#3d3a50', '#5c4b51', '#1f3b4d', '#4a4e69', '#3a2f2a', '#6d597a', '#264653'];
const NAMES = [
  'Giulia',
  'Marco',
  'Aiko',
  'Omar',
  'Chiara',
  'Léa',
  'Pietro',
  'Yuki',
  'Nadia',
  'Samuele',
  'Irene',
  'Tariq',
  'Bice',
  'Hiro',
  'Elena',
  'Matteo',
  'Zoe',
  'Ravi',
  'Nina',
  'Ettore',
  'Lin',
  'Greta',
  'Kwame',
  'Alma',
  'Bruno',
  'Sofia',
  'Diego',
  'Mei',
  'Ivan',
  'Licia',
  'Amir',
  'Vera',
  'Tobia',
  'Noemi',
  'Kai',
  'Sara B.',
  'Oscar',
  'Emma',
  'Joon',
  'Marisa',
  'Filippo',
  'Ada',
  'Ugo',
  'Selin',
  'Nicola',
  'Livia',
  'Teo',
  'Frida',
  'Rocco',
  'Ines',
  'Arturo',
  'Dalia',
  'Luca R.',
  'Wen',
  'Pablo',
  'Clara',
  'Mattia',
  'Rin',
  'Giada',
  'Elia'
];
const CH = {
  // Nico, il ragazzo che abita di sopra (al posto di Nonna Rosa: l'id resta «rosa»)
  rosa: {
    n: 'Nico',
    l: {
      s: '#eab88f',
      h: '#3b2418',
      hs: 9,
      o: 1,
      c1: '#3f9a5c',
      c2: '#2b2d42',
      hc: '#ffd166',
      a: 'cuffie lentiggini',
      ac: '#ff4fa3',
      sh: '#f4f1de',
      act: 'phone',
      pet: { k: 'gatto', n: 'Ciuffo', c: '#e8a060', c2: '#b8703a' }
    }
  },
  pippo: { n: 'Pippo', l: { s: '#eab88f', h: '#3b2418', hs: 4, o: 0, c1: '#ff9f43', c2: '#2b2d42', sh: '#7bd389', a: 'foglia' } },
  dado: { n: 'Dado', l: { s: '#c98d63', h: '#1b1420', hs: 16, o: 1, c1: '#7bd389', c2: '#3d3a50', a: 'occhiali', act: 'sketch' } },
  marta: {
    n: 'Marta',
    l: { s: '#f6d2b0', h: '#c77dff', hs: 6, o: 1, c1: '#1b1420', c2: '#3d405b', a: 'cuffie orecchino', ac: '#4ff0ff', sh: '#ff4fa3' }
  },
  sami: { n: 'Sami', l: { s: '#c98d63', h: '#3b2418', hs: 4, o: 0, c1: '#8e7dff', c2: '#2b2d42', a: 'occhiali lentiggini', act: 'phone' } },
  ottavio: {
    n: 'Ottavio',
    l: { s: '#f6d2b0', h: '#e8e4dc', hs: 5, o: 2, c1: '#8a6a4a', c2: '#4a4e69', hc: '#5a3a28', a: 'occhiali cappello farfallino', ac: '#e63946', act: 'news' }
  },
  lucia: {
    n: 'Lucia',
    l: { s: '#f9e0c9', h: '#1b1420', hs: 3, o: 4, c1: '#3d405b', c2: '#2b2d42', a: 'occhiali rossetto', ac: '#d6245a', act: 'book' }
  },
  tonio: {
    n: 'Tonio',
    l: { s: '#9a633f', h: '#1b1420', hs: 8, o: 1, c1: '#2b2d42', c2: '#3d405b', hc: '#e63946', a: 'barba orecchino occhialisole', ac: '#ffd166', sh: '#f4f1de' }
  },
  gaia: { n: 'Gaia', l: { s: '#f6d2b0', h: '#8a4a22', hs: 2, o: 0, c1: '#9ad7e8', c2: '#5b6190', a: 'infermiera', sh: '#f4f1de', act: 'phone' } },
  kofi: {
    n: 'Kofi',
    l: { s: '#6b4129', h: '#1b1420', hs: 15, o: 1, c1: '#06d6a0', c2: '#2b2d42', a: 'cuffie', ac: '#ffd166', sh: '#e63946', act: 'phone' }
  },
  ruggero: { n: 'Ruggero', l: { s: '#d9a07a', h: '#6a6a6a', hs: 0, o: 0, c1: '#5a6a4a', c2: '#2b2d42', a: 'barba', sh: '#5a3a28' } },
  iole: { n: 'Iole', l: { s: '#eab88f', h: '#d8d8e4', hs: 3, o: 3, c1: '#6a8a4a', c2: '#4a3a2a', a: 'occhiali', sh: '#5a3a28' } },
  bruno: { n: 'Bruno', l: { s: '#c98d63', h: '#e8e4dc', hs: 5, o: 4, c1: '#8a6a4a', c2: '#3a4a2a', hc: '#5a3a28', ac: '#3f9a5c', a: 'cappello barba', sh: '#5a3a28' } },
  joost: { n: 'Joost', l: { s: '#f9e0c9', h: '#ffd166', hs: 0, o: 1, c1: '#ff9f43', c2: '#3d405b', a: '', sh: '#f4f1de', act: 'camera' } },
  carla: { n: 'Carla', l: { s: '#f6d2b0', h: '#3b2418', hs: 2, o: 0, c1: '#4ff0ff', c2: '#2b2d42', a: 'orecchino' } },
  mirko: { n: 'Mirko', l: { s: '#eab88f', h: '#5a3a28', hs: 4, o: 0, c1: '#f4f1de', c2: '#3d405b', a: 'barba' } },
  teresa: { n: 'Teresa', l: { s: '#f9e0c9', h: '#b8b8c8', hs: 3, o: 2, c1: '#c94f7c', c2: '#4a4e69', a: 'occhiali sciarpa', ac: '#ffd166', act: 'book' } },
  salvo: { n: 'Salvo', l: { s: '#d9a07a', h: '#1b1420', hs: 0, o: 0, c1: '#f4f1de', c2: '#2b2d42', a: 'cuoco barba' } },
  lia: { n: 'Lia', l: { s: '#f6d2b0', h: '#1b1420', hs: 7, o: 0, c1: '#2b2d42', c2: '#1b1420', a: 'orecchino foglia', act: 'sketch' } },
  bastiano: { n: 'Bastiano', l: { s: '#d9a07a', h: '#8a8a8a', hs: 8, o: 2, c1: '#3d3a50', c2: '#2b2d42', hc: '#1b1420', a: 'barba' } },
  nina: { n: 'Nina', l: { s: '#9a633f', h: '#1b1420', hs: 9, o: 1, c1: '#e63946', c2: '#2b2d42', hc: '#ff9f43', a: 'orecchino', sh: '#f4f1de' } },
  gianni: { n: 'Gianni', l: { s: '#f6d2b0', h: '#8a4a22', hs: 4, o: 4, c1: '#a3b18a', c2: '#3a2f2a', a: 'occhiali cuffie', ac: '#7bd389' } },
  viola: { n: 'Viola', l: { s: '#f9e0c9', h: '#8e5ea2', hs: 13, o: 3, c1: '#3a1f4a', c2: '#2b2d42', a: 'rossetto', act: 'book' } },
  franco: { n: 'Franco', l: { s: '#eab88f', h: '#e8e4dc', hs: 1, o: 1, c1: '#c98a4a', c2: '#3a4a6a', a: 'barba occhialisole', act: 'guitar' } },
  rita: { n: 'Rita', l: { s: '#f6d2b0', h: '#e8e4dc', hs: 13, o: 3, c1: '#ff9f43', c2: '#7a3a8a', a: 'fiore orecchino' } },
  abdou: { n: 'Abdou', l: { s: '#5a3a22', h: '#1b1420', hs: 0, o: 0, c1: '#3f9a5c', c2: '#5a4a3a', a: 'barba' } },
  mara: { n: 'Mara', l: { s: '#eab88f', h: '#c98a4a', hs: 2, o: 1, c1: '#ff4fa3', c2: '#2b2d42', a: 'foglia' } },
  mira: { n: 'Mira', l: { s: '#eab88f', h: '#c98a4a', hs: 6, o: 4, c1: '#118ab2', c2: '#2b2d42', a: 'occhiali' } },
  matteo: { n: 'Matteo', l: { s: '#f6d2b0', h: '#3b2418', hs: 0, o: 2, c1: '#5a6a8a', c2: '#2b2d42', a: 'barba', act: 'phone' } },
  kiki: { n: 'Kiki', l: { s: '#f9e0c9', h: '#ff9fc8', hs: 14, o: 3, c1: '#c77dff', c2: '#2b2d42', a: 'occhialisole rossetto', act: 'camera' } },
  aurelio: { n: 'Aurelio', l: { s: '#eab88f', h: '#b8b8c8', hs: 5, o: 4, c1: '#3d405b', c2: '#2b2d42', a: 'barba occhiali', act: 'news' } },
  vale: {
    n: 'Vale',
    l: { s: '#eab88f', h: '#e76f51', hs: 2, o: 1, c1: '#2ec4b6', c2: '#2b2d42', a: 'orecchino lentiggini', ac: '#ff9fc8', sh: '#ffd166' }
  }
};
const TRAITS = ['romantico', 'chiacchierone', 'timido', 'brontolone', 'artista', 'sportivo', 'sognatore', 'nerd'];
const TYPES = {
  normale: { n: 'Cliente', w: 10 },
  studente: { n: 'Studente', w: 3, stay: 2, act: 'laptop', h: [9, 25.5] },
  fretta: { n: 'Di corsa', w: 3, take: 0.85, pat: 0.55, spd: 1.35, h: [7, 19] },
  turista: { n: 'Turista', w: 1.5, tip: 2.2, act: 'camera', h: [9, 22] },
  nonno: { n: 'Pensionato', w: 2, spd: 0.65, stay: 1.5, act: 'news', h: [7, 18], old: 1 },
  lettore: { n: 'Lettore', w: 2, stay: 1.7, act: 'book' },
  nottambulo: { n: 'Nottambulo', w: 3, act: 'phone', h: [21.5, 26] },
  artista: { n: 'Artista', w: 1, stay: 1.5, act: 'sketch' },
  musicista: { n: 'Musicista', w: 0.5, stay: 1.4, act: 'guitar' },
  influencer: { n: 'Influencer', w: 0.5, act: 'camera', tip: 1.5 },
  critico: { n: 'Critico', w: 0, act: 'news' },
  fattone: { n: 'Fattone', w: 2.5, stay: 1.8, pat: 1.6, h: [16, 26] }
};
