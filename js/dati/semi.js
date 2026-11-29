/* ---------------- Storie a pezzi: situazioni che il gioco inventa da solo ---------------- */
// Il motore (js/motore/semi.js) guarda chi frequenta il locale: passioni, carattere, legami, storie vissute.
// Quando trova le persone giuste per un SEME, costruisce una storia nuova: sceglie l'argomento (ARGO),
// le battute adatte allo stile di chi parla, e la mette tra le «storie nate da sole».
// Segnaposto: {a} {b} {c} (i nomi), {a:o} (o/a di quella persona), {o} (di chi parla), {item} (cosa fuma),
// {T} l'argomento («la musica»; {T_di} «della musica», {T_su} «sulla musica», {T_a} «alla musica»), {gara} {dono} {dono2} {impara} {cosa} {posto} (da ARGO), {R} una storia vissuta insieme.

// Per ogni argomento di TEMI: n = come si chiama, gara = una sfida, dono = un regalo azzeccato,
// impara = cosa si può insegnare, cosa = una cosa da mostrare, posto = dove si va insieme.
const ARGO = {
  amore: {
    n: 'l’amore',
    gara: 'chi racconta il primo appuntamento più disastroso',
    dono: ['una raccolta di lettere d’amore trovata al mercatino', 'un cuscino a forma di cuore, brutto ma sincero'],
    impara: 'a scrivere un biglietto senza sembrare un cioccolatino',
    cosa: 'una lettera che non ha mai spedito',
    posto: 'alla panchina dove si baciano tutti, sul lungofiume'
  },
  film: {
    n: 'il cinema',
    gara: 'chi indovina più film da una battuta sola',
    dono: ['due biglietti per la rassegna del cinema dell’angolo', 'un poster vecchio di un film d’autore'],
    impara: 'a guardare un film senza controllare il telefono',
    cosa: 'una lista di cento film da vedere prima dei quarant’anni',
    posto: 'al cinema all’aperto dietro la chiesa'
  },
  pettegolezzi: {
    n: 'i pettegolezzi',
    gara: 'chi sa più cose sul palazzo di fronte',
    dono: ['un quaderno con scritto «Segreti (non miei)»', 'un binocolo da teatro, per ridere'],
    impara: 'a raccontare una diceria facendola sembrare una notizia',
    cosa: 'una mappa dei vicini con chi parla con chi',
    posto: 'al mercato del sabato, dove si sa tutto prima del giornale'
  },
  cibo: {
    n: 'il cibo',
    gara: 'chi fa il panino più buono contro la fame chimica',
    dono: ['un barattolo di sugo della nonna', 'un coltello da cucina come si deve'],
    impara: 'a fare la pasta fresca a mano',
    cosa: 'una ricetta scritta su un tovagliolo',
    posto: 'alla friggitoria aperta fino alle tre'
  },
  libri: {
    n: 'i libri',
    gara: 'chi riconosce più libri dalla prima riga',
    dono: ['una prima edizione trovata su una bancarella', 'un segnalibro fatto a mano'],
    impara: 'a leggere una poesia ad alta voce senza vergognarsi',
    cosa: 'un libro pieno di sottolineature a matita',
    posto: 'alla libreria dell’usato, quella col gatto'
  },
  animali: {
    n: 'gli animali',
    gara: 'chi fa avvicinare per primo il gatto del locale',
    dono: ['un sacchetto di croccantini buoni per il micio', 'un libro sui versi degli uccelli'],
    impara: 'a farsi annusare da un cane prima di accarezzarlo',
    cosa: 'le foto di tutti i gatti del quartiere, con i nomi',
    posto: 'al canile, il sabato mattina, a portare a spasso i cani'
  },
  lavoro: {
    n: 'il lavoro',
    gara: 'chi ha avuto il capo più assurdo',
    dono: ['una tazza con scritto «Oggi no»', 'un’agenda bella, per i giorni brutti'],
    impara: 'a dire di no a un capo senza tremare',
    cosa: 'un curriculum rifatto da capo',
    posto: 'a un colloquio, per tenergli compagnia fuori dalla porta'
  },
  calcio: {
    n: 'il calcio',
    gara: 'chi ricorda la formazione dello scudetto più vecchio',
    dono: ['una sciarpa della squadra del quartiere', 'una figurina rara trovata in soffitta'],
    impara: 'a capire il fuorigioco, una volta per tutte',
    cosa: 'un album di figurine finito a metà',
    posto: 'al campetto, la domenica, a vedere la squadra dei bar'
  },
  arte: {
    n: 'l’arte',
    gara: 'chi fa il ritratto più somigliante del budtender, su un tovagliolo',
    dono: ['una scatola di matite morbide', 'un piccolo quadro comprato da uno studente'],
    impara: 'a disegnare una mano senza che sembri un rastrello',
    cosa: 'un quaderno di schizzi di gente del locale',
    posto: 'alla mostra nella vecchia lavanderia'
  },
  musica: {
    n: 'la musica',
    gara: 'chi indovina più canzoni dalle prime tre note',
    dono: ['un vinile usato trovato al mercatino', 'una cassetta registrata a mano, con le canzoni giuste'],
    impara: 'tre accordi alla chitarra',
    cosa: 'una playlist che non ha mai fatto sentire a nessuno',
    posto: 'al concerto nella cantina del circolo'
  },
  sport: {
    n: 'lo sport',
    gara: 'chi fa più flessioni prima di ridere',
    dono: ['un paio di calzini da corsa buoni', 'una borraccia con scritto «Ancora un giro»'],
    impara: 'a correre senza fermarsi dopo dieci minuti',
    cosa: 'la medaglia di una gara arrivata ultima',
    posto: 'al parco, alle sette, per una corsetta lenta'
  },
  viaggi: {
    n: 'i viaggi',
    gara: 'chi indica più città su una mappa senza nomi',
    dono: ['una mappa vecchia da appendere al muro', 'un quaderno per gli appunti di viaggio'],
    impara: 'a fare uno zaino leggero per una settimana',
    cosa: 'una scatola di biglietti del treno di tutti i viaggi',
    posto: 'alla stazione, solo per guardare i treni partire'
  },
  stelle: {
    n: 'le stelle',
    gara: 'chi trova più costellazioni dalla finestra del bagno',
    dono: ['una mappa del cielo che si gira', 'un piccolo binocolo per la luna'],
    impara: 'a trovare la stella polare anche in città',
    cosa: 'il disegno di una cometa vista da piccolo',
    posto: 'sul tetto del palazzo, quando va via la luce'
  },
  giochi: {
    n: 'i giochi',
    gara: 'una partita a scacchi al meglio delle tre',
    dono: ['un mazzo di carte disegnate a mano', 'un gioco da tavolo trovato in cantina, completo'],
    impara: 'una partita a scopa senza imbrogliare',
    cosa: 'un taccuino con tutte le partite vinte',
    posto: 'alla serata dei giochi del circolo'
  },
  studio: {
    n: 'lo studio',
    gara: 'chi risponde a più domande dei quiz della tivù',
    dono: ['un evidenziatore per ogni colore', 'un quaderno a quadretti bello, di quelli che fanno venire voglia'],
    impara: 'a studiare un’ora senza aprire il telefono',
    cosa: 'gli appunti più ordinati del mondo',
    posto: 'in biblioteca, al tavolo vicino al termosifone'
  },
  ricordi: {
    n: 'i ricordi',
    gara: 'chi si ricorda più negozi di questa via che non ci sono più',
    dono: ['una cornice per una foto vecchia', 'una foto del quartiere di trent’anni fa'],
    impara: 'a scrivere i ricordi prima che scappino',
    cosa: 'una scatola di foto in bianco e nero',
    posto: 'alla vecchia scuola, che adesso è una palestra'
  }
};

