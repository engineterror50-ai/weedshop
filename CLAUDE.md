# Appunti per Claude — «Fumo sotto la pioggia»

Questo file viene letto automaticamente all'inizio di ogni sessione. Serve per riprendere il lavoro esattamente da dove era rimasto.

## Il progetto e la visione

Gioco **cozy incrementale in pixel art** ambientato in un **weed shop** notturno sotto la pioggia (nato come copia di «Caffè sotto la pioggia» e poi trasformato: non deve assolutamente sembrare la caffetteria di prima), con **storie potenzialmente infinite** create dai clienti e da come il giocatore interagisce con loro. Deve **toccare il cuore**: anche temi forti e attuali (depressione, perdita del lavoro, lutto…) trattati con delicatezza. Grafica caruccia e curata, gioco attivo (non un semplice clicker).

Preferenze dell'utente:

- Comunicare **in italiano**, in modo chiaro e senza gergo.
- Ogni blocco di lavoro va **messo online**: PR verso `main` e merge (GitHub Pages pubblica da `main`).
- Finire sempre il lavoro iniziato: **non lasciare niente rotto** (test verdi prima di consegnare).
- Gli screenshot del risultato sono graditi.
- **Ogni aggiornamento che interessa al giocatore va annunciato da Nico** (il ragazzo che abita sopra il locale, ha preso il posto di Nonna Rosa; nel codice l'id è ancora `rosa`): aggiungere una riga in fondo a `NOVITA` (`js/dati/novita.js`), con un id nuovo e un testo nella voce di Nico (giovane, entusiasta, un po' di gergo: «fra'»). Le cose tecniche nostre (test, codice, correzioni invisibili) no. Mai cambiare l'ordine o gli id: `st.nov` conta quante novità il giocatore ha già sentito.
- Nome del gioco: **«Fumo sotto la pioggia»** (anche nel titolo della schermata iniziale).
- **Gergo vero dei fumatori** nelle chiacchiere (girare/chiudere una canna, tiro, cime, cartine, «sono cotto», «in para», fame chimica…). Le tisane restano nelle storie delicate.
- **Solo adulti**: nessun minorenne tra i clienti o nelle storie (Leo è stato portato a 19 anni). Avviso 18+ nella schermata iniziale e sulla porta. Mai presentare la cannabis come cura per depressione o ansia.
- Palette: verde neon (`--pink` in CSS ora vale `#5ee38a`), fondi verde scuro, accenti viola delle luci da coltivazione.

## Struttura (sito statico, nessuna build)

Script classici (non moduli ES) che condividono lo scope globale: funziona da `file://` e su GitHub Pages. Ordine di caricamento in `index.html`:

1. `js/motore/base.js` (e `js/motore/icone.js`, che però si carica dopo base e prima dei dati)
2. `js/dati/`: personaggi, storie, mondo, frasi, animali, vite, vite-nuove, calendario, novita, intrecci, segreti, voci, trame, cortesie, giornale, grammatica, social, tempo, club (solo contenuti)
3. `js/motore/`: icone (subito dopo base.js), stato, citta, audio, simulazione, disegno-persone, disegno-locale, animali, vita, mente, trame, cortesie, giornale, social, tempo, club, regia, calendario, attivo, atmosfera, interfaccia, risultati, guida, ritorno, avvio, aggiorna

Altri file: `css/stile.css`, `sw.js` (service worker), `manifest.webmanifest`, `icone/`, `docs/come-aggiungere-contenuti.md` (guida per aggiungere personaggi/storie/vite/incroci/frasi), `README.md`, `tools/` (simulazione del ritmo).

## Come si lavora

- Formattazione: `npx prettier --write <file>` (config in `.prettierrc.json`: printWidth 140, singleQuote, arrowParens avoid, trailingComma none).
- Test veloce dei contenuti: `node tests/dati.js` (coerenza storie, fili, incroci, ricette, e che ogni script sia nella lista `FILE` di `sw.js`).
- Test completo nel browser: `NODE_PATH=$(npm root -g) node tests/smoke.js` (Playwright e Chromium sono già installati).
- Simulazione del ritmo: `NODE_PATH=$(npm root -g) node tools/ritmo-bot.js <attivo|rilassato> <ore> out.json` e poi `node tools/ritmo-report.js out.json`.
- Git: lavorare sul ramo indicato dalla sessione; aprire PR verso `main`, fare merge, poi riallineare il ramo (`git fetch origin main && git merge --ff-only origin/main && git push`).

## Trappole già scoperte

- La regola CSS `canvas{position:fixed;inset:0;...}` vale per tutti i canvas: quelli dentro i pannelli (`#mcan`, `#mdraw`) devono avere `position:static`.
- **Ogni nuovo file** va aggiunto anche alla lista `FILE` di `sw.js` (il test lo controlla).
- **A OGNI PUBBLICAZIONE aumentare `VERSIONE` in `sw.js`** (formato `weed-vN`; il service worker cancella solo le cache che iniziano con `weed-`, così non tocca quelle del caffè sullo stesso dominio; il salvataggio è `weed_pioggia_v2`): è il segnale con cui chi sta giocando riceve subito la versione nuova (`aggiorna.js`). Senza, l'aggiornamento arriva solo a chi riapre il gioco.
- Nomi globali: evitare collisioni con `window` (es. `moveTo` è stato rinominato `walkTo`) e tra file (tutti gli script condividono lo stesso spazio: un `const` ripetuto blocca tutto il gioco all'avvio; es. `burst` esiste in atmosfera.js, in audio.js si usa `noiseHit`). Dopo aver aggiunto funzioni globali, aprire la pagina e controllare che non ci siano errori.
- Nei test il salvataggio include `tutOff:1, introDone:1` e `incT=1e12; machTilt=0`, altrimenti guida, intro e incidenti casuali interferiscono. Lo splash viene saltato con `navigator.webdriver` (a meno di `?splash`).
- `CHAP_PER_DAY=3`: massimo 3 capitoli al giorno, uno per storia. Nei test azzerare `st.ds.chap`. Per l'ora di punta, azzerare `st.ds.rushPlan=[]`.
- **Regia nei test**: `startGame` mette `regia.off = true` (altrimenti un racconto in corso mette in pausa ciò che si prova). La regia si accende solo nel suo test e nel gioco accelerato. `clear()` chiama `regiaReset()`. Se un test svuota `scenes`, la regia lo capisce da sola (`!scenes.includes(regia.live)`).
- Durante un racconto (`regia.live`): niente nuovi clienti, la fila non perde pazienza, niente ora di punta, bisogni o imprevisti, l'orologio si ferma, le altre scene aspettano. Con un pannello aperto il racconto si ferma.
- **Vite uniche**: `st.fU` / `st.f2U` sono le vite (FILI / FILI2) già prese da qualcuno; una vita non si ripete mai per un'altra persona. Quando finiscono, servono vite nuove.
- **Vite per le persone giuste** (`vite-nuove.js`): `solo: 1` = la vita capita solo a chi passa `ok` (mai a caso: temi delicati, mamme, papà). `{o}` nelle battute delle vite singole diventa «o»/«a» secondo il nome (`donna(r)`, lista `NOMI_F`; `gO` in `vita.js`). Le vite a due restano neutre (usare `{B}` invece di lui/lei).
- `storyNote` deve aspettare che non ci siano finestre di scelta aperte.
- `present()` deve ignorare le persone morte.
- `offsetParent` è null per gli elementi fixed: usare `getClientRects`.
- Ricominciare usa `location.replace(location.pathname+'?nuova=1')` più il flag `resetting` (corsa di scrittura di localStorage in Chromium).
- Le modifiche con sostituzioni di testo possono fallire in silenzio su codice formattato: verificare sempre che siano avvenute. Succede anche copiando un test da un altro (es. il test di Leo ricavato da quello di Alice): dopo la copia cercare con grep che non resti niente del vecchio.
- Nel tutorial il primo cliente resta seduto finché non arriva il passo dei cocci (altrimenti, con un giocatore lento, il passo veniva saltato).
- Mente: nelle frasi a due `{B}` è sempre «l'altra persona rispetto a chi parla in quella riga»; `{o}` è il genere di chi parla, `{X:o}` quello di `{X}`. Mai lui/lei per l'altra persona. Nei test con `page.evaluate` su stringa, mai commenti `//` su una riga che continua (usare `/* */`).
- Nei test delle storie c'è `playArc(id, capitoli, chiFarUscire, storiePrima)` e `aspettaNota(regex)` (in `tests/smoke.js`): usarli per ogni storia nuova.
- Storie «in corso» senza più personaggi nel locale (spariti prima della fine della scena) si liberano da sole dopo 8 secondi (`arcVia` in `tryStory`). Nei test: liberare sempre anche le sedie (`slots…occ/dirty/res`) prima di far partire una storia. La prova di Leo una volta su molte non ha chiuso il quinto capitolo: se ricapita, indagare. Lo stesso è successo una volta alla storia `fanzine` (quarto capitolo non chiuso, poi giornale «undefined»): al secondo giro tutto verde. Se ricapita spesso, indagare i tempi di `playArc`.
- Temi forti (Gaia, Vale; prima nel caffè Davide): approccio di messaggistica sicura. Niente dettagli sui metodi, finale con speranza possibile, `nota` finale con aiuto concreto (numeri di supporto). Mantenere questo approccio per tutti i temi forti.

## Mappa dei sistemi

- **Mente dei personaggi** (`motore/mente.js` + `dati/voci.js`): il cuore di come i clienti parlano e si legano.
  - Carattere: 8 manopole 0–1 (`pers(o)`: soc, cal, iro, sens, ape, rom, bro, ene) da tratti (`TRATTI_P`), tipo (`TIPO_P`) e personaggi chiave (`MENTI_K`, obbligatorio per ogni KEYS: il test lo controlla), più uno scarto fisso per persona. Ne viene lo stile di risposta (`stileDi`: caldo, ironico, timido, brontolone, entusiasta) e gli interessi (`interessi` → argomenti di `TEMI`). Anche i clienti di passaggio hanno un tratto (`c.tr`, `menteArrivo`), che passa all'habitué in `makeReg`.
  - Umore e memoria nel salvataggio: `reg.mn = { u, mem[24], k[] }` (`memo`, `ricordoDi`, `umoreOra`). `menteArrivo`/`menteCongedo` all'ingresso e all'uscita (`reg.vd` ultimo giorno, `reg.gap`).
  - Legami: `st.rel[k]` ha anche `a` affetto, `fi` fiducia, `at` attrazione, `te` tensione, `n`, `ld`, `top` (argomenti recenti), `lit` (1 = litigheranno, 2 = arrabbiati). `rv(R)` inizializza i vecchi salvataggi. `advanceRel(A, B, es)` gestisce proposta e pace, poi `relCresce` fa crescere i numeri (con l'esito `es` della conversazione) e decide i passaggi (conoscenti → amici/cotta/rivali, amici → migliori o cotta, cotta → coppia, coppia → proposta, rivali → pace, litigio → chiarimento).
  - Conversazioni: `relScene` → a volte una scenetta di `REL` (con `scegli` per coppia), di solito `conversa(a, b, R)` (saluto `APRI`/`APRI_R`, argomenti scelti per voglia: interessi, ricordi, notizie, chi è giù si confida, futuro; `CHIUDI`). Prima volta: `REL.intro` o `primaConv`. Litigi `LITE` e chiarimenti `CHIARO`.
  - Notizie: `st.news` (max 40), `notizia(k, A, B)`, chi sa cosa in `mn.k`; si raccontano in conversazione (`notiziaPer`) se chi ascolta conosce uno dei due.
  - Pensieri: `pensiero(c)` (attesa, tavolo sporco, caffè perfetto, ritorno dopo giorni, traguardi, umore, ricordi, interessi, tratti, chi c'è nel locale, ora e tempo, frasi dei personaggi chiave). Saluti tra tavoli `salutaTavoli`. Reazioni dei presenti `evento(k, A, B)` (fidanzati, coppia, pace, litigio, cocci). Tocco `tocco(c)` per affetto e stile.
  - **Frasi costruite a pezzi** (`dati/grammatica.js`, `GRAM`): modelli con `{pezzo}` (anche `{pezzo_cap}`), varianti per stile `nome_stile`, e per circostanza `nome@circostanza` (tempo, ora, stagione, umore felice/giu, locale pieno/vuoto, festa: `circostanze(c)`), che si aggiungono e pesano il doppio. `gram(k, own, sty, tags)` in `mente.js`. Usate da `pensiero` (pensieri), `conversa` (chiacchiere `domanda`/`risposta`) e dal giornale (`breve`, `diceria`). Circa 188.000 frasi possibili (il test le conta).
  - **Niente ripetizioni**: `scegli(pool, chiave, chi)` ricorda le frasi sentite nel locale (`st.vu`) e quelle dette da ognuno (`.ud`); `fresco()` fa preferire gli argomenti con frasi ancora nuove. Usare sempre `scegli` al posto di `pick` per le frasi.
  - Diario: carattere, umore e ricordo nella scheda Habitué (`carattereN`, `umoreN`, `ricordoN`); stato del legame in Legami (`relN`).

- **Mondo che va avanti da solo** (`motore/trame.js` + `dati/trame.js`):
  - Progetti (`PROGETTI`, `reg.pj = {id, s, d, ok, ult, cf, par, pronto}`, finiti in `reg.pjF` e `st.pjLog`): al massimo `1 + regs/6` (max 4) insieme, a chi ha `f>=3` e `v>=5`; una tappa per visita (`mondoArrivo`, chiamata da `menteArrivo`), traguardo con `pjFine` (dipende da umore, tifo degli amici, il tuo parere). Ciò che hanno da raccontare va in `c.pq` e `pensiero()` lo dice per primo (`daDire`).
  - Parere: `parereScena(c)` (in `onSit`): ti chiedono un consiglio (consola/sprona/scherza, `PARERE`); se va bene per il carattere (`parereVa`) aiuta il progetto; al traguardo te lo ricordano (`PARERE_DOPO`).
  - Quartiere: `st.qz` (evento in corso), `quartiereGiorno()` in `startDay`; se ne parla in `pensiero`/`conversa` (`mondoPensieri`, `mondoTemi`, che aggiunge anche i progetti degli amici).
  - Storie nate da sole: `TRAME` + `TRAME_CAST` (chi può viverle), `st.tr` in corso (max 2, una nuova al giorno, `trameNuova`), `st.trF` finite (Diario › Vite, rileggibili), `st.trFatte` (mai la stessa per gli stessi). `trameTick` → `trConvoca` (già seduti insieme, uno raggiunge l'altro con `trRaggiungi`, o li fa arrivare: `newCust`/`spawnGroup` con `trU`) → `trAvvia` (scena `story: 'trama'`, passa dalla regia, `MOM_DAY.trama = 3`). Segnalini delle scelte: `st.flags['tr<u>_<valore>'] = '1'`. `updScene` chiama `onEnd(sc)`.
- **Storie a pezzi** (`motore/semi.js` + `dati/semi.js`): il gioco inventa storie nuove con chi c'è. `SEMI` (sfida, lezione, presenta, regalo, tifo, ricordo, malinteso, scommessa, talento) con mucchi di frasi per stile (`fr[k][stile]` + `tutti`), argomenti da `ARGO` (uno per ogni argomento di `TEMI`: `{T} {gara} {dono} {dono2} {impara} {cosa} {posto}`, anche `_cap`), `{R}` = una storia vissuta insieme (`st.trF[].ids`). `SEMI_CAST` trova chi può viverli (passioni in comune, carattere, legami, progetti); `trameNuova` mescola i candidati (`semiCandidati`, pesi `SEMI_PESO`) con le TRAME scritte a mano. `semiCostruisci` sceglie subito le frasi e salva la storia in `st.trGen[id]` (id `g<n>`; `trDi(id)` trova sia TRAME sia quelle costruite; `semiPulisci` toglie quelle non più in corso). Effetti come dati: `fx` (`semiFx`: rel, umore, ricordo, affetto, presenta, spinta, notizia; `{s:'@scelta', fx}`), esiti `calc: 'sfida'|'pioggia'` (`SEMI_CALC`). Il test `dati.js` controlla ogni seme e conta le storie possibili (circa 54 milioni).
- **Gentilezze** (`motore/cortesie.js` + `dati/cortesie.js`): `cortesiaOrdine` (quando un habitué arriva al bancone, un conoscente seduto offre; chi ha ricevuto ricambia; promesse `R.pr`), `cortesiaPosto` (in `serve`, tavoli pieni: un amico cede il posto, se no un amico stretto che non si alza = memoria `sgarbo`), `cortesiaUscita` (pioggia: ombrello prestato `R.omb`, poi `cortesieTick` lo fa restituire o chiedere). Conto dei favori `R.fav[id]`, `saldo`; chi offre sempre senza ricevere: memoria `sbilancio`. Nel Diario dei legami: `cortN`.
- **Giornale del locale** (`motore/giornale.js` + `dati/giornale.js`): dopo la storia di Pippo e Dado (`arcDone('fanzine')`, nome in `st.flags.fanzine4` → `GZ_NOMI`), `giornaleGiorno()` in `startDay` fa uscire un numero ogni 3 giorni (`st.gz = {n, next, ed[max 8], d, served}`, `gzEsci`). Pezzi: prima pagina e cronaca (`GZ_PESO`), smentite, risposta all'annuncio (`relCresce` tra chi ha la stessa passione), dicerie (`ed.dic`, vere o false), sogni, curiosità, annuncio, meteo, corsivo. `gzLegge(c, r)` (da `menteArrivo`): chi arriva lo legge (`r.gzL`), impara le notizie (`ed.ids`), reagisce (citato, smentisce, arrossisce). Diario › Giornale (`giornaleHTML`, archivio `data-gz`).
- **Gocce, il social del quartiere** (`motore/social.js` + `dati/social.js`): `socialeTick` (ogni 6-10 s): un habitué seduto decide se fare una foto (`soVoglia`; tipi `SO_TIPI`: selfie, insieme (l'altro può dire no), tazza (caffè perfetto), pioggia, gatto, rifatta (copia una foto amata)) → `soPosta`: foto vera ritagliata dalla tela `lo` (`soScatta`, 64×48, solo le ultime 14 tengono l'immagine), didascalia a pezzi (`GRAM.didascalia_<tipo>`), hashtag. Oppure qualcuno (anche non presente) guarda il feed: `soReagisce` (cuori, commenti per stile, condivisioni). `st.so = {n, posts[max 30]}`. Diario › Gocce (`socialHTML`): il tuo cuore (`soMioCuore`) e commento (`soMioCommento`, l'autore risponde) fanno affezionare. Pensieri (`soPensieri`), foto della settimana sul giornale (`soFotoSettimana`).
- **Il tempo che lascia tracce** (`motore/tempo.js` + `dati/tempo.js`): `tempoGiorno()` in `startDay` (dal giorno 8, metà dei giorni): matrimonio (fidanzati da 6+ giorni → `sposati`), bambino (`R.bebe`), trasloco (`r.lontano`: viene più di rado), partenza (`r.via` = giorno del ritorno, `r.luogo` [per, da]), pensione (`r.pens`). `tempoPeso(r)` in `regWeight`. `tempoArrivo` (da `menteArrivo`) racconta ritorni, bambini, matrimoni. Notizie nuove in `NOTIZIE` e `GZ_PEZZI` (`solo: 1` = notizie di una persona sola). Il locale ricorda: `tempoTracce()` appende al muro le foto più amate di Gocce (`st.muro`, max 3, nei posti dei muri liberi dalle insegne: `muroPosti`, `drawMuro` dopo `drawRoom`), targhetta sul tavolo di chi ci siede da sempre (`st.targhe`, `drawTarga` in `drawTable`), giornale appeso al bancone (`drawGiornaleBancone`), pagina «Il locale ricorda» in Diario › Vite (`tempoHTML`, `st.tracce`).
- **Club e compagnie** (`motore/club.js` + `dati/club.js`): `clubGiorno()` in `startDay`: nasce un club (`CLUB_TIPI`, uno per argomento di `TEMI`) se ci sono 3+ appassionati e 2 si conoscono, fondato dal più socievole (`st.club = [{id, m, f, d, g (giorno 0-6 = (day-1)%7), riun, sera, chiesto}]`, max 4); entra chi è amico stretto di un membro, esce chi ha tensione ≥55. `clubPeso` (in `regWeight`): nel giorno del club i membri vengono di più. `clubArrivo` (da `menteArrivo`): incontro (`riun`, legami +), frasi del club. `clubChiede` (in `onSit`): dopo 3 incontri il fondatore chiede di ospitare la serata (scelta); se sì, il giorno dopo `clubAtm` +5 Atmosfera, notizia e traccia. Diario › Legami (`clubHTML`). Notizie con nome (`news.t` → `{T}` nel giornale).
- **Storie** (`js/dati/storie.js`, ARCS): capitoli con `req` (anche `'a|b'`), flag `end`, `rand:{from,p}` (inizio in un giorno casuale), `gap` (giorni tra capitoli), `calc:{flag,values,fn}` (finale calcolato da più scelte), `whoBy` (chi compare in base a un flag), `nota` (finestra di aiuto alla fine). Ricompensa con `reward(sec)` basata su `incomeRef()`.
- **Personaggi chiave** (`intrecci.js`): KEYS/KSEED diventano clienti abituali speciali (`ensureKeyRegs`). Ci sono gli incroci XS (`tryCross`) e gli epiloghi XEPI. Le vite autonome sono FILI e FILI2 (coppie, `startDuo`), più `socialAI`, `ritual()` e gli amici reciproci.
- **Regia** (`regia.js`): un momento importante alla volta (scene con `story`, cioè `big`). Chi aspetta mostra la stellina (`invite`, `drawInvite`); parte se lo tocchi (`regiaTap`), se il bancone è libero o dopo `REGIA_WAIT`. Testo grande in alto (`#regia`, tocca per avanzare: `regiaNext`), luce abbassata intorno (`regiaDraw`), respiro `REGIA_REST`, limiti al giorno `MOM_DAY` (vite 4 visite, incontri 2), capitoli e vite a turno (`capTurno`, `regiaVita`). Fine giornata: «Stasera ti hanno raccontato qualcosa: …» (`st.ds.mlog`).
- **Calendario** (`dati/calendario.js` + `motore/calendario.js`): anno di 40 giorni, 4 stagioni da 10 (`cal(d)` → anno, i, s, g; `CAL0=20`: il giorno 1 è il primo d'autunno, l'anno comincia a primavera; `dataN`). Il tempo segue la stagione (`STAGIONI[].wx` in `rollWx(d)`). 13 `FESTE` fisse (`ev` riusa EVENTS, `wx`, `atm`, `tipi`, `regali`, frasi `l`); nome mostrato con `giornoEv`. Compleanni: fissi per i personaggi chiave (`COMPLEANNI`, frase `COMPL_L`, scena con scelta `compleanno()`, il festeggiato passa da solo con `calTick`), «a caso ma fisso» per gli altri (`complI`, festa piccola in `calOnSit`). Anniversari delle coppie 40 giorni dopo `rel.d` (`calAnniv` in relScene, `calRitoAnniv` in ritual). Ultima sera dell'anno: riepilogo `calFineAnno` (foto di inizio anno `st.yr`). Pannello Giorno: `calHTML` (striscia dei 10 giorni, prossime feste/compleanni/anniversari). Fuori dalla finestra foglie, petali, lucciole (`calParts`/`calDraw`). Orologio: «7 aut · 12:00».
- **Fumo, gesto per gesto** (`motore/fumo.js`, rifatto da capo): `c.smk = {ph, t, len, cen, hold, es, et, pal, tap, az, azT, n, affonda}`. Canna: `FASI_CANNA` apre (bustina) → grinda → cartina → carica → rolla → lecca → chiude → accende → fuma (tiro con brace forte, `hold` trattiene, `es` espira: bocca/naso/anelli con `esala`, `S.len` si accorcia, cenere picchiettata) → finito (mozzicone, `tbl.cicche`, a volte ne rolla un'altra). Bong: grinda → carica → tiri con gorgoglio e camera che si riempie, tosse, ricarica ogni 3. Vapo: il pallone (`pal`) si gonfia (`scalda`) e si sgonfia a ogni tiro. Chi è fatto (`fattoTick`): ridarella, `mani`, `trip` (spirale colorata, `viaggio`), `lampada`, fame chimica, `para` (solo da cotto), `affonda`; sguardi in `sguardoFumo` (usato da `drawPerson`). Edibili: `edibileTick` (morsi, poi l'effetto sale). Particelle `filo`, `nube`, `vapore`, `trip`, `sudore` in `drawPartFumo`. Chi fuma non usa telefono/libro (`c.act` azzerato). Budtender: `drawLavoroBudtender` (pesa con la pinza e insacchetta, macina, rolla, prepara il bong); il barattolo della varietà ordinata si apre sul bancone.
- **Primi piani** (in `fumo.js`): `PP` = chi si inquadra; `ppMomento(c)` dice se sta facendo un gesto bello (con la didascalia), **mai automatici** (l'utente non li vuole: riempirebbero lo schermo), solo `ppTocca(c)` (tocco su un cliente seduto, in `avvio.js`), `drawPrimoPiano()` alla fine di `render` copia e ingrandisce un pezzo della tela `lo` (44×38) in alto a sinistra. Mai durante racconti, pannelli, minigiochi, tutorial, filmato. Spegnibili: `st.ppOff` (Impostazioni, pulsante `ppb`).
- **Fumo e animazioni a tema** (vecchia descrizione, in parte superata da `fumo.js`): `fumoKind(c)` = canna/bong/vapo; fasi `c.smk.ph` rolla → lecca → accende → fuma; `c.tiri` (3 = `c.fatto`: occhi socchiusi, testa che ciondola, `c.ride` ridarella, emote `fame` che compra un dolce, resta di più), `c.tosse` (bong), la canna che passa tra amici (`c.senzaT`, particella `canna` con gravità `ay`), cenere, anelli. Budtender al lavoro (`b.job` pesa/macina/rolla, `drawLavoroBudtender`). `drawFoschia`, `drawCappa` (miglioramento `cappa`), serra che cresce con `st.tod` e `raccoltoSerra()` in `startDay` (miglioramento `lampade`). Le 4:20: `quattroventiTick` (`st.ds.v420`, segreto `quattroventi`), festa del 420 (primavera, giorno 5). Bisogno `accendino`.
- **Personalizzazioni a tema**: miglioramenti `collezione` (bong da collezione), `dispenser` (cartine e accendini: niente bisogni cartine/accendino), `semi` (banca dei semi, +10% sul fumo a livello); stili `reggae`, `amsterdam`, `jungla` (decori in `drawRoom`); vaporizzatore: finiture `canapa`/`haze`, adesivi `foglia`/`pace`/`alieno`, accessori `bong`/`lava`; neon `alieno`, `bong`, «FUMO», «HIGH». Personaggi: pettinature 15 dreadlocks e 16 berretto rasta, accessori `occhialisole` e `foglia` (maglietta), tipo di cliente `fattone`.
- **Gioco attivo** (`attivo.js`):
  - ora di punta (`rush`, moltiplicatore fino a x3);
  - bisogni ai tavoli (`NEEDS`, `tapNeed`);
  - incidenti (macchina storta, ombrelli dimenticati).
- **Minigiochi** (`risultati.js`):
  - possono partire solo dal pulsante;
  - risultato animato;
  - latte art a mano libera (`manoScore`: F1 su griglia 48, soglie .72/.45).
- **Pianta del locale** (`citta.js`): il bancone è un'isola al centro (`counterX`…`CEND`, larghezza `CW`), i divanetti con tavolino basso stanno ai lati: colonne pari a sinistra, dispari a destra (`colX[k]`, `colsLato`, `colL()`, `zone(n)` = tratti di muro con finestre). Non usare più `W - n` per il bancone: usare `CEND - n`. Chi ordina sta davanti al bancone (`counterX + 18`), la fila va verso la porta. Il bancone si disegna a y 129.5 (la corsia `LANE` gli passa davanti). Sopra: cassa, cupola degli edibili, barattoli con le cime delle varietà in menu (`cimeBancone`), vaporizzatore; davanti tre teche (bong e pipe, hash e derivati, cartine e grinder).
- **Ordini al bancone** (`ordineFrase` in `simulazione.js`): le cime si chiedono a grammi («Due grammi di Lemon Haze»), il bong si carica, il vapo si scalda; la canna base è la «Critical della casa». Mai far chiedere «una canna» al bancone.
- **Radio**: suona da subito (non serve il giradischi, che la arricchisce); compressore e melodia per brano (`melodia`, `basso` in `audio.js`) perché si senta anche dal telefono.
- **Menu del weed shop** (`MENU` in `mondo.js`, gli id restano quelli del caffè per i salvataggi): varietà vere (Lemon Haze, White Widow, Wedding Cake, Tangie, Skunk, Orange Bud al vapo, Blueberry nel bong), edibili (brownie, space cake, Donut Hash, Lemon Pie, Milkshake Herbs), tisana della casa senza THC (per chi guida o non fuma: la ordinano Gaia, Bastiano, Aurelio, Mira…), riserve premium `prem1-3` di farm inventate (Nebbia Farms, Lupo Selvatico, Tetti Verdi Co.: **mai nomi di marchi veri**). Colore delle varietà in `STRAIN_COL` (`stato.js`), da cui viene `FUMABILI`; icone sul tavolo in `drawItem`.
- **Cucina degli edibili** (`INGR`, `RICETTE`, `labTry`): ingredienti burro di canapa, hash, farina, limone, fragola… (gli id sono quelli vecchi: caffe = burro di canapa, cannella = hash, ghiaccio = farina, arancia = limone, matcha = fragola). Le ricette scoperte entrano nel menu (`availMenu`, `itemOf`).
- **Personalizzazioni**:
  - macchina del caffè (`MACH`, `drawMachine`);
  - insegne al neon sui muri (`NEONS`, `wallSlots`, `drawNeons` dopo `lighting()`).
- **Accoglienza** (`guida.js`):
  - scena d'introduzione (`INTRO`): Nonna Rosa spiega che contano le storie, non solo le monete;
  - **tutorial a passi** (`TUT`, stato `tut`): Nico resta nel locale (`TUT_STAY`) e fa provare tutto: primo cliente, toccare chi è seduto, un bisogno, un ordine speciale, cocci, tavolo sporco, monete, barista, macchina in tilt, il primo racconto (Gino, il garzone del vecchio forno, `GINO`, scena `noAuto` che parte solo toccando la stellina; poi diventa l'habitué `r_gino` con la storia «Il garzone del forno» nel Diario; non usare nomi dei personaggi chiave, es. Aldo esiste già), Diario, Atmosfera, saluto. I clienti di prova hanno `c.tut` (pazienza infinita, si siedono sempre, `forceSpecial`, `noDirty`). Durante `tut` niente clienti normali, storie, imprevisti casuali, e l'orologio è fermo. «Salta il tutorial» chiude tutto (`tutEnd(true)`). Parte solo nelle partite nuove (giorno 1, meno di 10 serviti);
  - consigli sulle novità (`GUIDA`, anello `#gring`), che scattano quando serve dopo il tutorial.
- **Musica** (`audio.js` + `STATIONS` in `mondo.js`): brani originali generati nota per nota (niente canzoni vere: diritti d'autore). Stazioni con `stile` (lofi, reggae, rap, dub, jazz) e `songs` `{t, bpm, prog: [[radice midi, tipo accordo]]}`; `battuta(t, S0, brano, n)` suona una battuta per stile; ogni brano dura 24 battute (`mSong`, `mBar`); `musE` è l'eco del dub; `changeStation` mostra stazione e titolo.
- **Comodità e suoni**: tre volumi separati (`st.vol = {m, s, a}` 0–100: musica `musG`, effetti `sfxG`, ambiente `ambG` con pioggia e voci; `applyVol`, `VOL0`), velocità del testo (`st.txtV` lenta/normale/veloce → `TXTV` in `sayDur`), «i racconti vanno avanti quando tocco io» (`st.txtTap` → `sc.waitTap`, sblocca `regiaNext`), testo grande (`st.bigTxt` → classe `grande` su `<html>`, `applyBig`; fumetti ×1.3). Suoni nuovi in `audio.js`: campanello della porta (`bell` + `thud`), tazzina (`cup`), piatti (`piatti`, pulizia), cocci (`crash`), gocce sul vetro e raffiche di pioggia (`drip`). Durante un racconto gli avvisi vanno in basso (`body.racconto`).
- **Tutto a tema** (`icone.js`): un'icona in pixel art per ogni miglioramento (`PXU` → `UPI`, anche nel «Consiglio») e per ogni scheda (`PXT` → `TABI`); frecce e stellina disegnate (`ICO.dx/sx/stella`, `pxText` converte › ‹ ✦; sul canvas `ctxPx('frdx'|'frsx')`); cursore a tazzina e chicco sui pulsanti (`--cur`, `--cur2`, solo `pointer: fine`); cursori del volume a chicco di caffè (`--bean`); barre di scorrimento, selezione e contorno della tastiera a tema. Un miglioramento nuovo vuole anche la sua icona in `PXU` (il test lo controlla).
- **Ritorno al caffè** (`ritorno.js` + `dati/novita.js`): mentre il gioco è chiuso si guadagna una parte delle monete (`offline`, max 8 ore) e **nient'altro va avanti** (storie, vite, giorno: succedono solo davanti al giocatore). Al ritorno, dopo almeno 10 minuti, il «diario della notte» (`diarioNotte`, testi `NOTTE`): 1-3 piccole notizie senza effetti (gatto, biglietti degli habitué, coppie sotto la tettoia, frasi dei personaggi di casa). Poi Nonna Rosa racconta le novità non ancora sentite (`novitaInizio`, al massimo 4); in una partita nuova vengono segnate come già sentite.
- **Aggiornamenti in diretta** (`aggiorna.js`): ogni 3 minuti e al ritorno sulla scheda il gioco legge `VERSIONE` da `sw.js` (senza cache); se è cambiata salva, aspetta un momento tranquillo (`momentoTranquillo`: niente racconti, scelte, minigiochi, finestre, pannelli, tutorial) e si ricarica, rientrando subito nel locale (`sessionStorage cafe_agg`). Il service worker chiede sempre al server se i file sono cambiati (`cache: 'no-cache'`). Funziona solo da http/https (GitHub Pages, itch.io); il test usa un piccolo server locale.
- **PWA**: installabile; il service worker legge prima dalla rete e usa la cache se manca la connessione.

## Contenuti attuali

**Cast del weed shop** (tutto nuovo, niente dei vecchi personaggi del caffè): Nico (id `rosa`, il ragazzo di sopra, guida e habitué), Pippo e Dado (i filosofi del divanetto, poi fondano il giornale), Marta e Sami (DJ e fonico, coppia), Ottavio (72 anni, la prima volta, cannabis della farmacia per la schiena), Lucia (avvocata che non rideva), Tonio (ex rapper al magazzino, microfono aperto), Gaia (infermiera in burnout: beve tisane, `nota` con Telefono Amico e 112), Kofi (rider, la bici rubata, il boomerang), Ruggero (appena uscito dopo sei anni, dopo Ottavio; perk `ruggero` = +1 livello budtender), Vale (coming out con i genitori, `nota` con Gay Help Line 800 713 713). Gino resta solo nel tutorial.

Seconda ondata (16 storie, 20 personaggi): `campagna` (Iole e Bruno, dopo Ottavio), `turista` (Joost), `divanetto` (Carla e Mirko), `maestra` (Teresa), `chef` (Salvo, furgoncino), `tatuaggi` (Lia), `taxi` (Bastiano: `nota` «dopo aver fumato non si guida» + UICI), `skater` (Nina, dolore cronico, `nota` terapia del dolore), `piante` (Gianni, podcast), `attrice` (Viola, panico, `nota` Telefono Amico), `hippie` (Franco e Rita, dopo dj), `tetti` (Abdou, dopo Lucia), `gemelle` (Mara e Mira, chi guida non fuma), `papa` (Matteo), `influencer` (Kiki), `poliziotto` (Aurelio, dopo Ruggero). Il gioco **non ha un finale**: deve restare potenzialmente infinito. In tutto 27 storie, 100 capitoli, 32 personaggi.

Prima ondata, 11 storie (48 capitoli): `filosofi`, `dj`, `ottavio`, `lucia`, `tonio`, `gaia`, `kofi`, `ruggero`, `vale`, `fanzine` (Pippo e Dado fondano il giornale: `arcDone('fanzine')` lo attiva, il nome in `st.flags.fanzine4` → `GZ_NOMI`), `serata` (finale corale, dopo `dj` e `tonio`). 12 personaggi che restano (`KEYS`), 12 incontri (`XS`), 8 epiloghi (`XEPI`), 8 vite personali `k_<id>`, 55 vite, 19 vite a due, 13 feste, 12 compleanni, 12 ricette, 14 insegne al neon. La serata «Microfono aperto» (evento `openmic`) la fa Tonio, con le `RIME` di `frasi.js`.

Ritmo con la regia: da rimisurare con il cast nuovo (le storie sono meno di prima: 48 capitoli invece di 94). Se il gioco avanzato sembra vuoto, scrivere altre storie con lo stesso schema.

## Fatto finora

Nel weed shop: PR #1 (trasformazione e ridisegno a tema cannabis, Nico al posto di Nonna Rosa), poi cast e storie nuove.

Nel caffè di partenza (PR #6 → #41), da cui il codice deriva:

- Minigiochi solo dal pulsante.
- Grafica più curata.
- Animali che interagiscono tra loro.
- Fase 1 corposa: frasi, intrecci, vite autonome dei personaggi.
- Codice diviso in file.
- Storie di Davide (depressione e perdita del lavoro) e di Yusuf.
- Storia di Alice («Ricominciare», dopo un tumore): 5 capitoli, si intreccia con Sara (l'infermiera del day hospital) e Davide, `nota` con SOS LILT 800 998877 e AIMaC 840 503579; diventa habitué con vita personale «La recita», epilogo e compleanno.
- Storia di Leo («Un nonno in prestito», lutto per il nonno a 15 anni): 5 capitoli dopo la storia di Aldo (`req: ['tazze']`), gli scacchi di nonno Nino, Aldo diventa il suo nonno acquisito (legame `famiglia`), incontro con Giada, `nota` con Telefono Azzurro 19696; vita personale «Il primo torneo».
- Analisi e ribilanciamento del ritmo.
- Gioco più attivo: ora di punta, bisogni, incidenti.
- Risultati animati dei minigiochi.
- Menu a griglia invece che a scorrimento laterale.
- Schermata d'avvio con il titolo al neon.
- Personalizzazione della macchina.
- Neon sui muri.
- Latte art a mano libera.
- Laboratorio ricette.
- PWA.
- Guida e intro con Nonna Rosa.
- Tutorial vero con Nonna Rosa (16 passi, il primo racconto di Gino).
- Vite uniche (niente testi uguali per persone diverse) e regia dei racconti (un momento alla volta).
- Decorazioni stagionali nel locale (ghirlanda, bancone), monete col chicco, iconcine negli avvisi.
- Aggiornamenti in diretta: chi sta giocando riceve subito la versione nuova, senza perdere niente.
- Diario «mentre eri via» e novità raccontate da Nonna Rosa all'apertura.
- Tutto a tema: icone pixel per miglioramenti e schede, frecce disegnate, cursore a tazzina, volume a chicco di caffè, barre di scorrimento.
- Comodità e suoni: volumi separati, velocità del testo, racconti a tocco, testo grande, suoni nuovi (porta, tazzine, piatti, cocci, pioggia).
- Calendario: stagioni, 13 feste, compleanni, anniversari, riepilogo di fine anno, foglie/petali/lucciole.
- Mente dei personaggi: carattere, umore, memoria, legami con affetto/fiducia/attrazione/tensione, conversazioni costruite sul momento, notizie che girano, litigi e chiarimenti, saluti tra tavoli, reazioni, niente frasi ripetute.
- Mondo che va avanti da solo: progetti personali, pareri chiesti a te, eventi di quartiere, storie che nascono da sole; gentilezze tra clienti con conto dei favori.
- Storia di Corrado («L’ultima edizione», giornalista rimasto senza giornale; dopo Davide, con Nonna Rosa e Davide impaginatore): poi fonda il giornale del caffè.
- Frasi costruite a pezzi e legate alle circostanze (tempo, ora, stagione, umore, locale, feste): circa 188.000 combinazioni.
- Gocce, il social del quartiere: foto vere scattate dai clienti quando vogliono, cuori, commenti, condivisioni, foto rifatte, i tuoi cuori e commenti, foto della settimana sul giornale.
- Il tempo che lascia tracce: matrimoni, bambini, traslochi, viaggi, pensioni; foto al muro, targhette sui tavoli, giornale sul bancone, «Il locale ricorda».
- Club e compagnie che nascono da soli (16 tipi): giorno fisso, membri che cambiano, serate al caffè.
- Animazioni del fumo rifatte (`fumo.js`) e primi piani (`weed-v12`).
- Bancone a isola al centro, divanetti ai lati, cime a grammi, radio udibile (`weed-v11`).
- Menu rifatto con varietà vere, edibili, riserve premium e cucina degli edibili (weed shop, `weed-v10`).
- Storie a pezzi (weed shop, `weed-v9`): 9 semi di situazioni che il gioco costruisce da solo con passioni, carattere, legami e storie vissute.
- 25 vite nuove e 10 vite a due nuove (anche temi forti: un genitore che dimentica, solitudine, bullismo, mamma sola, separazione, coming out, lutto per un animale, panico, esaurimento).

## Prossimi passi (in ordine)

0. Mente dei personaggi: fatto (prima base). Idee per dopo: più frasi per ogni stile e argomento (più ce ne sono, più sembrano vivi), argomenti nuovi, gelosia e triangoli delicati, amici che presentano amici ad altri amici, i personaggi chiave che raccontano le loro storie agli altri.
1. Comodità e suoni: fatto. **NON** fare l'opzione «grafica leggera» per telefoni: l'utente non la vuole.
   **Prossimo blocco chiesto dall'utente: versione inglese completa** (scelta della lingua nel menu e nella schermata d'avvio) **e pacchetto per itch.io**. Piano: dizionario EN con chiavi = hash del testo italiano, traduzione dei dati all'avvio, `L()` per i testi del codice, test di copertura che segnala le frasi senza traduzione.
   Weed shop: **cast e storie completamente nuovi** (vedi «Contenuti attuali»). Niente finale (scelta dell'utente: gioco potenzialmente infinito; più avanti intelligenza e automazione dei personaggi per creare situazioni nuove). Per ogni personaggio: `CH`, arco in `ARCS` (con `nota` se il tema è forte), `KEYS`, `KSEED`, un `XS` e un `XEPI`, `COMPLEANNI` + `COMPL_L` (i test lo pretendono, mai in un giorno di festa), vita personale `k_<id>` in `vite-nuove.js`, eventuale `perkAtm`, e un test nel browser che gioca tutta la storia (nel test abbassare `rand.from` e far uscire i personaggi già seduti: le storie aspettano se uno dei loro personaggi è nel locale). Poi un **finale per chi completa tutto** (serata con tutti i personaggi e lettera di Nico).
2. Calendario: fatto. Idee per dopo: un richiamo alla data reale (Natale, Capodanno…), decorazioni stagionali dentro il locale, ricette di stagione.
3. Altre idee già discusse:
   - versione in inglese;
   - altre storie forti trattate con cura (anziano solo, bullismo, madre single…);
   - un finale per chi completa tutto.

   Suggerire anche una prova del gioco con persone vere.

Prima di iniziare qualsiasi blocco, leggere i file coinvolti, poi lavorare, far passare i test, aprire la PR e fare il merge. Alla fine raccontare all'utente in italiano cosa è cambiato.
