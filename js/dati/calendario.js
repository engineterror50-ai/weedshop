// Il calendario del locale: un anno di 40 giorni, 4 stagioni da 10 giorni.
// L'anno comincia con la primavera; la prima partita si apre il primo giorno d'autunno.
// FESTE: giorni speciali che tornano ogni anno (s = stagione 0..3, g = giorno 1..10).
//   ev: usa gli effetti di un evento esistente (EVENTS), wx: tempo fisso, atm: Atmosfera in più quel giorno,
//   tipi: più clienti di un certo tipo, l: frasi che i clienti dicono quel giorno.
// COMPLEANNI: il giorno dei personaggi chiave ([stagione, giorno]); gli altri habitué lo hanno a caso, ma fisso.

const STAGIONI = [
  { id: 'primavera', n: 'Primavera', de: 'di primavera', sig: 'pri', wx: { sereno: 1.3, pioggia: 1.1, nebbia: 0.8, neve: 0.1 } },
  {
    id: 'estate',
    n: 'Estate',
    de: 'd’estate',
    sig: 'est',
    wx: { sereno: 1.9, nuvoloso: 0.8, pioggia: 0.6, temporale: 1.6, nebbia: 0.3, neve: 0 }
  },
  { id: 'autunno', n: 'Autunno', de: 'd’autunno', sig: 'aut', wx: { sereno: 0.8, pioggia: 1.5, nebbia: 1.6, neve: 0.2 } },
  { id: 'inverno', n: 'Inverno', de: 'd’inverno', sig: 'inv', wx: { sereno: 0.7, pioggia: 0.9, temporale: 0.5, neve: 4 } }
];

const FESTE = [
  {
    id: 'capodanno',
    s: 0,
    g: 1,
    n: 'Il primo giorno dell’anno',
    d: 'Qui l’anno comincia quando fioriscono i ciliegi. Buon anno!',
    atm: 6,
    l: [
      'Buon anno! Qui si festeggia in primavera, che è più giusto.',
      'Anno nuovo, erba nuova.',
      'Quest’anno mi prometto di venire più spesso.'
    ]
  },
  {
    id: 'quattroventi',
    s: 0,
    g: 5,
    n: 'Il giorno del 420',
    d: 'La festa di chi fuma: alle 16:20 si accende tutti insieme (+6 Atmosfera)',
    atm: 6,
    ev: 'festival',
    l: [
      'Oggi è il giorno del 420! Stasera si festeggia come si deve.',
      'Ho portato le cartine lunghe. Le tengo da parte per le 4:20.',
      'Auguri a tutti i fattoni del quartiere!',
      'Oggi un {item} vale doppio. Lo dice la tradizione. Me la sono inventata adesso.'
    ]
  },
  {
    id: 'innamorati',
    s: 0,
    g: 4,
    n: 'La festa degli innamorati',
    d: 'Coppie a ogni tavolo',
    ev: 'innamorati',
    l: ['Oggi tutti si tengono per mano. Anche i pensionati.', 'Due cuori di fumo, per favore.']
  },
  {
    id: 'fiori',
    s: 0,
    g: 8,
    n: 'Il mercato dei fiori',
    d: 'Le bancarelle riempiono la via: tanta gente e profumo di fiori',
    ev: 'festival',
    atm: 4,
    l: [
      'Ho comprato un geranio. Non so dove metterlo, ma è bellissimo.',
      'Tutta la via profuma di fiori.',
      'Le margherite le porto a mia madre.'
    ]
  },
  {
    id: 'musica',
    s: 1,
    g: 3,
    n: 'La notte dei musicisti',
    d: 'Musicisti di strada passano a suonare',
    ev: 'concerto',
    l: ['Senti che musica, là fuori!', 'Stasera la città suona.']
  },
  {
    id: 'stelle',
    s: 1,
    g: 7,
    n: 'La notte delle stelle cadenti',
    d: 'Cielo sereno: stasera si esprimono i desideri',
    wx: 'sereno',
    atm: 5,
    l: ['Ne ho vista una! Ho espresso un desiderio.', 'Stasera esco a guardare il cielo.', 'Il mio desiderio? Un altro {item}.']
  },
  {
    id: 'quartiere',
    s: 1,
    g: 10,
    n: 'La festa del quartiere',
    d: 'Lucine, tavolate in strada, tutti fuori: tantissimi clienti',
    ev: 'festival',
    l: ['C’è la tombolata in piazza!', 'Tutto il quartiere è in strada stasera.', 'Ho ballato con il fornaio.']
  },
  {
    id: 'castagne',
    s: 2,
    g: 3,
    n: 'La castagnata',
    d: 'Profumo di caldarroste dalla piazza (+5 Atmosfera)',
    atm: 5,
    l: ['Ho le mani nere di castagne. Felice.', 'Le caldarroste in piazza sono le migliori.', 'Autunno vero, finalmente.']
  },
  {
    id: 'libri',
    s: 2,
    g: 6,
    n: 'La notte dei libri',
    d: 'La biblioteca resta aperta fino a tardi: arrivano tanti lettori',
    tipi: { lettore: 6 },
    l: ['Ho preso in prestito sei libri. Il massimo.', 'Stasera si legge fino a tardi.', 'Mi consigli un libro da leggere fumando?']
  },
  {
    id: 'lanterne',
    s: 2,
    g: 10,
    n: 'La notte delle lanterne',
    d: 'I bambini girano con le lanterne di carta (+8 Atmosfera)',
    ev: 'festival',
    atm: 8,
    l: ['Ho visto passare cento lanterne. Che meraviglia.', 'Mia nipote ha fatto la lanterna a forma di gatto.']
  },
  {
    id: 'neve',
    s: 3,
    g: 1,
    n: 'La prima neve',
    d: 'Stanotte è arrivata la neve',
    wx: 'neve',
    l: ['La prima neve! Sembra di essere bambini.', 'Ho fatto un pupazzo davanti al portone.', 'Con la neve il locale è più buono.']
  },
  {
    id: 'cioccolata',
    s: 3,
    g: 5,
    n: 'La festa della cioccolata',
    d: 'Fa freddo, e tutti vogliono qualcosa di caldo (+4 Atmosfera)',
    atm: 4,
    l: ['Cioccolata densa, di quella che sta in piedi il cucchiaino.', 'Fa un freddo… ci voleva proprio.']
  },
  {
    id: 'luci',
    s: 3,
    g: 9,
    n: 'La notte delle luci',
    d: 'Tutta la città si accende. Gli habitué passano con un pensierino',
    atm: 10,
    regali: 1,
    l: ['Guarda le luci sui balconi!', 'Stasera sembra tutto più gentile.', 'Ho portato i biscotti per tutti.']
  },
  {
    id: 'fineanno',
    s: 3,
    g: 10,
    n: 'L’ultima sera dell’anno',
    d: 'Domani comincia la primavera. Stasera si fanno i conti con il cuore',
    atm: 6,
    l: ['Che anno, eh?', 'Domani è primavera. Si ricomincia.', 'Quest’anno è passato in fretta, qui dentro.']
  }
];