// Ogni seme: t = titoli possibili, cast = chi può viverlo (SEMI_CAST in js/motore/semi.js),
// passi come in TRAME, ma ogni battuta indica un mucchio di frasi (fr): [chi parla, 'mucchio', '@condizione'].
// Un mucchio può avere frasi diverse per stile (caldo, ironico, timido, brontolone, entusiasta) o per tutti (tutti).
// fx = cosa cambia nel mondo alla fine del passo: ['rel', x, y, {a, fi, at, te}], ['umore', x, v],
// ['ricordo', x, cosa, y, peso], ['affetto', x, n], ['presenta', x, y], ['spinta', x, v] (aiuta il progetto),
// ['notizia', tipo, x, y], e {s: '@scelta', fx: [...]} solo se hai scelto quello. calc = esito calcolato (SEMI_CALC).
// d = come si chiude nel Diario (anche più versioni).
const SEMI = [
  {
    id: 'sfida',
    t: ['La sfida', 'Rivincita sul divanetto', 'Chi ne sa di più'],
    cast: 'sfida',
    passi: [
      {
        who: 'ab',
        l: [
          [0, 'lancia'],
          [1, 'accetta'],
          [0, 'posta'],
          {
            c: {
              q: '{a} e {b} si sfidano: {gara}. Fai da giudice?',
              o: [
                { t: 'Faccio io da giudice. Regole serie.', f: '@giudice', r: [[0, 'giudice']] },
                { t: 'Giudicate voi. Io porto da sgranocchiare.', f: '@snack', r: [[1, 'snack']] }
              ]
            }
          }
        ],
        fx: [['rel', 'a', 'b', { a: 6, te: -4 }]]
      },
      {
        who: 'ab',
        gap: 1,
        calc: 'sfida',
        l: [
          [0, 'gara'],
          [1, 'gara2'],
          [0, 'vinceA', '@a'],
          [1, 'perde', '@a'],
          [1, 'vinceA', '@b'],
          [0, 'perde', '@b'],
          [0, 'pari', '@pari'],
          [1, 'chiude']
        ],
        fx: [
          ['rel', 'a', 'b', { a: 10, fi: 6 }],
          ['ricordo', 'a', 'sfida', 'b', 1],
          ['ricordo', 'b', 'sfida', 'a', 1]
        ]
      }
    ],
    fr: {
      lancia: {
        tutti: ['Dici di sapere tutto {T_su}? Dimostralo.', 'Ti sfido, {b}. {T_su_cap} non mi batte nessuno.'],
        ironico: [
          'Ho una proposta indecente: {gara}. Chi perde paga il giro.',
          '{T_su_cap} sei bravin{b:o}. Bravin{b:o}, eh. Non brav{b:o}.'
        ],
        entusiasta: ['Ho un’idea PAZZESCA: {gara}! Adesso, qui!', 'Sfida! Sfida! {gara}, chi perde offre!'],
        brontolone: ['Sei troppo sicur{b:o} di te, quando si parla {T_di}. Ti serve una lezione.'],
        timido: ['Senti... ti andrebbe una sfida? Una piccola. {T_su_cap}.']
      },
      accetta: {
        tutti: ['Accetto. Preparati a perdere.', 'Ci sto. Ma niente lacrime, dopo.'],
        caldo: ['Ci sto! Ma chiunque vinca, poi si ride insieme.'],
        ironico: ['Accetto, ma solo perché mi piace vincere in pubblico.'],
        timido: ['...Va bene. Ma non guardatemi tutti.'],
        brontolone: ['Va bene. Tanto lo so già come finisce.'],
        entusiasta: ['SÌ! Lo sapevo che questa serata era speciale!']
      },
      posta: {
        tutti: [
          'La posta: chi perde paga il prossimo giro.',
          'Chi perde chiude la canna all’altro per una settimana.',
          'Chi perde deve dire «hai ragione tu» per un giorno intero.'
        ]
      },
      giudice: {
        tutti: ['Perfetto, abbiamo un giudice imparziale. Più o meno.', 'Il budtender giudica. Niente ricorsi.']
      },
      snack: {
        tutti: ['Con gli snack si ragiona meglio. Grazie.', 'Ecco, la fame chimica è sistemata. Si può cominciare.']
      },
      gara: {
        tutti: [
          'Allora. Ci siamo. Sono pront{o}.',
          'Ho ripassato tutta la notte. Non scherzo.',
          'Ho fatto due tiri per concentrarmi. Forse uno di troppo.'
        ]
      },
      gara2: {
        tutti: ['Vediamo.', 'Comincia tu, che io mi scaldo.'],
        ironico: ['Comincia pure. Ti lascio il vantaggio, per pietà.'],
        timido: ['*si sistema sulla sedia e respira forte*'],
        entusiasta: ['Vai, vai, vai!']
      },
      vinceA: {
        tutti: ['Ho vinto! Ho vinto io!', 'E con questo... vittoria.'],
        ironico: ['Ti avevo avvisat{b:o}. Ora inchinati, con calma.'],
        timido: ['Ho... vinto? Davvero? *arrossisce*'],
        brontolone: ['Visto? Non c’era storia.'],
        caldo: ['Ho vinto, ma per un pelo. Sei stat{b:o} bravissim{b:o}.'],
        entusiasta: ['VITTORIA! Voglio una foto per Gocce!']
      },
      perde: {
        tutti: ['Va bene, va bene. Rivincita la settimana prossima.', 'Ho perso con onore. Più o meno.'],
        brontolone: ['Era truccata. Ma pago lo stesso.'],
        ironico: ['Ti ho fatto vincere. Si vede, no?'],
        caldo: ['Te la sei meritata. Complimenti davvero.']
      },
      pari: {
        tutti: ['Pari. Nessuno vince, nessuno paga.', 'Pareggio. Questa cosa non finisce qui.']
      },
      chiude: {
        tutti: ['La prossima volta portiamo anche gli altri. Facciamo un torneo.', 'Comunque è stato bello. Non dirlo a nessuno.'],
        caldo: ['Sai che mi sono divertit{o} come non mi capitava da mesi?'],
        ironico: ['Il locale ne parlerà per settimane. O per dieci minuti.']
      }
    },
    d: ['{a} e {b} si sono sfidati: {gara}. Adesso c’è una rivincita in sospeso.', 'Una sfida {T_su} tra {a} e {b}, e tante risate.']
  },
  {
    id: 'lezione',
    t: ['La lezione', 'Ti insegno io', 'Il primo passo'],
    cast: 'lezione',
    passi: [
      {
        who: 'ab',
        l: [
          [1, 'confessa'],
          [0, 'offre'],
          [1, 'dubbio'],
          {
            c: {
              q: '{a} vuole insegnare a {b} {impara}. Che ne pensi?',
              o: [
                { t: 'Fatelo qui. Vi tengo il tavolo libero.', f: '@tavolo', r: [[0, 'tavolo']] },
                { t: 'Piano piano. Le cose belle vogliono tempo.', f: '@piano', r: [[0, 'piano']] }
              ]
            }
          }
        ],
        fx: [['rel', 'a', 'b', { a: 6, fi: 6 }]]
      },
      {
        who: 'ab',
        gap: 1,
        l: [
          [0, 'insegna'],
          [1, 'prova'],
          [0, 'incoraggia'],
          [1, 'riesce']
        ],
        fx: [
          ['rel', 'a', 'b', { a: 8, fi: 8 }],
          ['umore', 'b', 0.2]
        ]
      },
      {
        who: 'b',
        gap: 2,
        l: [
          [0, 'dopo'],
          [0, 'grazie']
        ],
        fx: [
          ['ricordo', 'b', 'imparato', 'a', 1.5],
          ['affetto', 'b', 1]
        ]
      }
    ],
    fr: {
      confessa: {
        tutti: ['Ti devo confessare una cosa: {T_di} non capisco niente. Ma mi piacerebbe.', 'Mi sono sempre chiest{o} come fai, con {T}.'],
        timido: ['Posso chiederti una cosa? Non ridere. Mi insegneresti qualcosa {T_su}?'],
        brontolone: ['Tutti parlano {T_di}. Io non ci capisco niente. E mi scoccia.'],
        entusiasta: ['Voglio imparare! Tutto {T_su}! Da dove comincio?']
      },
      offre: {
        tutti: ['Facciamo così: ti insegno {impara}. Si parte da lì.', 'Ci vuole meno di quanto pensi. Ti insegno {impara}.'],
        caldo: ['Ma certo. Ti insegno {impara}. Con calma, senza esami.'],
        ironico: ['Ti insegno {impara}. Le lezioni si pagano in canne, ovviamente.'],
        brontolone: ['Va bene. Ma se non ti impegni smetto subito. {impara_cap}, si parte da lì.']
      },
      dubbio: {
        tutti: ['E se sono negat{o}?', 'Sicur{a:o}? Guarda che parto da zero.'],
        ironico: ['Ti avverto: sono un caso disperato. Ci hanno provato in tanti.'],
        timido: ['...Ok. Però se sbaglio non dirlo a nessuno.']
      },
      tavolo: { tutti: ['Allora domani, qui. Stesso tavolo, stessa ora.', 'Grazie! La scuola più fumosa della città.'] },
      piano: { tutti: ['Giusto. Un passo alla volta.', 'Senza fretta. Tanto qui il tempo va più lento.'] },
      insegna: {
        tutti: ['Allora. Prima regola: non avere paura di sbagliare.', 'Guarda me. Così. Visto? Ora tu.'],
        brontolone: ['No, no, no. Così. Così! ...Ecco, meglio.'],
        entusiasta: ['Vai! Così! Sei un talento nascosto!']
      },
      prova: {
        tutti: ['Così? ...Così?', 'Aspetta, aspetta, riprovo.'],
        timido: ['*ci prova, mordendosi il labbro*'],
        ironico: ['Se sbaglio è colpa tua, ricordalo.']
      },
      incoraggia: {
        tutti: ['Ecco! Visto che ci riesci?', 'Hai sbagliato solo una cosa, e la sbagliavo anch’io.'],
        caldo: ['Bravissim{b:o}. Sul serio. Io ci ho messo un mese.'],
        brontolone: ['Mh. Non male. Non lo ripeterò.']
      },
      riesce: {
        tutti: ['Ce l’ho fatta! Più o meno!', 'Non ci credo. Ci sono riuscit{o}.'],
        entusiasta: ['AH! Ce l’ho fatta! Lo devo dire a tutti!'],
        timido: ['*sorride, e non riesce a smettere*']
      },
      dopo: {
        tutti: ['Sai che ho continuato da sol{o}? {a} mi ha insegnato {impara}.', 'Mi sto appassionando {T_a}. Colpa di {a}.']
      },
      grazie: {
        tutti: ['Certe persone ti aprono una porta e manco se ne accorgono.', 'Questo locale è anche una scuola, alla fine.']
      }
    },
    d: ['{a} ha insegnato a {b} {impara}. Adesso a {b} piace {T}.', 'Una lezione al tavolo: {a} maestr{a:o}, {b} allievo felice.']
  },
  {
    id: 'presenta',
    t: ['Vi devo presentare', 'Gli amici degli amici', 'Una persona da conoscere'],
    cast: 'presenta',
    passi: [
      {
        who: 'ab',
        l: [
          [0, 'idea'],
          [1, 'chi'],
          [0, 'spiega']
        ]
      },
      {
        who: 'bc',
        gap: 1,
        l: [
          [0, 'ciao'],
          [1, 'ciao2'],
          [0, 'comune'],
          [1, 'scintilla'],
          {
            c: {
              q: '{b} e {c} si sono appena conosciuti grazie ad {a}. Fai qualcosa?',
              o: [
                { t: 'Offro un giro di benvenuto.', f: '@giro', r: [[1, 'giro']] },
                { t: 'Li lascio chiacchierare in pace.', f: '@pace', r: [[0, 'pace']] }
              ]
            }
          }
        ],
        fx: [
          ['presenta', 'b', 'c'],
          ['rel', 'b', 'c', { a: 12, fi: 6 }],
          ['rel', 'a', 'b', { a: 4, fi: 4 }],
          ['rel', 'a', 'c', { a: 4, fi: 4 }],
          ['ricordo', 'b', 'conosciuto', 'c', 1],
          ['ricordo', 'c', 'conosciuto', 'b', 1]
        ]
      }
    ],
    fr: {
      idea: {
        tutti: [
          'Devi conoscere {c}. Siete fatti per parlare {T_di} fino alla chiusura.',
          'Ho un’amica, un amico... {c}. Ama {T} quanto te.'
        ],
        entusiasta: ['Ho avuto un’IDEA: tu e {c}. Amici. Subito. Parlate {T_di}!'],
        caldo: ['Sai chi ti piacerebbe? {c}. Avete la stessa passione per {T}.'],
        ironico: ['Ti presento {c}, così smetti di parlare {T_di} solo con me.']
      },
      chi: {
        tutti: ['{c}? L’ho vist{c:o} qualche volta. Non ci ho mai parlato.', 'Chi, {c}? Quell{c:o} sempre al tavolo vicino al bancone?'],
        timido: ['Io non sono brav{o} a conoscere gente nuova...'],
        brontolone: ['Non ho bisogno di amici nuovi. ...Però dimmi di più.']
      },
      spiega: {
        tutti: ['Domani passa. Siediti vicino e fai finta di niente.', 'Fidati. Ti dico solo una parola: {cosa}.']
      },
      ciao: {
        tutti: ['Ciao. Mi sa che {a} ci ha incastrat{o}.', 'Allora tu sei {c}. {a} mi ha parlato di te.'],
        timido: ['Ehm... ciao. Mi manda {a}.'],
        entusiasta: ['Ciao! {a} dice che dobbiamo diventare amici. Io ci sto!']
      },
      ciao2: {
        tutti: ['Anche a me ha parlato di te. Tanto.', 'Ciao! {a} è una persona che organizza la vita degli altri, eh?'],
        brontolone: ['Mh. Ciao. Vediamo se {a} aveva ragione.']
      },
      comune: {
        tutti: ['Mi hanno detto che ami {T}.', 'Quindi anche tu e {T}... da quanto?']
      },
      scintilla: {
        tutti: ['Da sempre! Aspetta, ti devo far vedere {cosa}.', 'Non ci credo. Finalmente qualcuno con cui parlarne!'],
        timido: ['*si illumina* Sì... tanto. Non lo dico mai a nessuno.'],
        ironico: ['Da troppo tempo. È un problema serio, sto cercando aiuto. Tu sei l’aiuto?']
      },
      giro: { tutti: ['Allora brindiamo ad {a}, che ci ha fatto conoscere.', 'Al nostro primo giro insieme!'] },
      pace: { tutti: ['*parlano fitto, e nessuno dei due guarda più l’ora*', 'Allora... raccontami tutto, dall’inizio.'] }
    },
    d: ['{a} ha fatto conoscere {b} e {c}: la stessa passione per {T}.', 'Gli amici di {a} adesso sono amici anche tra loro: {b} e {c}.']
  },
  {
    id: 'regalo',
    t: ['Il regalo', 'Un pensiero per te', 'Il pacchetto'],
    cast: 'regalo',
    passi: [
      {
        who: 'a',
        l: [
          [0, 'vuole'],
          [0, 'dubbio'],
          {
            c: {
              q: '{a} vuole fare un regalo a {b}, che ama {T}. Cosa consigli?',
              o: [
                { t: 'Regala {dono}.', f: '@giusto', r: [[0, 'giusto']] },
                { t: 'Regala {dono2}.', f: '@giusto2', r: [[0, 'giusto']] },
                { t: 'Un buono per tre canne al bancone.', f: '@buono', r: [[0, 'buono']] }
              ]
            }
          }
        ]
      },
      {
        who: 'ab',
        gap: 1,
        l: [
          [0, 'porge'],
          [1, 'apre'],
          [1, 'ama', '@giusto'],
          [1, 'ama', '@giusto2'],
          [1, 'ride', '@buono'],
          [0, 'fine']
        ],
        fx: [
          ['rel', 'a', 'b', { a: 10, fi: 6 }],
          {
            s: '@giusto',
            fx: [
              ['rel', 'a', 'b', { a: 6, at: 4 }],
              ['ricordo', 'b', 'regalo', 'a', 1.5]
            ]
          },
          {
            s: '@giusto2',
            fx: [
              ['rel', 'a', 'b', { a: 6, at: 4 }],
              ['ricordo', 'b', 'regalo', 'a', 1.5]
            ]
          },
          ['umore', 'b', 0.25]
        ]
      }
    ],
    fr: {
      vuole: {
        tutti: ['Voglio fare un regalo a {b}. Senza un motivo. Solo perché sì.', 'Tra poco vedo {b}. Vorrei portare un pensiero.'],
        timido: ['Posso chiederti un consiglio? È per {b}... un regalo. Niente di che. Cioè, sì, un po’ di che.'],
        ironico: ['Ho deciso di diventare una persona gentile. Comincio con un regalo a {b}.'],
        brontolone: ['Odio i regali. Però a {b} ne voglio fare uno. Non chiedermi perché.']
      },
      dubbio: {
        tutti: ['So che ama {T}. Ma non so cosa prendere.', 'Non voglio sbagliare. Tu che conosci tutti, cosa piacerebbe a {b}?']
      },
      giusto: { tutti: ['Perfetto. Lo trovo domattina.', 'Ma certo! Perché non ci ho pensato io?'] },
      buono: { tutti: ['Pratico. Molto pratico. Sì, dai.', 'Ah, il regalo che non sbaglia mai.'] },
      porge: {
        tutti: ['Tieni. È una cosa piccola.', 'Questo è per te. Non dire niente, aprilo e basta.'],
        timido: ['*allunga il pacchetto senza guardarl{b:o} negli occhi*'],
        entusiasta: ['Sorpresa! Aprilo, aprilo!']
      },
      apre: { tutti: ['Per me? Ma che... *strappa la carta*', 'Un regalo? Così, senza motivo?'] },
      ama: {
        tutti: ['Ma come hai fatto a sapere...? È perfetto.', 'Questo... è proprio quello che avrei voluto.'],
        brontolone: ['Mh. *lo stringe forte* Non è niente male.'],
        timido: ['*non dice niente, ma ha gli occhi lucidi*'],
        entusiasta: ['NON CI CREDO! È bellissimo!']
      },
      ride: { tutti: ['Un buono per tre canne! Mi conosci troppo bene.', 'Ahah! Questo sì che è un regalo sincero.'] },
      fine: {
        tutti: ['Ti ho vist{b:o} parlare {T_di} e ho pensato a te.', 'Non c’è un motivo. È che mi fai stare bene.']
      }
    },
    d: [
      '{a} ha fatto un regalo a {b}, senza motivo. Il più bello: quello pensato.',
      'Un pacchetto, una passione per {T}, un sorriso di {b}.'
    ]
  },
  {
    id: 'tifo',
    t: ['Una mano per il sogno', 'In due si fa prima', 'Il tifo'],
    cast: 'tifo',
    passi: [
      {
        who: 'ab',
        l: [
          [1, 'stanco'],
          [0, 'offre'],
          [1, 'sorpreso'],
          {
            c: {
              q: '{a} vuole aiutare {b} con {P}. Cosa dici?',
              o: [
                { t: 'Lavorate qui. La sera il tavolo in fondo è vostro.', f: '@qui', r: [[0, 'qui']] },
                { t: 'Fatti aiutare, {b}. Da sol{b:o} è più dura.', f: '@aiuto', r: [[1, 'aiuto']] }
              ]
            }
          }
        ],
        fx: [
          ['rel', 'a', 'b', { a: 8, fi: 10 }],
          ['spinta', 'b', 0.08]
        ]
      },
      {
        who: 'ab',
        gap: 1,
        l: [
          [0, 'lavoro'],
          [1, 'lavoro2'],
          [0, 'pausa']
        ],
        fx: [
          ['rel', 'a', 'b', { a: 6, fi: 6 }],
          ['spinta', 'b', 0.06],
          ['umore', 'b', 0.2],
          ['ricordo', 'b', 'aiutato', 'a', 1.5]
        ]
      }
    ],
    fr: {
      stanco: {
        tutti: ['Con {P} sono indietro. Ogni sera mi dico «domani», e domani non arriva.', 'Non so se ce la faccio, con {P}.'],
        brontolone: ['{P}. Pessima idea. Chi me l’ha fatto fare.'],
        ironico: ['Il mio progetto procede benissimo. All’indietro.']
      },
      offre: {
        tutti: ['E se ti dessi una mano? Io ci sono.', 'Senti, un paio di sere a settimana posso aiutarti.'],
        entusiasta: ['Facciamolo insieme! Io ho un sacco di energia, tu hai l’idea!'],
        brontolone: ['Va bene, ti aiuto. Ma non ringraziarmi, che mi imbarazza.']
      },
      sorpreso: {
        tutti: ['Davvero lo faresti?', 'Nessuno me l’aveva mai chiesto.'],
        timido: ['...Non voglio disturbarti. Ma... sì. Grazie.']
      },
      qui: { tutti: ['Il tavolo in fondo. La nostra officina.', 'Allora ci vediamo qui. Porto i quaderni.'] },
      aiuto: { tutti: ['Hai ragione. Ammetterlo è già metà del lavoro.', 'Va bene. Mi faccio aiutare. Che strano.'] },
      lavoro: {
        tutti: ['Allora, dove eravamo rimasti?', 'Ho portato tutto. E anche le cartine, per la pausa.'],
        ironico: ['Prima regola dell’officina: niente pausa prima di mezz’ora. Seconda regola: la pausa.']
      },
      lavoro2: {
        tutti: ['Guarda, stasera ho fatto più che in tutta la settimana.', 'Con te vicino sembra tutto meno grande.']
      },
      pausa: {
        tutti: ['Pausa. Ce la siamo meritata.', 'Ce la farai. E io sarò lì a dirti «te l’avevo detto».']
      }
    },
    d: ['{a} ha dato una mano a {b} con il suo sogno: {P}.', 'Due sere al tavolo in fondo: {a} e {b} al lavoro su {P}.']
  },
  {
    id: 'ricordo',
    t: ['Te lo ricordi?', 'Una sera di tanto tempo fa', 'Le cose che abbiamo vissuto'],
    cast: 'ricordo',
    passi: [
      {
        who: 'ab',
        l: [
          [0, 'apre'],
          [1, 'ride'],
          [0, 'storia'],
          [1, 'pensa'],
          {
            c: {
              q: '{a} e {b} ricordano «{R}». Dici qualcosa?',
              o: [
                { t: 'Me la ricordo anch’io, quella sera.', f: '@io', r: [[0, 'io']] },
                { t: 'Brindate a voi due. Offro io.', f: '@brindisi', r: [[1, 'brindisi']] }
              ]
            }
          },
          [0, 'chiude']
        ],
        fx: [
          ['rel', 'a', 'b', { a: 10, fi: 10 }],
          ['umore', 'a', 0.15],
          ['umore', 'b', 0.15],
          ['ricordo', 'a', 'ricordato', 'b', 1]
        ]
      }
    ],
    fr: {
      apre: {
        tutti: ['Ti ricordi «{R}»? Ci pensavo stamattina.', 'Sai a cosa pensavo? A «{R}». Quanto tempo è passato.'],
        ironico: ['Ti ricordi «{R}»? Io sì. Purtroppo anche i dettagli imbarazzanti.'],
        brontolone: ['Stamattina mi è tornata in mente «{R}». Non so perché. Mi ha messo di buon umore. Strano.']
      },
      ride: {
        tutti: ['Come no! Sembra ieri.', 'Me la ricordo eccome.'],
        timido: ['*sorride* Sì. Ci penso spesso.'],
        entusiasta: ['Ma certo! Che serata, quella!']
      },
      storia: {
        tutti: ['Quella volta mi hai fatto capire che non ero sol{o}.', 'Se non fosse successo, adesso non saremmo qui allo stesso tavolo.']
      },
      pensa: {
        tutti: ['È strano come le cose piccole poi diventano grandi.', 'Certe sere te le porti dietro per sempre.']
      },
      io: { tutti: ['Allora c’eri anche tu! Questo locale ricorda tutto.', 'Visto? Anche il budtender se la ricorda.'] },
      brindisi: { tutti: ['A noi. E a quello che ancora non è successo.', 'A noi due, e a «{R}».'] },
      chiude: {
        tutti: ['Facciamo che tra un anno ce la ricordiamo ancora. Promesso?', 'Grazie di esserci stat{b:o}. Allora e adesso.']
      }
    },
    d: ['{a} e {b} hanno ricordato «{R}», e si sono voluti un po’ più bene.']
  },
  {
    id: 'malinteso',
    t: ['Il malinteso', 'Un saluto mancato', 'Tutto per niente'],
    cast: 'malinteso',
    passi: [
      {
        who: 'a',
        l: [
          [0, 'dubbio'],
          [0, 'pensa'],
          {
            c: {
              q: '{a} teme che {b} sia arrabbiat{b:o}. Cosa consigli?',
              o: [
                { t: 'Chiedilo a {b}. Diretto, senza giri.', f: '@chiedi', r: [[0, 'chiedi']] },
                { t: 'Secondo me ti stai facendo un film.', f: '@film', r: [[0, 'film']] }
              ]
            }
          }
        ]
      },
      {
        who: 'ab',
        gap: 1,
        l: [
          [0, 'affronta', '@chiedi'],
          [0, 'gira', '@film'],
          [1, 'cade'],
          [1, 'spiega'],
          [0, 'sollievo'],
          [1, 'abbraccio']
        ],
        fx: [
          ['rel', 'a', 'b', { a: 8, fi: 12, te: -10 }],
          ['umore', 'a', 0.2],
          ['ricordo', 'a', 'chiarito', 'b', 1]
        ]
      }
    ],
    fr: {
      dubbio: {
        tutti: ['Ieri {b} non mi ha salutat{o}. È passat{b:o} dritt{b:o}.', 'Ho scritto a {b} tre giorni fa. Niente risposta.'],
        timido: ['Credo che {b} ce l’abbia con me. Non so cosa ho fatto.'],
        brontolone: ['{b} mi ignora. Va bene. Benissimo. Non mi interessa. ...Mi interessa.'],
        ironico: ['O {b} ce l’ha con me, o è diventat{b:o} invisibile. Propendo per la prima.']
      },
      pensa: {
        tutti: ['Magari ho detto qualcosa di sbagliato, l’altra sera.', 'Ci ho pensato tutta la notte. Non ho dormito.']
      },
      chiedi: { tutti: ['Hai ragione. Meglio una domanda scomoda che una settimana di film in testa.'] },
      film: { tutti: ['Dici? Può darsi. La mia testa è un cinema multisala.', 'Forse. Ma un po’ di film me lo faccio lo stesso.'] },
      affronta: {
        tutti: ['{b}, posso chiederti una cosa? Ce l’hai con me?', 'Ti devo chiedere scusa? Perché non lo so, ma se serve lo faccio.']
      },
      gira: { tutti: ['Ciao... tutto bene, tra noi?', 'Ehi. Mi sembrava che fossi arrabbiat{b:o} con me.'] },
      cade: {
        tutti: ['Con te? Ma no! Perché?', 'Arrabbiat{o}? Io? Con te? Mai.'],
        brontolone: ['Che dici? Ero solo di cattivo umore col mondo. Il mondo, non tu.']
      },
      spiega: {
        tutti: [
          'L’altro giorno avevo gli occhiali appannati dalla pioggia. Non vedevo niente.',
          'Ho il telefono rotto da una settimana. Non ho letto niente di nessuno.',
          'Ero cott{o}. Ma cott{o} vero. Non ho riconosciuto neanche mia sorella.'
        ]
      },
      sollievo: {
        tutti: ['Ma pensa... ci ho perso il sonno per niente.', 'Che sciocc{o}. Mi sono fatt{o} un film intero.'],
        timido: ['*si lascia andare sulla sedia* Ah... meno male.']
      },
      abbraccio: {
        tutti: ['La prossima volta chiedimelo subito. Ok?', 'Vieni qui, testone. *l’abbraccia*']
      }
    },
    d: [
      '{a} temeva che {b} fosse arrabbiat{b:o}. Era solo un malinteso.',
      'Un saluto mancato, una notte insonne, e poi una risata: {a} e {b}.'
    ]
  },
  {
    id: 'scommessa',
    t: ['La scommessa', 'Piove o no?', 'Il meteo dei fattoni'],
    cast: 'scommessa',
    passi: [
      {
        who: 'ab',
        l: [
          [0, 'lancia'],
          [1, 'accetta'],
          [0, 'posta']
        ]
      },
      {
        who: 'ab',
        gap: 1,
        calc: 'pioggia',
        l: [
          [0, 'guarda'],
          [0, 'vince', '@si'],
          [1, 'perde', '@si'],
          [1, 'vince', '@no'],
          [0, 'perde', '@no'],
          [1, 'fine']
        ],
        fx: [['rel', 'a', 'b', { a: 8 }]]
      }
    ],
    fr: {
      lancia: {
        tutti: ['Scommettiamo? Secondo me domani piove.', 'Io dico che domani piove. Ci metto la mano sul fuoco.'],
        ironico: ['Il mio ginocchio dice che domani piove. Il mio ginocchio non ha mai sbagliato. Scommettiamo?'],
        entusiasta: ['Scommessa! Domani pioggia! Me lo sento!']
      },
      accetta: {
        tutti: ['Io dico di no. Ci sto.', 'Accetto. Domani niente pioggia.'],
        brontolone: ['Piove sempre, qui. Ma per principio dico di no.']
      },
      posta: {
        tutti: ['Chi perde rolla per l’altro tutta la sera.', 'Chi perde porta i biscotti per tutto il tavolo.']
      },
      guarda: { tutti: ['*guarda fuori dalla finestra*', 'Allora? Guardiamo fuori.'] },
      vince: {
        tutti: ['Ah! Ho vinto io!', 'Te l’avevo detto. Il cielo è dalla mia parte.'],
        ironico: ['Il ginocchio non sbaglia. Mai.']
      },
      perde: {
        tutti: ['Va bene, ho perso. Dammi le cartine.', 'Ok, ok. Stasera rollo io.'],
        brontolone: ['Il meteo è truccato. Ma pago.']
      },
      fine: { tutti: ['La prossima scommessa la scelgo io.', 'Comunque domani rifacciamo. Rivincita.'] }
    },
    d: ['{a} e {b} hanno scommesso sulla pioggia. Chi ha perso ha rollato per tutta la sera.']
  },
  {
    id: 'talento',
    t: ['Il talento nascosto', 'Non lo sapeva nessuno', 'La sorpresa'],
    cast: 'talento',
    passi: [
      {
        who: 'ab',
        l: [
          [1, 'scopre'],
          [0, 'schiva'],
          [1, 'insiste'],
          {
            c: {
              q: '{b} ha scoperto che {a} è bravissim{a:o} con {T}. Cosa fai?',
              o: [
                { t: 'Una sera qui, solo per te. Ci pensi?', f: '@serata', r: [[0, 'serata']] },
                { t: 'Non c’è fretta. Quando vuoi, il locale c’è.', f: '@calma', r: [[0, 'calma']] }
              ]
            }
          }
        ],
        fx: [['rel', 'a', 'b', { a: 6, fi: 8 }]]
      },
      {
        who: 'ab',
        gap: 2,
        l: [
          [0, 'prima'],
          [1, 'tifo'],
          [0, 'dopo'],
          [1, 'fiero']
        ],
        fx: [
          ['rel', 'a', 'b', { a: 8, fi: 8 }],
          ['umore', 'a', 0.3],
          ['affetto', 'a', 1],
          ['ricordo', 'a', 'coraggio', 'b', 1.5]
        ]
      }
    ],
    fr: {
      scopre: {
        tutti: ['Aspetta. Quello l’hai fatto tu? {cosa_cap}?', 'Ho visto {cosa}. Sei stat{a:o} tu? Ma sei bravissim{a:o}!'],
        entusiasta: ['NON CI CREDO! {cosa_cap}! Ma sei un genio!']
      },
      schiva: {
        tutti: ['Ma no, è una cosa mia. Niente di speciale.', 'Lo faccio per me. Non lo sa nessuno.'],
        timido: ['*nasconde tutto in fretta* Non dovevi vederlo...'],
        brontolone: ['Non è niente. E non dirlo in giro.']
      },
      insiste: {
        tutti: ['Niente di speciale? Ma tu non ti vedi da fuori.', 'Dovrebbero vederlo tutti. Sul serio.']
      },
      serata: { tutti: ['Una serata... per me? Mi tremano le gambe solo a pensarci. Ma sì.'] },
      calma: { tutti: ['Grazie. Magari un giorno. Magari presto.', 'Ci penso. Davvero, ci penso.'] },
      prima: {
        tutti: ['Ho deciso. Stasera faccio vedere a tutti {cosa}.', 'Ho fatto due tiri per il coraggio. Ok. Ci siamo.'],
        timido: ['Se scappo, rincorrimi. Promesso?']
      },
      tifo: { tutti: ['Io sono in prima fila. Vai.', 'Respira. Sei bravissim{a:o}. Lo sappiamo tutti.'] },
      dopo: {
        tutti: ['...Hanno applaudito. Hanno applaudito davvero.', 'Non ci credo. È piaciuto.'],
        brontolone: ['Va bene. È andata bene. Non fatemi i complimenti che piango.']
      },
      fiero: { tutti: ['Te l’avevo detto. Brindiamo al talento nascosto.', 'Ora non è più nascosto. Ora è tuo.'] }
    },
    d: ['{b} ha scoperto il talento nascosto di {a} per {T}, e l’ha convint{a:o} a mostrarlo.']
  }
];
