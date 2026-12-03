// Datos de Apocalipsis

const BOOK_ID = 'apo';

window.BOOK_META = {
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
};

const NODES = [
  { id:'ap1', x:80, y:80, cat:'esperanza', title:'Apocalipsis de Jesucristo', ref:'Apoc 1:1-3', verses:[{ref:'Apoc 1:1',text:'La revelación de Jesucristo, que Dios le dio, para manifestar a sus siervos las cosas que deben suceder pronto; y la declaró enviándola por medio de su ángel a su siervo Juan,'},{ref:'Dn 2:28-29',text:'Pero hay un Dios en los cielos, el cual revela los misterios, y él ha hecho saber al rey Nabucodonosor lo que ha de acontecer en los postreros días.'},{ref:'1 Pe 1:10-11',text:'Los profetas que profetizaron de la gracia destinada a vosotros, han inquirido y diligentemente buscado, escudriñando qué persona y qué tiempo indicaba el Espíritu de Cristo que estaba en ellos.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIVAC)',text:'El primer vocablo del libro, "apokalypsis" (revelación, desvelamiento), marca su género: no es código secreto sino descorre del velo sobre los designios de Dios en Cristo. La cadena de transmisión (Dios → Cristo → ángel → Juan → siervos) subraya la iniciativa divina y la fidelidad del mediador. "Debe suceder pronto" no es cronología sino urgencia teológica: el tiempo de la iglesia es siempre tiempo escatológico. La bienaventuranza inaugural hace del lector-orante un participante litúrgico.'} },
  { id:'ap2', x:310, y:80, cat:'cristo', title:'Visión del Hijo del Hombre', ref:'Apoc 1:9-20', verses:[{ref:'Apoc 1:17-18',text:'Cuando le vi, caí como muerto a sus pies. Y él puso su diestra sobre mí, diciendo: No temas; yo soy el primero y el último; y el que vivo, y estuve muerto; mas he aquí que vivo por los siglos de los siglos, amén. Y tengo las llaves de la muerte y del Hades.'},{ref:'Dn 7:13-14',text:'Miraba yo en la visión de la noche, y he aquí con las nubes del cielo venía uno como un hijo de hombre, que vino hasta el Anciano de días, y le hicieron acercarse delante de él. Y le fue dado dominio, gloria y reino.'},{ref:'Mt 17:2',text:'Y se transfiguró delante de ellos, y resplandeció su rostro como el sol, y sus vestidos se hicieron blancos como la luz.'}], comment:{author:'Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation',text:'Juan recibe en Patmos, "en el Espíritu en el día del Señor", una cristofanía que entrelaza Daniel 7 y Daniel 10 con el siervo del Señor. Cristo se presenta con los atributos divinos del Anciano de días: "primero y último", "el que vivo". La voz "como trompeta" y los siete candeleros identifican a Jesús como YHWH entronizado en medio de su iglesia. El "no temas" es la palabra de Resurrección: la cruz ("estuve muerto") es ya cosa vencida; "vivo por los siglos" sostiene a los mártires.'} },
  { id:'ap3', x:540, y:80, cat:'iglesia', title:'Carta a Éfeso: amor primero', ref:'Apoc 2:1-7', verses:[{ref:'Apoc 2:4',text:'Pero tengo contra ti, que has dejado tu primer amor.'},{ref:'Jer 2:2',text:'Voy y te recuerdo la benignidad de tu juventud, el amor de tu desposorio, cuando andabas en pos de mí en el desierto, en tierra no sembrada.'},{ref:'Lc 15:17-18',text:'Volviendo en sí, dijo: ¡Cuántos jornaleros en casa de mi padre tienen abundancia de pan, y yo aquí perezco de hambre! Me levantaré e iré a mi padre.'}], comment:{author:'Síntesis basada en Ian Paul · Revelation (TNTC)',text:'Éfeso combina ortodoxia y trabajo incansable, pero ha perdido el "primer amor", la erótica del desposorio juvenil de Jeremías 2. El árbol de la vida en el paraíso de Dios prometido al vencedor (2:7) remite a Génesis 2-3: recuperar el amor es reentrar al Edén. La ortodoxia sin adoración es naufragio: la iglesia puede defender la verdad y abandonar al Amado. El arrepentimiento es retorno a las "primeras obras", no nostalgia sentimental.'} },
  { id:'ap4', x:770, y:80, cat:'iglesia', title:'Esmirna: fiel hasta muerte', ref:'Apoc 2:8-11', verses:[{ref:'Apoc 2:10',text:'No temas en nada lo que vas a padecer. He aquí, el diablo echará a algunos de vosotros en la cárcel, para que seáis probados, y tendréis tribulación por diez días. Sé fiel hasta la muerte, y yo te daré la corona de la vida.'},{ref:'Dn 3:17-18',text:'He aquí nuestro Dios a quien servimos puede librarnos del horno de fuego ardiendo; y de tu mano, oh rey, nos librará. Y si no, sepas, oh rey, que no serviremos a tus dioses.'},{ref:'Mt 10:22',text:'Y seréis aborrecidos por todos por causa de mi nombre; mas el que persevere hasta el fin, éste será salvo.'}], comment:{author:'Síntesis basada en William Barclay · The Revelation of John (DSB)',text:'Esmirna, "la corona de Asia", recibe la promesa de "la corona de la vida". El juego coronal subvierte la gloria cívica: la corona de mártires supera a la de atletas y emperadores. Los "diez días" de tribulación evocan a Daniel y sus amigos probados por el rey. La pobreza material de la iglesia contrasta con su riqueza ante Dios. "Fiel hasta la muerte" es eco del siervo sufriente: el martirio no es fracaso sino coronación.'} },
  { id:'ap5', x:80, y:200, cat:'iglesia', title:'Pérgamo: doctrina de Balaam', ref:'Apoc 2:12-17', verses:[{ref:'Apoc 2:14',text:'Pero tengo unas pocas cosas contra ti: que tienes ahí a los que retienen la doctrina de Balaam, que enseñaba a Balac a poner tropiezo ante los hijos de Israel, a comer de cosas sacrificiadas a los ídolos, y a cometer fornicación.'},{ref:'Nm 25:1-2',text:'Moraba Israel en Sitim, y el pueblo empezó a fornicar con las hijas de Moab, las cuales invitaron al pueblo a los sacrificios de sus dioses.'},{ref:'2 Pe 2:15',text:'Han dejado el camino recto, y se han extraviado siguiendo el camino de Balaam hijo de Beor, el cual amó el premio de la maldad.'}], comment:{author:'Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)',text:'Pérgamo, "donde está el trono de Satanás", alberga la sede del culto imperial y de Asclepio (la serpiente). La doctrina de Balaam es el sincretismo que reconcilia la fe con la idolatría pública. Compartir la mesa idolátra es fornicación espiritual: la verdad no se negocia con el poder. El maná escondido y la piedrecilla blanca con nombre nuevo son promesas de identidad íntima que el imperio no puede otorgar ni arrebatar.'} },
  { id:'ap6', x:310, y:200, cat:'iglesia', title:'Tiatira: Jezabel y tolerancia', ref:'Apoc 2:18-29', verses:[{ref:'Apoc 2:20',text:'Pero tengo unas pocas cosas contra ti: que toleras que esa mujer Jezabel, que se dice profetisa, enseñe y seduzca a mis siervos a fornicar y a comer cosas sacrificiadas a los ídolos.'},{ref:'1 R 16:31',text:'Le sucedió en el reinado Omri, rey de Israel, en Samaria seis años; y reinó Ahab su hijo por veintidós años. Y aconteció que tomó por mujer a Jezabel, hija de Etbaal rey de los sidonios, y fue y sirvió a Baal, y lo adoró.'},{ref:'1 Co 5:6-7',text:'No es buena vuestra jactancia. ¿No sabéis que un poco de levadura leuda toda la masa? Limpiaos, pues, de la vieja levadura, para que seáis nueva masa, sin levadura como sois.'}], comment:{author:'Síntesis basada en Stephen Smalley · The Revelation to John (IVP)',text:'Tiatira recibe la carta más extensa. La "Jezabel" profetisa encarna el falso carisma que acomoda el evangelio a las cofradías paganas de los gremios. Los "ojos como llama de fuego" del Hijo de Dios penetran la apariencia. La tolerancia pastoral que permite la seducción no es amor sino cobardía. A los vencedores se les da autoridad sobre las naciones (Sal 2:9): la iglesia fiel ya participa del reinado del Mesías en medio de la corrupción.'} },
  { id:'ap7', x:540, y:200, cat:'iglesia', title:'Sardis: nombre que vives', ref:'Apoc 3:1-6', verses:[{ref:'Apoc 3:1',text:'Y escribe al ángel de la iglesia en Sardis: El que tiene los siete Espíritus de Dios, y las siete estrellas, dice esto: Yo conozco tus obras, que tienes nombre de que vives, y estás muerto.'},{ref:'Is 29:13',text:'Dice, pues, el Señor: Porque este pueblo se acercó con su boca, y con sus labios me honra, pero su corazón está lejos de mí, y su temor de mí fue enseñado por mandamiento de hombres.'},{ref:'2 Ti 3:5',text:'Que tendrán apariencia de piedad, pero negarán la eficacia de ella; a éstos evita.'}], comment:{author:'Síntesis basada en Craig Koester · Revelation (AYB)',text:'Sardis, ciudad dos veces tomada por la falsa confianza en sus murallas, es imagen de la iglesia de reputación viva y realidad muerta. El "nombre" (onoma) sin obras es el epitafio anticipado. Los "siete Espíritus" de Cristo comunican vida divina que la religión mortuoria no puede fabricar. Las "pocas personas en Sardis que no han manchado sus vestiduras" muestran que el remanente fiel precede al avivamiento. Vestiduras blancas y nombre confesado ante el Padre son la inversa del epitafio.'} },
  { id:'ap8', x:770, y:200, cat:'iglesia', title:'Filadelfia y Laodicea', ref:'Apoc 3:7-22', verses:[{ref:'Apoc 3:20',text:'He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.'},{ref:'Is 22:22',text:'Y pondré la llave de la casa de David sobre su hombro; y abrirá, y nadie cerrará; cerrará, y nadie abrirá.'},{ref:'Jn 10:9',text:'Yo soy la puerta; el que por mí entrare, será salvo; y entrará, y saldrá, y hallará pastos.'}], comment:{author:'Síntesis basada en Eugene Peterson · Reversed Thunder',text:'Filadelfia, ciudad de "puerta abierta" misionera, recibe del Santo Veraz la "llave de David" isaiana. La puerta abierta por Cristo nadie la cierra, y la puerta del corazón que se abre a Cristo recibe al Señor que cena. Laodicea, por contraste, es la iglesia tibia que se engaña con riqueza material y pobreza espiritual. El oro refinado en fuego, las vestiduras blancas y el colirio son dones que el Consejero compra. La cena escatológica exige abrir la puerta: la conversión es respuesta al golpe de Cristo.'} },
  { id:'ap9', x:1080, y:80, cat:'pacto', title:'Trono en el cielo', ref:'Apoc 4:1-11', verses:[{ref:'Apoc 4:8',text:'Y los cuatro seres vivientes tenían cada uno seis alas, y alrededor y por dentro estaban llenos de ojos; y no cesaban día y noche diciendo: Santo, santo, santo, Señor Dios Todopoderoso, el que era, el que es, y el que ha de venir.'},{ref:'Is 6:1-3',text:'El año que murió el rey Uzías vi yo al Señor sentado sobre un trono alto y sublime, y sus faldas llenaban el templo. Y el uno al otro daba voces, diciendo: Santo, santo, santo, Jehová de los ejércitos; toda la tierra está llena de su gloria.'},{ref:'Heb 8:1',text:'Ahora bien, el punto principal de lo que venimos diciendo es que tenemos tal sumo sacerdote, el cual se sentó a la diestra del trono de la Majestad en los cielos,'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIGTC)',text:'La visión del trono cita literalmente a Isaías 6 y Ezequiel 1 para afirmar la soberanía de Dios cuando la iglesia sufre bajo Domiciano. El "Santo, santo, santo" del trisagio iseano ahora resuena "día y noche", sin pausa. Los veinticuatro ancianos y los cuatro seres vivientes forman la liturgia cósmica. La respuesta a la opresión imperial no es rebelión sino adoración: el trono de Dios es el único trono verdadero, y todo poder terreno se juzga desde allí.'} },
  { id:'ap10', x:1310, y:80, cat:'pacto', title:'Veinticuatro ancianos', ref:'Apoc 4:4,10-11', verses:[{ref:'Apoc 4:10-11',text:'Los veinticuatro ancianos se postran delante del que está sentado en el trono, y adoran al que vive por los siglos de los siglos, y echan sus coronas delante del trono, diciendo: Señor, digno eres de recibir la gloria y la honra y el poder; porque tú creaste todas las cosas, y por tu voluntad existen y fueron creadas.'},{ref:'1 Cr 24:4',text:'Y de los hijos de Eleazar había más varones principales que de los hijos de Itamar; y los dividieron así: de los hijos de Eleazar, dieciséis cabezas de casas paternas; y de los hijos de Itamar, por sus casas paternas, ocho.'},{ref:'Heb 12:22-23',text:'Sino que os habéis acercado al monte de Sion, a la ciudad del Dios vivo, Jerusalén la celestial, a la compañía de muchos millares de ángeles, a la congregación e iglesia de los primogénitos que están inscritos en los cielos.'}], comment:{author:'Síntesis basada en David Aune · Revelation (WBC)',text:'Los veinticuatro ancianos representan al pueblo de Dios en su doble configuración: las doce tribus y los doce apóstoles, la Israel escatológica y la iglesia. Echan sus coronas porque ningún honor creado puede competir con el Creador. El cántico de los ancianos (4:11) es confesión creacional: la adoración es respuesta a la.creatorialidad divina. La iglesia terrena se une a la celestial cuando confiesa que toda autoridad derivada se rinde ante el trono.'} },
  { id:'ap11', x:1540, y:80, cat:'at', title:'Cuatro seres vivientes', ref:'Apoc 4:6-9', verses:[{ref:'Apoc 4:7',text:'Y el primer ser viviente era semejante a un león; el segundo, semejante a un becerro; el tercero tenía rostro como de hombre; y el cuarto, semejante a un águila volando.'},{ref:'Ez 1:10',text:'Y el aspecto de sus rostros era el de un hombre; y al lado derecho, los cuatro tenían rostro de león; y al lado izquierdo, los cuatro tenían rostro de buey; y detrás, los cuatro tenían rostro de águila.'},{ref:'Heb 9:5',text:'Y sobre ella los querubines de gloria que cubrían el propiciatorio; de las cuales cosas no se puede ahora hablar en detalle.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIVAC)',text:'Los cuatro seres vivientes son querubines de Ezequiel 1 trasladados al centro del trono. Representan la totalidad de lo creado (lo noble, lo fuerte, lo humano, lo veloz) en perpetua adoración. Sus "ojos alrededor y por dentro" significan la omnividencia divina mediada por la creación. El trisagio "día y noche" los hace voz de la creación. Cuando en 6:1 invitan a los jinetes, la creación misma anuncia el juicio: lo que adora es lo que testifica contra la rebeldía humana.'} },
  { id:'ap12', x:1770, y:80, cat:'pacto', title:'Rollo con siete sellos', ref:'Apoc 5:1-4', verses:[{ref:'Apoc 5:1',text:'Y vi en la mano derecha del que estaba sentado en el trono, un libro escrito por dentro y por fuera, sellado con siete sellos.'},{ref:'Ez 2:9-10',text:'Y miré, y he aquí que una mano me fue enviada, y en ella había un rollo de libro. Y lo extendió delante de mí, y estaba escrito por delante y por detrás; y en él estaban escritas endechas, lamentaciones y ayes.'},{ref:'Heb 10:7',text:'Entonces dije: Heme aquí (en la cabecera del libro está escrito de mí) para que haga, oh Dios, tu voluntad.'}], comment:{author:'Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine',text:'El rollo en la diestra de Dios contiene el destino escatológico del mundo: la consumación del pacto. Que nadie pueda abrirlo provoca el llanto de Juan: sin un mediador, la historia queda sellada. Ezequiel 2 ya había recibido un rollo de lamento; aquí, sin embargo, el rollo exige autoridad cósmica. Los siete sellos significan plenitud de clausura: sólo el Cordero puede desatar lo que Dios ha atado.'} },
  { id:'ap13', x:1080, y:200, cat:'cristo', title:'El Cordero inmolado', ref:'Apoc 5:5-7', verses:[{ref:'Apoc 5:6',text:'Y miré, y vi que en medio del trono y de los cuatro seres vivientes, y en medio de los ancianos, estaba en pie un Cordero como inmolado, que tenía siete cuernos, y siete ojos, que son los siete espíritus de Dios enviados por toda la tierra.'},{ref:'Is 53:7',text:'Angustiado él, y afligido, no abrió su boca; como cordero fue llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca.'},{ref:'Jn 1:29',text:'El siguiente día vio Juan a Jesús que venía a él, y dijo: He aquí el Cordero de Dios, que quita el pecado del mundo.'}], comment:{author:'Síntesis basada en Richard Bauckham · The Climax of Prophecy',text:'El León de Judá es visto como Cordero inmolado: la paradoja cristológica central. El poder es derrotero, el reinar es padecer. "Como inmolado" (hōs esphagmenon) muestra las heridas presentes en el trono: la cruz no es superada sino asumida en la gloria. Los siete cuernos (poder pleno) y los siete ojos (omnisciencia) identifican al Cordero con el trono: el que padece es el que gobierna. Toma el rollo porque la historia le pertenece por derecho de redención.'} },
  { id:'ap14', x:1310, y:200, cat:'cristo', title:'Cántico nuevo al Cordero', ref:'Apoc 5:8-10', verses:[{ref:'Apoc 5:9',text:'Y cantaban un cántico nuevo, diciendo: Digno eres de tomar el libro y de abrir sus sellos; porque tú fuiste inmolado, y con tu sangre nos has redimido para Dios, de todo linaje y lengua y pueblo y nación.'},{ref:'Sal 40:3',text:'Puso luego en mi boca cántico nuevo, alabanza a nuestro Dios. Verán esto muchos, y temerán, y confiarán en Jehová.'},{ref:'Col 3:16',text:'La palabra de Cristo more en abundancia en vosotros, enseñándoos y exhortándoos unos a otros en toda sabiduría, cantando con gracia en vuestros corazones al Señor con salmos e himnos y cánticos espirituales.'}], comment:{author:'Síntesis basada en Grant Osborne · Revelation (BECNT)',text:'El "cántico nuevo" supera el cántico de Moisés (15:3) porque celebra no ya la liberación de Egipto sino la redención universal. La sangre del Cordero compra "un reino y sacerdotes" para Dios: el Éxodo se cumple y desborda. La cuádruple fórmula "linaje, lengua, pueblo, nación" (cf. 7:9) es la anti-babel: la humanidad dispersa se reúne en el Cordero. La cruz es el nuevo paso del Mar Rojo que funda un pueblo sacerdotal para toda etnia.'} },
  { id:'ap15', x:1540, y:200, cat:'esperanza', title:'Doxología universal', ref:'Apoc 5:11-14', verses:[{ref:'Apoc 5:12',text:'Que decían a gran voz: El Cordero que fue inmolado es digno de tomar el poder, las riquezas, la sabiduría, la fortaleza, la honra, la gloria y la alabanza.'},{ref:'Sal 148:1-2',text:'Alabad a Jehová desde los cielos; alabadle en las alturas. Alabadle, vosotros todos sus ángeles; alabadle, todos sus ejércitos.'},{ref:'Fil 2:10-11',text:'Para que en el nombre de Jesús se doble toda rodilla de los que están en los cielos, y en la tierra, y debajo de la tierra; y toda lengua confiese que Jesucristo es el Señor, para gloria de Dios Padre.'}], comment:{author:'Síntesis basada en N.T. Wright · Revelation for Everyone',text:'La doxología de los ángeles —miles de millares— corona el cántico de los redimidos. Siete atributos (poder, riquezas, sabiduría, fortaleza, honra, gloria, alabanza) asignan al Cordero la plenitud de la divinidad. La creación entera responde en 5:13 con la aclamación que anticipa Filipenses 2:10-11. El trono compartido del Padre y del Cordero es la afirmación cristológica más alta del NT: la adoración cósmica legitima al Crucificado como co-soberano del universo.'} },
  { id:'ap16', x:80, y:440, cat:'at', title:'Primer sello: caballo blanco', ref:'Apoc 6:1-2', verses:[{ref:'Apoc 6:2',text:'Y miré, y he aquí un caballo blanco; y el que lo montaba tenía un arco; y le fue dada una corona, y salió vencedor, y para vencer.'},{ref:'Zac 6:1-3',text:'Y me volví, y levanté los ojos y miré, y he aquí cuatro carros que salían de entre dos montes; y aquellos montes eran de bronce. En el primer carro había caballos albos; en el segundo carro, caballos negros.'},{ref:'1 Jn 5:4-5',text:'Porque todo lo que es nacido de Dios vence al mundo; y esta es la victoria que ha vencido al mundo, nuestra fe. ¿Quién es el que vence al mundo, sino el que cree que Jesús es el Hijo de Dios?'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIVAC)',text:'El primer jinete con corona y arco evoca el conqueror partho que amenazaba la frontera romana. La lectura cristológica (Cristo victorioso) se apoya en el paralelo con 19:11, pero el contexto de los sellos 2-4 sugiere juicios preliminares. El caballo blanco anuncia la victoria del evangelio que avanza entre las naciones mientras se desatan conflictos. La corona (stephanos) anticipa la corona de la vida del vencedor: el primer sello ya es promesa inclusiva en el juicio.'} },
  { id:'ap17', x:310, y:440, cat:'at', title:'Sellos 2-4: guerra, hambre', ref:'Apoc 6:3-8', verses:[{ref:'Apoc 6:8',text:'Y miré, y he aquí un caballo amarillo, y el que lo montaba tenía por nombre Muerte, y el Hades le seguía; y le fue dada potestad sobre la cuarta parte de la tierra, para matar con espada, con hambre, con mortandad, y con las fieras de la tierra.'},{ref:'Ez 14:21',text:'Porque así ha dicho Jehová el Señor: ¿Cuánto más cuando enviare yo mis cuatro juicios terribles sobre Jerusalén, espada, hambre, fieras malas y pestilencia, para cortar de ella hombres y bestias?'},{ref:'Lc 21:10-11',text:'Entonces les dijo: Se levantará nación contra nación, y reino contra reino; y habrá grandes terremotos, y en diferentes lugares hambres y pestilencias; y habrá terror y grandes señales del cielo.'}], comment:{author:'Síntesis basada en David Aune · Revelation (WBC)',text:'Los jinetes 2-4 despliegan los "cuatro juicios terribles" de Ezequiel 14: espada, hambre, mortandad, fieras. La cuarta parte indica juicio parcial, no consumación. El caballo amarillo (clōros, verde pálido) personifica la Muerte seguida por el Hades. El lenguaje recoge Lucas 21 y el discurso del Monte de los Olivos: las tribulaciones no son fin sino dolores previos. La iglesia discernirá en el desorden cósmico el parto del mundo nuevo, no su mero colapso.'} },
  { id:'ap18', x:540, y:440, cat:'iglesia', title:'Quinto sello: almas bajo altar', ref:'Apoc 6:9-11', verses:[{ref:'Apoc 6:9-10',text:'Cuando abrió el quinto sello, vi bajo el altar las almas de los que habían sido muertos por causa de la palabra de Dios y por el testimonio que tenían. Y clamaban a gran voz, diciendo: ¿Hasta cuándo, Señor, santo y verdadero, no juzgas y vengas nuestra sangre de los que moran en la tierra?'},{ref:'Gn 4:10',text:'Y él le dijo: ¿Qué has hecho? La voz de la sangre de tu hermano clama a mí desde la tierra.'},{ref:'Heb 12:24',text:'A Jesús el Mediador del nuevo pacto, y a la sangre rociada que habla mejor que la de Abel.'}], comment:{author:'Síntesis basada en J. Ramsey Michaels · Revelation (IVPNTC)',text:'Las almas de los mártires "bajo el altar" están en el lugar santo del sacrificio: su muerte es ofrenda. La sangre que clama remite a Abel (Gn 4), pero ahora a "mejor sangre" que es la de Cristo (Heb 12). El "¿hasta cuándo?" es pregunta de fe, no de impaciencia. Las vestiduras blancas y el "poco tiempo de descanso" afirman dos verdades: el mártir ya es vindicado y el juicio final aguarda al número completo de testigos. La paciencia apocalíptica es activa intercesión.'} },
  { id:'ap19', x:770, y:440, cat:'esperanza', title:'Sexto sello: temblor cósmico', ref:'Apoc 6:12-17', verses:[{ref:'Apoc 6:16-17',text:'Y decían a los montes y a las peñas: Caed sobre nosotros, y escondednos del rostro de aquel que está sentado en el trono, y de la ira del Cordero; porque el gran día de su ira ha llegado; ¿y quién podrá sostenerse en pie?'},{ref:'Is 34:4',text:'Y todo el ejército de los cielos se disolverá, y se enrollarán los cielos como un libro; y caerá todo su ejército, como cae la hoja de la parra y de la higuera.'},{ref:'Mt 24:29',text:'E inmediatamente después de la tribulación de aquellos días, el sol se oscurecerá, y la luna no dará su resplandor, y las estrellas caerán del cielo, y las potencias de los cielos serán conmovidas.'}], comment:{author:'Síntesis basada en Ian Paul · Revelation (TNTC)',text:'El sexto sello desata el lenguaje apocalíptico clásico (Is 34, Mt 24): sol en negro, luna en sangre, estrellas cayendo, cielo enrollado. La "ira del Cordero" es paradoja suprema: la ternura herida se vuelve justicia. Los perseguidores suplican a las rocas lo que negaron al Cordero: cobertura. El "¿quién podrá sostenerse en pie?" recibe su respuesta en 7:9-14: la multitud lavada en la sangre. El juicio es discriminante: derriba al orgulloso y sostiene al redimido.'} },
  { id:'ap20', x:80, y:560, cat:'iglesia', title:'144.000 sellados', ref:'Apoc 7:1-8', verses:[{ref:'Apoc 7:3',text:'Diciendo: No hagáis daño a la tierra ni al mar ni a los árboles, hasta que hayamos sellado en sus frentes a los siervos de nuestro Dios.'},{ref:'Ez 9:4',text:'Y le dijo Jehová: Pasa por en medio de la ciudad, por en medio de Jerusalén, y pon una señal en la frente de los hombres que gimen y que claman a causa de todas las abominaciones que se hacen en medio de ella.'},{ref:'2 Co 1:22',text:'Que también nos ha sellado, y nos ha dado las arras del Espíritu en nuestros corazones.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIGTC)',text:'El sello en la frente es la marca de propiedad divina frente a la marca de la bestia (13:16). Ezequiel 9 prefigura el remanente marcado: la iglesia fiel es preservada en medio del juicio, no eximida de él. Las doce tribus recodificadas (con José y Manasés, sin Dan) significan la Israel escatológica como iglesia del pacto renovado. El número 144.000 es simbólico (12 × 12 × 1000): plenitud del pueblo de Dios, iglesia militante que la iglesia glorificada del 7:9 interpreta y amplía.'} },
  { id:'ap21', x:310, y:560, cat:'esperanza', title:'Gran multitud en blanco', ref:'Apoc 7:9-17', verses:[{ref:'Apoc 7:9-10',text:'Después de esto miré, y he aquí una gran multitud, la cual nadie podía contar, de todas naciones y tribus y pueblos y lenguas, que estaban delante del trono y en la presencia del Cordero, vestidos de ropas blancas, y con palmas en las manos; y clamaban a gran voz, diciendo: La salvación pertenece a nuestro Dios que está sentado en el trono, y al Cordero.'},{ref:'Is 49:10',text:'No tendrán hambre ni sed, ni el calor ni el sol los afligirá; porque el que tiene de ellos misericordia los guiará, y los conducirá a manantiales de aguas.'},{ref:'Jn 10:16',text:'También tengo otras ovejas, no de este redil; aquéllas también debo traer, y oirán mi voz; y habrá un rebaño, y un pastor.'}], comment:{author:'Síntesis basada en Grant Osborne · Revelation (BECNT)',text:'La gran multitud innumerable es la realización de las promesas a Abrahán (Gn 15:5) y al Siervo (Is 49:6). Las palmas evocan la Fiesta de los Tabernáculos, la cosecha escatológica. Las vestiduras blancas "lavadas en la sangre" son la paradoja soteriológica: limpios por inmolación. La promesa de Is 49:10 (no hambre, no sed, Pastor-guía) se cumple en el Cordero. La iglesia que sufre en 7:1-8 (sellada) es la misma que adora en 7:9-17 (victoriosa): dos caras de un único pueblo.'} },
  { id:'ap22', x:540, y:560, cat:'esperanza', title:'Séptimo sello: silencio', ref:'Apoc 8:1-5', verses:[{ref:'Apoc 8:1',text:'Cuando abrió el séptimo sello, se hizo silencio en el cielo como por media hora.'},{ref:'Hab 2:20',text:'Mas Jehová está en su santo templo; calle delante de él toda la tierra.'},{ref:'Lc 1:10',text:'Y toda la multitud del pueblo estaba fuera orando a la hora del incienso.'}], comment:{author:'Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine',text:'El silencio de media hora es pausa litúrgica cósmica: la creación detiene su cántico para acoger las oraciones de los santos. Hab 2:20 ya exigía silencio ante la teofanía. El incensario de oro con las oraciones de los santos recoge el ritual del templo y lo universaliza. La oración de la iglesia, lejos de ser débil, es arma sacerdotal que desencadena las trompetas. El silencio es escucha: Dios oye a su pueblo antes de hablar en juicio.'} },
  { id:'ap23', x:770, y:560, cat:'at', title:'Trompetas: plagas parciales', ref:'Apoc 8:6-9:21', verses:[{ref:'Apoc 8:7',text:'El primer ángel tocó la trompeta, y hubo granizo y fuego mezclados con sangre, que fueron lanzados sobre la tierra; y la tercera parte de los árboles se quemó, y se quemó toda la hierba verde.'},{ref:'Ex 9:23-25',text:'Y Moisés extendió su vara hacia el cielo, y Jehová hizo tronar y granizar, y el fuego se descargó sobre la tierra; y Jehová hizo llover granizo sobre la tierra de Egipto. Y el granizo hirió en toda la tierra de Egipto todo lo que estaba en el campo.'},{ref:'Mt 24:31',text:'Y enviará a sus ángeles con gran voz de trompeta, y juntarán a sus escogidos, de los cuatro vientos, desde un extremo del cielo hasta el otro.'}], comment:{author:'Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)',text:'Las trompetas recodifican las plagas de Egipto pero sólo afectan a la "tercera parte": son advertencias, no consumación. Hielo y fuego (1ª), mar en sangre (2ª), aguas amargas (3ª), astros oscurecidos (4ª), langostas del abismo (5ª) y jinetes letales (6ª) forman una sinfonía creciente. Como en Éxodo, las plagas pretenden llevar al arrepentimiento (9:20-21), pero los hombres no se convierten. La trompeta final (Mt 24:31) será de reunión, no de plaga: el juicio presente es misericordia en forma de aviso.'} },
  { id:'ap24', x:1080, y:440, cat:'pacto', title:'Mujer vestida del sol', ref:'Apoc 12:1-6', verses:[{ref:'Apoc 12:1',text:'Apareció en el cielo una gran señal: una mujer vestida del sol, con la luna debajo de sus pies, y sobre la cabeza una corona de doce estrellas.'},{ref:'Gn 37:9',text:'Soñó aún otro sueño, y lo contó a sus hermanos, diciendo: He aquí que he soñado otro sueño, y he aquí que el sol y la luna y once estrellas se inclinaban a mí.'},{ref:'Gl 4:26',text:'Mas la Jerusalén de arriba, la cual es madre de todos nosotros, es libre.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIVAC)',text:'La mujer vestida del sol recoge el sueño de José (Gn 37): el pueblo de Dios en su realidad celeste. Da a luz al Mesías (12:5) y es perseguida por el dragón: la encarnación sitúa la guerra cósmica en la historia. La huida al desierto evoca el Éxodo y Elías (1 R 19). La mujer es a la vez Israel-madre, María-madre-del-Mesías e iglesia-madre-de-los-fieles. La corona de doce estrellas significa la totalidad del pueblo pactado, en continuidad con los 144.000.'} },
  { id:'ap25', x:1310, y:440, cat:'cristo', title:'Guerra en el cielo', ref:'Apoc 12:7-12', verses:[{ref:'Apoc 12:11',text:'Y ellos le han vencido por medio de la sangre del Cordero, y por la palabra del testimonio de ellos; y menospreciaron sus vidas hasta la muerte.'},{ref:'Dn 12:1',text:'En aquel tiempo se levantará Miguel, el gran príncipe que está de parte de los hijos de tu pueblo; y será tiempo de angustia, cual nunca fue desde que hubo gente hasta entonces; pero en aquel tiempo será libertado tu pueblo.'},{ref:'Lc 10:18-19',text:'Y les dijo: Yo veía a Satanás caer del cielo como un rayo. He aquí os doy potestad de hollar serpientes y escorpiones, y sobre toda fuerza del enemigo, y nada os dañará.'}], comment:{author:'Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation',text:'La guerra de Miguel contra el dragón es el trasfondo cósmico de la pasión y exaltación de Cristo. Satanás es "arrojado" cuando el Cordero es "exaltado": la cruz es derrota cósmica del acusador. Los hermanos vencen "por la sangre del Cordero y la palabra del testimonio": la victoria martirial es participación en la victoria pascual. "Menospreciaron sus vidas hasta la muerte" no es culto al sufrimiento sino desprendimiento fiducial. El cielo se llena de gozo mientras la tierra entra en tribulación.'} },
  { id:'ap26', x:1540, y:440, cat:'iglesia', title:'Dragón persigue a la mujer', ref:'Apoc 12:13-17', verses:[{ref:'Apoc 12:17',text:'Entonces el dragón se llenó de ira contra la mujer; y se fue a hacer guerra contra el resto de la descendencia de ella, los que guardan los mandamientos de Dios y tienen el testimonio de Jesucristo.'},{ref:'Ex 19:5-6',text:'Ahora, pues, si diereis oído a mi voz y guardareis mi pacto, vosotros seréis mi especial tesoro sobre todos los pueblos; porque mía es toda la tierra. Y vosotros me seréis un reino de sacerdotes, y gente santa.'},{ref:'1 Pe 2:9',text:'Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios, para que anunciéis las virtudes de aquel que os llamó de las tinieblas a su luz admirable.'}], comment:{author:'Síntesis basada en Ian Paul · Revelation (TNTC)',text:'El dragón, no pudiendo alcanzar al hijo varón (Cristo ascendido), persigue a la mujer y al "resto de su descendencia": la iglesia. Las alas de águila en el desierto evocan Éxodo 19:4 ("os llevé sobre alas de águilas"). El torrente del dragón es la mentira y la persecución; la tierra lo trae: la creación misma protege a la iglesia. La identidad de los perseguidos es la de Israel pactado: guardan los mandamientos y tienen el testimonio de Jesús. La iglesia es la simiente mesiánica en guerra.'} },
  { id:'ap27', x:1770, y:440, cat:'at', title:'Bestia del mar', ref:'Apoc 13:1-10', verses:[{ref:'Apoc 13:7-8',text:'Y se le permitió hacer guerra contra los santos, y vencerlos. También se le dio autoridad sobre toda tribu, pueblo, lengua y nación. Y adoraron todos los moradores de la tierra cuyos nombres no estaban escritos en el libro de la vida del Cordero.'},{ref:'Dn 7:3, 7',text:'Y cuatro bestias grandes diferentes la una de la otra subían del mar. Después de esto miraba yo en las visiones de la noche, y he aquí la cuarta bestia, espantosa y terrible y en gran manera fuerte, la cual tenía unos dientes grandes de hierro.'},{ref:'2 Ts 2:3-4',text:'Nadie os engañe en ninguna manera; porque no vendrá sin que antes venga la apostasía, y se manifieste el hombre de pecado, el hijo de perdición, el cual se opone y se levanta contra todo lo que se llama Dios o es objeto de culto.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIGTC)',text:'La bestia del mar recodifica el cuarto reino de Daniel 7: el imperio idolátrico que exige adoración. La herida mortal sanada evoca el mito del Nerón redivivo y la ideología imperial de la Roma eterna. La "guerra contra los santos" no es derrota de la iglesia sino su configuración martirial: el vencer de la bestia es permiso divino (edothē). El libro de la vida del Cordero garantiza que la verdadera adoración no puede ser extorsionada: el imperio sólo retiene a los ya no escritos.'} },
  { id:'ap28', x:1080, y:560, cat:'at', title:'Bestia de la tierra: 666', ref:'Apoc 13:11-18', verses:[{ref:'Apoc 13:16-18',text:'Y hacía que a todos, a los pequeños y grandes, ricos y pobres, libres y esclavos, se les pusiese una marca en la mano derecha, o en la frente; y que ninguno pudiese comprar ni vender, sino el que tuviese la marca o el nombre de la bestia, o el número de su nombre. Aquí hay sabiduría. El que tiene entendimiento, cuente el número de la bestia, pues es número de hombre. Y su número es seiscientos sesenta y seis.'},{ref:'Dn 3:4-6',text:'Y el pregonero anunciaba en alta voz: Se os ordena, oh pueblos, naciones y lenguas, que al oír el son de la bocina, flauta, tamborín, arpa, salterio, zampoña y todo instrumento de música, os postréis y adoréis la estatua de oro.'},{ref:'2 Ts 2:9-10',text:'Inicuo cuyo advenimiento es por obra de Satanás, con gran poder y señales y prodigios mentirosos, y con todo engaño de iniquidad para los que se pierden, por cuanto no recibieron el amor de la verdad para ser salvos.'}], comment:{author:'Síntesis basada en David Aune · Revelation (WBC)',text:'La segunda bestia, de apariencia corderil pero voz dragontina, es el falso profeta: el aparato ideológico-religioso del imperio. La marca en mano y frente parodia el shema (Dt 6:8) y el sello divino (7:3). El boicot económico (no comprar ni vender) somete a los no marcados. El 666, gematría probable de "Nerón César" (NRON QSR), significa la humanidad que se rebela: tres veces seis, falla del siete escatológico. Sabiduría exige discernir el poder idolátrico bajo cada ideología.'} },
  { id:'ap29', x:1310, y:560, cat:'cristo', title:'Cordero en Sión con 144.000', ref:'Apoc 14:1-5', verses:[{ref:'Apoc 14:1',text:'Después miré, y he aquí el Cordero estaba en pie sobre el monte de Sion, y con él ciento cuarenta y cuatro mil, que tenían el nombre de su Padre escrito en la frente.'},{ref:'Sal 2:6',text:'Yo he puesto mi rey sobre Sion, mi santo monte.'},{ref:'Heb 12:22',text:'Sino que os habéis acercado al monte de Sion, a la ciudad del Dios vivo, Jerusalén la celestial.'}], comment:{author:'Síntesis basada en Stephen Smalley · The Revelation to John (IVP)',text:'El Cordero en pie sobre Sion, en contraste con la bestia del mar (13:1), muestra la realeza davidica cumplida en Cristo. Los 144.000 aparecen ahora como iglesia glorificada y victoriosa: el sello del 7:3 se ha vuelto nombre del Padre. Su pureza (no contaminados con mujeres) es metáfora de fidelidad célibe a Cristo, no ética sexual restrictiva. "Sin culpa" y "primicias" identifican al pueblo con el sacrificio del Cordero. La Sion terrenal y la celestial convergen en el pueblo redimido.'} },
  { id:'ap30', x:1540, y:560, cat:'esperanza', title:'Tres ángeles y cosecha', ref:'Apoc 14:6-20', verses:[{ref:'Apoc 14:6-7',text:'Vi volar por en medio del cielo a otro ángel, que tenía el evangelio eterno para anunciarlo a los moradores de la tierra, a toda nación, tribu, lengua y pueblo, diciendo a gran voz: Temed a Dios, y dadle gloria, porque la hora de su juicio ha llegado; y adorad a aquel que hizo el cielo y la tierra, el mar y las fuentes de las aguas.'},{ref:'Jl 3:13',text:'Echad la hoz, porque está madura la mies; venid, descended, porque el lagar está lleno, rebosan las cubas; porque mucha es la maldad de ellos.'},{ref:'Mt 13:39-40',text:'El enemigo que la sembró es el diablo; y la siega es el fin del siglo; y los segadores son los ángeles. De manera que como se arranca la cizaña, y se quema en el fuego, así será en el fin de este siglo.'}], comment:{author:'Síntesis basada en Grant Osborne · Revelation (BECNT)',text:'Tres ángeles anuncian: evangelio eterno, caída de Babilonia y advertencia contra la marca de la bestia. El evangelio es "eterno" porque su validez precede toda ideología. La doble cosecha (14:14-16, 17-20) recoge a Joel 3 y Mateo 13: uva de la ira y mies de los redimidos. El lagar "fuera de la ciudad" evoca la crucifixión: el juicio de Dios pasa por el Gólgota. La sangre que llega hasta los frenos de los caballos en 1.600 estadios simboliza la totalidad de la tierra juzgada. La hora es decisiva: evangelio y juicio se proclaman simultáneamente.'} },
  { id:'ap31', x:80, y:800, cat:'pacto', title:'Siete ángeles con copas', ref:'Apoc 15:1-8', verses:[{ref:'Apoc 15:3-4',text:'Y cantan el cántico de Moisés siervo de Dios, y el cántico del Cordero, diciendo: Grandes y maravillosas son tus obras, Señor Dios Todopoderoso; justos y verdaderos son tus caminos, Rey de los santos. ¿Quién no te temerá, oh Señor, y glorificará tu nombre? Pues sólo tú eres santo; por lo cual todas las naciones vendrán y te adorarán.'},{ref:'Ex 15:1-2',text:'Entonces cantó Moisés y los hijos de Israel este cántico a Jehová, y dijeron: Cantaré yo a Jehová, porque se ha magnificado grandemente, y ha echado en el mar al caballo y al jinete. Jehová es mi fortaleza y mi cántico, y me ha sido por salvación.'},{ref:'Ro 9:17',text:'Porque la Escritura dice a Faraón: Para esto mismo te he levantado, para mostrar en ti mi poder, y para que mi nombre sea anunciado por toda la tierra.'}], comment:{author:'Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)',text:'El cántico de Moisés y del Cordero funde el Éxodo con la Pascua cristiana en una sola liturgia. Los vencedores en pie sobre el mar de cristal celebran la liberación definitiva. Las siete copas son "las últimas plagas": completan lo que las trompetas anunciaron. El templo del tabernáculo del testimonio se abre para soltar la ira: el juicio nace del santuario. Las naciones, que ya vinieron en rebeldía, vendrán en adoración cuando reconozcan los "caminos justos" de Dios.'} },
  { id:'ap32', x:310, y:800, cat:'at', title:'Copas 1-4: tierra, mares', ref:'Apoc 16:1-9', verses:[{ref:'Apoc 16:4-5',text:'El tercer ángel derramó su copa sobre los ríos, y sobre las fuentes de las aguas, y se convirtieron en sangre. Y oí al ángel de las aguas, que decía: Justo eres tú, oh Señor, el que eres y que eras, el Santo, porque has juzgado estas cosas.'},{ref:'Ex 7:19-20',text:'Y Jehová dijo a Moisés: Di a Aarón: Toma tu vara, y extiende tu mano sobre las aguas de Egipto, sobre sus ríos, sobre sus arroyos, sobre sus estanques, y sobre todos sus depósitos de aguas, para que se conviertan en sangre, y haya sangre por toda la región de Egipto.'},{ref:'Ro 1:18',text:'Porque la ira de Dios se revela desde el cielo contra toda impiedad e injusticia de los hombres que detienen con injusticia la verdad.'}], comment:{author:'Síntesis basada en David Aune · Revelation (WBC)',text:'Las copas replican las plagas de Egipto sin limitación: ya no "tercera parte" sino totalidad. La sangre en mares y ríos invierte el don del agua: la creación rebota contra el ídolo. El ángel de las aguas y el ángel del altar confiesan la justicia divina: el juicio no es arbitrio sino respuesta ética. Los hombres blasfeman en vez de arrepentirse: la copa endurece al impenitente como el Faraón. La ira revelada (Ro 1:18) es entrega a la propia rebeldía.'} },
  { id:'ap33', x:540, y:800, cat:'at', title:'Copas 5-6: trono, Armagedón', ref:'Apoc 16:10-16', verses:[{ref:'Apoc 16:16',text:'Y los reunió en el lugar que en hebreo se llama Armagedón.'},{ref:'Jl 3:2',text:'Reuniré a todas las naciones, y las haré descender al valle de Josafat, y allí entraré en juicio con ellas a causa de mi pueblo, y de Israel mi heredad.'},{ref:'Mt 24:28',text:'Porque dondequiera que estuviere el cuerpo muerto, allí se juntarán las águilas.'}], comment:{author:'Síntesis basada en Craig Koester · Revelation (AYB)',text:'La quinta copa oscurece el trono de la bestia: la ideología imperial queda desnuda. La sexta convoca a los reyes del oriente al "Armagedón", nombre simbólico que evoca Meguido (lugar de batallas) y la montaña (har) de la asamblea. Joel 3 ya situaba en el valle de Josafat (YHWH juzga) la reunión de las naciones. Las ranas inmundas son espíritus demoníacos que arrastran a los reyes. La séptima bienaventuranza (16:15) interrumpe el drama: el vencedor vela y guarda sus vestiduras. El día del juicio coincide con la vigil de la iglesia.'} },
  { id:'ap34', x:770, y:800, cat:'esperanza', title:'Séptima copa: ¡Consumado es!', ref:'Apoc 16:17-21', verses:[{ref:'Apoc 16:17',text:'Y el séptimo ángel derramó su copa por el aire; y salió una gran voz del templo del cielo, del trono, diciendo: Hecho está.'},{ref:'Ez 38:19-20',text:'Porque en mi celo, en el fuego de mi furor he hablado: En aquel tiempo habrá un gran terremoto en la tierra de Israel. Y delante de mí temblarán los peces del mar, y las aves del cielo, las bestias del campo, y toda serpiente que se arrastra sobre la tierra.'},{ref:'Jn 19:30',text:'Cuando Jesús hubo tomado el vinagre, dijo: Consumado es. Y bajando la cabeza, entregó el espíritu.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIVAC)',text:'El "hecho está" (Gegonan) de la séptima copa es eco del "consumado es" de la cruz (Jn 19:30): la ira y la gracia convergen en una sola consumación. El gran terremoto que divide "la gran ciudad" en tres anuncia el quiebre del orden babilónico. Las "islas huyeron" y los "montes no se hallaron" evocan Ezequiel 38 y la caída del cosmos rebelde. La gran ciudad se identifica provisionalmente con Babilonia (16:19): la séptima copa introduce los capítulos 17-18. La granizada final confirma la teofanía del Sinaí en su forma judicial.'} },
  { id:'ap35', x:80, y:920, cat:'at', title:'La gran ramera', ref:'Apoc 17:1-18', verses:[{ref:'Apoc 17:4',text:'Y la mujer estaba vestida de púrpura y escarlata, y adornada de oro, de piedras preciosas y de perlas, y tenía en la mano un cáliz de oro lleno de abominaciones y de la inmundicia de su fornicación.'},{ref:'Is 23:17',text:'Y será al fin de los setenta años que Jehová visitará a Tiro; y ésta volverá a su ganancia de ramera, y fornicará con todos los reinos del mundo sobre la faz de la tierra.'},{ref:'2 Co 11:2',text:'Porque os celo con celo de Dios; pues os he desposado con un solo esposo, para presentaros como una virgen pura a Cristo.'}], comment:{author:'Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine',text:'La gran ramera sobre la bestia escarlata es la ciudad-estado idolátrica que seduce a los reyes. La vestidura púrpura y escarlata, el oro y las perlas parodian los adornos de la nueva Jerusalén. El cáliz de oro lleno de abominaciones contrasta con los copas de la ira y la copa de la salvación. La ramera es la contracara de la esposa del Cordero: dos ciudades, dos mujeres, dos liturgias. La iglesia célibe-virgen (2 Co 11:2) se reconoce por su fidelidad al único Esposo en medio del consorcio religioso-mundial.'} },
  { id:'ap36', x:310, y:920, cat:'esperanza', title:'Caída de Babilonia', ref:'Apoc 18:1-24', verses:[{ref:'Apoc 18:2',text:'Y clamó con voz potente, diciendo: Ha caído, ha caído la gran Babilonia, y se ha hecho habitación de demonios y guarida de todo espíritu inmundo, y albergue de toda ave inmunda y aborrecible.'},{ref:'Is 21:9',text:'Y he aquí viene un tiro de carros, hombre con su par de caballos. Y respondió y dijo: Cayó, cayó Babilonia; y todos los ídolos de sus dioses quebrantaronse en el suelo.'},{ref:'2 Ts 1:7-9',text:'Y a vosotros que sois atribulados, daros reposo con nosotros, cuando se manifieste el Señor Jesús desde el cielo con los ángeles de su potencia, en llama de fuego, para dar retribución a los que no conocieron a Dios.'}], comment:{author:'Síntesis basada en Ian Paul · Revelation (TNTC)',text:'El doble "ha caído, ha caído" recoge a Isaías 21 y condena la ilusión de eternidad imperial. Babilonia se vuelve cueva de demonios: la civilización sin Dios es deshabitación. Los tres lamentos (reyes, mercaderes, navegantes) siguen una economía que lamenta el comercio caído, no las personas. El "Salid de ella, pueblo mío" (18:4) exige separación ética, no fuga espacial. La caída es retroprofecía (ya ocurrió en la cruz) y proyección escatológica: la Babilonia histórica es figura de toda cultura que se absolutiza.'} },
  { id:'ap37', x:540, y:920, cat:'esperanza', title:'Aleluya: bodas del Cordero', ref:'Apoc 19:1-10', verses:[{ref:'Apoc 19:7-8',text:'Gocémonos y alegrémonos y démosle gloria; porque han llegado las bodas del Cordero, y su esposa se ha preparado. Y a ella se le ha concedido que se vista de lino fino, limpio y resplandeciente; porque el lino fino es las acciones justas de los santos.'},{ref:'Is 25:6-9',text:'Y Jehová de los ejércitos hará en este monte a todos los pueblos banquete de manjares suculentos, banquetes de vino añejado, de tuétunos y de vino puro. Y destruirá en este monte la cubierta con que están cubiertos todos los pueblos.'},{ref:'Mt 22:2-3',text:'El reino de los cielos es semejante a un rey que hizo fiesta de bodas a su hijo; y envió a sus siervos a llamar a los convidados a las bodas; mas éstos no quisieron venir.'}], comment:{author:'Síntesis basada en N.T. Wright · Revelation for Everyone',text:'El "Aleluya" (única aparición en el NT) resuena cuatro veces en el cielo: la salvación, gloria y poder pertenecen a Dios. Las bodas del Cordero coronan el Éxodo cósmico: la esposa es desposada con el Cordero inmolado. El lino fino son "las acciones justas de los santos": la ética es vestido nupcial. El banquete de Is 25 —manjares suculentos, velo destruido— se cumple en la mesa del Cordero. Juan cae para adorar al ángel y es corregido: la verdadera profecía es testimonio de Jesús.'} },
  { id:'ap38', x:1080, y:800, cat:'cristo', title:'Jinete del caballo blanco', ref:'Apoc 19:11-16', verses:[{ref:'Apoc 19:13',text:'Estaba vestido de una ropa teñida en sangre; y su nombre es: EL VERBO DE DIOS.'},{ref:'Is 11:4',text:'Sino que juzgará con justicia a los pobres, y argüirá con equidad por los mansos de la tierra; y herirá la tierra con la vara de su boca, y con el espíritu de sus labios matará al impío.'},{ref:'Jn 1:1',text:'En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.'}], comment:{author:'Síntesis basada en Richard Bauckham · The Climax of Prophecy',text:'El cielo abierto deja ver al "Fiel y Verdadero", nombre que identifica la caballería con la verdad, no con la fuerza. La vestidura teñida en sangre anticipa la victoria por la sangre del Cordero: el jinete es el Crucificado. "El Verbo de Dios" (Jn 1:1) cristianiza el oráculo isaiano (Is 11:4) del Mesías que juzga con la boca. Los nombres ocultos ("que ninguno conoce sino él mismo") afirman la trascendencia incluso en la manifestación. La espada de la boca y la vara de hierro hacen de la palabra el arma escatológica.'} },
  { id:'ap39', x:1310, y:800, cat:'cristo', title:'Bestia y falso profeta al lago', ref:'Apoc 19:17-21', verses:[{ref:'Apoc 19:20',text:'Y la bestia fue apresada, y con ella el falso profeta que había hecho delante de ella las señales con las cuales había engañado a los que recibieron la marca de la bestia, y adoraban su imagen. Estos dos fueron lanzados vivos dentro de un lago de fuego que arde con azufre.'},{ref:'Ez 39:17-18',text:'Tú, pues, hijo de hombre, así ha dicho Jehová el Señor: Di a las aves de toda especie, y a toda bestia del campo: Juntaos, y venid; reuníos de todas partes a mi víctima que yo sacrifico por vosotros, sacrificio grande sobre los montes de Israel.'},{ref:'2 Ts 2:8',text:'Y entonces se manifestará aquel inicuo, a quien el Señor matará con el espíritu de su boca, y destruirá con el resplandor de su venida.'}], comment:{author:'Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)',text:'El gran banquete de las aves (Ez 39) contrasta con el banquete del Cordero (19:9): dos mesas escatológicas. La bestia y el falso profeta, arrojados vivos al lago de fuego, son derrotados sin batalla: la palabra basta (2 Ts 2:8). El resto muere por la espada del jinete, y los ejércitos celestiales no combaten: sólo acompañan al ya vencedor. La espada que sale de la boca es eficaz sin acero. La militancia cristiana es testimonio, no violencia: el Cordero conquista por su palabra y su sangre.'} },
  { id:'ap40', x:1540, y:800, cat:'esperanza', title:'Dragón atado mil años', ref:'Apoc 20:1-3', verses:[{ref:'Apoc 20:2-3',text:'Y prendió al dragón, la serpiente antigua, que es el diablo y Satanás, y lo ató por mil años; y lo arrojó al abismo, y lo encerró, y puso su sello sobre él, para que no engañase más a las naciones, hasta que fuesen cumplidos mil años; y después de esto debe ser desatado por un poco de tiempo.'},{ref:'Is 24:22',text:'Y serán amontonados, y presos en la mazmorra, y encerrados en la cárcel; y serán castigados después de muchos días.'},{ref:'Lc 10:18',text:'Y les dijo: Yo veía a Satanás caer del cielo como un rayo.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIGTC)',text:'El ángel que desciende con la gran cadena es figura de la autoridad de Cristo sobre Satanás. Los "mil años" son número simbólico de plenitud: el tiempo de la iglesia entre las dos venidas. Satanás atado "para que no engañe a las naciones" significa que el evangelio puede alcanzar a todos los pueblos (Mt 28:19). Is 24 ya anunciaba el encarcelamiento de los poderes cósmicos. El "poco de tiempo" final precede al desenlace. El milenio es la era misionera: la cruz ata al acusador, el evangelio desata a los pueblos.'} },
  { id:'ap41', x:1770, y:800, cat:'esperanza', title:'Primer resurrección y milenio', ref:'Apoc 20:4-6', verses:[{ref:'Apoc 20:6',text:'Bienaventurado y santo el que tiene parte en la primera resurrección; la segunda muerte no tiene potestad sobre éstos, sino que serán sacerdotes de Dios y de Cristo, y reinarán con él mil años.'},{ref:'Dn 7:18',text:'Y después recibirán el reino los santos del Altísimo, y poseerán el reino hasta el siglo, eternamente y para siempre.'},{ref:'1 Co 15:22-23',text:'Porque así como en Adán todos mueren, también en Cristo todos serán vivificados. Pero cada uno en su orden: Cristo, las primicias; luego los que son de Cristo, en su venida.'}], comment:{author:'Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine',text:'La "primera resurrección" es la vida de los mártires con Cristo entre las dos venidas: participación anticipada en su reino. La "segunda muerte" (lago de fuego, 20:14) no puede tocarlos. La promesa sacerdotal del Éxodo (19:6) se cumple ahora con los fieles. Daniel 7:18 garantizaba que los santos recibirían el reino; aquí se realiza. Las dos resurrecciones del capítulo no son dos cronologías sino dos dimensiones de la vida cristiana: ya resucitados con Cristo, aguardan la resurrección corporal final.'} },
  { id:'ap42', x:1080, y:920, cat:'esperanza', title:'Gog y Magog: fin del dragón', ref:'Apoc 20:7-10', verses:[{ref:'Apoc 20:10',text:'Y el diablo que los engañaba fue lanzado en el lago de fuego y azufre, donde estaban la bestia y el falso profeta; y serán atormentados día y noche por los siglos de los siglos.'},{ref:'Ez 38:2-4',text:'Hijo de hombre, pon tu rostro contra Gog en tierra de Magog, príncipe soberano de Mesec y Tubal, y profetiza contra él, y dice: Así ha dicho Jehová el Señor: He aquí, yo estoy contra ti, oh Gog, príncipe soberano de Mesec y Tubal.'},{ref:'2 Pe 3:10',text:'Pero el día del Señor vendrá como ladrón en la noche; en el cual los cielos pasarán con grande estruendo, y los elementos ardiendo serán deshechos, y la tierra y las obras que en ella hay serán quemadas.'}], comment:{author:'Síntesis basada en David Aune · Revelation (WBC)',text:'El "poco de tiempo" tras el milenio libera a Satanás para una última coalición: Gog y Magog, símbolo de las naciones engañadas (Ez 38-39). El cerco a "el campamento de los santos y la ciudad amada" evoca la ciudad sin muros de Zacarías 2. El fuego que cae del cielo consume sin batalla: la iniciativa divina basta. El lago de fuego recibe al dragón junto con la bestia y el falso profeta: la tríada del mal es clausurada. El tormento "día y noche por los siglos" significa derrota irreversible, no voyeurismo divino.'} },
  { id:'ap43', x:1310, y:920, cat:'pacto', title:'Juicio ante el trono blanco', ref:'Apoc 20:11-15', verses:[{ref:'Apoc 20:11-12',text:'Y vi un gran trono blanco y al que estaba sentado en él, de delante del cual huyeron la tierra y el cielo, y ningún lugar se encontró para ellos. Y vi a los muertos, grandes y pequeños, de pie ante Dios; y los libros fueron abiertos, y otro libro fue abierto, el cual es el libro de la vida; y fueron juzgados los muertos por las cosas que estaban escritas en los libros, según sus obras.'},{ref:'Dn 7:10',text:'Un río de fuego procedía y salía de delante de él; millares de millares le servían, y millones de millones asistían delante de él; el Juez se sentó, y los libros fueron abiertos.'},{ref:'Hch 17:31',text:'Por cuanto ha establecido un día en el cual ha de juzgar al mundo con justicia, por aquel varón a quien designó, dando fe a todos con haberle resucitado de los muertos.'}], comment:{author:'Síntesis basada en Grant Osborne · Revelation (BECNT)',text:'El gran trono blanco, del que huyen cielo y tierra, es la suprema teofanía judicial. Los libros abiertos son el registro de las obras; el libro de la vida es el registro de la gracia. El juicio "según las obras" no contradice la gracia: las obras manifiestan la fe (Stg 2). La muerte y el Hades arrojados al lago cumplen 1 Co 15:26, el último enemigo abolido. La "segunda muerte" es exclusión definitiva del libro de la vida. El juicio es cósmico, público y justo: ningún secreto queda sin discernir, y ningún nombre inscrito queda sin vindicar.'} },
  { id:'ap44', x:310, y:1160, cat:'esperanza', title:'Cielo nuevo y tierra nueva', ref:'Apoc 21:1-8', verses:[{ref:'Apoc 21:1',text:'Vi un cielo nuevo y una tierra nueva; porque el primer cielo y la primera tierra pasaron, y el mar ya no existía más.'},{ref:'Is 65:17',text:'Porque he aquí que yo crearé nuevos cielos y nueva tierra; y de lo primero no habrá memoria, ni más vendrá al pensamiento.'},{ref:'2 Pe 3:13',text:'Pero nosotros esperamos, según sus promesas, cielos nuevos y tierra nueva, en los cuales mora la justicia.'}], comment:{author:'Síntesis basada en N.T. Wright · Revelation for Everyone',text:'El "cielo nuevo y tierra nueva" no es reemplazo platónico sino transfiguración: lo primero "pasa", no se aniquila. El mar, símbolo del caos y de la bestia (13:1), desaparece. La novia desciende del cielo: la ciudad no es huida del mundo sino cielo que baja a la tierra. La voz del trono declara "nuevas todas las cosas": la creación gime (Ro 8) y al fin pare. El "yo soy el Alfa y la Omega" afirma a Cristo como principio y fin de la historia. Las promesas a los vencedores se concentran en la filiación: "yo seré su Dios, y él será mi hijo".'} },
  { id:'ap45', x:540, y:1160, cat:'pacto', title:'La nueva Jerusalén', ref:'Apoc 21:9-21', verses:[{ref:'Apoc 21:2',text:'Y yo Juan vi la santa ciudad, la nueva Jerusalén, descender del cielo, de Dios, dispuesta como una esposa ataviada para su marido.'},{ref:'Ez 40:2',text:'En visiones de Dios me llevó a la tierra de Israel, y me puso sobre un monte muy alto, sobre el cual había un edificio parecido a una ciudad al lado del sur.'},{ref:'Heb 11:10',text:'Porque esperaba la ciudad que tiene fundamentos, cuyo arquitecto y constructor es Dios.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIVAC)',text:'La nueva Jerusalén desciende: la esperanza bíblica no es escapar al cielo sino recibir el cielo en la tierra. El ángel mide la ciudad con caña de oro, como Ezequiel midió el templo (Ez 40): pero aquí no hay templo, porque la ciudad entera es santuario. El cubo perfecto (12.000 estadios) evoca el Lugar Santísimo (1 R 6:20): la ciudad es el Santo de los Santos cósmico. Las doce puertas (tribus) y los doce cimientos (apóstoles) integran a Israel y a la iglesia. La presencia de Dios estructura a la ciudad como templo-transfigurado.'} },
  { id:'ap46', x:770, y:1160, cat:'pacto', title:'Dios habita con los suyos', ref:'Apoc 21:22-27', verses:[{ref:'Apoc 21:22',text:'Y no vi en ella templo; porque el Señor Dios Todopoderoso es el templo de ella, y el Cordero.'},{ref:'Ez 37:27',text:'Estará mi morada en medio de ellos, y seré su Dios, y ellos serán mi pueblo.'},{ref:'Jn 1:14',text:'Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad.'}], comment:{author:'Síntesis basada en Richard Hays · Reading Backwards',text:'La ausencia de templo significa la superación del中介 cultual: la presencia de Dios y del Cordero es el santuario. Ez 37:27 ("mi morada en medio de ellos") se cumple definitivamente. La luz de la ciudad es la gloria divina (Shekinah); las naciones caminan a esa luz y los reyes traen su gloria. La "gloria y la honra de las naciones" entran purificadas: la cultura redimida no se destruye. La puerta que no se cierra de día evoca Is 60:11: la ciudad acoge sin temor. Nada impuro entra, no por represión sino porque el mal dejó de existir.'} },
  { id:'ap47', x:1000, y:1160, cat:'esperanza', title:'Río de agua de vida', ref:'Apoc 22:1-5', verses:[{ref:'Apoc 22:1-2',text:'Luego me mostró un río limpio de agua de vida, resplandeciente como cristal, que salía del trono de Dios y del Cordero. En medio de la calle de la ciudad, y a uno y otro lado del río, estaba el árbol de la vida, que produce doce frutos, dando cada mes su fruto; y las hojas del árbol eran para la sanidad de las naciones.'},{ref:'Ez 47:1, 9',text:'Me hizo volver luego a la entrada de la casa; y he aquí waters salían de debajo del umbral de la casa hacia el oriente. Y todo ser viviente que natare por dondequiera que entren estas dos aguas, vivirá.'},{ref:'Jn 7:38',text:'El que cree en mí, como dice la Escritura, de su interior correrán ríos de agua viva.'}], comment:{author:'Síntesis basada en Craig Koester · Revelation (AYB)',text:'El río de agua de vida que sale del trono recapitula a Edén (Gn 2) y a Ezequiel 47. El árbol de la vida, perdido en Gn 3, fructifica doce veces al año: la plenitud mesiánica. Las hojas "para sanidad de las naciones" no son medicina necesaria por enfermedad sino sello de plenitud: las naciones restauradas. La maldición ha cesado (22:3). El trono compartido del Padre y del Cordero estructura la ciudad. Los siervos "verán su rostro" (cf. Mt 5:8): la visión beatífica supera a toda teología. Reinar "por los siglos" es la vocación original cumplida.'} },
  { id:'ap48', x:1230, y:1160, cat:'esperanza', title:'Vengo pronto', ref:'Apoc 22:6-11', verses:[{ref:'Apoc 22:7',text:'¡He aquí, vengo pronto! Bienaventurado el que guarda las palabras de la profecía de este libro.'},{ref:'Dn 8:17',text:'Entonces él vino adonde yo estaba; y cuando vino, me asombré, y me postré sobre mi rostro. Pero él me dijo: Entiende, hijo de hombre, porque la visión es para el tiempo del fin.'},{ref:'1 Co 16:22',text:'El que no amare al Señor Jesucristo, sea anatema. El Señor viene.'}], comment:{author:'Síntesis basada en Ian Paul · Revelation (TNTC)',text:'El "vengo pronto" de Cristo responde al "vendré" del Padre. Es promesa y amenaza: consuelo para el perseguido, advertencia al impío. La séptima bienaventuranza une escatología y ética: guardar la profecía es obedecerla, no decodificarla. Juan recibe de nuevo la orden de "no sellar" las palabras, contrapunto a Daniel 8:26 (sella la profecía) — porque el tiempo está cerca. El "injusto haga todavía injusticia" no es licencia sino constatación: el tiempo se ha estrechado, y la decisión presente se vuelve definitiva. La venida es ya, todavía no.'} },
  { id:'ap49', x:1460, y:1160, cat:'cristo', title:'Alfa y Omega, vengo pronto', ref:'Apoc 22:12-17', verses:[{ref:'Apoc 22:13',text:'Yo soy el Alfa y la Omega, el principio y el fin, el primero y el último.'},{ref:'Is 41:4',text:'¿Quién hizo y realizó esto? El que llama las generaciones desde el principio: Yo Jehová, el primero, y yo mismo con los postreros.'},{ref:'Col 1:17',text:'Y él es antes de todas las cosas, y todas las cosas en él subsisten.'}], comment:{author:'Síntesis basada en G.K. Beale · Revelation (NIVAC)',text:'Cristo habla con los atributos de YHWH (Is 41:4, 44:6, 48:12): Alfa y Omega, primero y último. La cristología del Apocalipsis culmina identificando al Cordero con el Dios de Israel. La recompensa "conmigo" es según las obras, pero el título "raíz y linaje de David" subraya el cumplimiento mesiánico. El triple "vengo" (22:7, 12, 20) introduce la parusía inminente. El Espíritu y la esposa dicen "¡Ven!"; el que oye diga "¡Ven!"; el que tiene sed venga. La cena escatológica exige doble venida: la de Cristo y la del sediento. Escatología que se vuelve evangelio.'} },
  { id:'ap50', x:1690, y:1160, cat:'esperanza', title:'Gracia del Señor Jesús', ref:'Apoc 22:18-21', verses:[{ref:'Apoc 22:21',text:'La gracia de nuestro Señor Jesucristo sea con todos vosotros. Amén.'},{ref:'Nm 6:25',text:'Jehova haga resplandecer su rostro sobre ti, y tenga de ti misericordia.'},{ref:'Ro 16:20',text:'Y el Dios de paz aplastará en breve a Satanás bajo vuestros pies. La gracia de nuestro Señor Jesucristo sea con vosotros.'}], comment:{author:'Síntesis basada en Eugene Peterson · Reversed Thunder',text:'El Apocalipsis cierra como una epístola paulina: "la gracia de nuestro Señor Jesucristo sea con todos vosotros". La revelación más tremenda termina con el saludo cotidiano de la iglesia. La advertencia contra añadir o quitar palabras evoca Dt 4:2 y Pr 30:6: el canon se cierra en Cristo. El "Amén" final es aclamación litúrgica: la comunidad ratifica. La gracia sella el libro: ni el juicio ni la consumación ahogan la misericordia. La esperanza cristiana es gracia, no amenaza; don, no mérito. El último libro no concluye con terror sino con la bendición sacerdotal cumplida en Cristo.'} },
];

const CONNECTIONS = [
  ['ap1','ap2'],
  ['ap2','ap3'],
  ['ap3','ap4'],
  ['ap4','ap5'],
  ['ap5','ap6'],
  ['ap6','ap7'],
  ['ap7','ap8'],
  ['ap9','ap10'],
  ['ap10','ap11'],
  ['ap11','ap12'],
  ['ap12','ap13'],
  ['ap13','ap14'],
  ['ap14','ap15'],
  ['ap16','ap17'],
  ['ap17','ap18'],
  ['ap18','ap19'],
  ['ap19','ap20'],
  ['ap20','ap21'],
  ['ap21','ap22'],
  ['ap22','ap23'],
  ['ap24','ap25'],
  ['ap25','ap26'],
  ['ap26','ap27'],
  ['ap27','ap28'],
  ['ap28','ap29'],
  ['ap29','ap30'],
  ['ap31','ap32'],
  ['ap32','ap33'],
  ['ap33','ap34'],
  ['ap34','ap35'],
  ['ap35','ap36'],
  ['ap36','ap37'],
  ['ap38','ap39'],
  ['ap39','ap40'],
  ['ap40','ap41'],
  ['ap41','ap42'],
  ['ap42','ap43'],
  ['ap44','ap45'],
  ['ap45','ap46'],
  ['ap46','ap47'],
  ['ap47','ap48'],
  ['ap48','ap49'],
  ['ap49','ap50'],
  ['ap8','ap9'],
  ['ap15','ap16'],
  ['ap23','ap24'],
  ['ap30','ap31'],
  ['ap37','ap38'],
  ['ap43','ap44'],
  ['ap1','ap50'],
  ['ap2','ap49'],
  ['ap13','ap38'],
  ['ap14','ap29'],
  ['ap25','ap40'],
  ['ap27','ap39'],
  ['ap34','ap36'],
  ['ap31','ap43'],
  ['ap37','ap44'],
  ['ap45','ap47'],
  ['ap46','ap50'],
  ['ap11','ap23'],
  ['ap12','ap34'],
  ['ap21','ap47'],
  ['ap9','ap43'],
  ['ap20','ap29'],
  ['ap22','ap31'],
  ['ap35','ap45'],
  ['ap24','ap44'],
  ['ap48','ap1'],
];

const CLUSTERS = [
  [
    0,
    "INTRODUCCIÓN Y SIETE CARTAS · Apoc 1-3",
    "Introducción y siete cartas a las iglesias",
    "Apoc 1:1-3:22",
    "revelación de Jesucristo, bienaventurado el que lee, visión del Hijo del Hombre, siete candeleros, Éfeso y el amor primero, Esmirna fiel hasta muerte, Pérgamo y Balaam, Tiatira y Jezabel, Sardis muerta, Filadelfia abierta, Laodicea tibia, el que tiene oído oiga"
  ],
  [
    1,
    "TRONO Y CORDERO · Apoc 4-5",
    "El trono en el cielo y el Cordero inmolado",
    "Apoc 4:1-5:14",
    "puerta abierta en el cielo, el que estaba sentado, arco iris como esmeralda, veinticuatro ancianos, cuatro seres vivientes, Santo santo santo, rollo con siete sellos, León de Judá, Cordero inmolado, cántico nuevo, doxología universal"
  ],
  [
    2,
    "SELLOS Y TROMPETAS · Apoc 6-11",
    "Los siete sellos y las siete trompetas",
    "Apoc 6:1-11:19",
    "cuatro jinetes, almas bajo el altar, temblor cósmico, 144.000 sellados, gran multitud en blanco, silencio en el cielo, siete trompetas, plagas parciales, los dos testigos, el reino del mundo"
  ],
  [
    3,
    "MUJER, DRAGÓN Y BESTIAS · Apoc 12-14",
    "La mujer, el dragón y las dos bestias",
    "Apoc 12:1-14:20",
    "mujer vestida del sol, dragón rojo, guerra en el cielo, Miguel, simiente de la mujer, bestia del mar, bestia de la tierra, marca 666, Cordero en Sión, 144.000, tres ángeles, cosecha de la tierra"
  ],
  [
    4,
    "COPAS Y BABILONIA · Apoc 15-19",
    "Las siete copas y la caída de Babilonia",
    "Apoc 15:1-19:10",
    "cántico de Moisés, siete copas de ira, Armagedón, ¡Consumado es!, la gran ramera, misterio de la mujer, caída de Babilonia, lamento de los mercaderes, aleluya, bodas del Cordero"
  ],
  [
    5,
    "VICTORIA Y MILENIO · Apoc 19-20",
    "Victoria final, milenio y juicio",
    "Apoc 19:11-20:15",
    "jinete del caballo blanco, la Palabra de Dios, bestia y falso profeta al lago de fuego, dragón atado, primer resurrección, reinar con Cristo, Gog y Magog, lago de fuego, libros abiertos, libro de la vida"
  ],
  [
    6,
    "CIELO NUEVO Y TIERRA NUEVA · Apoc 21-22",
    "Cielos nuevos, tierra nueva y consumación",
    "Apoc 21:1-22:21",
    "novia adornada, Dios habita con los hombres, enjugará toda lágrima, nueva Jerusalén, doce puertas, no hay templo, río de agua de vida, árbol de la vida, vengo pronto, Alfa y Omega, gracia del Señor Jesús"
  ]
];

const INTRO = {
  "title": "Apocalipsis",
  "subtitle": "Estructura del mapa · 7 grupos temáticos",
  "summary": "Apocalipsis es la revelación de Jesucristo que Dios le dio para mostrar a sus siervos lo que debe suceder pronto (1:1). Juan, desterrado en Patmos por la palabra de Dios y el testimonio de Jesús, recibe visiones que recodifican el Antiguo Testamento (Daniel, Ezequiel, Isaías, Éxodo, Salmos) para sostener a una iglesia perseguida bajo el poder imperial romano. Cristo se presenta como el Hijo del Hombre entronizado entre los siete candeleros (1:13-20) y dirige siete cartas a las iglesias de Asia (1-3). El trono de Dios y el Cordero inmolado ocupan el centro del cosmos (4-5): la cruz es ya el lugar de la soberanía. Los siete sellos, las siete trompetas y las siete copas despliegan el juicio parcial y progresivo sobre una humanidad impenitente (6-16). La mujer, el dragón y las dos bestias dramatizan el conflicto entre la iglesia y el imperio idolátrico (12-14). La caída de Babilonia y las bodas del Cordero celebran la derrota de la ramera y el advenimiento de la esposa (17-19). El jinete del caballo blanco, el milenio, el juicio del gran trono blanco y los cielos nuevos y tierra nueva consuman el triunfo del Cordero (19-22). La esperanza cristiana no es evasión sino liturgia: \"el Cordero los vencerá, porque él es Señor de señores y Rey de reyes; y los que están con él son llamados y elegidos y fieles\" (17:14).",
  "why_order": "El orden sigue el flujo del libro. (1) Introducción y siete cartas: la revelación de Jesucristo, la visión del Hijo del Hombre entre los candeleros y las cartas a Éfeso, Esmirna, Pérgamo, Tiatira, Sardis, Filadelfia y Laodicea (1:1-3:22). (2) Trono y Cordero: la puerta abierta en el cielo, los veinticuatro ancianos, los cuatro seres vivientes, el rollo con siete sellos, el León de Judá que es Cordero inmolado, el cántico nuevo y la doxología universal (4:1-5:14). (3) Sellos y trompetas: los cuatro jinetes, las almas bajo el altar, el temblor cósmico del sexto sello, los 144.000 sellados, la gran multitud vestida de blanco, el silencio del séptimo sello y las seis primeras trompetas (6:1-11:19). (4) Mujer, dragón y bestias: la mujer vestida del sol, la guerra de Miguel en el cielo, el dragón que persigue a la simiente, la bestia del mar, la bestia de la tierra con la marca 666, el Cordero en Sión con los 144.000 y la doble cosecha (12:1-14:20). (5) Copas y Babilonia: el cántico de Moisés y del Cordero, las siete copas de la ira, Armagedón, el \"consumado es\", la gran ramera, la caída de Babilonia y el aleluya con las bodas del Cordero (15:1-19:10). (6) Victoria y milenio: el jinete del caballo blanco, la bestia y el falso profeta al lago de fuego, el dragón atado, la primera resurrección, Gog y Magog, y el juicio del gran trono blanco (19:11-20:15). (7) Cielo nuevo: la novia que desciende, la nueva Jerusalén, Dios que habita con los suyos, el río de agua de vida, el \"vengo pronto\", el Alfa y Omega y la gracia final del Señor Jesús (21:1-22:21)."
};

const VERSIONS = {
  "apo-1:8": {
    "rvr1960": "Yo soy el Alfa y la Omega, principio y fin, dice el Señor, el que es y que era y que ha de venir, el Todopoderoso.",
    "nvi": "Yo soy el Alfa y la Omega —dice el Señor Dios—, el que es y que era y que ha de venir, el Todopoderoso.",
    "lbla": "Yo soy el Alfa y la Omega —dice el Señor Dios—, el que es y que era y que ha de venir, el Todopoderoso.",
    "note": "La RVR añade 'principio y fin' (variante textual que algunos manuscritos incluyen aquí, en eco de 21:6 y 22:13). La NVI y LBLA omiten esa cláusula. 'Pantokratōr' (Todopoderoso) es la auto-designación divina única del NT. El griego evita el futuro 'será' con el participio 'erchomenos' (el que viene), marcando la venida como acción presente. La trascendencia temporal de Dios funda la esperanza escatológica del libro."
  },
  "apo-3:20": {
    "rvr1960": "He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.",
    "nvi": "Mira que estoy a la puerta y llamo. Si alguno oye mi voz y abre la puerta, entraré, y cenaré con él, y él conmigo.",
    "lbla": "He aquí, yo estoy a la puerta y llamo; si alguno oye mi voz y abre la puerta, entraré a él, y cenaré con él, y él conmigo.",
    "note": "Las tres traducciones son prácticamente idénticas. La RVR 'estoy a la puerta' traduce 'hestēka epi tēn thyran' (perfecto, de pie); la NVI 'Mira que estoy' introduce la idea de presente continuo. 'Cenaré' (deipnēsō) evoca la cena escatológica del Cordero (19:9). La reciprocidad 'con él, y él conmigo' es mutua de mesa. La puerta es del corazón de la iglesia, no del individuo aislado: la promesa se dirige a Laodicea, comunidad tibia que Cristo busca reconquistar."
  },
  "apo-4:11": {
    "rvr1960": "Señor, digno eres de recibir la gloria y la honra y el poder; porque tú creaste todas las cosas, y por tu voluntad existen y fueron creadas.",
    "nvi": "Tú eres digno, Señor y Dios nuestro, de recibir la gloria y la honra y el poder, porque tú creaste todas las cosas; por tu voluntad existen y fueron creadas.",
    "lbla": "Señor, digno eres de recibir la gloria y la honra y el poder, porque tú creaste todas las cosas, y por tu voluntad existen y fueron creadas.",
    "note": "La NVI añade 'y Dios nuestro' (Señor y Dios), traduciendo la variante textual 'kyrios kai theos hēmōn' que la RVR/LBLA omiten. El cántico de los ancianos es confesión creacional: la adoración nace de la creatorialidad divina. 'Por tu voluntad existen y fueron creadas' (dia to thelēma sou ēsan kai ektisthēsan) distingue la existencia de la creación: Dios quiere y crea, sin mediación ni coacción. La adoración cósmica del Cordero en 5:9-14 amplía esta doxología creacional a la cristológica."
  },
  "apo-5:12": {
    "rvr1960": "que decían a gran voz: El Cordero que fue inmolado es digno de tomar el poder, las riquezas, la sabiduría, la fortaleza, la honra, la gloria y la alabanza.",
    "nvi": "Decían con fuerte voz: ¡Digno es el Cordero, al que han matado, de recibir el poder, la riqueza, la sabiduría, la fortaleza, la honra, la gloria y la alabanza!",
    "lbla": "que decían a gran voz: Digno es el Cordero que fue inmolado, de recibir el poder, las riquezas, la sabiduría, la fortaleza, la honra, la gloria y la alabanza.",
    "note": "Las tres traducciones son casi idénticas. La RVR 'que fue inmolado' traduce el participio perfecto pasivo 'esphagmenon' (estado permanente de inmolado); la NVI 'al que han matado' pierde la dimensión de estado. Los siete atributos (poder, riquezas, sabiduría, fortaleza, honra, gloria, alabanza) son plenitud. El cántico angélico corona el cántico de los redimidos (5:9-10) y anticipa la doxología cósmica de 5:13. La dignidad del Cordero nace de la cruz, no de su poder soberano sin más: la soberanía pascual es la del trono."
  },
  "apo-7:14": {
    "rvr1960": "Yo le dije: Señor, tú lo sabes. Y él me dijo: Estos son los que han salido de la gran tribulación, y han lavado sus ropas, y las han emblanquecido en la sangre del Cordero.",
    "nvi": "Le contesté: Señor, tú lo sabes. Y él me dijo: Éstos son los que han salido de la gran tribulación, y han lavado sus ropas y las han emblanquecido en la sangre del Cordero.",
    "lbla": "Y yo le respondí: Señor mío, tú lo sabes. Y él me dijo: Estos son los que vienen de la gran tribulación, y han lavado sus vestiduras y las han emblanquecido en la sangre del Cordero.",
    "note": "Las tres traducciones son casi idénticas. LBLA 'vienen de' traduce 'erchomenoi' (participio presente); RVR/NVI 'han salido de' traducen el sentido perfecto. 'Eplynan' (lavaron) y 'eleukanan' (emblanquecieron) son aoristos: acción puntual cumplida. La paradoja 'lavadas en sangre' es soteriológica: limpios por inmolación. La 'gran tribulación' (thlypsis hē megalē) no es un período futuro aislado sino la tribulación escatológica que la iglesia atraviesa entre las dos venidas (cf. Jn 16:33). El mártir es figura de todo creyente."
  },
  "apo-11:15": {
    "rvr1960": "Y el séptimo ángel tocó la trompeta, y hubo grandes voces en el cielo, que decían: Los reinos del mundo han venido a ser de nuestro Señor y de su Cristo; y él reinará por los siglos de los siglos.",
    "nvi": "El séptimo ángel tocó la trompeta, y se levantaron a gran voz en el cielo, diciendo: El reino del mundo ha venido a ser de nuestro Señor y de su Cristo; y él reinará por los siglos de los siglos.",
    "lbla": "Y el séptimo ángel tocó la trompeta; y hubo grandes voces en el cielo, que decían: El reino del mundo ha venido a ser el reino de nuestro Señor y de su Cristo, y él reinará por los siglos de los siglos.",
    "note": "La RVR 'Los reinos del mundo' traduce el plural de manuscritos inferiores; NVI y LBLA 'El reino' traducen correctamente 'hē basileia' (singular). LBLA explicita 'ha venido a ser el reino de nuestro Señor y de su Cristo'. El aoristo 'egeneto' indica acción consumada: la victoria es ya, aunque su manifestación plena aguarda. La corregencia del Padre y del Mesías (Sal 2) fundamenta la esperanza. El futuro 'basileusei' (reinará) no es cronología sino seguridad del reinado eterno."
  },
  "apo-12:11": {
    "rvr1960": "Y ellos le han vencido por medio de la sangre del Cordero, y por la palabra del testimonio de ellos; y menospreciaron sus vidas hasta la muerte.",
    "nvi": "Ellos le vencieron por medio de la sangre del Cordero y por el mensaje del testimonio de ellos, pues no amaron sus vidas sino que despreciaron la muerte.",
    "lbla": "Y ellos le vencieron por causa de la sangre del Cordero y por causa de la palabra del testimonio de ellos, y no amaron sus vidas, aun hasta la muerte.",
    "note": "Las tres traducciones son casi idénticas en lo esencial. La RVR 'por la palabra del testimonio'; la NVI 'por el mensaje del testimonio'; la LBLA 'por causa de'. La NVI 'despreciaron la muerte' parafrasea 'ouk ēgapēsan tēn psychēn autōn achri thanatou' (no amaron su vida hasta la muerte). La sangre del Cordero es base objetiva; la palabra del testimonio es proclamación subjetiva; el menosprecio de la vida es consecuencia martirial. La victoria cristiana se parece a la del Cordero: por padecimiento, no por espada."
  },
  "apo-19:16": {
    "rvr1960": "Y en su vestidura y en su muslo tiene escrito este nombre: REY DE REYES Y SEÑOR DE SEÑORES.",
    "nvi": "En su manto y en el muslo lleva escrito este título: REY DE REYES Y SEÑOR DE SEÑORES.",
    "lbla": "Y en su manto y en su muslo tiene escrito este nombre: REY DE REYES Y SEÑOR DE SEÑORES.",
    "note": "Las tres traducciones son idénticas en lo sustantivo. El título 'REY DE REYES Y SEÑOR DE SEÑORES' (Basileus basileōn kai Kyrios kyriōn) reaparece en 17:14 aplicado al Cordero, y en 1 Ti 6:15 aplicado a Dios. La inscripción en el muslo es signo de autoridad real y militar. El jinete del caballo blanco (19:11) es identificado por su nombre (19:12-13) y por este título: Cristo es el soberano universal que derrota a la bestia con la palabra de su boca (19:21). El título desmantela toda pretensión imperial de divinidad."
  },
  "apo-21:3": {
    "rvr1960": "Y oí una gran voz del cielo, que decía: He aquí el tabernáculo de Dios con los hombres, y él morará con ellos; y ellos serán su pueblo, y Dios mismo estará con ellos como su Dios.",
    "nvi": "Oí una voz que clamaba desde el trono: ¡Aquí está la morada de Dios entre los hombres! Él acampará entre ellos y ellos serán su pueblo, y Dios mismo estará con ellos y será su Dios.",
    "lbla": "Entonces oí una gran voz que decía desde el trono: He aquí, el tabernáculo de Dios está entre los hombres, y él habitará entre ellos y ellos serán su pueblo, y Dios mismo estará entre ellos como su Dios.",
    "note": "Las tres traducciones son casi idénticas en lo sustantivo. La NVI 'morada' y 'acampará' enfatiza la imagen del tabernáculo; la RVR/LBLA 'tabernáculo' y 'morará/habitará' traducen 'skēnē' y 'skēnōsei' (cf. Jn 1:14, eskēnōsen). La fórmula 'ellos serán su pueblo, y Dios mismo estará con ellos como su Dios' cumple Lv 26:12, Ez 37:27, Jr 31:33. La presencia de Dios, perdida en Gn 3 y mediada en el templo, se restaura sin mediación cultual: la ciudad entera es santuario. La esperanza cristiana es presencia, no evasión."
  }
};

const ORIGINAL_TEXTS = {
  "apo-1:1": {
    "greek": "Ἀποκάλυψις Ἰησοῦ Χριστοῦ, ἣν ἔδωκεν αὐτῷ ὁ θεὸς δεῖξαι τοῖς δούλοις αὐτοῦ, ἃ δεῖ γενέσθαι ἐν τάχει, καὶ ἐσήμανεν ἀποστείλας διὰ τοῦ ἀγγέλου αὐτοῦ τῷ δούλῳ αὐτοῦ Ἰωάννῃ",
    "translit": "Apokalypsis Iēsou Christou, hēn edōken autō ho theos deixai tois doulois autou, ha dei genesthai en tachei, kai esēmanen aposteilas dia tou angelou autou tō doulō autou Iōannē",
    "interlinear": [
      {
        "greek": "Ἀποκάλυψις Ἰησοῦ Χριστοῦ",
        "translit": "Apokalypsis Iēsou Christou",
        "gloss": "Revelación de Jesucristo",
        "parse": "nominativo + genitivos (apokalypsis = desvelamiento)"
      },
      {
        "greek": "ἣν ἔδωκεν αὐτῷ ὁ θεός",
        "translit": "hēn edōken autō ho theos",
        "gloss": "que Dios le dio",
        "parse": "acusativo relativo + aoristo + dativo + nominativo (didōmi = dar)"
      },
      {
        "greek": "δεῖξαι τοῖς δούλοις αὐτοῦ",
        "translit": "deixai tois doulois autou",
        "gloss": "para mostrar a sus siervos",
        "parse": "aoristo infinitivo + dativo (deiknymi = mostrar, doulos = siervo)"
      },
      {
        "greek": "ἃ δεῖ γενέσθαι ἐν τάχει",
        "translit": "ha dei genesthai en tachei",
        "gloss": "las cosas que deben suceder pronto",
        "parse": "acusativo relativo + verbo impersonal + aoristo infinitivo + dativo (dei = es necesario, tachos = rapidez)"
      },
      {
        "greek": "ἐσήμανεν ἀποστείλας",
        "translit": "esēmanen aposteilas",
        "gloss": "la declaró enviándola",
        "parse": "aoristo + aoristo participio (sēmainō = significar, señalar)"
      }
    ],
    "note": "'Apokalypsis' da título y género al libro: no es código esotérico sino descorre del velo divino. La cadena de transmisión (Dios → Cristo → ángel → Juan → siervos) subraya la fidelidad mediadora. 'Dei genesthai' (debe suceder) introduce la categoría apocalíptica de necesidad teológica. 'En tachei' (pronto, en rapidez) no es mera cronología sino urgencia escatológica: el tiempo de la iglesia es siempre tiempo último. 'Esēmanen' (significó, simbolizó) anuncia el lenguaje simbólico del libro."
  },
  "apo-1:8": {
    "greek": "Ἐγώ εἰμι τὸ Ἄλφα καὶ τὸ Ὦ, λέγει κύριος ὁ θεός, ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος, ὁ παντοκράτωρ",
    "translit": "Egō eimi to Alpha kai to Ō, legei kyrios ho theos, ho ōn kai ho ēn kai ho erchomenos, ho pantokratōr",
    "interlinear": [
      {
        "greek": "Ἐγώ εἰμι τὸ Ἄλφα καὶ τὸ Ὦ",
        "translit": "Egō eimi to Alpha kai to Ō",
        "gloss": "Yo soy el Alfa y la Omega",
        "parse": "pronombre + presente + articulo + nominativos (alfa/omega = primera/última letra)"
      },
      {
        "greek": "λέγει κύριος ὁ θεός",
        "translit": "legei kyrios ho theos",
        "gloss": "dice el Señor Dios",
        "parse": "presente + nominativo + articulo + nominativo (kyrios = Señor)"
      },
      {
        "greek": "ὁ ὢν καὶ ὁ ἦν καὶ ὁ ἐρχόμενος",
        "translit": "ho ōn kai ho ēn kai ho erchomenos",
        "gloss": "el que es y el que era y el que viene",
        "parse": "articulo + participios (eimi = ser, erchomai = venir)"
      },
      {
        "greek": "ὁ παντοκράτωρ",
        "translit": "ho pantokratōr",
        "gloss": "el Todopoderoso",
        "parse": "articulo + nominativo (pantokratōr = soberano de todo)"
      }
    ],
    "note": "La fórmula divina del Apocalipsis combina el Alfa/Omega (primera/última letra griega) con la triple temporalidad (es/era/viene) y el título 'pantokratōr' (Todopoderoso, sólo aquí en el NT como auto-designación divina). El griego evade el futuro 'será' con el participio 'erchomenos' (el que viene), marcando la venida como acción presente. La trascendencia temporal de Dios funda la esperanza escatológica. La misma fórmula se aplica a Cristo en 22:13, afirmación cristológica máxima."
  },
  "apo-1:17-18": {
    "greek": "καὶ ὅτε εἶδον αὐτόν, ἔπεσα πρὸς τοὺς πόδας αὐτοῦ ὡς νεκρός· καὶ ἔθηκεν τὴν δεξιὰν αὐτοῦ ἐπ' ἐμὲ λέγων· μὴ φοβοῦ· ἐγώ εἰμι ὁ πρῶτος καὶ ὁ ἔσχατος, καὶ ὁ ζῶν, καὶ ἐγενόμην νεκρὸς καὶ ἰδοὺ ζῶν εἰμι εἰς τοὺς αἰῶνας τῶν αἰώνων",
    "translit": "kai hote eidon auton, epesa pros tous podas autou hōs nekros· kai ethēken tēn dexian autou ep' eme legōn· mē phobou· egō eimi ho prōtos kai ho eschatos, kai ho zōn, kai egenomēn nekros kai idou zōn eimi eis tous aiōnas tōn aiōnōn",
    "interlinear": [
      {
        "greek": "ἔπεσα πρὸς τοὺς πόδας αὐτοῦ",
        "translit": "epesa pros tous podas autou",
        "gloss": "caí a sus pies",
        "parse": "aoristo + preposicion + acusativo (piptō = caer)"
      },
      {
        "greek": "ὡς νεκρός",
        "translit": "hōs nekros",
        "gloss": "como muerto",
        "parse": "comparativo + adjetivo (nekros = muerto)"
      },
      {
        "greek": "μὴ φοβοῦ",
        "translit": "mē phobou",
        "gloss": "no temas",
        "parse": "negacion + presente medio imperativo (phobeomai = temer)"
      },
      {
        "greek": "ἐγώ εἰμι ὁ πρῶτος καὶ ὁ ἔσχατος",
        "translit": "egō eimi ho prōtos kai ho eschatos",
        "gloss": "yo soy el primero y el último",
        "parse": "pronombre + presente + nominativos (prōtos, eschatos)"
      },
      {
        "greek": "ὁ ζῶν, καὶ ἐγενόμην νεκρὸς",
        "translit": "ho zōn, kai egenomēn nekros",
        "gloss": "el que vivo, y fui muerto",
        "parse": "participio + aoristo + adjetivo (zaō = vivir, ginomai = llegar a ser)"
      },
      {
        "greek": "ζῶν εἰμι εἰς τοὺς αἰῶνας",
        "translit": "zōn eimi eis tous aiōnas",
        "gloss": "vivo por los siglos",
        "parse": "participio + presente + preposicion + acusativo (aiōn = edad/siglo)"
      }
    ],
    "note": "La cristofanía combina Isaías 41:4 ('primero y último') con Daniel 10 (caída como muerto) y la tradición pascual ('estuve muerto, vivo'). El Cristo entronizado porta los atributos de YHWH: 'prōtos kai eschatos' es auto-designación divina en Is 44:6; 48:12. La paradoja 'vivo-y-fui-muerto-y-vivo' condensa el misterio pascual: la cruz ya no niega la divinidad, la confirma. El 'mē phobou' es la palabra pastoral del Resucitado: la teofanía no destruye al vidente sino que lo comisiona."
  },
  "apo-3:20": {
    "greek": "ἰδοὺ ἕστηκα ἐπὶ τὴν θύραν καὶ κρούω· ἐάν τις ἀκούσῃ τῆς φωνῆς μου καὶ ἀνοίξῃ τὴν θύραν, εἰσελεύσομαι πρὸς αὐτὸν καὶ δειπνήσω μετ' αὐτοῦ καὶ αὐτὸς μετ' ἐμοῦ",
    "translit": "idou hestēka epi tēn thyran kai krouō· ean tis akousē tēs phōnēs mou kai anoixē tēn thyran, eiseleusomai pros auton kai deipnēsō met' autou kai autos met' emou",
    "interlinear": [
      {
        "greek": "ἕστηκα ἐπὶ τὴν θύραν",
        "translit": "hestēka epi tēn thyran",
        "gloss": "he estado de pie en la puerta",
        "parse": "perfecto activo + preposicion + acusativo (histēmi = estar de pie)"
      },
      {
        "greek": "καὶ κρούω",
        "translit": "kai krouō",
        "gloss": "y llamo",
        "parse": "presente activo (krouō = golpear, llamar)"
      },
      {
        "greek": "ἐάν τις ἀκούσῃ",
        "translit": "ean tis akousē",
        "gloss": "si alguno oye",
        "parse": "condicion + subjuntivo (akouō = oir)"
      },
      {
        "greek": "ἀνοίξῃ τὴν θύραν",
        "translit": "anoixē tēn thyran",
        "gloss": "(si) abre la puerta",
        "parse": "subjuntivo aoristo + acusativo (anoigō = abrir)"
      },
      {
        "greek": "εισελεύσομαι πρὸς αὐτὸν",
        "translit": "eiseleusomai pros auton",
        "gloss": "entraré a él",
        "parse": "futuro medio + preposicion + acusativo (eiserchomai = entrar)"
      },
      {
        "greek": "δειπνήσω μετ' αὐτοῦ",
        "translit": "deipnēsō met' autou",
        "gloss": "cenaré con él",
        "parse": "futuro activo + preposicion + genitivo (deipneō = cenar)"
      }
    ],
    "note": "El perfecto 'hestēka' (he estado y sigo de pie) subraya la paciencia persistente de Cristo a la puerta. El 'krouō' (llamar) es golpear continuo: el presente indica acción en curso. La condicional 'ean tis' abre universalmente: cualquiera puede abrir. La promesa doble 'deipnēsō met' autou kai autos met' emou' es reciprocidad de mesa: la cena escatológica del Cordero (19:9) anticipada en el banquete íntimo. La imagen no es del Cristo ausente sino del Señor exaltado que busca comunión con la iglesia tibia."
  },
  "apo-4:8": {
    "greek": "Ἅγιος, ἅγιος, ἅγιος, κύριος ὁ θεὸς ὁ παντοκράτωρ, ὁ ἦν καὶ ὁ ὢν καὶ ὁ ἐρχόμενος",
    "translit": "Hagios, hagios, hagios, kyrios ho theos ho pantokratōr, ho ēn kai ho ōn kai ho erchomenos",
    "interlinear": [
      {
        "greek": "Ἅγιος, ἅγιος, ἅγιος",
        "translit": "Hagios, hagios, hagios",
        "gloss": "Santo, santo, santo",
        "parse": "nominativo triple (hagios = santo, separado)"
      },
      {
        "greek": "κύριος ὁ θεὸς",
        "translit": "kyrios ho theos",
        "gloss": "Señor Dios",
        "parse": "nominativo + articulo + nominativo"
      },
      {
        "greek": "ὁ παντοκράτωρ",
        "translit": "ho pantokratōr",
        "gloss": "el Todopoderoso",
        "parse": "articulo + nominativo (pantokratōr = soberano de todo)"
      },
      {
        "greek": "ὁ ἦν καὶ ὁ ὢν",
        "translit": "ho ēn kai ho ōn",
        "gloss": "el que era y el que es",
        "parse": "articulo + imperfecto + articulo + participio presente"
      },
      {
        "greek": "καὶ ὁ ἐρχόμενος",
        "translit": "kai ho erchomenos",
        "gloss": "y el que viene",
        "parse": "articulo + participio presente medio (erchomai = venir)"
      }
    ],
    "note": "El trisagio isaiano (Is 6:3) se actualiza con la fórmula temporal del Apocalipsis: era, es, viene. El griego evita el futuro 'será' y usa el participio 'erchomenos', subrayando la venida como acto. La triple santidad afirma la trascendencia absoluta de Dios; 'pantokratōr' (Todopoderoso) lo declara soberano activo, no pasivo. El orden 'era-es-viene' invierte la lectura cronológica y sitúa la venida dentro del presente divino. La adoración de los seres vivientes es incesante: la creación no cesa de confesar la santidad de su Creador."
  },
  "apo-5:6": {
    "greek": "καὶ εἶδον ἐν μέσῳ τοῦ θρόνου καὶ τῶν τεσσάρων ζῴων καὶ ἐν μέσῳ τῶν πρεσβυτέρων ἀρνίον ἑστηκὸς ὡς ἐσφαγμένον, ἔχον κέρατα ἑπτά καὶ ὀφθαλμοὺς ἑπτά, οἵ εἰσιν τὰ ἑπτὰ πνεύματα τοῦ θεοῦ ἀποσταλέντα εἰς πᾶσαν τὴν γῆν",
    "translit": "kai eidon en mesō tou thronou kai tōn tessarōn zōōn kai en mesō tōn presbyterōn arnion hestēkos hōs esphagmenon, echon kerata hepta kai ophthalmous hepta, hoi eisin ta hepta pneumata tou theou apostalenta eis pasan tēn gēn",
    "interlinear": [
      {
        "greek": "ἀρνίον ἑστηκὸς",
        "translit": "arnion hestēkos",
        "gloss": "un cordero de pie",
        "parse": "nominativo + participio perfecto (arnion = corderito, histēmi = estar de pie)"
      },
      {
        "greek": "ὡς ἐσφαγμένον",
        "translit": "hōs esphagmenon",
        "gloss": "como inmolado",
        "parse": "comparativo + participio perfecto pasivo (sphazō = degollar)"
      },
      {
        "greek": "ἔχον κέρατα ἑπτά",
        "translit": "echon kerata hepta",
        "gloss": "teniendo siete cuernos",
        "parse": "participio presente + acusativo (keras = cuerno, símbolo de poder)"
      },
      {
        "greek": "καὶ ὀφθαλμοὺς ἑπτά",
        "translit": "kai ophthalmous hepta",
        "gloss": "y siete ojos",
        "parse": "acusativo (ophthalmos = ojo)"
      },
      {
        "greek": "τὰ ἑπτὰ πνεύματα τοῦ θεοῦ",
        "translit": "ta hepta pneumata tou theou",
        "gloss": "los siete Espíritus de Dios",
        "parse": "articulo + nominativo + genitivo (pneuma = espíritu)"
      },
      {
        "greek": "ἀποσταλέντα εἰς πᾶσαν τὴν γῆν",
        "translit": "apostalenta eis pasan tēn gēn",
        "gloss": "enviados por toda la tierra",
        "parse": "participio perfecto pasivo + preposicion + acusativo (apostellō = enviar)"
      }
    ],
    "note": "'Arnion' (corderito) es diminutivo usado 29 veces en el Apocalipsis para Cristo, sólo una vez en el resto del NT (Jn 21:15). 'Hestēkos' (de pie, perfecto) y 'esphagmenon' (inmolado, perfecto pasivo) combinan dos realidades permanentes: la vida pascual y las heridas presentes en el trono. Los siete cuernos (poder pleno) y siete ojos (omnisciencia) identifican al Cordero con el trono. Los siete Espíritus enviados por toda la tierra evocan Zac 4:10: el Cordero es el lugar de la presencia universal del Espíritu. La paradoja 'Cordero inmolado que reina' define la teología del libro."
  },
  "apo-5:12": {
    "greek": "ἄξιόν ἐστιν τὸ ἀρνίον τὸ ἐσφαγμένον λαβεῖν τὴν δύναμιν καὶ πλοῦτον καὶ σοφίαν καὶ ἰσχὺν καὶ τιμὴν καὶ δόξαν καὶ εὐλογίαν",
    "translit": "axion estin to arnion to esphagmenon labein tēn dynamin kai plouton kai sophian kai ischyn kai timēn kai doxan kai eulogian",
    "interlinear": [
      {
        "greek": "ἄξιόν ἐστιν τὸ ἀρνίον",
        "translit": "axion estin to arnion",
        "gloss": "digno es el Cordero",
        "parse": "adjetivo nominativo + presente + articulo + nominativo (axios = digno)"
      },
      {
        "greek": "τὸ ἐσφαγμένον",
        "translit": "to esphagmenon",
        "gloss": "el inmolado",
        "parse": "articulo + participio perfecto pasivo (sphazō = degollar)"
      },
      {
        "greek": "λαβεῖν",
        "translit": "labein",
        "gloss": "recibir",
        "parse": "aoristo infinitivo activo (lambanō = tomar)"
      },
      {
        "greek": "τὴν δύναμιν καὶ πλοῦτον",
        "translit": "tēn dynamin kai plouton",
        "gloss": "el poder y la riqueza",
        "parse": "acusativos (dynamis, ploutos)"
      },
      {
        "greek": "καὶ σοφίαν καὶ ἰσχὺν",
        "translit": "kai sophian kai ischyn",
        "gloss": "y la sabiduría y la fortaleza",
        "parse": "acusativos (sophia, ischys)"
      },
      {
        "greek": "καὶ τιμὴν καὶ δόξαν καὶ εὐλογίαν",
        "translit": "kai timēn kai doxan kai eulogian",
        "gloss": "y la honra y la gloria y la alabanza",
        "parse": "acusativos (timē, doxa, eulogia)"
      }
    ],
    "note": "La doxología angélica asigna al Cordero siete atributos (poder, riqueza, sabiduría, fortaleza, honra, gloria, alabanza), numeración de plenitud. 'Axion' (digno) es término litúrgico: el Cordero es digno porque 'fue inmolado' (perfecto pasivo) y 'compró con su sangre' (v.9). Las tres primeras (poder, riqueza, sabiduría) remiten a la soberanía y al gobierno; las cuatro últimas (fortaleza, honra, gloria, alabanza) son respuesta adorante. El cántico del v.13 añadirá 'al que está sentado en el trono y al Cordero' la bendición, honra, gloria y dominio por los siglos: la ditheotes cultual del Padre y del Cordero."
  },
  "apo-7:9-10": {
    "greek": "μετὰ τοῦτον εἶδον, καὶ ἰδοὺ ὄχλος πολύς, ὃν ἀριθμῆσαι αὐτὸν οὐδεὶς ἐδύνατο, ἐκ παντὸς ἔθνους καὶ φυλῶν καὶ λαῶν καὶ γλωσσῶν ἑστῶτες ἐνώπιον τοῦ θρόνου καὶ ἐνώπιον τοῦ ἀρνίου... καὶ κράζουσιν φωνῇ μεγάλῃ λέγοντες· ἡ σωτηρία τῷ θεῷ ἡμῶν τῷ καθημένῳ ἐπὶ τῷ θρόνῳ καὶ τῷ ἀρνίῳ",
    "translit": "meta touton eidon, kai idou ochlos polys, hon arithmēsai auton oudeis edynato, ek pantos ethnous kai phylōn kai laōn kai glōssōn hestōtes enōpion tou thronou kai enōpion tou arniou... kai krazousin phōnē megalē legontes· hē sōtēria tō theō hēmōn tō kathēmenō epi tō thrōnō kai tō arniō",
    "interlinear": [
      {
        "greek": "ὄχλος πολύς",
        "translit": "ochlos polys",
        "gloss": "una gran multitud",
        "parse": "nominativo + adjetivo (ochlos = muchedumbre, polys = mucho)"
      },
      {
        "greek": "ὃν ἀριθμῆσαι οὐδεὶς ἐδύνατο",
        "translit": "hon arithmēsai oudeis edynato",
        "gloss": "que nadie podía contar",
        "parse": "acusativo relativo + aoristo infinitivo + negativo + imperfeto (arithmeō = contar)"
      },
      {
        "greek": "ἐκ παντὸς ἔθνους καὶ φυλῶν",
        "translit": "ek pantos ethnous kai phylōn",
        "gloss": "de toda nación y tribus",
        "parse": "preposicion + genitivos (ethnos, phylē)"
      },
      {
        "greek": "καὶ λαῶν καὶ γλωσσῶν",
        "translit": "kai laōn kai glōssōn",
        "gloss": "y pueblos y lenguas",
        "parse": "genitivos (laos, glōssa)"
      },
      {
        "greek": "ἑστῶτες ἐνώπιον τοῦ θρόνου",
        "translit": "hestōtes enōpion tou thronou",
        "gloss": "de pie delante del trono",
        "parse": "participio perfecto + preposicion + genitivo (histēmi, enōpion)"
      },
      {
        "greek": "ἡ σωτηρία τῷ θεῷ... καὶ τῷ ἀρνίῳ",
        "translit": "hē sōtēria tō theō... kai tō arniō",
        "gloss": "la salvación a nuestro Dios... y al Cordero",
        "parse": "nominativo + dativos (sōtēria = salvación, theos, arnion)"
      }
    ],
    "note": "La cuádruple fórmula 'nación, tribu, pueblo, lengua' (cf. 5:9; 13:7) recorre el Apocalipsis como sello de universalidad. La multitud innumerable cumple la promesa abrahámica (Gn 15:5). 'Hestōtes' (de pie) es posición de vencedores, no de víctimas. La salvación (sōtēria) se atribuye al Dios entronizado y al Cordero: la soteriología es cristológica y teológica a la vez. La 'voz grande' (phōnē megalē) resuena como aclamación litúrgica cósmica. La multitud ya está, no espera estar: la esperanza escatológica tiene un presente doxológico."
  },
  "apo-11:15": {
    "greek": "καὶ ἐγένετο φωνὴ μεγάλη ἐν τῷ οὐρανῷ λέγουσα· ἐγένετο ἡ βασιλεία τοῦ κόσμου τοῦ κυρίου ἡμῶν καὶ τοῦ Χριστοῦ αὐτοῦ, καὶ βασιλεύσει εἰς τοὺς αἰῶνας τῶν αἰώνων",
    "translit": "kai egeneto phōnē megalē en tō ouranō legousa· egeneto hē basileia tou kosmou tou kyriou hēmōn kai tou Christou autou, kai basileusei eis tous aiōnas tōn aiōnōn",
    "interlinear": [
      {
        "greek": "φωνὴ μεγάλη ἐν τῷ οὐρανῷ",
        "translit": "phōnē megalē en tō ouranō",
        "gloss": "una gran voz en el cielo",
        "parse": "nominativo + adjetivo + preposicion + dativo"
      },
      {
        "greek": "ἐγένετο ἡ βασιλεία",
        "translit": "egeneto hē basileia",
        "gloss": "ha venido a ser el reino",
        "parse": "aoristo + articulo + nominativo (ginomai, basileia)"
      },
      {
        "greek": "τοῦ κόσμου",
        "translit": "tou kosmou",
        "gloss": "del mundo",
        "parse": "genitivo (kosmos = mundo ordenado)"
      },
      {
        "greek": "τοῦ κυρίου ἡμῶν",
        "translit": "tou kyriou hēmōn",
        "gloss": "de nuestro Señor",
        "parse": "genitivo + pronombre genitivo"
      },
      {
        "greek": "καὶ τοῦ Χριστοῦ αὐτοῦ",
        "translit": "kai tou Christou autou",
        "gloss": "y de su Cristo",
        "parse": "genitivo + genitivo (Christos = Ungido, Mesías)"
      },
      {
        "greek": "βασιλεύσει εἰς τοὺς αἰῶνας",
        "translit": "basileusei eis tous aiōnas",
        "gloss": "reinará por los siglos",
        "parse": "futuro activo + preposicion + acusativo (basileuō = reinar)"
      }
    ],
    "note": "El séptimo toque de trompeta proclama el cumplimiento del Sal 2 y de Dn 7: el reino del mundo se ha vuelto el reino del Señor y de su Cristo. 'Egeneto' (aoristo) indica acción puntual consumada, no proceso: la victoria es ya. La coordinación 'tou kyriou hēmōn kai tou Christou autou' revela la corregencia del Padre y del Mesías. El futuro 'basileusei' no es cronología sino seguridad: el reino eterno se despliega sin retroceso. El cántico transita de la consumación ('ha venido a ser') a la promesa ('reinará por los siglos'): el tiempo escatológico funde pasado, presente y futuro en la soberanía del Cordero."
  },
  "apo-12:11": {
    "greek": "καὶ αὐτοὶ ἐνίκησαν αὐτὸν διὰ τὸ αἷμα τοῦ ἀρνίου καὶ διὰ τὸν λόγον τῆς μαρτυρίας αὐτῶν, καὶ οὐκ ἠγάπησαν τὴν ψυχὴν αὐτῶν ἄχρι θανάτου",
    "translit": "kai autoi enikēsan auton dia to haima tou arniou kai dia ton logon tēs martyrias autōn, kai ouk ēgapēsan tēn psychēn autōn achri thanatou",
    "interlinear": [
      {
        "greek": "αὐτοὶ ἐνίκησαν αὐτὸν",
        "translit": "autoi enikēsan auton",
        "gloss": "ellos le vencieron",
        "parse": "pronombre nominativo + aoristo + acusativo (nikaō = vencer)"
      },
      {
        "greek": "διὰ τὸ αἷμα τοῦ ἀρνίου",
        "translit": "dia to haima tou arniou",
        "gloss": "por la sangre del Cordero",
        "parse": "preposicion + acusativo + genitivo (haima = sangre)"
      },
      {
        "greek": "διὰ τὸν λόγον τῆς μαρτυρίας",
        "translit": "dia ton logon tēs martyrias",
        "gloss": "por la palabra del testimonio",
        "parse": "preposicion + acusativo + genitivo (logos, martyria)"
      },
      {
        "greek": "οὐκ ἠγάπησαν τὴν ψυχὴν αὐτῶν",
        "translit": "ouk ēgapēsan tēn psychēn autōn",
        "gloss": "no amaron su vida",
        "parse": "negativo + aoristo + acusativo + pronombre (agapaō, psychē)"
      },
      {
        "greek": "ἄχρι θανάτου",
        "translit": "achri thanatou",
        "gloss": "hasta la muerte",
        "parse": "preposicion + genitivo (thanatos = muerte)"
      }
    ],
    "note": "El vencimiento de Satanás tiene tres elementos: la sangre del Cordero (base objetiva), la palabra del testimonio (proclamación subjetiva) y el menosprecio de la vida propia hasta la muerte (consecuencia martirial). 'Enikēsan' (aoristo) indica victoria consumada, no parcial: el acusador ya está derrotado. La sangre del Cordero es base, no el valor del mártir; pero la sangre se aplica por el testimonio verbal. 'Ouk ēgapēsan tēn psychēn' evoca Jn 12:25: el que aborrece su vida en este mundo la guardará para vida eterna. La victoria cristiana se parece a la del Cordero: por padecimiento, no por espada."
  },
  "apo-13:8": {
    "greek": "καὶ προσκυνήσουσιν αὐτῷ πάντες οἱ κατοικοῦντες ἐπὶ τῆς γῆς, οὗ οὐ γέγραπται τὸ ὄνομα αὐτοῦ ἐν τῷ βιβλίῳ τῆς ζωῆς τοῦ ἀρνίου τοῦ ἐσφαγμένου ἀπὸ καταβολῆς κόσμου",
    "translit": "kai proskynēsousin autō pantes hoi katoikountes epi tēs gēs, hou ou gegraptai to onoma autou en tō biblīō tēs zōēs tou arniou tou esphagmenou apo katabolēs kosmou",
    "interlinear": [
      {
        "greek": "προσκυνήσουσιν αὐτῷ",
        "translit": "proskynēsousin autō",
        "gloss": "adorarán a la bestia",
        "parse": "futuro activo + dativo (proskyneō = postrarse)"
      },
      {
        "greek": "πάντες οἱ κατοικοῦντες ἐπὶ τῆς γῆς",
        "translit": "pantes hoi katoikountes epi tēs gēs",
        "gloss": "todos los que habitan sobre la tierra",
        "parse": "adjetivo + articulo + participio + preposicion + genitivo (katoikeō = habitar)"
      },
      {
        "greek": "οὗ οὐ γέγραπται",
        "translit": "hou ou gegraptai",
        "gloss": "cuyo (nombre) no ha sido escrito",
        "parse": "pronombre relativo + negativo + perfecto pasivo (graphō = escribir)"
      },
      {
        "greek": "τὸ ὄνομα αὐτοῦ",
        "translit": "to onoma autou",
        "gloss": "el nombre de él",
        "parse": "articulo + nominativo + pronombre genitivo (onoma = nombre)"
      },
      {
        "greek": "ἐν τῷ βιβλίῳ τῆς ζωῆς",
        "translit": "en tō biblīō tēs zōēs",
        "gloss": "en el libro de la vida",
        "parse": "preposicion + dativo + genitivo (biblion, zōē)"
      },
      {
        "greek": "τοῦ ἀρνίου τοῦ ἐσφαγμένου",
        "translit": "tou arniou tou esphagmenou",
        "gloss": "del Cordero inmolado",
        "parse": "genitivo + articulo + participio perfecto pasivo"
      },
      {
        "greek": "ἀπὸ καταβολῆς κόσμου",
        "translit": "apo katabolēs kosmou",
        "gloss": "desde la fundación del mundo",
        "parse": "preposicion + genitivos (katabolē = fundación, kosmos = mundo)"
      }
    ],
    "note": "La frase 'del Cordero inmolado desde la fundación del mundo' admite dos lecturas: o la inmolación ocurrió desde la fundación (decreto eterno de la cruz) o la inscripción en el libro fue desde la fundación. El contexto (cf. 17:8) apoya lo segundo: el libro existe desde la creación, y los nombres inscritos son preservados de la idolatría bestial. La cruz es el evento histórico que activa el decreto eterno. 'Los que habitan sobre la tierra' (katoikountes epi tēs gēs) es término técnico del Apocalipsis para los no redimidos, en contraste con los 'que tienen su ciudadanía en el cielo' (Fil 3:20). El libro de la vida garantiza la perseverancia de los elegidos."
  },
  "apo-21:3": {
    "greek": "καὶ ἤκουσα φωνῆς μεγάλης ἐκ τοῦ θρόνου λέγουσης· ἰδοὺ ἡ σκηνὴ τοῦ θεοῦ μετὰ τῶν ἀνθρώπων, καὶ σκηνώσει μετ' αὐτῶν, καὶ αὐτοὶ λαοὶ αὐτοῦ ἔσονται, καὶ αὐτὸς ὁ θεὸς μετ' αὐτῶν ἔσται",
    "translit": "kai ēkousa phōnēs megalēs ek tou thronou legousēs· idou hē skēnē tou theou meta tōn anthrōpōn, kai skēnōsei met' autōn, kai autoi laoi autou esontai, kai autos ho theos met' autōn estai",
    "interlinear": [
      {
        "greek": "φωνῆς μεγάλης ἐκ τοῦ θρόνου",
        "translit": "phōnēs megalēs ek tou thronou",
        "gloss": "una gran voz del trono",
        "parse": "genitivo + adjetivo + preposicion + genitivo"
      },
      {
        "greek": "ἡ σκηνὴ τοῦ θεοῦ",
        "translit": "hē skēnē tou theou",
        "gloss": "la morada (tienda) de Dios",
        "parse": "articulo + nominativo + genitivo (skēnē = tienda, tabernáculo)"
      },
      {
        "greek": "μετὰ τῶν ἀνθρώπων",
        "translit": "meta tōn anthrōpōn",
        "gloss": "con los hombres",
        "parse": "preposicion + genitivo (anthrōpos = hombre)"
      },
      {
        "greek": "σκηνώσει μετ' αὐτῶν",
        "translit": "skēnōsei met' autōn",
        "gloss": "morará con ellos",
        "parse": "futuro activo + preposicion + pronombre (skēnoō = tabernacular)"
      },
      {
        "greek": "αὐτοὶ λαοὶ αὐτοῦ ἔσονται",
        "translit": "autoi laoi autou esontai",
        "gloss": "ellos serán pueblos de él",
        "parse": "pronombre + nominativo plural + pronombre + futuro (laos = pueblo)"
      },
      {
        "greek": "αὐτὸς ὁ θεὸς μετ' αὐτῶν ἔσται",
        "translit": "autos ho theos met' autōn estai",
        "gloss": "Dios mismo estará con ellos",
        "parse": "pronombre + articulo + nominativo + preposicion + pronombre + futuro (eimi)"
      }
    ],
    "note": "'Skēnē' (tienda, tabernáculo) y 'skēnōsei' (morará, tabernaculará) evocan el tabernáculo del desierto y Jn 1:14 ('el Verbo habitó entre nosotros', eskēnōsen). La presencia de Dios, perdida en Gn 3 y mediada en el templo, se restaura definitivamente sin mediación cultual. 'Laoi' (pueblos, plural) cumple la promesa a Abrahán: la pluralidad étnica se mantiene en la unidad de la morada divina. La fórmula 'yo seré su Dios y ellos serán mi pueblo' (cf. Lv 26:12; Ez 37:27; 2 Co 6:16) alcanza su cumplimiento escatológico. La esperanza cristiana es inmanentemente trinitaria: el Padre habita, el Cordero es el templo, el Espíritu es el río de vida."
  }
};

const ADDITIONAL_COMMENTS = {
  "ap1": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIVAC)",
      "text": "Beale lee el primer versículo como definición programática del libro: 'apokalypsis' no es género secreto sino desvelamiento cristocéntrico. La cadena de transmisión muestra la fidelidad mediadora: Dios da a Cristo, Cristo da al ángel, el ángel a Juan, Juan a los siervos. La bienaventuranza inaugural hace del lector-orante un participante litúrgico, no un curioso escatológico. La iglesia lee el Apocalipsis en voz alta en el culto: hay que leer, oír y guardar."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry leía el Apocalipsis como libro de consolación práctica para la iglesia militante. La cadena de transmisión (Dios → Cristo → ángel → Juan → siervos) muestra la condescendencia divina: la verdad celestial baja al nivel de los siervos. La bienaventuranza del que lee, oye y guarda une liturgia y obediencia: el libro no se descifra, se vive. Henry veía en 'lo que debe suceder pronto' la certeza del gobierno divino sobre la historia. La iglesia que lee esperanzadamente es iglesia que obedece gozosamente."
    }
  ],
  "ap2": [
    {
      "author": "Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine",
      "text": "Caird lee la cristofanía de Patmos como la teofanía del Resucitado: Cristo aparece con los atributos divinos del Anciano de días. Los siete candeleros identifican a Jesús como YHWH entronizado en medio de su iglesia. El 'no temas' es palabra pastoral: la teofanía no destruye al vidente sino que lo comisiona. Las llaves de la muerte y del Hades proclaman a Cristo como vencedor del sepulcro."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Juan",
      "text": "Crisóstomo ve en la voz 'como trompeta' y en los ojos 'como llama de fuego' la divinidad de Cristo manifestada en su humanidad glorificada. La caída de Juan 'como muerto' es la postura del profeta ante la gloria (cf. Dn 10). La diestra que toca al vidente es el gesto pastoral del Resucitado: la teología del Apocalipsis nace del consuelo, no del terror. Cristo exaltado es el Cristo cercano."
    }
  ],
  "ap3": [
    {
      "author": "Síntesis basada en Ian Paul · Revelation (TNTC)",
      "text": "Ian Paul ve en Éfeso la paradoja de la ortodoxia sin adoración: la iglesia puede defender la verdad y abandonar al Amado. El 'primer amor' no es emoción inicial sino la erótica del desposorio juvenil (Jer 2:2). El árbol de la vida prometido al vencedor remite a Gn 2-3: recuperar el amor es reentrar al Edén. El arrepentimiento es retorno a las 'primeras obras', no nostalgia sentimental."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Reversed Thunder",
      "text": "Peterson lee la carta a Éfeso como diagnóstico de la rigidez ortodoxa: la verdad sin amor se vuelve inquisición. La iglesia laboral, paciente, ortodoxa, puede ser iglesia muerta. El 'primer amor' es la adoración nupcial que la rutina sofoca. Cristo camina entre los candeleros y examina el corazón, no sólo la doctrina. La promesa del árbol de la vida es reentrada al Edén por la puerta del arrepentimiento."
    }
  ],
  "ap4": [
    {
      "author": "Síntesis basada en William Barclay · The Revelation of John (DSB)",
      "text": "Barclay sitúa Esmirna en el contexto del culto imperial y de la denuncia a la sinagoga satánica (2:9). La 'corona de la vida' juguea con la corona cívica de Esmirna, 'la corona de Asia'. Los 'diez días' de tribulación evocan a Daniel y sus amigos probados por el rey. La pobreza material de la iglesia contrasta con su riqueza ante Dios. 'Fiel hasta la muerte' es eco del siervo sufriente: el martirio no es fracaso sino coronación."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Peaceable Kingdom",
      "text": "Hauerwas lee la carta a Esmirna como ética del martirio no violento: la iglesia no resiste con espada sino con testimonio. La fidelidad 'hasta la muerte' es la política cristiana frente al imperio. La corona de la vida no es recompensa utilitaria sino reconocimiento de la fidelidad. El martirio revela el carácter de Dios: el Cordero vence por padecer, no por dominar. La iglesia es mártir porque su Señor lo fue."
    }
  ],
  "ap5": [
    {
      "author": "Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)",
      "text": "Mounce contextualiza Pérgamo como sede del culto imperial y de Asclepio (la serpiente). La 'doctrina de Balaam' es el sincretismo que reconcilia la fe con la idolatría pública. Compartir la mesa idolátra es fornicación espiritual. El maná escondido y la piedrecilla blanca con nombre nuevo son promesas de identidad íntima que el imperio no puede otorgar ni arrebatar. La verdad no se negocia con el poder."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck ve en Pérgamo el conflicto permanente entre la pureza de la fe y el sincretismo cultural. La doctrina de Balaam es la tentación constante de acomodar el evangelio a las exigencias del poder. La marca del cristiano no es el consenso cívico sino la piedrecilla con nombre nuevo: identidad personal otorgada por Cristo. La iglesia confesante se reconoce por su negativa a doblar la rodilla ante el ídolo público."
    }
  ],
  "ap6": [
    {
      "author": "Síntesis basada en Stephen Smalley · The Revelation to John (IVP)",
      "text": "Smalley lee Tiatira como paradigma del falso carisma: Jezabel se dice profetisa y seduce con supuesta espiritualidad. Los 'ojos como llama de fuego' del Hijo de Dios penetran la apariencia. La tolerancia pastoral que permite la seducción no es amor sino cobardía. La promesa de autoridad sobre las naciones (Sal 2:9) anticipa la co-regencia de los vencedores con el Mesías."
    },
    {
      "author": "Síntesis basada en John Piper · Sermones sobre Apocalipsis",
      "text": "Piper subraya que la tolerancia de Jezabel es peor que la propia seducción: el pastor que permite el falso profetismo traiciona al rebano. Cristo da 'tiempo para arrepentirse' (2:21): el juicio es precedido por la paciencia divina. Las 'profundidades de Satanás' (2:24) son la pseudo-espiritualidad que se initiation en el mal para conocerlo. La pureza cristiana no es ignorancia sino comunión con el Cordero."
    }
  ],
  "ap7": [
    {
      "author": "Síntesis basada en Craig Koester · Revelation (AYB)",
      "text": "Koester contextualiza Sardis como ciudad dos veces tomada por la falsa confianza en sus murallas. La iglesia de 'nombre vivo y realidad muerta' es paradigma del cristianismo de reputación sin sustancia. Los 'siete Espíritus' de Cristo comunican vida divina que la religión mortuoria no puede fabricar. El remanente fiel 'que no ha manchado sus vestiduras' muestra que el avivamiento nace de la minoría fiel, no de la masa."
    },
    {
      "author": "Síntesis basada en D.A. Carson · From the Reformation to the Present Day",
      "text": "Carson ve en Sardis la marca del cristianismo cultural: iglesia respetada y muerta. El 'nombre de que vives' es el epitafio anticipado. La ortodoxia sin obediencia es cuerpo sin alma. La promesa al vencedor de ser confesado 'delante del Padre y de sus ángeles' invierte la lógica del nombre público: lo que cuenta es el reconocimiento celestial. La iglesia viva confiesa a Cristo en el cielo al ser confesada por él en la tierra."
    }
  ],
  "ap8": [
    {
      "author": "Síntesis basada en Eugene Peterson · Reversed Thunder",
      "text": "Peterson lee Filadelfia como la iglesia de la 'puerta abierta' misionera: Cristo abre lo que nadie cierra. Laodicea, por contraste, es la iglesia tibia que se engaña con riqueza material y pobreza espiritual. El oro refinado en fuego, las vestiduras blancas y el colirio son dones que el Consejero compra. La cena escatológica exige abrir la puerta: la conversión es respuesta al golpe de Cristo."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright subraya el contraste entre Filadelfia (poca fuerza, gran fidelidad) y Laodicea (mucha riqueza, ceguera espiritual). La llave de David isaiana (Is 22:22) abre y cierra: Cristo es el mayordomo del reino. La puerta del corazón en 3:20 no es evangelística individual sino escatológica: Cristo llama a la iglesia a la cena de las bodas. El reprendo divino es gracia: 'yo reprendo y castigo a todos los que amo' (3:19)."
    }
  ],
  "ap9": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIGTC)",
      "text": "Beale ve en Apoc 4 la respuesta a la opresión imperial: el trono de Dios es el único trono verdadero. El trisagio isaiano (Is 6:3) ahora resuena 'día y noche', sin pausa. La liturgia cósmica de los ancianos y los seres vivientes contrasta con la liturgia idolátrica de Roma. La adoración es respuesta política: confesar que el Creador gobierna por encima de todo poder terreno."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham subraya que el capítulo 4 funda la teología del Apocalipsis: la soberanía de Dios como Creador. El cántico de los ancianos (4:11) es confesión creacional. La trascendencia temporal 'era-es-viene' sitúa la historia bajo el presente divino. La adoración al trono no es evasión sino fundamento de la esperanza: el Dios entronizado es el Dios que juzga el mal y vindica a su pueblo."
    }
  ],
  "ap10": [
    {
      "author": "Síntesis basada en David Aune · Revelation (WBC)",
      "text": "Aune contextualiza los veinticuatro ancianos como representación del pueblo de Dios en su doble configuración: las doce tribus y los doce apóstoles. La cifra 24 evoca también las 24 órdenes sacerdotales de 1 Cr 24. Echar las coronas significa que ningún honor creado puede competir con el Creador. El cántico de los ancianos (4:11) es confesión creacional: la adoración es respuesta a la creatorialidad divina."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee los veinticuatro ancianos como símbolo del sacerdocio universal de los redimidos. La corona echada al trono es la renuncia doxológica de toda autoridad derivada. La iglesia terrena se une a la celestial cuando confiesa que toda autoridad humana se rinde ante el trono. La adoración no es evasión sino ética: el que rinde su corona es el que aprende a servir."
    }
  ],
  "ap11": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIVAC)",
      "text": "Beale ve en los cuatro seres vivientes a los querubines de Ezequiel 1 trasladados al centro del trono. Representan la totalidad de lo creado (lo noble, lo fuerte, lo humano, lo veloz) en perpetua adoración. Sus 'ojos alrededor y por dentro' significan la omnividencia divina mediada por la creación. Cuando en 6:1 invitan a los jinetes, la creación misma anuncia el juicio: lo que adora es lo que testifica contra la rebeldía humana."
    },
    {
      "author": "Síntesis basada en Richard Hays · Echoes of Scripture in the Letters of Paul",
      "text": "Hays subraya cómo el Apocalipsis teje Is 6 y Ez 1 para mostrar continuidad entre la teofanía isaiana y la liturgia celestial cristiana. Los seres vivientes son la creación no-humana integrada en la adoración cósmica. La creación gime (Ro 8) y al fin adora. El trisagio incesante recuerda que la santidad divina es la realidad última, no el poder imperial."
    }
  ],
  "ap12": [
    {
      "author": "Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine",
      "text": "Caird lee el rollo en la diestra de Dios como el destino escatológico del mundo: la consumación del pacto. Que nadie pueda abrirlo provoca el llanto de Juan: sin un mediador, la historia queda sellada. Ezequiel 2 ya había recibido un rollo de lamento; aquí, sin embargo, el rollo exige autoridad cósmica. Los siete sellos significan plenitud de clausura: sólo el Cordero puede desatar lo que Dios ha atado."
    },
    {
      "author": "Síntesis basada en Grant Osborne · Revelation (BECNT)",
      "text": "Osborne ve en el rollo el testamento divino, el decreto escatológico que necesita un heredero digno. El llanto de Juan es el de la iglesia sin mediador: ¿quién abre la historia? La respuesta del anciano (5:5) introduce al León de Judá que es Cordero inmolado. El rollo se abre con la cruz: la historia pertenece al Cordero por derecho de redención, no por derecho de fuerza."
    }
  ],
  "ap13": [
    {
      "author": "Síntesis basada en Richard Bauckham · The Climax of Prophecy",
      "text": "Bauckham ve en la paradoja León-Cordero la cristología central del Apocalipsis: el poder es derrotero, el reinar es padecer. 'Como inmolado' (hōs esphagmenon) muestra las heridas presentes en el trono: la cruz no es superada sino asumida en la gloria. Los siete cuernos (poder pleno) y los siete ojos (omnisciencia) identifican al Cordero con el trono. Toma el rollo porque la historia le pertenece por derecho de redención."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce conecta al Cordero inmolado con Is 53 y Jn 1:29: el siervo sufriente y el Cordero pascual convergen en Cristo. Las heridas presentes en el trono significan que la cruz es la victoria definitiva. El Cordero recibe adoración junto al Padre (5:13): la cristología del Apocalipsis culmina en la ditheia cultual. La sangre del Cordero es base objetiva de la redención, no símbolo ético."
    }
  ],
  "ap14": [
    {
      "author": "Síntesis basada en Grant Osborne · Revelation (BECNT)",
      "text": "Osborne lee el cántico nuevo como superación del cántico de Moisés (15:3): la redención del Cordero desborda al Éxodo. La sangre compra 'un reino y sacerdotes' para Dios: la iglesia como nuevo Israel sacerdotal. La cuádruple fórmula 'linaje, lengua, pueblo, nación' (cf. 7:9) es la anti-babel: la humanidad dispersa se reúne en el Cordero. La cruz es el nuevo paso del Mar Rojo."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Institución de la religión cristiana",
      "text": "Calvino, aunque evitaba la especulación apocalíptica, leía el cántico nuevo como testimonio de la suficiencia de la sangre de Cristo. La redención 'para Dios' subraya que el pueblo comprado pertenece al Padre, no a sí mismo. La cuádruple universalidad (linaje, lengua, pueblo, nación) es la fuerza misionera de la cruz: ya no hay etnia excluida del pueblo sacerdotal. El cántico nuevo es respuesta a la gracia soberana, no mérito humano. La iglesia canta lo que no puede callar: el Cordero ha comprado a su pueblo."
    }
  ],
  "ap15": [
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright lee la doxología angélica como culmen del cántico de los redimidos: la adoración cósmica corona la redención. Siete atributos asignan al Cordero la plenitud de la divinidad. La creación entera responde en 5:13 con la aclamación que anticipa Filipenses 2:10-11. El trono compartido del Padre y del Cordero es la afirmación cristológica más alta del NT."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Juan",
      "text": "Crisóstomo ve en la adoración al Cordero la prueba de su divinidad: si la criatura adorara a la criatura sería idolatría, pero los ángeles y ancianos adoran al Cordero, luego el Cordero es Dios. La cruz no disminuye la divinidad, la manifiesta. La liturgia celestial es modelo de la liturgia terrena: la iglesia que adora al Cordero participa ya del cielo."
    }
  ],
  "ap16": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIVAC)",
      "text": "Beale lee el primer jinete como figura del avance victorioso del evangelio: la corona (stephanos) anticipa la corona de la vida del vencedor. El caballo blanco reaparece en 19:11 con Cristo, sugiriendo continuidad temática. Los sellos 2-4 (guerra, hambre, muerte) describen los dolores cósmicos del parto escatológico. El evangelio avanza mientras el mundo se convulsiona: la primera palabra es victoria."
    },
    {
      "author": "Síntesis basada en J. Ramsey Michaels · Revelation (IVPNTC)",
      "text": "Michaels opta por la lectura histórica del primer jinete como conquista militar partho, pero reconoce el paralelismo con 19:11. La ambigüedad es teológica: el evangelio avanza por medios pacíficos mientras las potencias se desatan. La corona entregada (edothē) subraya que todo gobierno proviene de Dios. La iglesia discierne en el caos del imperio la soberanía del Cordero que desata los sellos."
    }
  ],
  "ap17": [
    {
      "author": "Síntesis basada en David Aune · Revelation (WBC)",
      "text": "Aune identifica los jinetes 2-4 con los 'cuatro juicios terribles' de Ezequiel 14: espada, hambre, mortandad, fieras. La cuarta parte indica juicio parcial, no consumación. El caballo amarillo (clōros, verde pálido) personifica la Muerte seguida por el Hades. El lenguaje recoge Lucas 21 y el discurso del Monte de los Olivos: las tribulaciones no son fin sino dolores previos."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · Matthew (Brazos)",
      "text": "Hauerwas ve en los jinetes el trasfondo cósmico del Sermón del Monte: la iglesia vive en medio de guerras y hambres como comunidad pacífica. Los sellos no son catástrofe a evitar sino el parto del mundo nuevo. La iglesia discípula no elimina los jinetes sino que testimonia al Cordero en medio de ellos. La esperanza cristiana no evade el sufrimiento sino que lo atraviesa."
    }
  ],
  "ap18": [
    {
      "author": "Síntesis basada en J. Ramsey Michaels · Revelation (IVPNTC)",
      "text": "Michaels ve en las almas bajo el altar la ubicación sacrificial del martirio: la muerte del testigo es ofrenda. La sangre que clama remite a Abel (Gn 4), pero ahora a 'mejor sangre' que es la de Cristo (Heb 12). El '¿hasta cuándo?' es pregunta de fe, no de impaciencia. Las vestiduras blancas afirman que el mártir ya es vindicado mientras aguarda el juicio final."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays lee el quinto sello como teología del martirio: la iglesia que sufre no es iglesia abandonada sino iglesia sacrificial. El altar es el lugar de la ofrenda y del testimonio. El 'número completo' de mártires no es cuota sino comunión: la iglesia militante se une a la nube de testigos. La paciencia apocalíptica es activa intercesión, no resignación pasiva."
    }
  ],
  "ap19": [
    {
      "author": "Síntesis basada en Ian Paul · Revelation (TNTC)",
      "text": "Ian Paul lee el sexto sello como colapso cósmico del orden rebelde: el sol en negro, la luna en sangre, los astros cayendo. La 'ira del Cordero' es paradoja suprema: la ternura herida se vuelve justicia. Los perseguidores suplican a las rocas lo que negaron al Cordero: cobertura. El '¿quién podrá sostenerse en pie?' recibe su respuesta en 7:9-14: la multitud lavada en la sangre."
    },
    {
      "author": "Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)",
      "text": "Mounce ve en el sexto sello el cumplimiento de Is 34 y Mt 24: el orden cósmico se convulsiona ante la teofanía judicial. La pregunta retórica '¿quién podrá sostenerse en pie?' prepara la respuesta del cap. 7: los sellados y lavados. El juicio es discriminante: derriba al orgulloso y sostiene al redimido. La 'ira del Cordero' revela que la cruz es también juicio."
    }
  ],
  "ap20": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIGTC)",
      "text": "Beale lee los 144.000 como la iglesia militante sellada: número simbólico de plenitud (12 × 12 × 1000). Ezequiel 9 prefigura el remanente marcado: la iglesia fiel es preservada en medio del juicio, no eximida de él. Las doce tribus recodificadas (sin Dan) significan la Israel escatológica como iglesia del pacto renovado. El sello en la frente es la marca de propiedad divina frente a la marca de la bestia."
    },
    {
      "author": "Síntesis basada en D.A. Carson · From the Reformation to the Present Day",
      "text": "Carson subraya la continuidad entre los 144.000 (7:4) y la gran multitud (7:9): la iglesia militante sellada es la iglesia glorificada. El número no es judío-étnico sino escatológico: la totalidad del pueblo de Dios. El sello del Espíritu (2 Co 1:22; Ef 1:13) es la marca que preserva en medio del juicio. La perseverancia de los santos nace del sello previo de Dios."
    }
  ],
  "ap21": [
    {
      "author": "Síntesis basada en Grant Osborne · Revelation (BECNT)",
      "text": "Osborne lee la gran multitud como realización de las promesas a Abrahán (Gn 15:5) y al Siervo (Is 49:6). Las palmas evocan la Fiesta de los Tabernáculos, la cosecha escatológica. Las vestiduras blancas 'lavadas en la sangre' son la paradoja soteriológica: limpios por inmolación. La promesa de Is 49:10 (no hambre, no sed, Pastor-guía) se cumple en el Cordero."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright ve en la gran multitud la convergencia de los pactos: la promesa a Abrahán de una descendencia como las estrellas se cumple en la iglesia de toda etnia. El Cordero como Pastor (7:17) invierte la lógica imperial: el reinar es apacentar. Las lágrimas enjugadas prometen una consuelo cósmico que ninguna filosofía puede ofrecer. La esperanza cristiana es pastoral y política a la vez."
    }
  ],
  "ap22": [
    {
      "author": "Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine",
      "text": "Caird lee el silencio del séptimo sello como pausa litúrgica cósmica: la creación detiene su cántico para acoger las oraciones de los santos. Hab 2:20 ya exigía silencio ante la teofanía. El incensario de oro con las oraciones de los santos recoge el ritual del templo y lo universaliza. La oración de la iglesia es arma sacerdotal que desencadena las trompetas."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Reversed Thunder",
      "text": "Peterson ve en el silencio celestial la dignidad de la oración: Dios escucha antes de hablar en juicio. El incienso son las oraciones de los santos que ascienden al trono. La oración no es terapia emocional sino política cósmica: lo que se ata en la tierra se ata en el cielo. El silencio es escucha divina: la liturgia terrena se une a la celestial en el incensario del ángel."
    }
  ],
  "ap23": [
    {
      "author": "Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)",
      "text": "Mounce lee las trompetas como recodificación de las plagas de Egipto, pero sólo afectan a la 'tercera parte': son advertencias, no consumación. Las plagas pretenden llevar al arrepentimiento (9:20-21), pero los hombres no se convierten. La trompeta final (Mt 24:31) será de reunión, no de plaga: el juicio presente es misericordia en forma de aviso. La paciencia divina precede al juicio."
    },
    {
      "author": "Síntesis basada en Craig Koester · Revelation (AYB)",
      "text": "Koester contextualiza las trompetas en la liturgia del templo: el toque diario anunciaba el sacrificio matutino y vespertino. Las trompetas apocalípticas anuncian el sacrificio cósmico. Las plagas parciales son advertencias: Dios retiene la mano para dar tiempo al arrepentimiento. La impenitencia humana (9:20-21) confirma el diagnóstico del pecado: la gracia despreciada endurece."
    }
  ],
  "ap24": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIVAC)",
      "text": "Beale lee la mujer vestida del sol como símbolo poliédrico: Israel-madre, María-madre-del-Mesías e iglesia-madre-de-los-fieles. La corona de doce estrellas significa la totalidad del pueblo pactado, en continuidad con los 144.000. La huida al desierto evoca el Éxodo y a Elías (1 R 19). La encarnación sitúa la guerra cósmica en la historia: la serpiente persigue al hijo varón desde Belén."
    },
    {
      "author": "Síntesis basada en Richard Hays · Reading Backwards",
      "text": "Hays ve en la mujer la síntesis eclesiológica del AT: Israel como esposa-pueblo (Os 2), María como Daughter-of-Zion (Lc 1), la iglesia como madre de los fieles (Gl 4:26). La simiente de la mujer (12:17) es la iglesia que guarda los mandamientos y tiene el testimonio de Jesús. La mujer no es figura mariana aislada sino eclesiológica: el pueblo de Dios en su dimension maternal."
    }
  ],
  "ap25": [
    {
      "author": "Síntesis basada en Richard Bauckham · The Climax of Prophecy",
      "text": "Bauckham lee la guerra de Miguel como trasfondo cósmico de la pasión y exaltación de Cristo. Satanás es 'arrojado' cuando el Cordero es 'exaltado': la cruz es derrota cósmica del acusador. Los hermanos vencen 'por la sangre del Cordero y la palabra del testimonio': la victoria martirial es participación en la victoria pascual. El cielo se llena de gozo mientras la tierra entra en tribulación."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Peaceable Kingdom",
      "text": "Hauerwas ve en 12:11 la ética del reino: la victoria no es por espada sino por sangre y testimonio. La iglesia que 'menosprecia su vida hasta la muerte' no es masoquista sino confiada: la vida verdadera está asegurada por el Cordero. La derrota del acusador es jurídica: ya no hay condenación para los que están en Cristo Jesús (Ro 8:1). El martirio es ratificación cósmica de la absolución."
    }
  ],
  "ap26": [
    {
      "author": "Síntesis basada en Ian Paul · Revelation (TNTC)",
      "text": "Ian Paul ve en la persecución de la mujer la configuración martirial de la iglesia: el dragón, no pudiendo alcanzar al hijo varón (Cristo ascendido), persigue a la simiente. Las alas de águila en el desierto evocan Éxodo 19:4. El torrente del dragón es la mentira y la persecución; la tierra lo traga: la creación misma protege a la iglesia. La identidad de los perseguidos es la de Israel pactado."
    },
    {
      "author": "Síntesis basada en William Barclay · The Revelation of John (DSB)",
      "text": "Barclay lee la huida al desierto como imagen del retiro protector de Dios: la iglesia perseguida encuentra sustento en el lugar de la sequía. El desierto es lugar de Éxodo y de tentación, pero también de comunión. El torrente vomitado por el dragón es la propaganda imperial que arrastra; la tierra lo traga: la verdad creationaria neutraliza la mentira. La iglesia es la simiente fiel en guerra cósmica."
    }
  ],
  "ap27": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIGTC)",
      "text": "Beale lee la bestia del mar como recodificación del cuarto reino de Daniel 7: el imperio idolátrico que exige adoración. La herida mortal sanada evoca el mito del Nerón redivivo y la ideología imperial de la Roma eterna. La 'guerra contra los santos' no es derrota de la iglesia sino su configuración martirial: el vencer de la bestia es permiso divino (edothē). El libro de la vida garantiza que la verdadera adoración no puede ser extorsionada."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright ve en la bestia del mar la encarnación histórica del poder rebelde: Roma en primer lugar, pero también todo imperio que se erige en absoluto. La adoración obligada es la marca del anti-Dios: la política se vuelve religión. La paciencia de los santos (13:10) no es resignación sino resistencia no violenta. El libro de la vida protege al creyente de la seducción idolátrica."
    }
  ],
  "ap28": [
    {
      "author": "Síntesis basada en David Aune · Revelation (WBC)",
      "text": "Aune contextualiza el 666 como gematría probable de 'Nerón César' (NRON QSR) en escritura hebrea. Significa la humanidad que se rebela: tres veces seis, falla del siete escatológico. La segunda bestia, de apariencia corderil pero voz dragontina, es el aparato ideológico-religioso del imperio. La marca en mano y frente parodia el shema (Dt 6:8) y el sello divino (7:3). El boicot económico somete a los no marcados."
    },
    {
      "author": "Síntesis basada en Craig Koester · Revelation (AYB)",
      "text": "Koester lee el 666 no como código descifrable sino como símbolo de la humanidad que se absolutiza: el seis es el número del hombre (creado el sexto día), fallado del siete divino. La marca no es chip tecnológico sino participación cultual en el sistema idolátrico. Sabiduría (sophia) exige discernir el poder idolátrico bajo cada ideología. La iglesia discierne las bestias en cada época, no sólo en Roma."
    }
  ],
  "ap29": [
    {
      "author": "Síntesis basada en Stephen Smalley · The Revelation to John (IVP)",
      "text": "Smalley ve en el Cordero sobre Sion la realeza davídica cumplida en Cristo. Los 144.000 aparecen ahora como iglesia glorificada: el sello del 7:3 se ha vuelto nombre del Padre. Su pureza (no contaminados con mujeres) es metáfora de fidelidad célibe a Cristo, no ética sexual restrictiva. 'Sin culpa' y 'primicias' identifican al pueblo con el sacrificio del Cordero. La Sion terrenal y la celestial convergen en el pueblo redimido."
    },
    {
      "author": "Síntesis basada en Lutero · Prefacio al Apocalipsis (1522)",
      "text": "Lutero, en su prefacio de 1522, dudaba del valor canónico del Apocalipsis por su carácter visionario, pero reconocía su centro cristológico: el Cordero sobre Sión es Cristo con su iglesia. Los 144.000 con el nombre del Padre son la iglesia purificada por la palabra, no una élite gnóstica. Las 'primicias' indican vocación misionera: la iglesia es principio de la nueva creación. Lutero insistía en que el libro consuela al afligido, no alimenta la curiosidad del especulador. La Sion celestial es la iglesia de los redimidos."
    }
  ],
  "ap30": [
    {
      "author": "Síntesis basada en Grant Osborne · Revelation (BECNT)",
      "text": "Osborne lee los tres ángeles como programa misionero escatológico: evangelio eterno, caída de Babilonia y advertencia contra la marca de la bestia. El evangelio es 'eterno' porque su validez precede toda ideología. La doble cosecha (14:14-16, 17-20) recoge a Joel 3 y Mateo 13: uva de la ira y mies de los redimidos. El lagar 'fuera de la ciudad' evoca la crucifixión: el juicio pasa por el Gólgota."
    },
    {
      "author": "Síntesis basada en Greg Beale · Revelation (NIVAC)",
      "text": "Greg Beale lee la cosecha de Apoc 14 como cumplimiento de Joel 3 y Mt 13: el trigo es la iglesia recogida, la uva es el juicio sobre los impenitentes. El evangelio eterno (14:6) es oferta universal antes del juicio: la misericordia precede a la ira. El lagar 'fuera de la ciudad' evoca el Gólgota: el juicio pasa por la cruz del Cordero. La sangre que llega hasta los frenos de los caballos es símbolo de totalidad, no carnicería literal. La esperanza cristiana incluye la justicia final, porque la cruz sin la cosecha sería victoria a medias."
    }
  ],
  "ap31": [
    {
      "author": "Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)",
      "text": "Mounce lee el cántico de Moisés y del Cordero como fusión del Éxodo con la Pascua cristiana en una sola liturgia. Los vencedores en pie sobre el mar de cristal celebran la liberación definitiva. Las siete copas son 'las últimas plagas': completan lo que las trompetas anunciaron. El templo del tabernáculo del testimonio se abre para soltar la ira: el juicio nace del santuario."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Juan",
      "text": "Crisóstomo ve en el cántico de Moisés y del Cordero la continuidad de los dos Testamentos: la ley y la gracia celebran juntas la salvación. El mar de cristal es el mar Rojo transfigurado: el Éxodo se cumple en el bautismo. Las copas son la respuesta a las oraciones de los santos (8:3-5): la liturgia terrena activa el juicio celestial. La iglesia canta el juicio como parte de su alabanza."
    }
  ],
  "ap32": [
    {
      "author": "Síntesis basada en David Aune · Revelation (WBC)",
      "text": "Aune lee las copas como réplica de las plagas de Egipto sin limitación: ya no 'tercera parte' sino totalidad. La sangre en mares y ríos invierte el don del agua: la creación rebota contra el ídolo. El ángel de las aguas y el ángel del altar confiesan la justicia divina: el juicio no es arbitrio sino respuesta ética. Los hombres blasfeman en vez de arrepentirse: la copa endurece al impenitente como el Faraón."
    },
    {
      "author": "Síntesis basada en John Piper · Sermones sobre Apocalipsis",
      "text": "Piper ve en las copas la seriedad de la ira divina: Dios no toma el mal a la ligera. La justicia cósmica responde a la rebeldía acumulada. El cántico del ángel de las aguas (16:5-6) celebra que la justicia es verdadera: la sangre derramada se vuelve sangre bebida. La impenitencia humana ante las copas confirma el diagnóstico del pecado: ni el juicio convierte al corazón endurecido."
    }
  ],
  "ap33": [
    {
      "author": "Síntesis basada en Craig Koester · Revelation (AYB)",
      "text": "Koester lee la quinta copa como oscurecimiento del trono de la bestia: la ideología imperial queda desnuda. La sexta convoca a los reyes al Armagedón, nombre simbólico que evoca Meguido y la montaña de la asamblea. Joel 3 ya situaba en el valle de Josafat la reunión de las naciones. Las ranas inmundas son espíritus demoníacos que arrastran a los reyes. La séptima bienaventuranza interrumpe el drama: el vencedor vela."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · Matthew (Brazos)",
      "text": "Hauerwas ve en la bienaventuranza intercalada (16:15) la marca de la iglesia vigente en medio del drama cósmico: la esperanza cristiana es vigilia, no especulación. El Armagedón no es geografía sino teología: la coalición final de los poderes contra el Cordero. La iglesia no moviliza ejércitos sino que guarda sus vestiduras. La venida como ladrón (cf. Mt 24:43) exige vigilancia activa."
    }
  ],
  "ap34": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIVAC)",
      "text": "Beale lee el 'hecho está' (Gegonan) de la séptima copa como eco del 'consumado es' de la cruz (Jn 19:30): la ira y la gracia convergen en una sola consumación. El gran terremoto que divide 'la gran ciudad' en tres anuncia el quiebre del orden babilónico. La séptima copa introduce los capítulos 17-18. La granizada final confirma la teofanía del Sinaí en su forma judicial."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck ve en la séptima copa la consumación del juicio sobre la ciudad rebelde: el 'Gegonan' sella la obra histórica de Dios. La división de la gran ciudad en tres evoca Ez 5: divisiones por el juicio. La huida de islas y montes evoca la disolución cósmica del orden rebelde. La gracia y la ira no se oponen: ambas manifiestan la santidad de Dios que restaura la creación juzgando el mal."
    }
  ],
  "ap35": [
    {
      "author": "Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine",
      "text": "Caird lee la ramera sobre la bestia escarlata como la ciudad-estado idolátrica que seduce a los reyes. La vestidura púrpura y escarlata, el oro y las perlas parodian los adornos de la nueva Jerusalén. El cáliz de oro lleno de abominaciones contrasta con las copas de la ira y la copa de la salvación. La ramera es la contracara de la esposa del Cordero: dos ciudades, dos mujeres, dos liturgias."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham ve en la ramera la seducción economico-religiosa del imperio: los mercaderes lloran su pérdida. La mercancía enumerada en 18:12-13 culmina con 'esclavos y almas de hombres': la civilización idolátrica trafica con humanos. La ramera y la esposa son dos figuras antitéticas que definen a la iglesia: fidelidad o prostitución. La política es siempre adoración, sea del Cordero o de la bestia."
    }
  ],
  "ap36": [
    {
      "author": "Síntesis basada en Ian Paul · Revelation (TNTC)",
      "text": "Ian Paul lee el doble 'ha caído, ha caído' como eco de Isaías 21 que condena la ilusión de eternidad imperial. Babilonia se vuelve cueva de demonios: la civilización sin Dios es deshabitación. Los tres lamentos (reyes, mercaderes, navegantes) siguen una economía que lamenta el comercio caído, no las personas. El 'Salid de ella, pueblo mío' (18:4) exige separación ética, no fuga espacial."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Peaceable Kingdom",
      "text": "Hauerwas ve en la caída de Babilonia la verdad sobre el imperio: la civilización que se erige en absoluto se desmorona. La iglesia que 'sale' de Babilonia no se retira del mundo sino que se niega a participar en su idolatría. La economía de los mercaderes (18:11-17) revela que el pecado estructural es económico antes que individual. La iglesia alternativa vive de otra economía: la del Cordero."
    }
  ],
  "ap37": [
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright lee el 'Aleluya' (única aparición en el NT) como respuesta cósmica a la caída de Babilonia: la salvación, gloria y poder pertenecen a Dios. Las bodas del Cordero coronan el Éxodo cósmico: la esposa es desposada con el Cordero inmolado. El lino fino son 'las acciones justas de los santos': la ética es vestido nupcial. El banquete de Is 25 se cumple en la mesa del Cordero."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Reversed Thunder",
      "text": "Peterson ve en las bodas del Cordero la consumación nupcial del cosmos: la iglesia esposa se prepara con vestiduras de justicia. El 'Aleluya' cuádruple es la primera vez que el NT usa esta palabra hebrea: la lengua de la liturgia celestial recupera el aleluya isaiano. Juan cae para adorar al ángel y es corregido: la verdadera profecía es testimonio de Jesús, no de ángeles ni de sistemas."
    }
  ],
  "ap38": [
    {
      "author": "Síntesis basada en Richard Bauckham · The Climax of Prophecy",
      "text": "Bauckham lee al jinete del caballo blanco como el Cristo que ya venció en la cruz: el cielo abierto muestra al Fiel y Verdadero. La vestidura teñida en sangre anticipa la victoria por la sangre del Cordero. 'El Verbo de Dios' (Jn 1:1) cristianiza el oráculo isaiano del Mesías que juzga con la boca. Los nombres ocultos afirman la trascendencia incluso en la manifestación."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce conecta al jinete con el Siervo sufriente y con el Hijo del Hombre entronizado: la parusía revela lo que la cruz ya consumó. La espada de la boca es la palabra profética que juzga sin acero. Los ejércitos celestiales acompañan sin combatir: el Cordero vence por su palabra. La 'vara de hierro' (Sal 2) identifica al jinete con el Mesías davídico que reclama su herencia."
    }
  ],
  "ap39": [
    {
      "author": "Síntesis basada en Robert Mounce · The Book of Revelation (NICNT)",
      "text": "Mounce ve en el gran banquete de las aves (Ez 39) el contraste con el banquete del Cordero (19:9): dos mesas escatológicas. La bestia y el falso profeta, arrojados vivos al lago de fuego, son derrotados sin batalla: la palabra basta (2 Ts 2:8). Los ejércitos celestiales no combaten: sólo acompañan al ya vencedor. La militancia cristiana es testimonio, no violencia."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Peaceable Kingdom",
      "text": "Hauerwas lee la derrota de la bestia como paradigma de la política cristiana: el Cordero conquista por su palabra y su sangre, no por la espada. La iglesia militante no reproduce las técnicas del imperio sino que testimonia al Cordero. El lago de fuego no es venganza divina sino cierre del mal: la verdad última consume la mentira. La iglesia pacífica anticipa la victoria del Cordero."
    }
  ],
  "ap40": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIGTC)",
      "text": "Beale lee el milenio como la era de la iglesia entre las dos venidas: Satanás atado 'para que no engañe a las naciones' significa que el evangelio puede alcanzar a todos los pueblos (Mt 28:19). Is 24 ya anunciaba el encarcelamiento de los poderes cósmicos. El 'poco de tiempo' final precede al desenlace. El milenio es la era misionera: la cruz ata al acusador, el evangelio desata a los pueblos."
    },
    {
      "author": "Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine",
      "text": "Caird lee el milenio como período del testimonio cristiano: Satanás no puede impedir la misión, aunque pueda perseguir localmente. El símbolo del mil años evoca la plenitud (10 al cubo): la era completa de la iglesia. El atar no es eliminación sino restricción funcional para el evangelio. La liberación final permite la última coalición del mal, ya derrotada en principio por la cruz."
    }
  ],
  "ap41": [
    {
      "author": "Síntesis basada en George Caird · A Commentary on the Revelation of St. John the Divine",
      "text": "Caird ve en la 'primera resurrección' la vida de los mártires con Cristo entre las dos venidas: participación anticipada en su reino. La 'segunda muerte' (lago de fuego, 20:14) no puede tocarlos. La promesa sacerdotal del Éxodo (19:6) se cumple ahora con los fieles. Daniel 7:18 garantizaba que los santos recibirían el reino; aquí se realiza. Las dos resurrecciones son dimensiones de la vida cristiana."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright ve en el reinado milenial la vocación real de la iglesia: los santos reinan con Cristo ahora, anticipando el reino pleno. La 'primera resurrección' es vida nueva en Cristo, tanto para los difuntos como para los bautizados. La 'segunda muerte' no tiene potestad sobre los participantes en la primera resurrección. La esperanza cristiana es participativa: ya reinar con Cristo, aguardando la resurrección final."
    }
  ],
  "ap42": [
    {
      "author": "Síntesis basada en David Aune · Revelation (WBC)",
      "text": "Aune lee Gog y Magog como símbolo de las naciones engañadas (Ez 38-39). El cerco a 'el campamento de los santos y la ciudad amada' evoca la ciudad sin muros de Zacarías 2. El fuego que cae del cielo consume sin batalla: la iniciativa divina basta. El lago de fuego recibe al dragón junto con la bestia y el falso profeta: la tríada del mal es clausurada. El tormento eterno significa derrota irreversible."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck ve en Gog y Magog la última manifestación del mal ya derrotado: la cruz venció al dragón, el fin lo clausura. La coalición final no es nuevo poder sino último espasmo del mal moribundo. El fuego del cielo es teofanía judicial: Dios mismo consume sin mediación. La derrota de la tríada del mal (dragón, bestia, falso profeta) es definitiva. La creación queda libre del acusador."
    }
  ],
  "ap43": [
    {
      "author": "Síntesis basada en Grant Osborne · Revelation (BECNT)",
      "text": "Osborne lee el gran trono blanco como suprema teofanía judicial: cielo y tierra huyen ante el que está sentado. Los libros abiertos son el registro de las obras; el libro de la vida es el registro de la gracia. El juicio 'según las obras' no contradice la gracia: las obras manifiestan la fe (Stg 2). La muerte y el Hades arrojados al lago cumplen 1 Co 15:26, el último enemigo abolido."
    },
    {
      "author": "Síntesis basada en D.A. Carson · From the Reformation to the Present Day",
      "text": "Carson ve en el juicio del trono blanco la coherencia de la justicia divina: el juicio es cósmico, público y justo. Los 'libros' de las obras y el 'libro' de la vida no compiten: ambos revelan la verdad de cada vida. La muerte y el Hades arrojados al lago significan el fin de la muerte, último enemigo. La 'segunda muerte' es exclusión definitiva del libro de la vida, no aniquilación."
    }
  ],
  "ap44": [
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright lee el 'cielo nuevo y tierra nueva' no como reemplazo platónico sino transfiguración: lo primero 'pasa', no se aniquila. El mar, símbolo del caos y de la bestia, desaparece. La novia desciende del cielo: la ciudad no es huida del mundo sino cielo que baja a la tierra. La voz del trono declara 'nuevas todas las cosas': la creación gime (Ro 8) y al fin pare."
    },
    {
      "author": "Síntesis basada en Agustín · Ciudad de Dios (XX)",
      "text": "Agustín, en la Ciudad de Dios, lee el milenio y la nueva Jerusalén como figuras de la peregrinación de la iglesia entre las dos venidas. Los 'cielos nuevos y tierra nueva' son la ciudad de Dios que desciende al fin de la historia, no un reino intermedio carnal. La novedad escatológica transfigura, no aniquila: lo primero 'pasa' al ser asumido, no al ser abolido. La novia que desciende cumple la promesa de la ciudad eterna cuya patria está en el cielo. La esperanza cristiana, para Agustín, es amor ordenado hacia la patria definitiva."
    }
  ],
  "ap45": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIVAC)",
      "text": "Beale ve en la nueva Jerusalén la ciudad-templo cósmica: el cubo perfecto evoca el Lugar Santísimo (1 R 6:20). La ciudad entera es santuario, no necesita templo. Las doce puertas (tribus) y los doce cimientos (apóstoles) integran a Israel y a la iglesia. La presencia de Dios estructura a la ciudad como templo-transfigurado. La esperanza bíblica no es escapar al cielo sino recibir el cielo en la tierra."
    },
    {
      "author": "Síntesis basada en Richard Hays · Reading Backwards",
      "text": "Hays ve en la nueva Jerusalén el cumplimiento de Ez 40-48: el templo escatológico ya no es edificio sino ciudad. La medida de la ciudad con caña de oro evoca la mediación profética de Ezequiel. Las puertas abiertas significan la ciudad acogedora, no la fortaleza defensiva. La gloria de las naciones entra purificada: la cultura redimida no se destruye, se transfigura."
    }
  ],
  "ap46": [
    {
      "author": "Síntesis basada en Richard Hays · Reading Backwards",
      "text": "Hays lee la ausencia de templo como superación del中介 cultual: la presencia de Dios y del Cordero es el santuario. Ez 37:27 ('mi morada en medio de ellos') se cumple definitivamente. La luz de la ciudad es la gloria divina (Shekinah); las naciones caminan a esa luz. La 'gloria y la honra de las naciones' entran purificadas: la cultura redimida no se destruye. Nada impuro entra, no por represión sino porque el mal dejó de existir."
    },
    {
      "author": "Síntesis basada en Craig Koester · Revelation (AYB)",
      "text": "Koester ve en 21:22-27 la inversión cósmica de la ciudad idolátrica: la nueva Jerusalén no necesita templo ni sol, porque Dios y el Cordero son su santuario y su luz. Las puertas que no se cierran de día evocan Is 60:11: la ciudad acoge sin temor. Las naciones caminan a la luz y los reyes traen su gloria. La esperanza cristiana no es exclusivismo sectario sino inclusión cósmica purificada."
    }
  ],
  "ap47": [
    {
      "author": "Síntesis basada en Craig Koester · Revelation (AYB)",
      "text": "Koester lee el río de agua de vida que sale del trono como recapitulación de Edén (Gn 2) y Ezequiel 47. El árbol de la vida, perdido en Gn 3, fructifica doce veces al año: la plenitud mesiánica. Las hojas 'para sanidad de las naciones' son sello de plenitud. La maldición ha cesado (22:3). Los siervos 'verán su rostro' (cf. Mt 5:8): la visión beatífica supera a toda teología."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Reversed Thunder",
      "text": "Peterson ve en el río de agua de vida la liturgia de la creación restaurada: el Edén perdido se vuelve Edén transcendido. El árbol de la vida multiplica su fruto mensual: la novedad escatológica es fecundidad continua. La visión del rostro de Dios es la meta de toda liturgia: adoración sin mediación cultual. Reinar 'por los siglos' es la vocación original cumplida. La esperanza cristiana es visión y reino."
    }
  ],
  "ap48": [
    {
      "author": "Síntesis basada en Ian Paul · Revelation (TNTC)",
      "text": "Ian Paul lee el 'vengo pronto' como promesa y amenaza: consuelo para el perseguido, advertencia al impío. La séptima bienaventuranza une escatología y ética: guardar la profecía es obedecerla, no decodificarla. Juan recibe la orden de 'no sellar' las palabras, contrapunto a Daniel 8:26 (sella la profecía) — porque el tiempo está cerca. La venida es ya, todavía no."
    },
    {
      "author": "Síntesis basada en John Piper · Sermones sobre Apocalipsis",
      "text": "Piper ve en el 'vengo pronto' la urgencia cristiana: la iglesia vive en expectativa activa, no en evasión. El 'injusto haga todavía injusticia' no es licencia sino constatación: el tiempo se ha estrechado, la decisión presente se vuelve definitiva. La well-aventuranza del que guarda la profecía subraya que el libro es para obedecer, no para descifrar. La esperanza cristiana es ética de la venida."
    }
  ],
  "ap49": [
    {
      "author": "Síntesis basada en G.K. Beale · Revelation (NIVAC)",
      "text": "Beale lee el 'Alfa y Omega, primero y último' como atribución a Cristo de los títulos divinos isaianos (Is 41:4, 44:6, 48:12). La cristología del Apocalipsis culmina identificando al Cordero con el Dios de Israel. El triple 'vengo' (22:7, 12, 20) introduce la parusía inminente. El Espíritu y la esposa dicen '¡Ven!'; el que oye diga '¡Ven!'; el que tiene sed venga. La cena escatológica exige doble venida."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham ve en 22:13 la más alta cristología del NT: Cristo se apropia del título divino 'primero y último'. La divinidad de Cristo no diluye el monoteísmo bíblico sino que lo profundiza en términos trinitarios. La invitación final 'el que tiene sed venga' recoge a Is 55:1 y Jn 7:37: el evangelio del agua viva corona la revelación. La esperanza cristiana se vuelve evangelio: la escatología se hace invitación."
    }
  ],
  "ap50": [
    {
      "author": "Síntesis basada en Eugene Peterson · Reversed Thunder",
      "text": "Peterson ve en el cierre del Apocalipsis la gracia como última palabra: la revelación más tremenda termina con el saludo cotidiano de la iglesia. La advertencia contra añadir o quitar palabras evoca Dt 4:2 y Pr 30:6: el canon se cierra en Cristo. El 'Amén' final es aclamación litúrgica: la comunidad ratifica. La gracia sella el libro: ni el juicio ni la consumación ahogan la misericordia."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Revelation for Everyone",
      "text": "Wright lee el cierre como bendición sacerdotal cumplida en Cristo: la gracia del Señor Jesús con todos. La advertencia contra manipular el libro no es amenaza sino protección: la revelación se acoge, no se edita. El 'Maranata' final (cf. 1 Co 16:22) une la iglesia terrena con la celestial. La esperanza cristiana es gracia activa: el Cristo que viene es el Cristo que ya bendice. El último libro cierra con la paz."
    }
  ]
};