const COMPLEANNI = {
  tonio: [0, 2],
  vale: [0, 3],
  gaia: [0, 6],
  pippo: [1, 1],
  dado: [1, 2],
  kofi: [1, 5],
  marta: [1, 8],
  sami: [1, 9],
  lucia: [2, 2],
  ruggero: [2, 7],
  ottavio: [3, 2],
  rosa: [3, 7],
  iole: [0, 7],
  bruno: [0, 9],
  joost: [0, 10],
  abdou: [0, 2],
  mara: [1, 1],
  mira: [1, 1],
  matteo: [1, 2],
  carla: [1, 4],
  mirko: [1, 6],
  teresa: [2, 1],
  kiki: [2, 2],
  salvo: [2, 4],
  lia: [2, 5],
  bastiano: [2, 8],
  nina: [2, 9],
  aurelio: [3, 2],
  gianni: [3, 3],
  viola: [3, 4],
  franco: [3, 6],
  rita: [3, 8]
};

// una frase tutta loro, il giorno del compleanno
const COMPL_L = {
  rosa: 'Fra’, oggi compio gli anni! Ciuffo mi ha regalato una lucertola. Gliel’ho rimessa in giardino, ma il pensiero conta.',
  pippo: 'Domanda impossibile di compleanno: se compio gli anni sotto la pioggia, invecchio più piano?',
  dado: 'Pippo mi ha regalato un disegno del gatto. Disegnato malissimo. È il regalo più bello che ho.',
  marta: 'Sami mi ha registrato un pezzo: la pioggia, e sotto, piano piano, il mio nome.',
  sami: 'C-compio gli anni. Non ditelo forte. Va bene, ditelo piano.',
  ottavio: 'Settantatré! Al circolo mi hanno fatto la torta. Io ho portato la tisana alla canapa. Scandalo e applausi.',
  lucia: 'Oggi mi sono regalata un pomeriggio libero. Senza fascicoli. È stranissimo. Mi piace.',
  tonio: 'Mia madre mi ha chiamato alle sette e mi ha cantato «Sotto i palazzi». Stonata. Bellissimo.',
  gaia: 'Mi sono presa il giorno libero. Il mio compleanno è sacro, come il martedì.',
  kofi: 'Ama mi ha mandato un video: tutta la famiglia, a Kumasi, che balla per me. Ballo anch’io, guardate!',
  ruggero: 'Per sei anni il compleanno era un giorno come gli altri. Quest’anno no.',
  vale: 'Bea mi ha fatto le lasagne a forma di cuore. Mio padre ne ha chiesto la ricetta.',
  iole: 'Sessantanove anni. Bruno mi ha portato un mazzo di fiori di canapa. Il più romantico della collina.',
  bruno: 'Settantuno! Iole mi ha regalato un paio di stivali nuovi. Li sporco domani.',
  joost: 'Gefeliciteerd! Vuol dire auguri. Me li faccio da solo, ma qui con voi.',
  abdou: 'Mia madre mi ha chiamato da Saint-Louis. Ha detto: «Hai le mani verdi come tuo padre». Il regalo più bello.',
  mara: 'Compio gli anni! Anche lei. Sette minuti dopo. Cioè prima. Insomma, insieme.',
  mira: 'Compiamo gli anni. Stasera guida Mara: è il suo regalo.',
  matteo: 'Emma mi ha fatto un biglietto: «Al papà delle frittelle». L’ho appeso al frigo.',
  carla: 'Mirko mi ha fatto una torta a forma di divanetto. Il bracciolo era il pezzo più buono.',
  mirko: 'Ho sfornato da solo la mia torta alle quattro di mattina. Carla ha detto che è storta. Era perfetta.',
  teresa: 'I bambini della mia vecchia scuola mi hanno mandato un cartellone. «Universo» stavolta l’hanno scritto giusto.',
  kiki: 'Oggi niente telefono. Gli auguri li voglio di persona.',
  salvo: 'Mi sono fatto un toast. Il migliore della mia vita. Me lo merito.',
  lia: 'Mi sono tatuata una foglia nuova. Con la data di oggi.',
  bastiano: 'Sono venuto a piedi. Il compleanno si festeggia con calma.',
  nina: 'Il ginocchio mi ha fatto il regalo: oggi non fa male.',
  aurelio: 'Mia nipote mi ha regalato una maglietta con la foglia. Me la metto. Che vergogna. Che bello.',
  gianni: 'La piantina mi ha fatto gli auguri. L’ho registrato. Ascoltate, si sente benissimo.',
  viola: 'Il mio regalo: un teatro pieno, stasera. E l’onda che sale e scende.',
  franco: 'Settantatré anni e tre accordi. Sempre gli stessi. Funzionano ancora.',
  rita: 'Franco mi ha dedicato il ritornello. Quello giusto.'
};

