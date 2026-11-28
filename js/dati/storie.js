// Le storie principali (ARCS) e il testo del filmato iniziale.
// Il cast del weed shop: Pippo e Dado (i filosofi del divanetto), Marta e Sami (la DJ e il fonico),
// Ottavio (la prima volta a 72 anni), Lucia (l'avvocata che non rideva), Tonio (l'ex rapper),
// Gaia (l'infermiera del turno di notte), Kofi (il rider), Ruggero (appena uscito), Vale (Bea e i genitori),
// e Nico, il ragazzo che abita di sopra (nel codice l'id è ancora «rosa»).

const ARCS = [
  {
    id: 'filosofi',
    t: 'I filosofi del divanetto',
    d: 'Due amici fissano il soffitto da un’ora. Stanno per risolvere l’universo. Forse.',
    who: ['pippo', 'dado'],
    perk: 'finestra',
    pt: 'Il divanetto dei filosofi: gli amici portano gli amici (i gruppi rendono di più)',
    ch: [
      {
        t: 'La teoria del gatto',
        r: 0,
        l: [
          [0, '*fissa il soffitto* Dado. Dado. Ho capito una cosa.'],
          [1, 'Dimmi, Pippo. Sono pronto.'],
          [0, 'Il gatto del locale non dorme. Fa finta. In realtà ci ascolta e prende appunti.'],
          [1, '...Per chi?'],
          [0, 'Per gli altri gatti. È una rete. Una rete di gatti.'],
          [1, '*si gira lentissimo verso il bancone* Mi sta guardando. Pippo, mi sta guardando.'],
          {
            c: {
              q: 'Pippo e Dado si voltano verso di te, serissimi: «Tu che lavori qui. Diccelo. Il gatto è una spia?»',
              o: [
                {
                  t: '«Sì. E ha già un dossier su di voi.»',
                  f: 'filosofi=spia',
                  r: [
                    [1, 'LO SAPEVO.'],
                    [0, '*abbassa la voce* Da domani ci sediamo girati. Così non ci legge le labbra.']
                  ]
                },
                {
                  t: '«È solo un gatto. Mangia, dorme e vi giudica.»',
                  f: 'filosofi=gatto',
                  r: [
                    [0, '...Ci giudica.'],
                    [1, 'Questo è peggio, Pippo. Questo è molto peggio.']
                  ]
                }
              ]
            }
          },
          [0, 'Comunque abbiamo fame.'],
          [1, 'Una fame chimica di livello cosmico. Avete dei biscotti?']
        ]
      },
      {
        t: 'Domande impossibili',
        r: 10,
        l: [
          [1, 'Abbiamo inventato un gioco. Si chiama «Domande impossibili».'],
          [0, 'Prima domanda: se giri una canna al contrario, il tempo va indietro?'],
          [1, 'No, Pippo. Al massimo ti cade l’erba sui pantaloni.'],
          [0, 'Seconda domanda: quante cime ci vogliono per arrivare alla luna?'],
          [1, 'Dipende dalla varietà.'],
          [0, '*annuisce piano, colpito* Risposta da professionista.'],
          [0, 'Il gatto ci osserva ancora. Ha la faccia di uno che scrive.', 'filosofi=spia'],
          [1, '*fa ciao al gatto* Tanto ci ha già giudicati. Siamo liberi.', 'filosofi=gatto'],
          {
            c: {
              q: 'Dado ti passa un tovagliolo con scritto «DOMANDA DEL CAPO». Cosa ci scrivi?',
              o: [
                {
                  t: '«Perché le cartine finiscono sempre quando servono?»',
                  f: 'quiz=cartine',
                  r: [
                    [0, '*si prende la testa tra le mani* Questa è filosofia vera.'],
                    [1, 'La teniamo per il gran finale.']
                  ]
                },
                {
                  t: '«Chi di voi due ha finito i biscotti?»',
                  f: 'quiz=biscotti',
                  r: [
                    [0, '...'],
                    [1, '*indica Pippo*'],
                    [0, '*indica Dado*']
                  ]
                }
              ]
            }
          },
          [1, 'Torniamo domani. Abbiamo un sacco di domande e pochissime risposte.']
        ]
      },
      {
        t: 'La fame chimica',
        r: 24,
        l: [
          [0, '*entra di corsa* Emergenza. È un’emergenza.'],
          [1, 'Abbiamo fatto un tiro di troppo e il frigo di casa è vuoto da martedì.'],
          [0, 'Ho mangiato un grissino che era lì dal trasloco. Del 2021.'],
          [1, 'Era buonissimo, tra l’altro. Questo mi preoccupa.'],
          {
            c: {
              q: 'Due facce disperate ti fissano dal bancone.',
              o: [
                {
                  t: '«Un brownie per uno. E un bicchiere d’acqua, che vi fa bene.»',
                  f: 'fame=brownie',
                  r: [
                    [0, '*con le lacrime agli occhi* Ti voglio bene.'],
                    [1, 'Anche l’acqua, sì. Hai ragione. Siamo secchi come due prugne.']
                  ]
                },
                {
                  t: '«Ho l’ultimo pezzo di space cake. Uno solo, da dividere.»',
                  f: 'fame=dividi',
                  r: [
                    [1, 'Da dividere... è un test, vero?'],
                    [0, '*lo taglia in due parti perfettamente uguali, misurandole col righello del telefono*']
                  ]
                }
              ]
            }
          },
          [0, 'Sai qual è la cosa bella di questo posto? Che nessuno ci dice «siete due scemi».'],
          [1, 'Lo pensano. Ma non lo dicono. È educazione.']
        ]
      },
      {
        t: 'Il divanetto',
        r: 44,
        l: [
          [0, 'Dado mi ha detto una cosa, ieri sera. Una cosa seria.'],
          [1, 'Pippo, no, dai.'],
          [0, 'Ha detto che quando gli è morto il papà, l’anno scorso, l’unico che riusciva a farlo ridere ero io.'],
          [1, '*guarda il soffitto* ...Facevi ridere anche lui, eh. Mio papà. Diceva che eri scemo ma buono.'],
          [0, 'Allora abbiamo deciso: questo divanetto è nostro. Il martedì. Per sempre.'],
          [1, 'Anche quando avremo ottant’anni e parleremo solo di cartine e di mal di schiena.'],
          [0, 'Il gatto sarà il testimone. Tanto prende appunti.', 'filosofi=spia'],
          [0, 'Il gatto ci giudicherà. Come sempre. Ma da vicino.', 'filosofi=gatto'],
          [1, '*solleva la canna* Al divanetto.'],
          [0, 'Al divanetto. E alla domanda delle cartine, che non avrà mai risposta.', 'quiz=cartine'],
          [0, 'Al divanetto. E ai biscotti finiti. Erano tuoi, comunque.', 'quiz=biscotti']
        ]
      }
    ],
    rt: [
      [
        [0, 'Dado, il gatto ci guarda.'],
        [1, 'Lascialo guardare, Pippo. Abbiamo la coscienza pulita. Quasi.']
      ],
      [
        [1, 'Domanda impossibile del giorno?'],
        [0, 'Se piove dentro una nuvola, la nuvola si bagna?']
      ]
    ]
  },
  {
    id: 'dj',
    t: 'Il suono della pioggia',
    d: 'Una DJ che non dorme da due giorni cerca un suono. Lo trova sulla tua vetrina. E non solo quello.',
    who: ['marta', 'sami'],
    perk: 'band',
    pt: 'La consolle di Marta nell’angolo: serate di musica più spesso (+5 Atmosfera)',
    end: {
      'dj4=insieme': { n: 'A quattro mani', perk: 'band', pt: 'La consolle di Marta nell’angolo: serate di musica più spesso (+5 Atmosfera)' },
      'dj4=tempo': { n: 'Piano, come la pioggia', perk: 'band', pt: 'La consolle di Marta nell’angolo: serate di musica più spesso (+5 Atmosfera)' }
    },
    ch: [
      {
        t: 'La DJ insonne',
        r: 5,
        who: ['marta'],
        l: [
          [0, '*entra con le cuffie al collo e gli occhi di chi non dorme da due giorni*'],
          [0, 'Una canna leggera. Stanotte suono alle due e ho la testa piena di rumore.'],
          [0, 'Faccio la DJ. Lofi, elettronica, roba così. Ma c’è un suono che cerco da anni e non trovo.'],
          [0, 'La pioggia. Non quella registrata. Quella vera, che batte su una vetrina come questa.'],
          [0, '*chiude gli occhi e ascolta*'],
          {
            c: {
              q: 'Marta ascolta la pioggia sul vetro, con le cuffie in mano.',
              o: [
                {
                  t: '«Registrala qui. La vetrina è tua quando vuoi.»',
                  f: 'dj1=registra',
                  r: [
                    [0, 'Davvero? Anche a locale chiuso?'],
                    [0, 'Allora porto il mio fonico. È timidissimo. Ma ha le orecchie d’oro.']
                  ]
                },
                {
                  t: '«Forse non va registrata. Va ascoltata.»',
                  f: 'dj1=ascolta',
                  r: [
                    [0, '...'],
                    [0, 'Nessuno mi ha mai detto una cosa così. Ci devo pensare. Tipo per un anno.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il fonico',
        r: 18,
        l: [
          [1, '*entra dietro Marta con una valigia piena di cavi, salutando a mezza voce*'],
          [0, 'Lui è Sami. Fa i suoni più belli della città e non lo sa nessuno, perché non parla.'],
          [1, 'P-parlo. Solo... poco.'],
          [1, '*appoggia un microfono vicino al vetro, con la delicatezza di chi tocca un uccellino*'],
          [0, 'Sentito? È lui. È quel suono.', 'dj1=registra'],
          [0, 'Stavolta l’ascolto e basta, come mi hai detto tu. Sami registra, io ascolto.', 'dj1=ascolta'],
          [1, '*guarda Marta che tiene gli occhi chiusi, poi guarda subito altrove, rosso fino alle orecchie*'],
          {
            c: {
              q: 'Sami ti fa cenno di avvicinarti e sussurra: «Secondo te... si capisce?»',
              o: [
                {
                  t: '«Si capisce benissimo. Diglielo.»',
                  f: 'dj2=diglielo',
                  r: [[1, '*diventa ancora più rosso* N-non adesso. Prima finiamo il pezzo.']]
                },
                {
                  t: '«Scrivile una traccia. Le parole non servono.»',
                  f: 'dj2=traccia',
                  r: [
                    [1, 'Una traccia... Sì. Quello lo so fare.'],
                    [1, '*sorride per la prima volta*']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Le due di notte',
        r: 36,
        l: [
          [0, 'Il pezzo con la pioggia l’ho suonato ieri, in un club. La gente si è fermata. Tutti zitti, sotto la cassa.'],
          [1, 'Ha... funzionato.'],
          [0, 'Sami, dì la verità. Nel file c’era un’altra traccia. Si chiamava «Per M.».'],
          [1, '*si strozza col fumo e tossisce per mezzo minuto*'],
          [1, 'Era... un errore. Un file sbagliato.', 'dj2=diglielo'],
          [1, 'Non era un errore.', 'dj2=traccia'],
          [0, '*lo guarda a lungo* Scemo. Era la cosa più bella di tutto il file.'],
          {
            c: {
              q: 'Marta e Sami si guardano. Nessuno dei due respira.',
              o: [
                {
                  t: '«Ragazzi, prendetevi una serata. Senza consolle.»',
                  f: 'dj3=serata',
                  r: [
                    [0, 'Una serata senza musica? Io?'],
                    [1, '...Ci sto.'],
                    [0, '*ride* Ok. Ci sto anch’io.']
                  ]
                },
                {
                  t: '«Fate un pezzo insieme. A quattro mani.»',
                  f: 'dj3=pezzo',
                  r: [
                    [1, 'A quattro mani...'],
                    [0, 'È il modo più nerd del mondo di mettersi insieme. Mi piace.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La frase',
        r: 56,
        l: [
          [0, 'Abbiamo finito il pezzo. Si chiama come il tuo locale.', 'dj3=pezzo'],
          [0, 'Siamo usciti senza consolle. Abbiamo camminato sotto la pioggia per tre ore e non abbiamo mai parlato di musica.', 'dj3=serata'],
          [1, 'Ho detto... la frase. Quella vera.'],
          [0, 'L’ha detta tutta d’un fiato, sotto una tettoia, mentre passava un camion. Non ho capito niente.'],
          [1, '*panico*'],
          [0, 'Così gliel’ho fatta ripetere. Tre volte.'],
          [1, '*ride, finalmente forte*'],
          {
            c: {
              q: 'Marta stringe la mano di Sami sopra il tavolo.',
              o: [
                {
                  t: '«E adesso? Si suona insieme?»',
                  f: 'dj4=insieme',
                  r: [
                    [0, 'Si suona insieme. Venerdì, qui. Se ci ospiti.'],
                    [1, 'Porto i cavi. Tutti.']
                  ]
                },
                {
                  t: '«Con calma. Le cose belle vanno piano.»',
                  f: 'dj4=tempo',
                  r: [
                    [0, 'Piano. Come la pioggia buona.'],
                    [1, 'Piano va benissimo. Io sono bravissimo ad andare piano.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Venerdì',
        r: 72,
        l: [
          [0, '*sistema la consolle nell’angolo, accanto al giradischi*'],
          [1, 'Ho attaccato un microfono alla vetrina. Stasera suona anche lei.'],
          [0, 'Prima di cominciare: grazie. Senza questo posto avrei ancora la testa piena di rumore.'],
          [0, 'Stasera suoniamo insieme. A quattro mani, come ci hai detto tu. O come ci siamo detti noi, non mi ricordo più.', 'dj4=insieme'],
          [0, 'Stasera suono io, e Sami sta in prima fila. Andiamo piano anche in questo. E va benissimo così.', 'dj4=tempo'],
          [1, '*alza il volume della pioggia*']
        ]
      }
    ],
    rt: [
      [
        [0, 'Sami, la pioggia è cambiata stasera.'],
        [1, 'È più grave. Tipo un basso.']
      ],
      [
        [1, '*le passa le cuffie*'],
        [0, '*ascolta e sorride*']
      ]
    ]
  },
  {
    id: 'ottavio',
    t: 'La prima volta di Ottavio',
    d: 'Un signore di settantadue anni entra col cappello in mano e guarda il locale come un museo.',
    who: ['ottavio'],
    perk: 'torneo',
    pt: 'Ottavio porta i pensionati del circolo (+3 Atmosfera, più pensionati)',
    ch: [
      {
        t: 'Il cronista',
        r: 8,
        l: [
          [0, '*entra col cappello in mano, guardandosi intorno come in un museo*'],
          [0, 'Buonasera. Mi chiamo Ottavio, ho settantadue anni e non ho mai fumato niente in vita mia. Nemmeno le sigarette.'],
          [0, 'Per la schiena la dottoressa mi ha prescritto la cannabis, quella della farmacia. Mia figlia dice che è una vergogna.'],
          [0, 'Allora sono venuto a vedere com’è questo mondo. Così, da cronista.'],
          {
            c: {
              q: 'Ottavio si siede sul pouf. Ci mette un minuto e mezzo. «Cosa mi consiglia?»',
              o: [
                {
                  t: '«Per cominciare, una tisana alla canapa. Si va piano.»',
                  f: 'ottavio1=tisana',
                  r: [
                    [0, 'Una tisana! Come al circolo. Però più moderna.'],
                    [0, '*la assaggia* Sa di prato. Di prato buono.']
                  ]
                },
                {
                  t: '«Le medicine le prenda come dice la dottoressa. Qui venga per la compagnia.»',
                  f: 'ottavio1=compagnia',
                  r: [
                    [0, 'La compagnia... Sa che da quando è morta mia moglie la sera parlo con la televisione?'],
                    [0, 'Va bene. Allora vengo per la compagnia. E per questi pouf, che sono una trappola.']
                  ]
                }
              ]
            }
          },
          [0, '*prova ad alzarsi dal pouf. Non ci riesce. Ci riprova.*'],
          [0, 'Qualcuno mi dia una mano, che questo pouf mi vuole tenere.']
        ]
      },
      {
        t: 'Il quadernetto',
        r: 22,
        l: [
          [0, 'Ho preso un quadernetto. Mi scrivo le parole che dite voi giovani.'],
          [0, '*legge* «Sono cotto.» Vuol dire stanco, giusto?'],
          [0, '«Mi è salita.» La pressione, immagino.'],
          [0, '«In para.» Questa non l’ho capita. È un reparto dell’ospedale?'],
          {
            c: {
              q: 'Ottavio ti porge la matita: «Me lo spiega lei cos’è la para?»',
              o: [
                {
                  t: '«È quando ti agiti per niente. Lei col pouf, per esempio.»',
                  f: 'ottavio2=pouf',
                  r: [[0, '*ride fino a tossire* Allora sono in para dal 1987!']]
                },
                {
                  t: '«Se la scriva come “ansia”. Ma si dice solo ridendo.»',
                  f: 'ottavio2=ansia',
                  r: [[0, '*scrive con cura* «Para: ansia, ma ridendo.» Bellissimo.']]
                }
              ]
            }
          },
          [0, 'Al circolo li faccio morire. Da domani dico a tutti che la briscola del martedì mi mette in para.']
        ]
      },
      {
        t: 'La figlia',
        r: 40,
        l: [
          [0, 'Ho una notizia. Al circolo hanno saputo che vengo qui.'],
          [0, 'Metà mi hanno tolto il saluto. L’altra metà mi ha chiesto l’indirizzo.'],
          [0, 'Sabato arrivano in sei. Tutti col bastone e la curiosità.'],
          [0, 'Mia figlia ha detto che a settantadue anni non ci si rende ridicoli. Io le ho detto che a settantadue anni si fa quello che non si è fatto a venti.'],
          {
            c: {
              q: 'Ottavio si fa serio: «Ho esagerato, con mia figlia?»',
              o: [
                {
                  t: '«La inviti qui. Che veda dove passa le sere suo padre.»',
                  f: 'ottavio3=figlia',
                  r: [[0, 'Qui? Lei? ...Sarebbe una cosa. Ci provo.']]
                },
                {
                  t: '«Le spieghi che qui non è sballo: è compagnia. E la medicina la prende come si deve.»',
                  f: 'ottavio3=spiega',
                  r: [[0, 'Le scriverò una lettera. Con la calligrafia bella. Le lettere le leggeva sempre, da piccola.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Sabato',
        r: 60,
        who: ['ottavio', 'rosa'],
        l: [
          [0, '*entra con sei pensionati che si guardano intorno come turisti a Marrakech*'],
          [1, 'Fra’, ma è una gita? Benvenuti, nonni!'],
          [0, 'Lui è Nico, quello che abita di sopra. Mi ha insegnato a dire «fra’». Non lo dico bene.'],
          [0, 'Mia figlia è venuta. È seduta lì, che fa finta di guardare il telefono.', 'ottavio3=figlia'],
          [1, '*a bassa voce* Guarda che ha sorriso. L’ho vista.', 'ottavio3=figlia'],
          [0, 'Mia figlia ha letto la lettera. Mi ha chiamato. Abbiamo parlato un’ora, come non facevamo da anni.', 'ottavio3=spiega'],
          [0, 'Mi sento ridicolo e felice. Che alla mia età sono quasi la stessa cosa.'],
          [0, 'Grazie per la tisana del primo giorno. Ne prendo un’altra, che stasera si festeggia.', 'ottavio1=tisana'],
          [0, 'Mi ha detto di venire per la compagnia. Guardi quanta ne ho portata.', 'ottavio1=compagnia']
        ]
      }
    ],
    rt: [
      [
        [0, 'Nico, insegnami un’altra parola.'],
        [1, '«Bella zio.»'],
        [0, 'Bella zio. Bella zio. Ma io sono nonno.']
      ]
    ]
  },
  {
    id: 'lucia',
    t: 'L’avvocata che non rideva',
    d: 'Entra con un sacco della biancheria cercando la lavanderia a gettoni. Non è una lavanderia.',
    who: ['lucia'],
    perk: 'alleanza',
    pt: 'Lucia ti ha rinegoziato l’affitto e i fornitori (+10% sui guadagni)',
    end: {
      'lucia3=studio': { n: 'Le finestre che si aprono', perk: 'alleanza', pt: 'Lucia ti ha rinegoziato l’affitto e i fornitori (+10% sui guadagni)' },
      'lucia3=ricorso': { n: 'L’appello', perk: 'alleanza', pt: 'Lucia ti ha rinegoziato l’affitto e i fornitori (+10% sui guadagni)' }
    },
    ch: [
      {
        t: 'La lavanderia',
        r: 14,
        l: [
          [0, '*entra di corsa con un sacco della biancheria e il telefono all’orecchio* ...sì, il ricorso entro le nove. Arrivederci.'],
          [0, 'Scusi, la lavanderia a gettoni? Sul cartello c’era scritto «qui».'],
          [0, '*si guarda intorno: barattoli, divanetti, fumo* ...Questa non è una lavanderia.'],
          {
            c: {
              q: 'Lucia ti fissa, con il sacco della biancheria in braccio.',
              o: [
                {
                  t: '«È qui accanto. Ma qui c’è un divanetto libero e nessuno le chiede un ricorso.»',
                  f: 'lucia1=resta',
                  r: [
                    [0, '...La lavatrice dura quaranta minuti.'],
                    [0, '*si siede. Rigida come un codice civile.*']
                  ]
                },
                {
                  t: '«No. Ma la lavatrice dura quaranta minuti. Una tisana, intanto?»',
                  f: 'lucia1=tisana',
                  r: [
                    [0, 'Non bevo cose che non conosco. ...Che tisana?'],
                    [0, '*la beve tutta in due minuti*']
                  ]
                }
              ]
            }
          },
          [0, 'Mi chiamo Lucia. Avvocata. Lo dico sempre subito, così la gente sa che non sono simpatica.']
        ]
      },
      {
        t: 'La domanda impossibile',
        r: 30,
        who: ['lucia', 'pippo'],
        l: [
          [1, 'Signora avvocata, le posso fare una domanda impossibile?'],
          [0, 'No.'],
          [1, 'Se un avvocato si fa una canna, poi può fare causa al fumo?'],
          [0, '*silenzio di tre secondi* ...Tecnicamente l’azione si prescriverebbe prima di arrivare in udienza.'],
          [1, '*ti guarda, sconvolto* Ha risposto. Ha risposto davvero.'],
          {
            c: {
              q: 'Le labbra di Lucia tremano. Sta per ridere, o forse no.',
              o: [
                {
                  t: '«Avvocata, si arrenda. Le scappa da ridere.»',
                  f: 'lucia2=ride',
                  r: [
                    [0, '*ride. Una volta. Forte. Si tappa la bocca.*'],
                    [1, 'L’HO FATTA RIDERE. Dado! DADO!']
                  ]
                },
                {
                  t: '«Lasciala stare, Pippo. È troppo seria per te.»',
                  f: 'lucia2=seria',
                  r: [
                    [0, 'Troppo seria. Lo dicono tutti.'],
                    [0, '*abbassa gli occhi* Da quando faccio questo lavoro non mi ricordo l’ultima volta che ho riso.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il quindicesimo piano',
        r: 50,
        l: [
          [0, 'Ho perso una causa, oggi. Una causa giusta. Una signora che rischia di perdere la casa.'],
          [0, 'Il mio studio dice che è una perdita accettabile. Accettabile.'],
          [0, 'Quindici anni di cause per chi paga di più. Per cosa? Per un ufficio al quindicesimo piano dove le finestre non si aprono.'],
          [0, 'Da quando ho riso, quella volta, non riesco più a far finta di niente.', 'lucia2=ride'],
          [0, 'Sono seria da così tanto che non so più cosa mi piace.', 'lucia2=seria'],
          {
            c: {
              q: 'Lucia gira e rigira tra le dita una canna spenta.',
              o: [
                {
                  t: '«Apri uno studio tuo. Per chi non può pagare.»',
                  f: 'lucia3=studio',
                  r: [
                    [0, 'Uno studio piccolo. Con le finestre che si aprono.'],
                    [0, 'Sei pazzo. ...Ci penso.']
                  ]
                },
                {
                  t: '«Riprendi la causa della signora. Un’altra volta.»',
                  f: 'lucia3=ricorso',
                  r: [
                    [0, 'L’appello. Si può fare. Gratis, nel tempo libero.'],
                    [0, 'Il mio capo mi ucciderà. Ottimo.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Tre risate',
        r: 68,
        l: [
          [0, '*entra senza sacco della biancheria, senza telefono e con un sorriso strano*'],
          [0, 'Mi sono licenziata. Ho aperto uno studio in due stanze, qui all’angolo. Le finestre si aprono.', 'lucia3=studio'],
          [0, 'Abbiamo vinto l’appello. La signora resta nella sua casa. Mi ha fatto una crostata. L’ho mangiata in macchina, piangendo.', 'lucia3=ricorso'],
          [0, 'E oggi ho riso tre volte. Le ho contate. Pippo dice che è il record del quartiere.'],
          [0, 'Già che c’ero, ho rinegoziato l’affitto del locale per te. E i fornitori. Ti fanno uno sconto. Non chiedere come.']
        ]
      }
    ],
    rt: [[[0, 'Oggi ho riso una volta sola. Mi sto allenando.']], [[0, '*legge un fascicolo e sorride. Sorride a un fascicolo.*']]]
  },
  {
    id: 'tonio',
    t: 'Strofe in magazzino',
    d: 'Quindici anni fa la sua canzone passava alla radio. Adesso carica scatoloni di notte.',
    who: ['tonio'],
    rand: { from: 4, p: 0.4 },
    gap: 1,
    perk: 'openmic',
    pt: 'Le serate al microfono di Tonio (più serate di musica e rime)',
    end: {
      'tonio4=palco': { n: 'Falli tremare', perk: 'openmic', pt: 'Le serate al microfono di Tonio (più serate di musica e rime)' },
      'tonio4=ragazzi': { n: 'Il microfono aperto', perk: 'openmic', pt: 'Le serate al microfono di Tonio (più serate di musica e rime)' }
    },
    ch: [
      {
        t: 'Sotto i palazzi',
        r: 12,
        l: [
          [0, '*entra con la felpa del magazzino, si siede, si tira su il cappuccio*'],
          [0, 'Una canna, grazie. ...Non mi riconosci, vero? Meglio così.'],
          [0, 'Quindici anni fa avevo una canzone alla radio. «Sotto i palazzi». La cantavano tutti.'],
          [0, 'Adesso carico scatoloni dalle sei alle due. Turno di notte. E al magazzino mi chiamano «quello che faceva il rapper».'],
          {
            c: {
              q: 'Tonio si guarda le mani, piene di tagli da cartone.',
              o: [
                {
                  t: '«“Sotto i palazzi”? La cantavo in motorino. Tutta.»',
                  f: 'tonio1=fan',
                  r: [
                    [0, '*alza la testa* Davvero? ...Tutta tutta? Anche la strofa lenta?'],
                    [0, '*ride piano* Nessuno si ricorda la strofa lenta.']
                  ]
                },
                {
                  t: '«Qui sei solo Tonio. Il resto lo lasci fuori, se vuoi.»',
                  f: 'tonio1=solo',
                  r: [
                    [0, 'Solo Tonio.'],
                    [0, '*appoggia la testa al muro* Sai che non mi ricordavo più chi è, solo Tonio?']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il quaderno',
        r: 26,
        l: [
          [0, 'Sono tornato. Ho trovato questo in una scatola, a casa di mia madre.'],
          [0, '*posa sul tavolo un quaderno rovinato, pieno di rime scritte a penna*'],
          [0, 'Avevo diciannove anni. Scrivevo dappertutto: sul bus, al lavoro, sui biglietti del cinema.'],
          [0, 'Poi il disco, i soldi, la gente intorno. E poi più niente. La seconda canzone non è piaciuta a nessuno. Neanche a me.'],
          [0, 'Da allora non scrivo. Ho paura di scoprire che non so più farlo.'],
          {
            c: {
              q: 'Tonio sfoglia il quaderno senza leggerlo davvero.',
              o: [
                {
                  t: '«Scrivi una riga sola. Stasera. Non deve piacere a nessuno.»',
                  f: 'tonio2=riga',
                  r: [
                    [0, 'Una riga...'],
                    [0, '*tira fuori una penna. La guarda come un nemico. Poi scrive.*']
                  ]
                },
                {
                  t: '«Leggimene una. Di quelle vecchie.»',
                  f: 'tonio2=leggi',
                  r: [
                    [0, '*legge a bassa voce, quasi cantando* «Sotto i palazzi la luna non c’è, ma c’è mia madre che aspetta il tram con me»...'],
                    [0, 'Era bella, eh? Ero bravo. Ero proprio bravo.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il bancale',
        r: 42,
        l: [
          [0, 'Ieri il caporeparto mi ha fatto la battuta. «Ehi rapper, rappaci il bancale.»'],
          [0, 'Tutti a ridere. Io pure, come sempre. Poi sono andato in bagno e sono rimasto lì dieci minuti.'],
          [0, 'Non è il lavoro, eh. Il lavoro è onesto. È che mi sento uno che ha già vissuto la parte bella.'],
          [0, 'Però ho scritto. Tre strofe, sui bancali. Sono strane. Sono vere.', 'tonio2=riga'],
          [0, 'Ho riletto tutto il quaderno. Quel ragazzo di diciannove anni... mi manca. Gli voglio bene.', 'tonio2=leggi'],
          {
            c: {
              q: 'Tonio si rigira la canna tra le dita, senza accenderla.',
              o: [
                {
                  t: '«La parte bella non è finita. È solo diversa. Scrivi di quella.»',
                  f: 'tonio3=diversa',
                  r: [
                    [0, 'Di quella. Dei bancali, dei turni, di mia madre che adesso ha settant’anni.'],
                    [0, '*si scrive «diversa» sul dorso della mano*']
                  ]
                },
                {
                  t: '«E se le cantassi qui? Senza radio. Solo per noi.»',
                  f: 'tonio3=qui',
                  r: [
                    [0, 'Qui? Davanti alla gente? Io non salgo su un palco da dieci anni.'],
                    [0, '*silenzio* ...Fammi pensare.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La base',
        r: 58,
        who: ['tonio', 'marta'],
        l: [
          [0, 'Lei è Marta. Fa la DJ. Le ho fatto sentire le strofe nuove.'],
          [1, 'E io gli ho fatto una base. Con dentro la pioggia di questa vetrina.'],
          [0, 'Il pezzo nuovo si chiama «Turno di notte». Parla di uno che carica scatoloni e si ricorda chi era.'],
          [1, 'Gli ho detto che è meglio di «Sotto i palazzi».'],
          [0, 'Non è vero. ...Un po’ è vero.'],
          {
            c: {
              q: 'Tonio ti guarda: «Venerdì in un club c’è il microfono aperto. Che dico, vado?»',
              o: [
                {
                  t: '«Vai e falli tremare.»',
                  f: 'tonio4=palco',
                  r: [[0, '*ride nervoso* Falli tremare. Ok. Se tremo io, tremano anche loro.']]
                },
                {
                  t: '«Fallo qui, il microfono aperto. Per chi ha un quaderno nel cassetto come te.»',
                  f: 'tonio4=ragazzi',
                  r: [
                    [0, 'Un microfono aperto qui... per quelli come me. Quelli che hanno smesso.'],
                    [1, 'Io porto l’impianto.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La strofa lenta',
        r: 74,
        l: [
          [0, '*sale sulla cassa di legno nell’angolo, con il microfono tra le mani che tremano*'],
          [0, 'Ieri ho cantato al club. Settanta persone. La strofa lenta l’hanno cantata con me. Tutti.', 'tonio4=palco'],
          [0, 'Stasera qui è venuto un ragazzo del magazzino. Ha un quaderno anche lui. Gli ho lasciato il microfono per primo.', 'tonio4=ragazzi'],
          [0, 'Al magazzino ci vado ancora, eh. Ma adesso quando mi chiamano «rapper» rispondo «presente».'],
          [0, 'Il primo giorno ti ricordavi la strofa lenta. Mi hai salvato con una strofa.', 'tonio1=fan'],
          [0, 'Il primo giorno mi hai lasciato essere solo Tonio. È da lì che ho ricominciato.', 'tonio1=solo'],
          [0, '*attacca la prima rima. Il locale si zittisce.*']
        ]
      }
    ],
    rt: [[[0, '*muove le labbra su una rima nuova, battendo il tempo sul tavolo*']], [[0, 'Stanotte al magazzino ho trovato la rima con «scatolone». Non te la dico.']]]
  },
  {
    id: 'gaia',
    t: 'Il turno di notte',
    d: 'Un’infermiera del pronto soccorso entra ancora con la divisa sotto il giubbotto. Non vuole andare a casa.',
    nota: 'Questa storia parla di esaurimento (burnout) in chi lavora per curare gli altri: una stanchezza che non passa, il sentirsi spenti, il non riuscire a staccare. Non è debolezza, e si può curare. Se ti riconosci, parlane con il tuo medico di base o con il servizio di supporto psicologico del tuo posto di lavoro. Se hai bisogno di parlare con qualcuno subito, Telefono Amico Italia risponde allo 02 2327 2327, anche su WhatsApp. In caso di pericolo immediato chiama il 112. E ricorda: la cannabis non è una cura per l’esaurimento.',
    who: ['gaia'],
    rand: { from: 6, p: 0.35 },
    gap: 1,
    perk: 'notturni',
    pt: 'Gaia porta i colleghi dopo il turno: dopo mezzanotte arrivano il doppio dei clienti',
    end: {
      'gaia4=proteggi': { n: 'Il giorno libero', perk: 'notturni', pt: 'Gaia porta i colleghi dopo il turno: dopo mezzanotte arrivano il doppio dei clienti' },
      'gaia4=risata': { n: 'La risata più forte', perk: 'notturni', pt: 'Gaia porta i colleghi dopo il turno: dopo mezzanotte arrivano il doppio dei clienti' }
    },
    ch: [
      {
        t: 'Fine turno',
        r: 15,
        l: [
          [0, '*entra ancora con la divisa sotto il giubbotto, gli occhi lucidi di stanchezza*'],
          [0, 'Una tisana. Calda. Io non fumo: domani rientro alle sei.'],
          [0, 'Faccio l’infermiera al pronto soccorso. Ho staccato adesso. Dodici ore.'],
          [0, 'Non vado a casa. Se vado a casa mi metto a letto e poi non dormo, e penso.'],
          {
            c: {
              q: 'Gaia tiene la tazza senza berla, con le mani che tremano appena.',
              o: [
                {
                  t: '«Stai qui quanto vuoi. Nessuno ti chiede niente.»',
                  f: 'gaia1=resta',
                  r: [
                    [0, 'Nessuno mi chiede niente... Al lavoro tutti mi chiedono tutto. Tutto il tempo.'],
                    [0, '*beve finalmente un sorso*']
                  ]
                },
                {
                  t: '«A cosa pensi, quando non dormi?»',
                  f: 'gaia1=pensa',
                  r: [
                    [0, 'Ai pazienti. A quelli che non ce l’hanno fatta. A quelli che ho dovuto lasciare in corridoio perché non c’erano letti.'],
                    [0, 'Scusa. Non dovrei dirlo a uno sconosciuto.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il sorriso di plastica',
        r: 30,
        l: [
          [0, 'Sono tre mesi che non ho un giorno libero vero. Siamo in pochi. Se manco io, manca qualcuno al letto di qualcuno.'],
          [0, 'Ieri una collega mi ha detto: «Gaia, sorridi sempre». Lo so. È il sorriso di plastica. Lo metto alle sei e lo tolgo alle diciotto.'],
          [0, 'A casa non sento più niente. Né triste né felice. Niente. Come se fossi spenta.'],
          [0, '*guarda i clienti che ridono al tavolo vicino* Una volta ero quella che rideva più forte.'],
          {
            c: {
              q: 'Gaia si stringe nel giubbotto.',
              o: [
                {
                  t: '«Quello che descrivi ha un nome. Si chiama esaurimento, e si cura.»',
                  f: 'gaia2=nome',
                  r: [
                    [0, 'Esaurimento. Lo dico ai pazienti, sai? «Non è debolezza, è stanchezza vera.»'],
                    [0, 'Non l’ho mai detto a me stessa.']
                  ]
                },
                {
                  t: '«Quand’è stata l’ultima volta che qualcuno si è preso cura di te?»',
                  f: 'gaia2=cura',
                  r: [
                    [0, '...'],
                    [0, 'Non me lo ricordo. Davvero. Non me lo ricordo.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il rider',
        r: 45,
        who: ['gaia', 'kofi'],
        l: [
          [1, 'Ehi! Dottoressa dei cerotti! Anche tu qui?'],
          [0, 'Kofi! Non sono dottoressa, te l’ho detto cento volte.'],
          [1, 'Per me sei dottoressa. Quando sono caduto con la bici mi hai medicato il ginocchio cantando.'],
          [0, 'Cantavo? Non me lo ricordo.'],
          [1, 'Cantavi male. Ma cantavi. Adesso non canti più. Me ne sono accorto, sai.'],
          [0, '*guarda il tavolo, con gli occhi lucidi*'],
          {
            c: {
              q: 'Kofi ti guarda, preoccupato, mentre Gaia trattiene le lacrime.',
              o: [
                {
                  t: '«Gaia, chiama il tuo medico. O il supporto psicologico dell’ospedale. Domani, se riesci.»',
                  f: 'gaia3=chiama',
                  r: [
                    [0, 'Lo sportello per noi infermieri c’è. Nessuno ci va. Ci vergogniamo.'],
                    [1, 'Ti accompagno io. In bici. Ti porto sul portapacchi.'],
                    [0, '*ride e piange insieme* Sei scemo.']
                  ]
                },
                {
                  t: '«Prenditi dei giorni. Il reparto sopravvive. Prima tu.»',
                  f: 'gaia3=giorni',
                  r: [
                    [0, 'Se mi fermo, crollo.'],
                    [1, 'Se non ti fermi, crolli lo stesso. Ma da sola.'],
                    [0, '*silenzio lungo* ...Hai ragione tu, rider.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Nove ore',
        r: 55,
        l: [
          [0, 'Sono andata allo sportello. C’era una psicologa gentilissima, con le scarpe da ginnastica.', 'gaia3=chiama'],
          [0, 'Ho preso due settimane, e il medico mi ha detto di andare anche da una psicologa. La caposala mi ha abbracciata: aspettava che lo chiedessi da mesi.', 'gaia3=giorni'],
          [0, 'Mi ha detto che non sono rotta. Sono stanca da troppo tempo, e dalla stanchezza si torna. Piano.'],
          [0, 'Ieri ho dormito nove ore. Nove! Mi sono svegliata e non sapevo che giorno fosse. Bellissimo.'],
          [0, 'Ho anche pianto per un film brutto. Alla fine moriva il cane. Ho pianto come una fontana.'],
          [0, 'Sento di nuovo le cose. Anche quelle brutte. Ma le sento.'],
          {
            c: {
              q: 'Gaia sorride. Non è il sorriso di plastica.',
              o: [
                {
                  t: '«E adesso? Come la proteggi, questa Gaia?»',
                  f: 'gaia4=proteggi',
                  r: [
                    [0, 'Un giorno libero vero ogni settimana. E il martedì sera qui. Sono le mie due medicine nuove.'],
                    [0, 'Più la psicologa. Quella non la salto.']
                  ]
                },
                {
                  t: '«Bentornata. Ci mancava la risata più forte del locale.»',
                  f: 'gaia4=risata',
                  r: [
                    [0, '*ride. Forte. Si gira mezzo locale.*'],
                    [0, 'Eccola. C’era ancora.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Cerotti',
        r: 65,
        who: ['gaia', 'kofi'],
        l: [
          [0, 'Sono tornata in reparto. Con due turni di notte in meno: me li hanno dati, quando li ho chiesti.'],
          [1, 'E canta. Ieri l’ho sentita cantare in corridoio mentre portavo le pizze del turno di notte.'],
          [0, 'Ho portato i colleghi qui, dopo il turno. Sono crollati tutti sui divanetti a ridere come scemi.'],
          [0, 'Un giorno libero vero ogni settimana. Funziona. Chi l’avrebbe detto.', 'gaia4=proteggi'],
          [0, 'Kofi dice che la mia risata fa tremare i barattoli. Lo prendo come un complimento.', 'gaia4=risata'],
          [1, 'Era un complimento, dottoressa.'],
          [0, '*gli tira un cerotto*']
        ]
      }
    ],
    rt: [
      [
        [0, 'Kofi, hai le ginocchia sbucciate di nuovo.'],
        [1, 'È il mestiere, dottoressa.']
      ]
    ]
  },
  {
    id: 'kofi',
    t: 'La bici di Kofi',
    d: 'Un rider fradicio entra per sbaglio con lo zaino delle consegne. Stavolta il cliente è lui.',
    who: ['kofi'],
    perk: 'kenjiShop',
    pt: 'Kofi consiglia il locale a tutti i clienti delle consegne: +25% clienti la sera',
    ch: [
      {
        t: 'Dieci minuti',
        r: 20,
        l: [
          [0, '*entra con lo zaino termico gigante, gocciolante di pioggia*'],
          [0, 'Consegna per... no, scusa, sbagliato. Stavolta il cliente sono io. Pausa di dieci minuti.'],
          [0, 'Mi chiamo Kofi. Vengo dal Ghana, da Kumasi. Faccio il rider. Pioggia, vento, neve: Kofi consegna.'],
          [0, 'Ogni mese mando i soldi a casa. Mia sorella Ama studia infermieristica. È la prima della famiglia all’università.'],
          {
            c: {
              q: 'Kofi si toglie i guanti fradici e li stende sul termosifone.',
              o: [
                {
                  t: '«Dieci minuti qui valgono come un’ora fuori. Siediti.»',
                  f: 'kofi1=siedi',
                  r: [[0, '*si lascia cadere sul divanetto* Ohhh. Questo divanetto è meglio del mio letto.']]
                },
                {
                  t: '«Raccontami di Ama.»',
                  f: 'kofi1=ama',
                  r: [
                    [0, 'Ama è intelligentissima. Più di me. Da piccola correggeva i compiti di tutti.'],
                    [0, 'Quando si laurea, ballo per tre giorni. Già deciso.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Due stelle',
        r: 36,
        l: [
          [0, 'Stasera trentadue consegne. Uno mi ha lasciato due stelle perché la pizza era «umida». Fuori c’era il diluvio.'],
          [0, 'Il mio capo è un’app. Non ha faccia. Non sai a chi spiegare.'],
          [0, 'Però una signora al quinto piano mi ha dato un asciugamano e una mela. Senza dire niente.'],
          [0, 'Il mondo è strano. Tante persone gentili, tutte nascoste dentro i palazzi.'],
          {
            c: {
              q: 'Kofi mangia la mela della signora, piano piano.',
              o: [
                {
                  t: '«Spargi la voce tra i rider: qui c’è sempre un asciugamano.»',
                  f: 'kofi2=asciugamano',
                  r: [[0, 'Davvero? Allora lo dico a tutti: al weed shop della pioggia c’è l’asciugamano.']]
                },
                {
                  t: '«Tu sei una di quelle persone gentili. Si vede.»',
                  f: 'kofi2=gentile',
                  r: [[0, '*sorride larghissimo* Mia madre dice sempre: la gentilezza è un boomerang. Torna indietro.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il furto',
        r: 54,
        who: ['kofi', 'rosa'],
        l: [
          [0, '*entra a piedi, bagnato, senza lo zaino* Me l’hanno rubata. La bici. Davanti al palazzo di una consegna.'],
          [0, 'Senza bici non lavoro. Senza lavoro, questo mese niente soldi a casa. Ama deve pagare le tasse dell’università.'],
          [1, 'Fra’... che schifo. Che schifo davvero.'],
          [0, 'Non piango, eh. Non piango. *piange*'],
          {
            c: {
              q: 'Nico ti guarda: «Facciamo qualcosa, no? Dimmi che facciamo qualcosa.»',
              o: [
                {
                  t: '«Mettiamo un barattolo sul bancone. Una colletta del quartiere.»',
                  f: 'kofi3=colletta',
                  r: [
                    [1, 'Il barattolo! Ci metto le mance di tutta la settimana. E lo dico a tutto il palazzo.'],
                    [0, 'No, no, non voglio la carità...'],
                    [1, 'Non è carità, è quartiere. È diverso.']
                  ]
                },
                {
                  t: '«Nico, tu non avevi una vecchia bici in cantina?»',
                  f: 'kofi3=cantina',
                  r: [
                    [1, 'La bici di mio nonno! Pesa come un frigorifero, ma va!'],
                    [0, 'Un frigorifero con le ruote... per me è una Ferrari.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il boomerang',
        r: 72,
        who: ['kofi', 'rosa'],
        l: [
          [0, '*entra in bici, suonando il campanello dentro il locale*'],
          [0, 'Guardate! Il barattolo si è riempito in tre giorni. Hanno messo soldi anche i clienti che non conosco. Anche il gatto, credo.', 'kofi3=colletta'],
          [0, 'La bici del nonno di Nico! L’abbiamo sistemata insieme. Adesso ho le gambe di un ciclista olimpico.', 'kofi3=cantina'],
          [1, 'E i rider si sono organizzati: la notte tornano a casa in gruppo, così nessuno resta da solo.'],
          [0, 'Ama mi ha mandato un vocale. Ha passato l’esame di anatomia. Trenta.'],
          [0, 'Mia madre aveva ragione. La gentilezza è un boomerang. Ma ci vuole qualcuno che la lanci per primo.'],
          [1, '*urla verso la sala* BOOMERANG! *nessuno capisce, ma applaudono tutti*']
        ]
      }
    ],
    rt: [
      [
        [0, 'Nico, la bici fa un rumore nuovo.'],
        [1, 'È il nonno che saluta, fra’.']
      ]
    ]
  },
  {
    id: 'ruggero',
    t: 'Fuori',
    d: 'Un uomo si siede con le spalle al muro e conta le monete due volte. È uscito martedì, dopo sei anni.',
    who: ['ruggero'],
    req: ['ottavio'],
    rand: { from: 8, p: 0.4 },
    gap: 1,
    perk: 'ruggero',
    pt: 'Ruggero dà una mano al bancone (+1 livello budtender)',
    end: {
      'ruggero4=rispondi': { n: 'Una lettera ogni domenica', perk: 'ruggero', pt: 'Ruggero dà una mano al bancone (+1 livello budtender)' },
      'ruggero4=aspetta': { n: 'La foto al mare', perk: 'ruggero', pt: 'Ruggero dà una mano al bancone (+1 livello budtender)' }
    },
    ch: [
      {
        t: 'Martedì',
        r: 25,
        l: [
          [0, '*entra, guarda la porta due volte prima di sedersi, con la schiena al muro*'],
          [0, 'Una canna. ...Si paga prima? Scusi. Sono fuori allenamento.'],
          [0, 'Sono uscito martedì. Sei anni. Non le dico per cosa: non serve, e non sono più quello.'],
          [0, 'Il mondo è andato avanti. I telefoni sono diversi, i prezzi sono diversi. Mia figlia è cresciuta e non mi risponde.'],
          {
            c: {
              q: 'Ruggero conta le monete due volte, come per paura di sbagliare.',
              o: [
                {
                  t: '«Qui si paga dopo. E si comincia da zero.»',
                  f: 'ruggero1=zero',
                  r: [
                    [0, 'Da zero...'],
                    [0, '*si appoggia allo schienale, per la prima volta*']
                  ]
                },
                {
                  t: '«Bentornato fuori.»',
                  f: 'ruggero1=fuori',
                  r: [
                    [0, '*ti guarda a lungo* Nessuno me l’aveva detto. Bentornato. Neanche mio fratello.'],
                    [0, 'Grazie.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Dodici colloqui',
        r: 40,
        l: [
          [0, 'Dodici colloqui. Dodici. Al dodicesimo mi hanno chiesto del buco nel curriculum.'],
          [0, 'Ho detto la verità. «Sei anni in carcere, pena finita, in carcere ho fatto il corso di agraria.» Fine del colloquio.'],
          [0, 'Lo capisco, eh. Ma allora a cosa serve finire la pena, se la pena non finisce mai?'],
          {
            c: {
              q: 'Ruggero apre e chiude il pugno, lentamente.',
              o: [
                {
                  t: '«Hai detto agraria? Il coltivatore della serra cerca una mano.»',
                  f: 'ruggero2=serra',
                  r: [
                    [0, 'La serra... Quella dietro il bancone?'],
                    [0, 'In carcere avevo un orto di due metri per due. I pomodori più buoni del penitenziario.']
                  ]
                },
                {
                  t: '«C’è una persona che può aiutarti con le carte. Si chiama Lucia, è un’avvocata.»',
                  f: 'ruggero2=lucia',
                  r: [
                    [0, 'Un’avvocata? Ne ho viste abbastanza.'],
                    [0, '...Va bene. Una telefonata. Una.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La briscola',
        r: 55,
        who: ['ruggero', 'ottavio'],
        l: [
          [1, 'Questo signore gioca a briscola come un professionista. Mi ha battuto quattro volte.'],
          [0, 'Dentro si gioca tanto a carte. È l’unica scuola che c’è.'],
          [1, 'Ruggero, lo sa che al circolo cerchiamo qualcuno che ci sistemi il giardino? Pagano poco, ma pagano.'],
          [0, '*guarda Ottavio, poi te* Lei sa da dove vengo?'],
          [1, 'So dove sei adesso. Al mio tavolo, a perdere a briscola. Il resto mi interessa poco.'],
          {
            c: {
              q: 'Ruggero ti guarda: non sa se fidarsi di tanta gentilezza.',
              o: [
                {
                  t: '«Fidati. Ottavio non regala niente, neanche le briscole.»',
                  f: 'ruggero3=fidati',
                  r: [
                    [1, 'Verissimo. Sono tirchio e onesto.'],
                    [0, '*ride, per la prima volta. Una risata un po’ arrugginita.*']
                  ]
                },
                {
                  t: '«Prenditi il tempo che ti serve. Nessuno ti mette fretta.»',
                  f: 'ruggero3=tempo',
                  r: [
                    [0, 'Il tempo... Ne ho avuto tanto, chiuso. Adesso vorrei usarlo bene.'],
                    [0, 'Ci sto. Domani vengo a vedere il giardino.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La lettera',
        r: 65,
        l: [
          [0, 'Mia figlia mi ha scritto. Una lettera. Di carta. Chi scrive ancora le lettere?'],
          [0, 'Dice: «Non sono pronta a vederti. Ma ho saputo che lavori. Sono contenta.»'],
          [0, 'Sono contenta. Due parole. Le ho lette quaranta volte.'],
          {
            c: {
              q: 'Ruggero tiene la lettera come una cosa fragile.',
              o: [
                {
                  t: '«Rispondile. Senza chiederle niente.»',
                  f: 'ruggero4=rispondi',
                  r: [[0, 'Senza chiederle niente... Raccontarle solo le giornate. Le piante, il circolo, questo posto.']]
                },
                {
                  t: '«Aspetta lei. Le hai già fatto vedere tanto.»',
                  f: 'ruggero4=aspetta',
                  r: [[0, 'Aspettare lo so fare. Ma adesso aspetto una cosa bella. È diverso.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Le mani nella terra',
        r: 75,
        l: [
          [0, 'Il coltivatore mi ha preso. Prima in prova, adesso fisso. Le cime di questa settimana le ho curate io.', 'ruggero2=serra'],
          [0, 'Lucia mi ha sistemato le carte. Ho un contratto vero. E da domani do una mano al bancone, se mi vuoi.', 'ruggero2=lucia'],
          [0, 'Le ho risposto. Una lettera ogni domenica. Lei non risponde sempre. Ma le legge: me l’ha detto mio fratello.', 'ruggero4=rispondi'],
          [0, 'Ho aspettato. Ieri mi ha mandato una foto. Lei, al mare. Niente scritto. Solo la foto. Basta e avanza.', 'ruggero4=aspetta'],
          [0, 'Sei anni fa ho fatto una cosa sbagliata. Ho pagato. Adesso faccio una cosa giusta al giorno. Le conto.'],
          [0, '*si guarda le mani, sporche di terra* Adesso queste mani fanno crescere le cose.']
        ]
      }
    ],
    rt: [[[0, '*ha le unghie piene di terra e non le nasconde più*']], [[0, 'Oggi la cosa giusta è stata riparare la sedia del circolo. Domani vediamo.']]]
  },
  {
    id: 'vale',
    t: 'Vale, per intero',
    d: 'Una ragazza tiene il telefono a faccia in giù, come una cosa che scotta. Domenica i suoi genitori vengono a pranzo.',
    nota: 'Questa storia parla di coming out, cioè di dire chi si ama alle persone che contano. Ognuno ha i suoi tempi, e nessuno è obbligato a farlo prima di sentirsi al sicuro. Se ti serve parlarne con qualcuno, in Italia la Gay Help Line risponde al numero verde 800 713 713, anche in chat. Se in famiglia o altrove ti senti in pericolo, chiedi aiuto: in caso di emergenza chiama il 112.',
    who: ['vale'],
    rand: { from: 9, p: 0.4 },
    gap: 1,
    perk: 'cuore',
    pt: 'La bandierina arcobaleno sopra la porta: qui ognuno entra per intero (+4 Atmosfera)',
    ch: [
      {
        t: 'Il telefono',
        r: 30,
        l: [
          [0, '*entra tenendo il telefono a faccia in giù sul palmo, come una cosa che scotta*'],
          [0, 'Una canna leggera, per favore. Aspetto una telefonata di mia madre e ho il cuore in gola.'],
          [0, 'Mi chiamo Valentina. Vale. Ho ventiquattro anni e da tre sto con Bea.'],
          [0, 'I miei genitori pensano che Bea sia «la mia coinquilina». Domenica vengono a pranzo. A casa nostra. Dove c’è un letto solo.'],
          {
            c: {
              q: 'Il telefono vibra. Vale lo guarda e non risponde.',
              o: [
                {
                  t: '«Non devi decidere stasera. Respira.»',
                  f: 'vale1=respira',
                  r: [
                    [0, '*respira* ...Ok. Non stasera.'],
                    [0, 'Grazie. Avevo bisogno che qualcuno me lo dicesse.']
                  ]
                },
                {
                  t: '«Cosa ti fa più paura?»',
                  f: 'vale1=paura',
                  r: [[0, 'Non che si arrabbino. Che restino in silenzio. Mio padre, quando è deluso, non parla per giorni.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il letto pieghevole',
        r: 45,
        l: [
          [0, 'Bea dice che è pronta a tutto. Anche a fare la coinquilina per altri dieci anni. Ma io non voglio che lo faccia.'],
          [0, 'Ho comprato un altro letto. Pieghevole. Per domenica. L’ho montato, e poi mi sono seduta per terra e mi sono messa a piangere.'],
          [0, 'Non per il letto. Perché nascondere l’amore della mia vita dentro un letto pieghevole mi è sembrata la cosa più triste del mondo.'],
          {
            c: {
              q: 'Vale guarda il fumo che sale verso la lampada.',
              o: [
                {
                  t: '«Il letto pieghevole puoi sempre riportarlo indietro.»',
                  f: 'vale2=rimanda',
                  r: [
                    [0, '*ride tra le lacrime* Ho ancora lo scontrino.'],
                    [0, 'Forse lo riporto. Forse.']
                  ]
                },
                {
                  t: '«Non sei obbligata a dirlo domenica. Ma non sei obbligata a nasconderti, nemmeno.»',
                  f: 'vale2=tempo',
                  r: [
                    [0, 'Né l’uno né l’altro... Si può fare una via di mezzo?'],
                    [0, 'Magari prima lo dico a una persona sola. A mia madre.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'I piatti',
        r: 58,
        l: [
          [0, 'L’ho detto.'],
          [0, 'Non a pranzo. Dopo, mentre lavavamo i piatti, io e mia madre. Lei lavava, io asciugavo. Come quando ero piccola.'],
          [0, 'Ho detto: «Mamma, Bea non è la mia coinquilina.» Lei ha continuato a lavare lo stesso piatto per un minuto.'],
          [0, 'Poi ha detto: «Lo so, amore. Aspettavo che me lo dicessi tu.»'],
          [0, '*si copre la faccia con le mani, ride e piange insieme*'],
          [0, 'Mio padre invece è uscito sul balcone. E non è ancora rientrato. Metaforicamente. Sono tre giorni.'],
          {
            c: {
              q: 'Vale ti guarda: «Ho fatto bene? Mio padre non mi parla.»',
              o: [
                {
                  t: '«Hai fatto benissimo. A tuo padre serve tempo. Il tempo non è un no.»',
                  f: 'vale3=tempo',
                  r: [[0, 'Il tempo non è un no... Me lo scrivo sulla mano.']]
                },
                {
                  t: '«Scrivigli. Raccontagli chi è Bea, non cosa siete.»',
                  f: 'vale3=scrivi',
                  r: [
                    [0, 'Chi è Bea... Una che fa le lasagne più buone del quartiere e piange ai matrimoni degli sconosciuti.'],
                    [0, 'Gli scrivo questo. Esattamente questo.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Le lasagne',
        r: 70,
        l: [
          [0, '*entra con una teglia avvolta nella stagnola*'],
          [0, 'Mio padre è venuto a casa nostra. Ieri. Senza avvisare.'],
          [0, 'Ha suonato, è entrato, ha guardato Bea. Bea si è irrigidita come un palo.'],
          [0, 'Lui ha detto: «Mi hanno detto che fai le lasagne più buone del quartiere. Vediamo.»', 'vale3=scrivi'],
          [0, 'Lui ha detto: «Ci ho messo un po’. Scusate se vi ho fatte aspettare.»', 'vale3=tempo'],
          [0, 'Ha mangiato tre porzioni. Poi ha abbracciato Bea. Non ha detto niente. Ma l’ha abbracciata.'],
          [0, 'Il letto pieghevole l’ho riportato indietro. Lo scontrino era ancora nel portafoglio.', 'vale2=rimanda'],
          [0, 'Il letto pieghevole lo teniamo. Per quando i miei vengono a dormire da noi. Che ridere.', 'vale2=tempo'],
          [0, 'Queste sono per te. Le ha fatte Bea. Dice grazie per averle prestato un divanetto per tre mesi di ansia.']
        ]
      }
    ],
    rt: [[[0, '*fa vedere a tutti una foto di Bea con una teglia gigante*']], [[0, 'Mio padre adesso chiama Bea per le ricette. Mi ha sostituita.']]]
  },
  {
    id: 'fanzine',
    t: 'Il giornale del divanetto',
    d: 'Pippo e Dado hanno un’idea gigante: un giornale del locale. Con le notizie vere di qui dentro.',
    who: ['pippo', 'dado'],
    req: ['filosofi'],
    rand: { from: 10, p: 0.4 },
    gap: 1,
    perk: 'fanzine',
    pt: 'Il giornale del locale (+3 Atmosfera)',
    end: {
      'fanzine4=fattone': { n: 'Il Fattone Quotidiano', perk: 'fanzine', pt: 'Il giornale del locale: «Il Fattone Quotidiano» (+3 Atmosfera)' },
      'fanzine4=nuvola': { n: 'La Gazzetta della Nuvola', perk: 'fanzine', pt: 'Il giornale del locale: «La Gazzetta della Nuvola» (+3 Atmosfera)' },
      'fanzine4=cartina': { n: 'La Cartina', perk: 'fanzine', pt: 'Il giornale del locale: «La Cartina» (+3 Atmosfera)' }
    },
    ch: [
      {
        t: 'L’idea',
        r: 30,
        l: [
          [0, 'Dado, ho un’idea. Un’idea gigante.'],
          [1, 'Come quella del gatto spia?'],
          [0, 'Più gigante. Un giornale. Del locale. Con le notizie vere di qui dentro.'],
          [1, 'Chi si fidanza, chi litiga, chi si è mangiato tre brownie di fila...'],
          [0, 'Io scrivo, tu disegni, Nico lo stampa con la stampante di sua madre.'],
          {
            c: {
              q: 'Pippo e Dado ti guardano: «Ci dai il permesso di fare i giornalisti qui dentro?»',
              o: [
                {
                  t: '«Sì, ma solo notizie gentili.»',
                  f: 'fanzine1=gentili',
                  r: [[1, 'Notizie gentili. Mi piace. È una rivoluzione.']]
                },
                {
                  t: '«Sì, ma niente pettegolezzi cattivi. E se scrivete una sciocchezza, la smentite.»',
                  f: 'fanzine1=smentite',
                  r: [
                    [0, 'Deontologia! Dado, abbiamo una deontologia!'],
                    [1, 'Non so cos’è, ma sono fiero.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La redazione',
        r: 34,
        l: [
          [1, '*ha il tavolo pieno di fogli, con un disegno del gatto in prima pagina*'],
          [0, 'Prima pagina: «Il gatto: spia o semplice gatto? La nostra inchiesta».'],
          [1, 'Seconda pagina: il meteo. Ho scritto «piove». Andavo sul sicuro.'],
          [0, 'Terza pagina: annunci. «Cercasi accendino perso il martedì. È verde. Ha un valore affettivo.»'],
          [1, 'Era mio. Lo rivoglio.'],
          {
            c: {
              q: 'Dado ti mostra la prima pagina: «È troppo poco seria?»',
              o: [
                {
                  t: '«È perfetta così. Si legge in un tiro.»',
                  f: 'fanzine2=perfetta',
                  r: [[1, '*la abbraccia come un figlio*']]
                },
                {
                  t: '«Mettete anche le storie vere di chi viene qui. Con delicatezza.»',
                  f: 'fanzine2=storie',
                  r: [[0, 'Le storie vere... chiedendo il permesso. Ok. Questo è giornalismo serio. Tremo.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La stampante',
        r: 38,
        who: ['pippo', 'rosa'],
        l: [
          [1, 'Fra’, la stampante di mia madre ha fatto un rumore tipo trattore e poi ha stampato tutto rosa.'],
          [0, 'Tutto rosa. Tutte e cinquanta le copie.'],
          [1, 'A me piace. Sembra un giornale sportivo innamorato.'],
          [0, 'Dado dice che è un segno del destino. Dado dice sempre che è un segno del destino.'],
          {
            c: {
              q: 'Nico ti allunga una copia rosa, ancora calda.',
              o: [
                {
                  t: '«Lasciatelo rosa. Diventerà famoso per questo.»',
                  f: 'fanzine3=rosa',
                  r: [[1, 'Il giornale rosa del weed shop. Leggenda.']]
                },
                {
                  t: '«Ristampiamolo qui, nel retro ho una stampante.»',
                  f: 'fanzine3=bianco',
                  r: [[0, 'Una stampante vera! In bianco e nero! Come i giornali dei grandi!']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il nome',
        r: 42,
        l: [
          [0, '*appende il numero zero al bancone con lo scotch, emozionatissimo*'],
          [1, 'Manca solo una cosa. Il nome. Abbiamo litigato per tre giorni.'],
          [0, 'Io volevo «Il Fattone Quotidiano».'],
          [1, 'Io «La Gazzetta della Nuvola». Più elegante.'],
          [0, 'Nico ha proposto «La Cartina». Perché è sottile e si legge in un tiro.'],
          {
            c: {
              q: 'Pippo e Dado ti fissano: scegli tu.',
              o: [
                {
                  t: '«Il Fattone Quotidiano»',
                  f: 'fanzine4=fattone',
                  r: [
                    [0, 'SÌ! Lo sapevo!'],
                    [1, '*sbuffa, ma sorride*']
                  ]
                },
                {
                  t: '«La Gazzetta della Nuvola»',
                  f: 'fanzine4=nuvola',
                  r: [
                    [1, 'Eleganza. Finalmente qualcuno mi capisce.'],
                    [0, 'Va bene. Ma la prima pagina la scrivo io.']
                  ]
                },
                {
                  t: '«La Cartina»',
                  f: 'fanzine4=cartina',
                  r: [
                    [0, 'Nico vince sempre. Non so come faccia.'],
                    [1, 'Sottile e leggera. Mi piace.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il primo numero',
        r: 46,
        l: [
          [0, 'È uscito! «Il Fattone Quotidiano»! La gente lo legge e ride. Ride per le notizie gentili!', 'fanzine4=fattone'],
          [1, '«La Gazzetta della Nuvola». Elegante come un cappello. La gente la legge col mignolo alzato.', 'fanzine4=nuvola'],
          [0, '«La Cartina». Nico ci ha messo una fogliolina al posto della i. Si legge in un tiro, giuro.', 'fanzine4=cartina'],
          [1, 'Ogni tre giorni un numero nuovo. Promesso sul divanetto.'],
          [0, 'E sul gatto. Che tanto ci legge.']
        ]
      }
    ],
    rt: [
      [
        [0, 'Dado, abbiamo una notizia?'],
        [1, 'Il gatto ha sbadigliato alle nove. Prima pagina.']
      ]
    ]
  },
  {
    id: 'serata',
    t: 'La grande serata',
    d: 'Tonio e Marta hanno un piano: la serata più grande che questo locale abbia mai visto.',
    who: ['tonio', 'marta'],
    req: ['dj', 'tonio'],
    perk: 'festa',
    pt: 'La grande serata: tutto il quartiere al locale (+6 Atmosfera)',
    ch: [
      {
        t: 'Il piano',
        r: 62,
        l: [
          [0, 'Abbiamo un piano. Una serata. La più grande che questo locale abbia mai visto.'],
          [1, 'Io alla consolle, Tonio al microfono, Sami ai suoni. E la pioggia vera alla vetrina.'],
          [0, 'Ma prima ci serve il permesso. Il tuo.'],
          {
            c: {
              q: 'Tonio e Marta ti guardano come due bambini davanti a una vetrina di dolci.',
              o: [
                {
                  t: '«Facciamola. Ma col volume basso dopo mezzanotte, per i vicini.»',
                  f: 'serata1=vicini',
                  r: [
                    [0, 'Responsabili! Siamo responsabili!'],
                    [1, 'Nico abita di sopra. Lo invitiamo, così non si lamenta.']
                  ]
                },
                {
                  t: '«Facciamola. E invitiamo tutto il quartiere.»',
                  f: 'serata1=tutti',
                  r: [[1, 'Tutto il quartiere. Ottavio porterà il circolo. Il circolo porterà le sedie.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Le prove',
        r: 74,
        l: [
          [0, 'Prove generali. Ho sbagliato la seconda strofa tre volte. Mi tremano ancora le mani.'],
          [1, 'Ti tremano perché ci tieni. È una cosa buona.'],
          [0, 'Pippo e Dado vogliono fare la presentazione. Hanno scritto un discorso di quattro pagine.'],
          [1, 'L’ho letto. Parla soprattutto del gatto.'],
          {
            c: {
              q: 'Tonio ti chiede: «Chi presenta la serata?»',
              o: [
                {
                  t: '«Pippo e Dado. Quattro pagine sul gatto.»',
                  f: 'serata2=filosofi',
                  r: [[0, '*ride* Sarà un disastro meraviglioso.']]
                },
                {
                  t: '«Nico. Abita di sopra, è di casa.»',
                  f: 'serata2=nico',
                  r: [[1, 'Nico! È già agitatissimo. Si è comprato una camicia.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La notte',
        r: 88,
        l: [
          [0, '*sale sulla cassa di legno, con il locale pieno fino alla porta*'],
          [0, 'Pippo e Dado hanno parlato del gatto per dieci minuti. La gente piangeva dal ridere. Il gatto se n’è andato offeso.', 'serata2=filosofi'],
          [0, 'Nico ha presentato con la camicia nuova. Ha detto «fra’» quaranta volte. Un applauso a ogni «fra’».', 'serata2=nico'],
          [1, 'Alle undici e mezza ho abbassato il volume per i vicini. E i vicini sono scesi a ballare.', 'serata1=vicini'],
          [1, 'C’era tutto il quartiere. Ottavio ha ballato con Gaia. Kofi ha fatto il trenino con i rider.', 'serata1=tutti'],
          [0, 'Quindici anni fa cantavo per migliaia di persone e mi sentivo solo. Stasera erano ottanta, e li conoscevo tutti.'],
          [1, '*alza il volume della pioggia, e il locale intero canta la strofa lenta*']
        ]
      }
    ],
    rt: [
      [
        [0, 'Marta, rifacciamo la serata?'],
        [1, 'Ogni volta che piove, Tonio. Cioè sempre.']
      ]
    ]
  }
];

const CINE = [
  { d: 5.5, txt: 'Una città che non dorme mai. E non smette mai di piovere.' },
  { d: 5.5, txt: 'In una via laterale, la vetrina di un vecchio forno, chiusa da anni.' },
  { d: 6.5, txt: 'Finché qualcuno decide di riaccendere le luci. Questa volta, per un weed shop.' },
  { d: 5.8, txt: 'Un tiro alla volta. Una storia alla volta.' }
];
