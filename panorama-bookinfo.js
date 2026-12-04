// Información detallada de los 27 libros del NT (3 niveles)
// Extraído de los data.js existentes

const PANORAMA_BOOK_INFO = {
  "Mateo": {
    "name": "Mateo",
    "meta": {
      "book_id": "mat",
      "book_name": "Mateo",
      "book_abbr": "Mt",
      "testament": "NT",
      "canonical_position": 40,
      "chapters": 28,
      "author_traditional": "Mateo (Leví)",
      "date_written": "ca. 50-70 d.C.",
      "place_written": "Antioquía (?)",
      "category": "cristo",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:23",
        "text": "He aquí que una virgen concebirá y dará a luz un hijo, y llamarás su nombre Emmanuel, que traducido es: Dios con nosotros"
      },
      {
        "ref": "5:3",
        "text": "Bienaventurados los pobres en espíritu, porque de ellos es el reino de los cielos"
      }
    ],
    "greek_sample": {
      "ref": "1:23",
      "greek": "Ἰδοὺ, ἡ παρθένος ἐν γαστρὶ ἕξει καὶ τέξεται υἱόν, καὶ καλέσουσιν τὸ ὄνομα αὐτοῦ Ἐμμανουήλ",
      "translit": "Idou, hē parthenos en gastri hexei kai texetai huion, kai kalesousin to onoma autou Emmanouēl"
    },
    "nodos": 75
  },
  "Marcos": {
    "name": "Marcos",
    "meta": {
      "book_id": "mar",
      "book_name": "Marcos",
      "book_abbr": "Mc",
      "testament": "NT",
      "canonical_position": 41,
      "chapters": 16,
      "author_traditional": "Juan Marcos",
      "date_written": "ca. 55-65 d.C.",
      "place_written": "Roma",
      "category": "cristo",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:1",
        "text": "Principio del evangelio de Jesucristo, Hijo de Dios"
      },
      {
        "ref": "1:15",
        "text": "El tiempo se ha cumplido, y el reino de Dios se ha acercado; arrepentíos, y creed en el evangelio"
      }
    ],
    "greek_sample": {
      "ref": "1:1",
      "greek": "Ἀρχὴ τοῦ εὐαγγελίου Ἰησοῦ Χριστοῦ υἱοῦ θεοῦ",
      "translit": "Archē tou euangeliou Iēsou Christou huiou theou"
    },
    "nodos": 65
  },
  "Lucas": {
    "name": "Lucas",
    "meta": {
      "book_id": "luc",
      "book_name": "Lucas",
      "book_abbr": "Lc",
      "testament": "NT",
      "canonical_position": 42,
      "chapters": 24,
      "author_traditional": "Lucas",
      "date_written": "ca. 60-62 d.C.",
      "place_written": "Roma (?)",
      "category": "cristo",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:31-33",
        "text": "Y ahora, concebirás en tu vientre, y darás a luz un hijo, y llamarás su nombre JESÚS. Este será grande, y será llamado Hijo del Altísimo"
      },
      {
        "ref": "2:10-11",
        "text": "No temáis; porque he aquí os doy nuevas de gran gozo... que os ha nacido hoy, en la ciudad de David, un Salvador, que es Cristo el Señor"
      }
    ],
    "greek_sample": {
      "ref": "1:31-33",
      "greek": "καὶ ἰδοὺ συλλήμψῃ ἐν γαστρὶ καὶ τέξῃ υἱόν, καὶ καλέσεις τὸ ὄνομα αὐτοῦ Ἰησοῦν. οὗτος ἔσται μέγας καὶ υἱὸς ὑψίστου κληθήσ",
      "translit": "kai idou syllēmpsē en gastri kai texēs huion, kai kaleseis to onoma autou Iēsoun. houtos estai megas kai huios hypsistou"
    },
    "nodos": 69
  },
  "Juan": {
    "name": "Juan",
    "meta": {
      "book_id": "jua",
      "book_name": "Juan",
      "book_abbr": "Jn",
      "testament": "NT",
      "canonical_position": 43,
      "chapters": 21,
      "author_traditional": "Juan (el apóstol)",
      "date_written": "ca. 85-95 d.C.",
      "place_written": "Éfeso",
      "category": "cristo",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:1",
        "text": "En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios."
      },
      {
        "ref": "1:14",
        "text": "Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad."
      }
    ],
    "greek_sample": {
      "ref": "1:1",
      "greek": "Ἐν ἀρχῇ ἦν ὁ λόγος, καὶ ὁ λόγος ἦν πρὸς τὸν θεόν, καὶ θεὸς ἦν ὁ λόγος.",
      "translit": "En archē ēn ho logos, kai ho logos ēn pros ton theon, kai theos ēn ho logos."
    },
    "nodos": 70
  },
  "Hechos": {
    "name": "Hechos",
    "meta": {
      "book_id": "hec",
      "book_name": "Hechos",
      "book_abbr": "Hch",
      "testament": "NT",
      "canonical_position": 44,
      "chapters": 28,
      "author_traditional": "Lucas",
      "date_written": "ca. 62 d.C.",
      "place_written": "Roma (?)",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:8",
        "text": "pero recibiréis poder, cuando haya venido sobre vosotros el Espíritu Santo, y me seréis testigos en Jerusalén, en toda Judea, en Samaria, y hasta lo último de la tierra."
      },
      {
        "ref": "2:38",
        "text": "Pedro les dijo: Arrepentíos, y bautícese cada uno de vosotros en el nombre de Jesucristo para perdón de los pecados; y recibiréis el don del Espíritu Santo."
      }
    ],
    "greek_sample": {
      "ref": "1:8",
      "greek": "ἀλλὰ λήμψεσθε δύναμιν ἐπελθόντος τοῦ Ἁγίου Πνεύματος ἐφ᾿ ὑμᾶς, καὶ ἔσεσθέ μοι μάρτυρες ἔν τε Ἱερουσαλήμ καὶ ἐν πάσῃ τῇ Ἰ",
      "translit": "alla lēmpesthe dynamin epelthontos tou Hagiou Pneumatos eph' hymas, kai estesthe moi martyres en te Ierousalēm kai en pa"
    },
    "nodos": 70
  },
  "Romanos": {
    "name": "Romanos",
    "meta": {
      "book_id": "rom",
      "book_name": "Romanos",
      "book_abbr": "Rom",
      "testament": "NT",
      "canonical_position": 45,
      "chapters": 16,
      "author_traditional": "Pablo",
      "date_written": "ca. 57 d.C.",
      "place_written": "Corinto",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:16-17",
        "text": "Porque no me avergüenzo del evangelio, porque es poder de Dios para salvación a todo aquel que cree; al judío primeramente, y también al griego. Porque en el evangelio la justicia de Dios se revela por fe y para fe, como está escrito: Mas el justo po"
      },
      {
        "ref": "3:23-24",
        "text": "por cuanto todos pecaron, y están destituidos de la gloria de Dios, siendo justificados gratuitamente por su gracia, mediante la redención que es en Cristo Jesús."
      }
    ],
    "greek_sample": {
      "ref": "1:16-17",
      "greek": "Δύναμις γὰρ θεοῦ ἐστιν εἰς σωτηρίαν παντὶ τῷ πιστεύοντι… δικαιοσύνη γὰρ θεοῦ ἐν αὐτῷ ἀποκαλύπτεται ἐκ πίστεως εἰς πίστιν",
      "translit": "Dynamis gar theou estin eis sōtērian panti tō pisteuonti… dikaiosynē gar theou en autō apokalyptetai ek pisteōs eis pist"
    },
    "glossary_sample": [
      {
        "term": "Justificación",
        "def": "Acto judicial de Dios por el cual declara justo al pecador que cree en Cristo, no por sus obras sino por la imputación d"
      },
      {
        "term": "Propiciación",
        "def": "Del griego «hilastērion». Apaciguamiento de la ira divina mediante sacrificio sustitutivo. En la LXX traduce el «kappore"
      },
      {
        "term": "Reconciliación",
        "def": "Del griego «katallagē» (cambio de relación). Dios, por medio de Cristo, deja de ser enemigo del pecador y lo restaura a "
      },
      {
        "term": "Redención",
        "def": "Del griego «apolytrōsis» (liberación por pago). Rescate del esclavo mediante el pago de un precio. En Rom 3:24 el precio"
      },
      {
        "term": "Gracia",
        "def": "Del griego «charis». Favor inmerecido de Dios hacia el pecador. No es una sustancia infusa sino la disposición favorable"
      }
    ],
    "nodos": 70
  },
  "1 Corintios": {
    "name": "1 Corintios",
    "meta": {
      "book_id": "1co",
      "book_name": "1 Corintios",
      "book_abbr": "1 Co",
      "testament": "NT",
      "canonical_position": 46,
      "chapters": 16,
      "author_traditional": "Pablo",
      "date_written": "ca. 55 d.C.",
      "place_written": "Éfeso",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:18",
        "text": "Porque la palabra de la cruz es locura a los que se pierden; pero a los que se salvan, esto es, a nosotros, es poder de Dios."
      },
      {
        "ref": "2:2",
        "text": "Pues me propuse no saber entre vosotros cosa alguna sino a Jesucristo, y a éste crucificado."
      }
    ],
    "greek_sample": {
      "ref": "5:7",
      "greek": "ἐκκαθάρατε τὴν παλαιὰν ζύμην, ἵνα ᾖτε νέον φύραμα, καθώς ἐστε ἄζυμοι. καὶ γὰρ τὸ πάσχα ἡμῶν ἐτύθη Χριστός",
      "translit": "ekkatharate tēn palaiān zymēn, hina ēte neon phylama, kathōs este azymoi. kai gar to pascha hēmōn etythē Christos"
    },
    "glossary_sample": [
      {
        "term": "Iglesia",
        "def": "Del griego «ekklēsia», asamblea. Para Pablo no es el edificio sino la comunidad convocada por Dios. En 1 Co siempre se r"
      },
      {
        "term": "Cuerpo de Cristo",
        "def": "Del griego «sōma Christou». Metáfora paulina (1 Co 12:12-27) para describir la iglesia como organismo vivo con Cristo co"
      },
      {
        "term": "Koinonía",
        "def": "Griego «comunión / participación». No es solo compañerismo sino participación sustantiva en algo real: comunión con la s"
      },
      {
        "term": "Mayordomo",
        "def": "Del griego «oikonomos», administrador de casa. Pablo aplica el término a los apóstoles (4:1): no son dueños del misterio"
      },
      {
        "term": "Edificación",
        "def": "Del griego «oikodomē», construcción. La predicación y los dones deben «edificar» la comunidad (14:3-5, 12, 26). Pablo op"
      }
    ],
    "nodos": 70
  },
  "2 Corintios": {
    "name": "2 Corintios",
    "meta": {
      "book_id": "2co",
      "book_name": "2 Corintios",
      "book_abbr": "2 Co",
      "testament": "NT",
      "canonical_position": 47,
      "chapters": 13,
      "author_traditional": "Pablo",
      "date_written": "ca. 55-56 d.C.",
      "place_written": "Macedonia",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:3-4",
        "text": "Bendito sea el Dios y Padre de nuestro Señor Jesucristo, Padre de misericordias y Dios de toda consolación, el cual nos consuela en todas nuestras tribulaciones, para que podamos también nosotros consolar a los que están en cualquier tribulación, por"
      },
      {
        "ref": "3:6",
        "text": "el cual asimismo nos hizo ministros competentes de un nuevo pacto, no de la letra, sino del Espíritu; porque la letra mata, mas el Espíritu vivifica."
      }
    ],
    "greek_sample": {
      "ref": "4:17",
      "greek": "τὸ γὰρ παραυτίκα ἐλαφρὸν τῆς θλίψεως ἡμῶν καθ᾿ ὑπερβολὴν εἰς ὑπερβολὴν αἰώνιον βάρος δόξης κατεργάζεται ἡμῖν",
      "translit": "to gar parautika elaphron tēs thlipseōs hēmōn kath’ hyperbolēn eis hyperbolēn aiōnion baros doxēs katergazetai hēmin"
    },
    "glossary_sample": [
      {
        "term": "Apóstol",
        "def": "Del griego «apostolos», enviado. En 2 Co Pablo defiende su apostolado contra los «super-apóstoles» intrusos. Las marcas "
      },
      {
        "term": "Ministerio",
        "def": "Del griego «diakonia», servicio. Pablo lo usa 18 veces en 2 Co: «ministerio del nuevo pacto», «ministerio de reconciliac"
      },
      {
        "term": "Consolación",
        "def": "Del griego «paraklēsis», llamado al lado. Dios es «Padre de toda consolación» (1:3). El Paráclito (Jn 14:16) es el Espír"
      },
      {
        "term": "Embajador",
        "def": "Del griego «presbeuō», actuar como representante oficial (5:20). El apóstol es embajador de Cristo: representa al Rey au"
      },
      {
        "term": "Nuevo pacto",
        "def": "Del griego «kainē diathēkē» (3:6, cita de Jer 31:31). Cumplido en Cristo, no en sangre de animales. El nuevo pacto inter"
      }
    ],
    "nodos": 70
  },
  "Gálatas": {
    "name": "Gálatas",
    "meta": {
      "book_id": "gal",
      "book_name": "Gálatas",
      "book_abbr": "Gál",
      "testament": "NT",
      "canonical_position": 48,
      "chapters": 6,
      "author_traditional": "Pablo",
      "date_written": "ca. 48-55 d.C.",
      "place_written": "Antioquía (?) o Éfeso",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:4",
        "text": "el cual se dio a sí mismo por nuestros pecados para librarnos del presente siglo malo, conforme a la voluntad de nuestro Dios y Padre;"
      },
      {
        "ref": "1:8-9",
        "text": "Mas si aun nosotros, o un ángel del cielo, os anunciare otro evangelio diferente del que os hemos anunciado, sea anatema. Como antes hemos dicho, también ahora lo repito: Si alguno os predica diferente evangelio del que habéis recibido, sea anatema."
      }
    ],
    "greek_sample": {
      "ref": "3:1",
      "greek": "Ὦ Γαλάται ἀνόητοι, τίς ὑμᾶς ἐβάσκανεν, οἷς κατ᾿ ὀφθαλμοὺς Ἰησοῦς Χριστὸς προεγράφη ἐσταυρωμένος;",
      "translit": "Ō Galatai anoētoi, tis hymas ebasanken, hois kat’ ophthalmous Iēsous Christos proegraphē estaurōmenos;"
    },
    "glossary_sample": [
      {
        "term": "Justificación",
        "def": "Acto judicial de Dios por el cual declara justo al pecador que cree en Cristo, no por sus obras sino por la imputación d"
      },
      {
        "term": "Obras de la ley",
        "def": "Del griego «erga nomou». Toda tentativa de derivar justicia de la ley. Incluye rituales judíos (circuncisión, sábado, co"
      },
      {
        "term": "Fe",
        "def": "Del griego «pistis». No es asentimiento intelectual sino confianza personal en Cristo que recibe lo que Dios promete. En"
      },
      {
        "term": "Ley",
        "def": "Del griego «nomos». La Torah mosaica. Para Pablo fue «ayo» (paidagōgos) hasta Cristo (3:24-25). Añadida 430 años después"
      },
      {
        "term": "Promesa",
        "def": "Del griego «epangelia». La palabra de Dios que compromete su fidelidad futura. Abraham recibió promesa antes que ley (Gá"
      }
    ],
    "nodos": 70
  },
  "Efesios": {
    "name": "Efesios",
    "meta": {
      "book_id": "efe",
      "book_name": "Efesios",
      "book_abbr": "Ef",
      "testament": "NT",
      "canonical_position": 49,
      "chapters": 6,
      "author_traditional": "Pablo",
      "date_written": "ca. 60-62 d.C.",
      "place_written": "Roma (prisión)",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:3",
        "text": "Bendito sea el Dios y Padre de nuestro Señor Jesucristo, que nos bendijo con toda bendición espiritual en los lugares celestiales en Cristo,"
      },
      {
        "ref": "1:4-5",
        "text": "según nos escogió en él antes de la fundación del mundo, para que fuésemos santos y sin mancha delante de él; en amor habiéndonos predestinado para ser adoptados hijos suyos por medio de Jesucristo, según el puro afecto de su voluntad,"
      }
    ],
    "greek_sample": {
      "ref": "4:30",
      "greek": "καὶ μὴ λυπεῖτε τὸ πνεῦμα τὸ ἅγιον τοῦ θεοῦ, ἐν ᾧ ἐσφραγίσθητε εἰς ἡμέραν ἀπολυτρώσεως",
      "translit": "kai mē lypeite to pneuma to hagion tou theou, en hō esphragisthēte eis hēmeran apolytrōseōs"
    },
    "glossary_sample": [
      {
        "term": "Iglesia",
        "def": "Del griego «ekklēsia». En Efesios, la iglesia es el cuerpo de Cristo (1:22-23), la plenitud del que todo lo llena (1:23)"
      },
      {
        "term": "Cuerpo de Cristo",
        "def": "Del griego «sōma Christou». Metáfora central de Efesios (1:22-23, 4:4, 4:12, 4:16, 5:23, 5:30). La iglesia como organism"
      },
      {
        "term": "Cabeza",
        "def": "Del griego «kephalē». Cristo es cabeza de la iglesia (1:22, 4:15, 5:23). Tres dimensiones: autoridad, origen, fuente de "
      },
      {
        "term": "Plenitud",
        "def": "Del griego «plērōma». En 1:23, la iglesia es la plenitud de Cristo. Ambigüedad: ¿la iglesia completa a Cristo o Cristo l"
      },
      {
        "term": "Misterio",
        "def": "Del griego «mystērion». En Efesios, tres usos: el plan eterno de recapitular todas las cosas en Cristo (1:9-10), la incl"
      }
    ],
    "nodos": 70
  },
  "Filipenses": {
    "name": "Filipenses",
    "meta": {
      "book_id": "fil",
      "book_name": "Filipenses",
      "book_abbr": "Flp",
      "testament": "NT",
      "canonical_position": 50,
      "chapters": 4,
      "author_traditional": "Pablo",
      "date_written": "ca. 60-62 d.C.",
      "place_written": "Roma (prisión)",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:6",
        "text": "estando persuadido de esto, que el que comenzó en vosotros la buena obra, la perfeccionará hasta el día de Jesucristo;"
      },
      {
        "ref": "1:21",
        "text": "Porque para mí el vivir es Cristo, y el morir es ganancia."
      }
    ],
    "greek_sample": {
      "ref": "1:27",
      "greek": "μόνον ἀξίως τοῦ εὐαγγελίου τοῦ Χριστοῦ πολιτεύεσθε",
      "translit": "monon axiōs tou euangeliou tou Christou politeuesthe"
    },
    "glossary_sample": [
      {
        "term": "Comunión",
        "def": "Del griego «koinōnia». No es sentimiento sino participación sustantiva en la obra del evangelio. Los filipenses sostuvie"
      },
      {
        "term": "Comunión en el evangelio",
        "def": "Del griego «koinōnia en tō euangeliō» (1:5). Participación sustantiva en la obra misionera. La reciprocidad pastoral ent"
      },
      {
        "term": "Siervo",
        "def": "Del griego «doulos», esclavo. Pablo se presenta como «siervo de Cristo» (1:1), no «apóstol» — carta de amistad, no de de"
      },
      {
        "term": "Colaborador",
        "def": "Del griego «synergos». Aparece para Timoteo, Epafrodito y otros. El ministerio cristiano es cooperativo, no individual. "
      },
      {
        "term": "Compañero de milicia",
        "def": "Del griego «systratiōtēs» (2:25). Epafrodito como compañero de armas del apóstol. El ministerio como combate conjunto. L"
      }
    ],
    "nodos": 70
  },
  "Colosenses": {
    "name": "Colosenses",
    "meta": {
      "book_id": "col",
      "book_name": "Colosenses",
      "book_abbr": "Col",
      "testament": "NT",
      "canonical_position": 51,
      "chapters": 4,
      "author_traditional": "Pablo",
      "date_written": "ca. 60-62 d.C.",
      "place_written": "Roma (prisión)",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:15",
        "text": "El es la imagen del Dios invisible, el primogénito de toda creación."
      },
      {
        "ref": "1:16",
        "text": "Porque en él fueron creadas todas las cosas, las que hay en los cielos y las que hay en la tierra, visibles e invisibles; sean tronos, sean dominios, sean principados, sean potestades; todo fue creado por medio de él y para él."
      }
    ],
    "greek_sample": {
      "ref": "4:6",
      "greek": "ὁ λόγος ὑμῶν πάντοτε ἐν χάριτι, ἅλατι ἠρτυμένος, εἰδέναι πῶς δεῖ ὑμᾶς ἑνὶ ἑκάστῳ ἀποκρίνεσθαι",
      "translit": "ho logos hymōn pantote en chariti, halati ērtymenos, eidenai pōs dei hymas heni hekastōi apokrinesthai"
    },
    "glossary_sample": [
      {
        "term": "Imagen de Dios",
        "def": "Del griego «eikōn tou theou» (1:15). No réplica imperfecta sino manifestación exacta. Cristo hace visible al Dios invisi"
      },
      {
        "term": "Primogénito",
        "def": "Del griego «prōtotokos» (1:15, 1:18). Título de rango, no de cronología. Sobre la creación: supremo. Sobre los muertos: "
      },
      {
        "term": "Plenitud",
        "def": "Del griego «plērōma» (1:19, 2:9). La totalidad de lo que Dios es. «Toda la plenitud de la Deidad» habita corporalmente e"
      },
      {
        "term": "Deidad",
        "def": "Del griego «theotēs» (2:9). El ser mismo de Dios, no solo cualidades divinas (cf. theiotēs en Rom 1:20). Distingue de «t"
      },
      {
        "term": "Cabeza",
        "def": "Del griego «kephalē» (1:18, 2:10, 2:19). Cristo como cabeza de la iglesia (autoridad y nutrición) y de todo principado y"
      }
    ],
    "nodos": 70
  },
  "1 Tesalonicenses": {
    "name": "1 Tesalonicenses",
    "meta": {
      "book_id": "1te",
      "book_name": "1 Tesalonicenses",
      "book_abbr": "1 Ts",
      "testament": "NT",
      "canonical_position": 52,
      "chapters": 5,
      "author_traditional": "Pablo",
      "date_written": "ca. 50-51 d.C.",
      "place_written": "Corinto",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:3",
        "text": "acordándonos sin cesar delante del Dios y Padre nuestro de la obra de vuestra fe, del trabajo de vuestro amor, y de vuestra perseverancia en la esperanza en nuestro Señor Jesucristo."
      },
      {
        "ref": "1:9-10",
        "text": "porque ellos mismos cuentan de nosotros la manera en que nos recibisteis, y cómo os convertisteis de los ídolos a Dios, para servir al Dios vivo y verdadero, y esperar de los cielos a su Hijo, al cual resucitó de entre los muertos, a Jesús, quien nos"
      }
    ],
    "greek_sample": {
      "ref": "2:19-20",
      "greek": "τίς γὰρ ἡμῶν ἐλπὶς ἢ χαρὰ ἢ στέφανος καυχήσεως ἢ οὐχὶ καὶ ὑμεῖς ἔμπροσθεν τοῦ κυρίου ἡμῶν Ἰησοῦ ἐν τῇ αὐτοῦ παρουσίᾳ",
      "translit": "tis gar hēmōn elpis ē chara ē stephanos kauchēseōs ē ouchi kai hymeis emprosthen tou kyriou hēmōn Iēsou en tē autou paro"
    },
    "glossary_sample": [
      {
        "term": "Fe",
        "def": "Del griego «pistis». Confianza personal en Cristo que recibe lo que Dios promete. En 1 Ts: la fe «obra» (ergon, 1:3). La"
      },
      {
        "term": "Amor",
        "def": "Del griego «agapē». Amor decidido, autodonante. En 1 Ts: el amor «trabaja» (kopos, 1:3). El amor cristiano no es sentimi"
      },
      {
        "term": "Esperanza",
        "def": "Del griego «elpis». Expectativa segura, no deseo vago. En 1 Ts: la esperanza «persevera» (hypomonē, 1:3). La esperanza t"
      },
      {
        "term": "Tríada teologal",
        "def": "Las tres virtudes que estructuran 1 Tesalonicenses: fe, amor, esperanza (1:3). Cada una produce fruto visible: la fe obr"
      },
      {
        "term": "Parusía",
        "def": "Del griego «parousia» (presencia, venida). Aparece 6 veces en 1-2 Ts. La segunda venida de Cristo como evento cósmico: d"
      }
    ],
    "nodos": 70
  },
  "2 Tesalonicenses": {
    "name": "2 Tesalonicenses",
    "meta": {
      "book_id": "2te",
      "book_name": "2 Tesalonicenses",
      "book_abbr": "2 Ts",
      "testament": "NT",
      "canonical_position": 53,
      "chapters": 3,
      "author_traditional": "Pablo",
      "date_written": "ca. 51-52 d.C.",
      "place_written": "Corinto",
      "category": "iglesia",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:3",
        "text": "Debemos siempre dar gracias a Dios por vosotros, hermanos, como es digno, por cuanto vuestra fe va creciendo, y el amor de todos y cada uno de vosotros abunda para con los demás;"
      },
      {
        "ref": "1:7-8",
        "text": "y a vosotros que sois atribulados, daros reposo con nosotros, cuando se manifieste el Señor Jesús desde el cielo con los ángeles de su poder, en llama de fuego, para dar retribución a los que no conocieron a Dios, ni obedecen al evangelio de nuestro "
      }
    ],
    "greek_sample": {
      "ref": "1:3",
      "greek": "ὀφείλομεν εὐχαριστεῖν τῷ θεῷ πάντοτε περὶ ὑμῶν, ἀδελφοί, καθὼς ἄξιόν ἐστιν, ὅτι ὑπεραυξάνει ἡ πίστις ὑμῶν καὶ πλεονάζει ",
      "translit": "opheilomen eucharistein tō theō pantote peri hymōn, adelphoi, kathōs axion estin, hoti hyperauxanei hē pistis hymōn kai "
    },
    "glossary_sample": [
      {
        "term": "Día del Señor",
        "def": "Del griego «hēmera kyriou» (2:2). Concepto del AT (Am 5:18, Sof 1:14-16): día de juicio y salvación. En 2 Ts, NO ha lleg"
      },
      {
        "term": "Parusía",
        "def": "Del griego «parousia» (2:1, 8). Presencia, venida. Término técnico escatológico para la segunda venida de Cristo. En 2:1"
      },
      {
        "term": "Apocalipsis",
        "def": "Del griego «apokalypsis» (1:7). Revelación, manifestación de lo oculto. En 1:7 la parusía se llama apocalipsis: énfasis "
      },
      {
        "term": "Apostasía",
        "def": "Del griego «apostasia» (2:3, único en Pablo aquí). Rebelión escatológica, abandono organizado de Dios. En el AT apostasí"
      },
      {
        "term": "Hombre de pecado",
        "def": "Del griego «anthrōpos tēs anomias» (2:3). Lit. «hombre de anomia (sin-ley)»: personificación de la rebelión contra Dios."
      }
    ],
    "nodos": 70
  },
  "1 Timoteo": {
    "name": "1 Timoteo",
    "meta": {
      "book_id": "1ti",
      "book_name": "1 Timoteo",
      "book_abbr": "1 Ti",
      "testament": "NT",
      "canonical_position": 54,
      "chapters": 6,
      "author_traditional": "Pablo",
      "date_written": "ca. 62-64 d.C.",
      "place_written": "Macedonia (?)",
      "category": "iglesia",
      "clusters": 6
    },
    "intro": {
      "title": "1 Timoteo",
      "subtitle": "Estructura del mapa · 6 grupos tematicos",
      "summary": "1 Timoteo es la primera de las epístolas Pastorales. Pablo escribe a Timoteo, qué permanece en Efeso para frenar a los falsos maestros (1:3) y ordenar la vida de la iglesia. La carta articula la identidad eclesial cómo \"casa de Dios, qué es la iglesia del Dios vivo, columna y baluarte de la verdad\" (3:15). Combate contra mitos y genealogias, oracion universal por las autoridades, un sólo mediador entre Dios y los hombres, requisitos de obispos y diáconos, apostasía y piedad, trato pastoral con viudas y ancianos, riquezas y buen combate de la fe: estos son los ejes qué recorren los seis capitulos. La piedad (eusebeia) es la palabra clave: doctrina qué sé vuelve vida, vida qué sé sostiene en doctrina sana, todo bajo la gracia del Dios vivo y Salvador.",
      "why_order": "El orden sigue el flujo de la carta. (1) Pablo abre con saludo apostólico y combate contra falsos maestros: el fin del mandamiento es el amor, la ley para transgresores, Pablo cómo modelo de misericordia, doxologia y disciplina a Himeneo y Alejandro (1:1-20). (2) La oracion universal por todos, especialmente por reyes, con el fundamento cristologico del único mediador y rescate por todos, y el orden del culto: manos santas, adorno de las mujeres, la mujer qué aprende (2:1-15). (3) Los requisitos de obispos y diáconos, coronados por la identidad de la iglesia cómo casa del Dios vivo y el himno al misterio de la piedad (3:1-16). (4) La advertencia del Espíritu sobre la apostasía, las doctrinas de demonios, la bondad de la creacion, el ejercicio para la piedad y el ejemplo del joven Timoteo (4:1-16). (5) El trato pastoral con ancianos, viudas y presbíteros: honra, disciplina sin parcialidad, ordenacion cuidadosa (5:1-25). (6) Esclavos y amos, sana doctrina frente a la avaricia, piedad con contentamiento, huida y persecucion, el buen combate de la fe y la aparicion del Rey de reyes (6:1-21)."
    },
    "clusters": [
      "SALUDO Y COMBATE CONTRA FALSOS MAESTROS · 1 Ti 1:1-20",
      "ORACION Y ORDEN ECLESIAL · 1 Ti 2:1-15",
      "REQUISITOS DE OBISPOS Y diáconos · 1 Ti 3:1-16",
      "apostasía Y PIEDAD · 1 Ti 4:1-16",
      "TRATO CON GRUPOS EN LA IGLESIA · 1 Ti 5:1-25",
      "ESCLAVOS, RIQUEZAS, BUEN COMBATE · 1 Ti 6:1-21"
    ],
    "key_verses": [
      {
        "ref": "1:15",
        "text": "Palabra fiel y digna de ser recibida por todos: qué Cristo Jesús vino al mundo para salvar a los pecadores, de los cuales yo soy el primero."
      },
      {
        "ref": "1:17",
        "text": "Por tanto, al Rey de los siglos, inmortal, invisible, al único y sabio Dios, sea honor y gloria por los siglos de los siglos. Amen."
      }
    ],
    "greek_sample": {
      "ref": "1:5",
      "greek": "τὸ δὲ τέλος τῆς παραγγελίας ἐστὶν ἀγάπη ἐκ καθαρᾶς καρδίας καὶ συνειδήσεως ἀγαθῆς καὶ πίστεως ἀνυποκρίτου",
      "translit": "to de telos tēs parangelias estin agapē ek katharas kardias kai syneidēseōs agathēs kai pisteōs anhypokritou"
    },
    "glossary_sample": [
      {
        "term": "Obispo",
        "def": "Del griego 'episkopos' (supervisor). En 1 Ti 3:1-7, el obispo es el anciano qué preside, ensena y gobierna la iglesia. E"
      },
      {
        "term": "diácono",
        "def": "Del griego 'diakonos' (servidor, mesero). En 1 Ti 3:8-13, los diáconos sirven en ministerios practicos (finanzas, mesas,"
      },
      {
        "term": "presbítero",
        "def": "Del griego 'presbyteros' (anciano). Lider de la comunidad con autoridad pastoral. En 1 Ti 5:17, los presbíteros qué gobi"
      },
      {
        "term": "Piedad",
        "def": "Del griego 'eusebeia' (devocion reverente). Palabra clave de las Pastorales (1 Ti 2:2, 3:16, 4:7-8, 6:3,6,11). No es mer"
      },
      {
        "term": "Devocion",
        "def": "Traduce 'eusebeia' en algunos contextos. Reverencia activa hacia Dios qué sé expresa en etica. La devocion cristiana no "
      }
    ],
    "nodos": 70
  },
  "2 Timoteo": {
    "name": "2 Timoteo",
    "meta": {
      "book_id": "2ti",
      "book_name": "2 Timoteo",
      "book_abbr": "2 Ti",
      "testament": "NT",
      "canonical_position": 55,
      "chapters": 4,
      "author_traditional": "Pablo",
      "date_written": "ca. 66-67 d.C.",
      "place_written": "Roma (prisión)",
      "category": "iglesia",
      "clusters": 4
    },
    "intro": {
      "title": "2 Timoteo",
      "subtitle": "El último testamento de Pablo · 4 grupos temáticos",
      "summary": "2 Timoteo es el testamento pastoral de Pablo, escrito desde una cárcel romana poco antes de su martirio (ca. 66-67 d.C.). La carta articula la sucesión apostólica (\"lo que has oído de mí ante muchos testigos, encarga a hombres fieles\", 2:2), el encendimiento del don carismático (\"aviva el fuego del don de Dios\", 1:6), la fidelidad al depósito en medio de la apostasía (\"guarda el buen depósito por el Espíritu Santo\", 1:14), la triple metáfora del ministerio como soldado, atleta y labrador (2:3-6), el fundamento firme de Dios con su doble sello (2:19), la apostasía de los postreros días (3:1-9), la inspiración divina de toda la Escritura (3:16-17), el mandato solemne a predicar la palabra (4:1-2), y la confesión final del combate terminado: \"he peleado la buena batalla, he acabado la carrera, he guardado la fe\" (4:7). La palabra clave es \"depósito\" (parathēkē): el evangelio confiado que se custodia, se transmite y se devuelve intacto. La carta no es nostalgia sino legado: el anciano preso pasa la antorcha al joven timorato, asegurándole que la cadena de la gracia no se romperá.",
      "why_order": "El orden sigue el flujo de la carta. (1) Pablo abre con saludo apostólico, promesa de vida, acción de gracias por la fe heredada de Loida y Eunice, el mandato de avivar el don, el espíritu de poder contra la cobardía, la confesión \"no me avergüenzo porque sé a quién he creído\", el encargo de retener la forma de las sanas palabras y guardar el depósito, y el contraste entre Asia que desertó y Onesíforo que lo buscó (1:1-18). (2) La exhortación a esforzarse en la gracia, encadenamiento cuádruple de transmisión (\"Pablo → Timoteo → hombres fieles → otros\"), las tres metáforas del ministerio (soldado, atleta, labrador), la memoria de Cristo davídico y resucitado, la paradoja del preso cuya palabra no está presa, el himno bautismal \"si morimos con él, reinaremos\", la fidelidad ontológica de Dios, el obrero aprobado que traza bien la palabra, la gangrena de Himeneo y Fileto, el fundamento firme con doble sello, los vasos de honra y la limpieza pastoral, huir y seguir, y el siervo del Señor que no contiende (2:1-26). (3) La apostasía de los postreros días con catálogo de vicios, la apariencia de piedad sin poder, Jannes y Jambres como tipología, la biografía apostólica como curriculum, la certeza de que todos los piadosos padecerán persecución, el mandato de permanecer en lo aprendido, las Sagradas Escrituras desde la niñez, la inspiración divina \"theopneustos\" y la utilidad cuádruple de la Escritura para hacer perfecto al hombre de Dios (3:1-17). (4) El encargo solemne delante de Dios y de Cristo juez, el mandato \"predica la palabra\" a tiempo y fuera de tiempo, la advertencia de la comezón de oír, la orden de ser sobrio y cumplir el ministerio, la confesión del libación próxima, el combate terminado en tres perfectos, la corona de justicia guardada para los que aman la venida, los nombres de los colaboradores (Demas desertor, Lucas fiel, Marcos reconciliado), el capote y los pergaminos, Alejandro el calderero, el abandono humano y la presencia divina, y la doxología final al Señor que libra y preserva para su reino celestial (4:1-22)."
    },
    "clusters": [
      "SALUDO, GRATITUD, ENCENDIDO DEL DON · 2 Ti 1:1-18",
      "SUFRIMIENTO, SOLDADO, OBRERO APROBADO · 2 Ti 2:1-26",
      "APOSTASÍA DE LOS ÚLTIMOS DÍAS, ESCRITURA · 2 Ti 3:1-17",
      "PREDICA LA PALABRA, COMBATE TERMINADO · 2 Ti 4:1-22"
    ],
    "key_verses": [
      {
        "ref": "1:7",
        "text": "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, amor y dominio propio."
      },
      {
        "ref": "1:10",
        "text": "pero que ahora ha sido manifestada por la aparición de nuestro Salvador Jesucristo, el cual quitó la muerte y sacó a la luz la vida y la inmortalidad por el evangelio."
      }
    ],
    "greek_sample": {
      "ref": "1:7",
      "greek": "οὐ γὰρ ἔδωκεν ἡμῖν ὁ θεὸς πνεῦμα δειλίας ἀλλὰ δυνάμεως καὶ ἀγάπης καὶ σωφρονισμοῦ",
      "translit": "ou gar edōken hēmin ho theos pneuma deilias alla dynameōs kai agapēs kai sōphronismou"
    },
    "glossary_sample": [
      {
        "term": "Inspiración",
        "def": "Del griego 'theopneustos' (exhalada por Dios, hapax NT). En 2 Ti 3:16, toda la Escritura es 'theopneustos': tiene origen"
      },
      {
        "term": "Escritura",
        "def": "Del griego 'graphē'. En 2 Ti 3:15-16, las 'hiera grammata' (sagradas letras) son el AT que Timoteo aprendió desde la niñ"
      },
      {
        "term": "Depósito",
        "def": "Del griego 'parathēkē' (lo confiado en custodia). En 2 Ti 1:12, 1:14, el depósito es el evangelio confiado a Timoteo; en"
      },
      {
        "term": "Soldado",
        "def": "Del griego 'stratiōtēs'. En 2 Ti 2:3-4, el pastor es soldado de Jesucristo que sufre penalidades (kakopatheō) y no se en"
      },
      {
        "term": "Atleta",
        "def": "Del griego 'athleō' (luchar según reglas). En 2 Ti 2:5, el atleta no es coronado si no compite 'nomimōs' (legítimamente)"
      }
    ],
    "nodos": 70
  },
  "Tito": {
    "name": "Tito",
    "meta": {
      "book_id": "tit",
      "book_name": "Tito",
      "book_abbr": "Tit",
      "testament": "NT",
      "canonical_position": 56,
      "chapters": 3,
      "author_traditional": "Pablo",
      "date_written": "ca. 62-64 d.C.",
      "place_written": "(?), enviado a Creta",
      "category": "iglesia",
      "clusters": 4
    },
    "intro": {
      "title": "Tito",
      "subtitle": "La gracia que se manifestó para salvación y disciplina · 3 capítulos, 4 clusters",
      "summary": "Tito es la epístola paulina que articula el orden eclesial cretense, la sana doctrina doméstica y la economía trinitaria de la salvación. Escrita por Pablo a Tito, su delegado en la isla de Creta (ca. 62-64 d.C.), la carta responde a una situación misionera joven: iglesias en cada ciudad sin ancianos ordenados, falsos maestros judaizantes que trastornan casas, y creyentes que necesitan aprender a vivir la piedad en el hogar y en la ciudad. La triada teológica sostiene todo: \"Dios nuestro Salvador\" (1:3; 2:10; 3:4), \"Cristo nuestro Salvador\" (1:4; 2:13; 3:6) y el \"Espíritu Santo\" derramado abundantemente (3:5). El capítulo 1 ordena la iglesia: saludo denso sobre fe, conocimiento, piedad y esperanza (1:1-4), comisión a Tito en Creta para ordenar ancianos en cada ciudad (1:5), requisitos del obispo-mayordomo con listas negativas y positivas (1:6-9), y refutación de los falsos maestros de la circuncisión con la cita del profeta Epiménides (\"los cretenses siempre mentirosos\", 1:12) y el principio \"para los puros todo es puro\" (1:15). El capítulo 2 disciplina la casa: ancianos sobrios, ancianas reverentes maestras del bien, mujeres jóvenes que aman a maridos e hijos, jóvenes prudentes con el pastor como ejemplo, esclavos sujetos que adornan la doctrina (2:1-10); y culmina con el gran párrafo cristológico: \"la gracia de Dios se ha manifestado para salvación a todos los hombres, enseñándonos que, renunciando a la impiedad y a los deseos mundanos, vivamos en este siglo sobria, justa y piadosamente, aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo, quien se dio a sí mismo por nosotros para redimirnos de toda iniquidad y purificar para sí un pueblo propio, celoso de buenas obras\" (2:11-14). El capítulo 3 sella la ética civil (sumisión a autoridades, prontos para buenas obras, mansedumbre), recuerda el pasado aborrecible (3:3), y despliega la soteriología trinitaria: la bondad y filantropía de Dios se manifestaron, nos salvó no por obras sino por su misericordia, por el lavamiento de la regeneración y la renovación en el Espíritu Santo, derramado abundantemente por Jesucristo, para que justificados por gracia seamos herederos de la vida eterna (3:4-7). La palabra fiel (3:8) concluye: las buenas obras son fruto de la fe, no raíz. La palabra clave es \"piedad\" (eusebeia) y \"buenas obras\" (kala erga), inseparables de la gracia manifestada.",
      "why_order": "El orden sigue el flujo de la carta más un clúster sintetizador. (1) El clúster \"Saludo y comisión en Creta\" (1:1-16) abre con el saludo apostólico más teológicamente denso de las Pastorales (1:1-4), donde Pablo se presenta como siervo de Dios y apóstol conforme a la fe de los escogidos, el conocimiento de la verdad según piedad y la esperanza de la vida eterna prometida por el Dios que no miente (Nm 23:19) antes de los siglos; sigue la comisión a Tito para corregir lo deficiente y establecer ancianos en cada ciudad (1:5), los requisitos del obispo-mayordomo con cinco vicios y seis virtudes más la cualidad teológica de retener la palabra fiel para exhortar y convencer (1:6-9), y la refutación de los falsos maestros de la circuncisión con la cita de Epiménides, el principio \"para los puros todo es puro\" y el diagnóstico de mente y conciencia corrompidas (1:10-16). (2) El clúster \"Enseñanza sana: grupos en la iglesia\" (2:1-15) despliega el código doméstico de la sana doctrina: ancianos sobrios-sanos en fe-amor-paciencia; ancianas reverentes no calumniadoras, maestras del bien que enseñan a las jóvenes a amar maridos e hijos y a ser sujetas para que la palabra no sea blasfemada; jóvenes prudentes con el pastor como ejemplo de buenas obras; esclavos sujetos que adornan la doctrina (2:1-10); y culmina con el párrafo cristológico-pneumatológico central: la gracia se manifestó (epephanē), renunciando a la impiedad, aguardando la esperanza bienaventurada y la epifanía del gran Dios y Salvador Jesucristo que se dio a sí mismo para redimir y purificar un pueblo propio celoso de buenas obras (2:11-14). (3) El clúster \"Gracia y buenas obras\" (3:1-15) sella la ética civil (sumisión, prontitud para buenas obras, mansedumbre), recuerda el pasado aborrecible (3:3), y despliega el bloque soteriológico trinitario: la bondad y filantropía de Dios se manifestaron, nos salvó no por obras sino por su misericordia, por el lavamiento de regeneración y renovación en el Espíritu Santo derramado abundantemente por Cristo, para que justificados por gracia seamos herederos de vida eterna (3:4-7); sigue la palabra fiel que hay que insistir para que los creyentes procuren buenas obras (3:8), la evitación de cuestiones necias, la disciplina del hereje tras dos amonestaciones (3:9-11), los planes de invierno en Nicópolis con Artemas o Tíquico, el envío de Zenas y Apolos, y el mandato de aprender a ocuparse en buenas obras para no ser sin fruto (3:12-15). (4) El clúster \"Núcleo temático\" recoge ocho versículos-clave que sintetizan la teología del libro: el núcleo del pacto (Dios no miente, 1:1-3), el núcleo eclesiológico (ancianos en cada ciudad, 1:5-9), el núcleo cristológico (la gracia se manifestó, 2:11-14), el núcleo soteriológico (lavamiento de regeneración, 3:4-7), el núcleo ético (buenas obras como fruto, 3:8.14), el núcleo escatológico (esperanza bienaventurada, 2:13; 3:7), el núcleo trinitario (Padre, Hijo y Espíritu, 1:3-4; 2:13; 3:4-6), y el núcleo pastoral (sana doctrina para grupos, 2:1-10). Estos ocho nodos permiten al lector ubicar de un vistazo la arquitectura teológica de Tito: pacto → iglesia → Cristo → salvación → ética → esperanza → Trinidad → pastoral."
    },
    "clusters": [
      "SALUDO Y COMISIÓN EN CRETA · Tit 1:1-16",
      "ENSEÑANZA SANA: GRUPOS EN LA IGLESIA · Tit 2:1-15",
      "GRACIA Y BUENAS OBRAS · Tit 3:1-15",
      "NÚCLEO TEMÁTICO · VERSÍCULOS CLAVE DEL LIBRO"
    ],
    "key_verses": [
      {
        "ref": "1:1",
        "text": "Pablo, siervo de Dios y apóstol de Jesucristo, conforme a la fe de los escogidos de Dios y el conocimiento de la verdad que es según la piedad,"
      },
      {
        "ref": "1:2",
        "text": "en la esperanza de la vida eterna, la cual Dios, que no miente, prometió desde antes del principio de los siglos,"
      }
    ],
    "greek_sample": {
      "ref": "1:1",
      "greek": "Παῦλος δοῦλος θεοῦ, ἀπόστολος δὲ Ἰησοῦ Χριστοῦ, κατὰ πίστιν ἐκλεκτῶν θεοῦ καὶ ἐπίγνωσιν ἀληθείας τῆς κατʼ εὐσέβειαν",
      "translit": "Paulos doulos theou, apostolos de Iēsou Christou, kata pistin eklektōn theou kai epignōsin alētheias tēs kat' eusebeian"
    },
    "glossary_sample": [
      {
        "term": "Siervo de Dios",
        "def": "Del griego 'doulos theou'. En Tit 1:1, Pablo se presenta primero como 'siervo de Dios' (título del AT aplicado a Moisés,"
      },
      {
        "term": "Apóstol",
        "def": "Del griego 'apostolos' (enviado). En Tit 1:1, Pablo es apóstol de Jesucristo. El apostolado no es empresa personal sino "
      },
      {
        "term": "Piedad",
        "def": "Del griego 'eusebeia'. En Tit 1:1, la verdad se conoce 'según la piedad'. Es la palabra clave de las Pastorales: la orto"
      },
      {
        "term": "Sana doctrina",
        "def": "Del griego 'hygiainousa didaskalia' (enseñanza saludable). En Tit 1:9; 2:1, la sana doctrina es metáfora médica: la teol"
      },
      {
        "term": "Esperanza de vida eterna",
        "def": "Del griego 'elpis zōēs aiōniou'. En Tit 1:2 y 3:7, encuadra toda la carta. Daniel 12 es el primer texto claro del AT sob"
      }
    ],
    "nodos": 50
  },
  "Filemón": {
    "name": "Filemón",
    "meta": {
      "book_id": "flm",
      "book_name": "Filemón",
      "book_abbr": "Flm",
      "testament": "NT",
      "canonical_position": 57,
      "chapters": 1,
      "author_traditional": "Pablo",
      "date_written": "ca. 60-62 d.C.",
      "place_written": "Roma (o Éfeso)",
      "category": "iglesia",
      "clusters": 4
    },
    "intro": {
      "title": "Filemón",
      "subtitle": "Estructura del mapa · 4 grupos temáticos",
      "summary": "Filemón es la más breve y personal de las cartas paulinas conservadas. Pablo escribe desde la prisión (Roma, ca. 60-62 d.C.) a Filemón, cristiano de Colosas, en favor de Onésimo, su esclavo fugitivo convertido bajo el ministerio del apóstol. La carta no es un tratado sistemático contra la esclavitud, pero introduce en el seno del hogar romano una dinámica nueva: la reconciliación fundada en la cruz y la hermandad que brota del evangelio. Pablo apela —no manda— a que Filemón reciba a Onésimo \"ya no como esclavo, sino como hermano amado\" (v.16) y \"como a mí mismo\" (v.17). Lutero vio en este gesto el modelo del sustituto vicario: Cristo hace por nosotros lo que Pablo hace por Onésimo. La carta se cierra con saludos de colaboradores (Epafras, Marcos, Aristarco, Demas, Lucas) y la bendición de gracia.",
      "why_order": "El orden sigue el flujo de la carta. (1) Pablo abre con saludo comunitario (preso de Cristo, Timoteo, Filemón, Appia, Arquipo, iglesia en casa) y acción de gracias por la fe y el amor de Filemón hacia Cristo y los santos, con la petición de que la comunión de su fe sea eficaz (vv.1-7). (2) La apelación por Onésimo: Pablo renuncia a la parresía para mandar y prefiere rogar por amor; presenta al esclavo como hijo engendrado en cadenas, declara el juego de palabras inútil/útil, lo envía como propias entrañas, respeta el consentimiento de Filemón y proclama la providencia: \"ya no esclavo, sino hermano amado\" (vv.8-16). (3) La promesa personal: \"recíbele como a mí\", \"cárgalo a mi cuenta\", \"yo Pablo lo escribiré de mi mano, yo lo pagaré\"; Pablo pide hospedaje confiando en su liberación, envía saludos de cinco colaboradores y cierra con la gracia del Señor Jesucristo (vv.17-25). (4) Núcleo temático: los cuatro versículos-clave que condensan la teología de la carta: reconciliación (vv.15-17), sustitución vicaria (vv.17-19), hermandad nueva en Cristo (v.16) y evangelio que transforma (vv.10-11)."
    },
    "clusters": [
      "SALUDO Y ACCIÓN DE GRACIAS · Flm 1-7",
      "APELACIÓN POR ONÉSIMO · Flm 8-16",
      "PROMESA PERSONAL Y CIERRE · Flm 17-25",
      "NÚCLEO TEMÁTICO · VERSÍCULOS CLAVE DEL LIBRO"
    ],
    "key_verses": [
      {
        "ref": "1:6",
        "text": "para que la comunión de tu fe sea eficaz en el conocimiento de todo el bien que hay en nosotros, para con Cristo."
      },
      {
        "ref": "1:8-9",
        "text": "Por lo cual, aunque tengo mucha libertad en Cristo para mandarte lo que conviene, más bien te ruego por el amor, yo, Pablo, ya anciano, y ahora, además, preso de Cristo Jesús;"
      }
    ],
    "greek_sample": {
      "ref": "1",
      "greek": "Παῦλος δέσμιος Χριστοῦ Ἰησοῦ καὶ Τιμόθεος ὁ ἀδελφὸς Φιλήμονι τῷ ἀγαπητῷ καὶ συνεργῷ ἡμῶν",
      "translit": "Paulos desmios Christou Iēsou kai Timotheos ho adelphos Philēmōni tō agapētō kai synergō hēmōn"
    },
    "glossary_sample": [
      {
        "term": "Reconciliación",
        "def": "Del griego 'katallagē' (cambio de relación, de enemistad a amistad). En Flm 15-17, Pablo relee la huida de Onésimo como "
      },
      {
        "term": "Perdón",
        "def": "Del griego 'charizomai' (conceder graciosamente, perdonar una deuda). En Flm, el perdón se traduce en economía: 'ponlo a"
      },
      {
        "term": "Hermandad",
        "def": "Del griego 'adelphotēs' (fratría, vínculo de hermanos). En Flm 16, Onésimo es 'adelphon agapēton' (hermano amado), 'tant"
      },
      {
        "term": "Esclavo",
        "def": "Del griego 'doulos' (siervo, esclavo). En Flm, Onésimo es 'doulos' de Filemón; Pablo se llama 'doulos' de Cristo (cf. Ro"
      },
      {
        "term": "Cooperador",
        "def": "Del griego 'synergos' (compañero de obra). En Flm 1, Filemón es 'synergos' nuestro; en Flm 24, Epafras, Marcos, Aristarc"
      }
    ],
    "nodos": 25
  },
  "Hebreos": {
    "name": "Hebreos",
    "meta": {
      "book_id": "heb",
      "book_name": "Hebreos",
      "book_abbr": "Heb",
      "testament": "NT",
      "canonical_position": 58,
      "chapters": 13,
      "author_traditional": "Anónimo (Pablo? Apolo? Bernabé?)",
      "date_written": "ca. 60-70 d.C.",
      "place_written": "Italia (He 13:24)",
      "category": "cristo",
      "clusters": 9
    },
    "key_verses": [
      {
        "ref": "1:1-2",
        "text": "Dios, habiendo hablado muchas veces y de muchas maneras en otro tiempo a los padres por los profetas, en estos postreros días nos ha hablado por el Hijo"
      },
      {
        "ref": "1:3",
        "text": "el cual, siendo el resplandor de su gloria, y la imagen misma de su sustancia"
      }
    ],
    "greek_sample": {
      "ref": "1:1-2",
      "greek": "Πολυμερῶς καὶ πολυτρόπως πάλαι ὁ θεὸς λαλήσας τοῖς πατράσιν ἐν τοῖς προφήταις ἐπ' ἐσχάτων τῶν ἡμερῶν τούτων ἐλάλησεν ἡμῖ",
      "translit": "Polymerōs kai polytropōs palai ho theos lalēsas tois patrasin en tois prophētais ep' eschatōn tōn hēmerōn toutōn elalēse"
    },
    "nodos": 104
  },
  "Santiago": {
    "name": "Santiago",
    "meta": {
      "book_id": "sant",
      "book_name": "Santiago",
      "book_abbr": "Stg",
      "testament": "NT",
      "canonical_position": 58,
      "chapters": 5,
      "author_traditional": "Santiago (hermano del Señor)",
      "date_written": "ca. 45-50 d.C.",
      "place_written": "Jerusalén",
      "category": "iglesia",
      "clusters": 5
    },
    "intro": {
      "title": "Santiago",
      "subtitle": "Estructura del mapa · 5 grupos temáticos",
      "summary": "Santiago, hermano del Señor y columna de la iglesia de Jerusalén, escribe a \"las doce tribus en la dispersión\" una de las cartas más tempranas del NT (ca. 45-50 d.C.). Es el \"Proverbios del Nuevo Testamento\": sabiduría práctica, fe viva que produce obras, dominio de la lengua, advertencia contra el favoritismo y la riqueza opresora, paciencia en el sufrimiento, y oración eficaz. Su teología está profundamente marcada por el Sermón del Monte (Mt 5-7) y por la sabiduría sapiencial del AT (Proverbios, Job, Salmos). El célebre debate fe y obras (Stg 2:24) se complementa con Romanos 3:28: Abraham fue justificado por una fe que produce obras, no por una fe muerta. La carta pide una fe íntegra: sin doble ánimo, sin doble lengua, sin acepción de personas.",
      "why_order": "El orden sigue el flujo de la carta. (1) Saludo a las doce tribus, gozo en las pruebas, sabiduría pedida con fe, humilde y rico, corona de vida, tentación vs prueba, don perfecto de lo alto, prontos para oír, hacedores de la palabra, religión pura que ampara viudas y huérfanos (1:1-27). (2) El favoritismo en la asamblea, el rico y el pobre, los herederos del reino, la ley real del amor, la unidad de la ley, la ley de libertad, fe sin obras muerta, los demonios que creen y tiemblan, Abraham justificado por obras al ofrecer a Isaac, Rahab la ramera justificada por sus obras (2:1-26). (3) Los maestros y el mayor juicio, la lengua como freno y timón, la lengua como fuego de la gehena, la contradicción de bendecir y maldecir, ¿quién es sabio?, la sabiduría terrenal-diabólica, la sabiduría de lo alto, los pacificadores que siembran en paz el fruto de justicia (3:1-18). (4) Las guerras y contiendas nacidas del deseo, la amistad con el mundo como adulterio espiritual, la mayor gracia a los humildes, el someteos a Dios y resistid al diablo, el único Legislador y Juez, la vanidad de los planes sin \"si el Señor quiere\", el pecado de omisión, los lamentos a los ricos opresores cuyo salario clama, los engordados para el día de matanza (4:1-5:6). (5) La paciencia del agricultor hasta la parusía, el no quejarse mutuamente, el modelo de los profetas y de Job, el no jurar, la oración en la aflicción y el canto en la alegría, la unción de los ancianos, la confesión mutua, la oración eficaz de Elías, y el encargo final de restaurar al errante (5:7-20)."
    },
    "clusters": [
      "PRUEBAS, SABIDURÍA Y LENGUA · Stg 1:1-27",
      "FE Y OBRAS, FAVORITISMO · Stg 2:1-26",
      "LA LENGUA Y LA SABIDURÍA · Stg 3:1-18",
      "CONFLICTOS, RIQUEZAS, PACIENCIA · Stg 4:1-5:6",
      "ORACIÓN Y RESTAURACIÓN · Stg 5:7-20"
    ],
    "key_verses": [
      {
        "ref": "1:2-3",
        "text": "Hermanos míos, tened por sumo gozo cuando os halléis en diversas pruebas, sabiendo que la prueba de vuestra fe produce paciencia."
      },
      {
        "ref": "1:5-6",
        "text": "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada. Pero pida con fe, no dudando nada; porque el que duda es semejante a la onda del mar, que es arrastrada por el viento y"
      }
    ],
    "greek_sample": {
      "ref": "1:2-3",
      "greek": "πᾶσαν χαρὰν ἡγήσασθε, ἀδελφοί μου, ὅταν πειρασμοῖς περιπέσητε ποικίλοις, γινώσκοντες ὅτι τὸ δοκίμιον ὑμῶν τῆς πίστεως κα",
      "translit": "pasan charan hēgēsasthe, adelphoi mou, hotan peirasmois peripesēte poikilois, ginōskontes hoti to dokimion hymōn tēs pis"
    },
    "glossary_sample": [
      {
        "term": "Prueba",
        "def": "Del griego 'peirasmos'. En Stg 1:2-4, las pruebas refinan la fe como el fuego al oro. Dios prueba para madurar (dokimion"
      },
      {
        "term": "Tentación",
        "def": "Del griego 'peirasmos' (mismo vocablo). En Stg 1:13-15, la tentación nace del propio deseo (epithymia), no de Dios. La c"
      },
      {
        "term": "Sabiduría",
        "def": "Del griego 'sophia'. En Stg 1:5, se pide a Dios que da 'haplōs' (con sencillez). En 3:13-18, se distingue la sabiduría d"
      },
      {
        "term": "Fe",
        "def": "Del griego 'pistis'. En Stg 2, la fe verdadera produce obras; sin obras está muerta (2:17, 26). No contradice Ro 3:28: P"
      },
      {
        "term": "Obras",
        "def": "Del griego 'erga'. En Stg 2, las obras son fruto necesario de la fe viva. Abraham (Gn 22) y Rahab (Jos 2) son los ejempl"
      }
    ],
    "nodos": 50
  },
  "1 Pedro": {
    "name": "1 Pedro",
    "meta": {
      "book_id": "1pe",
      "book_name": "1 Pedro",
      "book_abbr": "1 Pe",
      "testament": "NT",
      "canonical_position": 59,
      "chapters": 5,
      "author_traditional": "Pedro apóstol",
      "date_written": "ca. 62-64 d.C.",
      "place_written": "Roma (\"Babilonia\")",
      "category": "iglesia",
      "clusters": 5
    },
    "intro": {
      "title": "1 Pedro",
      "subtitle": "Estructura del mapa · 5 grupos temáticos",
      "summary": "1 Pedro es una carta circular a los cristianos dispersos en el Asia Menor romano (1:1). Pedro escribe desde \"Babilonia\" (= Roma, 5:13) ca. 62-64 d.C., poco antes de la persecución neroniana. Los ejes teológicos son la esperanza viva nacida de la resurrección (1:3), la santidad del pueblo escogido (1:15-16), el sacerdocio real del Israel renovado (2:9), la sumisión en el orden civil y doméstico (2:13-3:7), el sufrimiento por justicia como participación en Cristo (2:21-25; 4:12-19), el ejemplo del Siervo sufriente de Isaias 53 y la peregrinación de los desterrados. La carta transfiere a la iglesia de origen gentil los títulos del Sinaí y la sostiene con la promesa de una herencia incorruptible reservada en los cielos, mientras el fuego prueba la fe más preciosa que el oro.",
      "why_order": "El orden sigue el flujo de la carta. (1) Pedro abre con el saludo trinitario, la esperanza viva nacida de la resurrección, la herencia incorruptible, la prueba de fe más preciosa que el oro, los profetas que indagaron su propio oráculo, la sobriedad del desterrado, el mandato de santidad del Levítico y la sangre preciosa del Cordero destinado antes de la fundación (1:1-25). (2) La identidad eclesial se despliega en piedras vivas, casa espiritual, sacerdocio real, nación santa, pueblo adquirido; sumisión a las autoridades, honra a todos, sumisión de los siervos y ejemplo del Siervo sufriente que lleva los pecados en el madero (2:1-25). (3) La vida en los hogares mixtos: esposas castas, maridos sabios, bendición por injuria, el Salmo 34 como compás, santificad a Cristo en el corazón, Cristo padeció por los injustos y predicó a los espíritus en prisión (3:1-22). (4) Armarse con la mentalidad de la pasión, vivir según la voluntad de Dios, amor ferviente, hospitalidad, dones como administración de la gracia, no extrañarse del fuego de prueba, gozo en participar de los sufrimientos de Cristo y entrega al fiel Creador (4:1-19). (5) El ruego a los ancianos como co-anciano y testigo, el apacentamiento sin señorío, el Príncipe de los pastores, la sumisión mutua, la humillación bajo la mano de Dios, echar la ansiedad, resistir al diablo, el Dios de toda gracia que perfecciona y la despedida desde Babilonia con beso de amor y paz en Cristo (5:1-14)."
    },
    "clusters": [
      "ESPERANZA VIVA Y SANTIDAD · 1 Pe 1:1-25",
      "PUEBLO ESCOGIDO Y SUMISIÓN · 1 Pe 2:1-25",
      "VIDA SANTA Y SUFRIMIENTO · 1 Pe 3:1-22",
      "VIDA CRISTIANA Y SUFRIMIENTO POR CRISTO · 1 Pe 4:1-19",
      "PASTORES Y GREY, DESPEDIDA · 1 Pe 5:1-14"
    ],
    "key_verses": [
      {
        "ref": "1:3",
        "text": "Bendito el Dios y Padre de nuestro Señor Jesucristo, que según su grande misericordia nos hizo renacer para una esperanza viva, por la resurrección de Jesucristo de los muertos,"
      },
      {
        "ref": "1:15-16",
        "text": "sino, como aquel que os llamó es santo, sed también vosotros santos en toda vuestra manera de vivir; porque escrito está: Sed santos, porque yo soy santo."
      }
    ],
    "greek_sample": {
      "ref": "1:3",
      "greek": "Εὐλογητὸς ὁ θεὸς καὶ πατὴρ τοῦ κυρίου ἡμῶν Ἰησοῦ Χριστοῦ, ὁ κατὰ τὸ πολὺ αὐτοῦ ἔλεος ἀναγεννήσας ἡμᾶς εἰς ἐλπίδα ζῶσαν",
      "translit": "Eulogētos ho theos kai patēr tou kyriou hēmōn Iēsou Christou, ho kata to poly autou eleos anagennēsas hēmas eis elpida z"
    },
    "glossary_sample": [
      {
        "term": "Esperanza",
        "def": "Del griego 'elpis'. En 1 Pe 1:3, la esperanza es 'viva' (zōsan) porque nace de la resurrección. No es optimismo natural "
      },
      {
        "term": "Santidad",
        "def": "Del griego 'hagiōsynē' / 'hagios'. En 1 Pe 1:15-16, Pedro cita Lv 19:2 ('sed santos porque yo soy santo') y transfiere a"
      },
      {
        "term": "Sacerdocio real",
        "def": "Del griego 'basileion hierateuma' (1 Pe 2:9). Cita de Ex 19:5-6. El pueblo cristiano comparte la realeza del Mesías y ej"
      },
      {
        "term": "Sumisión",
        "def": "Del griego 'hypotassō' (ordenarse bajo). En 1 Pe 2:13 (autoridades civiles), 2:18 (amos), 3:1 (esposas), 5:5 (jóvenes a "
      },
      {
        "term": "Sufrimiento",
        "def": "Del griego 'paschō' / 'pathēma'. Tema central de 1 Pedro (1:11; 2:19-23; 3:18; 4:1, 12-19; 5:9-10). El sufrimiento injus"
      }
    ],
    "nodos": 55
  },
  "2 Pedro": {
    "name": "2 Pedro",
    "meta": {
      "book_id": "2pe",
      "book_name": "2 Pedro",
      "book_abbr": "2 Pe",
      "testament": "NT",
      "canonical_position": 60,
      "chapters": 3,
      "author_traditional": "Pedro apóstol",
      "date_written": "ca. 64-68 d.C.",
      "place_written": "Roma (?)",
      "category": "iglesia",
      "clusters": 3
    },
    "intro": {
      "title": "2 Pedro",
      "subtitle": "Estructura del mapa · 3 grupos temáticos",
      "summary": "2 Pedro es el testamento apostólico de Pedro, escrito poco antes de su muerte (1:14-15) ca. 64-68 d.C. La carta articula tres ejes teológicos: el crecimiento cristiano en virtud y conocimiento (cap. 1), con la promesa de ser \"partícipes de la naturaleza divina\" (1:4); la denuncia de falsos maestros libertinos y su segura condenación —paralelo fuerte con Judas— mediante tipos veterotestamentarios como los ángeles caídos, Noé, Lot y Balaam (cap. 2); y la esperanza escatológica del día del Señor frente a los burladores que niegan la parusía, citando el Sal 90:4 (\"mil años como un día\") e Is 65:17 (\"cielos nuevos y tierra nueva\") (cap. 3). La carta cierra con la exhortación a crecer en gracia y conocimiento de nuestro Señor y Salvador Jesucristo (3:18), enmarcando toda la vida cristiana entre el poder divino que llama (1:3) y la gloria que se le rinde ahora y hasta el día de la eternidad.",
      "why_order": "El orden sigue el flujo de la carta. (1) Crecimiento y aseguramiento (1:1-21): saludo apostólico con fe igualmente preciosa, poder divino que provee vida y piedad, partícipes de la naturaleza divina, cadena de ocho virtudes, fructífero en conocimiento, olvido del perdón como ceguera, llamamiento firme con entrada al reino eterno, testamento apostólico ante la inminente partida, testigos oculares de la majestad en el monte santo, palabra profética más segura como lámpara, inspirados por el Espíritu Santo. (2) Falsos maestros (2:1-22): surgimiento de falsos profetas, herejías destructoras, negación del Soberano que los rescató, avaricia y explotación, tres tipos de juicio pasado (ángeles, mundo antiguo, Sodoma) con remanente salvado (Noé, Lot), Dios libra al piadoso y reserva al injusto, atrevimiento contra potestades, Balaam hijo de Beor amó el premio de la maldad, fuentes sin agua y nubes sin lluvia, prometen libertad y son esclavos de corrupción, el perro vuelve a su vómito. (3) Día del Señor y esperanza (3:1-18): segunda carta como recordatorio, burladores escépticos en los postreros días, ignoran la creación y el diluvio, palabra reservada para fuego, \"mil años como un día\" (Sal 90:4), paciencia divina que busca arrepentimiento, día del Señor como ladrón con elementos ardiendo, santa conducta y piedad, cielos nuevos y tierra nueva (Is 65:17) donde mora la justicia, sin mancha e irreprensibles, la paciencia del Señor es salvación y Pablo como Escritura, guardaos del error, creced en gracia y conocimiento con doxología final."
    },
    "clusters": [
      "CRECIMIENTO Y ASEGURAMIENTO · 2 Pe 1:1-21",
      "FALSOS MAESTROS · 2 Pe 2:1-22",
      "DÍA DEL SEÑOR Y ESPERANZA · 2 Pe 3:1-18"
    ],
    "key_verses": [
      {
        "ref": "1:3",
        "text": "Como todas las cosas que pertenecen a la vida y a la piedad nos han sido dadas por su divino poder, mediante el conocimiento de aquel que nos llamó por su gloria y excelencia,"
      },
      {
        "ref": "1:4",
        "text": "mediante las cuales nos han sido dadas preciosas y grandísimas promesas, para que por ellas llegaseis a ser participantes de la naturaleza divina, habiendo huido de la corrupción que hay en el mundo a causa de la concupiscencia."
      }
    ],
    "greek_sample": {
      "ref": "1:3-4",
      "greek": "ὡς πάντα ἡμῖν τῆς θείας δυνάμεως αὐτοῦ τὰ πρὸς ζωὴν καὶ εὐσέβειαν δεδωρημένης, διὰ τῆς ἐπιγνώσεως τοῦ καλέσαντος ἡμᾶς ἰδ",
      "translit": "hōs panta hēmin tēs theias dynameōs autou ta pros zōēn kai eusebeian dedōrēmenēs, dia tēs epignōseōs tou kalesantos hēma"
    },
    "glossary_sample": [
      {
        "term": "Crecimiento",
        "def": "Del griego 'auxanō' (crecer). En 2 Pe 3:18, mandato final: crecer en gracia y conocimiento. El crecimiento cristiano es "
      },
      {
        "term": "Naturaleza divina",
        "def": "Del griego 'theia physis' (2 Pe 1:4). Los creyentes llegan a ser 'partícipes de la naturaleza divina' (theías koinonoí f"
      },
      {
        "term": "Piedad",
        "def": "Del griego 'eusebeia' (devoción reverente). En 2 Pe 1:3,6,7; 3:11. La piedad es vida integramente orientada a Dios: doct"
      },
      {
        "term": "Conocimiento",
        "def": "Del griego 'epignōsis' (conocimiento pleno, relacional). En 2 Pe, es vocablo clave: 1:2,3,8; 2:20; 3:18. No es mera info"
      },
      {
        "term": "Virtud",
        "def": "Del griego 'aretē' (excelencia, valentía heroica). En 2 Pe 1:3,5. En 1:3, es atributo de Cristo que irradia y convoca; e"
      }
    ],
    "nodos": 40
  },
  "1 Juan": {
    "name": "1 Juan",
    "meta": {
      "book_id": "1jn",
      "book_name": "1 Juan",
      "book_abbr": "1 Jn",
      "testament": "NT",
      "canonical_position": 61,
      "chapters": 5,
      "author_traditional": "Juan apóstol",
      "date_written": "ca. 85-95 d.C.",
      "place_written": "Éfeso",
      "category": "iglesia",
      "clusters": 5
    },
    "intro": {
      "title": "1 Juan",
      "subtitle": "Estructura del mapa · 5 grupos temáticos",
      "summary": "1 Juan es la carta universal del anciano Juan a las iglesias de Asia Menor, escrita desde Éfeso ca. 85-95 d.C. Combate la cristología docética y la presunción gnóstica de los \"perfectos\" que rompían la comunión. Tres afirmaciones suyas condensan la teología del libro: \"Dios es luz\" (1:5), \"Dios es amor\" (4:8, 16) y \"éste es el verdadero Dios y la vida eterna\" (5:20). El apóstol escribe para que \"sepáis que tenéis vida eterna\" (5:13). Temas: luz frente a tinieblas, confesión y comunión, abogado y propiciación, mundo y anticristo, unción del Santo, hijos de Dios y semejanza con Cristo, amor fraternal como prueba del nuevo nacimiento, amor perfecto que echa fuera el temor, fe vencedora, seguridad de la salvación, oración según voluntad, guardarse de ídolos. La carta es un manual de pruebas del nuevo nacimiento: doctrinales (confesar a Jesús encarnado), morales (no practicar el pecado) y sociales (amar al hermano).",
      "why_order": "El orden sigue el flujo de la carta. (1) El prólogo y la comunión en la luz: el Verbo tocado, comunión con el Padre y el Hijo, \"Dios es luz\", caminar en tinieblas o luz, confesión del pecado, abogado y propiciación, el mandamiento viejo y nuevo, hijos/padres/jóvenes (1:1-2:14). (2) El mundo, el anticristo y la unción: no amar al mundo, las tres concupiscencias, el mundo pasa, la última hora y los anticristos, salieron de nosotros, la unción del Santo, negar al Hijo, permanecer en la verdad, la unción enseña (2:15-27). (3) Los hijos de Dios y el amor: permanecer para no avergonzarse, \"mirad cuál amor\", seremos semejantes a él, pureza de esperanza, pecado como anomia, Cristo quita el pecado, no puede pecar, amor fraternal, Caín como contraste, odio es muerte, probar los espíritus (2:28-4:6). (4) Dios es amor: amémonos unos a otros, Dios envió a su Hijo en propiciación, quien no ama no conoce a Dios, si nos amamos Dios permanece, testimonio del Espíritu, confesión y morada, día del juicio con confianza, el amor perfecto echa fuera el temor, amemos porque él nos amó primero, no amar al hermano es mentira (4:7-21). (5) La fe vencedora y la seguridad: el que cree es nacido de Dios, la fe vence al mundo, testimonio del agua y la sangre, testimonio de Dios mayor, vida en el Hijo, \"saber que tenéis vida eterna\", oración según voluntad, oración por el hermano que peca, \"sabemos\" tres veces, entendimiento verdadero, guardaos de ídolos (5:1-21)."
    },
    "clusters": [
      "LUZ, CONFESIÓN Y COMUNIÓN · 1 Jn 1:1-2:14",
      "MUNDO, ANTICRISTO Y UNCIÓN · 1 Jn 2:15-27",
      "HIJOS DE DIOS Y AMOR · 1 Jn 2:28-4:6",
      "DIOS ES AMOR · 1 Jn 4:7-21",
      "FE VENCEDORA Y SEGURIDAD · 1 Jn 5:1-21"
    ],
    "key_verses": [
      {
        "ref": "1:5",
        "text": "Este es el mensaje que hemos oído de él, y os anunciamos: Dios es luz, y no hay ningunas tinieblas en él."
      },
      {
        "ref": "1:9",
        "text": "Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad."
      }
    ],
    "greek_sample": {
      "ref": "1:1",
      "greek": "Ὃ ἦν ἀπ’ ἀρχῆς, ὃ ἀκηκόαμεν, ὃ ἑωράκαμεν τοῖς ὀφθαλμοῖς ἡμῶν, ὃ ἐθεασάμεθα καὶ αἱ χεῖρες ἡμῶν ἐψηλάφησαν, περὶ τοῦ λόγου",
      "translit": "Ho ēn ap’ archēs, ho akēkoamen, ho heōrakamen tois ophthalmois hēmōn, ho etheasametha kai hai cheires hēmōn epsēlaphēsan"
    },
    "glossary_sample": [
      {
        "term": "Comunión",
        "def": "Del griego 'koinōnia' (participación, socia, comunión). En 1 Jn 1:3, la comunión con el Padre y el Hijo fundamenta la co"
      },
      {
        "term": "Luz",
        "def": "Del griego 'phōs' (luz, brillo). En 1 Jn 1:5, 'Dios es luz' es la primera gran afirmación ontológica de la carta. La luz"
      },
      {
        "term": "Tinieblas",
        "def": "Del griego 'skotia' (oscuridad moral y espiritual). En 1 Jn 1:5-6, las tinieblas son incompatibles con Dios y con la com"
      },
      {
        "term": "Verdad",
        "def": "Del griego 'alētheia' (verdad, realidad manifiesta). En 1 Jn, la verdad es objetiva (la palabra apostólica) y subjetiva "
      },
      {
        "term": "Mentira",
        "def": "Del griego 'pseudos' (mentira, falsedad). En 1 Jn 1:6, 10; 2:4, 21-22, la mentira es existencial (decir comunión sin viv"
      }
    ],
    "nodos": 50
  },
  "2 Juan": {
    "name": "2 Juan",
    "meta": {
      "book_id": "2jn",
      "book_name": "2 Juan",
      "book_abbr": "2 Jn",
      "testament": "NT",
      "canonical_position": 62,
      "chapters": 1,
      "author_traditional": "Juan apóstol",
      "date_written": "ca. 85-95 d.C.",
      "place_written": "Éfeso",
      "category": "iglesia",
      "clusters": 2
    },
    "intro": {
      "title": "2 Juan",
      "subtitle": "Estructura del mapa · 2 grupos temáticos",
      "summary": "2 Juan es la breve carta del anciano Juan a la \"señora elegida y a sus hijos\" (probablemente una iglesia local y sus miembros), escrita desde Éfeso ca. 85-95 d.C. en la misma coyuntura histórica de 1 Juan. Combate a los \"engañadores\" que no confiesan a Jesucristo venido en carne (v.7). Temas: la verdad que permanece en nosotros, el amor fraternal como mandamiento antiguo-nuevo, la encarnadura mutua de verdad y amor, la advertencia contra el anticristo, el no recibir en casa al falso maestro, la doctrina de Cristo como límite de la hospitalidad. La carta articula un equilibrio tenso: el amor es condición del testimonio, pero la verdad doctrinal es condición del amor. La verdad sin amor se vuelve ortodoxia árida; el amor sin verdad se vuelve sentimentalismo cómplice. Lutero vio en esta breve epístola \"el evangelio en miniatura\": verdad, amor, advertencia y comunión.",
      "why_order": "El orden sigue el flujo de la carta. (1) El anciano saluda a la señora elegida y a sus hijos con amor en la verdad; declara la verdad que permanece y bendice con gracia, misericordia y paz \"en verdad y en amor\"; se goza de que algunos hijos anden en la verdad; ruega que se amen unos a otros conforme al mandamiento antiguo del Padre, definiendo el amor como andar en sus mandamientos (vv.1-6). (2) La advertencia: muchos engañores no confiesan a Jesús venido en carne y son anticristo; guardaos para no perder la recompensa; quien no persevera en la doctrina de Cristo no tiene al Padre; no recibáis al hereje en casa ni le saludéis, pues saludarle es participar en sus malas obras; el anciano espera visitar pronto a la comunidad para hablar cara a cara y completar el gozo; cierra con saludos de los hijos de la hermana elegida (vv.7-13)."
    },
    "clusters": [
      "VERDAD, AMOR Y MANDAMIENTO · 2 Jn 1-6",
      "ENGAÑADORES Y ADVERTENCIA · 2 Jn 7-13"
    ],
    "key_verses": [
      {
        "ref": "1:4",
        "text": "Mucho me regocijé porque he hallado a algunos de tus hijos andando en la verdad, conforme al mandamiento que recibimos del Padre."
      },
      {
        "ref": "1:6",
        "text": "Y este es el amor, que andemos según sus mandamientos. Este es el mandamiento, como habéis oído desde el principio, para que andéis en él."
      }
    ],
    "greek_sample": {
      "ref": "1:4",
      "greek": "ἐχάρην λίαν ὅτι εὕρηκα ἐκ τῶν τέκνων σου περιπατοῦντας ἐν ἀληθείᾳ, καθὼς ἐντολὴν ἐλάβομεν παρὰ τοῦ πατρός",
      "translit": "echarēn lian hoti heureka ek tōn teknōn sou peripatountas en alētheia, kathōs entolēn elabomen para tou patros"
    },
    "glossary_sample": [
      {
        "term": "Anciano",
        "def": "Del griego 'presbyteros' (mayor, anciano). En 2 Jn 1 y 3 Jn 1, Juan se autodesigna 'ho presbyteros' como título de autor"
      },
      {
        "term": "Señora elegida",
        "def": "Del griego 'eklektē kyria' (señora elegida). En 2 Jn 1, la destinataria es probablemente una iglesia local personificada"
      },
      {
        "term": "Verdad",
        "def": "Del griego 'alētheia' (verdad, realidad manifiesta). En 2 Jn, la verdad es posesión permanente (v.2), contexto de gracia"
      },
      {
        "term": "Amor",
        "def": "Del griego 'agapē' (amor oblativo, elección del bien del otro). En 2 Jn, el amor 'en la verdad' (v.1) se define como 'an"
      },
      {
        "term": "Mandamiento",
        "def": "Del griego 'entolē' (orden, mandato). En 2 Jn, el mandamiento es 'antiguo' (recibido desde el principio) y a la vez 'nue"
      }
    ],
    "nodos": 15
  },
  "3 Juan": {
    "name": "3 Juan",
    "meta": {
      "book_id": "3jn",
      "book_name": "3 Juan",
      "book_abbr": "3 Jn",
      "testament": "NT",
      "canonical_position": 63,
      "chapters": 1,
      "author_traditional": "Juan apóstol",
      "date_written": "ca. 85-95 d.C.",
      "place_written": "Éfeso",
      "category": "iglesia",
      "clusters": 2
    },
    "intro": {
      "title": "3 Juan",
      "subtitle": "Estructura del mapa · 2 grupos temáticos",
      "summary": "3 Juan es la carta más personal del corpus johannino: el anciano Juan escribe desde Éfeso ca. 85-95 d.C. a Gayo, amigo personal, alabando su fidelidad y hospitalidad hacia los misioneros itinerantes de la iglesia (vv.1-8). La carta confronta a Diótrefes, líder local que \"ama el primer lugar\" y rechaza la autoridad apostólica, excomulga a los que reciben a los hermanos y habla mal de los ancianos (vv.9-10). Recomienda a Demetrio, portador de la carta, cuyo testimonio es atestiguado por todos y por la verdad misma (v.12). Temas: la hospitalidad cristiana como virtud misionera, la fidelidad del creyente en lo poco y en lo mucho, el buen testimonio como credencial eclesial, la crítica del autoritarismo clerical (Diótrefes), la sucesión apostólica-carismática frente a la jerárquica, y la comunión inter-eclesial por carta y visita. La carta cierra con la esperanza de visitarse \"boca a boca\" (v.14).",
      "why_order": "El orden sigue el flujo de la carta. (1) El anciano saluda a Gayo el amado, desea salud y prosperidad según la prosperidad del alma, se goza por el testimonio de su fidelidad, declara que \"no hay mayor gozo que oír que mis hijos andan en la verdad\", alaba su hospitalidad hacia hermanos y extraños, recuerda que los misioneros partieron por el Nombre sin tomar de los gentiles y exhorta a recibirlos para cooperar con la verdad (vv.1-8). (2) La advertencia contra Diótrefes, que ama el primer lugar y no recibe al anciano; sus obras malas: parloteo, excomunión; la exhortación a no imitar lo malo sino lo bueno; la recomendación de Demetrio con triple testimonio; la promesa de visita próxima \"cara a cara\"; la bendición final de paz y saludos personalizados a los amigos por sus nombres (vv.9-15)."
    },
    "clusters": [
      "GAYO: FIDELIDAD Y HOSPITALIDAD · 3 Jn 1-8",
      "DIÓTREFES Y DEMETRIO · 3 Jn 9-15"
    ],
    "key_verses": [
      {
        "ref": "1:2",
        "text": "Amado, yo deseo que tú seas prosperado en todas las cosas, y que tengas salud, así como prospera tu alma."
      },
      {
        "ref": "1:4",
        "text": "No tengo yo mayor gozo que este, el oír que mis hijos andan en la verdad."
      }
    ],
    "greek_sample": {
      "ref": "1:2",
      "greek": "Ἀγαπητέ, περὶ πάντων εὔχομαί σε εὐοδοῦσθαι καὶ ὑγιαίνειν, καθὼς εὐοδοῦταί σου ἡ ψυχή",
      "translit": "Agapēte, peri pantōn euchomai se euodousthai kai hygiainein, kathōs euodoutai sou hē psychē"
    },
    "glossary_sample": [
      {
        "term": "Gayo",
        "def": "Nombre latino común (Gaius). En 3 Jn 1, destinatario de la carta, amigo personal del anciano, alabado por su fidelidad y"
      },
      {
        "term": "Diótrefes",
        "def": "Nombre griego (Diotrephes = nutrido por Zeus). En 3 Jn 9-10, líder local que ama el primer lugar (philoprōteuōn), no rec"
      },
      {
        "term": "Demetrio",
        "def": "Nombre griego (Dēmētrios = consagrado a Deméter). En 3 Jn 12, portador de la carta, con triple testimonio: de todos, de "
      },
      {
        "term": "Hospitalidad",
        "def": "Del griego 'philoxenia' (amor al extranjero). En 3 Jn 5-8, Gayo practica la hospitalidad hacia hermanos y extraños (misi"
      },
      {
        "term": "Fidelidad",
        "def": "Del griego 'pistis' (fe, fidelidad, confiabilidad). En 3 Jn 5, 'piston poieis' (haces con fidelidad). La fidelidad crist"
      }
    ],
    "nodos": 15
  },
  "Judas": {
    "name": "Judas",
    "meta": {
      "book_id": "jud",
      "book_name": "Judas",
      "book_abbr": "Jud",
      "testament": "NT",
      "canonical_position": 64,
      "chapters": 1,
      "author_traditional": "Judas (hermano del Señor)",
      "date_written": "ca. 65-80 d.C.",
      "place_written": "desconocido",
      "category": "iglesia",
      "clusters": 3
    },
    "intro": {
      "title": "Judas",
      "subtitle": "Estructura del mapa · 3 grupos temáticos",
      "summary": "Judas es la breve carta del hermano de Jesús (cf. Mt 13:55; Mc 6:3) y de Jacobo, escrita ca. 65-80 d.C. a una iglesia amenazada por falsos maestros libertinos que transformaban la gracia de Dios en licencia para la impiedad (v.4). Temas: la contienda (agon) por la fe una vez entregada a los santos, los tres ejemplos del AT (pueblo de Israel en el desierto, ángeles caídos, Sodoma y Gomorra), la polémica contra los falsos maestros con cinco metáforas (manchas en ágapes, nubes sin agua, árboles sin fruto, olas turbulentas, estrellas errantes), el testimonio de Enoc sobre el juicio, la triple advertencia ética (Caín, Balaam, Coré), el recordatorio apostólico de los burladores escatológicos, las cuatro exhortaciones pastorales (edificar, orar, conservar, esperar) y la gran doxología final al único Dios Salvador. La carta usa literatura apocalíptica intertestamentaria (1 Enoc, Asunción de Moisés) como ilustración pero mantiene la ortodoxia del AT y de la fe apostólica. Clausura con una de las doxologías más sublimes del NT (vv.24-25).",
      "why_order": "El orden sigue el flujo de la carta. (1) Saludo trinitario (misericordia, paz, amor), propósito cambiado por la urgencia: contender por la fe una vez entregada; infiltración de impíos que convierten la gracia en libertinaje; tres ejemplos del AT (Israel incrédulo destruido, ángeles caídos encadenados, Sodoma y Gomorra ardiendo) como advertencia universal (vv.1-7). (2) La polémica contra los falsos: soñadores que mancillan la carne, rechazan señorío, blasfeman de las glorias; contraste con la humildad de Miguel ante el diablo; blasfeman lo que ignoran; triple maldición (camino de Caín, error de Balaam, contradicción de Coré); cinco metáforas de esterilidad (manchas, nubes, árboles, olas, estrellas); testimonio de Enoc sobre el juicio escatológico; retrato verbal de los impíos (murmuradores, aduladores) (vv.8-16). (3) Amonestación pastoral: recordatorio de las palabras apostólicas sobre los burladores; cuatro exhortaciones (edificaros en fe santísima, orar en Espíritu Santo, conservaos en amor de Dios, esperad misericordia de Cristo); pastoral diferenciada para los que dudan, los próximos a caer y los enredados; doxología final al único Dios Salvador que guarda sin caída y presenta sin mancha (vv.17-25)."
    },
    "clusters": [
      "LLAMADO A CONTENDER POR LA FE · Jud 1-7",
      "FALSOS MAESTROS Y EJEMPLOS · Jud 8-16",
      "AMONESTACIÓN Y DOXOLOGÍA · Jud 17-25"
    ],
    "key_verses": [
      {
        "ref": "1:3",
        "text": "Amados, por la gran solicitud que tenía de escribiros acerca de nuestra común salvación, me ha sido necesario escribiros exhortándoos que contendáis ardientemente por la fe que ha sido una vez dada a los santos."
      },
      {
        "ref": "1:4",
        "text": "Porque algunos hombres han entrado encubiertamente, los que desde antes habían sido destinados para esta condenación, hombres impíos, que convierten en libertinaje la gracia de nuestro Dios, y niegan a Dios el único soberano, y a nuestro Señor Jesucr"
      }
    ],
    "greek_sample": {
      "ref": "1:3",
      "greek": "ἀγωνίζεσθαι περὶ τῆς ἅπαξ παραδοθείσῃ τοῖς ἁγίοις πίστει",
      "translit": "agōnizesthai peri tēs hapax paradotheisēs tois hagiois pistei"
    },
    "glossary_sample": [
      {
        "term": "Fe",
        "def": "Del griego 'pistis' (fe, confianza, contenido creído). En Jud 3, la fe 'una vez entregada a los santos' (hapax) es el de"
      },
      {
        "term": "Contienda",
        "def": "Del griego 'agōn' (lucha, combate, certamen) y 'agōnizomai' (contender). En Jud 3, 'contender ardientemente por la fe' e"
      },
      {
        "term": "Apostasía",
        "def": "Del griego 'apostasia' (abandono, defección) y 'aphistēmi' (apartarse). En Jud, la apostasía es abandono de la fe por la"
      },
      {
        "term": "Misericordia",
        "def": "Del griego 'eleos' (compasión, misericordia) y 'eleeō' (tener misericordia). En Jud, la misericordia es don divino (v.21"
      },
      {
        "term": "Doxología",
        "def": "Del griego 'doxologia' (palabra de gloria). En Jud 24-25, la doxología culminante al 'único y sabio Dios, nuestro Salvad"
      }
    ],
    "nodos": 25
  },
  "Apocalipsis": {
    "name": "Apocalipsis",
    "meta": {
      "book_id": "apo",
      "book_name": "Apocalipsis",
      "book_abbr": "Apoc",
      "testament": "NT",
      "canonical_position": 66,
      "chapters": 22,
      "author_traditional": "Juan apóstol",
      "date_written": "ca. 90-95 d.C.",
      "place_written": "Patmos",
      "category": "esperanza",
      "clusters": 7
    },
    "intro": {
      "title": "Apocalipsis",
      "subtitle": "Estructura del mapa · 7 grupos temáticos",
      "summary": "Apocalipsis es la revelación de Jesucristo que Dios le dio para mostrar a sus siervos lo que debe suceder pronto (1:1). Juan, desterrado en Patmos por la palabra de Dios y el testimonio de Jesús, recibe visiones que recodifican el Antiguo Testamento (Daniel, Ezequiel, Isaías, Éxodo, Salmos) para sostener a una iglesia perseguida bajo el poder imperial romano. Cristo se presenta como el Hijo del Hombre entronizado entre los siete candeleros (1:13-20) y dirige siete cartas a las iglesias de Asia (1-3). El trono de Dios y el Cordero inmolado ocupan el centro del cosmos (4-5): la cruz es ya el lugar de la soberanía. Los siete sellos, las siete trompetas y las siete copas despliegan el juicio parcial y progresivo sobre una humanidad impenitente (6-16). La mujer, el dragón y las dos bestias dramatizan el conflicto entre la iglesia y el imperio idolátrico (12-14). La caída de Babilonia y las bodas del Cordero celebran la derrota de la ramera y el advenimiento de la esposa (17-19). El jinete del caballo blanco, el milenio, el juicio del gran trono blanco y los cielos nuevos y tierra nueva consuman el triunfo del Cordero (19-22). La esperanza cristiana no es evasión sino liturgia: \"el Cordero los vencerá, porque él es Señor de señores y Rey de reyes; y los que están con él son llamados y elegidos y fieles\" (17:14).",
      "why_order": "El orden sigue el flujo del libro. (1) Introducción y siete cartas: la revelación de Jesucristo, la visión del Hijo del Hombre entre los candeleros y las cartas a Éfeso, Esmirna, Pérgamo, Tiatira, Sardis, Filadelfia y Laodicea (1:1-3:22). (2) Trono y Cordero: la puerta abierta en el cielo, los veinticuatro ancianos, los cuatro seres vivientes, el rollo con siete sellos, el León de Judá que es Cordero inmolado, el cántico nuevo y la doxología universal (4:1-5:14). (3) Sellos y trompetas: los cuatro jinetes, las almas bajo el altar, el temblor cósmico del sexto sello, los 144.000 sellados, la gran multitud vestida de blanco, el silencio del séptimo sello y las seis primeras trompetas (6:1-11:19). (4) Mujer, dragón y bestias: la mujer vestida del sol, la guerra de Miguel en el cielo, el dragón que persigue a la simiente, la bestia del mar, la bestia de la tierra con la marca 666, el Cordero en Sión con los 144.000 y la doble cosecha (12:1-14:20). (5) Copas y Babilonia: el cántico de Moisés y del Cordero, las siete copas de la ira, Armagedón, el \"consumado es\", la gran ramera, la caída de Babilonia y el aleluya con las bodas del Cordero (15:1-19:10). (6) Victoria y milenio: el jinete del caballo blanco, la bestia y el falso profeta al lago de fuego, el dragón atado, la primera resurrección, Gog y Magog, y el juicio del gran trono blanco (19:11-20:15). (7) Cielo nuevo: la novia que desciende, la nueva Jerusalén, Dios que habita con los suyos, el río de agua de vida, el \"vengo pronto\", el Alfa y Omega y la gracia final del Señor Jesús (21:1-22:21)."
    },
    "clusters": [
      "INTRODUCCIÓN Y SIETE CARTAS · Apoc 1-3",
      "TRONO Y CORDERO · Apoc 4-5",
      "SELLOS Y TROMPETAS · Apoc 6-11",
      "MUJER, DRAGÓN Y BESTIAS · Apoc 12-14",
      "COPAS Y BABILONIA · Apoc 15-19",
      "VICTORIA Y MILENIO · Apoc 19-20",
      "CIELO NUEVO Y TIERRA NUEVA · Apoc 21-22"
    ],
    "key_verses": [
      {
        "ref": "1:8",
        "text": "Yo soy el Alfa y la Omega, principio y fin, dice el Señor, el que es y que era y que ha de venir, el Todopoderoso."
      },
      {
        "ref": "3:20",
        "text": "He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo."
      }
    ],
    "greek_sample": {
      "ref": "1:1",
      "greek": "Ἀποκάλυψις Ἰησοῦ Χριστοῦ, ἣν ἔδωκεν αὐτῷ ὁ θεὸς δεῖξαι τοῖς δούλοις αὐτοῦ, ἃ δεῖ γενέσθαι ἐν τάχει, καὶ ἐσήμανεν ἀποστεί",
      "translit": "Apokalypsis Iēsou Christou, hēn edōken autō ho theos deixai tois doulois autou, ha dei genesthai en tachei, kai esēmanen"
    },
    "glossary_sample": [
      {
        "term": "Apocalipsis",
        "def": "Del griego 'apokalypsis' (desvelamiento, revelación). En Apoc 1:1 da título y género al libro: no es código secreto sino"
      },
      {
        "term": "Cordero",
        "def": "Del griego 'arnion' (corderito). Usado 29 veces en el Apocalipsis para Cristo, sólo una vez en el resto del NT (Jn 21:15"
      },
      {
        "term": "Trono",
        "def": "Del griego 'thronos'. Aparece 47 veces en el Apocalipsis. El trono de Dios (4:2) es el centro cósmico desde el que se ju"
      },
      {
        "term": "Bestia",
        "def": "Del griego 'thērion' (bestia, animal salvaje). En Apoc 13, dos bestias (mar y tierra) representan el poder imperial idol"
      },
      {
        "term": "Dragón",
        "def": "Del griego 'drakōn'. En Apoc 12:3-17, el dragón rojo de siete cabezas es identificado con 'la serpiente antigua, que es "
      }
    ],
    "nodos": 50
  }
};
