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
      'dj4=insieme': {
        n: 'A quattro mani',
        perk: 'band',
        pt: 'La consolle di Marta nell’angolo: serate di musica più spesso (+5 Atmosfera)'
      },
      'dj4=tempo': {
        n: 'Piano, come la pioggia',
        perk: 'band',
        pt: 'La consolle di Marta nell’angolo: serate di musica più spesso (+5 Atmosfera)'
      }
    },
    ch: [
      {
        t: 'La DJ insonne',
        r: 5,
        who: ['marta'],
        l: [
          [0, '*entra con le cuffie al collo e gli occhi di chi non dorme da due giorni*'],
          [0, 'Un grammo di qualcosa di leggero. Stanotte suono alle due e ho la testa piena di rumore.'],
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
          [
            0,
            'Siamo usciti senza consolle. Abbiamo camminato sotto la pioggia per tre ore e non abbiamo mai parlato di musica.',
            'dj3=serata'
          ],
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
          [
            0,
            'Stasera suoniamo insieme. A quattro mani, come ci hai detto tu. O come ci siamo detti noi, non mi ricordo più.',
            'dj4=insieme'
          ],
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
          [
            0,
            'Mia figlia ha detto che a settantadue anni non ci si rende ridicoli. Io le ho detto che a settantadue anni si fa quello che non si è fatto a venti.'
          ],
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
      'lucia3=studio': {
        n: 'Le finestre che si aprono',
        perk: 'alleanza',
        pt: 'Lucia ti ha rinegoziato l’affitto e i fornitori (+10% sui guadagni)'
      },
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
          [
            0,
            'Abbiamo vinto l’appello. La signora resta nella sua casa. Mi ha fatto una crostata. L’ho mangiata in macchina, piangendo.',
            'lucia3=ricorso'
          ],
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
          [0, 'Un grammo di Critical, grazie. ...Non mi riconosci, vero? Meglio così.'],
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
                    [
                      0,
                      '*legge a bassa voce, quasi cantando* «Sotto i palazzi la luna non c’è, ma c’è mia madre che aspetta il tram con me»...'
                    ],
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
          [
            0,
            'Stasera qui è venuto un ragazzo del magazzino. Ha un quaderno anche lui. Gli ho lasciato il microfono per primo.',
            'tonio4=ragazzi'
          ],
          [0, 'Al magazzino ci vado ancora, eh. Ma adesso quando mi chiamano «rapper» rispondo «presente».'],
          [0, 'Il primo giorno ti ricordavi la strofa lenta. Mi hai salvato con una strofa.', 'tonio1=fan'],
          [0, 'Il primo giorno mi hai lasciato essere solo Tonio. È da lì che ho ricominciato.', 'tonio1=solo'],
          [0, '*attacca la prima rima. Il locale si zittisce.*']
        ]
      }
    ],
    rt: [
      [[0, '*muove le labbra su una rima nuova, battendo il tempo sul tavolo*']],
      [[0, 'Stanotte al magazzino ho trovato la rima con «scatolone». Non te la dico.']]
    ]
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
      'gaia4=proteggi': {
        n: 'Il giorno libero',
        perk: 'notturni',
        pt: 'Gaia porta i colleghi dopo il turno: dopo mezzanotte arrivano il doppio dei clienti'
      },
      'gaia4=risata': {
        n: 'La risata più forte',
        perk: 'notturni',
        pt: 'Gaia porta i colleghi dopo il turno: dopo mezzanotte arrivano il doppio dei clienti'
      }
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
                    [
                      0,
                      'Ai pazienti. A quelli che non ce l’hanno fatta. A quelli che ho dovuto lasciare in corridoio perché non c’erano letti.'
                    ],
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
          [
            0,
            'Ieri una collega mi ha detto: «Gaia, sorridi sempre». Lo so. È il sorriso di plastica. Lo metto alle sei e lo tolgo alle diciotto.'
          ],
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
          [
            0,
            'Ho preso due settimane, e il medico mi ha detto di andare anche da una psicologa. La caposala mi ha abbracciata: aspettava che lo chiedessi da mesi.',
            'gaia3=giorni'
          ],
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
          [
            0,
            'Guardate! Il barattolo si è riempito in tre giorni. Hanno messo soldi anche i clienti che non conosco. Anche il gatto, credo.',
            'kofi3=colletta'
          ],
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
          [0, 'Un grammo. Di... quella lì, la più semplice. ...Si paga prima? Scusi. Sono fuori allenamento.'],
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
          [
            0,
            'Le ho risposto. Una lettera ogni domenica. Lei non risponde sempre. Ma le legge: me l’ha detto mio fratello.',
            'ruggero4=rispondi'
          ],
          [0, 'Ho aspettato. Ieri mi ha mandato una foto. Lei, al mare. Niente scritto. Solo la foto. Basta e avanza.', 'ruggero4=aspetta'],
          [0, 'Sei anni fa ho fatto una cosa sbagliata. Ho pagato. Adesso faccio una cosa giusta al giorno. Le conto.'],
          [0, '*si guarda le mani, sporche di terra* Adesso queste mani fanno crescere le cose.']
        ]
      }
    ],
    rt: [
      [[0, '*ha le unghie piene di terra e non le nasconde più*']],
      [[0, 'Oggi la cosa giusta è stata riparare la sedia del circolo. Domani vediamo.']]
    ]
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
          [0, 'Mezzo grammo di qualcosa di leggero, per favore. Aspetto una telefonata di mia madre e ho il cuore in gola.'],
          [0, 'Mi chiamo Valentina. Vale. Ho ventiquattro anni e da tre sto con Bea.'],
          [
            0,
            'I miei genitori pensano che Bea sia «la mia coinquilina». Domenica vengono a pranzo. A casa nostra. Dove c’è un letto solo.'
          ],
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
          [
            0,
            'Ho comprato un altro letto. Pieghevole. Per domenica. L’ho montato, e poi mi sono seduta per terra e mi sono messa a piangere.'
          ],
          [
            0,
            'Non per il letto. Perché nascondere l’amore della mia vita dentro un letto pieghevole mi è sembrata la cosa più triste del mondo.'
          ],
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
    rt: [
      [[0, '*fa vedere a tutti una foto di Bea con una teglia gigante*']],
      [[0, 'Mio padre adesso chiama Bea per le ricette. Mi ha sostituita.']]
    ]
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
      'fanzine4=fattone': {
        n: 'Il Fattone Quotidiano',
        perk: 'fanzine',
        pt: 'Il giornale del locale: «Il Fattone Quotidiano» (+3 Atmosfera)'
      },
      'fanzine4=nuvola': {
        n: 'La Gazzetta della Nuvola',
        perk: 'fanzine',
        pt: 'Il giornale del locale: «La Gazzetta della Nuvola» (+3 Atmosfera)'
      },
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
          [
            0,
            'Pippo e Dado hanno parlato del gatto per dieci minuti. La gente piangeva dal ridere. Il gatto se n’è andato offeso.',
            'serata2=filosofi'
          ],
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
  },
  {
    id: 'campagna',
    t: 'La canapa di Iole e Bruno',
    d: 'Due anziani con gli stivali sporchi di terra entrano con una cassetta. Dentro, avvolte nel giornale, ci sono delle cime.',
    who: ['iole', 'bruno'],
    req: ['ottavio'],
    perk: 'campagna',
    pt: 'Le cime della campagna di Iole e Bruno (+4 Atmosfera, la serra rende di più)',
    end: {
      'campagna3=figlio': {
        n: 'Il figlio torna',
        perk: 'campagna',
        pt: 'Le cime della campagna di Iole e Bruno (+4 Atmosfera, la serra rende di più)'
      },
      'campagna3=ragazzi': {
        n: 'I ragazzi del campo',
        perk: 'campagna',
        pt: 'Le cime della campagna di Iole e Bruno (+4 Atmosfera, la serra rende di più)'
      }
    },
    ch: [
      {
        t: 'La cassetta',
        r: 35,
        l: [
          [0, '*appoggia sul bancone una cassetta di legno, avvolta in un giornale*'],
          [1, 'Canapa. Nostra. Coltivata in collina, con tutte le carte in regola. Settant’anni io, sessantotto lei.'],
          [0, 'Prima facevamo il grano. Il grano non lo paga più nessuno. La canapa la coltivava già mio nonno, per le corde.'],
          [1, 'Ci hanno detto che i negozi di città ci ridono in faccia. Due vecchi con le cime nel giornale.'],
          {
            c: {
              q: 'Iole apre il giornale: le cime sono bellissime, profumano di montagna.',
              o: [
                {
                  t: '«Le assaggiamo con calma, e parliamo di prezzi seri.»',
                  f: 'campagna1=seri',
                  r: [
                    [1, 'Prezzi seri! Iole, hai sentito? Prezzi seri.'],
                    [0, '*si toglie il fazzoletto dalla testa, commossa*']
                  ]
                },
                {
                  t: '«Raccontatemi la vostra collina, prima.»',
                  f: 'campagna1=collina',
                  r: [
                    [0, 'La collina... C’è una quercia in cima. Ci siamo sposati sotto. Nel 1977.'],
                    [1, 'Pioveva. Come adesso. Lei rideva.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il figlio in città',
        r: 50,
        l: [
          [1, 'Nostro figlio lavora in banca, qui in città. Non viene in campagna da due anni.'],
          [0, 'Dice che la terra è roba da vecchi. Che dovremmo vendere e trasferirci in un appartamento.'],
          [1, 'Io in un appartamento muoio. Le mani mi servono sporche.'],
          [0, 'Il campo è troppo grande per noi due. Ma venderlo... è come vendere il nonno.'],
          {
            c: {
              q: 'Bruno si guarda le mani, rovinate dal lavoro.',
              o: [
                {
                  t: '«Invitate vostro figlio qui. Senza parlare di vendere.»',
                  f: 'campagna2=figlio',
                  r: [[0, 'Qui? In un posto così? ...Forse è proprio il posto giusto. Non è né campagna né banca.']]
                },
                {
                  t: '«Ci sono ragazzi in città che sognano un campo. Fateglielo lavorare.»',
                  f: 'campagna2=ragazzi',
                  r: [[1, 'Ragazzi in campagna? A sporcarsi? ...Se esistono, li voglio conoscere.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La quercia',
        r: 64,
        l: [
          [0, 'È venuto. Nostro figlio. Si è seduto lì, con la cravatta, e ha preso una tisana.', 'campagna2=figlio'],
          [1, 'Gli ho fatto annusare le cime. Ha chiuso gli occhi. Ha detto: «Sa di casa».', 'campagna2=figlio'],
          [
            1,
            'Sono venuti in tre. Studenti di agraria. Uno ha gli orecchini, una ha i capelli blu. Lavorano come muli.',
            'campagna2=ragazzi'
          ],
          [0, 'La sera mangiano da noi. La casa è di nuovo piena di voci.', 'campagna2=ragazzi'],
          {
            c: {
              q: 'Iole ti guarda: «E adesso cosa facciamo del campo?»',
              o: [
                {
                  t: '«Il campo resta in famiglia.»',
                  f: 'campagna3=figlio',
                  r: [[1, 'In famiglia. Che poi la famiglia è chi ci viene, no?']]
                },
                {
                  t: '«Il campo diventa dei ragazzi, un pezzo alla volta.»',
                  f: 'campagna3=ragazzi',
                  r: [[0, 'Un pezzo alla volta. Come si pianta.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il raccolto',
        r: 78,
        l: [
          [0, '*arriva con tre cassette invece di una*'],
          [
            1,
            'Il ragazzo... nostro figlio... ha preso le ferie per la raccolta. Ha rovinato due paia di scarpe buone. Ride come quando aveva dieci anni.',
            'campagna3=figlio'
          ],
          [
            1,
            'I ragazzi hanno fatto un’etichetta. «Cime della quercia». C’è disegnata lei, la quercia. E sotto, piccoli, noi due.',
            'campagna3=ragazzi'
          ],
          [0, 'Le prime sono per te. Il resto, se le vuoi, sono del tuo bancone. A prezzi seri.', 'campagna1=seri'],
          [0, 'Le prime sono per te. Ci hai chiesto della collina. Non ce lo chiedeva più nessuno.', 'campagna1=collina'],
          [1, 'Settant’anni e ho ancora le mani sporche di terra. Che fortuna.']
        ]
      }
    ],
    rt: [
      [
        [0, 'Bruno, hai chiuso il cancello delle galline?'],
        [1, 'Iole, siamo in città.'],
        [0, '...Allora le galline sono al sicuro.']
      ]
    ]
  },
  {
    id: 'turista',
    t: 'Joost si è perso',
    d: 'Un ragazzo altissimo con lo zaino e una mappa al contrario chiede se questo è «il coffeeshop famoso».',
    who: ['joost'],
    perk: 'turisti',
    pt: 'Joost manda i turisti olandesi: più turisti e mance più ricche',
    ch: [
      {
        t: 'La mappa al contrario',
        r: 18,
        l: [
          [0, '*entra abbassando la testa sotto lo stipite, due metri di ragazzo con uno zaino enorme*'],
          [0, 'Hallo! Scusa. Io cerco il museo. Poi ho visto la foglia sull’insegna. E ho pensato: questo è più importante del museo.'],
          [0, 'Mi chiamo Joost. Vengo da Amsterdam. Lì abbiamo i coffeeshop da cinquant’anni. Voglio vedere come lo fate voi italiani.'],
          {
            c: {
              q: 'Joost tiene la mappa della città al contrario, felice.',
              o: [
                {
                  t: '«Qui siamo più lenti. Più pioggia, più chiacchiere.»',
                  f: 'turista1=lenti',
                  r: [
                    [
                      0,
                      'Più chiacchiere! Ad Amsterdam la gente fuma e guarda il canale. Qui la gente fuma e... racconta la vita. Mi piace.'
                    ]
                  ]
                },
                {
                  t: '«Prima di tutto, la mappa va girata.»',
                  f: 'turista1=mappa',
                  r: [[0, '*la gira* Oh. Il museo è dall’altra parte della città. Fantastico, allora resto qui.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il confronto',
        r: 34,
        l: [
          [0, 'Ho fatto una lista. Amsterdam contro questo posto.'],
          [0, 'Amsterdam: biciclette, canali, tulipani. Qui: pioggia, Nico, il gatto spia.'],
          [0, 'Il punteggio è pari. Ma qui c’è il ramen di mezzanotte. Questo vince tutto.'],
          [0, 'E i vostri clienti mi offrono le canne e mi chiedono della mia mamma. Ad Amsterdam nessuno mi chiede della mia mamma.'],
          {
            c: {
              q: 'Joost conta i giorni di vacanza rimasti sulle dita: tre.',
              o: [
                {
                  t: '«Tre giorni bastano per diventare di casa.»',
                  f: 'turista2=casa',
                  r: [[0, 'Di casa! Allora domani porto le stroopwafel. Sono biscotti. Ci si mette sopra la tazza e si sciolgono.']]
                },
                {
                  t: '«Resta di più. La città ti aspetta.»',
                  f: 'turista2=resta',
                  r: [[0, 'Restare... Posso lavorare da remoto. Il mio capo è olandese, non si accorgerà di niente. Forse.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Tot ziens',
        r: 48,
        l: [
          [0, 'Ho portato le stroopwafel. Ottavio ne ha mangiate sei. Dice che si sposano bene con la tisana.', 'turista2=casa'],
          [
            0,
            'Ho trovato una stanza in affitto qui vicino. Un mese. Il mio capo si è accorto. Ha detto: «Porta le foto della pioggia».',
            'turista2=resta'
          ],
          [0, 'Quando torno ad Amsterdam dico a tutti: andate in quel weed shop sotto la pioggia. Chiedete del gatto.'],
          [0, 'Tot ziens, vuol dire arrivederci. Ma io dico: tot snel. A presto.'],
          [0, '*esce, abbassa la testa sotto lo stipite, sbaglia comunque e prende una testata. Ride.*']
        ]
      }
    ],
    rt: [[[0, 'Hallo! Sono tornato. Ho sbagliato strada apposta.']], [[0, '*gira la mappa al contrario, per tradizione*']]]
  },
  {
    id: 'divanetto',
    t: 'L’ultimo divanetto',
    d: 'Due sconosciuti si siedono nello stesso istante sull’ultimo divanetto libero. Nessuno dei due si alza.',
    who: ['carla', 'mirko'],
    perk: 'cuscini',
    pt: 'Il divanetto di Carla e Mirko, con i cuscini nuovi (+3 Atmosfera)',
    end: {
      'divanetto3=insieme': {
        n: 'Un divanetto per due',
        perk: 'cuscini',
        pt: 'Il divanetto di Carla e Mirko, con i cuscini nuovi (+3 Atmosfera)'
      },
      'divanetto3=turni': {
        n: 'A giorni alterni',
        perk: 'cuscini',
        pt: 'Il divanetto di Carla e Mirko, con i cuscini nuovi (+3 Atmosfera)'
      }
    },
    ch: [
      {
        t: 'Nello stesso istante',
        r: 22,
        l: [
          [0, '*si siede sul divanetto. Nello stesso momento, dall’altra parte, si siede lui*'],
          [1, 'Scusa, ero prima io.'],
          [0, 'Ero prima io di mezzo secondo. Ho visto il cuscino che si abbassava dalla mia parte.'],
          [1, 'Il cuscino si è abbassato dalla mia. Ho un testimone. Il gatto.'],
          [0, 'Il gatto non testimonia. È di parte. È sempre di parte.'],
          {
            c: {
              q: 'Carla e Mirko si girano verso di te: «Decidi tu. Di chi è il divanetto?»',
              o: [
                {
                  t: '«È abbastanza grande per due. Dividetelo.»',
                  f: 'divanetto1=dividi',
                  r: [
                    [1, '...Va bene. Ma il bracciolo è mio.'],
                    [0, 'Il bracciolo è mio. Io ho le braccia più stanche.']
                  ]
                },
                {
                  t: '«Testa o croce.»',
                  f: 'divanetto1=moneta',
                  r: [
                    [0, 'Testa!'],
                    [1, '*lancia la moneta, che rotola sotto il divanetto. Si abbassano tutti e due a cercarla e si danno una testata.*']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il secondo round',
        r: 38,
        l: [
          [1, 'Sei di nuovo qui.'],
          [0, 'Sono venuta mezz’ora prima per prendere il divanetto. E tu?'],
          [1, 'Quaranta minuti prima. Ti ho vista arrivare dal vetro e ho fatto finta di leggere.'],
          [0, 'Stai leggendo un menù al contrario.'],
          [1, '*lo gira, rosso*'],
          [0, 'Comunque mi chiamo Carla. Faccio la fisioterapista. Il tuo modo di stare seduto è un disastro.'],
          [1, 'Mirko. Faccio il fornaio. Il tuo modo di giudicare la gente è un disastro.'],
          {
            c: {
              q: 'Carla e Mirko ridono nello stesso momento, poi smettono, imbarazzati.',
              o: [
                {
                  t: '«Siete due testoni. Siete perfetti.»',
                  f: 'divanetto2=testoni',
                  r: [[0, 'Perfetti? Io e questo? *ride* ...Ripetilo, che non ho capito.']]
                },
                {
                  t: '«Domani vi tengo il divanetto prenotato. A nome di tutti e due.»',
                  f: 'divanetto2=prenota',
                  r: [
                    [1, 'A nome di tutti e due... Suona come un appuntamento.'],
                    [0, 'Non è un appuntamento. ...Alle nove?']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'I cuscini',
        r: 54,
        l: [
          [0, 'Mirko mi ha portato il pane. Alle sei di mattina, a casa. Ancora caldo.'],
          [1, 'Carla mi ha sistemato la schiena. Dice che dormivo storto da dieci anni.'],
          [0, 'E adesso abbiamo un problema. Ci siamo innamorati. Sul divanetto conteso.'],
          [1, 'E il divanetto di chi è? Questo non l’abbiamo ancora risolto.'],
          {
            c: {
              q: 'Due teste dure, un divanetto solo.',
              o: [
                {
                  t: '«Il divanetto è vostro. Di tutti e due. Fine della causa.»',
                  f: 'divanetto3=insieme',
                  r: [
                    [0, 'Di tutti e due.'],
                    [1, 'Ma il bracciolo resta mio.']
                  ]
                },
                {
                  t: '«A giorni alterni. E la domenica si litiga.»',
                  f: 'divanetto3=turni',
                  r: [[1, 'La domenica si litiga! Il giorno più bello della settimana.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Un anno dopo, più o meno',
        r: 70,
        l: [
          [0, '*appoggia due cuscini nuovi sul divanetto: su uno c’è ricamato «C», sull’altro «M»*'],
          [1, 'Li ha ricamati sua nonna. Ci ha messo due mesi. Ha detto: «Così non litigate».'],
          [0, 'Litighiamo lo stesso. Ma sullo stesso divanetto.', 'divanetto3=insieme'],
          [1, 'Lunedì mio, martedì suo, mercoledì mio... e la domenica ci sediamo insieme a litigare. Bellissimo.', 'divanetto3=turni'],
          [0, 'Grazie per averci fatti sedere. Senza di te, uno dei due se ne sarebbe andato offeso.']
        ]
      }
    ],
    rt: [
      [
        [0, 'Il bracciolo è mio.'],
        [1, 'Il bracciolo è nostro.'],
        [0, '...Il bracciolo è nostro.']
      ]
    ]
  },
  {
    id: 'maestra',
    t: 'L’ultima campanella',
    d: 'Una signora con la borsa piena di quaderni da correggere fissa il calendario sul telefono. Mancano venti giorni.',
    who: ['teresa'],
    rand: { from: 7, p: 0.4 },
    gap: 1,
    perk: 'lavagna',
    pt: 'La lavagna di Teresa: la varietà del giorno scritta in bella calligrafia (+3 Atmosfera)',
    ch: [
      {
        t: 'Venti giorni',
        r: 28,
        l: [
          [0, '*appoggia sul tavolo una borsa piena di quaderni e una tisana fumante*'],
          [0, 'Quarant’anni di scuola elementare. Tra venti giorni suona l’ultima campanella. Per me.'],
          [0, 'Tutti mi dicono: «Che bello, finalmente la pensione!». Io stanotte non ho dormito.'],
          [0, 'Chi sono, io, senza i bambini che mi chiamano «maestra» quaranta volte al giorno?'],
          {
            c: {
              q: 'Teresa corregge un quaderno per abitudine, anche adesso.',
              o: [
                {
                  t: '«Sei Teresa. E Teresa ha ancora tante cose da imparare.»',
                  f: 'maestra1=imparare',
                  r: [[0, 'Imparare io? Dopo quarant’anni a insegnare... *sorride* Sarebbe una bella rivincita.']]
                },
                {
                  t: '«Raccontami di un bambino che non hai mai dimenticato.»',
                  f: 'maestra1=bambino',
                  r: [
                    [0, 'Federico. 1991. Non parlava mai. A fine anno mi ha regalato un disegno: io, gigante, con le ali.'],
                    [0, 'Ce l’ho ancora. Nel portafoglio.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'L’ultima campanella',
        r: 44,
        l: [
          [0, 'È suonata. L’ultima. I bambini mi hanno fatto un cartellone. «Ciao maestra Teresa, sei la più brava dell’universo».'],
          [0, 'Hanno scritto universo con la v doppia. Non l’ho corretto. È la prima volta in quarant’anni.'],
          [0, 'Poi sono tornata a casa. E la casa era silenziosa come un’aula ad agosto.'],
          {
            c: {
              q: 'Teresa guarda il vuoto, con il cartellone arrotolato sotto il braccio.',
              o: [
                {
                  t: '«Il silenzio si riempie. Cosa avevi rimandato per quarant’anni?»',
                  f: 'maestra2=rimandato',
                  r: [[0, 'Il pianoforte. Volevo impararlo da quando avevo otto anni. Ma c’erano sempre i compiti da correggere.']]
                },
                {
                  t: '«Qui c’è gente che avrebbe bisogno di una maestra. Grande, però.»',
                  f: 'maestra2=adulti',
                  r: [[0, 'Grandi... Kofi mi ha chiesto di aiutarlo con l’italiano scritto. E Gianni non sa usare una virgola. Mai.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La nuova classe',
        r: 60,
        l: [
          [
            0,
            'Prima lezione di pianoforte. Il maestro ha vent’anni e mi dà del lei. Ho sbagliato tutto. Ero felicissima.',
            'maestra2=rimandato'
          ],
          [
            0,
            'Ho una classe nuova: il martedì, qui, tavolo in fondo. Kofi, un pensionato del circolo, un ragazzo che vuole fare il concorso. Studenti adulti, mai visti così attenti.',
            'maestra2=adulti'
          ],
          [0, 'Ho scoperto una cosa: non smetti di essere maestra. Smetti solo di avere la campanella.'],
          [0, 'Il primo giorno mi hai chiesto chi ero. Adesso lo so: una che impara.', 'maestra1=imparare'],
          [
            0,
            'Ho scritto a Federico. Quello del disegno con le ali. Fa l’ingegnere. Mi ha risposto in un’ora: «Maestra! Ce l’ho anch’io, il disegno. La fotocopia».',
            'maestra1=bambino'
          ]
        ]
      }
    ],
    rt: [
      [[0, '*corregge il menù del locale con la penna rossa, con affetto*']],
      [[0, 'Oggi ho imparato una cosa nuova. Si chiama «fattanza». L’ho messa nel quaderno.']]
    ]
  },
  {
    id: 'chef',
    t: 'Lo chef e la fame chimica',
    d: 'Un uomo in giacca da cuoco annusa il toast del tavolo accanto come se fosse una prova d’esame.',
    who: ['salvo'],
    perk: 'furgone',
    pt: 'Il furgoncino della fame chimica di Salvo, fuori dalla porta (i dolci della vetrina costano di più)',
    end: {
      'chef3=furgone': {
        n: 'Il furgoncino',
        perk: 'furgone',
        pt: 'Il furgoncino della fame chimica di Salvo, fuori dalla porta (i dolci della vetrina costano di più)'
      },
      'chef3=stella': {
        n: 'La stella, a modo suo',
        perk: 'furgone',
        pt: 'Il furgoncino della fame chimica di Salvo, fuori dalla porta (i dolci della vetrina costano di più)'
      }
    },
    ch: [
      {
        t: 'La stella',
        r: 40,
        l: [
          [0, '*entra con la giacca da cuoco ancora addosso, sudato, e si lascia cadere sul divanetto*'],
          [0, 'Una stella Michelin. Ce l’ho da sette anni. Sette anni senza un sabato libero, senza una cena con mia sorella.'],
          [
            0,
            'Stasera un critico ha mandato indietro il piatto. «Manca di anima», ha scritto. Anima! Ci ho messo quattordici ore, in quel piatto.'
          ],
          [0, '*guarda il cliente accanto che addenta un brownie con gli occhi chiusi*'],
          [0, 'Lui sì, che ha l’anima. Guarda come mangia.'],
          {
            c: {
              q: 'Salvo fissa il brownie del vicino con invidia professionale.',
              o: [
                {
                  t: '«Assaggia. Senza giudicare. Solo mangiare.»',
                  f: 'chef1=assaggia',
                  r: [[0, '*morde, chiude gli occhi* ...Dio. Burro, cioccolato, un pizzico di sale. Nessuna sferificazione. È perfetto.']]
                },
                {
                  t: '«Quand’è l’ultima volta che hai cucinato per divertirti?»',
                  f: 'chef1=divertirti',
                  r: [[0, 'Per divertirmi? ...Avevo dodici anni. Le frittelle di mia nonna. Ne ho bruciate venti.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il toast perfetto',
        r: 56,
        l: [
          [0, 'Ho passato la notte a studiare la fame chimica. È la critica più onesta del mondo.'],
          [0, 'Chi ha fame chimica non vuole la sferificazione. Vuole il formaggio che cola. Vuole il croccante. Vuole il conforto.'],
          [0, 'Ho fatto un toast. Il toast più serio della mia vita. Quindici minuti, tre formaggi, il pane di Mirko.'],
          {
            c: {
              q: 'Salvo ti porge il toast su un piatto di carta, nervoso come a un esame.',
              o: [
                {
                  t: '«È il toast più buono che abbia mai mangiato.»',
                  f: 'chef2=buono',
                  r: [[0, '*si gira e si soffia il naso* È l’allergia. Il polline. A novembre.']]
                },
                {
                  t: '«Buono. Ma fallo per la gente del locale, non per me.»',
                  f: 'chef2=gente',
                  r: [[0, 'Per la gente... Il toast per i fattoni delle due di notte. Sarebbe il ristorante più onesto della città.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La scelta',
        r: 70,
        l: [
          [0, 'Ho deciso. O meglio: devo decidere. E ho bisogno di qualcuno che mi dica una cosa sola.'],
          [0, 'Il ristorante con la stella. O un furgoncino, qui fuori, che fa toast, ramen e dolci alle due di notte.'],
          {
            c: {
              q: 'Salvo si toglie la giacca da cuoco e la piega sul tavolo.',
              o: [
                {
                  t: '«Il furgoncino. Cucina per chi ha fame davvero.»',
                  f: 'chef3=furgone',
                  r: [[0, '*ride, finalmente* Mia madre sverrà. Mia nonna, da lassù, applaude.']]
                },
                {
                  t: '«Tieni la stella. Ma il lunedì, chiuso, vieni a cucinare qui.»',
                  f: 'chef3=stella',
                  r: [[0, 'Il lunedì... Il giorno della fame chimica. Ci sto.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Fuori dalla porta',
        r: 82,
        l: [
          [0, '*dalla vetrina si vede un furgoncino giallo con scritto «FAME CHIMICA — dalle 22 alle 4»*', 'chef3=furgone'],
          [
            0,
            'Ieri sera trecento toast. Un ragazzo mi ha abbracciato. Ha detto: «Mi hai salvato la vita». Era fatto, ma vale lo stesso.',
            'chef3=furgone'
          ],
          [
            0,
            'Lunedì sera, qui. Toast, ramen, brownie. La gente fa la fila sotto la pioggia per il piatto di uno stellato. In un piatto di carta.',
            'chef3=stella'
          ],
          [
            0,
            'Il critico è tornato. Ha mangiato il toast in piedi. Ha scritto: «Ritrovata l’anima». Gli ho detto che era nel formaggio.',
            'chef3=stella'
          ],
          [0, 'Il primo giorno mi hai fatto mangiare senza giudicare. Non lo facevo da sette anni.', 'chef1=assaggia'],
          [0, 'Il primo giorno mi hai chiesto quando mi divertivo. Adesso mi diverto ogni sera.', 'chef1=divertirti']
        ]
      }
    ],
    rt: [
      [[0, 'Il segreto del toast? Il formaggio che cola. Il resto è fuffa.']],
      [[0, '*assaggia un biscotto del locale con aria professionale, poi ne prende un altro*']]
    ]
  },
  {
    id: 'tatuaggi',
    t: 'Inchiostro verde',
    d: 'Una ragazza con le braccia piene di tatuaggi di foglie piange piano sopra un foglio dell’affitto.',
    who: ['lia'],
    perk: 'tatuaggi',
    pt: 'Lo studio di Lia è salvo: i clienti tornano più spesso (+3 Atmosfera)',
    end: {
      'tatuaggi3=festa': {
        n: 'La festa dei tatuaggi',
        perk: 'tatuaggi',
        pt: 'Lo studio di Lia è salvo: i clienti tornano più spesso (+3 Atmosfera)'
      },
      'tatuaggi3=murale': { n: 'Il murale', perk: 'tatuaggi', pt: 'Lo studio di Lia è salvo: i clienti tornano più spesso (+3 Atmosfera)' }
    },
    ch: [
      {
        t: 'L’affitto',
        r: 32,
        l: [
          [0, '*stringe un foglio stropicciato, sulle braccia ha foglie di canapa tatuate fino alle spalle*'],
          [0, 'Sono Lia. Ho uno studio di tatuaggi qui all’angolo. Da dieci anni. Il nuovo proprietario mi raddoppia l’affitto.'],
          [0, 'Ho tatuato mezzo quartiere. Le foglie, le date dei figli, i nomi dei cani morti. Le storie della gente, sulla pelle.'],
          [0, 'Tra un mese chiudo. E non so dove andranno tutte quelle storie.'],
          {
            c: {
              q: 'Lia si accarezza un tatuaggio sul polso: una piccola foglia con una data.',
              o: [
                {
                  t: '«Quella foglia sul polso. Di chi è la data?»',
                  f: 'tatuaggi1=data',
                  r: [[0, 'Di mia madre. Il giorno che è uscita dall’ospedale. Me la sono fatta da sola, storta. È il mio preferito.']]
                },
                {
                  t: '«Mezzo quartiere ti porta addosso. Chiedi aiuto al quartiere.»',
                  f: 'tatuaggi1=quartiere',
                  r: [[0, 'Chiedere aiuto... Io sono quella che aiuta gli altri a ricordare. Non so chiedere.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Le storie sulla pelle',
        r: 48,
        l: [
          [0, 'Ho fatto una cosa. Ho messo un cartello in vetrina: «Raccontami il tuo tatuaggio».'],
          [0, 'Sono venuti in venti. Ottavio voleva sapere se a settantadue anni si può fare una foglia piccola. Si può.'],
          [
            0,
            'Una signora ha pianto raccontando il nome del marito sul braccio. Tonio mi ha fatto vedere una rima tatuata sulla caviglia.'
          ],
          {
            c: {
              q: 'Lia ha un quaderno pieno di storie raccontate dai clienti.',
              o: [
                {
                  t: '«Facciamo una festa. Qui. Tutti con i loro tatuaggi, per salvare lo studio.»',
                  f: 'tatuaggi2=festa',
                  r: [[0, 'Una festa dei tatuaggi... con la musica di Marta, e le storie lette ad alta voce. Oddio. Sì.']]
                },
                {
                  t: '«Dipingi le loro storie su un muro. Così nessuno le perde.»',
                  f: 'tatuaggi2=murale',
                  r: [[0, 'Un muro... Il muro del vicolo dietro lo studio. È grigio da trent’anni.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il quartiere sulla pelle',
        r: 62,
        l: [
          [0, 'La festa è stata una follia. Trecento persone. Ognuno ha messo qualcosa nel barattolo.', 'tatuaggi2=festa'],
          [
            0,
            'Abbiamo dipinto il muro in quaranta. C’è una foglia per ogni storia. Il giornale di Pippo ci ha fatto la prima pagina.',
            'tatuaggi2=murale'
          ],
          [0, 'E il proprietario? È passato. Ha visto. È entrato nello studio e mi ha chiesto una cosa.'],
          {
            c: {
              q: 'Lia ride: «Indovina cosa mi ha chiesto il proprietario».',
              o: [
                {
                  t: '«Un tatuaggio?»',
                  f: 'tatuaggi3=festa',
                  r: [[0, 'Un tatuaggio! Il nome di sua figlia. E l’affitto è tornato come prima. Il quartiere vince.']]
                },
                {
                  t: '«Di dipingere anche il suo muro?»',
                  f: 'tatuaggi3=murale',
                  r: [[0, 'Il muro del suo palazzo! E l’affitto è tornato come prima. Adesso il quartiere è tutto colorato.']]
                }
              ]
            }
          }
        ]
      }
    ],
    rt: [
      [[0, '*disegna una foglia sul tovagliolo e la regala al cliente accanto*']],
      [[0, 'Ottavio è venuto per la seconda foglia. Dice che la prima era sola.']]
    ]
  },
  {
    id: 'taxi',
    t: 'L’ultimo giro di Bastiano',
    d: 'Un tassista col berretto aspetta fuori sotto la pioggia, a motore spento. Chi esce un po’ fatto, lo riporta a casa.',
    nota: 'Questa storia parla di un uomo che perde la vista e di quanto sia difficile lasciare una cosa che si ama. E ricorda una regola semplice: dopo aver fumato non si guida mai, né auto né moto. Si chiama un taxi, ci si fa accompagnare, si va a piedi. Se tu o una persona vicina affrontate una malattia della vista, l’Unione Italiana Ciechi e Ipovedenti (UICI) offre informazioni e sostegno: il numero è 06 699881.',
    who: ['bastiano'],
    rand: { from: 9, p: 0.35 },
    gap: 1,
    perk: 'taxi',
    pt: 'Il taxi della notte: chi ha fumato torna a casa sicuro (+4 Atmosfera)',
    ch: [
      {
        t: 'A motore spento',
        r: 42,
        l: [
          [0, '*entra scrollandosi la pioggia dal berretto da tassista*'],
          [0, 'Sono Bastiano. Quello del taxi qui fuori. Faccio le notti da trent’anni.'],
          [0, 'Ho una regola: chi esce da qui un po’ fatto, in macchina non ci sale da solo. Lo porto io. A prezzo di favore.'],
          [0, 'Ho riportato a casa mezza città. Gente che rideva, gente che piangeva, gente che voleva sposarsi col gatto.'],
          {
            c: {
              q: 'Bastiano strizza gli occhi per leggere il menù sul bancone.',
              o: [
                {
                  t: '«Grazie. Quella regola salva gente, sai?»',
                  f: 'taxi1=grazie',
                  r: [[0, 'Lo so. Per questo la faccio. Il mio amico Pino, nel ’95... no, lasciamo stare. Per questo.']]
                },
                {
                  t: '«Stai strizzando gli occhi. Leggi bene il menù?»',
                  f: 'taxi1=occhi',
                  r: [[0, '*smette di colpo di strizzarli* ...Benissimo. Leggo benissimo. È la luce. Le vostre luci viola.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La visita',
        r: 58,
        l: [
          [0, 'Sono stato dall’oculista. Si chiama maculopatia. Peggiora piano. Fra un anno, forse meno, niente più patente.'],
          [0, 'Trent’anni di notti. La macchina è la mia casa. I clienti sono la mia famiglia.'],
          [0, 'E adesso? Un tassista che non vede. Cosa sono, un taxi senza ruote?'],
          {
            c: {
              q: 'Bastiano gira le chiavi della macchina tra le dita.',
              o: [
                {
                  t: '«Smetti prima che sia pericoloso. Per te e per chi porti.»',
                  f: 'taxi2=smetti',
                  r: [[0, 'Lo so. Lo so che è giusto. Per questo fa così male.']]
                },
                {
                  t: '«Le notti le conosci tu. Insegnale a qualcuno.»',
                  f: 'taxi2=insegna',
                  r: [[0, 'Insegnare... C’è un ragazzo, Kofi, che fa le consegne. Conosce le strade, ma non le persone della notte.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'L’ultimo giro',
        r: 72,
        l: [
          [0, 'Stanotte ho fatto l’ultimo giro. Ho portato a casa una ragazza che piangeva per amore e un signore che cantava l’opera.'],
          [0, 'Poi ho parcheggiato qui davanti, ho spento il motore, e sono rimasto seduto mezz’ora.'],
          [0, 'Ho venduto la licenza a un giovane serio. Gli ho dato una regola sola: chi esce da qui fatto, lo porti tu.', 'taxi2=smetti'],
          [
            0,
            'Kofi ha preso la licenza. Gli ho insegnato le notti: chi ha bisogno di parlare, chi di stare zitto. E la regola, la prima.',
            'taxi2=insegna'
          ],
          [0, 'Il primo giorno mi hai detto grazie. In trent’anni me l’hanno detto in tanti. Ma non così.', 'taxi1=grazie'],
          [0, 'Il primo giorno ti sei accorta degli occhi. Sei stata la prima. Anche prima di me.', 'taxi1=occhi'],
          [0, 'Adesso vengo qui a piedi. Lento. E la notte la guardo dal vetro, con voi.']
        ]
      }
    ],
    rt: [[[0, 'Ricordatevi: dopo, non si guida. Chiamate il taxi. Ve lo dice uno che ne sa.']]]
  },
  {
    id: 'skater',
    t: 'Nina e la tavola',
    d: 'Una ragazza col tutore alla gamba appoggia uno skateboard al tavolo come si appoggia un amico.',
    nota: 'Questa storia parla di dolore cronico dopo un incidente. Il dolore che dura nel tempo va seguito da un medico: in Italia esistono i centri di terapia del dolore negli ospedali, dove si può chiedere aiuto anche per la cannabis terapeutica, che si usa solo con prescrizione e con un medico che segue la cura. Se ti senti solo con il dolore, parlane con il tuo medico di base.',
    who: ['nina'],
    rand: { from: 10, p: 0.35 },
    gap: 1,
    perk: 'rampa',
    pt: 'La rampa di Nina nel parcheggio: i ragazzi del quartiere vengono a vedere (+3 Atmosfera)',
    ch: [
      {
        t: 'Il tutore',
        r: 46,
        l: [
          [0, '*appoggia lo skateboard al tavolo con cura, e si siede piano, attenta alla gamba col tutore*'],
          [0, 'Nina. Ventidue anni. Skater. Ex skater. Ancora non so come dirlo.'],
          [0, 'Sei mesi fa sono caduta da una rampa. Ginocchio rotto in tre punti. Due operazioni.'],
          [
            0,
            'Il dolore non passa. Il medico del centro del dolore mi ha prescritto la cannabis, quella vera, in farmacia. Mi aiuta a dormire. Ma la tavola mi manca più della gamba.'
          ],
          {
            c: {
              q: 'Nina accarezza lo skateboard, pieno di adesivi.',
              o: [
                {
                  t: '«La tavola aspetta. Il tuo ginocchio decide i tempi, non tu.»',
                  f: 'nina1=tempi',
                  r: [[0, 'I tempi del ginocchio... Lo dice anche il fisioterapista. Odio quando hanno ragione tutti.']]
                },
                {
                  t: '«Raccontami del trick più bello che hai fatto.»',
                  f: 'nina1=trick',
                  r: [
                    [
                      0,
                      '*le si illuminano gli occhi* Un kickflip sopra un tavolino da picnic. Al primo tentativo. C’era il tramonto. Ho urlato.'
                    ]
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La fisioterapia',
        r: 60,
        who: ['nina', 'carla'],
        l: [
          [1, 'Tu sei la ragazza della rampa? Io sono la tua nuova fisioterapista. Ti ho vista entrare: sbagli tutto quando ti siedi.'],
          [0, 'Tutti mi dicono che sbaglio tutto. Ultimamente è vero.'],
          [1, 'Non tutto. Solo come ti siedi. Il resto lo sistemiamo in tre mesi. Se non salti le sedute.'],
          [0, 'Tre mesi. E poi?'],
          {
            c: {
              q: 'Nina guarda Carla, poi la tavola.',
              o: [
                {
                  t: '«Poi un passo alla volta. Prima sulla tavola ferma.»',
                  f: 'nina2=passo',
                  r: [[1, 'Sulla tavola ferma, sul tappeto della palestra. Ti piacerà. Lo odierai. Poi ti piacerà.']]
                },
                {
                  t: '«Intanto puoi insegnare. I ragazzi del quartiere ti guardano come una leggenda.»',
                  f: 'nina2=insegna',
                  r: [[0, 'Insegnare... dalla panchina. Con la voce. Non ci avevo mai pensato.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Di nuovo sulla tavola',
        r: 76,
        l: [
          [0, 'Oggi sono salita sulla tavola. Ferma, sul tappeto. Ho tremato come una foglia. Carla ha pianto. Più di me.', 'nina2=passo'],
          [
            0,
            'Ho una squadra. Otto ragazze del quartiere, tra i diciotto e i quaranta. Il sabato nel parcheggio, io dalla panchina con la voce.',
            'nina2=insegna'
          ],
          [0, 'Il dolore c’è ancora, certi giorni. Il medico mi segue, la cura la prendo come dice lui. Ma adesso c’è anche altro.'],
          [0, 'Il primo giorno mi hai detto che i tempi li decide il ginocchio. Ha deciso: piano, ma avanti.', 'nina1=tempi'],
          [
            0,
            'Il primo giorno mi hai fatto raccontare il kickflip del tramonto. Lo rifarò. Forse a trent’anni. Va bene lo stesso.',
            'nina1=trick'
          ]
        ]
      }
    ],
    rt: [[[0, '*fa girare piano la ruota dello skateboard, ascoltandola*']]]
  },
  {
    id: 'piante',
    t: 'Le piante parlano',
    d: 'Un uomo con un registratore attaccato a una piantina giura che le piante ci ascoltano. E forse ci giudicano.',
    who: ['gianni'],
    perk: 'podcast',
    pt: 'Il podcast di Gianni registrato al locale: arrivano curiosi da tutta la città',
    ch: [
      {
        t: 'Il registratore',
        r: 26,
        l: [
          [0, '*attacca un microfono a molla alla piantina di canapa del locale, serissimo*'],
          [0, 'Shhh. Sta parlando.'],
          [0, 'Le piante comunicano. Con le radici, con l’aria. Gli scienziati lo dicono, ma piano. Io lo dico forte.'],
          [0, 'Questa qui, la vostra, ha un accento. Leggermente veneto.'],
          {
            c: {
              q: 'Gianni ti passa le cuffie, emozionatissimo: si sente solo la pioggia.',
              o: [
                {
                  t: '«...Ha detto «ciao»?»',
                  f: 'piante1=ciao',
                  r: [[0, 'HA DETTO CIAO. Lo sapevo. Sei la prima persona che la sente. Sei speciale. O sei fatto. Comunque vale.']]
                },
                {
                  t: '«Sento la pioggia. Ma è una bella pioggia.»',
                  f: 'piante1=pioggia',
                  r: [[0, 'La pioggia! Ma certo. Lei parla attraverso la pioggia. Sei un genio. Prendo appunti.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il podcast',
        r: 42,
        l: [
          [0, 'Ho aperto un podcast. «Le piante parlano». Primo episodio: intervista alla piantina del locale.'],
          [
            0,
            'Quarantasei ascolti. Quarantacinque sono di mia madre. Uno è di un professore di botanica che mi ha scritto «la prego, smetta».'
          ],
          [
            0,
            'Però ho registrato anche le chiacchiere del locale, di sottofondo. E la gente mi scrive: «Che posto è quello? Voglio andarci».'
          ],
          {
            c: {
              q: 'Gianni ti mostra i messaggi degli ascoltatori sul telefono.',
              o: [
                {
                  t: '«Il podcast va bene. Ma le persone sono la parte bella.»',
                  f: 'piante2=persone',
                  r: [[0, 'Le persone... Allora intervisto anche loro? Ottavio, Pippo, la signora del divanetto...']]
                },
                {
                  t: '«Chiama quel professore. Fatti spiegare davvero le piante.»',
                  f: 'piante2=professore',
                  r: [[0, 'Il professore che mi odia? ...Ok. Se lui mi spiega e io gli faccio sentire la piantina, siamo pari.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'In diretta dalla pioggia',
        r: 58,
        l: [
          [
            0,
            'Il podcast adesso si chiama «Voci dal weed shop». Intervisto i clienti. Ottavio ha fatto il record: due ore sul pouf.',
            'piante2=persone'
          ],
          [
            0,
            'Il professore è venuto qui. Abbiamo registrato insieme. Lui spiega le radici, io faccio le domande stupide. Diecimila ascolti.',
            'piante2=professore'
          ],
          [0, 'La piantina ha la sua sigla. L’ha fatta Sami, con il suono delle foglie.'],
          [0, 'E comunque la piantina dice ancora ciao. Io la sento. Il professore no. Ma lui non ascolta abbastanza.', 'piante1=ciao'],
          [
            0,
            'E ogni episodio comincia con la pioggia. L’idea è tua. Te la sei mai presa la paternità? Te la do io: grazie.',
            'piante1=pioggia'
          ]
        ]
      }
    ],
    rt: [
      [[0, '*appoggia l’orecchio a una piantina e annuisce come a una confidenza*']],
      [[0, 'Oggi la piantina è di cattivo umore. Ha visto il gatto.']]
    ]
  },
  {
    id: 'attrice',
    t: 'Viola dietro il sipario',
    d: 'Un’attrice ripete sottovoce un monologo, con le mani che tremano. Il debutto è tra una settimana.',
    nota: 'Questa storia parla di attacchi di panico e di ansia da palcoscenico. Il panico fa molta paura ma si può curare: ne puoi parlare con il tuo medico di base o con uno psicologo. La cannabis non è una cura per l’ansia, e a volte può peggiorarla. Se hai bisogno di parlare con qualcuno subito, Telefono Amico Italia risponde allo 02 2327 2327, anche su WhatsApp.',
    who: ['viola'],
    rand: { from: 11, p: 0.35 },
    gap: 1,
    perk: 'palco',
    pt: 'La serata di teatro di Viola al locale (+4 Atmosfera)',
    ch: [
      {
        t: 'Il monologo',
        r: 50,
        l: [
          [0, '*sussurra un monologo a occhi chiusi, poi si ferma di colpo e si stringe il petto*'],
          [0, 'Scusa. Una tisana. Calda. Non fumo, mi agita.'],
          [0, 'Sono Viola. Faccio teatro. Tra sette giorni debutto: il ruolo più importante della mia vita.'],
          [
            0,
            'L’altra sera, alle prove, il cuore ha cominciato a correre. Non respiravo. Pensavo di morire. Sono scappata dietro le quinte.'
          ],
          {
            c: {
              q: 'Viola respira veloce, guardando la porta.',
              o: [
                {
                  t: '«Respira con me. Dentro in quattro, fuori in sei.»',
                  f: 'viola1=respira',
                  r: [[0, '...dentro... fuori... Va meglio. Un po’. Nessuno mi aveva detto che si può fare così.']]
                },
                {
                  t: '«Quello che descrivi si chiama attacco di panico. Si cura. Ne hai parlato con un medico?»',
                  f: 'viola1=medico',
                  r: [[0, 'Un attacco di panico... Pensavo fosse una cosa mia, che fossi rotta. Domani chiamo il mio medico. Promesso.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La prova generale',
        r: 64,
        l: [
          [0, 'Sono andata dal medico. Mi ha mandata da una psicologa. Si chiama Anna, ha una pianta enorme nello studio. Mi piace.'],
          [0, 'Mi ha detto che il panico è come un’onda: sale, arriva in cima, poi scende. Sempre. Non bisogna scappare dall’onda.'],
          [0, 'Stasera c’è la prova generale. Ho paura dell’onda.'],
          {
            c: {
              q: 'Viola ti guarda: «Ti va di venire a vedermi? In ultima fila. Se ti vedo, forse resto».',
              o: [
                {
                  t: '«Ci sarò. Ultima fila, a sinistra.»',
                  f: 'viola2=fila',
                  r: [[0, 'Ultima fila, a sinistra. Se l’onda arriva, guardo lì.']]
                },
                {
                  t: '«Provalo qui, prima. Davanti a noi, sul divanetto.»',
                  f: 'viola2=qui',
                  r: [[0, 'Qui? Davanti al gatto e a Pippo? ...È il pubblico più difficile del mondo. Ok.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il debutto',
        r: 78,
        l: [
          [0, 'L’onda è arrivata. A metà del primo atto. Il cuore a mille, le mani gelate.'],
          [0, 'Ho guardato in ultima fila a sinistra. Eri lì. Ho respirato. L’onda è scesa.', 'viola2=fila'],
          [
            0,
            'Ho pensato al divanetto, a Pippo che faceva il pubblico e al gatto che se ne andava a metà. Ho riso. L’onda è scesa.',
            'viola2=qui'
          ],
          [0, 'Sono andata avanti. Fino alla fine. Undici minuti di applausi. Li ho contati.'],
          [0, 'La psicologa dice che l’onda tornerà, a volte. Ma adesso so che scende. Sempre.'],
          [0, 'Il primo giorno mi hai insegnato a respirare. Lo faccio ogni sera, prima di entrare.', 'viola1=respira'],
          [0, 'Il primo giorno mi hai detto il nome di quello che avevo. È stato come accendere la luce.', 'viola1=medico']
        ]
      }
    ],
    rt: [[[0, '*ripete un monologo sottovoce, e alla fine fa un piccolo inchino al gatto*']]]
  },
  {
    id: 'hippie',
    t: 'I Vecchi Fumi',
    d: 'Due signori con i capelli bianchi lunghissimi e una chitarra con gli adesivi del 1975 cercano un posto per suonare.',
    who: ['franco', 'rita'],
    req: ['dj'],
    perk: 'band',
    pt: 'I Vecchi Fumi suonano al locale: serate di musica più spesso (+5 Atmosfera)',
    ch: [
      {
        t: 'Il 1975',
        r: 52,
        l: [
          [0, '*appoggia una chitarra tutta adesivi: «Pace», «Amore», «Vecchi Fumi tour 1975»*'],
          [1, 'Eravamo una band. «I Vecchi Fumi». Quando eravamo giovani, il nome faceva ridere. Adesso è vero.'],
          [0, 'Io Franco, chitarra e voce. Lei Rita, basso e cori. E c’era il Biondo, alla batteria. Il Biondo non c’è più.'],
          [1, 'Sono cinquant’anni che non suoniamo insieme. Abbiamo litigato nel 1979 per una canzone. Non ricordiamo nemmeno quale.'],
          {
            c: {
              q: 'Franco e Rita si guardano, imbarazzati, dopo mezzo secolo.',
              o: [
                {
                  t: '«Suonatela qui. Quella canzone. Qualunque fosse.»',
                  f: 'hippie1=suonate',
                  r: [
                    [0, '*accorda la chitarra con le dita che tremano*'],
                    [1, '...Era «Fumo sulla collina». Me lo ricordo adesso. Avevi sbagliato il ritornello.'],
                    [0, 'Non l’avevo sbagliato. L’avevo migliorato.']
                  ]
                },
                {
                  t: '«Raccontatemi del Biondo.»',
                  f: 'hippie1=biondo',
                  r: [
                    [1, 'Il Biondo suonava con le bacchette di legno di ulivo. Diceva che portavano pace.'],
                    [0, 'Rompeva una pelle a concerto. Rideva come un bambino.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Le prove',
        r: 66,
        who: ['franco', 'rita'],
        l: [
          [0, 'Proviamo qui, il martedì, se ci lasci. Le dita sono lente. Il cuore no.'],
          [1, 'Ci manca la batteria. Il Biondo era insostituibile.'],
          [0, 'Abbiamo chiesto a Sami, quello dei suoni. Ha registrato la pioggia sulla vetrina. Batte a tempo, dice.'],
          {
            c: {
              q: 'Rita ti guarda: «Facciamo un concerto vero? A settant’anni?»',
              o: [
                {
                  t: '«Un concerto vero. Qui, sabato.»',
                  f: 'hippie2=concerto',
                  r: [
                    [1, 'Sabato! Franco, ci serve il gilet di frange. Quello del 1975. Ce l’hai ancora?'],
                    [0, 'Me lo metto da cinquant’anni la domenica.']
                  ]
                },
                {
                  t: '«Registrate un disco. Per i nipoti del Biondo.»',
                  f: 'hippie2=disco',
                  r: [[0, 'Un disco per i nipoti del Biondo... Che conoscano il nonno dalle canzoni.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Fumo sulla collina',
        r: 80,
        l: [
          [0, '*col gilet di frange, sale sulla cassa di legno nell’angolo*'],
          [
            1,
            'Il locale era pieno. C’erano ragazzi di vent’anni che cantavano «Fumo sulla collina». Una canzone del 1974!',
            'hippie2=concerto'
          ],
          [
            0,
            'Il disco è finito. Dieci canzoni. I nipoti del Biondo l’hanno ascoltato in macchina, piangendo. Poi hanno chiamato: «Lo fate anche dal vivo?»',
            'hippie2=disco'
          ],
          [
            0,
            'Abbiamo finito con la canzone del litigio. Senza litigare. Il ritornello l’abbiamo cantato in tutti e due i modi.',
            'hippie1=suonate'
          ],
          [1, 'Sulla cassa abbiamo messo le bacchette del Biondo. Di ulivo. Portano pace.', 'hippie1=biondo'],
          [1, 'Cinquant’anni per fare pace. Ne valeva la pena.']
        ]
      }
    ],
    rt: [
      [
        [0, 'Rita, il ritornello era mio.'],
        [1, 'Il ritornello era nostro, Franco. Da cinquant’anni.']
      ]
    ]
  },
  {
    id: 'tetti',
    t: 'Un orto sui tetti',
    d: 'Un uomo con le mani sporche di terra e un rotolo di disegni sotto il braccio guarda i tetti dalla vetrina.',
    who: ['abdou'],
    req: ['lucia'],
    perk: 'orto',
    pt: 'L’orto sui tetti del quartiere: verdure fresche e clienti più contenti (+4 Atmosfera)',
    ch: [
      {
        t: 'I tetti',
        r: 36,
        l: [
          [0, '*srotola sul tavolo un disegno: tetti pieni di piante, vasche, scale*'],
          [0, 'Mi chiamo Abdou. Vengo dal Senegal, da Saint-Louis. Faccio il giardiniere per il comune. Taglio l’erba dei parchi.'],
          [0, 'Guardate i tetti del quartiere. Piatti, grigi, vuoti. Io ci vedo pomodori, basilico, peperoncini. Un orto per tutti.'],
          [0, 'Al comune hanno riso. Dicono che servono diciassette permessi.'],
          {
            c: {
              q: 'Abdou ti mostra il disegno: un tetto verde, con le persone che raccolgono insieme.',
              o: [
                {
                  t: '«Diciassette permessi? Conosco un’avvocata che non ha paura dei permessi.»',
                  f: 'tetti1=lucia',
                  r: [
                    [0, 'Un’avvocata? Mi costerà come dieci orti.'],
                    [0, '...Se è quella delle finestre che si aprono, ne ho sentito parlare. Proviamo.']
                  ]
                },
                {
                  t: '«Comincia da un tetto solo. Questo.»',
                  f: 'tetti1=questo',
                  r: [
                    [0, 'Il tetto del weed shop? Con Nico che ci abita sotto? ...Lui annaffierà di sicuro. Dice sempre che ama le piante.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il primo raccolto',
        r: 54,
        l: [
          [0, 'Lucia ha fatto in tre settimane quello che io non avevo fatto in tre anni. Diciassette permessi, firmati.', 'tetti1=lucia'],
          [
            0,
            'Il tetto qui sopra è verde. Nico ci sale in pigiama ogni mattina. Parla con i pomodori. I pomodori crescono.',
            'tetti1=questo'
          ],
          [
            0,
            'Il primo raccolto: dodici chili di pomodori, il basilico più profumato della città. E i peperoncini, piccanti come casa mia.'
          ],
          {
            c: {
              q: 'Abdou ha una cassetta di pomodori e non sa cosa farne.',
              o: [
                {
                  t: '«Portali a Salvo, quello del furgoncino. E a chi non può comprarli.»',
                  f: 'tetti2=dividi',
                  r: [[0, 'A chi non può comprarli... Sì. L’orto è di tutti, anche il raccolto.']]
                },
                {
                  t: '«Fai una festa sul tetto. Tutto il quartiere a raccogliere.»',
                  f: 'tetti2=festa',
                  r: [[0, 'Una festa sul tetto! Ma serve un altro permesso? *ride* Chiedo a Lucia.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il quartiere verde',
        r: 68,
        l: [
          [
            0,
            'Adesso i tetti verdi sono cinque. Il comune ha chiamato: vogliono che lo faccia in tutta la città. Gli stessi che ridevano.'
          ],
          [0, 'I pomodori li porta Salvo nel furgoncino, e una cassetta va alla mensa di quartiere ogni settimana.', 'tetti2=dividi'],
          [
            0,
            'Sulla festa del tetto c’erano ottanta persone. Ottavio ha raccolto il basilico. Kofi ha portato la musica. Mia figlia ha visto il padre ridere.',
            'tetti2=festa'
          ],
          [0, 'A Saint-Louis mio padre diceva: chi pianta un albero non lo fa per sé. Io ho piantato pomodori. Ma il senso è quello.']
        ]
      }
    ],
    rt: [[[0, '*ha la terra sotto le unghie e un rametto di basilico nel taschino*']]]
  },
  {
    id: 'gemelle',
    t: 'Mara e Mira',
    d: 'Due gemelle identiche entrano insieme. Una chiede due grammi di Lemon Haze. L’altra, con le chiavi della macchina in mano, una limonata.',
    who: ['mara', 'mira'],
    perk: 'gemelle',
    pt: 'Le gemelle: chi guida non fuma, e il locale lo ricorda a tutti (+3 Atmosfera)',
    ch: [
      {
        t: 'Chi guida non fuma',
        r: 24,
        l: [
          [0, 'Io sono Mara. Due grammi di Lemon Haze, grazie. E le cartine lunghe.'],
          [1, 'Io sono Mira. Una limonata. Guido io. Guido sempre io.'],
          [0, 'Perché lei è la gemella seria. Nata sette minuti prima. Da allora fa la grande.'],
          [1, 'Perché lei è la gemella che una volta ha provato a guidare dopo una canna. E io ho preso le chiavi. Per sempre.'],
          {
            c: {
              q: 'Mara sbuffa, Mira fa tintinnare le chiavi.',
              o: [
                {
                  t: '«Mira ha ragione: chi guida non fuma. Mai.»',
                  f: 'gemelle1=regola',
                  r: [
                    [1, 'Grazie! Scrivetelo sulla porta.'],
                    [0, '*alza gli occhi al cielo* Lo so. Lo so. Ha ragione. Ma non dirglielo.']
                  ]
                },
                {
                  t: '«E Mira, quando si diverte?»',
                  f: 'gemelle1=mira',
                  r: [
                    [1, '...Io? Io mi diverto a guardare lei che si diverte.'],
                    [0, 'Bugia. Lei si diverte solo col puzzle da mille pezzi.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Lo scambio',
        r: 40,
        l: [
          [0, 'Abbiamo fatto una scommessa. Stasera ci scambiamo. Io guido, lei fuma.'],
          [1, 'Non so nemmeno come si tiene. Si tiene come una penna? Come una sigaretta? Come una forchetta?'],
          [0, 'Fai un tiro piccolo. Piccolo. Mira! Piccolo!'],
          [1, '*tossisce, ride, tossisce, ride, si piega in due*'],
          {
            c: {
              q: 'Mira ride come una matta, Mara tiene stretta le chiavi della macchina.',
              o: [
                {
                  t: '«Mara, stasera le chiavi sono tue. E tu non tocchi niente.»',
                  f: 'gemelle2=chiavi',
                  r: [
                    [0, 'Niente. Neanche un tiro. Promesso sulla nonna.'],
                    [1, '*ride* La nonna... ahahah... la nonna...']
                  ]
                },
                {
                  t: '«Mira, una tisana e acqua, e piano. Ci sono io.»',
                  f: 'gemelle2=piano',
                  r: [[1, 'Una tisana... sì... dov’è il gatto? Voglio parlare col gatto.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Sette minuti',
        r: 56,
        l: [
          [1, 'Ho capito una cosa, ieri. Perché facevo sempre la grande. Avevo paura che le succedesse qualcosa.'],
          [0, 'E io ho capito perché facevo sempre la scema. Perché sapevo che c’era lei.'],
          [
            0,
            'Ieri ho guidato io, tutta la sera. Senza toccare niente. Mi sono sentita... grande. Sette minuti più grande.',
            'gemelle2=chiavi'
          ],
          [1, 'Ieri ho riso per due ore. Non ridevo così dall’asilo. Poi mi ha riaccompagnata a casa lei.', 'gemelle2=piano'],
          [1, 'Da adesso facciamo a turno. Una sera guida lei, una sera io. Ma la regola resta.'],
          [0, 'Chi guida non fuma. L’abbiamo fatta scrivere sulla porta. Sotto il bollino del 18+.', 'gemelle1=regola'],
          [1, 'E io mi diverto anche senza puzzle. Ogni tanto.', 'gemelle1=mira']
        ]
      }
    ],
    rt: [
      [
        [0, 'Stasera guido io.'],
        [1, 'Stasera guidi tu. E io parlo col gatto.']
      ]
    ]
  },
  {
    id: 'papa',
    t: 'Il sabato di Matteo',
    d: 'Un uomo guarda una foto sul telefono e la nasconde quando qualcuno passa. Sulla foto c’è una bambina con un aquilone.',
    who: ['matteo'],
    rand: { from: 8, p: 0.4 },
    gap: 1,
    perk: 'papa',
    pt: 'Il tavolo di Matteo, quello dei papà del sabato (+3 Atmosfera)',
    ch: [
      {
        t: 'La foto',
        r: 34,
        l: [
          [0, '*mette via il telefono di fretta* Scusa. Mezzo grammo. Di quella leggera. Domani mattina ho una cosa importante.'],
          [0, 'Mi sono separato sei mesi fa. Mia figlia, Emma, ha sette anni. La vedo il sabato e un mercoledì sì e uno no.'],
          [0, 'Il resto della settimana vivo in un monolocale con un divano letto. Il sabato è l’unico giorno in cui sono un papà.'],
          [
            0,
            'Il problema è che non so cucinare. L’ultima volta le ho fatto la pasta scotta. Lei ha detto: «Papà, la mamma la fa meglio». Mi è crollato il mondo.'
          ],
          {
            c: {
              q: 'Matteo guarda di nuovo la foto della bambina con l’aquilone.',
              o: [
                {
                  t: '«Impara una ricetta sola. Ma perfetta. La vostra.»',
                  f: 'papa1=ricetta',
                  r: [[0, 'Una ricetta nostra... Le frittelle. Lei adora le frittelle. Ci provo.']]
                },
                {
                  t: '«A Emma non serve un cuoco. Serve il suo papà.»',
                  f: 'papa1=papa',
                  r: [
                    [
                      0,
                      '*si passa una mano sugli occhi* ...Hai ragione. Mi faccio un sacco di problemi per la pasta. Lei voleva solo stare con me.'
                    ]
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Le lezioni di Salvo',
        r: 50,
        who: ['matteo', 'salvo'],
        l: [
          [1, 'Mi hanno detto che c’è un papà che non sa fare le frittelle. Sono uno chef. È un’emergenza.'],
          [0, 'Non voglio disturbare...'],
          [1, 'Disturbare? Le frittelle sono la prima cosa che ho cucinato. Per mia nonna. Ne ho bruciate venti.'],
          [1, 'Regola uno: la padella deve essere calda. Regola due: si sbaglia. Regola tre: si ride quando si sbaglia.'],
          {
            c: {
              q: 'Matteo prende appunti su un tovagliolo, serissimo.',
              o: [
                {
                  t: '«Sabato le fate insieme, tu ed Emma. Anche se vengono storte.»',
                  f: 'papa2=insieme',
                  r: [[0, 'Insieme... Lei con il grembiule. Io con il grembiule. La cucina piena di farina. Sì.']]
                },
                {
                  t: '«Esercitati qui con Salvo, così sabato vengono perfette.»',
                  f: 'papa2=perfette',
                  r: [[1, 'Perfette no. Buone sì. La perfezione la lascio ai critici.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il sabato',
        r: 66,
        l: [
          [0, 'Sabato. Frittelle. Abbiamo sporcato tutta la cucina. Lei ha la farina nei capelli, io pure.', 'papa2=insieme'],
          [
            0,
            'Sabato. Frittelle perfette, grazie a Salvo. Emma ne ha mangiate sette. Poi ha detto: «Papà, le tue sono più buone». Me lo ripeto da tre giorni.',
            'papa2=perfette'
          ],
          [0, 'Poi siamo andati al parco con l’aquilone. Si è impigliato su un albero. Abbiamo riso fino al tramonto.'],
          [0, 'Le frittelle ormai sono la nostra cosa. Il sabato è nostro.', 'papa1=ricetta'],
          [0, 'Mi hai detto che le serviva il suo papà. Avevi ragione. Le frittelle erano una scusa.', 'papa1=papa'],
          [0, 'Il mio monolocale ha ancora il divano letto. Ma sul frigo c’è un disegno: io, lei e l’aquilone.']
        ]
      }
    ],
    rt: [[[0, '*fa vedere a tutti l’ultimo disegno di Emma: un papà con una padella gigante*']]]
  },
  {
    id: 'influencer',
    t: 'Kiki senza filtri',
    d: 'Una ragazza con l’anello luminoso per i video riprende la sua canna da sette angolazioni diverse. Non l’ha ancora accesa.',
    who: ['kiki'],
    perk: 'gocce',
    pt: 'Kiki parla del locale ai suoi follower: più influencer e più clienti curiosi',
    ch: [
      {
        t: 'Sette angolazioni',
        r: 30,
        l: [
          [0, '*riprende la canna con l’anello luminoso, da sopra, da sotto, controluce*'],
          [0, 'Ciao, ciao! Sono Kiki, «kiki.cannabislight», duecentomila follower. Faccio recensioni di weed shop.'],
          [0, 'Il vostro è carino. Ma la luce è sbagliata. E il gatto non guarda mai la telecamera.'],
          [0, '*guarda il telefono* Il video di ieri ha fatto meno like del solito. Sto perdendo follower. Sto perdendo... tutto.'],
          {
            c: {
              q: 'Kiki controlla il telefono per la decima volta in un minuto.',
              o: [
                {
                  t: '«Prova a fumarla, quella canna. Senza riprenderla.»',
                  f: 'kiki1=fuma',
                  r: [
                    [
                      0,
                      'Senza... riprenderla? *la accende, la guarda, fa un tiro* ...Oh. È la prima volta da mesi che fumo senza pensare all’inquadratura.'
                    ]
                  ]
                },
                {
                  t: '«Il gatto non guarda la telecamera perché non è finto. Neanche il locale.»',
                  f: 'kiki1=vero',
                  r: [[0, 'Non è finto... *abbassa il telefono* Io sì, invece. Un po’. Tanto.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Un giorno offline',
        r: 46,
        l: [
          [0, 'Ho fatto un esperimento. Un giorno intero senza telefono. Solo qui, sul divanetto.'],
          [
            0,
            'Ho parlato con Ottavio di quando ha fatto il postino. Ho perso a briscola contro Ruggero. Ho riso con Pippo per una cosa sul gatto che non ricordo.'
          ],
          [0, 'Non ho fatto nemmeno una foto. E mi ricordo tutto. Di solito mi ricordo solo le foto.'],
          {
            c: {
              q: 'Kiki riaccende il telefono: trecento notifiche.',
              o: [
                {
                  t: '«Racconta ai follower questa giornata. Vera, senza filtri.»',
                  f: 'kiki2=racconta',
                  r: [[0, 'Senza filtri... Un video storto, col gatto che non guarda. Mi tremano le mani.']]
                },
                {
                  t: '«Fai un giorno offline a settimana. Per te, non per loro.»',
                  f: 'kiki2=offline',
                  r: [[0, 'Per me... Il mercoledì. Il mercoledì offline. Sembra il nome di un film.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Senza filtri',
        r: 60,
        l: [
          [
            0,
            'Il video storto ha fatto un milione di visualizzazioni. Un milione! La gente mi scrive: «Finalmente sei tu».',
            'kiki2=racconta'
          ],
          [0, 'Il mercoledì offline funziona. Ho perso duemila follower. E ho trovato tre amici veri. Il conto torna.', 'kiki2=offline'],
          [0, 'Adesso faccio meno video, ma veri. E il weed shop sotto la pioggia è il mio posto. Senza inquadratura.'],
          [
            0,
            'Il primo giorno mi hai fatta fumare senza riprendere. Mi sembrava una follia. Era la cosa più normale del mondo.',
            'kiki1=fuma'
          ],
          [0, 'Il primo giorno mi hai detto che il gatto non è finto. Adesso il gatto è il mio idolo.', 'kiki1=vero']
        ]
      }
    ],
    rt: [[[0, '*fa una foto al gatto, poi la cancella e lo accarezza*']]]
  },
  {
    id: 'poliziotto',
    t: 'Il commissario in pensione',
    d: 'Un signore con i baffi e lo sguardo da sbirro entra, si guarda intorno come per un’ispezione e ordina una tisana.',
    who: ['aurelio'],
    req: ['ruggero'],
    perk: 'commissario',
    pt: 'Il commissario Aurelio fa da garante: il locale ha la reputazione più pulita della città (+3 Atmosfera, recensioni migliori)',
    end: {
      'aurelio3=ruggero': {
        n: 'Le scuse',
        perk: 'commissario',
        pt: 'Il commissario Aurelio fa da garante: il locale ha la reputazione più pulita della città (+3 Atmosfera, recensioni migliori)'
      },
      'aurelio3=lezioni': {
        n: 'Il corso del commissario',
        perk: 'commissario',
        pt: 'Il commissario Aurelio fa da garante: il locale ha la reputazione più pulita della città (+3 Atmosfera, recensioni migliori)'
      }
    },
    ch: [
      {
        t: 'L’ispezione',
        r: 56,
        l: [
          [0, '*entra, guarda gli angoli, i barattoli, i clienti, come per una perquisizione*'],
          [0, 'Commissario Aurelio. In pensione. Trentacinque anni di servizio. Ho arrestato più fumatori io di tutta la provincia.'],
          [0, 'Mia nipote mi ha detto: «Nonno, vai a vedere come sono questi posti adesso. Prima di giudicare».'],
          [0, 'Una tisana. E la licenza del locale, se non le dispiace. Per abitudine.'],
          {
            c: {
              q: 'Aurelio ti fissa da sotto i baffi.',
              o: [
                {
                  t: '«Ecco la licenza. E la tisana. Si sieda: qui si guarda meglio da seduti.»',
                  f: 'aurelio1=licenza',
                  r: [[0, '*legge la licenza da cima a fondo* ...Tutto in regola. Strano. Cioè: bene.']]
                },
                {
                  t: '«Si guardi intorno. Cosa vede, commissario?»',
                  f: 'aurelio1=guarda',
                  r: [
                    [
                      0,
                      '*si guarda intorno* ...Un vecchio che ride con un ragazzo. Una coppia che litiga per un cuscino. Un gatto. Nessun criminale. Mi sento disoccupato.'
                    ]
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il fascicolo',
        r: 70,
        l: [
          [0, 'C’è un uomo che lavora nella vostra serra. Ruggero. Lo conosco. L’ho arrestato io, otto anni fa.'],
          [0, 'Era un ragazzo arrabbiato e io ero un poliziotto arrabbiato. Non ci siamo detti una parola gentile in tutto il processo.'],
          [
            0,
            'L’ho visto ieri, con le mani nella terra, che insegnava a un ragazzo come si annaffia. Non l’ho riconosciuto subito. Era sereno.'
          ],
          {
            c: {
              q: 'Aurelio si gira la tazza tra le mani, a disagio.',
              o: [
                {
                  t: '«Vai a parlarci. Non da commissario. Da uomo.»',
                  f: 'aurelio2=parla',
                  r: [[0, 'Da uomo... Non l’ho mai fatto. In trentacinque anni, con nessuno di quelli che ho arrestato.']]
                },
                {
                  t: '«Hai visto tante persone sbagliare. Ne hai viste cambiare?»',
                  f: 'aurelio2=cambiare',
                  r: [[0, 'Cambiare... Poche. Perché nessuno le aspettava fuori. *guarda la serra* Qui qualcuno le aspetta.']]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'La stretta di mano',
        r: 84,
        l: [
          [0, 'Ci ho parlato. Gli ho detto: «Mi ricordi?». Lui ha detto: «Come potrei dimenticare i suoi baffi».', 'aurelio2=parla'],
          [
            0,
            'Ho chiesto a Ruggero di farmi vedere la serra. Mi ha spiegato le piante per un’ora. Io che le sequestravo.',
            'aurelio2=cambiare'
          ],
          {
            c: {
              q: 'Aurelio ti guarda: «E adesso, che faccio con tutto quello che ho capito?»',
              o: [
                {
                  t: '«Le scuse. A Ruggero. Anche se eri nel giusto, allora.»',
                  f: 'aurelio3=ruggero',
                  r: [[0, 'Le scuse... Un commissario che chiede scusa. Mia nipote non ci crederà.']]
                },
                {
                  t: '«Racconta ai ragazzi del quartiere quello che hai visto. Le regole, e le seconde possibilità.»',
                  f: 'aurelio3=lezioni',
                  r: [
                    [0, 'Un corso. Il martedì. «Le regole del gioco, da uno che le faceva rispettare.» Chi guida non fuma, prima di tutto.']
                  ]
                }
              ]
            }
          }
        ]
      },
      {
        t: 'Il garante',
        r: 92,
        l: [
          [
            0,
            'Gli ho chiesto scusa. Lui mi ha stretto la mano. Poi mi ha battuto a briscola. Tre volte. Me lo meritavo.',
            'aurelio3=ruggero'
          ],
          [
            0,
            'Il corso del martedì è pieno. Ragazzi che mi chiamano «commissà» e mi ascoltano. Trentacinque anni a farmi odiare, e adesso questo.',
            'aurelio3=lezioni'
          ],
          [
            0,
            'Ho scritto una lettera al giornale di Pippo e Dado. Titolo: «Ho ispezionato un weed shop. Era tutto in regola. Anche le persone».'
          ],
          [0, 'Il primo giorno mi hai mostrato la licenza senza offenderti. Mi hai disarmato.', 'aurelio1=licenza'],
          [0, 'Il primo giorno mi hai chiesto cosa vedevo. Ho visto persone. Ho dovuto andare in pensione per vederle.', 'aurelio1=guarda']
        ]
      }
    ],
    rt: [
      [[0, '*controlla per abitudine che la porta abbia il bollino 18+, poi annuisce soddisfatto*']],
      [[0, 'Briscola, Ruggero? Stasera mi rifaccio.']]
    ]
  }
];

const CINE = [
  { d: 5.5, txt: 'Una città che non dorme mai. E non smette mai di piovere.' },
  { d: 5.5, txt: 'In una via laterale, la vetrina di un vecchio forno, chiusa da anni.' },
  { d: 6.5, txt: 'Finché qualcuno decide di riaccendere le luci. Questa volta, per un weed shop.' },
  { d: 5.8, txt: 'Un tiro alla volta. Una storia alla volta.' }
];
