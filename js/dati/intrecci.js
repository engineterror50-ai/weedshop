// Personaggi chiave che restano (KEYS), legami di partenza (KSEED), incontri tra storie (XS) ed epiloghi (XEPI).

// Finita la loro storia, i personaggi chiave diventano habitué speciali: tornano da soli o in compagnia,
// hanno abitudini, frasi proprie, animali, legami già nati nelle storie, vite nuove e incontri tra storie diverse.
const fl = f => checkFlag(f);
const KEYS = {
  rosa: {
    type: 'normale',
    fav: 'caffe',
    tr: ['chiacchierone', 'sognatore'],
    ok: () => arcDone('filosofi'),
    l: [
      'Fra’, ho visto un piccione con una cartina nel becco. Giuro.',
      'Ciuffo stanotte ha dormito sui miei piedi. Piedi caldi, cuore caldo.',
      'Abito qui sopra e scendo tipo dieci volte al giorno. È un problema? Non è un problema.',
      '*fa vedere a tutti una foto di Ciuffo addormentato in una scatola*',
      'Mia nonna diceva che qui c’era il pane più buono della città. Adesso c’è la gente più bella.',
      ['Il giornale lo stampo io, eh. Il merito è mio almeno al trenta per cento.', 'fanzine3=bianco'],
      ['Ho ancora una copia rosa del numero zero. Varrà una fortuna, un giorno.', 'fanzine3=rosa'],
      ['La bici di mio nonno adesso fa più chilometri di quando c’era lui. Sarebbe contento.', 'kofi3=cantina']
    ]
  },
  pippo: {
    type: 'normale',
    fav: 'caffe',
    tr: ['chiacchierone', 'sognatore'],
    ok: () => arcDone('filosofi'),
    l: [
      'Domanda impossibile del giorno: se fumi sotto la pioggia, il fumo si bagna?',
      'Dado è in ritardo. Dado è sempre in ritardo. Lo aspetto da quindici anni.',
      'Fame chimica livello cinque. Allarme rosso.',
      '*guarda il soffitto con aria da filosofo greco*',
      ['Il gatto oggi mi ha guardato due volte. Il dossier si allunga.', 'filosofi=spia'],
      ['Il gatto mi ha giudicato di nuovo. Ha ragione lui, comunque.', 'filosofi=gatto'],
      ['Il nuovo numero del Fattone esce giovedì. Notizie gentilissime.', 'fanzine4=fattone'],
      ['Ho scritto un pezzo per la Gazzetta. Dado dice che è troppo poco elegante.', 'fanzine4=nuvola'],
      ['La Cartina di questa settimana si legge in mezzo tiro. Record.', 'fanzine4=cartina']
    ]
  },
  dado: {
    type: 'artista',
    fav: 'capp',
    tr: ['timido', 'artista'],
    ok: () => arcDone('filosofi'),
    l: [
      '*disegna il gatto per la ventesima volta*',
      'Pippo dice cose assurde, ma io le disegno e diventano belle.',
      'Mio papà diceva che ero scemo ma buono. Ci provo ancora, a essere buono.',
      'Ho disegnato tutti i divanetti del locale. Il nostro è il più comodo, per la cronaca.',
      ['Ho ritrovato l’accendino verde. Era nella mia tasca. Da tre settimane.', 'fanzine2=perfetta']
    ]
  },
  marta: {
    type: 'nottambulo',
    fav: 'affo',
    tr: ['sognatore', 'artista'],
    ok: () => arcDone('dj'),
    l: [
      '*ascolta la pioggia con le cuffie a metà sulle orecchie*',
      'Stasera la pioggia è in quattro quarti. La adoro.',
      'Ho dormito sei ore stanotte. Record mondiale.',
      ['Venerdì suoniamo insieme. Porta le orecchie.', 'dj4=insieme'],
      ['Sami e io andiamo piano. Piano piano. È bellissimo.', 'dj4=tempo']
    ]
  },
  sami: {
    type: 'musicista',
    fav: 'matcha',
    tr: ['timido', 'nerd'],
    ok: () => arcDone('dj'),
    l: [
      '*registra il soffio del vaporizzatore col microfono, serissimo*',
      'Ho... un suono nuovo. Il gatto che sbadiglia.',
      'Marta parla, io ascolto. Funziona benissimo.',
      '*sorride guardando la porta, aspettando Marta*'
    ]
  },
  ottavio: {
    type: 'nonno',
    fav: 'matcha',
    tr: ['chiacchierone', 'brontolone'],
    ok: () => arcDone('ottavio'),
    l: [
      '*ripassa il quadernetto delle parole nuove, muovendo le labbra*',
      'Oggi al circolo ho detto «bella zio» al presidente. Mi ha guardato malissimo.',
      'Il pouf mi ha battuto di nuovo. Due a zero per lui.',
      'La schiena va meglio. Sarà la medicina della dottoressa o sarà la compagnia. Io dico la compagnia.',
      ['Mia figlia oggi mi ha chiesto com’era la tisana. Si sta incuriosendo.', 'ottavio3=figlia'],
      ['Mia figlia mi ha risposto con una lettera. Con la calligrafia bella anche lei.', 'ottavio3=spiega']
    ]
  },
  lucia: {
    type: 'lettore',
    fav: 'matcha',
    tr: ['brontolone', 'romantico'],
    ok: () => arcDone('lucia'),
    l: [
      'Oggi ho riso due volte. Ne voglio tre entro venerdì.',
      '*legge un fascicolo e ogni tanto annuisce, severissima*',
      'La lavanderia qui accanto non l’ho più usata. Vengo direttamente qui.',
      ['Nello studio con le finestre si sente la pioggia. Lavoro meglio.', 'lucia3=studio'],
      ['La signora della crostata mi ha mandato i biscotti. Sto ingrassando di gratitudine.', 'lucia3=ricorso']
    ]
  },
  tonio: {
    type: 'musicista',
    fav: 'caffe',
    tr: ['sognatore', 'timido'],
    ok: () => arcDone('tonio'),
    l: [
      '*scrive rime su un tovagliolo, muovendo le labbra*',
      'Stanotte al magazzino ho trovato una rima con «bancale». Non te la dico, è brutta.',
      'Mia madre è venuta a sentirmi. Ha pianto, e poi mi ha detto che ero stonato.',
      ['Al club mi hanno richiamato. Due date. Due!', 'tonio4=palco'],
      ['Al microfono aperto ieri c’era una nonna che rappava. Distrutti tutti.', 'tonio4=ragazzi']
    ]
  },
  gaia: {
    type: 'nottambulo',
    fav: 'matcha',
    tr: ['chiacchierone', 'romantico'],
    ok: () => arcDone('gaia'),
    l: [
      'Ho staccato! E stasera non penso al reparto. Promesso.',
      '*ride forte per una cosa sul telefono, poi si scusa con tutto il locale*',
      'La psicologa mi ha detto di fare una cosa bella al giorno. Oggi era questa.',
      ['Martedì giorno libero. Sacro. Neanche il telefono.', 'gaia4=proteggi'],
      ['Kofi dice che la mia risata fa tremare i barattoli. Ne facciamo tremare uno?', 'gaia4=risata']
    ]
  },
  kofi: {
    type: 'fretta',
    fav: 'iced',
    tr: ['chiacchierone', 'sportivo'],
    ok: () => arcDone('kofi'),
    l: [
      'Pausa di dieci minuti! Asciugamano!',
      'Ama ha passato un altro esame. Ballo per tre giorni.',
      '*conta le consegne sulle dita e sorride*',
      'La gentilezza è un boomerang. Lo dico a tutti i clienti delle consegne.',
      ['Il barattolo della colletta l’ho tenuto. Ci metto le mance per il prossimo rider sfortunato.', 'kofi3=colletta'],
      ['La bici del nonno di Nico adesso ha un nome: Frigorifero.', 'kofi3=cantina']
    ]
  },
  ruggero: {
    type: 'normale',
    fav: 'caffe',
    tr: ['timido', 'brontolone'],
    ok: () => arcDone('ruggero'),
    w: () => 0.8,
    l: [
      '*ha le unghie piene di terra e non se ne vergogna più*',
      'Oggi le piante hanno bevuto bene. Io pure.',
      'Una cosa giusta al giorno. Oggi ho riparato la sedia del circolo.',
      ['Domenica ho scritto la lettera numero sei.', 'ruggero4=rispondi'],
      ['La foto del mare ce l’ho nel portafoglio. Ogni tanto la guardo.', 'ruggero4=aspetta']
    ]
  },
  vale: {
    type: 'studente',
    fav: 'capp',
    tr: ['romantico', 'artista'],
    ok: () => arcDone('vale'),
    l: [
      'Bea vi saluta tutti. Soprattutto il gatto.',
      '*fa vedere a tutti una foto di Bea con una teglia di lasagne*',
      'Mio padre adesso chiama Bea per le ricette. Mi ha sostituita.',
      'Ci sposiamo? No. Forse. Fra un po’. Non ditelo a mia madre, che compra già il cappello.'
    ]
  },
  iole: {
    type: 'nonno',
    fav: 'matcha',
    tr: ['chiacchierone', 'romantico'],
    ok: () => arcDone('campagna'),
    w: () => 0.6,
    l: [
      'Stamattina la nebbia sulla collina sembrava panna. Te l’avrei voluta far vedere.',
      '*tira fuori dalla borsa un barattolo di marmellata fatta in casa e lo lascia sul bancone*',
      ['Nostro figlio adesso viene in campagna ogni fine settimana. Con la cravatta in tasca.', 'campagna3=figlio'],
      ['La ragazza coi capelli blu sa potare meglio di Bruno. Non diteglielo.', 'campagna3=ragazzi']
    ]
  },
  bruno: {
    type: 'nonno',
    fav: 'caffe',
    tr: ['brontolone', 'sognatore'],
    ok: () => arcDone('campagna'),
    w: () => 0.6,
    l: [
      'In città piove sempre. In collina, almeno, la pioggia serve a qualcosa.',
      'Settant’anni e ho imparato a dire «chill». Me l’ha insegnato un ragazzo. Non so cosa voglia dire.',
      '*si guarda le mani sporche di terra con soddisfazione*'
    ]
  },
  joost: {
    type: 'turista',
    fav: 'bubble',
    tr: ['chiacchierone', 'sognatore'],
    ok: () => arcDone('turista'),
    w: () => 0.5,
    l: [
      'Hallo! Sono tornato. Ho sbagliato strada apposta.',
      'Ad Amsterdam piove meno di qui. Questo per me è un complimento enorme.',
      ['Ho portato altre stroopwafel. Ottavio le aspetta come Babbo Natale.', 'turista2=casa'],
      ['La mia stanza in affitto ha la vista sulla vostra insegna. Mi addormento col neon.', 'turista2=resta']
    ]
  },
  carla: {
    type: 'normale',
    fav: 'capp',
    tr: ['brontolone', 'romantico'],
    ok: () => arcDone('divanetto'),
    l: [
      'Stai seduto storto. Raddrizza la schiena. Ecco, così.',
      ['Mirko arriva tra poco. Gli tengo il bracciolo. Il suo, cioè il nostro.', 'divanetto3=insieme'],
      ['Oggi è martedì: il divanetto è mio. Mirko lo sa.', 'divanetto3=turni']
    ]
  },
  mirko: {
    type: 'normale',
    fav: 'caffe',
    tr: ['timido', 'romantico'],
    ok: () => arcDone('divanetto'),
    l: [
      'Ho sfornato alle quattro. Adesso mi merito il divanetto.',
      '*ha la farina sulle maniche e il sorriso di chi ha dormito poco*',
      'Carla dice che sto seduto meglio. Io dico che è merito suo.'
    ]
  },
  teresa: {
    type: 'lettore',
    fav: 'matcha',
    tr: ['chiacchierone', 'artista'],
    ok: () => arcDone('maestra'),
    l: [
      '*corregge il menù del locale con la penna rossa, con affetto*',
      'Oggi ho imparato una parola nuova: «fattanza». L’ho segnata nel quaderno.',
      ['Al pianoforte sono arrivata a «Per Elisa». Elisa mi perdonerà.', 'maestra2=rimandato'],
      ['Kofi ha preso nove nel tema. Nove! Gli ho messo il voto col pennarello d’oro.', 'maestra2=adulti']
    ]
  },
  salvo: {
    type: 'normale',
    fav: 'ramen',
    tr: ['brontolone', 'artista'],
    ok: () => arcDone('chef'),
    l: [
      'Il segreto del toast? Il formaggio che cola. Il resto è fuffa.',
      '*assaggia un biscotto del locale con aria professionale, poi ne prende un altro*',
      ['Stanotte il furgoncino ha finito il pane alle tre. Mirko mi ha salvato.', 'chef3=furgone'],
      ['Lunedì si cucina qui. Preparate la fame.', 'chef3=stella']
    ]
  },
  lia: {
    type: 'artista',
    fav: 'caffe',
    tr: ['artista', 'timido'],
    ok: () => arcDone('tatuaggi'),
    l: [
      '*disegna una foglia sul tovagliolo e la regala al cliente accanto*',
      'Ottavio è venuto per la seconda foglia. Dice che la prima si sentiva sola.',
      'Ho tatuato un riccio a Pippo. Voleva il gatto spia. Gli ho detto di no.'
    ]
  },
  bastiano: {
    type: 'nonno',
    fav: 'matcha',
    tr: ['chiacchierone', 'sognatore'],
    ok: () => arcDone('taxi'),
    l: [
      'Ricordatevi: dopo, non si guida. Chiamate il taxi. Ve lo dice uno che ne sa.',
      'Vengo a piedi, adesso. Piano. E vedo cose che dalla macchina non vedevo.',
      ['Il ragazzo nuovo del taxi mi chiama ogni sera per sapere come va. Bravo ragazzo.', 'taxi2=smetti'],
      ['Kofi col taxi è un disastro con le marce, ma con la gente è un maestro.', 'taxi2=insegna']
    ]
  },
  nina: {
    type: 'studente',
    fav: 'iced',
    tr: ['sportivo', 'sognatore'],
    ok: () => arcDone('skater'),
    l: [
      '*fa girare piano la ruota dello skateboard, ascoltandola*',
      'Oggi il ginocchio va. Domani vediamo. Un giorno alla volta, dice Carla.',
      ['Le ragazze del parcheggio hanno imparato l’ollie. Ho urlato più io di loro.', 'nina2=insegna']
    ]
  },
  gianni: {
    type: 'lettore',
    fav: 'smooth',
    tr: ['nerd', 'chiacchierone'],
    ok: () => arcDone('piante'),
    l: [
      '*appoggia l’orecchio a una piantina e annuisce come a una confidenza*',
      'Oggi la piantina è di cattivo umore. Ha visto il gatto.',
      'Nuovo episodio del podcast: intervista al vaporizzatore. Ha poco da dire, ma lo dice bene.'
    ]
  },
  viola: {
    type: 'artista',
    fav: 'matcha',
    tr: ['artista', 'romantico'],
    ok: () => arcDone('attrice'),
    l: [
      '*ripete un monologo sottovoce, e alla fine fa un piccolo inchino al gatto*',
      'Stasera ho la replica. L’onda forse arriva. Va bene: poi scende.',
      'La psicologa dice che sono brava a respirare. Non me l’avevano mai detto.'
    ]
  },
  franco: {
    type: 'musicista',
    fav: 'caffe',
    tr: ['sognatore', 'chiacchierone'],
    ok: () => arcDone('hippie'),
    l: [
      '*accorda la chitarra degli adesivi, canticchiando «Fumo sulla collina»*',
      'Pace e amore, ragazzi. E il volume basso dopo mezzanotte, che c’è Nico che dorme.',
      'Nel 1975 suonavamo in un garage. Adesso suoniamo in un weed shop. Si migliora.'
    ]
  },
  rita: {
    type: 'musicista',
    fav: 'choc',
    tr: ['romantico', 'brontolone'],
    ok: () => arcDone('hippie'),
    l: [
      'Franco sbaglia ancora il ritornello. Da cinquant’anni. Ormai è il suo stile.',
      '*si sistema il fiore nei capelli bianchi, come nel 1975*',
      'Il basso pesa più di una volta. O sono io che peso meno. Si suona lo stesso.'
    ]
  },
  abdou: {
    type: 'normale',
    fav: 'smooth',
    tr: ['sognatore', 'sportivo'],
    ok: () => arcDone('tetti'),
    l: [
      '*ha la terra sotto le unghie e un rametto di basilico nel taschino*',
      'Oggi sei tetti. Domani sette. La città diventa verde un tetto alla volta.',
      'A Saint-Louis la pioggia è una festa. Qui è un’abitudine. Ma le piante sono contente uguale.'
    ]
  },
  mara: {
    type: 'normale',
    fav: 'caffe',
    tr: ['chiacchierone', 'sognatore'],
    ok: () => arcDone('gemelle'),
    l: [
      'Stasera guida Mira. Io parlo col gatto.',
      'Sette minuti più piccola, sette volte più simpatica.',
      '*fa le facce buffe alla sorella da un tavolo all’altro*'
    ]
  },
  mira: {
    type: 'normale',
    fav: 'matcha',
    tr: ['brontolone', 'timido'],
    ok: () => arcDone('gemelle'),
    l: [
      '*fa tintinnare le chiavi della macchina: stasera guida lei*',
      'Chi guida non fuma. L’ho fatto scrivere anche sul portachiavi.',
      'Mara ride per tutte e due. Io controllo per tutte e due. Funziona.'
    ]
  },
  matteo: {
    type: 'normale',
    fav: 'caffe',
    tr: ['romantico', 'timido'],
    ok: () => arcDone('papa'),
    l: [
      '*fa vedere a tutti l’ultimo disegno di Emma: un papà con una padella gigante*',
      'Sabato frittelle al cioccolato. Salvo dice che sono pronto.',
      'Emma ha chiesto un aquilone nuovo. Più grande. Per l’albero, dice.'
    ]
  },
  kiki: {
    type: 'influencer',
    fav: 'affo',
    tr: ['chiacchierone', 'artista'],
    ok: () => arcDone('influencer'),
    l: [
      '*fa una foto al gatto, poi la cancella e lo accarezza*',
      'Oggi è mercoledì: telefono spento. Mi sento leggera come una nuvola.',
      'I miei follower chiedono di questo posto. Io dico solo: andateci e non fate foto.'
    ]
  },
  aurelio: {
    type: 'nonno',
    fav: 'matcha',
    tr: ['brontolone', 'chiacchierone'],
    ok: () => arcDone('poliziotto'),
    l: [
      '*controlla per abitudine che la porta abbia il bollino 18+, poi annuisce soddisfatto*',
      'Briscola, Ruggero? Stasera mi rifaccio.',
      [
        'Ai ragazzi del martedì ho insegnato la regola d’oro: chi guida non fuma. L’hanno tatuata sul cuore. Lia l’ha tatuata sul braccio a uno.',
        'aurelio3=lezioni'
      ],
      ['Ruggero mi ha regalato un pomodoro della serra. Il più buono della mia vita. Non lo dico a mia moglie.', 'aurelio3=ruggero']
    ]
  }
};