const COMPL_A = [
  'Oggi compio gli anni. Non l’ho detto a nessuno.',
  'Sai che giorno è oggi? Il mio compleanno.',
  'Un anno in più. E sono qui, con un {item}.'
];

// gli habitué senza storia, il giorno del loro compleanno
const COMPL_R = [
  'Oggi è il mio compleanno! Mi offro un {item}.',
  'Compio gli anni. Ho deciso di festeggiare qui.',
  'Un anno in più, oggi. Si sente?'
];

// anniversari: un anno fa (40 giorni nel calendario del locale) si sono conosciuti qui
const ANNIV = [
  [
    [0, 'Sai che giorno è oggi?'],
    [1, 'Martedì?'],
    [0, 'Un anno fa, proprio a questo tavolo, ci siamo conosciuti.'],
    [1, '...Lo so. Facevo finta, per vedere se te lo ricordavi.'],
    [0, '*tira fuori un biglietto piegato in quattro*'],
    [1, 'Al prossimo anno. Qui.']
  ],
  [
    [1, 'Un anno. Un anno fa mi hai rubato il tavolo.'],
    [0, 'Te l’ho rubato e poi ti ho invitato a sederti. È diverso.'],
    [1, 'Ho ancora lo scontrino di quel giorno. Nel portafoglio.'],
    [0, 'Io ho ancora il filtro di quella canna. Il budtender non lo sa.'],
    [1, '*ride*  Buon anniversario.']
  ],
  [
    [0, 'Ho fatto i conti. Da quando ci conosciamo abbiamo girato qui più di cento canne.'],
    [1, 'E litigato almeno dieci volte.'],
    [0, 'E fatto pace undici.'],
    [1, 'Undici?'],
    [0, 'Una volta abbiamo fatto pace prima di litigare. Per sicurezza.'],
    [1, 'Buon anno insieme, allora.']
  ]
];