const GLOSSARY = {
  "Apocalipsis": "Del griego 'apokalypsis' (desvelamiento, revelación). En Apoc 1:1 da título y género al libro: no es código secreto sino descorre del velo divino sobre Cristo y su obra escatológica. El apocalipsis bíblico (a diferencia del extrabíblico) está anclado en la historia (cruz, resurrección, parusía) y dirigido a sostener a la iglesia perseguida, no a satisfacer la curiosidad escatológica.",
  "Cordero": "Del griego 'arnion' (corderito). Usado 29 veces en el Apocalipsis para Cristo, sólo una vez en el resto del NT (Jn 21:15). El Cordero 'inmolado' (esphagmenon) es la paradoja cristológica central: el León de Judá es visto como Cordero herido, el reinar es padecer. La sangre del Cordero es base de la redención (5:9), de la victoria (12:11) y del lavamiento (7:14).",
  "Trono": "Del griego 'thronos'. Aparece 47 veces en el Apocalipsis. El trono de Dios (4:2) es el centro cósmico desde el que se juzga todo poder terreno. El Cordero comparte el trono (5:6; 7:17; 22:1,3): co-soberanía cristológica. El 'gran trono blanco' (20:11) es la teofanía judicial final. Adorar al trono es confesar que ningún imperio compite con la soberanía divina.",
  "Bestia": "Del griego 'thērion' (bestia, animal salvaje). En Apoc 13, dos bestias (mar y tierra) representan el poder imperial idolátrico y su aparato religioso-ideológico. Recodifican el cuarto reino de Daniel 7. La bestia del mar recibe adoración y hace guerra a los santos; la de la tierra (falso profeta) impone la marca. La derrota de la bestia en 19:20 es victoria de la palabra, no de la espada.",
  "Dragón": "Del griego 'drakōn'. En Apoc 12:3-17, el dragón rojo de siete cabezas es identificado con 'la serpiente antigua, que es el diablo y Satanás' (12:9; 20:2). Persigue a la mujer y a su simiente, hace guerra a los que guardan los mandamientos. Su derrota es por la sangre del Cordero y la palabra del testimonio (12:11). Es arrojado al lago de fuego en 20:10.",
  "Babilonia": "Símbolo de la civilización idolátrica absolutizada. En Apoc 17-18, la 'gran Babilonia, madre de las rameras' es la ciudad-estado seductora que embriaga a las naciones. Roma es su cifra histórica inmediata, pero toda cultura que se erige en absoluto es su figura. Su caída es proclamada en 18:2 con el doble ' cayó, cayó' isaiano (Is 21:9).",
  "Sello": "Del griego 'sphragis' (sello, marca de propiedad). En Apoc 7:3, los 144.000 son sellados en la frente: propiedad divina frente a la marca de la bestia (13:16). El rollo de 5:1 tiene siete sellos que sólo el Cordero puede abrir. El sello del Dios vivo protege en medio del juicio, no eximiendo de él. Cf. 2 Co 1:22 (sello del Espíritu), Ez 9:4 (marca en la frente).",
  "Trompeta": "Del griego 'salpinx'. Las siete trompetas (Apoc 8-11) son advertencias parciales: afectan a la tercera parte, no al todo. Recodifican las plagas de Egipto y pretenden conducir al arrepentimiento (9:20-21). La séptima trompeta proclama el reino eterno (11:15). La trompeta final escatológica (Mt 24:31; 1 Co 15:52) es de reunión y resurrección.",
  "Copa": "Del griego 'phialē' (copa, tazón). Las siete copas de la ira (Apoc 16) son las últimas plagas, sin limitación: ya no 'tercera parte' sino totalidad. La copa simboliza la ira divina entregada a la rebeldía impenitente. El cántico de los ángeles celebra la justicia de las copas (16:5-7). La séptima copa clama 'Gegonan' (hecho está), eco del 'consumado es' de la cruz (Jn 19:30).",
  "144.000": "Número simbólico (12 tribus × 12 apóstoles × 1000 plenitud). En Apoc 7:4-8 es la iglesia militante sellada para protección; en Apoc 14:1-5 es la iglesia glorificada con el Cordero en Sion. No es número literal de judíos étnicos ni de mártires exclusivos: significa la plenitud del pueblo de Dios, Israel escatológico refundado en los doce apóstoles (cf. Ef 2:20).",
  "Milenio": "Del latín 'mille' (mil). En Apoc 20:2-7, el período de 'mil años' en que Satanás está atado y los santos reinan con Cristo. Las tres interpretaciones: premilenarista (reino terrenal posterior a la parusía), amilenarista (era de la iglesia entre las dos venidas, Satanás atado para que el evangelio alcance a las naciones), postmilenarista (progresivo avance del evangelio antes de la parusía). El número es simbólico de plenitud, no cronológico.",
  "Primera resurrección": "En Apoc 20:5-6, la 'primera resurrección' es la vida de los mártires con Cristo durante el milenio; la segunda muerte no tiene potestad sobre ellos. No debe confundirse con la resurrección corporal final. Para los amilenaristas, es la participación presente de los fieles difuntos en la vida de Cristo. La 'segunda muerte' (lago de fuego, 20:14) es la exclusión definitiva del libro de la vida.",
  "Lago de fuego": "En Apoc 19:20; 20:10, 14-15; 21:8, es el destino final de la bestia, el falso profeta, el dragón, la muerte y el Hades, y 'cualquiera que no fue hallado escrito en el libro de la vida'. Símbolo del juicio definitivo e irrevocable, no de tormento voyeurista. La 'segunda muerte' es exclusión de la presencia de Dios. No es un antro mitológico sino la última palabra sobre el mal.",
  "Libro de la vida": "Del griego 'biblion tēs zōēs'. Registro celestial de los redimidos (Ex 32:32-33; Sal 69:28; Dn 12:1; Lc 10:20; Fil 4:3). En el Apocalipsis, pertenece 'al Cordero inmolado desde la fundación del mundo' (13:8). En 20:12, 15 determina el juicio final: sólo los inscritos entran en la nueva Jerusalén. La inscripción precede a la fe del creyente: gracia predestinadora, no mérito humano.",
  "Nueva Jerusalén": "En Apoc 21:9-22:5, la ciudad celestial que desciende del cielo como novia adornada. No es reemplazo platónico de la tierra sino cielo que baja a la tierra. La ciudad es el Lugar Santísimo cósmico (cubo perfecto de 12.000 estadios). Las doce puertas (tribus) y los doce cimientos (apóstoles) integran a Israel y a la iglesia. La esperanza bíblica no es escapar al cielo sino recibir el cielo en la tierra.",
  "Esposa del Cordero": "Imagen nupcial de la iglesia glorificada (Apoc 19:7-8; 21:2, 9). Las 'bodas del Cordero' coronan el Éxodo cósmico. El lino fino son 'las acciones justas de los santos': la ética es vestido nupcial. La esposa contrasta con la ramera (17:1-7) y con Babilonia (18:2). La iglesia célibe-virgen (2 Co 11:2) se reconoce por fidelidad al único Esposo.",
  "Aleluya": "Transliteración del hebreo 'hallelu-Yah' (alabad a Yah). Aparece cuatro veces en Apoc 19:1-6, las únicas apariciones en el NT. Resuena en el cielo por la caída de Babilonia y por la llegada de las bodas del Cordero. La voz celestial une adoración y justicia: la salvación, gloria y poder pertenecen a Dios. El aleluya apocalíptico es liturgia de la consumación.",
  "Armagedón": "Nombre simbólico de Apoc 16:16, heb. 'Har-Megiddo' (monte de Meguido). Lugar de batallas decisivas en la historia de Israel (Jue 5; 2 R 23:29). En el Apocalipsis, no es una llanura geográfica sino cifra de la coalición final de los reyes contra Dios. La batalla se resuelve sin combate: la palabra del jinente basta (19:21). Evoca Joel 3 (valle de Josafat) y Ez 38-39 (Gog y Magog).",
  "Gog y Magog": "En Apoc 20:8, símbolo de las naciones engañadas por Satanás tras el milenio. Recodifica a Ezequiel 38-39, donde Gog de Magog es el príncipe de Mesec y Tubal que invade Israel y es derrotado por Dios. En el Apocalipsis, representa la última coalición contra 'el campamento de los santos y la ciudad amada'. El fuego del cielo consume sin batalla: la iniciativa divina basta.",
  "Mar": "En el Apocalipsis, el mar es símbolo del caos primordial (cf. Dn 7:2-3, bestias del mar) y de la bestia (13:1). En 21:1, el mar 'ya no existe más': el caos abolido por la nueva creación. La cristología del libro domina el caos: el Cordero sobre las aguas. La ausencia del mar en la nueva tierra no significa pérdida de la creación acuática sino superación del caos rebelde.",
  "Trono blanco": "El 'gran trono blanco' de Apoc 20:11 es la teofanía judicial final. Del que está sentado huyen cielo y tierra: la creación se retira ante el Creador. Los libros abiertos registran las obras; el libro de la vida registra la gracia. El juicio 'según las obras' no contradice la gracia: las obras manifiestan la fe. La muerte y el Hades son arrojados al lago de fuego: el último enemigo abolido (1 Co 15:26).",
  "Testimonio": "Del griego 'martyria'. En el Apocalipsis, el testimonio de Jesús es el contenido de la profecía cristiana (1:2, 9; 19:10). La iglesia vence por 'la palabra del testimonio' (12:11). El mártir no es víctima pasiva sino testigo activo: su muerte es predicación. El Espíritu es 'el espíritu de la profecía' (19:10): testificar de Jesús es la sustancia de la verdad.",
  "Parusía": "Del griego 'parousia' (venida, presencia). En el Apocalipsis, la venida de Cristo se anuncia como 'vengo pronto' (22:7, 12, 20). No es huida de la tierra sino encuentro del cielo con la tierra (21:2). La parusía es la derrota final de la bestia (19:19-21), el juicio del trono blanco (20:11-15) y las bodas del Cordero (19:7). La esperanza cristiana es parusiológica: el Cristo que viene consuma lo que la cruz inauguró.",
  "Novia": "Imagen nupcial complementaria a 'esposa'. En Apoc 21:2, 9, la 'novia, la esposa del Cordero' es la nueva Jerusalén que desciende adornada. La iglesia es novia en preparación (19:7-8) y esposa consumada (21:9). La imagen retoma a Os 2, Is 62:5, Ef 5:25-27. La fidelidad nupcial excluye la fornicación idolátrica (14:4; 17:2).",
  "Esperanza": "Virtud teologal que sostiene la lectura apocalíptica del tiempo. En el Apocalipsis, la esperanza no es optimismo natural sino certeza anclada en la cruz y la resurrección del Cordero. Las bienaventuranzas (1:3; 14:13; 16:15; 19:9; 20:6; 22:7, 14) articulan la esperanza activa del vencedor. La esperanza cristiana no evade el sufrimiento sino que lo ilumina: el Cordero vence, las lágrimas se enjugan, todas las cosas se hacen nuevas (21:4-5)."
};

