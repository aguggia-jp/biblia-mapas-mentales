// Datos de Filemón

const BOOK_ID = 'flm';

window.BOOK_META = {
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
};

const NODES = [
  { id:'p1', x:80, y:80, cat:'iglesia', title:'Pablo preso y Timoteo', ref:'Flm 1:1', verses:[{ref:'Flm 1:1',text:'Pablo, preso de Cristo Jesús, y Timoteo el hermano, al amado Filemón, colaborador nuestro,'},{ref:'Sal 105:17-18',text:'Y envió delante de ellos a un hombre: José fue vendido por esclavo. Afligieron sus pies con grillos; en hierro fue puesta su persona.'},{ref:'Ef 3:1',text:'Por esta causa yo Pablo, prisionero de Cristo Jesús por vosotros los gentiles.'}], comment:{author:'Síntesis basada en Markus Barth · Philemon (Anchor Bible)',text:'Pablo se presenta como "preso de Cristo Jesús" (desmios Christou Iēsou), no del César ni de Roma. La cadena es teológica antes que penal: la cárcel es el lugar donde el apóstol comparte la suerte de su Señor. La mención de Timoteo como co-remítente introduce una autoridad apostólica compartida sin diluir la voz personal de Pablo.'} },
  { id:'p2', x:310, y:80, cat:'iglesia', title:'Iglesia en tu casa', ref:'Flm 1:2', verses:[{ref:'Flm 1:2',text:'y a la amada hermana Apia, y a Arquipo nuestro compañero de milicia, y a la iglesia que está en tu casa:'},{ref:'Pr 9:1',text:'La sabiduría edificó su casa, labró sus siete columnas.'},{ref:'Col 4:15',text:'Saludad a los hermanos que están en Laodicea, y a Ninfas y a la iglesia que está en su casa.'}], comment:{author:'Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians',text:'La carta, aunque dirigida nominalmente a Filemón, se envuelve en una red comunitaria: Appia (probablemente su esposa), Arquipo (su hijo o pastor) y la iglesia doméstica. Pablo sitúa el asunto privado de Onésimo bajo la mirada de toda la comunidad, para que la decisión del amo se haga en responsabilidad eclesial y no en arbitrio individual.'} },
  { id:'p3', x:540, y:80, cat:'iglesia', title:'Gracia y paz del Padre', ref:'Flm 1:3', verses:[{ref:'Flm 1:3',text:'Gracia y paz a vosotros, de Dios nuestro Padre y del Señor Jesucristo.'},{ref:'Nm 6:24-26',text:'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.'},{ref:'Ef 1:2',text:'La gracia y la paz sean a vosotros, de Dios nuestro Padre y del Señor Jesucristo.'}], comment:{author:'Síntesis basada en Gordon Fee · Pauline Christology',text:'La fórmula "gracia y paz" condensa la bendición sacerdotal de Números 6 en una sola palabra cristológica. La gracia (charis) sustituye al favor helenístico; la paz (eirēnē) supera al shalom hebreo al fundamentarlo en la cruz. La fuente es inequívocamente trinitaria: del Padre y del Señor Jesucristo, en pie de igualdad.'} },
  { id:'p4', x:770, y:80, cat:'iglesia', title:'Acción de gracias en oración', ref:'Flm 1:4', verses:[{ref:'Flm 1:4',text:'Doy gracias a mi Dios, haciendo siempre mención de ti en mis oraciones,'},{ref:'Sal 116:12',text:'¿Cómo pagaré a Jehová por todos sus beneficios para conmigo?'},{ref:'Ro 1:8-10',text:'Primeramente, doy gracias a mi Dios mediante Jesucristo con respecto a todos vosotros, de que vuestra fe se predica en todo el mundo. Porque testigo me es Dios... de que sin cesar me acuerdo de vosotros siempre en mis oraciones.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Epistles to the Colossians, to Philemon, and to the Ephesians (NICNT)',text:'La acción de gracias introduce la sección epistolar típica del saludo paulino: oración, recuerdo, intercesión. Pablo no adula a Filemón; reconoce en él la obra de Dios. La oración "haciendo siempre mención" (pantote mneian) revela constancia apostólica: el pastor carga en su memoria a las personas confiadas.'} },
  { id:'p5', x:80, y:200, cat:'cristo', title:'Tu amor y fe hacia Cristo', ref:'Flm 1:5', verses:[{ref:'Flm 1:5',text:'porque oigo del amor y de la fe que tienes hacia el Señor Jesús, y para con todos los santos;'},{ref:'Dt 6:5',text:'Y amarás a Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todas tus fuerzas.'},{ref:'Col 1:4',text:'habiendo oído de vuestra fe en Cristo Jesús, y del amor que tenéis por todos los santos.'}], comment:{author:'Síntesis basada en Peter O\'Brien · Colossians, Philemon (WBC)',text:'Pablo amalgama dos direcciones del amor cristiano: hacia el Señor Jesús (vertical) y hacia todos los santos (horizontal). La fe y el amor son inseparables: la fe se dirige a Cristo y desemboca en amor a los hermanos. Colosenses 1:4 paralela casi literalmente esta frase, mostrando la cercanía temática de ambas cartas gemelas.'} },
  { id:'p6', x:310, y:200, cat:'pacto', title:'Comunión de fe eficaz', ref:'Flm 1:6', verses:[{ref:'Flm 1:6',text:'para que la comunión de tu fe sea eficaz en el conocimiento de todo el bien que hay en nosotros, para con Cristo.'},{ref:'Sal 34:8',text:'Probad y ved que es bueno Jehová; dichoso el hombre que confía en él.'},{ref:'2 Pe 1:5-8',text:'vosotros también, poniendo toda diligencia por esto mismo, añadid a vuestra fe virtud; a la virtud, conocimiento; al conocimiento, dominio propio... porque si estas cosas están en vosotros y abundan, no os dejarán estar ociosos ni sin fruto.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Prison Letters',text:'La "comunión de tu fe" (koinōnia tēs pisteōs sou) es la participación activa que la fe genera: no se queda en intimismo, sino que produce conocimiento operativo del bien. La fe eficaz (energēs) es fe encarnada en obras de amor. Wright lee aquí el corazón pastoral de la carta: que la fe de Filemón se concrete en el gesto hacia Onésimo.'} },
  { id:'p7', x:540, y:200, cat:'iglesia', title:'Entrañas reposadas', ref:'Flm 1:7', verses:[{ref:'Flm 1:7',text:'Pues tenemos gran gozo y consolación en tu amor, porque por ti, oh hermano, han sido confortadas las entrañas de los santos.'},{ref:'Is 49:13',text:'Cantad sobre las alturas, cielos, y alégrate, tierra; prorrumpan en alabanzas los montes; porque Jehová consolará a su pueblo, y de sus afligidos tendrá misericordia.'},{ref:'2 Co 7:13',text:'Por tanto, hemos sido consolados en vuestra consolación; pero mucho más nos gozamos por el gozo de Tito, que haya sido recreado su espíritu por todos vosotros.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles to the Philippians and to Philemon (ICC)',text:'Las "entrañas" (splanchna) designan en la antropología hebrea el asiento de los afectos profundos. Filemón ha sido instrumento de consolación para los santos; ahora Pablo le pide que extienda esa misma ternura a Onésimo. La lógica es: si ya has confortado a otros, conoce el gozo de hacerlo una vez más.'} },
  { id:'p8', x:1000, y:80, cat:'iglesia', title:'Parresía para mandar lo debido', ref:'Flm 1:8', verses:[{ref:'Flm 1:8',text:'Por lo cual, aunque tengo mucha libertad en Cristo para mandarte lo que conviene,'},{ref:'Pr 27:6',text:'Fieles son las heridas del que ama; pero importunos los besos del que aborrece.'},{ref:'2 Co 3:12',text:'Así que, teniendo tal esperanza, usamos de mucha franqueza [parresía].'}], comment:{author:'Síntesis basada en Markus Barth · Philemon (Anchor Bible)',text:'Pablo renuncia al imperativo apostólico y opta por la parresía (libertad de palabra) que persuade sin coaccionar. Podría "mandar lo que conviene" (epitassein to anēkon), pero la ética cristiana prefiere el amor voluntario al deber impuesto. La autoridad se ejerce suspendiéndose: ese es el modo de la cruz.'} },
  { id:'p9', x:1230, y:80, cat:'cristo', title:'Presbiterio y preso de Cristo', ref:'Flm 1:9', verses:[{ref:'Flm 1:9',text:'más bien te ruego por el amor, yo, Pablo, ya anciano, y ahora, además, preso de Cristo Jesús;'},{ref:'Sal 71:9',text:'No me deseches en el tiempo de la vejez, ni mi fuerza me abandone.'},{ref:'Fil 2:17',text:'Y aun si fuere derramado en libación sobre el sacrificio y servicio de vuestra fe, me gozo y regocíjome con todos vosotros.'}], comment:{author:'Síntesis basada en John Stott · The Message of Philemon',text:'Pablo apela a la ternura: se presenta como "presbiterio" (presbytēs, anciano por edad) y como "preso de Cristo Jesús". No invoca jerarquía sino vulnerabilidad. La solicitud "por amor" (dia tēn agapēn) sitúa la petición en el campo del afecto pastoral, no del derecho. Es la autoridad del siervo que pide, no del amo que ordena.'} },
  { id:'p10', x:1460, y:80, cat:'cristo', title:'Onésimo, engendrado en cadenas', ref:'Flm 1:10', verses:[{ref:'Flm 1:10',text:'te ruego por mi hijo Onésimo, a quien engendré en mis prisiones,'},{ref:'Gn 50:20',text:'Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo.'},{ref:'1 Co 4:15',text:'Porque aunque tengáis diez mil ayos en Cristo, no tendréis muchos padres; pues en Cristo Jesús yo os engendré por medio del evangelio.'}], comment:{author:'Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)',text:'Onésimo ("útil") es ahora hijo espiritual de Pablo, engendrado "en las prisiones". La paternidad apostólica nace en el sufrimiento: el evangelio fructifica desde la cadena. Pablo juega con el nombre del esclavo para subvertir su significado: el inútil fugitivo se vuelve útil al evangelio. La conversión no borra el pasado, lo redime.'} },
  { id:'p11', x:1000, y:200, cat:'pacto', title:'De inútil a útil', ref:'Flm 1:11', verses:[{ref:'Flm 1:11',text:'el cual en otro tiempo te fue inútil, pero que ahora te es útil a ti y a mí.'},{ref:'Gn 50:20',text:'Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo.'},{ref:'2 Ti 4:11',text:'Sólo Lucas está conmigo. Toma a Marcos y tráele contigo, porque me es útil para el ministerio.'}], comment:{author:'Síntesis basada en Juan Calvino · Comentario a la Epístola a Filemón',text:'El juego de palabras achrestos-euchrestos (inútil-útil) enmarca la conversión como cambio ontológico: lo que era improductivo se vuelve provechoso. Calvino subraya que Pablo no minimiza la falta pasada, pero la integra en una economía de gracia. La utilidad cristiana se mide ahora en términos de servicio al evangelio, no de rendimiento romano.'} },
  { id:'p12', x:1230, y:200, cat:'iglesia', title:'Mis entrañas te lo envío', ref:'Flm 1:12', verses:[{ref:'Flm 1:12',text:'el cual te vuelvo a enviar; tú, pues, recíbele como a mis entrañas.'},{ref:'Gn 43:30',text:'Entonces José se apresuró, porque se conmovieron sus entrañas a causa de su hermano, y buscó dónde llorar; y entró en su cámara, y lloró allí.'},{ref:'Fil 2:25-26',text:'Y tuve por necesario enviaros a Epafrodito, mi hermano y colaborador y compañero de milicia, vuestro mensajero y ministrador de mis necesidades; porque él tenía gran deseo de veros a todos vosotros, y también se hallaba muy acongojado porque habíais oído que había enfermado.'}], comment:{author:'Síntesis basada en Eugene Peterson · Traveling Light',text:'Pablo envía a Onésimo cargado de afecto: "mis entrañas" (ta emoi splanchna). El esclavo no vuelve como paquete sino como persona querida. La metáfora corporal transfiere al esclavo la dignidad del apóstol: lo que se entrega es parte del propio ser. El retorno no es restitución jurídica, sino entrega de amor.'} },
  { id:'p13', x:1460, y:200, cat:'iglesia', title:'Quisiera retenerlo, no sin ti', ref:'Flm 13-14', verses:[{ref:'Flm 13-14',text:'Yo hubiera querido retenerle conmigo, para que en tu lugar me sirviese en mis prisiones por el evangelio. Pero nada quise hacer sin tu consentimiento, para que tu favor no fuese como de necesidad, sino voluntario.'},{ref:'Lv 19:18',text:'No te vengarás, ni guardarás rencor a los hijos de tu pueblo, sino amarás a tu prójimo como a ti mismo. Yo Jehová.'},{ref:'1 Co 13:5',text:'no hace nada indebido, no busca lo suyo, no se irrita, no guarda rencor.'}], comment:{author:'Síntesis basada en Scott McKnight · The Letter to Philemon (NIBC)',text:'Pablo confiesa un deseo personal —retener a Onésimo para el servicio del evangelio— pero respeta la libertad de Filemón. El bien hecho por coacción pierde calidad moral: sólo el favor voluntario (hekousion) es verdaderamente virtuoso. La pastoral paulina cultiva el consentimiento, no el atropello.'} },
  { id:'p14', x:1000, y:320, cat:'cristo', title:'Ya no esclavo, sino hermano', ref:'Flm 15-16', verses:[{ref:'Flm 15-16',text:'Porque quizás se apartó de ti por algún tiempo, para que le recibieses para siempre; no ya como esclavo, sino como más que esclavo, como hermano amado, mayormente para mí, pero cuánto más para ti, tanto en la carne como en el Señor.'},{ref:'Dt 23:15-16',text:'No entregarás a su señor el siervo que se huyere a ti de su amo. Habitará contigo, en medio de ti, en el lugar que escogiere en alguna de tus ciudades, donde le guste; no le oprimirás.'},{ref:'Gá 3:28',text:'Ya no hay judío ni griego; no hay esclavo ni libre; no hay varón ni mujer; porque todos vosotros sois uno en Cristo Jesús.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul and the Faithfulness of God',text:'Pablo no abroga la esclavitud romana con un edicto, pero introduce dentro de ella un germen que la desborda: el esclavo es ahora "hermano amado". La fratría cristiana relativiza toda jerarquía social. Wright lee aquí una subversión silenciosa: el evangelio no derriba instituciones, las transfigura desde dentro.'} },
  { id:'p15', x:1920, y:80, cat:'cristo', title:'Recíbele como a mí', ref:'Flm 1:17', verses:[{ref:'Flm 1:17',text:'Así que, si me tienes por compañero, recíbele como a mí.'},{ref:'2 Sa 19:24',text:'Y Mefi-boset, hijo de Jonatán, hijo de Saúl, descendió al encuentro del rey; y no había lavado sus pies, ni cortado las uñas, ni lavado sus ropas, desde el día en que el rey había salido hasta el día en que volvió en paz.'},{ref:'2 Co 5:20',text:'Así que, somos embajadores en nombre de Cristo, como si Dios rogase por medio de nosotros; os rogamos en nombre de Cristo: Reconciliaos con Dios.'}], comment:{author:'Síntesis basada en Martín Lutero · Carta a Filemón (prefacio)',text:'Lutero vio en este versículo el modelo de la justificación: "Como Cristo hace por nosotros ante el Padre, así hace Pablo por Onésimo ante Filemón". El apóstol se ofrece como sustituto: recibe al esclavo como si fuera el propio apóstol. Es la lógica del rescate vicario anticipada en un gesto interpersonal.'} },
  { id:'p16', x:2150, y:80, cat:'pacto', title:'Cárgalo a mi cuenta', ref:'Flm 1:18', verses:[{ref:'Flm 1:18',text:'Y si en algo te dañó, o te debe, ponlo a mi cuenta.'},{ref:'Lv 25:48',text:'después que se hubiere vendido, podrá ser rescatado; alguno de sus hermanos lo rescatará.'},{ref:'2 Co 5:21',text:'Al que no conoció pecado, por nosotros lo hizo pecado, para que nosotros fuésemos hechos justicia de Dios en él.'}], comment:{author:'Síntesis basada en Dietrich Bonhoeffer · El costo del discipulado',text:'Pablo se constituye en fiador del esclavo: asume la deuda como propia. Es la gracia encarnada en economía concreta. Bonhoeffer recuerda que la gracia barata perdona sin pedir nada; la gracia costosa paga el precio. Pablo paga: la sustitución vicaria no es teoría sino libro de contabilidad redimido.'} },
  { id:'p17', x:1920, y:200, cat:'cristo', title:'Lo escribiré de mi mano', ref:'Flm 1:19', verses:[{ref:'Flm 1:19',text:'Yo Pablo lo escribo de mi propia mano, yo lo pagaré; por no decirte que aun tú mismo te me debes también.'},{ref:'Is 53:5',text:'Más él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.'},{ref:'1 Pe 1:18-19',text:'sabiendo que fuisteis rescatados de vuestra vana manera de vivir... no con cosas corruptibles, como oro o plata, sino con la sangre preciosa de Cristo, como de un cordero sin mancha y sin contaminación.'}], comment:{author:'Síntesis basada en Markus Barth · Philemon (Anchor Bible)',text:'Pablo toma el cálamo y firma con su propia mano: el pagaré es válido. El apóstol se convierte en garante personal de la deuda. La ironía final —"tú también te me debes"— no anula la generosidad, sino que la enmarca en reciprocidad: ante la cruz, todos somos deudores. La gracia es siempre economía de deudas mutuas perdonadas.'} },
  { id:'p18', x:2150, y:200, cat:'iglesia', title:'Sí, hermano: anápauson', ref:'Flm 1:20', verses:[{ref:'Flm 1:20',text:'Sí, hermano, góceme yo de ti en el Señor; conforta mis entrañas en el Señor.'},{ref:'Is 66:13',text:'Como aquel a quien consuela su madre, así os consolaré yo a vosotros, y en Jerusalén tomaréis consuelo.'},{ref:'Fil 2:1',text:'Por tanto, si hay alguna consolación en Cristo, si algún consuelo de amor, si alguna comunión del Espíritu, si algún afecto entrañable y misericordia.'}], comment:{author:'Síntesis basada en Juan Crisóstomo · Homilías sobre Filemón',text:'Crisóstomo subraya la sucesión de verbos: gozar y confortar las entrañas. Pablo pide a Filemón que "descanse" (anapauson) las propias entrañas, devolviendo el descanso del v.7. La reciprocidad es bella: el que confortó a los santos confortará ahora al apóstol preso. El favor a Onésimo se vuelve consuelo a Pablo.'} },
  { id:'p19', x:1920, y:320, cat:'iglesia', title:'Confiando en tu obediencia', ref:'Flm 1:21', verses:[{ref:'Flm 1:21',text:'Te he escrito confiando en tu obediencia, sabiendo que harás aun más de lo que te digo.'},{ref:'1 Sa 15:22',text:'Y Samuel dijo: ¿Se complace Jehová tanto en los holocaustos y víctimas, como en que se obedezca a las palabras de Jehová? Ciertamente el obedecer es mejor que los sacrificios.'},{ref:'Fil 2:12',text:'Por tanto, amados míos, como siempre habéis obedecido, no como en mi presencia solamente, sino mucho más ahora en mi ausencia, ocupaos en vuestra salvación con temor y temblor.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Pablo combina confianza y expectativa: "sé que harás aún más". La obediencia cristiana no es mínima sino superabundante. En el contexto de las cartas paulinas, "obediencia" (hypakoē) es respuesta a la gracia, no cumplimiento legalista. Keener nota que la carta se pronuncia confiada porque el evangelio ha transformado ya el corazón del amo.'} },
  { id:'p20', x:2150, y:320, cat:'iglesia', title:'Prepara hospedaje, seré libre', ref:'Flm 1:22', verses:[{ref:'Flm 1:22',text:'Y asimismo prepáname también alojamiento; porque espero que por vuestras oraciones os seré concedido.'},{ref:'2 R 4:10',text:'Te ruego que hagamos un pequeño aposento de paredes, y pongamos allí cama, y mesa, y silla, y candelero, para que cuando él viniere a nosotros, se quede en él.'},{ref:'Ro 15:31-32',text:'para que sea librado de los incrédulos que están en Judea, y que la ofrenda de mi servicio a los santos en Jerusalén sea acepta; para que con gozo llegue a vosotros por la voluntad de Dios, y que sea recreado juntamente con vosotros.'}], comment:{author:'Síntesis basada en James D.G. Dunn · The Epistles to the Colossians and to Philemon (NIGTC)',text:'Pablo pide hospedaje: espera ser liberado. La esperanza no es presunción sino fruto de la intercesión comunitaria ("por vuestras oraciones"). El apóstol no se desentiende del futuro: planifica su visita pastoral a Colosas. La iglesia que ora por su liberación será también la que lo acoja y la que vea consumado el gesto hacia Onésimo.'} },
  { id:'p21', x:1920, y:440, cat:'iglesia', title:'Saludos y gracia del Señor', ref:'Flm 23-25', verses:[{ref:'Flm 1:25',text:'La gracia de nuestro Señor Jesucristo sea con vuestro espíritu. Amén.'},{ref:'Sal 133:1',text:'¡Mirad cuán bueno y cuán delicioso es habitar los hermanos juntos en armonía!'},{ref:'Col 4:10-11',text:'Aristarco, mi compañero de prisiones, os saluda, y Marcos el sobrino de Bernabé... y Jesús, llamado Justo; que son los únicos de la circuncisión que me ayudan en el reino de Dios, y han sido para mí un consuelo.'}], comment:{author:'Síntesis basada en Douglas Moo · The Letters to the Colossians and to Philemon (PNTC)',text:'La lista de saludos (Epafras, Marcos, Aristarco, Demas, Lucas) coincide con Colosenses 4, confirmando que ambas cartas se enviaron juntas por Tíquico y Onésimo. La bendición final "gracia con vuestro espíritu" es personal y plural: el espíritu de la comunidad reunida en casa de Filemón. El libro se cierra con la palabra inicial: gracia.'} },
  { id:'p22', x:2840, y:80, cat:'cristo', title:'Núcleo: reconciliación', ref:'Flm 15-17', verses:[{ref:'Flm 15-17',text:'Porque quizás se apartó de ti por algún tiempo, para que le recibieses para siempre; no ya como esclavo, sino como más que esclavo, como hermano amado... Así que, si me tienes por compañero, recíbele como a mí.'},{ref:'Is 53:5',text:'Más él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.'},{ref:'2 Co 5:17-19',text:'De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas. Y todo esto proviene de Dios, quien nos reconcilió consigo mismo por Cristo, y nos dio el ministerio de la reconciliación.'}], comment:{author:'Síntesis basada en Miroslav Volf · Exclusion and Embrace',text:'Volf lee Filemón como paradigma de la reconciliación: el excluir al otro (esclavo fugitivo, inútil, deudor) cede lugar al abrazo del hermano. La distancia que el pecado abrió se cierra por la cruz de Cristo. La lógica de "quizás se apartó para que le recibieses" es teodicea pastoral: la providencia relee la falta como ocasión de gracia.'} },
  { id:'p23', x:3070, y:80, cat:'pacto', title:'Núcleo: sustitución vicaria', ref:'Flm 17-19', verses:[{ref:'Flm 17-19',text:'recíbele como a mí. Y si en algo te dañó, o te debe, ponlo a mi cuenta. Yo Pablo lo escribo de mi propia mano, yo lo pagaré.'},{ref:'Is 53:4-6',text:'Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores... Jehová cargó en él el pecado de todos nosotros.'},{ref:'1 Pe 3:18',text:'Porque también Cristo padeció una sola vez por los pecados, el justo por los injustos, para llevarnos a Dios.'}], comment:{author:'Síntesis basada en Martín Lutero · Prefacio a Filemón',text:'Lutero encuentra aquí el evangelio en miniatura: como Pablo interpone su cuenta y su firma por Onésimo, así Cristo interpone su sangre por nosotros ante el Padre. La cartografía paulina (yo, deudor, deudo, pagaré) es la cartografía de la justificación: un sustituto asume la deuda que no contrajo.'} },
  { id:'p24', x:2840, y:200, cat:'cristo', title:'Núcleo: hermandad en Cristo', ref:'Flm 1:16', verses:[{ref:'Flm 1:16',text:'no ya como esclavo, sino como más que esclavo, como hermano amado, mayormente para mí, pero cuánto más para ti, tanto en la carne como en el Señor.'},{ref:'Job 31:13-15',text:'Si he despreciado el derecho de mi siervo y de mi sierva, cuando ellos se quejaban contra mí, ¿qué haré yo cuando Dios se levante? Y cuando él me pregunte, ¿qué le responderé? El que en el vientre me hizo a mí, ¿no lo hizo a él? ¿No nos dispuso el mismo en la matriz?'},{ref:'Col 3:11',text:'donde no hay griego ni judío, circuncisión ni incircuncisión, bárbaro ni cita, esclavo ni libre, sino Cristo es el todo, y en todos.'}], comment:{author:'Síntesis basada en Richard Hays · The Moral Vision of the New Testament',text:'Hays lee "hermano amado en la carne y en el Señor" como la fórmula que redime la relación social sin abolirla. La fratría cristiana no destruye la esclavitud romana de un golpe, pero la vacía de su lógica de dominación. Job ya había visto al siervo como igual en la matriz; Pablo lo ve igual en Cristo.'} },
  { id:'p25', x:3070, y:200, cat:'cristo', title:'Núcleo: evangelio transforma', ref:'Flm 10-11', verses:[{ref:'Flm 10-11',text:'te ruego por mi hijo Onésimo, a quien engendré en mis prisiones, el cual en otro tiempo te fue inútil, pero que ahora te es útil a ti y a mí.'},{ref:'Ez 36:26',text:'Os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros; y quitaré de vuestra carne el corazón de piedra, y os daré un corazón de carne.'},{ref:'2 Co 5:17',text:'De modo que si alguno está en Cristo, nueva criatura es; las cosas viejas pasaron; he aquí todas son hechas nuevas.'}], comment:{author:'Síntesis basada en Dietrich Bonhoeffer · El costo del discipulado',text:'La transformación de Onésimo es la del evangelio mismo: el inútil se vuelve útil, el fugitivo se vuelve hijo, el esclavo se vuelve hermano. Bonhoeffer recuerda que la gracia no es cobertura del pecado sino recreación del ser. El evangelio no perdona sin transformar: hace nuevas todas las cosas.'} },
];

const CONNECTIONS = [
  ['p1','p2'],
  ['p2','p3'],
  ['p3','p4'],
  ['p4','p5'],
  ['p5','p6'],
  ['p6','p7'],
  ['p3','p5'],
  ['p4','p7'],
  ['p7','p8'],
  ['p8','p9'],
  ['p9','p10'],
  ['p10','p11'],
  ['p11','p12'],
  ['p12','p13'],
  ['p13','p14'],
  ['p9','p14'],
  ['p11','p14'],
  ['p14','p15'],
  ['p15','p16'],
  ['p16','p17'],
  ['p17','p18'],
  ['p18','p19'],
  ['p19','p20'],
  ['p20','p21'],
  ['p15','p17'],
  ['p18','p21'],
  ['p21','p22'],
  ['p22','p23'],
  ['p23','p24'],
  ['p24','p25'],
  ['p22','p24'],
  ['p23','p25'],
  ['p1','p10'],
  ['p5','p15'],
  ['p6','p22'],
  ['p7','p18'],
  ['p9','p15'],
  ['p10','p24'],
  ['p11','p25'],
  ['p13','p17'],
  ['p14','p23'],
  ['p15','p22'],
  ['p16','p23'],
  ['p17','p23'],
  ['p4','p25'],
  ['p8','p13'],
  ['p12','p18'],
  ['p19','p21'],
  ['p20','p1'],
  ['p22','p25'],
  ['p24','p14'],
  ['p21','p3'],
];

const CLUSTERS = [
  [
    0,
    "SALUDO Y ACCIÓN DE GRACIAS · Flm 1-7",
    "Saludo y acción de gracias",
    "Flm 1-7",
    "Pablo preso de Cristo, Timoteo, Filemón amado y colaborador, Appia hermana, Arquipo compañero de milicia, iglesia en tu casa, gracia y paz, acción de gracias en cada oración, amor y fe hacia Cristo y los santos, comunión de la fe eficaz, entrañas de los santos reposadas"
  ],
  [
    1,
    "APELACIÓN POR ONÉSIMO · Flm 8-16",
    "Apelación por Onésimo",
    "Flm 8-16",
    "parresía para mandar lo conveniente, presbiterio y preso de Cristo, Onésimo engendrado en cadenas, inútil y útil juego de palabras, mis entrañas te lo envío, quisiera retenerlo sin tu consentimiento, providencia de la separación, ya no esclavo sino hermano amado"
  ],
  [
    2,
    "PROMESA PERSONAL Y CIERRE · Flm 17-25",
    "Promesa personal y cierre",
    "Flm 17-25",
    "recíbele como a mí, cárgalo a mi cuenta, escribiré de mi mano yo pagaré, sí hermano anápauson, confiando en tu obediencia, prepara hospedaje espero ser liberado, saludos de Epafras Marcos Aristarco Demas Lucas, gracia del Señor Jesucristo"
  ],
  [
    3,
    "NÚCLEO TEMÁTICO · VERSÍCULOS CLAVE DEL LIBRO",
    "Núcleo temático del libro",
    "Flm 1-25",
    "núcleo de reconciliación: separado por una hora para hermano eterno, núcleo de sustitución vicaria: recíbele como a mí y cárgalo a mi cuenta, núcleo de hermandad nueva: ya no esclavo sino hermano en el Señor, núcleo de evangelio que transforma: del inútil al útil"
  ]
];

const INTRO = {
  "title": "Filemón",
  "subtitle": "Estructura del mapa · 4 grupos temáticos",
  "summary": "Filemón es la más breve y personal de las cartas paulinas conservadas. Pablo escribe desde la prisión (Roma, ca. 60-62 d.C.) a Filemón, cristiano de Colosas, en favor de Onésimo, su esclavo fugitivo convertido bajo el ministerio del apóstol. La carta no es un tratado sistemático contra la esclavitud, pero introduce en el seno del hogar romano una dinámica nueva: la reconciliación fundada en la cruz y la hermandad que brota del evangelio. Pablo apela —no manda— a que Filemón reciba a Onésimo \"ya no como esclavo, sino como hermano amado\" (v.16) y \"como a mí mismo\" (v.17). Lutero vio en este gesto el modelo del sustituto vicario: Cristo hace por nosotros lo que Pablo hace por Onésimo. La carta se cierra con saludos de colaboradores (Epafras, Marcos, Aristarco, Demas, Lucas) y la bendición de gracia.",
  "why_order": "El orden sigue el flujo de la carta. (1) Pablo abre con saludo comunitario (preso de Cristo, Timoteo, Filemón, Appia, Arquipo, iglesia en casa) y acción de gracias por la fe y el amor de Filemón hacia Cristo y los santos, con la petición de que la comunión de su fe sea eficaz (vv.1-7). (2) La apelación por Onésimo: Pablo renuncia a la parresía para mandar y prefiere rogar por amor; presenta al esclavo como hijo engendrado en cadenas, declara el juego de palabras inútil/útil, lo envía como propias entrañas, respeta el consentimiento de Filemón y proclama la providencia: \"ya no esclavo, sino hermano amado\" (vv.8-16). (3) La promesa personal: \"recíbele como a mí\", \"cárgalo a mi cuenta\", \"yo Pablo lo escribiré de mi mano, yo lo pagaré\"; Pablo pide hospedaje confiando en su liberación, envía saludos de cinco colaboradores y cierra con la gracia del Señor Jesucristo (vv.17-25). (4) Núcleo temático: los cuatro versículos-clave que condensan la teología de la carta: reconciliación (vv.15-17), sustitución vicaria (vv.17-19), hermandad nueva en Cristo (v.16) y evangelio que transforma (vv.10-11)."
};

const VERSIONS = {
  "flm-1:6": {
    "rvr1960": "para que la comunión de tu fe sea eficaz en el conocimiento de todo el bien que hay en nosotros, para con Cristo.",
    "nvi": "Te pido que la comunión que brota de tu fe sea eficaz para hacer conocer todo el bien que hay en nosotros, en honor de Cristo.",
    "lbla": "y te ruego que la comunión de tu fe sea eficaz para el conocimiento de todo bien que hay en nosotros, para Cristo.",
    "note": "La RVR 'comunión de tu fe' traduce literalmente 'koinōnia tēs pisteōs sou'; la NVI paráfrasea 'la comunión que brota de tu fe'. 'Energeia/energēs' (eficaz) es traducido idéntico por las tres. La RVR 'para con Cristo' y LBLA 'para Cristo' vs NVI 'en honor de Cristo': la preposición griega 'eis' admite varias lecturas. Markus Barth propone 'para con Cristo', sugiriendo que el bien hecho al hermano se hace a Cristo mismo (cf. Mt 25:40)."
  },
  "flm-1:8-9": {
    "rvr1960": "Por lo cual, aunque tengo mucha libertad en Cristo para mandarte lo que conviene, más bien te ruego por el amor, yo, Pablo, ya anciano, y ahora, además, preso de Cristo Jesús;",
    "nvi": "Por eso, aunque en Cristo tengo la plena libertad de mandarte lo que debes hacer, prefiero rogarte en nombre del amor. Yo, Pablo, ya anciano y ahora también prisionero de Cristo Jesús,",
    "lbla": "Por lo cual, aunque tengo mucha libertad en Cristo para mandarte lo que conviene, sin embargo, prefiero rogarte por amor, siendo como soy, Pablo, ya anciano, y ahora también prisionero de Cristo Jesús;",
    "note": "'Parrhēsia' (libertad/franqueza) es traducido 'libertad' (RVR/NVI) y 'libertad' (LBLA). RVR 'ya anciano' traduce 'presbytēs', que algunos (Barth) interpretan 'embajador/portavoz' (cf. Eccl); la mayoría lo lee como edad. 'Desmios Christou Iēsou' (preso de Cristo Jesús): las tres versiones unifican 'prisionero de Cristo Jesús'. Pablo prefiere 'rogar por amor' a 'mandar lo que conviene': la ética cristiana del bien voluntario."
  },
  "flm-1:10": {
    "rvr1960": "te ruego por mi hijo Onésimo, a quien engendré en mis prisiones.",
    "nvi": "te ruego en favor de mi hijo Onésimo, que llegué a engendrar mientras estaba preso.",
    "lbla": "te ruego por mi hijo Onésimo, a quien engendré en mis prisiones.",
    "note": "Las tres traducciones son casi idénticas. 'Parakaleō' (ruego/exhorto) es traducido 'ruego' (RVR/LBLA) y 'ruego en favor' (NVI). 'Egennēsa' (engendré) es aoristo activo de 'gennaō', evocando 1 Co 4:15 y Gá 4:19. 'En tois desmois' (en las prisiones) subraya que la paternidad espiritual nace del sufrimiento apostólico. El nombre 'Onēsimos' significa 'útil' y prepara el juego de palabras del v.11."
  },
  "flm-1:15-16": {
    "rvr1960": "Porque quizás se apartó de ti por algún tiempo, para que le recibieses para siempre; no ya como esclavo, sino como más que esclavo, como hermano amado, mayormente para mí, pero cuánto más para ti, tanto en la carne como en el Señor.",
    "nvi": "Tal vez por eso se separó de ti brevemente, para que lo recibieras para siempre, ya no como esclavo, sino como algo mejor: como un hermano querido, especialmente para mí, pero mucho más para ti, tanto en lo humano como en el Señor.",
    "lbla": "Porque quizás por esto se apartó de ti por algún tiempo, para que lo recibieras para siempre, no ya como esclavo, sino más que esclavo, como hermano amado, mayormente para mí, pero cuánto más para ti, tanto en la carne como en el Señor.",
    "note": "'Tacha' (quizás) introduce la lectura providencial: la huida tiene un propósito. RVR/LBLA 'por algún tiempo' vs NVI 'brevemente': el griego 'pros hōran' (literal 'por una hora') admite ambas. RVR 'más que esclavo' traduce 'hyper doulon'; NVI paráfrasea 'algo mejor'. 'En sarki kai en kyriō' es traducido 'en la carne y en el Señor' (RVR/LBLA) vs 'en lo humano y en el Señor' (NVI): la doble dimensión social y escatológica de la nueva relación."
  },
  "flm-1:17": {
    "rvr1960": "Así que, si me tienes por compañero, recíbele como a mí.",
    "nvi": "Así que, si me consideras tu compañero, recíbelo como a mí mismo.",
    "lbla": "Así que, si me tienes por compañero, recíbelo como a mí mismo.",
    "note": "'Koinōnos' (compañero, socio del pacto) es unificado 'compañero' por las tres versiones. RVR 'recíbele' (imperativo de proslambanō) traduce el verbo en v.17; NVI y LBLA 'recíbelo como a mí mismo' explicitan 'mismo' ausente en RVR. La fórmula 'hōs eme' (como a mí) es la cláusula vicaria por excelencia: Lutero la convirtió en clave cristológica para leer la carta entera como parábola de la justificación."
  },
  "flm-1:18": {
    "rvr1960": "Y si en algo te dañó, o te debe, ponlo a mi cuenta.",
    "nvi": "Si te ha perjudicado en algo o te debe algo, cargalo a mi cuenta.",
    "lbla": "Y si en algo te dañó o te debe, cárgalo a mi cuenta.",
    "note": "'Adikeō' (dañó, hizo injusticia) y 'opheilō' (debe) son unificados en las tres versiones. 'Ellogeō' (hapax NT, del latín 'elloga') es 'cargar a la cuenta': RVR 'ponlo a mi cuenta', NVI/LBLA 'cárgalo a mi cuenta'. La metáfora contable es explícita: Pablo se constituye en fiador del esclavo. La gracia costosa se hace libro mayor: el apóstol asume el pasivo como propio."
  },
  "flm-1:19-20": {
    "rvr1960": "Yo Pablo lo escribo de mi propia mano, yo lo pagaré; por no decirte que aun tú mismo te me debes también. Sí, hermano, góceme yo de ti en el Señor; conforta mis entrañas en el Señor.",
    "nvi": "Yo, Pablo, lo escribo de mi puño y letra: yo te lo pagaré. Y no te diré que tú también te me debes tú mismo. Sí, hermano, ¡que yo reciba algún provecho de ti en el Señor! Reconforta mi corazón en Cristo.",
    "lbla": "Yo, Pablo, lo escribo con mi propia mano: yo lo pagaré (por no decirte que aun tú mismo te me debes también). Sí, hermano, que yo me beneficie de ti en el Señor; reconforta mi corazón en Cristo.",
    "note": "RVR 'de mi propia mano' vs NVI 'de mi puño y letra': el griego 'tē emē cheiri' es literal 'con mi mano'. NVI/LBLA explicitan el paréntesis con '(por no decirte...)'. El verbo 'oneomai' (hapax NT, jugar con 'Onēsimos') es traducido 'góceme' (RVR), 'reciba provecho' (NVI), 'me beneficie' (LBLA). 'Anapauson mou ta splanchna' (reposa/conforta mis entrañas) es unificado en 'conforta/reconforta mi corazón'. La inclusión con v.7 es clara: el que consoló será consolado."
  },
  "flm-1:12": {
    "rvr1960": "el cual te vuelvo a enviar; tú, pues, recíbele como a mis entrañas.",
    "nvi": "Te lo vuelvo a enviar, y con él va mi propio corazón.",
    "lbla": "a quien te envío de vuelta, y a quien tú recíbelo como a mis entrañas.",
    "note": "'Anepempsa' (volví a enviar) es unificado en las tres. RVR 'recíbele como a mis entrañas' traduce literalmente 'proslabou auton hōs ta ema splanchna'; NVI paráfrasea 'con él va mi propio corazón'; LBLA 'recíbelo como a mis entrañas'. La NVI cambia el imperativo 'proslabou' por una afirmación descriptiva, perdiendo el matiz de mandato. La metáfora corporal 'splanchna' (entrañas, vísceras) transfiere al esclavo la dignidad del apóstol."
  },
  "flm-1:7": {
    "rvr1960": "Pues tenemos gran gozo y consolación en tu amor, porque por ti, oh hermano, han sido confortadas las entrañas de los santos.",
    "nvi": "Tu amor me ha dado gran alegría y consuelo, porque tú, hermano, has reconfortado el corazón de los santos.",
    "lbla": "Pues tengo gran gozo y consuelo en tu amor, porque por ti, hermano, el corazón de los santos ha sido reconfortado.",
    "note": "'Charan pollēn' (gran gozo) y 'paraklēsin' (consolación) son unificados. RVR 'entrañas' traduce literalmente 'splanchna'; NVI y LBLA 'corazón' adaptan al castellano moderno. 'Anapepautai' (perfecto pasivo, 'han sido reposadas') es traducido 'confortadas' (RVR) y 'reconfortado' (NVI/LBLA). La inclusión con v.20 ('anapauson mou ta splanchna') muestra que el verbo anapauō (descansar, refrescar) enmarca toda la carta: el que consoló será ahora consolado."
  }
};

const ORIGINAL_TEXTS = {
  "flm-1:1": {
    "greek": "Παῦλος δέσμιος Χριστοῦ Ἰησοῦ καὶ Τιμόθεος ὁ ἀδελφὸς Φιλήμονι τῷ ἀγαπητῷ καὶ συνεργῷ ἡμῶν",
    "translit": "Paulos desmios Christou Iēsou kai Timotheos ho adelphos Philēmōni tō agapētō kai synergō hēmōn",
    "interlinear": [
      {
        "greek": "Παῦλος δέσμιος Χριστοῦ Ἰησοῦ",
        "translit": "Paulos desmios Christou Iēsou",
        "gloss": "Pablo, preso de Cristo Jesús",
        "parse": "nominativo + nominativo + genitivo + genitivo (desmios = prisionero)"
      },
      {
        "greek": "καὶ Τιμόθεος ὁ ἀδελφός",
        "translit": "kai Timotheos ho adelphos",
        "gloss": "y Timoteo el hermano",
        "parse": "conjunción + nominativo + artículo + nominativo (adelphos = hermano)"
      },
      {
        "greek": "Φιλήμονι τῷ ἀγαπητῷ",
        "translit": "Philēmōni tō agapētō",
        "gloss": "a Filemón, al amado",
        "parse": "dativo + artículo + dativo (agapētos = amado)"
      },
      {
        "greek": "καὶ συνεργῷ ἡμῶν",
        "translit": "kai synergō hēmōn",
        "gloss": "y colaborador nuestro",
        "parse": "conjunción + dativo + genitivo (synergos = colaborador)"
      }
    ],
    "note": "Pablo se presenta como 'desmios Christou Iēsou' (preso de Cristo Jesús), no del César: la cadena es teológica antes que penal. La mención de Timoteo introduce una autoridad compartida sin diluir la voz personal. Filemón es 'agapētos' (amado) y 'synergos' (colaborador), títulos que igualan al amo romano con el apóstol preso en la fratría cristiana."
  },
  "flm-1:4-5": {
    "greek": "Εὐχαριστῶ τῷ θεῷ μου πάντοτε μνείαν σου ποιούμενος ἐπὶ τῶν προσευχῶν μου, ἀκούων σου τὴν ἀγάπην καὶ τὴν πίστιν ἣν ἔχεις πρὸς τὸν κύριον Ἰησοῦν καὶ εἰς πάντας τοὺς ἁγίους",
    "translit": "Eucharistō tō theō mou pantote mneian sou poioumenos epi tōn proseuchōn mou, akouōn sou tēn agapēn kai tēn pistin hēn echeis pros ton kyrion Iēsoun kai eis pantas tous hagious",
    "interlinear": [
      {
        "greek": "Εὐχαριστῶ τῷ θεῷ μου πάντοτε",
        "translit": "Eucharistō tō theō mou pantote",
        "gloss": "Doy gracias a mi Dios siempre",
        "parse": "presente indicativo + dativo + genitivo + adverbio (eucharisteō = dar gracias)"
      },
      {
        "greek": "μνείαν σου ποιούμενος ἐπὶ τῶν προσευχῶν",
        "translit": "mneian sou poioumenos epi tōn proseuchōn",
        "gloss": "haciendo mención de ti en mis oraciones",
        "parse": "acusativo + genitivo + participio presente + preposición + genitivo (mneia = recuerdo, mención)"
      },
      {
        "greek": "ἀκούων τὴν ἀγάπην καὶ τὴν πίστιν",
        "translit": "akouōn tēn agapēn kai tēn pistin",
        "gloss": "oyendo tu amor y tu fe",
        "parse": "participio presente + acusativo + acusativo (akouō, agapē, pistis)"
      },
      {
        "greek": "πρὸς τὸν κύριον Ἰησοῦν",
        "translit": "pros ton kyrion Iēsoun",
        "gloss": "hacia el Señor Jesús",
        "parse": "preposición + acusativo + acusativo (kyrios = Señor)"
      },
      {
        "greek": "καὶ εἰς πάντας τοὺς ἁγίους",
        "translit": "kai eis pantas tous hagious",
        "gloss": "y hacia todos los santos",
        "parse": "preposición + acusativo + artículo + acusativo (hagios = santo)"
      }
    ],
    "note": "La acción de gracias introduce el motivo epistolar: Pablo recuerda a Filemón en cada oración. La fe se dirige al Señor Jesús (vertical) y el amor se vuelca sobre todos los santos (horizontal). Colosenses 1:4 paralela casi literalmente esta frase: la fe en Cristo y el amor a los santos son la doble cara del discipulado. El texto occidental invierte el orden (fe hacia Cristo y amor hacia los santos), pero el sentido se mantiene."
  },
  "flm-1:6": {
    "greek": "ὅπως ἡ κοινωνία τῆς πίστεώς σου ἐνεργὴς γένηται ἐν ἐπιγνώσει παντὸς ἀγαθοῦ τοῦ ἐν ἡμῖν εἰς Χριστόν",
    "translit": "hopōs hē koinōnia tēs pisteōs sou energēs genētai en epignōsei pantos agathou tou en hēmin eis Christon",
    "interlinear": [
      {
        "greek": "ἡ κοινωνία τῆς πίστεώς σου",
        "translit": "hē koinōnia tēs pisteōs sou",
        "gloss": "la comunión de tu fe",
        "parse": "artículo + nominativo + genitivo + genitivo (koinōnia = comunión/participación)"
      },
      {
        "greek": "ἐνεργὴς γένηται",
        "translit": "energēs genētai",
        "gloss": "sea eficaz / activa",
        "parse": "adjetivo nominativo + aoristo subjuntivo medio (energēs = operativo, efectivo)"
      },
      {
        "greek": "ἐν ἐπιγνώσει παντὸς ἀγαθοῦ",
        "translit": "en epignōsei pantos agathou",
        "gloss": "en (el) conocimiento de todo bien",
        "parse": "preposición + dativo + genitivo + genitivo (epignōsis = conocimiento pleno)"
      },
      {
        "greek": "τοῦ ἐν ἡμῖν εἰς Χριστόν",
        "translit": "tou en hēmin eis Christon",
        "gloss": "que (está) en nosotros para con Cristo",
        "parse": "genitivo relativo + preposición + dativo + preposición + acusativo"
      }
    ],
    "note": "'Koinōnia tēs pisteōs' es la participación activa que la fe genera; 'energēs' (eficaz) la define como fe operativa, no contemplativa. La petición apostólica es que esa fe se concrete 'en epignōsei pantos agathou' (conocimiento pleno de todo bien). Markus Barth sugiere que la frase 'eis Christon' se traduce 'para con Cristo': el bien que se hace al hermano se hace a Cristo mismo (cf. Mt 25:40)."
  },
  "flm-1:8": {
    "greek": "Διὰ πολλὴν οὖν παρρησίαν ἔχων ἐν Χριστῷ ἐπιτάσσειν σοι τὸ ἀνῆκον",
    "translit": "Dia pollēn oun parrhēsian echōn en Christō epitassein soi to anēkon",
    "interlinear": [
      {
        "greek": "Διὰ πολλὴν παρρησίαν",
        "translit": "Dia pollēn parrhēsian",
        "gloss": "Por mucha franqueza",
        "parse": "preposición + acusativo + acusativo (parrhēsia = libertad de palabra, parresía)"
      },
      {
        "greek": "ἔχων ἐν Χριστῷ",
        "translit": "echōn en Christō",
        "gloss": "teniendo en Cristo",
        "parse": "participio presente + preposición + dativo (echō = tener)"
      },
      {
        "greek": "ἐπιτάσσειν σοι",
        "translit": "epitassein soi",
        "gloss": "para mandarte",
        "parse": "presente infinitivo + dativo (epitassō = ordenar)"
      },
      {
        "greek": "τὸ ἀνῆκον",
        "translit": "to anēkon",
        "gloss": "lo que conviene / lo debido",
        "parse": "artículo + participio presente neutro (anēkō = ser propio, convenir)"
      }
    ],
    "note": "'Parrhēsia' (parresía) es la libertad de palabra del que habla sin temor; en el mundo helenístico era virtud del ciudadano libre. Pablo la tiene 'en Cristo' y podría usarla para 'epitassein' (ordenar) lo que 'anēkon' (conviene). Pero renuncia al imperativo apostólico y opta por la súplica del amor (v.9). La ética cristiana prefiere el bien voluntario al bien impuesto: esa es la lógica de la cruz."
  },
  "flm-1:10": {
    "greek": "παρακαλῶ σε περὶ τοῦ ἐμοῦ τέκνου, οὗ ἐγέννησα ἐν τοῖς δεσμοῖς, Ὀνήσιμον",
    "translit": "parakalō se peri tou emou teknou, hou egennēsa en tois desmois, Onēsimon",
    "interlinear": [
      {
        "greek": "παρακαλῶ σε",
        "translit": "parakalō se",
        "gloss": "te ruego / exhorto",
        "parse": "presente indicativo + acusativo (parakaleō = llamar al lado, exhortar)"
      },
      {
        "greek": "περὶ τοῦ ἐμοῦ τέκνου",
        "translit": "peri tou emou teknou",
        "gloss": "por mi hijo",
        "parse": "preposición + genitivo + genitivo + genitivo (teknon = hijo)"
      },
      {
        "greek": "οὗ ἐγέννησα",
        "translit": "hou egennēsa",
        "gloss": "a quien engendré",
        "parse": "genitivo relativo + aoristo activo (gennaō = engendrar)"
      },
      {
        "greek": "ἐν τοῖς δεσμοῖς",
        "translit": "en tois desmois",
        "gloss": "en (las) prisiones",
        "parse": "preposición + dativo (desmos = cadena, prisión)"
      },
      {
        "greek": "Ὀνήσιμον",
        "translit": "Onēsimon",
        "gloss": "Onésimo",
        "parse": "acusativo (Onēsimos = útil, provechoso)"
      }
    ],
    "note": "El nombre 'Onēsimos' significa 'útil' o 'provechoso', nombre común para esclavos. Pablo lo reclama como 'teknon' (hijo) engendrado 'en tois desmois' (en las cadenas). La paternidad apostólica nace del sufrimiento: el evangelio fructifica desde la prisión. El verbo 'gennaō' evoca 1 Corintios 4:15 y Gálatas 4:19, donde Pablo engendra hijos por el evangelio."
  },
  "flm-1:12": {
    "greek": "ὃν ἀνέπεμψά σοι, αὐτόν, τοῦτ’ ἔστιν τὰ ἐμὰ σπλάγχνα",
    "translit": "hon anepempsa soi, auton, tout' estin ta ema splanchna",
    "interlinear": [
      {
        "greek": "ὃν ἀνέπεμψά σοι",
        "translit": "hon anepempsa soi",
        "gloss": "a quien te vuelvo a enviar",
        "parse": "acusativo relativo + aoristo activo + dativo (anapempō = enviar de vuelta)"
      },
      {
        "greek": "αὐτόν",
        "translit": "auton",
        "gloss": "a él mismo",
        "parse": "pronombre acusativo (autos = él mismo)"
      },
      {
        "greek": "τοῦτ’ ἔστιν",
        "translit": "tout' estin",
        "gloss": "esto es",
        "parse": "nominativo + presente indicativo (eimi)"
      },
      {
        "greek": "τὰ ἐμὰ σπλάγχνα",
        "translit": "ta ema splanchna",
        "gloss": "mis entrañas",
        "parse": "artículo + posesivo + nominativo (splanchna = entrañas, afectos profundos)"
      }
    ],
    "note": "El énfasis cae sobre 'auton' (a él mismo): Onésimo no vuelve como paquete sino como persona querida. La metáfora 'ta ema splanchna' (mis entrañas) transfiere al esclavo la dignidad del apóstol: lo que se entrega es parte del propio ser. En la antropología hebrea, las 'splanchna' son el asiento de los afectos compasivos. El retorno no es restitución jurídica sino entrega de amor."
  },
  "flm-1:15-16": {
    "greek": "τάχα γὰρ διὰ τοῦτο ἐχωρίσθη πρὸς ὥραν, ἵνα αἰώνιον αὐτὸν ἀπέχῃς, οὐκέτι ὡς δοῦλον ἀλλ’ ὑπὲρ δοῦλον, ἀδελφὸν ἀγαπητόν, μάλιστα ἐμοί, πόσῳ δὲ μᾶλλον σοὶ καὶ ἐν σαρκὶ καὶ ἐν κυρίῳ",
    "translit": "tacha gar dia touto echōristhē pros hōran, hina aiōnion auton apechēs, ouketi hōs doulon all' hyper doulon, adelphon agapēton, malista emoi, posō de mallon soi kai en sarki kai en kyriō",
    "interlinear": [
      {
        "greek": "τάχα γὰρ διὰ τοῦτο ἐχωρίσθη",
        "translit": "tacha gar dia touto echōristhē",
        "gloss": "Porque quizás por esto se apartó",
        "parse": "adverbio + conjunción + preposición + acusativo + aoristo pasivo (chōrizō = separar)"
      },
      {
        "greek": "πρὸς ὥραν",
        "translit": "pros hōran",
        "gloss": "por (algún) tiempo / por una hora",
        "parse": "preposición + acusativo (hōra = hora, tiempo breve)"
      },
      {
        "greek": "ἵνα αἰώνιον αὐτὸν ἀπέχῃς",
        "translit": "hina aiōnion auton apechēs",
        "gloss": "para que para siempre le recibas / le retengas",
        "parse": "conjunción + acusativo + acusativo + presente subjuntivo (apechō = tener de vuelta, recibir plenamente)"
      },
      {
        "greek": "οὐκέτι ὡς δοῦλον",
        "translit": "ouketi hōs doulon",
        "gloss": "ya no como esclavo",
        "parse": "adverbio + conjunción + acusativo (doulos = esclavo)"
      },
      {
        "greek": "ἀλλ’ ὑπὲρ δοῦλον",
        "translit": "all' hyper doulon",
        "gloss": "sino más que esclavo",
        "parse": "conjunción + preposición + acusativo (hyper = más allá de)"
      },
      {
        "greek": "ἀδελφὸν ἀγαπητόν",
        "translit": "adelphon agapēton",
        "gloss": "(sino) hermano amado",
        "parse": "acusativo + acusativo (adelphos = hermano, agapētos = amado)"
      },
      {
        "greek": "καὶ ἐν σαρκὶ καὶ ἐν κυρίῳ",
        "translit": "kai en sarki kai en kyriō",
        "gloss": "tanto en la carne como en el Señor",
        "parse": "preposición + dativo + conjunción + preposición + dativo (sarx = carne, kyrios = Señor)"
      }
    ],
    "note": "La providencia relee la falta: 'tacha' (quizás) la separación 'pros hōran' (por una hora) tuvo como fin el recibirlo 'aiōnion' (para siempre). El adv. 'ouketi' (ya no) marca una discontinuidad ontológica con el pasado esclavo: ahora es 'hyper doulon' (más que esclavo), 'adelphon agapēton' (hermano amado). La doble esfera 'en sarki kai en kyriō' afirma la realidad social y la nueva realidad escatológica simultáneamente."
  },
  "flm-1:17": {
    "greek": "εἰ οὖν ἔχει με κοινωνόν, προσλαβοῦ αὐτὸν ὡς ἐμέ",
    "translit": "ei oun echei me koinōnon, proslabou auton hōs eme",
    "interlinear": [
      {
        "greek": "εἰ οὖν ἔχει με κοινωνόν",
        "translit": "ei oun echei me koinōnon",
        "gloss": "Si, pues, me tienes por compañero / socio",
        "parse": "condicional + conjunción + presente indicativo + acusativo + acusativo (koinōnos = compañero, participante)"
      },
      {
        "greek": "προσλαβοῦ αὐτὸν",
        "translit": "proslabou auton",
        "gloss": "recíbele a él",
        "parse": "aoristo imperativo medio + acusativo (proslambanō = recibir, acoger)"
      },
      {
        "greek": "ὡς ἐμέ",
        "translit": "hōs eme",
        "gloss": "como a mí",
        "parse": "adverbio comparativo + acusativo (hōs = como)"
      }
    ],
    "note": "'Proslambanō' es el verbo técnico de la acogida comunitaria (cf. Ro 14:1; 15:7). Recibir a Onésimo como a Pablo mismo es la lógica del sustituto vicario: Lutero vio aquí el evangelio en miniatura. 'Koinōnos' es más que amigo: es socio en una empresa común, el del pacto. La fratría cristiana funda una nueva economía donde el amo acoge al esclavo como a un igual."
  },
  "flm-1:18": {
    "greek": "εἰ δέ τι ἠδίκησέν σε ἢ ὀφείλει, τοῦτο ἐμοὶ ἐλλόγα",
    "translit": "ei de ti ēdikēsen se ē opheilei, touto emoi elloga",
    "interlinear": [
      {
        "greek": "εἰ δέ τι ἠδίκησέν σε",
        "translit": "ei de ti ēdikēsen se",
        "gloss": "Si en algo te dañó / hizo injusticia",
        "parse": "condicional + conjunción + pronombre indefinido + aoristo activo + acusativo (adikeō = hacer injusticia, dañar)"
      },
      {
        "greek": "ἢ ὀφείλει",
        "translit": "ē opheilei",
        "gloss": "o te debe",
        "parse": "conjunción + presente indicativo (opheilō = deber)"
      },
      {
        "greek": "τοῦτο ἐμοὶ ἐλλόγα",
        "translit": "touto emoi elloga",
        "gloss": "esto a mí cárgalo / ponlo a mi cuenta",
        "parse": "acusativo + dativo + presente imperativo (ellogeō = cargar a la cuenta, hapax NT)"
      }
    ],
    "note": "'Ellogeō' (hapax neotestamentario, del latín 'elloga') es término técnico de la contabilidad comercial: cargar una deuda a la cuenta de otro. Pablo se constituye en fiador del esclavo: asume la deuda como propia. La gracia costosa de Bonhoeffer se hace libro de contabilidad: 'yo pagaré'. Es la lógica del rescate vicario anticipada en un gesto interpersonal."
  },
  "flm-1:19-20": {
    "greek": "ἐγὼ Παῦλος ἔγραψα τῇ ἐμῇ χειρί, ἐγὼ ἀποτίσω· ἵνα μὴ λέγω σοι ὅτι καὶ σεαυτὸν μοι προσοφείλεις. ναί, ἀδελφέ, ἐγώ σου ὀναίμην ἐν κυρίῳ· ἀνάπαυσόν μου τὰ σπλάγχνα ἐν Χριστῷ",
    "translit": "egō Paulos egrapsa tē emē cheiri, egō apotisō; hina mē legō soi hoti kai seauton moi prosopheileis. nai, adelphe, egō sou onaimēn en kyriō; anapauson mou ta splanchna en Christō",
    "interlinear": [
      {
        "greek": "ἐγὼ Παῦλος ἔγραψα τῇ ἐμῇ χειρί",
        "translit": "egō Paulos egrapsa tē emē cheiri",
        "gloss": "Yo Pablo lo escribí de mi mano",
        "parse": "nominativo + nominativo + aoristo activo + artículo + dativo + dativo (cheir = mano)"
      },
      {
        "greek": "ἐγὼ ἀποτίσω",
        "translit": "egō apotisō",
        "gloss": "yo lo pagaré",
        "parse": "nominativo + futuro activo (apotinō = pagar, retribuir)"
      },
      {
        "greek": "ἵνα μὴ λέγω σοι",
        "translit": "hina mē legō soi",
        "gloss": "para no decirte",
        "parse": "conjunción + negación + presente subjuntivo + dativo (legō = decir)"
      },
      {
        "greek": "ὅτι καὶ σεαυτὸν μοι προσοφείλεις",
        "translit": "hoti kai seauton moi prosopheileis",
        "gloss": "que aun tú mismo te me debes",
        "parse": "conjunción + conjunción + acusativo + dativo + presente indicativo (prosopheilō = deber además, hapax NT)"
      },
      {
        "greek": "ἐγώ σου ὀναίμην ἐν κυρίῳ",
        "translit": "egō sou onaimēn en kyriō",
        "gloss": "yo me aproveche de ti en el Señor",
        "parse": "nominativo + genitivo + aoristo optativo medio + preposición + dativo (oneomai = aprovecharse, beneficiarse, hapax NT, juego con 'Onēsimos')"
      },
      {
        "greek": "ἀνάπαυσόν μου τὰ σπλάγχνα",
        "translit": "anapauson mou ta splanchna",
        "gloss": "conforta / reposa mis entrañas",
        "parse": "aoristo imperativo activo + genitivo + acusativo (anapauō = dar descanso, refrescar)"
      }
    ],
    "note": "Pablo toma el cálamo y firma con su propia mano: el pagaré es válido. 'Apotisō' (futuro de apotinō) es promesa solemne. La ironía 'prosopheileis' (aun tú te me debes) no anula la generosidad sino que la enmarca en reciprocidad. El verbo 'onaimēn' juega con el nombre 'Onēsimos' (útil): 'que yo saque provecho de ti en el Señor'. 'Anapauson' (descansa) cierra el círculo del v.7: las entrañas que Filemón reposó en otros, ahora se reposarán en él."
  },
  "flm-1:25": {
    "greek": "Ἡ χάρις τοῦ κυρίου Ἰησοῦ Χριστοῦ μετὰ τοῦ πνεύματος ὑμῶν",
    "translit": "Hē charis tou kyriou Iēsou Christou meta tou pneumatos hymōn",
    "interlinear": [
      {
        "greek": "Ἡ χάρις",
        "translit": "Hē charis",
        "gloss": "La gracia",
        "parse": "artículo + nominativo (charis = gracia, favor inmerecido)"
      },
      {
        "greek": "τοῦ κυρίου Ἰησοῦ Χριστοῦ",
        "translit": "tou kyriou Iēsou Christou",
        "gloss": "del Señor Jesucristo",
        "parse": "artículo + genitivo + genitivo + genitivo (kyrios = Señor)"
      },
      {
        "greek": "μετὰ τοῦ πνεύματος ὑμῶν",
        "translit": "meta tou pneumatos hymōn",
        "gloss": "con vuestro espíritu",
        "parse": "preposición + genitivo + genitivo + genitivo (pneuma = espíritu)"
      }
    ],
    "note": "La bendición final condensa toda la carta en una palabra: 'charis' (gracia). La gracia es la fuente y el horizonte del gesto pedido a Filemón. El espíritu (pneuma) es plural —'con vuestro espíritu'— abrazando a toda la comunidad doméstica. Algunos manuscritos añaden 'amēn', otros omiten 'Iēsou'. La fórmula es cristocéntrica: la gracia viene 'del Señor Jesucristo', no de la ley ni del imperio."
  },
  "flm-1:7": {
    "greek": "χαρὰν γὰρ πολλὴν ἔσχον καὶ παράκλησιν ἐπὶ τῇ ἀγάπῃ σου, ὅτι τὰ σπλάγχνα τῶν ἁγίων ἀναπέπαυται διὰ σοῦ, ἀδελφέ",
    "translit": "charan gar pollēn eschon kai paraklēsin epi tē agapē sou, hoti ta splanchna tōn hagiōn anapepautai dia sou, adelphē",
    "interlinear": [
      {
        "greek": "χαρὰν πολλὴν ἔσχον",
        "translit": "charan pollēn eschon",
        "gloss": "tuve gran gozo",
        "parse": "acusativo + acusativo + aoristo activo (chara = gozo, polus = mucho)"
      },
      {
        "greek": "καὶ παράκλησιν",
        "translit": "kai paraklēsin",
        "gloss": "y consolación",
        "parse": "conjunción + acusativo (paraklēsis = consuelo, exhortación)"
      },
      {
        "greek": "ἐπὶ τῇ ἀγάπῃ σου",
        "translit": "epi tē agapē sou",
        "gloss": "por tu amor",
        "parse": "preposición + artículo + dativo + genitivo (agapē = amor)"
      },
      {
        "greek": "τὰ σπλάγχνα τῶν ἁγίων ἀναπέπαυται",
        "translit": "ta splanchna tōn hagiōn anapepautai",
        "gloss": "las entrañas de los santos han sido reposadas",
        "parse": "artículo + nominativo + genitivo + perfecto pasivo indicativo (anapauō = dar descanso)"
      },
      {
        "greek": "διὰ σοῦ, ἀδελφέ",
        "translit": "dia sou, adelphē",
        "gloss": "por ti, hermano",
        "parse": "preposición + genitivo + vocativo (adelphos = hermano)"
      }
    ],
    "note": "'Anapepautai' (perfecto pasivo) indica una acción ya realizada con efectos presentes: las entrañas de los santos 'han sido reposadas' por el ministerio de amor de Filemón. El verbo 'anapauō' (descansar) reaparecerá en v.20 ('anapauson mou ta splanchna') creando una inclusión: el que consoló a otros será ahora consolado por el favor a Onésimo. La reciprocidad cristiana del consuelo (cf. 2 Co 1:4)."
  }
};

const ADDITIONAL_COMMENTS = {
  "p1": [
    {
      "author": "Síntesis basada en Markus Barth · Philemon (Anchor Bible)",
      "text": "Barth subraya que Pablo se presenta primero como 'desmios Christou Iēsou' antes que como apóstol. La prisión no es coyuntura sino título teológico: Pablo comparte la suerte del Cristo encadenado por el evangelio. La mención de Timoteo como co-remítente introduce una autoridad apostólica compartida sin diluir la voz personal. Filemón es 'agapētos kai synergos', igualado al preso en la fratría cristiana."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Sermón sobre Filemón",
      "text": "Agustín lee la presentación de Pablo como modelo de humildad apostólica: no invoca jerarquía sino cadena. El apóstol que podría mandar se presenta como preso para conquistar con la debilidad lo que no lograría con la autoridad. Cristo mismo se despojó (Flp 2:7) antes de ser exaltado; Pablo lo imita en su gesto pastoral hacia Filemón. La kenosis precede siempre a la oikonomia."
    }
  ],
  "p2": [
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington nota que aunque la carta se dirige nominalmente a Filemón, la presencia de Appia (probable esposa), Arquipo (probable hijo o pastor de la casa) y la iglesia doméstica vuelve el asunto comunitario. Pablo sitúa la decisión privada del amo bajo la mirada pública de la fratría. La responsabilidad eclesial custodia el arbitrio individual: Filemón decide, pero la comunidad testifica."
    },
    {
      "author": "Síntesis basada en James D.G. Dunn · The Epistles to the Colossians and to Philemon (NIGTC)",
      "text": "Dunn observa que 'systratiōtēs' (compañero de milicia) aplicado a Arquipo evoca el vocabulario militar del ministerio (Flp 2:25; 2 Ti 2:3). La iglesia doméstica de Filemón no era una célula secreta sino una asamblea visible en una casa acomodada. La combinación de términos militares, fraternos y eclesiales en un solo versículo muestra la densidad del saludo paulino."
    }
  ],
  "p3": [
    {
      "author": "Síntesis basada en Gordon Fee · Pauline Christology",
      "text": "Fee subraya que la fórmula 'charis y eirēnē' es cristológicamente densa: de Dios nuestro Padre y del Señor Jesucristo. La coordinación del Padre y del Hijo como fuente única de gracia y paz implica cristología alta en un saludo personal. La carta más breve del corpus paulino comienza con la misma fórmula trinitaria que las grandes epístolas. La pastoral más concreta se ancla en teología profunda."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola a Filemón",
      "text": "Calvino lee el saludo como resumen del evangelio: la gracia y la paz vienen de Dios por Cristo. Sin mediación cristológica no hay paz con Dios. Filemón, cristiano rico de Colosas, recibe lo mismo que cualquier creyente: gracia y paz. La igualdad fundamental de los destinatarios (amo, esposa, hijo, esclavo, iglesia) se anuncia ya en el saludo."
    }
  ],
  "p4": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles to the Colossians, to Philemon, and to the Ephesians (NICNT)",
      "text": "Bruce observa que la acción de gracias paulina sigue el patrón epistolar helenístico re-significado: 'eucharistō tō theō mou' es agradecimiento personal al Dios personal. El adverbio 'pantote' (siempre) muestra la constancia de la intercesión apostólica. Pablo no adula; reconoce la obra de Dios en Filemón. El pastor carga en su memoria a las personas que Dios le ha confiado."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles to the Philippians and to Philemon (ICC)",
      "text": "Marshall nota que 'mneian poioumenos' (haciendo mención) es fórmula técnica del intercesor (cf. Ro 1:9; Ef 1:16; Flp 1:3). La oración apostólica no es sentimiento difuso sino ejercicio de memoria concreta: nombra a Filemón ante Dios. La acción de gracias prepara la petición del v.6: lo que Dios ha begun en Filemón, lo consumará en el gesto hacia Onésimo."
    }
  ],
  "p5": [
    {
      "author": "Síntesis basada en Peter O'Brien · Colossians, Philemon (WBC)",
      "text": "O'Brien muestra que el paralelo con Col 1:4 ('fe en Cristo Jesús y amor por todos los santos') es casi literal. Filemón y la comunidad colosense son destinatarios de la misma dupla fe-amor. La fe se dirige a Cristo (vertical), el amor a los santos (horizontal): dos direcciones inseparables. La fe auténtica desemboca en amor; el amor auténtico nace de la fe."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Prison Letters",
      "text": "Wright lee el v.5 como preparación del clímax del v.6: la fe y el amor son las dos vertientes que deben converger en la comunión eficaz. Filemón ya las tiene hacia Cristo y los santos; ahora deberá extenderlas a Onésimo, que es a la vez santo y hermano. La petición de Pablo es coherente con lo que ya vive Filemón: ampliar el radio del amor previamente practicado."
    }
  ],
  "p6": [
    {
      "author": "Síntesis basada en Markus Barth · Philemon (Anchor Bible)",
      "text": "Barth propone leer 'eis Christon' como 'para con Cristo': el bien que se hace al hermano se hace a Cristo mismo (cf. Mt 25:40). La 'koinōnia tēs pisteōs' es participación operativa que produce conocimiento pleno del bien. La fe eficaz (energēs) no es intimista sino activa. La petición apostólica es que la fe de Filemón se concrete en el gesto hacia Onésimo."
    },
    {
      "author": "Síntesis basada en Karl Barth · The Epistle to the Philippians and Philemon",
      "text": "Karl Barth lee el v.6 como la oración más densa de Filemón: pide que la comunión de la fe sea 'operativa' en conocimiento de todo bien. La fe es comunión antes que asentimiento: une al creyente con Cristo y con los hermanos. La eficacia de la fe se mide en obras de amor, no en experiencias místicas. La pastoral paulina apunta al fruto, no al éxtasis."
    }
  ],
  "p7": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles to the Philippians and to Philemon (ICC)",
      "text": "Marshall nota que el verbo 'anapauō' (reposar, refrescar) crea una inclusión entre v.7 y v.20: el que consoló será ahora consolado. Las 'splanchna' de los santos son el asiento de los afectos profundos. Filemón ha sido instrumento de consolación; ahora Pablo le pide que lo sea para Onésimo y para él mismo. La reciprocidad del consuelo (2 Co 1:4) articula toda la carta."
    },
    {
      "author": "Síntesis basada en John Stott · The Message of Philemon",
      "text": "Stott lee el v.7 como 'aval' de Filemón: Pablo no le pide algo ajeno a su carácter, sino coherente con su historia. El amo ya ha confortado a los santos; ahora se le pide que conforte al esclavo y al apóstol preso. La lógica pastoral es: continúa lo que ya has comenzado. La gracia recibida se vuelve medida de la gracia pedida."
    }
  ],
  "p8": [
    {
      "author": "Síntesis basada en Markus Barth · Philemon (Anchor Bible)",
      "text": "Barth subraya que 'parrhēsia' (libertad de palabra) era virtud del ciudadano libre en la polis helenística. Pablo la tiene 'en Cristo' pero renuncia a ella: prefiere rogar por amor. La ética cristiana no es la del derecho sino la del don. La autoridad apostólica se ejerce suspendiéndose: ese es el modo de la cruz. El bien mandado pierde calidad moral frente al bien decidido."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Peaceable Kingdom",
      "text": "Hauerwas lee la renuncia de Pablo como práctica no-violenta: el apóstol no impone sino que persuade. La parresía disponible no usada es disciplina cristiana. La iglesia no coacciona sino que invita. La autoridad pastoral evita el atropello y cultiva el consentimiento. Este gesto funda una eclesiología de la libertad: la verdad se propone, no se impone."
    }
  ],
  "p9": [
    {
      "author": "Síntesis basada en John Stott · The Message of Philemon",
      "text": "Stott observa que Pablo apela simultáneamente a la edad ('presbytēs') y a la cadena ('desmios Christou Iēsou'). No invoca jerarquía sino vulnerabilidad. La solicitud 'por amor' (dia tēn agapēn) sitúa la petición en el campo del afecto pastoral, no del derecho. Es la autoridad del siervo que pide, no del amo que ordena."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)",
      "text": "Barclay sugiere que 'presbytēs' puede leerse también como 'embajador' o 'portavoz' (cf. Eccl 7:27 LXX). Si es así, Pablo es embajador de Cristo ante Filemón. La doble lectura (anciano o embajador) no se excluye: el apóstol anciano habla en nombre de otro, Cristo. La vejez añade peso; la cadena añade credibilidad; la embajada añade autoridad delegada."
    }
  ],
  "p10": [
    {
      "author": "Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)",
      "text": "Barclay nota que 'Onēsimos' significa 'útil' o 'provechoso', nombre común para esclavos. Pablo lo reclama como 'teknon' (hijo) engendrado 'en tois desmois' (en las cadenas). La paternidad apostólica nace del sufrimiento: el evangelio fructifica desde la prisión. La conversión no borra el pasado del esclavo, lo redime. El fugitivo se vuelve hijo y, por tanto, hermano."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Filemón",
      "text": "Crisóstomo subraya la humildad de Pablo: llama 'hijo' al esclavo del otro. No lo adopta para apropiárselo sino para restituirlo en una nueva dignidad. 'Engendré en las cadenas' muestra que la prisión no esterilizó al apóstol: lo hizo padre. La cruz es fecunda. La paternidad espiritual genera vínculos más fuertes que los de la sangre o la propiedad."
    }
  ],
  "p11": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola a Filemón",
      "text": "Calvino lee el juego de palabras achrestos-euchrestos como paradigma de la conversión: lo que era improductivo se vuelve provechoso. Pablo no minimiza la falta pasada, pero la integra en una economía de gracia. La utilidad cristiana se mide ahora en términos de servicio al evangelio, no de rendimiento romano. La gracia recrea el ser, no sólo la conducta."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El costo del discipulado",
      "text": "Bonhoeffer ve en el contraste inútil/útil el signo de la gracia costosa: la que transforma, no la que cubre. Onésimo no es el mismo con etiqueta nueva; es nueva criatura (2 Co 5:17). El evangelio no perdona sin transformar. La utilidad nace del encuentro con Cristo y se vuelve servicio a Pablo y a Filemón simultáneamente. La gracia barata hubiera perdonado sin pedir cambio."
    }
  ],
  "p12": [
    {
      "author": "Síntesis basada en Eugene Peterson · Traveling Light",
      "text": "Peterson lee el v.12 como un gesto de ternura apostólica: Pablo no envía un paquete sino un pedazo de sí mismo. 'Ta ema splanchna' (mis entrañas) transfiere al esclavo la dignidad del apóstol. Onésimo no regresa como cosa sino como persona amada. La carta es también carta de presentación: el esclavo llega avalado por las vísceras del apóstol preso."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que en el derecho romano el amo tenía potestad casi absoluta sobre el esclavo fugitivo, incluyendo tortura y muerte. Pablo no apela a la ley sino al afecto. Enviar de vuelta a un esclavo con una carta del apóstol era arriesgado: la vida de Onésimo dependía de la acogida de Filemón. La metáfora 'mis entrañas' es aval suficiente: tocar al esclavo era tocar al apóstol."
    }
  ],
  "p13": [
    {
      "author": "Síntesis basada en Scott McKnight · The Letter to Philemon (NIBC)",
      "text": "McKnight observa que Pablo confiesa un deseo personal —retener a Onésimo para el servicio del evangelio— pero respeta la libertad de Filemón. El bien hecho por coacción pierde calidad moral: sólo el favor voluntario (hekousion) es virtuoso. La pastoral paulina cultiva el consentimiento, no el atropello. La gracia no se impone; se propone."
    },
    {
      "author": "Síntesis basada en Miroslav Volf · Exclusion and Embrace",
      "text": "Volf lee el respeto de Pablo por el consentimiento como condición de la reconciliación verdadera. Sin libertad no hay abrazo: hay sumisión. El evangelio no mecaniza la virtud: la cultiva desde el corazón. Onésimo no vuelve porque se le obligue; Filemón no lo recibe porque se le mande. La reconciliación cristiana nace de un doble acto libre: el del esclavo que vuelve y el del amo que acoge."
    }
  ],
  "p14": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright lee el v.16 como subversión silenciosa: el evangelio no derriba instituciones, las transfigura desde dentro. Pablo no abroga la esclavitud con un edicto, pero introduce en ella un germen que la desborda: el esclavo es ahora 'adelphos agapētos'. La fratría cristiana relativiza toda jerarquía social. La doble esfera 'en sarki kai en kyriō' afirma la realidad social y la nueva realidad escatológica."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays ve en 'hermano amado en la carne y en el Señor' la fórmula que redime la relación social sin abolirla. La fratría cristiana no destruye la esclavitud romana de un golpe, pero la vacía de su lógica de dominación. Job ya había visto al siervo como igual en la matriz (Job 31:13-15); Pablo lo ve igual en Cristo. La ética del NT no es revolucionaria en forma, pero sí en sustancia."
    }
  ],
  "p15": [
    {
      "author": "Síntesis basada en Martín Lutero · Prefacio a Filemón",
      "text": "Lutero vio aquí el evangelio en miniatura: como Cristo interpone su sangre por nosotros ante el Padre, así Pablo interpone su cuenta y su firma por Onésimo ante Filemón. La cartografía paulina (yo, deudor, deudo, pagaré) es la cartografía de la justificación. Un sustituto asume la deuda que no contrajo. Recibir al esclavo como al apóstol es recibir a Cristo en el pobre."
    },
    {
      "author": "Síntesis basada en John Howard Yoder · The Politics of Jesús",
      "text": "Yoder lee 'recíbele como a mí' como política cristológica: la identidad del Señor se hace presente en el esclavo. Cristo se identifica con el más pequeño (Mt 25:40). Filemón no recibe a un esclavo fugitivo sino a Cristo mismo en la persona de Onésimo. La carta es ejercicio de política eclesial: el amo reconoce al esclavo como portador de la presencia de Cristo."
    }
  ],
  "p16": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El costo del discipulado",
      "text": "Bonhoeffer recuerda que la gracia barata perdona sin pedir nada; la gracia costosa paga el precio. Pablo paga: 'ponlo a mi cuenta'. La sustitución vicaria no es teoría sino libro de contabilidad redimido. El apóstol se constituye en fiador del esclavo, asumiendo la deuda como propia. Es la gracia encarnada en economía concreta."
    },
    {
      "author": "Síntesis basada en Markus Barth · Philemon (Anchor Bible)",
      "text": "Barth lee 'ellogeō' (hapax NT) como término técnico de la contabilidad comercial: cargar una deuda al haber de otro. Pablo no hace una promesa vaga sino un contrato personal. El apóstol responde con su firma y con su haber. La gracia no es etérea: se vuelve asiento contable. El evangelio tiene precios, cantidades y deudores."
    }
  ],
  "p17": [
    {
      "author": "Síntesis basada en Peter O'Brien · Colossians, Philemon (WBC)",
      "text": "O'Brien observa que la firma autógrafa ('yo Pablo lo escribo de mi propia mano') convierte la carta en documento legal: un pagaré firmado. 'Apotisō' (futuro de apotinō) es promesa solemne. La ironía final —'tú también te me debes'— no anula la generosidad sino que la enmarca en reciprocidad: ante la cruz, todos somos deudores. La gracia es siempre economía de deudas mutuas perdonadas."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola a Filemón",
      "text": "Calvino lee el 'tú también te me debes' como teología de la gracia: Filemón mismo es fruto del ministerio paulino. Nadie puede decir 'no debo nada' ante el evangelio. Pero Pablo no cobra: sólo pide generosidad con Onésimo. La conciencia de la deuda propia es condición de la generosidad con el otro. Quien se sabe perdonado perdona fácilmente (Lc 7:47)."
    }
  ],
  "p18": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Filemón",
      "text": "Crisóstomo subraya la sucesión de verbos: 'góceme yo de ti' y 'conforta mis entrañas'. Pablo pide a Filemón que 'descanse' (anapauson) las propias entrañas, devolviendo el descanso del v.7. La reciprocidad es bella: el que confortó a los santos confortará ahora al apóstol preso. El favor a Onésimo se vuelve consuelo a Pablo. Una sola obra, dos beneficiarios."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Traveling Light",
      "text": "Peterson lee el juego de palabras 'onaimēn' (que me aproveche) con el nombre 'Onēsimos' (útil) como ironía pastoral: Pablo pide sacar provecho del esclavo en el Señor. El apóstol no se avergüenza de pedir: la fratría cristiana se sostiene en la mutua deuda de amor (Ro 13:8). El favor pedido es a la vez gracia recibida y dada."
    }
  ],
  "p19": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que la carta se pronuncia confiada porque el evangelio ha transformado ya el corazón del amo. Pablo combina confianza y expectativa: 'sé que harás aún más'. La obediencia cristiana no es mínima sino superabundante. En las cartas paulinas, 'hypakoē' es respuesta a la gracia, no cumplimiento legalista. La confianza apostólica nace del conocimiento del otro en Cristo."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles to the Colossians, to Philemon, and to the Ephesians (NICNT)",
      "text": "Bruce lee 'harás aun más de lo que te digo' como apertura a la generosidad creativa: no basta con cumplir, hay que exceder. Pablo no dicta el contenido del favor: deja a Filemón imaginarlo. La libertad del amo se respeta incluso en la forma del pedido. La obediencia cristiana es imaginativa: inventa formas nuevas de acoger al hermano."
    }
  ],
  "p20": [
    {
      "author": "Síntesis basada en James D.G. Dunn · The Epistles to the Colossians and to Philemon (NIGTC)",
      "text": "Dunn lee el pedido de hospedaje como signo de esperanza realista: Pablo espera ser liberado. La intercesión comunitaria ('por vuestras oraciones') es condición de la liberación. El apóstol no se desentiende del futuro: planifica su visita pastoral a Colosas. La iglesia que ora por su liberación será también la que lo acoja y la que vea consumado el gesto hacia Onésimo."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)",
      "text": "Barclay nota que pedir hospedaje era práctica común en el ministerio itinerante (Mt 10:11; He 13:2). Pablo no se hospeda en un extraño: va a casa de Filemón, su colaborador. La cercanía física consumará la cercanía epistolar. La esperanza de liberación ('espero que os seré concedido') no es presunción sino fruto de la oración. La pastoral paulina es también planificación."
    }
  ],
  "p21": [
    {
      "author": "Síntesis basada en Douglas Moo · The Letters to the Colossians and to Philemon (PNTC)",
      "text": "Moo nota que la lista de saludos (Epafras, Marcos, Aristarco, Demas, Lucas) coincide con Colosenses 4:10-14, confirmando que ambas cartas se enviaron juntas por Tíquico y Onésimo. La coincidencia no es casualidad: es estrategia pastoral. La carta personal viaja con la carta comunitaria. El caso individual de Onésimo se resuelve en el marco de la vida eclesial más amplia."
    },
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington observa que la bendición final 'charis ... meta tou pneumatos hymōn' es plural: el espíritu de la comunidad reunida en casa de Filemón. La carta termina como comenzó: con gracia. Toda la pastoral de reconciliación nace y se consume en charis. La gracia no es concepto sino persona (Cristo) y práctica (recibir al esclavo como hermano)."
    }
  ],
  "p22": [
    {
      "author": "Síntesis basada en Miroslav Volf · Exclusion and Embrace",
      "text": "Volf lee Filemón como paradigma de la reconciliación: el excluir al otro (esclavo fugitivo, inútil, deudor) cede lugar al abrazo del hermano. La distancia que el pecado abrió se cierra por la cruz de Cristo. La lógica de 'quizás se apartó para que le recibieses' es teodicea pastoral: la providencia relee la falta como ocasión de gracia. La reconciliación no borra el mal; lo redime."
    },
    {
      "author": "Síntesis basada en Karl Barth · The Epistle to the Philippians and Philemon",
      "text": "Barth ve en la reconciliación filemoniana el modelo eclesial: el otro no es amenaza sino don. La comunidad cristiana se construye abrazando al excluido. La cruz de Cristo rompe el muro de separación (Ef 2:14). Onésimo y Filemón, enemigos por la falta, se vuelven hermanos por la cruz. La reconciliación no es sentimiento sino acto concreto: recibir al fugitivo como hermano."
    }
  ],
  "p23": [
    {
      "author": "Síntesis basada en Martín Lutero · Prefacio a Filemón",
      "text": "Lutero encuentra aquí el evangelio en miniatura: como Pablo interpone su cuenta y su firma por Onésimo, así Cristo interpone su sangre por nosotros ante el Padre. La cartografía paulina (yo, deudor, deudo, pagaré) es la cartografía de la justificación. Un sustituto asume la deuda que no contrajo. La carta se vuelve parábola cristológica de la cruz."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · La Trinidad",
      "text": "Agustín medita que el mediador (Cristo) asume nuestra deuda como Pablo asume la de Onésimo. La diferencia es infinita: Cristo asume el pecado del mundo, Pablo la deuda de un esclavo. Pero la estructura vicaria es la misma. La caridad paulina es imagen de la caridad cristológica. Toda reconciliación humana refleja, débilmente, la reconciliación obrada en la cruz."
    }
  ],
  "p24": [
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays lee 'hermano amado en la carne y en el Señor' como fórmula que redime la relación social sin abolirla. La fratría cristiana no destruye la esclavitud romana de un golpe, pero la vacía de su lógica de dominación. Job ya había visto al siervo como igual en la matriz; Pablo lo ve igual en Cristo. La ética del NT es subversiva por inclusión, no por revuelta."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright lee el v.16 como germen de la nueva creación: el evangelio transfigura las relaciones sociales desde dentro. La fratría cristiana relativiza toda jerarquía (Gá 3:28). No es un programa político de abolición inmediata, pero sí una semilla que crecerá hasta desbordar la institución. La iglesia primitiva vivió ya lo que el mundo tardaría siglos en reconocer: la dignidad igual del esclavo."
    }
  ],
  "p25": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El costo del discipulado",
      "text": "Bonhoeffer lee la transformación de Onésimo como signo de la gracia costosa: el inútil se vuelve útil, el fugitivo se vuelve hijo, el esclavo se vuelve hermano. La gracia no perdona sin transformar: hace nuevas todas las cosas. La conversión no es cambio de etiqueta sino recreación del ser. El evangelio de Filemón es el evangelio de siempre: gracia que justifica y transforma simultáneamente."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Traveling Light",
      "text": "Peterson lee el contraste inútil/útil como metáfora de la conversión narrativa: el pasado no se borra, se redime. Onésimo no es ya otro hombre con la misma biografía; es el mismo hombre con una biografía nueva. La gracia no es cobertura del pecado sino recreación. El evangelio que transformó a Onésimo en las cadenas de Pablo es el mismo evangelio que transforma a todo el que lo recibe."
    }
  ]
};

