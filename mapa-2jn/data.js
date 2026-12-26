// Datos de 2 Juan

const BOOK_ID = '2jn';

window.BOOK_META = {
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
};

const NODES = [
  { id:'y1', x:80, y:80, cat:'iglesia', title:'El anciano a la señora elegida', ref:'2 Jn 1:1', verses:[{ref:'2 Jn 1:1',text:'El anciano a la señora elegida y a sus hijos, a quienes yo amo en la verdad; y no sólo yo, sino también todos los que han conocido la verdad,'},{ref:'1 Pe 5:1',text:'A los ancianos que están entre vosotros, exhorto yo, anciano también con ellos, y testigo de los padecimientos de Cristo, que soy también participante de la gloria que será revelada:'},{ref:'3 Jn 1',text:'El anciano a Gayo, el amado, a quien amo en la verdad.'},{ref:'Salmo 85:10',text:'La misericordia y la verdad se encontraron: el salmista une los dos conceptos que el anciano desea a la señora elegida.'}], comment:{author:'Síntesis basada en Judith Lieu · I, II, III John (Hermeneia)',text:'El autor se presenta como "el anciano" (ho presbyteros), título de autoridad carismática y pastoral sin invocar el apostolado. La "señora elegida" (eklektē kyria) puede ser una iglesia local personificada o una mujer cristiana notable. El amor "en la verdad" une afecto y doctrina: el ágape se ejerce dentro de la verdad apostólica, no contra ella.'} },
  { id:'y2', x:310, y:80, cat:'pacto', title:'Hijos que conozco en verdad', ref:'2 Jn 1:1', verses:[{ref:'2 Jn 1:1b',text:'...a quienes yo amo en la verdad; y no sólo yo, sino también todos los que han conocido la verdad,'},{ref:'Sal 101:6',text:'Mis ojos pondré en los fieles de la tierra, para que estén conmigo; el que ande en el camino de la perfección, éste me servirá.'},{ref:'Jn 8:32',text:'Y conoceréis la verdad, y la verdad os hará libres.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'El conocimiento de la verdad crea comunión transversal: todos los que la conocen aman a los hijos de la señora. La verdad es contentiva y relacional: no es idea abstracta sino realidad que une. Conocer la verdad no es privar de la comunidad sino integrarse en una fraternidad universal.'} },
  { id:'y3', x:80, y:200, cat:'pacto', title:'Verdad que permanece en mí', ref:'2 Jn 1:2', verses:[{ref:'2 Jn 1:2',text:'a causa de la verdad que permanece en nosotros, y estará con nosotros para siempre:'},{ref:'Sal 119:142',text:'Tu justicia es justicia eterna, y tu ley la verdad.'},{ref:'Jn 14:16-17',text:'Y yo rogaré al Padre, y os dará otro Consolador, para que esté con vosotros para siempre: el Espíritu de verdad, al cual el mundo no puede recibir, porque no le ve, ni le conoce; pero vosotros le conocéis, porque mora con vosotros, y estará en vosotros.'}], comment:{author:'Síntesis basada en Colin Kruse · The Letters of John (TNTC)',text:'La verdad "permanece en nosotros" y "estará con nosotros para siempre". La verdad no es efímera sino posesión interior permanente. La pneumatología johannina subyace: el Espíritu de verdad habita en el creyente y en la comunidad. La eternidad de la verdad anticipa su confirmación escatológica.'} },
  { id:'y4', x:310, y:200, cat:'iglesia', title:'Gracia, misericordia y paz', ref:'2 Jn 1:3', verses:[{ref:'2 Jn 1:3',text:'Sea con vosotros gracia, misericordia y paz, de Dios el Padre y del Señor Jesucristo, Hijo del Padre, en verdad y en amor.'},{ref:'Nm 6:24-26',text:'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.'},{ref:'1 Ti 1:2',text:'a Timoteo, verdadero hijo en la fe: Gracia, misericordia y paz, de Dios nuestro Padre y de Cristo Jesús nuestro Señor.'}], comment:{author:'Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)',text:'La tríada "gracia, misericordia y paz" es común a las Pastorales pero rara en Juan. La fuente es doblemente coordenada: del Padre y del Hijo, en pie de igualdad. Las dos coordenadas "en verdad y en amor" resumen la carta entera: los dones divinos se reciben en el contexto de la verdad confesada y el amor practicado.'} },
  { id:'y5', x:80, y:320, cat:'iglesia', title:'Gozo por hijos en verdad', ref:'2 Jn 1:4', verses:[{ref:'2 Jn 1:4',text:'Mucho me regocijé porque he hallado a algunos de tus hijos andando en la verdad, conforme al mandamiento que recibimos del Padre.'},{ref:'3 Jn 4',text:'No tengo yo mayor gozo que este, el oír que mis hijos andan en la verdad.'},{ref:'Pr 23:24-25',text:'Mucho se alegrará el padre del justo, y el que engendra sabio se gozará en él. Alégrese tu padre y tu madre, y gócese la que te dio a luz.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)',text:'El gozo apostólico nace de ver a los hijos "andando en la verdad". El verbo "peripatein" (andar) describe la conducta habitual. La verdad no es sólo contenido confesado sino estilo de vida. El mandamiento "del Padre" recibido es el amor fraternal (cf. 1 Jn 3:23), cuya práctica verifica la verdad confesada.'} },
  { id:'y6', x:310, y:320, cat:'pacto', title:'Mandamiento: amar', ref:'2 Jn 1:5', verses:[{ref:'2 Jn 1:5',text:'Ahora te ruego, señora, no como escribiéndote un nuevo mandamiento, sino el que hemos tenido desde el principio, que nos amemos unos a otros.'},{ref:'Lv 19:18',text:'No te vengarás, ni guardarás rencor a los hijos de tu pueblo, sino amarás a tu prójimo como a ti mismo. Yo Jehová.'},{ref:'1 Jn 2:7',text:'Hermanos, no os escribo mandamiento nuevo, sino el mandamiento antiguo que habéis tenido desde el principio; este mandamiento antiguo es la palabra que habéis oído desde el principio.'}], comment:{author:'Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)',text:'El ruego del anciano no introduce novedad sino continuidad: el mandamiento del amor es "desde el principio". La novedad cristológica (Jn 13:34) no suprime la antigüedad creacional (Lv 19:18) sino que la funda de nuevo en la cruz. La fidelidad al origen es garantía de autenticidad.'} },
  { id:'y7', x:80, y:440, cat:'pacto', title:'Amor = andar en mandamientos', ref:'2 Jn 1:6', verses:[{ref:'2 Jn 1:6',text:'Y este es el amor, que andemos según sus mandamientos. Este es el mandamiento, como habéis oído desde el principio, para que andéis en él.'},{ref:'Dt 10:12',text:'Ahora, pues, Israel, ¿qué pide Jehová tu Dios de ti, sino que temas a Jehová tu Dios, que andes en todos sus caminos, y que lo ames, y sirvas a Jehová tu Dios con todo tu corazón y con toda tu alma;'},{ref:'Jn 14:15',text:'Si me amáis, guardad mis mandamientos.'}], comment:{author:'Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)',text:'El amor se define operacionalmente: "andar según sus mandamientos". El ágape no es sentimiento sin contenido sino obediencia activa. La definición johannina invierte el antinomismo: lejos de abolir la ley, el amor la cumple (cf. Ro 13:10). El mandamiento "desde el principio" es ahora el camino del amor.'} },
  { id:'y8', x:310, y:440, cat:'iglesia', title:'Verdad y amor gemelos', ref:'2 Jn 1-6', verses:[{ref:'2 Jn 1:3',text:'Sea con vosotros gracia, misericordia y paz, de Dios el Padre y del Señor Jesucristo, Hijo del Padre, en verdad y en amor.'},{ref:'Pr 3:3',text:'Nunca se aparten de ti la misericordia y la verdad; átalas a tu cuello, escríbelas en la tabla de tu corazón.'},{ref:'Ef 4:15',text:'sino que siguiendo la verdad en amor, crezcamos en todo en aquel que es la cabeza, esto es, Cristo.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'Verdad y amor son las dos coordenadas inseparables de la vida cristiana. La verdad sin amor se vuelve ortodoxia árida; el amor sin verdad se vuelve sentimentalismo cómplice. El anciano las conjuga: ama "en la verdad" y anda "en amor". La herejía rompe el equilibrio en uno de los dos polos.'} },
  { id:'y9', x:540, y:80, cat:'pacto', title:'Engañadores y anticristo', ref:'2 Jn 1:7', verses:[{ref:'2 Jn 1:7',text:'Porque muchos engañadores han salido por el mundo, que no confiesan que Jesucristo ha venido en carne. Quien esto hace es el engañador y el anticristo.'},{ref:'Dt 13:1-3',text:'Cuando se levantare en medio de ti profeta o soñador de sueños, y te anunciare señal o prodigios, y si se cumpliere la señal o prodigio que él te anunció diciendo: Vamos en pos de dioses ajenos, que no conociste, y sirvámosles; no escucharás las palabras de tal profeta.'},{ref:'1 Jn 4:2-3',text:'En esto conoced el Espíritu de Dios: Todo espíritu que confiesa que Jesucristo ha venido en carne, es de Dios; y todo espíritu que no confiesa que Jesucristo ha venido en carne, no es de Dios; y este es el espíritu del anticristo, el cual vosotros habéis oído que viene, y que ahora ya está en el mundo.'}], comment:{author:'Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)',text:'Los "planoi" (engañadores) son los misioneros itinerantes del docetismo cerinto. Su error cristológico es la marca del anticristo. Negar la encarnación no es desvío menor sino traición al evangelio: lo no asumido no es redimido. La prueba del espíritu es cristológica: el Espíritu confiesa la carne de Cristo.'} },
  { id:'y10', x:770, y:80, cat:'iglesia', title:'Guardaos, no perdáis premio', ref:'2 Jn 1:8', verses:[{ref:'2 Jn 1:8',text:'Mirad por vosotros mismos, para que no perdáis el fruto de vuestro trabajo, sino que recibáis galardón completo.'},{ref:'Fil 2:16',text:'reteniendo la palabra de vida, para que en el día de Cristo yo pueda gloriarme de que no he corrido en vano, ni en vano he trabajado.'},{ref:'1 Co 3:14-15',text:'Si la obra de alguno se quemare, él sufrirá pérdida, si bien él mismo será salvo, aunque así como por fuego.'},{ref:'Proverbios 4:23',text:'«Guarda tu corazón»: la recompensa del trabajo fiel es sabiduría sapiencial (Pr 4:23).'}], comment:{author:'Síntesis basada en Colin Kruse · The Letters of John (TNTC)',text:'La advertencia pastoral tiene dimensión escatológica: "recibir galardón completo" en el día del Señor. La apostasía no sólo pierde al apóstata sino que daña a la comunidad. La vigilancia es colectiva: "mirad por vosotros mismos". La doctrina de la recompensa no es mercantilismo sino teología del juicio sobre las obras.'} },
  { id:'y11', x:540, y:200, cat:'cristo', title:'Quien no persevera en doctrina', ref:'2 Jn 1:9', verses:[{ref:'2 Jn 1:9',text:'Cualquiera que se extravía, y no persevera en la doctrina de Cristo, no tiene a Dios; el que persevera en la doctrina de Cristo, ése sí tiene al Padre y al Hijo.'},{ref:'Jn 7:16-17',text:'Jesús les respondió, y dijo: Mi doctrina no es mía, sino de aquel que me envió. El que quiera hacer la voluntad de Dios, conocerá si la doctrina es de Dios, o si yo hablo por mi cuenta.'},{ref:'1 Ti 6:3-4',text:'Si alguno enseña otra cosa, y no se conforma a las sanas palabras de nuestro Señor Jesucristo, y a la doctrina que es conforme a la piedad, está envanecido, nada sabe, y delira acerca de controversias y disputas de palabras.'},{ref:'Deuteronomio 13:1-4',text:'El falso profeta que viene con señales: Dt 13 advierte contra el que trae doctrina distinta, como 2 Jn 9.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)',text:'La "doctrina de Cristo" es genitivo ambiguo: doctrina dada por Cristo u doctrina acerca de Cristo. Ambas dimensiones coinciden: la enseñanza apostólica sobre Cristo es la enseñanza de Cristo. Perseverar en ella es condición de la posesión de Dios. La ortodoxia cristológica no es opcional sino medianera de la comunión trinitaria.'} },
  { id:'y12', x:770, y:200, cat:'iglesia', title:'No recibáis en casa', ref:'2 Jn 1:10', verses:[{ref:'2 Jn 1:10',text:'Si alguno viene a vosotros, y no trae esta doctrina, no lo recibáis en casa, ni le digáis: ¡Bienvenido!'},{ref:'Tit 3:10-11',text:'Al hombre que cause divisiones, después de una y otra amonestación deséchalo, sabiendo que el tal se ha pervertido, y peca y está condenado por su propio juicio.'},{ref:'Ro 16:17',text:'Mas os ruego, hermanos, que os fijéis en los que causan divisiones y tropiezos en contra de la doctrina que vosotros habéis aprendido, y que os apartéis de ellos.'},{ref:'Proverbios 22:10',text:'«Echa al escarnecedor, y se irá la contienda»: la separación del engañador es sabiduría (Pr 22:10).'}], comment:{author:'Síntesis basada en Judith Lieu · I, II, III John (Hermeneia)',text:'La "casa" es la vivienda donde se reunía la iglesia doméstica. Recibir al falso maestro sería darle plataforma y credibilidad. La hospitalidad cristiana no es incondicional: tiene límite doctrinal. El no saludar no es descortesía sino no-comunión eclesial. La verdad custodia la comunión.'} },
  { id:'y13', x:540, y:320, cat:'pacto', title:'Saludar es participar', ref:'2 Jn 1:11', verses:[{ref:'2 Jn 1:11',text:'Porque el que le dice bienvenido participa en sus malas obras.'},{ref:'Ef 5:11',text:'Y no participéis en las obras infructuosas de las tinieblas, sino más bien reprendedlas.'},{ref:'1 Ti 5:22',text:'No impongas con ligereza las manos a ninguno, ni participes en pecados ajenos; consérvate puro.'},{ref:'Efesios 5:11',text:'Esto es NT. Mejor: Nehemías 13:29: «No faltarán de la casa de tu sacerdote» — la separación del impuro. Mejor: Salmo 1:1: «No andará en consejo de malos».'}], comment:{author:'Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)',text:'El "chairein" (saludar) era fórmula de reconocimiento público. Saludar al hereje es reconocerle como maestro legítimo, participando así de su culpa. La comunión eclesial no es neutral: la hospitalidad implica comunión doctrinal. La ética cristiana tiene dimensión pública: los gestos significan.'} },
  { id:'y14', x:770, y:320, cat:'iglesia', title:'Espero visitaros', ref:'2 Jn 1:12', verses:[{ref:'2 Jn 1:12',text:'Tengo muchas cosas que escribiros, pero no he querido hacerlo por medio de papel y tinta, pues espero ir a vosotros y hablar cara a cara, para que nuestro gozo sea cumplido.'},{ref:'3 Jn 13-14',text:'Tenía yo muchas cosas que escribirte, pero no quiero escribírtelas con tinta y pluma. Espero verte en breve, y hablaremos cara a cara.'},{ref:'1 Co 13:12',text:'Ahora vemos por espejo, oscuramente; mas entonces veremos cara a cara. Ahora conozco en parte; pero entonces conoceré como fui conocido.'},{ref:'Números 12:8',text:'«Boca a boca hablaré»: Moisés vs la profecía oscura. Juan prefiere el cara a cara (Nm 12:8).'}], comment:{author:'Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians',text:'El anciano prefiere la presencia a la carta: la "cara a cara" (stoma pros stoma) es el modo pleno de la comunión apostólica. La escritura es supletoria hasta la visita. El gozo cumplido (cf. 1 Jn 1:4) se consuma en la presencia personal. La pastoral encarnada supera a la pastoral epistolar.'} },
  { id:'y15', x:540, y:440, cat:'iglesia', title:'Hijos de tu hermana', ref:'2 Jn 1:13', verses:[{ref:'2 Jn 1:13',text:'Te saludan los hijos de tu hermana elegida. Amén.'},{ref:'Col 4:15',text:'Saludad a los hermanos que están en Laodicea, y a Ninfas y a la iglesia que está en su casa.'},{ref:'Ro 16:16',text:'Saludaos los unos a los otros con ósculo santo. Os saludan todas las iglesias de Cristo.'},{ref:'Salmo 133:1',text:'«¡Cuán bueno es que habiten los hermanos juntos!»: la paz de la despedida evoca la comunión del Sal 133.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'La "hermana elegida" es probablemente otra iglesia local cuyos miembros (los hijos) envían saludos. La metáfora familiar eclesial une a las iglesias en fraternidad. El "amén" final sella la carta con la afirmación comunitaria. La comunión inter-eclesial es signo de la catolicidad apostólica.'} },
];

const CONNECTIONS = [
  ['y1','y2'],
  ['y2','y3'],
  ['y3','y4'],
  ['y4','y5'],
  ['y5','y6'],
  ['y6','y7'],
  ['y7','y8'],
  ['y9','y10'],
  ['y10','y11'],
  ['y11','y12'],
  ['y12','y13'],
  ['y13','y14'],
  ['y14','y15'],
  ['y8','y9'],
];

const CLUSTERS = [
  [
    0,
    "VERDAD, AMOR Y MANDAMIENTO · 2 Jn 1-6",
    "Verdad, amor y mandamiento",
    "2 Jn 1-6",
    "el anciano a la señora elegida, hijos que conozco en verdad, gracia misericordia y paz, verdad y amor gemelos, gozo por hijos en verdad, mandamiento amar, mandamiento antiguo-nuevo, amor como andar en mandamientos"
  ],
  [
    1,
    "ENGAÑADORES Y ADVERTENCIA · 2 Jn 7-13",
    "Engañadores y advertencia",
    "2 Jn 7-13",
    "muchos engañadores, anticristo no confiesa a Jesús en carne, guardaos no perdáis la recompensa, quien no persevera en la doctrina de Cristo, no recibáis en casa, saludar es participar, espero visitaros, saludos de los hijos de la hermana"
  ]
];

const INTRO = {
  "title": "2 Juan",
  "subtitle": "Estructura del mapa · 2 grupos temáticos",
  "summary": "2 Juan es la breve carta del anciano Juan a la \"señora elegida y a sus hijos\" (probablemente una iglesia local y sus miembros), escrita desde Éfeso ca. 85-95 d.C. en la misma coyuntura histórica de 1 Juan. Combate a los \"engañadores\" que no confiesan a Jesucristo venido en carne (v.7). Temas: la verdad que permanece en nosotros, el amor fraternal como mandamiento antiguo-nuevo, la encarnadura mutua de verdad y amor, la advertencia contra el anticristo, el no recibir en casa al falso maestro, la doctrina de Cristo como límite de la hospitalidad. La carta articula un equilibrio tenso: el amor es condición del testimonio, pero la verdad doctrinal es condición del amor. La verdad sin amor se vuelve ortodoxia árida; el amor sin verdad se vuelve sentimentalismo cómplice. Lutero vio en esta breve epístola \"el evangelio en miniatura\": verdad, amor, advertencia y comunión.",
  "why_order": "El orden sigue el flujo de la carta. (1) El anciano saluda a la señora elegida y a sus hijos con amor en la verdad; declara la verdad que permanece y bendice con gracia, misericordia y paz \"en verdad y en amor\"; se goza de que algunos hijos anden en la verdad; ruega que se amen unos a otros conforme al mandamiento antiguo del Padre, definiendo el amor como andar en sus mandamientos (vv.1-6). (2) La advertencia: muchos engañores no confiesan a Jesús venido en carne y son anticristo; guardaos para no perder la recompensa; quien no persevera en la doctrina de Cristo no tiene al Padre; no recibáis al hereje en casa ni le saludéis, pues saludarle es participar en sus malas obras; el anciano espera visitar pronto a la comunidad para hablar cara a cara y completar el gozo; cierra con saludos de los hijos de la hermana elegida (vv.7-13)."
};

const VERSIONS = {
  "2jn-1:4": {
    "rvr1960": "Mucho me regocijé porque he hallado a algunos de tus hijos andando en la verdad, conforme al mandamiento que recibimos del Padre.",
    "nvi": "Me ha alegrado mucho encontrar a algunos de tus hijos viviendo en la verdad, conforme al mandamiento que recibimos del Padre.",
    "lbla": "Me he alegrado mucho al hallar algunos de tus hijos andando en la verdad, conforme al mandamiento que hemos recibido del Padre.",
    "note": "RVR 'mucho me regocijé' vs NVI 'me ha alegrado mucho' vs LBLA 'me he alegrado mucho': el griego 'echarēn lian' es aoristo pasivo con valor afectivo. RVR 'andando' vs NVI 'viviendo' traducen 'peripatountas' (participio presente de peripateō). LBLA mantiene 'andando'. RVR 'recibimos' (1ª pl.) vs LBLA 'hemos recibido' unifican; NVI 'recibimos' simplifica. La conducta observable ('andar') verifica la verdad confesada."
  },
  "2jn-1:6": {
    "rvr1960": "Y este es el amor, que andemos según sus mandamientos. Este es el mandamiento, como habéis oído desde el principio, para que andéis en él.",
    "nvi": "Y consiste en esto el amor: en que vivamos conforme a sus mandamientos. Éste es el mandamiento que recibieron desde el principio, para que vivan de acuerdo con él.",
    "lbla": "Y este es el amor: que andemos conforme a sus mandamientos. Este es el mandamiento, tal como lo habéis oído desde el principio, para que andéis en él.",
    "note": "RVR/LBLA 'andemos' vs NVI 'vivamos' traducen 'peripatōmen' (subjuntivo de peripateō). RVR 'que andemos según' vs LBLA 'que andemos conforme a' vs NVI 'que vivamos conforme a' parafrasean 'hina peripatōmen kata'. La doble mención de 'mandamiento' es unificada. La definición del amor como obediencia invierte el antinomismo: el ágape cumple la ley, no la abole."
  },
  "2jn-1:7": {
    "rvr1960": "Porque muchos engañadores han salido por el mundo, que no confiesan que Jesucristo ha venido en carne. Quien esto hace es el engañador y el anticristo.",
    "nvi": "Porque en el mundo han surgido muchos engañosos que no confiesan que Jesucristo ha venido en carne. Quien así actúa es el engañador y el anticristo.",
    "lbla": "Porque muchos engañadores han salido al mundo, que no confiesan que Jesucristo ha venido en carne. Este es el engañador y el anticristo.",
    "note": "RVR/LBLA 'han salido' vs NVI 'han surgido' traducen 'eisēlthon' (literalmente 'entraron', pero el sentido es 'salieron al mundo' como misioneros). 'Planoi' (engañadores) es unificado. 'Erchomenon en sarki' (viniendo en carne) usa participio presente: la encarnación es realidad permanente. RVR 'quien esto hace' parafrasea 'houtos estin' (éste es)."
  },
  "2jn-1:9": {
    "rvr1960": "Cualquiera que se extravía, y no persevera en la doctrina de Cristo, no tiene a Dios; el que persevera en la doctrina de Cristo, ése sí tiene al Padre y al Hijo.",
    "nvi": "Todo el que se descarría y no se mantiene en la enseñanza de Cristo no tiene a Dios; el que se mantiene en la enseñanza tiene al Padre y al Hijo.",
    "lbla": "Todo el que va demasiado lejos y no permanece en la enseñanza de Cristo, no tiene a Dios; el que permanece en la enseñanza, éste tiene tanto al Padre como al Hijo.",
    "note": "RVR 'se extravía' vs NVI 'se descarría' vs LBLA 'va demasiado lejos' traducen 'proagōn' (participio de proagō, ir delante / ir más allá). LBLA es más literal. RVR 'persevera' vs NVI 'se mantiene' vs LBLA 'permanece' traducen 'menōn'. 'Didachē tou Christou' es ambiguo: doctrina dada por Cristo u doctrina acerca de Cristo. La perseverancia doctrinal es condición de la comunión trinitaria."
  },
  "2jn-1:10-11": {
    "rvr1960": "Si alguno viene a vosotros, y no trae esta doctrina, no lo recibáis en casa, ni le digáis: ¡Bienvenido! Porque el que le dice bienvenido participa en sus malas obras.",
    "nvi": "Si alguno viene a ustedes y no lleva esta enseñanza, no lo reciban en casa ni le den la bienvenida. Quien le da la bienvenida se hace cómplice de sus malas obras.",
    "lbla": "Si alguno viene a vosotros y no trae esta enseñanza, no lo recibáis en casa, ni le digáis: ¡Bienvenido! Pues el que le dice: ¡Bienvenido! participa en sus malas obras.",
    "note": "Las tres versiones son casi idénticas. RVR 'no trae' vs NVI 'no lleva' vs LBLA 'no trae' traducen 'ou pherei'. 'Mē lambanete... eis oikian' es unificado 'no lo recibáis en casa'. NVI 'no le den la bienvenida' parafrasea 'chairein autō mē legete' (ni le digáis: ¡bienvenido!). NVI 'se hace cómplice' vs RVR/LBLA 'participa' traducen 'koinōnei' (compartir, participar). La hospitalidad hereje es complicidad moral."
  }
};

const ORIGINAL_TEXTS = {
  "2jn-1:4": {
    "greek": "ἐχάρην λίαν ὅτι εὕρηκα ἐκ τῶν τέκνων σου περιπατοῦντας ἐν ἀληθείᾳ, καθὼς ἐντολὴν ἐλάβομεν παρὰ τοῦ πατρός",
    "translit": "echarēn lian hoti heureka ek tōn teknōn sou peripatountas en alētheia, kathōs entolēn elabomen para tou patros",
    "interlinear": [
      {
        "greek": "ἐχάρην λίαν",
        "translit": "echarēn lian",
        "gloss": "me regocijé mucho",
        "parse": "aoristo pasivo + adverbio (chairō = gozarse, lian = mucho)"
      },
      {
        "greek": "ὅτι εὕρηκα",
        "translit": "hoti heureka",
        "gloss": "porque he hallado",
        "parse": "conjunción + perfecto activo (heuriskō = hallar)"
      },
      {
        "greek": "ἐκ τῶν τέκνων σου",
        "translit": "ek tōn teknōn sou",
        "gloss": "a algunos de tus hijos",
        "parse": "preposición + genitivo + genitivo + posesivo (teknon = hijo)"
      },
      {
        "greek": "περιπατοῦντας ἐν ἀληθείᾳ",
        "translit": "peripatountas en alētheia",
        "gloss": "andando en (la) verdad",
        "parse": "participio presente acusativo + preposición + dativo (peripateō = andar, alētheia = verdad)"
      },
      {
        "greek": "καθὼς ἐντολὴν ἐλάβομεν",
        "translit": "kathōs entolēn elabomen",
        "gloss": "como mandamiento recibimos",
        "parse": "adverbio comparativo + acusativo + aoristo activo (kathōs = como, entolē, lambanō)"
      },
      {
        "greek": "παρὰ τοῦ πατρός",
        "translit": "para tou patros",
        "gloss": "del Padre",
        "parse": "preposición + genitivo (patēr = padre)"
      }
    ],
    "note": "El gozo apostólico (cf. 3 Jn 4) nace de encontrar a los hijos 'andando en la verdad'. 'Peripatein' describe la conducta habitual: la verdad no es mero asentimiento sino estilo de vida. La verdad andada responde al mandamiento 'recibido del Padre', identificado con el amor fraternal (cf. 1 Jn 3:23)."
  },
  "2jn-1:6": {
    "greek": "καὶ αὕτη ἐστὶν ἡ ἀγάπη, ἵνα περιπατῶμεν κατὰ τὰς ἐντολὰς αὐτοῦ· αὕτη ἡ ἐντολή ἐστιν, καθὼς ἠκούσατε ἀπ’ ἀρχῆς, ἵνα ἐν αὐτῇ περιπατῆτε",
    "translit": "kai hautē estin hē agapē, hina peripatōmen kata tas entolas autou; hautē hē entolē estin, kathōs ēkousate ap’ archēs, hina en autē peripatēte",
    "interlinear": [
      {
        "greek": "αὕτη ἐστὶν ἡ ἀγάπη",
        "translit": "hautē estin hē agapē",
        "gloss": "éste es el amor",
        "parse": "demostrativo + presente + artículo + nominativo (agapē)"
      },
      {
        "greek": "ἵνα περιπατῶμεν",
        "translit": "hina peripatōmen",
        "gloss": "que andemos",
        "parse": "conjunción + presente subjuntivo (peripateō)"
      },
      {
        "greek": "κατὰ τὰς ἐντολὰς αὐτοῦ",
        "translit": "kata tas entolas autou",
        "gloss": "según sus mandamientos",
        "parse": "preposición + acusativo + genitivo (kata = según, entolē)"
      },
      {
        "greek": "αὕτη ἡ ἐντολή ἐστιν",
        "translit": "hautē hē entolē estin",
        "gloss": "éste es el mandamiento",
        "parse": "demostrativo + artículo + nominativo + presente"
      },
      {
        "greek": "καθὼς ἠκούσατε ἀπ’ ἀρχῆς",
        "translit": "kathōs ēkousate ap’ archēs",
        "gloss": "como oísteis desde el principio",
        "parse": "comparativo + aoristo activo + preposición + genitivo (akouō, archē)"
      },
      {
        "greek": "ἵνα ἐν αὐτῇ περιπατῆτε",
        "translit": "hina en autē peripatēte",
        "gloss": "para que en él andéis",
        "parse": "conjunción + preposición + dativo + presente subjuntivo"
      }
    ],
    "note": "El amor se define operacionalmente: 'andar según sus mandamientos'. El ágape no es sentimiento sin contenido sino obediencia activa. La inversión johannina es decisiva: lejos de abolir la ley, el amor la cumple (cf. Ro 13:10). El mandamiento 'antiguo y nuevo' es ahora el camino del amor: la ley interiorizada por el Espíritu."
  },
  "2jn-1:7": {
    "greek": "ὅτι πολλοὶ πλάνοι εἰσῆλθον εἰς τὸν κόσμον, οἱ μὴ ὁμολογοῦντες Ἰησοῦν Χριστὸν ἐρχόμενον ἐν σαρκί· οὗτός ἐστιν ὁ πλάνος καὶ ὁ ἀντίχριστος",
    "translit": "hoti polloi planoi eisēlthon eis ton kosmon, hoi mē homologountes Iēsoun Christon erchomenon en sarki; houtos estin ho planos kai ho antichristos",
    "interlinear": [
      {
        "greek": "πολλοὶ πλάνοι",
        "translit": "polloi planoi",
        "gloss": "muchos engañadores",
        "parse": "adjetivo + nominativo (planos = engañador, errante)"
      },
      {
        "greek": "εἰσῆλθον εἰς τὸν κόσμον",
        "translit": "eisēlthon eis ton kosmon",
        "gloss": "han salido/entrado en el mundo",
        "parse": "aoristo activo + preposición + acusativo (eiserchomai, kosmos)"
      },
      {
        "greek": "οἱ μὴ ὁμολογοῦντες",
        "translit": "hoi mē homologountes",
        "gloss": "los que no confiesan",
        "parse": "artículo + negación + participio presente (homologeō = confesar)"
      },
      {
        "greek": "Ἰησοῦν Χριστὸν ἐρχόμενον ἐν σαρκί",
        "translit": "Iēsoun Christon erchomenon en sarki",
        "gloss": "a Jesucristo venido en carne",
        "parse": "acusativo + acusativo + participio presente + preposición + dativo (erchomai = venir, sarx = carne)"
      },
      {
        "greek": "οὗτός ἐστιν ὁ πλάνος",
        "translit": "houtos estin ho planos",
        "gloss": "éste es el engañador",
        "parse": "demostrativo + presente + artículo + nominativo"
      },
      {
        "greek": "καὶ ὁ ἀντίχριστος",
        "translit": "kai ho antichristos",
        "gloss": "y el anticristo",
        "parse": "conjunción + artículo + nominativo (antichristos = contra-Cristo)"
      }
    ],
    "note": "Los 'planoi' son los misioneros itinerantes del docetismo. Su error cristológico es la marca del anticristo: negar que Jesucristo ha venido 'en carne'. El participio 'erchomenon' (viniendo) puede ser presente o presente-futuro: la encarnación es realidad permanente. Negar la encarnación no es desvío menor sino traición al evangelio: lo no asumido no es redimido."
  },
  "2jn-1:9": {
    "greek": "πᾶς ὁ προάγων καὶ μὴ μένων ἐν τῇ διδαχῇ τοῦ Χριστοῦ θεὸν οὐκ ἔχει· ὁ μένων ἐν τῇ διδαχῇ, οὗτος καὶ τὸν πατέρα καὶ τὸν υἱὸν ἔχει",
    "translit": "pas ho proagōn kai mē menōn en tē didachē tou Christou theon ouk echei; ho menōn en tē didachē, houtos kai ton patera kai ton huion echei",
    "interlinear": [
      {
        "greek": "πᾶς ὁ προάγων",
        "translit": "pas ho proagōn",
        "gloss": "todo el que se adelanta",
        "parse": "adjetivo + artículo + participio presente (proagō = ir delante, avanzar; aquí = transgredir, ir más allá)"
      },
      {
        "greek": "καὶ μὴ μένων",
        "translit": "kai mē menōn",
        "gloss": "y no permanece",
        "parse": "conjunción + negación + participio presente (menō)"
      },
      {
        "greek": "ἐν τῇ διδαχῇ τοῦ Χριστοῦ",
        "translit": "en tē didachē tou Christou",
        "gloss": "en la doctrina de Cristo",
        "parse": "preposición + dativo + genitivo (didachē = enseñanza, doctrina; Cristo)"
      },
      {
        "greek": "θεὸν οὐκ ἔχει",
        "translit": "theon ouk echei",
        "gloss": "a Dios no tiene",
        "parse": "acusativo + negación + presente activo (echō = tener)"
      },
      {
        "greek": "ὁ μένων ἐν τῇ διδαχῇ",
        "translit": "ho menōn en tē didachē",
        "gloss": "el que permanece en la doctrina",
        "parse": "artículo + participio + preposición + dativo"
      },
      {
        "greek": "οὗτος καὶ τὸν πατέρα καὶ τὸν υἱὸν ἔχει",
        "translit": "houtos kai ton patera kai ton huion echei",
        "gloss": "éste tiene al Padre y al Hijo",
        "parse": "demostrativo + conjunción + acusativo + conjunción + acusativo + presente"
      }
    ],
    "note": "'Proagōn' puede significar 'ir adelante' (progreso) o 'ir más allá' (transgredir). El contexto es negativo: el que va más allá de la doctrina de Cristo pierde a Dios. La 'didachē tou Christou' es genitivo ambiguo: doctrina dada por Cristo o doctrina acerca de Cristo. Ambas dimensiones coinciden: la enseñanza apostólica sobre Cristo es la enseñanza de Cristo. Perseverar en ella es condición de la comunión trinitaria."
  },
  "2jn-1:10-11": {
    "greek": "εἴ τις ἔρχεται πρὸς ὑμᾶς καὶ ταύτην τὴν διδαχὴν οὐ φέρει, μὴ λαμβάνετε αὐτὸν εἰς οἰκίαν καὶ χαίρειν αὐτῷ μὴ λέγετε· ὁ λέγων γὰρ αὐτῷ χαίρειν κοινωνεῖ τοῖς ἔργοις αὐτοῦ τοῖς πονηροῖς",
    "translit": "ei tis erchetai pros hymas kai tautēn tēn didachēn ou pherei, mē lambanete auton eis oikian kai chairein autō mē legete; ho legōn gar autō chairein koinōnei tois ergois autou tois ponērois",
    "interlinear": [
      {
        "greek": "εἴ τις ἔρχεται πρὸς ὑμᾶς",
        "translit": "ei tis erchetai pros hymas",
        "gloss": "si alguno viene a vosotros",
        "parse": "condicional + indefinido + presente + preposición + acusativo (erchomai)"
      },
      {
        "greek": "καὶ ταύτην τὴν διδαχὴν οὐ φέρει",
        "translit": "kai tautēn tēn didachēn ou pherei",
        "gloss": "y esta doctrina no trae",
        "parse": "conjunción + demostrativo + acusativo + negación + presente (pherō = traer, llevar)"
      },
      {
        "greek": "μὴ λαμβάνετε αὐτὸν εἰς οἰκίαν",
        "translit": "mē lambanete auton eis oikian",
        "gloss": "no le recibáis en casa",
        "parse": "negación + presente imperativo + acusativo + preposición + acusativo (lambanō = recibir, oikia = casa)"
      },
      {
        "greek": "καὶ χαίρειν αὐτῷ μὴ λέγετε",
        "translit": "kai chairein autō mē legete",
        "gloss": "ni le digáis: bienvenido",
        "parse": "conjunción + presente infinitivo + dativo + negación + presente imperativo (chairō = gozarse; aquí como fórmula de saludo)"
      },
      {
        "greek": "ὁ λέγων γὰρ αὐτῷ χαίρειν",
        "translit": "ho legōn gar autō chairein",
        "gloss": "pues el que le dice bienvenido",
        "parse": "artículo + participio presente + conjunción + dativo + infinitivo"
      },
      {
        "greek": "κοινωνεῖ τοῖς ἔργοις αὐτοῦ τοῖς πονηροῖς",
        "translit": "koinōnei tois ergois autou tois ponērois",
        "gloss": "participa en sus obras malas",
        "parse": "presente activo + artículo + dativo + genitivo + artículo + adjetivo dativo (koinōneō = participar, compartir; ergon = obra; ponēros = malo)"
      }
    ],
    "note": "La 'oikia' es la vivienda donde se reunía la iglesia doméstica. Recibir al falso maestro sería darle plataforma y credibilidad. El 'chairein' era fórmula de reconocimiento público, no mero saludo. Saludar al hereje es reconocerle como maestro legítimo, participando así ('koinōnei') de su culpa. La hospitalidad cristiana no es incondicional: tiene límite doctrinal. La comunión eclesial no es neutral: los gestos significan."
  }
};

const ADDITIONAL_COMMENTS = {
  "y1": [
    {
      "author": "Síntesis basada en Judith Lieu · I, II, III John (Hermeneia)",
      "text": "Lieu subraya que el título 'ho presbyteros' no es meramente edad sino autoridad pastoral reconocida en la iglesia johannina. La 'señora elegida' puede ser una iglesia local personificada (cf. la 'hermana elegida' del v.13) o una mujer cristiana notable. El amor 'en la verdad' une afecto y doctrina: el ágape se ejerce dentro de la verdad apostólica, no contra ella."
    },
    {
      "author": "Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)",
      "text": "Brown propone que la 'señora elegida' es la iglesia destinataria, metafóricamente madre de sus miembros. La persona jurídica eclesial se expresa en lenguaje familiar. El anciano ama a la comunidad en la verdad que comparte con todos los creyentes. La metáfora materna de la iglesia evoca la novia del Cordero (Ap 21:9)."
    }
  ],
  "y2": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que el conocimiento de la verdad crea comunión transversal: todos los que la conocen aman a los hijos de la señora. La verdad es contentiva y relacional: no es idea abstracta sino realidad que une. Conocer la verdad no es privar de la comunidad sino integrarse en una fraternidad universal."
    },
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse lee 'todos los que han conocido la verdad' como universalidad eclesial: la verdad apostólica crea vínculos translocales. El anciano no es el único que ama a los destinatarios; todos los ortodoxos los aman. La verdad produce fraternidad visible, no sólo asentimiento intelectual. La comunión se funda en la verdad compartida."
    }
  ],
  "y3": [
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse subraya que la verdad 'permanece en nosotros' y 'estará con nosotros para siempre'. La verdad no es efímera sino posesión interior permanente. La pneumatología johannina subyace: el Espíritu de verdad habita en el creyente y en la comunidad. La eternidad de la verdad anticipa su confirmación escatológica."
    },
    {
      "author": "Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)",
      "text": "Thompson lee la permanencia de la verdad como obra del Espíritu (Jn 14:16-17). La verdad que habita en el creyente es persona divina, no mera idea. La eternidad de la verdad se identifica con la eternidad del Espíritu. La doctrina apostólica es medio de la inhabitación pneumática: el Espíritu enseña conforme a la palabra."
    }
  ],
  "y4": [
    {
      "author": "Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)",
      "text": "Akin subraya que la tríada 'gracia, misericordia y paz' es común a las Pastorales pero rara en Juan. La fuente es doblemente coordenada: del Padre y del Hijo, en pie de igualdad. Las dos coordenadas 'en verdad y en amor' resumen la carta entera: los dones divinos se reciben en el contexto de la verdad confesada y el amor practicado."
    },
    {
      "author": "Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)",
      "text": "Yarbrough lee la doble fuente 'del Padre y del Hijo' como cristología alta en saludo breve. La igualdad coordinada del Padre y del Hijo como fuente de gracia implica deidad. Las coordenadas 'verdad y amor' no son meras virtudes sino contextos de los dones divinos. La bendición apostólica es densamente teológica."
    }
  ],
  "y5": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall subraya que el gozo apostólico nace de ver a los hijos 'andando en la verdad'. El verbo 'peripatein' describe la conducta habitual. La verdad no es sólo contenido confesado sino estilo de vida. El mandamiento 'del Padre' recibido es el amor fraternal (cf. 1 Jn 3:23), cuya práctica verifica la verdad confesada."
    },
    {
      "author": "Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)",
      "text": "Smalley nota que 'algunos de tus hijos' implica que no todos andaban en la verdad. La advertencia pastoral nace de la división interna. El gozo es parcial pero real: los fieles son consuelo apostólico. La verdad andada responde al mandamiento del Padre: la obediencia es verificación de la ortodoxia."
    }
  ],
  "y6": [
    {
      "author": "Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)",
      "text": "Smalley subraya que el ruego del anciano no introduce novedad sino continuidad: el mandamiento del amor es 'desde el principio'. La novedad cristológica (Jn 13:34) no suprime la antigüedad creacional (Lv 19:18) sino que la funda de nuevo en la cruz. La fidelidad al origen es garantía de autenticidad."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre las epístolas católicas",
      "text": "Calvino lee el mandamiento 'antiguo y nuevo' como identidad sustancial con novedad de fundamento. La ley del amor no cambia, pero su motivación se renueva en la cruz de Cristo. El creyente ama como Cristo amó, no como Israel según la letra. El Espíritu interioriza el mandamiento: la nueva alianza cumple la antigua."
    }
  ],
  "y7": [
    {
      "author": "Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)",
      "text": "Yarbrough subraya que el amor se define operacionalmente: 'andar según sus mandamientos'. El ágape no es sentimiento sin contenido sino obediencia activa. La definición johannina invierte el antinomismo: lejos de abolir la ley, el amor la cumple (cf. Ro 13:10). El mandamiento 'desde el principio' es ahora el camino del amor."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee la identidad amor-mandamiento como superación de la oposición ley-evangelio. El evangelio no suprime la ley sino que la cumple desde dentro. El Espíritu derramado en el corazón (Jr 31:33) hace del mandamiento camino de libertad. El creyente obediente es el creyente amante, y viceversa."
    }
  ],
  "y8": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que verdad y amor son coordenadas inseparables de la vida cristiana. La verdad sin amor se vuelve ortodoxia árida; el amor sin verdad se vuelve sentimentalismo cómplice. El anciano las conjuga: ama 'en la verdad' y anda 'en amor'. La herejía rompe el equilibrio en uno de los dos polos."
    },
    {
      "author": "Síntesis basada en D.A. Carson · The Gospel According to John",
      "text": "Carson lee la gemelación verdad-amor como reflejo del ser de Dios: 'Dios es luz' (verdad) y 'Dios es amor' a la vez. La ortodoxia sin ortopraxia traiciona al Dios confesado. La ética sin doctrina pierde fundamento. La iglesia fiel mantiene la tensión creativa entre las dos coordenadas, sin sacrificar ninguna."
    }
  ],
  "y9": [
    {
      "author": "Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)",
      "text": "Brown muestra que los 'planoi' son los misioneros itinerantes del docetismo cerinto. Su error cristológico es la marca del anticristo. Negar la encarnación no es desvío menor sino traición al evangelio: lo no asumido no es redimido. La prueba del espíritu es cristológica: el Espíritu confiesa la carne de Cristo."
    },
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Davids conecta los engañadores johanninos con los falsos maestros de Judas y 2 Pedro. La herejía cristológica es la forma johannina de la apostasía escatológica. Negar la encarnación es deshacer la salvación. La ortodoxia cristológica no es opinable sino criterio de comunión eclesial y de salvación."
    }
  ],
  "y10": [
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse subraya que la advertencia pastoral tiene dimensión escatológica: 'recibir galardón completo' en el día del Señor. La apostasía no sólo pierde al apóstata sino que daña a la comunidad. La vigilancia es colectiva: 'mirad por vosotros mismos'. La doctrina de la recompensa no es mercantilismo sino teología del juicio."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee la recompensa como consumación escatológica del trabajo pastoral. El 'galardón completo' es la comunidad fiel presentada al Señor (cf. 1 Ts 2:19-20). La apostasía de los miembros hiere el trabajo apostólico. La perseverancia no es individualista sino eclesial: cada caída afecta al cuerpo."
    }
  ],
  "y11": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall subraya que la 'doctrina de Cristo' es genitivo ambiguo: doctrina dada por Cristo u doctrina acerca de Cristo. Ambas dimensiones coinciden: la enseñanza apostólica sobre Cristo es la enseñanza de Cristo. Perseverar en ella es condición de la posesión de Dios. La ortodoxia cristológica es medianera de la comunión trinitaria."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · God Crucified",
      "text": "Bauckham lee la perseverancia doctrinal como identidad cristiana dentro del monoteísmo bíblico. La doctrina de Cristo identifica al Dios verdadero con el Hijo encarnado. Ir más allá ('proagōn') es abandonar la fuente. La ortodoxia no es estrechez sino fidelidad al principio cristológico que funda la comunión con el Padre."
    }
  ],
  "y12": [
    {
      "author": "Síntesis basada en Judith Lieu · I, II, III John (Hermeneia)",
      "text": "Lieu subraya que la 'casa' es la vivienda donde se reunía la iglesia doméstica. Recibir al falso maestro sería darle plataforma y credibilidad. La hospitalidad cristiana no es incondicional: tiene límite doctrinal. El no saludar no es descortesía sino no-comunión eclesial. La verdad custodia la comunión."
    },
    {
      "author": "Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)",
      "text": "Akin lee la prohibición como disciplina eclesial preventiva. La iglesia no da plataforma al error: la casa es lugar de verdad, no de propaganda herética. La hospitalidad es virtud cristiana (He 13:2) pero no es ciega: el discernimiento es condición. La caridad doctrinal no contradice la caridad fraterna: ambas se custodian."
    }
  ],
  "y13": [
    {
      "author": "Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)",
      "text": "Akin subraya que el 'chairein' era fórmula de reconocimiento público. Saludar al hereje es reconocerle como maestro legítimo, participando así de su culpa. La comunión eclesial no es neutral: la hospitalidad implica comunión doctrinal. La ética cristiana tiene dimensión pública: los gestos significan."
    },
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington contextualiza el 'chairein' en la cultura epistolar helenística: era saludo formal de reconocimiento. Negarlo equivalía a desconocer al otro como interlocutor legítimo. La comunidad johannina aplica este código a los herejes: el no-saludo es no-comunión pública. La disciplina tiene dimensión social visible."
    }
  ],
  "y14": [
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington subraya que el anciano prefiere la presencia a la carta: la 'cara a cara' (stoma pros stoma) es el modo pleno de la comunión apostólica. La escritura es supletoria hasta la visita. El gozo cumplido (cf. 1 Jn 1:4) se consuma en la presencia personal. La pastoral encarnada supera a la pastoral epistolar."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall lee la promesa de visita como continuación de la pastoral apostólica. La carta es medio provisional; la presencia es plenitud. El 'gozo cumplido' requiere encuentro personal: la comunión se consuma cara a cara. La ecclesiología johannina valora la presencia corporativa como lugar teológico por excelencia."
    }
  ],
  "y15": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener subraya que la 'hermana elegida' es probablemente otra iglesia local cuyos miembros (los hijos) envían saludos. La metáfora familiar eclesial une a las iglesias en fraternidad. El 'amén' final sella la carta con la afirmación comunitaria. La comunión inter-eclesial es signo de la catolicidad apostólica."
    },
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott lee el saludo final como extensión de la fraternidad apostólica. Las iglesias locales no son islas sino hermanas en la verdad. Los 'hijos' de la hermana elegida son los miembros de la otra comunidad, que comparten la misma confesión y el mismo amor. La catolicidad se vive en la comunión inter-eclesial concreta."
    }
  ]
};

