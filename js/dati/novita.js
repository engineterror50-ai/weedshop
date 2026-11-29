// Novità del gioco raccontate da Nico (il ragazzo di sopra), quando il giocatore riapre il gioco.
// Una riga per ogni aggiornamento che interessa al giocatore (non le cose tecniche nostre).
// In fondo le più nuove. L'id non va mai cambiato: serve a ricordare cosa il giocatore ha già sentito.
const NOVITA = [
  {
    id: 'regia',
    t: 'Ho chiesto ai clienti di raccontarti una cosa alla volta. Quando qualcuno vuole parlarti, vedrai una stellina sopra la sua testa: toccalo quando sei pronta, e il locale ti aspetta.'
  },
  {
    id: 'vite',
    t: 'Ho conosciuto tanta gente nuova, con tante storie da raccontare. E ognuno ha la sua, sai? Nessuno vive la vita di un altro.'
  },
  {
    id: 'calendario',
    t: 'Adesso il locale ha il suo calendario: le stagioni, le feste, i compleanni dei tuoi habitué. Dai un’occhiata al pannello «Giorno», ci trovi anche chi festeggia domani.'
  },
  {
    id: 'comodita',
    t: 'Nelle impostazioni ora puoi regolare la musica, gli effetti e la pioggia, uno per uno. E anche la velocità del testo, o farlo più grande. Per i miei occhi rossi è una benedizione.'
  },
  {
    id: 'alice',
    t: 'Uno di questi giorni passerà una ragazza col telefono a faccia in giù. Domenica ha un pranzo difficile. Falla stare, se ne ha bisogno.'
  },
  {
    id: 'leo',
    t: 'C’è un signore che è appena uscito dopo tanti anni. Quando Ottavio sarà di casa, prima o poi lo vedrai al tavolo della briscola. Trattamelo bene.'
  },
  {
    id: 'tema',
    t: 'Ho rimesso a nuovo un po’ di cose: le icone nei pannelli, le monete con la fogliolina, e una ghirlanda lungo i muri che cambia con le stagioni. D’inverno si accendono le lucine!'
  },
  {
    id: 'diario',
    t: 'Quando torni dopo un po’, ti racconto io cosa è successo al locale mentre non c’eri. Ma le storie aspettano te: quelle succedono solo quando ci sei.'
  },
  {
    id: 'mente',
    t: 'Ho notato una cosa, fra’: i tuoi clienti hanno ognuno il suo carattere. Si ricordano le cose, si raccontano le novità, ogni tanto bisticciano e poi fanno pace. Ascoltali: non dicono mai due volte la stessa cosa. E nel Diario c’è scritto com’è fatto ognuno.'
  },
  {
    id: 'aggiornamenti',
    t: 'Da oggi, quando sistemo qualcosa, lo trovi subito: il locale si rinfresca da solo, in un momento tranquillo, senza perdere niente. Io poi ti racconto cosa è cambiato.'
  },
  {
    id: 'mondo',
    t: 'Sai, fra’, il quartiere ormai vive da solo. Ognuno insegue un suo sogno, a volte ti chiederanno un parere, e succedono storie che nessuno ha scritto: amici in pensiero, cotte da confessare, vecchi rivali allo stesso tavolo. Le trovi nel Diario, alla voce Vite.'
  },
  {
    id: 'cortesie',
    t: 'E hanno imparato la gentilezza: si offrono una canna, si cedono il posto, si prestano l’ombrello. Chi riceve, di solito ricambia. Chi non ricambia mai... beh, se lo ricordano.'
  },
  {
    id: 'corrado',
    t: 'Pippo e Dado hanno un’idea gigante: un giornale del locale. Se te lo chiedono, dagli il permesso: sono innocui. Quasi.'
  },
  {
    id: 'parole',
    t: 'Ho l’impressione che i tuoi clienti abbiano sempre qualcosa di nuovo da dire. Pensieri, chiacchiere, perfino le dicerie sul giornale: non ne senti mai due uguali. Come al mercato, fra’.'
  },
  {
    id: 'gocce',
    t: 'I ragazzi mi hanno insegnato una cosa: si chiama Gocce. Fanno le foto al locale, alla pioggia, a loro stessi, e se le mettono a vicenda il cuoricino. Le trovi nel Diario. Mettine uno anche tu, ogni tanto: ci tengono più di quanto dicono.'
  },
  {
    id: 'tempo',
    t: 'Il tempo passa anche per i tuoi clienti, fra’: c’è chi si sposa, chi diventa genitore, chi parte e poi torna. E il locale se lo ricorda: le foto più belle finiscono al muro, e chi si siede sempre allo stesso tavolo un giorno ci trova il suo nome.'
  },
  {
    id: 'club',
    t: 'Sai che i tuoi clienti hanno cominciato a fondare dei club? Il gruppo di lettura, gli scacchi, il coro... Si ritrovano qui una volta a settimana. E se un giorno ti chiedono di ospitare una serata, digli di sì: ne vale la pena.'
  },
  {
    id: 'weedshop',
    t: 'Fra’, hai visto? Sotto casa mia c’è un weed shop! Divanetti, la serra col coltivatore, i barattoli con le cime... Ci passo tutte le sere. Due regole: niente esagerare, e solo maggiorenni.'
  },
  {
    id: 'cast',
    t: 'Fra’, ho conosciuto un sacco di gente nuova qui sotto! Due tizi che parlano col gatto, una DJ che registra la pioggia, un signore di settantadue anni alla sua prima volta, un rapper che lavora al magazzino... Ognuno ha una storia. Ascoltali, eh.'
  },
  {
    id: 'animazioni',
    t: 'Fra’, guarda i tavoli: c’è chi si rolla la canna col grinder, chi lecca la cartina, chi accende e tira, chi fa le bolle col bong e poi tossisce. E dopo un po’... occhi a fessura, ridarella e fame chimica. Che spettacolo.'
  },
  {
    id: 'passala',
    t: 'Fra’, adesso tra amici allo stesso tavolo la canna gira: se la passano! E dietro il bancone il budtender pesa le cime, macina e rolla. Quando fumano in tanti, sotto il soffitto si forma una nuvoletta. E guarda il filmato all’inizio: è tutto nuovo.'
  },
  {
    id: 'quattroventi',
    t: 'Fra’, notizie grosse! Alle 4:20 del pomeriggio tutto il locale accende insieme. La serra cresce durante il giorno e la sera si raccoglie. Chi ha la fame chimica si compra un dolce. E puoi comprare la cappa aspirafumo e le lampade viola per la serra. Ah, il gatto starnutisce se fumate troppo.'
  },
  {
    id: 'stili',
    t: 'Fra’, è arrivata roba nuova in negozio! Tre stili per il locale (Reggae, Coffeeshop di Amsterdam, Giungla verde), la vetrina dei bong da collezione, il distributore di cartine, la banca dei semi, e per il vaporizzatore il bong, la lampada lava, la finitura Purple Haze e gli adesivi con la foglia. E tra i clienti vedo un sacco di dreadlocks e berretti rasta.'
  },
  {
    id: 'musica',
    t: 'Fra’, tocca il giradischi! Adesso ci sono Radio Reggae, il Rap del divanetto e il Dub notturno, ognuna con i suoi pezzi: «Fumo in levare», «Turno di notte», «Eco nella serra»... Li suoniamo noi, qui dentro, nota per nota.'
  },
  {
    id: 'gente',
    t: 'Fra’, il quartiere si è riempito di storie nuove! Due nonni che coltivano canapa in collina, un olandese che si perde sempre, due che litigano per il divanetto, una maestra in pensione, uno chef stellato col furgoncino, un tassista che riporta a casa chi ha fumato, perfino un commissario in pensione. Ascoltali tutti.'
  },
  {
    id: 'semi',
    t: 'Fra’, roba da matti: adesso la gente qui si inventa le storie da sola! Sfide su chi ne sa di più, regali a sorpresa, lezioni al tavolo, amici che si presentano altri amici, malintesi, scommesse sulla pioggia, talenti nascosti. Dipende da chi sono, da cosa amano e da cosa hanno vissuto insieme. Nessuna è uguale a un’altra: le trovi nel Diario, sotto Vite.'
  },
  {
    id: 'banco',
    t: 'Fra’, ho rifatto il banco da capo! Varietà vere: Lemon Haze, White Widow, Wedding Cake, Tangie, Blueberry nel bong, Skunk di mezzanotte, Orange Bud al vapo. In vetrina brownie, space cake, Donut Hash, Lemon Pie e il Milkshake Herbs. E per i palati fini le riserve premium delle farm artigianali, col sigillo dorato. La tisana resta, per chi guida. In cucina adesso si fanno gli edibili: burro di canapa, hash, farina… sperimenta!'
  },
  {
    id: 'isola',
    t: 'Fra’, abbiamo rivoltato il locale! Il bancone adesso è un’isola in mezzo alla sala: sopra i barattoli di vetro con le cime, davanti la vetrina coi bong, le pipe, l’hash e il rosin. Ai lati divanetti e tavolini bassi, roba da stravaccarsi. E la gente finalmente chiede le cime come si deve: «due grammi di Lemon Haze». La radio poi si sente da subito: tocca il giradischi e cambia stazione, ogni pezzo ha la sua melodia.'
  },
  {
    id: 'gesti',
    t: 'Fra’, guardali bene adesso: aprono la bustina, macinano col grinder, stendono la cartina, caricano, rollano, leccano, chiudono e accendono. La canna si accorcia a ogni tiro, la cenere finisce nel posacenere, il fumo esce dal naso o ad anelli. Col bong l’acqua gorgoglia e la camera si riempie, e qualcuno tossisce. Il vapo ha il pallone che si sgonfia. E chi è fatto… ride da solo, si guarda le mani, viaggia nello spazio, va in para, sprofonda nel divanetto. Gli edibili? Salgono piano.'
  },
  {
    id: 'primipiani',
    t: 'Fra’, trucchetto: se tocchi uno che sta rollando, accendendo, tirando dal bong o che è partito per lo spazio, in alto a sinistra ti compare il suo primo piano, tutto ingrandito. Solo se lo tocchi tu, eh: poi sparisce da solo.'
  }
];