const GLOSSARY = {
  "Reconciliación": "Del griego 'katallagē' (cambio de relación, de enemistad a amistad). En Flm 15-17, Pablo relee la huida de Onésimo como ocasión providencial de reconciliación 'para siempre'. La reconciliación cristiana nace de la cruz (2 Co 5:17-19) y se encarna en gestos concretos: recibir al esclavo fugitivo como hermano amado. Volf la llama 'el abrazo del excluido'.",
  "Perdón": "Del griego 'charizomai' (conceder graciosamente, perdonar una deuda). En Flm, el perdón se traduce en economía: 'ponlo a mi cuenta' (v.18) y 'yo lo pagaré' (v.19). Perdonar es absorber el costo de la ofensa, no ignorarla. Pablo no minimiza la deuda de Onésimo: la asume como propia, modelando el perdón vicario de Cristo.",
  "Hermandad": "Del griego 'adelphotēs' (fratría, vínculo de hermanos). En Flm 16, Onésimo es 'adelphon agapēton' (hermano amado), 'tanto en la carne como en el Señor'. La hermandad cristiana transfigura las relaciones sociales sin abolirlas: el esclavo sigue siendo esclavo en la carne, pero es hermano en el Señor. La fratría relativiza toda jerarquía humana (Gá 3:28).",
  "Esclavo": "Del griego 'doulos' (siervo, esclavo). En Flm, Onésimo es 'doulos' de Filemón; Pablo se llama 'doulos' de Cristo (cf. Ro 1:1). El NT no abroga la esclavitud romana con un edicto, pero la desborda desde dentro: 'ya no como doulos, sino como hermano amado' (v.16). La dignidad del esclavo se funda en ser imagen de Dios y hermano en Cristo (Job 31:13-15).",
  "Cooperador": "Del griego 'synergos' (compañero de obra). En Flm 1, Filemón es 'synergos' nuestro; en Flm 24, Epafras, Marcos, Aristarco, Demas y Lucas son 'synergoi'. El término iguala al amo rico con el apóstol preso en una misma empresa: el evangelio. La colaboración paulina no es jerárquica sino fraterna: cada don se integra en la obra común.",
  "Compañero de milicia": "Del griego 'systratiōtēs' (compañero de armas). En Flm 2, Arquipo recibe este título; en Flp 2:25, Epafrodito. La metáfora militar describe el ministerio cristiano como combate espiritual (Ef 6:12). Pablo y Arquipo son soldados del mismo ejército bajo el mando de Cristo. La disciplina y el compañerismo militares sirven de imagen al servicio del evangelio.",
  "Preso": "Del griego 'desmios' (encadenado, prisionero). En Flm 1 y 9, Pablo se llama 'desmios Christou Iēsou' (preso de Cristo Jesús), no del César. La cadena es teológica antes que penal: el apóstol comparte la suerte de su Señor. La prisión no deslegitima el evangelio sino que lo acredita (Ef 6:20; Flp 1:13).",
  "Cadenas": "Del griego 'desmoi' (ataduras, prisiones). En Flm 10 y 13, Pablo engendró a Onésimo 'en tois desmois' y 'en las prisiones del evangelio'. La paternidad apostólica nace del sufrimiento: el evangelio fructifica desde la cadena. Las cadenas no son obstáculo sino paradoja misionera (Flp 1:12-14).",
  "Comunión": "Del griego 'koinōnia' (participación, socia, comunión). En Flm 6, 'koinōnia tēs pisteōs sou' es la participación activa que la fe genera. En Flm 17, Pablo se llama 'koinōnos' de Filemón. La comunión no es sentimentalismo sino vínculo operativo: compartir la fe, la obra y el sufrimiento. Su eficacia (energēs) se mide en frutos concretos de amor.",
  "Parresía": "Del griego 'parrhēsía' (libertad de palabra, franqueza). En Flm 8, Pablo tiene 'pollēn parrhēsian' en Cristo para mandar lo debido. En el mundo helenístico era virtud del ciudadano libre. Pablo la tiene pero renuncia a ella: prefiere rogar por amor. La parresía es libertad que se autolimita por amor, modelo de la autoridad pastoral.",
  "Entrañas": "Del griego 'splanchna' (vísceras, asiento de los afectos profundos). En Flm 7, las 'splanchna' de los santos han sido reposadas por Filemón; en Flm 12, Onésimo es 'ta ema splanchna' (mis entrañas); en Flm 20, Pablo pide 'anapauson mou ta splanchna'. La antropología hebrea ubica en las vísceras la compasión. El verbo 'splanchnizomai' se aplica a Jesús (Mt 9:36).",
  "Engendrar": "Del griego 'gennaō' (engendrar, dar a luz). En Flm 10, Onésimo es 'hou egennēsa en tois desmois' (a quien engendré en las prisiones). El término evoca 1 Co 4:15 ('en Cristo Jesús yo os engendré por medio del evangelio') y Gá 4:19 ('hasta que Cristo sea formado en vosotros'). La paternidad apostólica genera hijos por la predicación, no por la sangre.",
  "Útil": "Del griego 'euchrestos' (bueno para el uso, provechoso). En Flm 11, Onésimo es ahora 'euchrestos' (útil) a Pablo y a Filemón; en 2 Ti 4:11, Marcos es 'euchrēstos' para el ministerio. El juego de palabras achrestos-euchrestos (inútil-útil) enmarca la conversión como cambio ontológico: el inútil fugitivo se vuelve provechoso al evangelio.",
  "Inútil": "Del griego 'achrestos' (sin provecho, inútil). En Flm 11, 'ton pote soi achreston' (el que en otro tiempo te fue inútil). El prefijo 'a-' privativo sobre 'chrestos' (útil) subraya la pérdida. La conversión no borra el pasado pero lo redime: 'ahora euchrestos'. El contraste achrestos/euchrestos es también paronomasia con el nombre 'Onēsimos' (útil).",
  "Sustitución vicaria": "Del latín 'vicarius' (en lugar de otro) y el griego 'anti' (a cambio de). En Flm 17-19, Pablo sustituye a Onésimo: 'recíbele como a mí', 'ponlo a mi cuenta', 'yo lo pagaré'. Lutero leyó aquí el evangelio en miniatura: como Cristo asumió nuestra deuda ante el Padre, así Pablo asume la deuda de Onésimo ante Filemón. Es la lógica del rescate (antilytron, 1 Ti 2:6).",
  "Cargar a la cuenta": "Del griego 'ellogeō' (hapax NT, del latín 'elloga'). En Flm 18, 'touto emoi elloga' (esto a mí ponlo a mi cuenta). Es término técnico de la contabilidad comercial: cargar una deuda al haber de otro. Pablo se constituye en fiador personal del esclavo. La gracia encarnada en economía concreta: libro de contabilidad redimido por el apóstol.",
  "Voluntario": "Del griego 'hekousios' (voluntariamente, de buena gana). En Flm 14, Pablo no quiere que el favor de Filemón sea 'kata anankēn' (por necesidad) sino 'kata hekousion' (voluntario). El bien hecho por coacción pierde calidad moral. La ética cristiana prefiere el amor voluntario al deber impuesto: esa es la diferencia entre legalismo y gracia.",
  "Anankē": "Del griego 'anankē' (necesidad, coacción). En Flm 14, el favor de Filemón no debe ser 'kata anankēn' (por necesidad). La gracia no impone sino que invita. El evangelio respeta la libertad del creyente: Dios prefiere el don gratuito al cumplimiento obligado. La 'anankē' del deber cede ante la libertad del amor (cf. 2 Co 9:7).",
  "Hospitalidad": "Del griego 'philoxenia' (amor al extranjero) y 'xenia' (aposento, hospedaje). En Flm 22, Pablo pide a Filemón que 'prepare hospedaje' (etoimaze moi xenian). La iglesia primitiva practicó la hospitalidad como ministerio clave (1 Pe 4:9; He 13:2). Pablo espera visitar a Filemón tras su liberación: la iglesia que ora por el preso lo acogerá como huésped.",
  "Ágape": "Del griego 'agapē' (amor oblativo, elección deliberada del bien del otro). En Flm 5, 7 y 9, 'agapē' es el vocablo que enmarca la carta. Pablo apela 'por el amor' (v.9), se goza 'en tu amor' (v.7) y pide que la fe sea eficaz en amor (v.6). El ágape es la lógica que sustituye al imperativo: no mando, ruego por amor.",
  "Pistis": "Del griego 'pistis' (fe, fidelidad, confianza). En Flm 5, Filemón tiene 'pistin' hacia el Señor Jesús; en Flm 6, la 'koinōnia tēs pisteōs' debe ser 'energēs' (eficaz). La fe cristiana no es asentimiento doctrinal sino confianza operativa que se concreta en obras de amor. La fe de Filemón se probará en su acogida de Onésimo.",
  "Santos": "Del griego 'hagioi' (santos, consagrados). En Flm 5 y 7, Pablo habla del amor de Filemón 'hacia todos los santos' y de las entrañas 'de los santos' reposadas. Los 'hagioi' son los creyentes consagrados a Dios por la obra de Cristo. El término evoca el pueblo del pacto (Dn 7:18) y se aplica ahora a la iglesia, sin distinción de esclavo o libre.",
  "Oración": "Del griego 'proseuchē' (oración, súplica). En Flm 4 y 22, Pablo hace mención de Filemón 'en mis oraciones' y espera ser liberado 'por vuestras oraciones'. La oración apostólica es constante ('pantote', siempre) e intercesora: carga al otro ante Dios. La comunidad que ora por la liberación de Pablo será también la que vea consumado el gesto hacia Onésimo.",
  "Casa": "Del griego 'oikos' (casa, hogar). En Flm 2, la 'iglesia que está en tu casa' (kat' oikon sou ekklēsia). La iglesia primitiva se reunía en casas (Ro 16:5; Col 4:15; 1 Co 16:19). La 'oikos' no es sólo vivienda sino espacio de comunidad, eucaristía, enseñanza y misión. La domus ecclesiae antecede a la basílica constantiniana.",
  "Gracia": "Del griego 'charis' (favor inmerecido, don gratuito). En Flm 3, 'charis y eirēnē' abren la carta; en Flm 25, 'la gracia del Señor Jesucristo' la cierra. La gracia es inclusión: todo el gesto pedido a Filemón nace y se consuma en charis. La gracia no es concepto sino persona (Cristo) y práctica (recibir al esclavo como hermano). Lutero llamó a Filemón 'el evangelio en miniatura' porque la gracia la llena toda."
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