// legami di partenza tra personaggi che restano: [a, b, da quando, che legame]
const KSEED = [
  ['pippo', 'dado', () => arcDone('filosofi'), () => 'migliori'],
  ['rosa', 'pippo', () => arcDone('filosofi'), () => 'amici'],
  ['rosa', 'dado', () => arcDone('fanzine'), () => 'amici'],
  ['marta', 'sami', () => arcDone('dj'), () => 'coppia'],
  ['rosa', 'ottavio', () => arcDone('ottavio'), () => 'amici'],
  ['lucia', 'pippo', () => arcDone('lucia'), () => 'amici'],
  ['tonio', 'marta', () => arcDone('tonio') && arcDone('dj'), () => 'amici'],
  ['gaia', 'kofi', () => arcDone('gaia') && arcDone('kofi'), () => 'migliori'],
  ['rosa', 'kofi', () => arcDone('kofi'), () => 'amici'],
  ['ruggero', 'ottavio', () => arcDone('ruggero'), () => 'amici'],
  ['ruggero', 'lucia', () => arcDone('ruggero') && arcDone('lucia') && fl('ruggero2=lucia'), () => 'amici'],
  ['iole', 'bruno', () => arcDone('campagna'), () => 'sposati'],
  ['carla', 'mirko', () => arcDone('divanetto'), () => 'coppia'],
  ['franco', 'rita', () => arcDone('hippie'), () => 'migliori'],
  ['mara', 'mira', () => arcDone('gemelle'), () => 'famiglia'],
  ['matteo', 'salvo', () => arcDone('papa') && arcDone('chef'), () => 'amici'],
  ['nina', 'carla', () => arcDone('skater') && arcDone('divanetto'), () => 'amici'],
  ['aurelio', 'ruggero', () => arcDone('poliziotto') && fl('aurelio3=ruggero'), () => 'amici'],
  ['abdou', 'lucia', () => arcDone('tetti') && fl('tetti1=lucia'), () => 'amici'],
  ['iole', 'ottavio', () => arcDone('campagna'), () => 'amici']
];