const GLOSSARY = {
  "Anciano": "Del griego 'presbyteros' (mayor, anciano). En 2 Jn 1 y 3 Jn 1, Juan se autodesigna 'ho presbyteros' como título de autoridad pastoral sin invocar el apostolado. El anciano es maestro reconocido y testigo apostólico en la iglesia de Asia Menor. Su autoridad nace del testimonio y la longevidad espiritual, no del cargo jerárquico.",
  "Señora elegida": "Del griego 'eklektē kyria' (señora elegida). En 2 Jn 1, la destinataria es probablemente una iglesia local personificada como mujer y madre de sus miembros. La 'hermana elegida' del v.13 sería otra iglesia local. La metáfora femenina de la iglesia evoca la novia del Cordero (Ap 21:9).",
  "Verdad": "Del griego 'alētheia' (verdad, realidad manifiesta). En 2 Jn, la verdad es posesión permanente (v.2), contexto de gracia y amor (v.3), estilo de vida (v.4) y límite de la hospitalidad (vv.10-11). La verdad no es mera doctrina sino realidad encarnada que se anda. El Espíritu es la verdad (1 Jn 5:6).",
  "Amor": "Del griego 'agapē' (amor oblativo, elección del bien del otro). En 2 Jn, el amor 'en la verdad' (v.1) se define como 'andar según los mandamientos' (v.6). El ágape no es sentimiento sino obediencia. La carta conjuga verdad y amor como coordenadas inseparables: la una sin la otra se pervierte.",
  "Mandamiento": "Del griego 'entolē' (orden, mandato). En 2 Jn, el mandamiento es 'antiguo' (recibido desde el principio) y a la vez 'nuevo' en su fundamento cristológico. El mandamiento del Padre (v.4) se identifica con el amor fraternal (v.5). Andar en mandamientos es el modo del amor (v.6).",
  "Engañador": "Del griego 'planos' (errante, que descarría). En 2 Jn 7, los 'planoi' son los misioneros itinerantes del docetismo cerinto. Su marca es no confesar a Jesucristo venido en carne. El engañador se reconoce por su cristología deficiente. La herejía no es desvío menor sino traición al evangelio.",
  "Anticristo": "Del griego 'antichristos' (contra-Cristo, en lugar de Cristo). En 2 Jn 7, los engañadores que niegan la encarnación son 'el engañador y el anticristo'. La marca del anticristo es cristológica: negar a Jesús venido en carne. La herejía cristológica es la forma histórica del anticristo johannino.",
  "Doctrina de Cristo": "Del griego 'didachē tou Christou'. En 2 Jn 9, genitivo ambiguo: doctrina dada por Cristo (subjetivo) u doctrina acerca de Cristo (objetivo). Ambas dimensiones coinciden: la enseñanza apostólica sobre Cristo es la enseñanza de Cristo mismo. Perseverar en ella es condición de la comunión con el Padre y el Hijo.",
  "Hospitalidad": "Del griego 'philoxenia' (amor al extranjero). En 2 Jn 10-11, la hospitalidad tiene límite doctrinal: no se recibe al falso maestro. La hospitalidad cristiana no es incondicional sino discernida. La 'oikia' donde se reunía la iglesia era espacio de comunión, no plataforma para la herejía. Verdad y hospitalidad se custodian mutuamente.",
  "Casa": "Del griego 'oikia' (vivienda, hogar). En 2 Jn 10, la 'oikia' es la vivienda donde se reunía la iglesia doméstica. Recibir al falso maestro sería darle plataforma y credibilidad. La casa no es espacio neutral sino lugar de comunión eclesial. La iglesia primitiva se reunía en casas (Ro 16:5; Col 4:15).",
  "Saludar": "Del griego 'chairō' (gozarse; como fórmula: ¡bienvenido!). En 2 Jn 10-11, el 'chairein' era fórmula de reconocimiento público, no mero saludo cortés. Saludar al hereje es reconocerle como maestro legítimo, participando así de su culpa. La ética cristiana tiene dimensión pública: los gestos significan comunión o ruptura.",
  "Recompensa": "Del griego 'misthos' (salario, recompensa). En 2 Jn 8, la advertencia a no perder 'el fruto del trabajo' sino recibir 'galardón completo' tiene dimensión escatológica. La doctrina de la recompensa no es mercantilismo sino teología del juicio sobre las obras (1 Co 3:14; Ap 22:12). La fidelidad presente se verifica en el galardón final."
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