// Il diario della notte: piccole cose successe mentre il gioco era chiuso.
// Solo cose leggere, senza effetti sul gioco: le storie e le vite succedono solo davanti al giocatore.
// {n} = un habitué, {A} e {B} = una coppia, {fav} = cosa ordina di solito, {o} = accordo maschile/femminile.
const NOTTE = {
  sempre: [
    'Stanotte ha piovuto senza smettere. Davanti alla porta c’è una pozzanghera a forma di cuore.',
    'Un gatto randagio ha dormito sotto la tettoia. Stamattina se n’è andato, ma ha lasciato le impronte sul vetro.',
    'Qualcuno ha lasciato un mazzo di margherite sulla soglia. Senza biglietto.',
    'Il lampione davanti al locale ha tremolato tutta la notte, come se volesse dire qualcosa.',
    'Il fornaio dell’angolo ha lasciato due biscotti avvolti nella carta, appesi alla maniglia.',
    'Un bambino ha disegnato col dito una foglia sul vetro appannato.',
    'Il vento ha portato una cartolina da chissà dove. C’è scritto solo «Ci vediamo presto».'
  ],
  gatto: [
    'Il gatto ha dormito tutta la notte sul bancone, sopra il registratore di cassa.',
    'Il gatto ha fatto la guardia alla porta. Ha catturato una foglia.'
  ],
  habitue: [
    '{n} è passat{o}, ha trovato chiuso e ha lasciato un biglietto sotto la porta: «Torno domani. Tienimi il tavolo».',
    '{n} è passat{o} di qui sotto la pioggia e ha salutato la vetrina con la mano.',
    '{n} ha lasciato un biglietto: «Mi è mancato il mio {fav}».',
    '{n} si è fermat{o} sotto la tettoia ad aspettare che spiovesse, guardando dentro il locale buio.'
  ],
  coppia: [
    '{A} e {B} si sono riparati sotto la tettoia, abbracciati, finché non ha smesso di piovere.',
    '{A} e {B} sono passati di qui tenendosi per mano. Hanno indicato il loro tavolo, ridendo.'
  ],
  // una cosa tutta loro, per i personaggi che sono di casa
  chiave: {
    rosa: 'Nico ha annaffiato le piante del locale dalla finestra di sopra. Dice che avevano sete, e che le ha salutate una per una.',
    pippo: 'Pippo ha lasciato un biglietto sotto la porta: «Domanda impossibile della notte: le stelle fumano?».',
    dado: 'Dado ha disegnato il gatto sul vetro appannato. Con gli occhiali da spia.',
    marta: 'Marta ha registrato la pioggia sotto la tettoia, alle tre di notte. Dice che era in quattro quarti.',
    sami: 'Sami ha lasciato un microfono appeso alla tettoia. Per non perdersi la pioggia di stanotte.',
    ottavio: 'Ottavio è passato col cappello, ha letto l’orario sulla porta e ha detto «sbatti». Lo ha sentito il fornaio.',
    lucia: 'Lucia è passata con un fascicolo sotto il braccio. Ha guardato dentro e ha sorriso. Una volta sola, ma l’ha fatto.',
    tonio: 'Tonio ha provato una strofa nuova davanti alla vetrina, dopo il turno al magazzino. Il lampione ha tremolato a tempo.',
    gaia: 'Gaia è passata dopo il turno di notte, ha guardato dentro e ha riso da sola. Forte.',
    kofi: 'Kofi è passato in bici e ha suonato il campanello due volte davanti alla porta. Il suo modo di dire «buonanotte».',
    ruggero: 'Ruggero ha lasciato davanti alla porta una piantina in un vaso, con un biglietto: «Per il bancone».',
    vale: 'Vale e Bea hanno lasciato una teglia di lasagne avvolta nella stagnola, appesa alla maniglia.',
    iole: 'Iole e Bruno hanno lasciato una cassetta di mele della collina davanti alla porta, con un biglietto: «Per il gatto no».',
    joost: 'Joost è passato in bici sotto la pioggia, ha suonato il campanello e ha urlato «Tot snel!».',
    bastiano: 'Bastiano è passato a piedi, piano, e ha toccato la vetrina come si saluta un amico.',
    salvo: 'Il furgoncino di Salvo si è fermato qui davanti alle tre di notte. Ha lasciato un toast incartato sulla maniglia.',
    lia: 'Lia ha disegnato col gessetto una foglia sul marciapiede davanti alla porta.',
    gianni: 'Gianni ha registrato la pioggia sulla tua vetrina. Dice che la piantina gli ha chiesto di farlo.',
    franco: 'Qualcuno ha suonato «Fumo sulla collina» sotto la tettoia. Stonato. Sembrava Franco.',
    abdou: 'Abdou ha lasciato un vasetto di basilico dei tetti sul davanzale.',
    teresa: 'Teresa ha lasciato un biglietto con la calligrafia più bella del mondo: «Bravi tutti, anche il gatto».'
  }
};