// incontri tra storie diverse: succedono una volta sola, quando i due si trovano allo stesso tavolo
const XS = [
  {
    id: 'x_rosa_marta',
    w: ['rosa', 'marta'],
    req: () => arcDone('filosofi') && arcDone('dj'),
    l: [
      [0, 'Tu sei quella della consolle! Io abito proprio qui sopra.'],
      [1, 'Oddio. Ti sveglio, la notte?'],
      [0, 'Fra’, mi addormento col tuo basso che passa dal pavimento. Meglio di una ninna nanna.'],
      [1, '*ride* Allora venerdì ti dedico un pezzo. Si chiamerà «Il soffitto di Nico».'],
      [0, 'Ciuffo vuole i diritti d’autore. In croccantini.']
    ]
  },
  {
    id: 'x_ottavio_pippo',
    w: ['ottavio', 'pippo'],
    req: () => arcDone('ottavio') && arcDone('filosofi'),
    l: [
      [0, 'Giovanotto, lei che parla tanto: mi dice una parola nuova per il quadernetto?'],
      [1, '*si illumina* «Sbatti». Vuol dire «che fatica».'],
      [0, '*scrive* Sbatti. E se volessi dire che mi piace una cosa?'],
      [1, '«Spacca.»'],
      [0, 'La briscola del martedì spacca, ma alzarsi dal pouf è uno sbatti.'],
      [1, '*con le lacrime agli occhi* Dado, vieni a sentire. Abbiamo un nuovo maestro.']
    ]
  },
  {
    id: 'x_ottavio_lucia',
    w: ['ottavio', 'lucia'],
    req: () => arcDone('ottavio') && arcDone('lucia'),
    l: [
      [0, 'Signora avvocata, una domanda tecnica. Se nel testamento lascio i pouf al circolo, è valido?'],
      [1, 'È valido. Ma è una punizione crudele per il circolo.'],
      [0, '*ride così forte che il cappello gli scivola*'],
      [1, '*ride anche lei, poi si guarda intorno, sorpresa*'],
      [1, 'Ho fatto una battuta. Ho fatto una battuta davvero.'],
      [0, 'Ne faccia altre. Alla nostra età bisogna ridere almeno tre volte al giorno.']
    ]
  },
  {
    id: 'x_gaia_vale',
    w: ['gaia', 'vale'],
    req: () => arcDone('gaia') && arcDone('vale'),
    l: [
      [1, 'Scusa... tu sei l’infermiera che ride forte? Me l’hanno indicata come attrazione del locale.'],
      [0, '*ride forte, appunto* Colpevole.'],
      [1, 'Io sono quella che ha nascosto la fidanzata dietro un letto pieghevole.'],
      [0, 'E come è finita?'],
      [1, 'Con mio padre che mangia tre porzioni di lasagne. E lei?'],
      [0, 'Con nove ore di sonno e una psicologa con le scarpe da ginnastica.'],
      [1, 'Brindiamo alle cose dette ad alta voce.'],
      [0, 'Alle cose dette ad alta voce.']
    ]
  },
  {
    id: 'x_kofi_tonio',
    w: ['kofi', 'tonio'],
    req: () => arcDone('kofi') && arcDone('tonio'),
    l: [
      [1, 'Tu sei il rider della bici rubata? Il quartiere non parla d’altro.'],
      [0, 'E tu sei quello della strofa lenta! La canto in bici, sotto la pioggia.'],
      [1, 'Sto scrivendo un pezzo sui turni di notte. Mi manca una strofa su chi consegna.'],
      [0, 'Allora scrivi questo: la notte la città mangia, e noi siamo le forchette.'],
      [1, '*resta a bocca aperta, poi tira fuori il quaderno* Fra’. Questa me la rubo.'],
      [0, 'Te la regalo. È un boomerang: torna.']
    ]
  },
  {
    id: 'x_ruggero_lucia',
    w: ['ruggero', 'lucia'],
    req: () => arcDone('ruggero') && arcDone('lucia'),
    l: [
      [0, 'Avvocata. La devo ringraziare, o la devo pagare?', 'ruggero2=lucia'],
      [0, 'Lei è l’avvocata di cui parlano tutti? Quella delle finestre che si aprono?', 'ruggero2=serra'],
      [1, 'Lei mi deve un pomodoro della serra. Uno dei suoi. Ho sentito che sono i migliori.'],
      [0, '*sorride, un po’ arrugginito* Gliene porto una cassetta.'],
      [1, 'Una cassetta è corruzione. Uno basta.'],
      [0, 'Allora uno. Ma grosso.']
    ]
  },
  {
    id: 'x_dado_sami',
    w: ['dado', 'sami'],
    req: () => arcDone('filosofi') && arcDone('dj'),
    l: [
      [0, '*disegna in silenzio*'],
      [1, '*registra in silenzio*'],
      [0, '...'],
      [1, '...'],
      [0, '*gli mostra il disegno: Sami con le cuffie, e la pioggia che entra nel microfono*'],
      [1, '*gli fa sentire nelle cuffie il suono della matita di Dado sul foglio*'],
      [0, 'È la conversazione più bella che ho avuto quest’anno.'],
      [1, 'An-anche io.']
    ]
  },
  {
    id: 'x_marta_gaia',
    w: ['marta', 'gaia'],
    req: () => arcDone('dj') && arcDone('gaia'),
    l: [
      [0, 'Anche tu lavori di notte? Si riconoscono subito, quelli della notte.'],
      [1, 'Dalle occhiaie?'],
      [0, 'Dagli occhi che brillano lo stesso.'],
      [1, 'Io ho imparato a staccare, finalmente. Un giorno libero vero a settimana.'],
      [0, 'Insegnamelo. Io stacco solo quando mi si scarica il telefono.'],
      [1, 'Primo passo: lascia le cuffie a casa, il martedì.'],
      [0, '*guarda le cuffie come un figlio* ...Ci proverò.']
    ]
  },
  {
    id: 'x_kofi_ottavio',
    w: ['kofi', 'ottavio'],
    req: () => arcDone('kofi') && arcDone('ottavio'),
    l: [
      [1, 'Giovanotto, lei è quello che porta le pizze in bici anche con la grandine?'],
      [0, 'Pioggia, vento, neve: Kofi consegna!'],
      [1, 'Da giovane facevo il postino. In bici anch’io. Le salite di questo quartiere le conosco tutte.'],
      [0, 'Allora mi dica la strada senza salite per via del Pozzo!'],
      [1, 'Non esiste. Ma c’è un bar a metà dove ti offrono un bicchiere d’acqua. Diga che la manda Ottavio.'],
      [0, '*ride* Dica, non diga.'],
      [1, 'Ecco, adesso anche lei mi corregge. Come mia figlia.']
    ]
  },
  {
    id: 'x_tonio_ruggero',
    w: ['tonio', 'ruggero'],
    req: () => arcDone('tonio') && arcDone('ruggero'),
    l: [
      [0, 'Tu sei quello della serra. Nico dice che hai ricominciato da zero.'],
      [1, 'E tu sei quello del microfono. Pure tu, no? Da zero.'],
      [0, 'Da zero no. Da un quaderno vecchio.'],
      [1, 'Io da un orto di due metri per due.'],
      [0, '*alza la canna* A chi ricomincia da una cosa piccola.'],
      [1, 'A chi ricomincia.']
    ]
  },
  {
    id: 'x_pippo_gaia',
    w: ['pippo', 'gaia'],
    req: () => arcDone('filosofi') && arcDone('gaia'),
    l: [
      [0, 'Lei è infermiera? Posso fare una domanda impossibile di medicina?'],
      [1, 'Se è sul gatto spia, no.'],
      [0, '...Come fa a saperlo?'],
      [1, 'Lo sanno tutti, Pippo. È sul giornale.'],
      [0, '*si gira verso il gatto* Ci ha venduti. Lo sapevo.'],
      [1, '*ride fortissimo, e tremano due barattoli*']
    ]
  },
  {
    id: 'x_vale_lucia',
    w: ['vale', 'lucia'],
    req: () => arcDone('vale') && arcDone('lucia'),
    l: [
      [1, 'Mi hanno detto che sei la ragazza delle lasagne. Se tuo padre non si fosse fatto vivo, sappi che facevo causa.'],
      [0, '*ride* A mio padre? Per cosa?'],
      [1, 'Per mancata lasagna. Un reato gravissimo.'],
      [0, 'Bea ti adorerà. Vieni a cena, domenica?'],
      [1, 'Io a cena da qualcuno? Di domenica? ...Ci vengo. Porto io il vino. E il codice civile, non si sa mai.']
    ]
  },
  {
    id: 'x_salvo_abdou',
    w: ['salvo', 'abdou'],
    req: () => arcDone('chef') && arcDone('tetti'),
    l: [
      [1, 'Lei è lo chef del furgoncino? Ho dei pomodori dai tetti. Dodici chili.'],
      [0, '*ne addenta uno come una mela, chiude gli occhi* ...Sole. Questo pomodoro sa di sole. In città!'],
      [1, 'Il sole sui tetti è lo stesso della campagna. Basta salire.'],
      [0, 'Da domani il toast della fame chimica ha il pomodoro dei tetti. Lo scrivo sul furgone.']
    ]
  },
  {
    id: 'x_lia_ottavio',
    w: ['lia', 'ottavio'],
    req: () => arcDone('tatuaggi') && arcDone('ottavio'),
    l: [
      [1, 'Signorina, a settantadue anni si può fare un tatuaggio? Mia figlia sverrà.'],
      [0, 'Si può. Piccolo. Cosa vuole?'],
      [1, 'Una foglia. E sotto, piccola piccola, la data in cui sono entrato qui la prima volta.'],
      [0, '*sorride* È il tatuaggio più bello che mi abbiano chiesto quest’anno.']
    ]
  },
  {
    id: 'x_bastiano_kofi',
    w: ['bastiano', 'kofi'],
    req: () => arcDone('taxi') && arcDone('kofi'),
    l: [
      [0, 'Ragazzo, tu che conosci le strade. Quella in salita dietro il mercato, di notte, è pericolosa.'],
      [1, 'Lo so! C’è la buca che ti mangia la ruota.'],
      [0, 'E c’è la signora del terzo piano che aspetta il figlio alla finestra. Se la vedi, salutala.'],
      [1, 'Le strade le conosco. Le persone no. Me le insegni?'],
      [0, 'È la cosa più bella che mi abbiano chiesto da quando non guido più.']
    ]
  },
  {
    id: 'x_gianni_sami',
    w: ['gianni', 'sami'],
    req: () => arcDone('piante') && arcDone('dj'),
    l: [
      [0, 'Tu sei quello che registra la pioggia? Io registro le piante. Siamo colleghi.'],
      [1, 'Le p-piante... fanno un suono?'],
      [0, 'Bassissimo. Bisogna ascoltare con il cuore. E con un microfono molto buono.'],
      [1, '*gli presta il suo microfono migliore, in silenzio*'],
      [0, '*commosso* È l’inizio di una grande collaborazione.']
    ]
  },
  {
    id: 'x_viola_gaia',
    w: ['viola', 'gaia'],
    req: () => arcDone('attrice') && arcDone('gaia'),
    l: [
      [0, 'Anche tu ordini la tisana? Pensavo di essere l’unica in un weed shop.'],
      [1, 'Siamo un club. Le ragazze della tisana.'],
      [0, 'Io la prendo perché il fumo mi fa venire l’onda. Il panico, dico.'],
      [1, 'Io perché domani alle sei sono in reparto. E perché qui le tisane le fanno col cuore.'],
      [0, 'Brindiamo con la tisana alle cose che ci curano davvero?'],
      [1, 'Alla psicologa con le scarpe da ginnastica. E alla tua, con la pianta enorme.']
    ]
  },
  {
    id: 'x_franco_marta',
    w: ['franco', 'marta'],
    req: () => arcDone('hippie') && arcDone('dj'),
    l: [
      [0, 'Ragazza, il tuo pezzo con la pioggia. Nel 1975 avremmo venduto l’anima per un suono così.'],
      [1, 'E io venderei l’anima per suonare la chitarra come lei. Ho sentito «Fumo sulla collina».'],
      [0, 'Facciamo uno scambio? Io ti insegno tre accordi, tu mi insegni a usare quel coso coi bottoni.'],
      [1, 'La consolle? Affare fatto. Ma il ritornello lo canta Rita.']
    ]
  },
  {
    id: 'x_mira_aurelio',
    w: ['mira', 'aurelio'],
    req: () => arcDone('gemelle') && arcDone('poliziotto'),
    l: [
      [1, 'Signorina, ho visto il cartello sul suo portachiavi. «Chi guida non fuma.»'],
      [0, 'Me lo sono fatto fare io. Mia sorella ride.'],
      [1, 'In trentacinque anni di servizio, è la frase più intelligente che abbia letto su un portachiavi.'],
      [0, '*arrossisce* ...Lo dica a mia sorella. Ad alta voce.'],
      [1, 'Lo farò. Con il tono da commissario.']
    ]
  },
  {
    id: 'x_kiki_pippo',
    w: ['kiki', 'pippo'],
    req: () => arcDone('influencer') && arcDone('filosofi'),
    l: [
      [1, 'Tu sei quella dei duecentomila follower? Io ho un giornale. Lo leggono in quaranta. Il gatto compreso.'],
      [0, 'Quaranta lettori veri valgono più di duecentomila pollici.'],
      [1, '...Lo posso scrivere? Prima pagina: «L’influencer dice che il giornale vince».'],
      [0, 'Scrivilo. Ma niente foto.']
    ]
  },
  {
    id: 'x_teresa_kofi',
    w: ['teresa', 'kofi'],
    req: () => arcDone('maestra') && arcDone('kofi'),
    l: [
      [1, 'Maestra! Ho scritto la lettera ad Ama in italiano. Senza errori. Quasi.'],
      [0, '*tira fuori la penna rossa per abitudine, poi la rimette via* Fammi leggere.'],
      [1, '«Cara Ama, qui piove sempre ma la gente è calda come a Kumasi.»'],
      [0, '*si commuove* Non c’è niente da correggere. Proprio niente.']
    ]
  },
  {
    id: 'x_joost_ottavio',
    w: ['joost', 'ottavio'],
    req: () => arcDone('turista') && arcDone('ottavio'),
    l: [
      [0, 'Signor Ottavio! Ho portato le stroopwafel. Le ha mangiate tutte l’altra volta.'],
      [1, 'Sei. Le ho contate anch’io. Le ho segnate nel quadernetto: «stroopwafel, droga olandese».'],
      [0, '*ride piegandosi in due, e sbatte la testa contro la lampada*'],
      [1, 'Ragazzo, sei troppo alto per l’Italia.']
    ]
  }
];