const BOOK_NAME_VARIANTS = {
  // Pentateuco
  'gen': ['Génesis', 'Gén', 'Gen'],
  'exo': ['Éxodo', 'Exo', 'Ex', 'Éx'],
  'lev': ['Levítico', 'Lev', 'Lv'],
  'num': ['Números', 'Num', 'Nm'],
  'deu': ['Deuteronomio', 'Deut', 'Deu', 'Dt'],
  // Históricos
  'jos': ['Josué', 'Jos'],
  'jue': ['Jueces', 'Jue', 'Jc'],
  'rut': ['Rut', ' Rt'],
  '1sa': ['1 Samuel', '1 Sa', '1Sa'],
  '2sa': ['2 Samuel', '2 Sa', '2Sa'],
  '1re': ['1 Reyes', '1 Re', '1Re'],
  '2re': ['2 Reyes', '2 Re', '2Re'],
  '1cr': ['1 Crónicas', '1 Cr', '1Cr', '1 Cronicas'],
  '2cr': ['2 Crónicas', '2 Cr', '2Cr', '2 Cronicas'],
  'esd': ['Esdras', 'Esd'],
  'neh': ['Nehemías', 'Neh', 'Ne'],
  'est': ['Ester', 'Est'],
  // Poéticos
  'job': ['Job', 'Jb'],
  'sal': ['Salmos', 'Sal', 'Sl'],
  'pro': ['Proverbios', 'Prov', 'Pr'],
  'ecc': ['Eclesiastés', 'Ecl', 'Ec', 'Eclesiastes'],
  'cnt': ['Cantares', 'Cnt', 'Cant', 'Cantico'],
  // Proféticos mayores
  'isa': ['Isaías', 'Isa', 'Is', 'Isaias'],
  'jer': ['Jeremías', 'Jer', 'Jr'],
  'lam': ['Lamentaciones', 'Lam'],
  'eze': ['Ezequiel', 'Eze', 'Ez'],
  'dan': ['Daniel', 'Dan', 'Dn'],
  // Proféticos menores
  'oso': ['Oseas', 'Os', 'Ose'],
  'joe': ['Joel', 'Joe', 'Jl'],
  'amo': ['Amós', 'Amo', 'Am', 'Amos'],
  'abd': ['Abdías', 'Abd', 'Ab'],
  'jon': ['Jonás', 'Jon', 'Jns'],
  'mic': ['Miqueas', 'Mic', 'Mi', 'Miq'],
  'nah': ['Nahúm', 'Nah', 'Na', 'Nahum'],
  'hab': ['Habacuc', 'Hab', 'Hab'],
  'sof': ['Sofonías', 'Sof', 'Sf', 'Sofonias'],
  'hag': ['Hageo', 'Hag', 'Hg'],
  'zac': ['Zacarías', 'Zac', 'Zc', 'Zacarias'],
  'mal': ['Malaquías', 'Mal', 'Ml', 'Malaquias'],
  // Evangelios
  'mat': ['Mateo', 'Mt'],
  'mar': ['Marcos', 'Mc', 'Mr'],
  'luc': ['Lucas', 'Lc', 'Lu'],
  'jua': ['Juan', 'Jn'],
  // Historia
  'hec': ['Hechos', 'Hch', 'Hc'],
  // Cartas paulinas
  'rom': ['Romanos', 'Rom', 'Ro'],
  '1co': ['1 Corintios', '1 Co', '1Co'],
  '2co': ['2 Corintios', '2 Co', '2Co'],
  'gal': ['Gálatas', 'Gal', 'Gál', 'Ga'],
  'efe': ['Efesios', 'Ef'],
  'fil': ['Filipenses', 'Fil', 'Flp', 'Fp'],
  'col': ['Colosenses', 'Col'],
  '1te': ['1 Tesalonicenses', '1 Ts', '1Te', '1 Tes'],
  '2te': ['2 Tesalonicenses', '2 Ts', '2Te', '2 Tes'],
  '1ti': ['1 Timoteo', '1 Ti', '1Ti', '1 Tim'],
  '2ti': ['2 Timoteo', '2 Ti', '2Ti', '2 Tim'],
  'tit': ['Tito', 'Tit', 'Tt'],
  'flm': ['Filemón', 'Flm', 'Filemon', 'Fm'],
  // Cartas generales
  'heb': ['Hebreos', 'Heb'],
  'snt': ['Santiago', 'Sant', 'Stg', 'Snt'],
  '1pe': ['1 Pedro', '1 Pe', '1Pe', '1 Pd'],
  '2pe': ['2 Pedro', '2 Pe', '2Pe', '2 Pd'],
  '1jn': ['1 Juan', '1 Jn', '1Jn', '1 Jua'],
  '2jn': ['2 Juan', '2 Jn', '2Jn', '2 Jua'],
  '3jn': ['3 Juan', '3 Jn', '3Jn', '3 Jua'],
  'jud': ['Judas', 'Jud'],
  // Profecía
  'apo': ['Apocalipsis', 'Ap', 'Apo', 'Apc']
};