// epiloghi: qualche giorno dopo la fine della storia, il personaggio torna e racconta com'è andata
const epiDopo = (id, g) => arcDone(id) && st.day >= ((st.arcDay || {})[id] || 0) + (g || 6);
const XEPI = [
  {
    id: 'e_tonio',
    w: ['tonio'],
    req: () => epiDopo('tonio'),
    l: [
      [0, 'Mi ha chiamato una radio. Non quella grande: una piccola, di quartiere. Vogliono «Turno di notte».'],
      [0, 'Ho detto di sì a una condizione: che la mandino alle tre di notte. Per quelli del magazzino.'],
      [0, 'Il primo giorno ti ricordavi la strofa lenta. Ti devo una strofa, ormai.', 'tonio1=fan'],
      [0, 'Il primo giorno mi hai lasciato essere solo Tonio. Adesso sono solo Tonio, ma con un microfono.', 'tonio1=solo'],
      [0, '*appoggia sul bancone il quaderno vecchio* Questo lo lascio qui. Se qualcuno ha bisogno di ricominciare, che lo legga.']
    ]
  },
  {
    id: 'e_gaia',
    w: ['gaia'],
    req: () => epiDopo('gaia'),
    l: [
      [0, 'In reparto abbiamo fatto una cosa. Una stanzetta con un divanetto e le tisane. Per noi, tra un turno e l’altro.'],
      [0, 'L’abbiamo chiamata «il weed shop». Senza weed, eh. Ma col divanetto.'],
      [0, 'Una collega giovane mi ha detto che si sente spenta. Le ho dato il numero della psicologa con le scarpe da ginnastica.'],
      [0, 'È così che si fa, no? Quello che hanno fatto per te, lo fai per qualcun altro.']
    ]
  },
  {
    id: 'e_kofi',
    w: ['kofi'],
    req: () => epiDopo('kofi'),
    l: [
      [0, 'Notizia! Ama viene in Italia, quest’estate! Un tirocinio all’ospedale, quello di Gaia!'],
      [0, 'La porto qui il primo giorno. Le faccio vedere il barattolo, il divanetto, Nico, il gatto.'],
      [0, 'Le dirò: questo è il quartiere che ha lanciato il boomerang. Adesso tocca a noi.']
    ]
  },
  {
    id: 'e_ruggero',
    w: ['ruggero'],
    req: () => epiDopo('ruggero'),
    l: [
      [0, 'Mia figlia è venuta. Qui. Ieri, mentre eri di là.'],
      [0, 'Si è seduta a quel tavolo. Non abbiamo parlato tanto. Mi ha chiesto delle piante.'],
      [0, 'Le ho spiegato come si cura una pianta che sembrava morta. Lei ha detto: «Come te». Poi è andata via.'],
      [0, 'Torna sabato. Ha detto sabato.']
    ]
  },
  {
    id: 'e_vale',
    w: ['vale'],
    req: () => epiDopo('vale'),
    l: [
      [0, 'Mia madre si è iscritta a un gruppo di genitori. Quelli che hanno figli come me. Ci va il giovedì.'],
      [0, 'Dice che ci sono signore che piangevano tanto, all’inizio. Adesso organizzano le grigliate.'],
      [0, 'Mio padre non ci va. Ma la porta in macchina, e la aspetta fuori. Ogni giovedì.'],
      [0, 'Il tempo non è un no. Avevi ragione tu.', 'vale3=tempo'],
      [0, 'Gli avevo scritto chi era Bea. Adesso lo sa meglio di me.', 'vale3=scrivi']
    ]
  },
  {
    id: 'e_ottavio',
    w: ['ottavio'],
    req: () => epiDopo('ottavio'),
    l: [
      [0, 'Ho riempito il quadernetto. Tutto. Duecento parole.'],
      [0, 'Ne ho fatto una fotocopia per il circolo. La chiamano «la Bibbia di Ottavio».'],
      [0, 'Mia moglie rideva sempre delle parole nuove. Le scriveva sul frigo. Adesso le scrivo io.'],
      [0, '*picchietta il quaderno* Al frigo ci sono arrivato. Mi manca solo di saper dire «fra’» come si deve.']
    ]
  },
  {
    id: 'e_lucia',
    w: ['lucia'],
    req: () => epiDopo('lucia'),
    l: [
      [0, 'Il mio vecchio capo è venuto nel mio studio. Voleva convincermi a tornare.'],
      [0, 'Gli ho aperto la finestra. Ha detto: «Che fa?». Ho detto: «Le faccio sentire la pioggia. Da voi non si sente».'],
      [0, 'Se n’è andato. Io ho riso. Quattro volte, oggi. Nuovo record.']
    ]
  },
  {
    id: 'e_marta',
    w: ['marta'],
    req: () => epiDopo('dj', 8),
    l: [
      [0, 'Il pezzo con la pioggia l’hanno messo in una playlist enorme. Gente in Giappone ascolta la tua vetrina.'],
      [0, 'Nei crediti abbiamo scritto: «registrato in un weed shop dove piove sempre».'],
      [0, 'Sami voleva scrivere anche il nome del gatto. Gli ho detto che il gatto vuole restare anonimo.']
    ]
  },
  {
    id: 'e_bastiano',
    w: ['bastiano'],
    req: () => epiDopo('taxi'),
    l: [
      [0, 'Ho cominciato a fare il volontario. Accompagno a piedi le persone anziane alle visite. Il tassista a piedi.'],
      [0, 'Ieri una signora mi ha detto: «Lei cammina piano come piace a me». È stato il complimento più bello in trent’anni.'],
      [0, 'Gli occhi peggiorano. Ma le orecchie, ragazzo mio, ci sentono benissimo. La città la riconosco dai rumori.']
    ]
  },
  {
    id: 'e_nina',
    w: ['nina'],
    req: () => epiDopo('skater', 8),
    l: [
      [0, 'Notizia: ho fatto un ollie. Piccolo. Basso. Sul tappeto della palestra. Carla ha urlato come allo stadio.'],
      [0, 'Il medico dice che posso, piano. Il dolore c’è ancora certi giorni, ma non comanda più lui.'],
      [0, 'Il kickflip del tramonto aspetta. Prima o poi.']
    ]
  },
  {
    id: 'e_teresa',
    w: ['teresa'],
    req: () => epiDopo('maestra'),
    l: [
      [0, 'Mi hanno chiamata dalla mia vecchia scuola. Vogliono che vada a leggere le storie ai bambini il venerdì.'],
      [0, 'Ho detto di sì. Senza campanella. Senza registro. Solo le storie.'],
      [0, 'Il primo venerdì ho letto la storia di un weed shop sotto la pioggia. Versione per bambini: c’erano solo il gatto e le tisane.']
    ]
  },
  {
    id: 'e_viola',
    w: ['viola'],
    req: () => epiDopo('attrice'),
    l: [
      [0, 'Lo spettacolo va in tournée. Dieci città. Dieci palchi nuovi. Dieci onde, forse.'],
      [0, 'La psicologa mi ha dato i compiti per il viaggio: respirare, chiamare se serve, non vergognarmi.'],
      [0, 'In ogni città cercherò un posto come questo. Ma lo so già: non lo troverò.']
    ]
  },
  {
    id: 'e_aurelio',
    w: ['aurelio'],
    req: () => epiDopo('poliziotto'),
    l: [
      [0, 'Mia nipote è venuta qui con me. Ha visto il nonno commissario giocare a briscola con un uomo che ha arrestato.'],
      [0, 'Ha detto: «Nonno, sei cambiato». Io ho detto: «No, ho solo smesso di guardare dalla parte sbagliata».'],
      [0, 'Comunque ho vinto io. Due a uno. Lo scriva sul giornale.']
    ]
  },
  {
    id: 'e_iole',
    w: ['iole'],
    req: () => epiDopo('campagna'),
    l: [
      [0, 'Sotto la quercia abbiamo fatto una festa. Cinquant’anni di matrimonio. C’erano i ragazzi, nostro figlio, i vicini.'],
      [0, 'Bruno ha ballato. Bruno non balla dal 1977.'],
      [0, 'Abbiamo brindato a te. Con la tisana. Bruno con altro. *ride*']
    ]
  }
];
