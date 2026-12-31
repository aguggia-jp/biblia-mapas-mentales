const BOOK_ID = 'gen';

window.BOOK_META = {
  book_id: "gen",
  book_name: "Génesis",
  book_abbr: "Gn",
  testament: "AT",
  canonical_position: 1,
  chapters: 50,
  author_traditional: "Moisés",
  date_written: "ca. 1440-1400 a.C.",
  place_written: "desierto del Sinaí",
  category: "at",
  clusters: 9,
};

const NODES = [
  { id:"gn1", x:80, y:80, cat:"at", title:"Dios crea cielos y tierra", ref:"Gn 1:1", verses:[{ref:"Gn 1:1",text:"En el principio creó Dios los cielos y la tierra."}, {ref:"Sal 33:6",text:"Por la palabra de Jehová fueron hechos los cielos, y todo el ejército de ellos por el aliento de su boca."}, {ref:"Jn 1:1-3",text:"En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios. Este era en el principio con Dios. Todas las cosas por él fueron hechas, y sin él nada de lo que ha sido hecho, fue hecho."}], comment:{author:"Síntesis basada en Gordon Wenham · Genesis 1-15 (WBC)",text:"El primer versículo de la Biblia no es demostración sino proclamación: Dios crea el todo sin rival ni asistente. El \"principio\" (bereshit) abre el tiempo, y \"creó\" (bará), reservado sólo para la acción divina, subraya la creación ex nihilo implícita. Juan 1 relee este comienzo cristológicamente: el Verbo eterno es agente de la creación."} },
  { id:"gn2", x:310, y:80, cat:"at", title:"Espíritu sobre las aguas", ref:"Gn 1:2", verses:[{ref:"Gn 1:2",text:"Y la tierra estaba desordenada y vacía, y las tinieblas estaban sobre la faz del abismo, y el Espíritu de Dios se movía sobre la faz de las aguas."}, {ref:"Sal 104:30",text:"Envías tu Espíritu, son creados, y renuevas la faz de la tierra."}, {ref:"2 Co 4:6",text:"Porque Dios, que mandó que de las tinieblas resplandeciese la luz, es el que resplandeció en nuestros corazones, para iluminación del conocimiento de la gloria de Dios en la faz de Jesucristo."}], comment:{author:"Síntesis basada en John Walton · Genesis (NIVAC)",text:"El caos tohu va-vohu no es pecado sino materia sin orden; el Espíritu \"merajefet\" (aletea, empolla como águila sobre el nido) comunica calor y vida. La creación es acto trinitario en germen: el Padre crea por su Palabra en el Espíritu. Pablo recoge la imagen: la luz que irrumpió entonces brilla hoy en el evangelio."} },
  { id:"gn3", x:540, y:80, cat:"at", title:"Haya luz: primer día", ref:"Gn 1:3-5", verses:[{ref:"Gn 1:3-4",text:"Y dijo Dios: Sea la luz; y fue la luz. Y vio Dios que la luz era buena; y separó Dios la luz de las tinieblas."}, {ref:"Is 60:1",text:"Levántate, resplandece; porque ha venido tu luz, y la gloria de Jehová ha nacido sobre ti."}, {ref:"2 Co 4:6",text:"Porque Dios, que mandó que de las tinieblas resplandeciese la luz, es el que resplandeció en nuestros corazones, para iluminación del conocimiento de la gloria de Dios en la faz de Jesucristo."}], comment:{author:"Síntesis basada en Bruce Waltke · Genesis: A Commentary",text:"La luz irrumpe por la palabra sin astros (que se crean el día cuarto): la creación desmonta el mito del sol como dios. Dios \"separa\" luz y tinieblas, marcando el orden cósmico que prefigura el orden moral. La luz primera anuncia la luz del evangelio que resplandece en Cristo (2 Co 4:6)."} },
  { id:"gn4", x:80, y:200, cat:"at", title:"Firmamento separa las aguas", ref:"Gn 1:6-8", verses:[{ref:"Gn 1:6-7",text:"Luego dijo Dios: Haya expansión en medio de las aguas, y separe las aguas de las aguas. E hizo Dios la expansión, y separó las aguas que estaban debajo de la expansión, de las aguas que estaban sobre la expansión. Y fue así."}, {ref:"Sal 148:4",text:"alabadle, cielos de los cielos, y las aguas que están sobre los cielos."}, {ref:"Col 1:16-17",text:"Porque en él fueron creadas todas las cosas, las que hay en los cielos y las que hay en la tierra, visibles e invisibles... y todas las cosas en él subsisten"}], comment:{author:"Síntesis basada en Nahum Sarna · Genesis (JPS)",text:"El \"raqía\" (firmamento) no es bóveda sólida mítica sino imagen cosmológica del antiguo Oriente re-significada: Dios ordena el caos acuático. La separación de aguas es obra de dominio: Yahvé no combate a Tiamat, sólo habla. Cristo es el principio y el sostén de ese orden cósmico (Col 1)."} },
  { id:"gn5", x:310, y:200, cat:"at", title:"Tierra seca y vegetación", ref:"Gn 1:9-13", verses:[{ref:"Gn 1:11-12",text:"Después dijo Dios: Produzca la tierra hierba verde, hierba que dé semilla; árbol de fruto que dé fruto según su género, que su semilla esté en él, sobre la tierra. Y fue así."}, {ref:"Sal 65:9-10",text:"Visitas la tierra, y la riegas; En gran manera la enriqueces; Con el río de Dios, lleno de aguas, Preparas el grano de ellos, cuando así la dispones. Haces que se empapen sus surcos, Haces descender sus canales; La ablandas con lluvias, Bendices sus renuevos."}, {ref:"Mt 6:28-30",text:"Considerad los lirios del campo, cómo crecen: no trabajan ni hilan; pero os digo, que ni aun Salomón con toda su gloria se vistió así como uno de ellos."}], comment:{author:"Síntesis basada en Kenneth Mathews · Genesis 1-11:26 (NAC)",text:"La tierra \"produce\" por mandato divino: la creación coopera con su Creador. La vegetación con semilla anticipa el principio de vida que se multiplica, imagen del reino que crece (Mr 4). La bondad declarada sobre la materia funda una teología de la encarnación: lo creado es bueno, no maligno."} },
  { id:"gn6", x:540, y:200, cat:"at", title:"Lumbreras en el firmamento", ref:"Gn 1:14-19", verses:[{ref:"Gn 1:14",text:"Dijo luego Dios: Haya lumbreras en la expansión de los cielos para separar el día de la noche; y sirvan de señales para las estaciones, para días y años."}, {ref:"Sal 19:1-2",text:"Los cielos cuentan la gloria de Dios, y el firmamento anuncia la obra de sus manos. Un día emite palabra a otro día, y una noche a otra noche declara sabiduría."}, {ref:"Stg 1:17",text:"Toda buena dádiva y todo don perfecto desciende de lo alto, del Padre de las luces, en el cual no hay mudanza, ni sombra de variación."}], comment:{author:"Síntesis basada en John Sailhamer · Genesis (EBC)",text:"El sol y la luna son \"lumbreras\" sin nombre propio: el Génesis desmantela la astralatría babilónica. Los astros marcan tiempos litúrgicos: la creación habilita el calendario de la adoración. Santiago llama a Dios \"Padre de las luces\": el orden astronómico refleja al Creador inmutable."} },
  { id:"gn7", x:80, y:320, cat:"at", title:"Animales marinos y aves", ref:"Gn 1:20-23", verses:[{ref:"Gn 1:20-21",text:"Dijo Dios: Produzcan las aguas seres vivientes, y aves que vuelen sobre la tierra, en la abierta expansión de los cielos. Y creó Dios los grandes monstruos marinos, y todo ser viviente que se mueve, que las aguas produjeron según su género, y toda ave alada según su especie. Y vio Dios que era bueno."}, {ref:"Sal 104:25-26",text:"He allí el grande y anchuroso mar, En donde se mueven seres innumerables, Seres pequeños y grandes. Allí andan las naves; Allí este leviatán que hiciste para que jugase en él."}, {ref:"Mt 6:26",text:"Mirad las aves del cielo, que no siembran, ni siegan, ni recogen en graneros; y vuestro Padre celestial las alimenta. ¿No valéis vosotros mucho más que ellas?"}], comment:{author:"Síntesis basada en Derek Kidner · Genesis (TOTC)",text:"Los \"tanninim\" (monstruos marinos) no son rivales divinos sino criaturas de Dios: el texto polemiza contra los mitos ugaríticos. La bendición de fecundidad introduce el principio de vida que se desborda. Jesús remite a las aves para enseñar la providencia del Padre (Mt 6:26)."} },
  { id:"gn8", x:310, y:320, cat:"at", title:"Animales terrestres y hombre", ref:"Gn 1:24-27", verses:[{ref:"Gn 1:24",text:"Luego dijo Dios: Produzca la tierra seres vivientes según su género, bestias y serpientes y animales de la tierra según su especie. Y fue así."}, {ref:"Sal 8:6-8",text:"Le hiciste señorear sobre las obras de tus manos; Todo lo pusiste debajo de sus pies: Ovejas y bueyes, todo ello, y asimismo las bestias del campo, Las aves de los cielos y los peces del mar; Todo cuanto pasa por los senderos del mar."}, {ref:"1 Co 15:45",text:"Así también está escrito: Fue hecho el primer hombre Adán alma viviente; el postrer Adán, espíritu vivificante."}], comment:{author:"Síntesis basada en Victor Hamilton · Genesis 1-17 (NICOT)",text:"La tierra produce bestias \"según su género\": cada especie tiene su orden. El hombre coronará la creación pero no como especie más sino como imagen divina. Pablo contrastará al primer Adán (alma viviente) con el postrer Adán (Cristo, espíritu vivificante), fijando la tipología fundamental de la antropología bíblica."} },
  { id:"gn9", x:540, y:320, cat:"cristo", title:"Imagen de Dios y dominio", ref:"Gn 1:26-28", verses:[{ref:"Gn 1:26",text:"Entonces dijo Dios: Hagamos al hombre a nuestra imagen, conforme a nuestra semejanza; y señoree en los peces del mar, en las aves de los cielos, en las bestias, en toda la tierra, y en todo animal que se arrastra sobre la tierra."}, {ref:"Sal 8:5-6",text:"Le has hecho poco menor que los ángeles, y lo coronaste de gloria y de honra. Le hiciste señorear sobre las obras de tus manos; todo lo pusiste debajo de sus pies."}, {ref:"Col 1:15",text:"Él es la imagen del Dios invisible, el primogénito de toda creación."}], comment:{author:"Síntesis basada en Herman Bavinck · Reformed Dogmatics",text:"La imagen divina (tselem) funda la dignidad humana inalienable y el mandato cultural (dominio, no explotación). El plural \"hagamos\" sugiere pluralidad interna en Dios leída cristianamente como trinitaria. Cristo es la imagen perfecta (Col 1:15) que restaura en nosotros la imagen caída."} },
  { id:"gn10", x:1000, y:80, cat:"at", title:"Séptimo día: reposo de Dios", ref:"Gn 2:1-3", verses:[{ref:"Gn 2:2-3",text:"Y acabó Dios en el día séptimo la obra que hizo; y reposó el día séptimo de toda la obra que hizo. Y bendijo Dios al día séptimo, y lo santificó, porque en él reposó de toda la obra que había hecho en la creación."}, {ref:"Ex 20:11",text:"Porque en seis días hizo Jehová los cielos y la tierra, el mar, y todas las cosas que en ellos hay, y reposó en el séptimo día; por tanto, Jehová bendijo el día de reposo y lo santificó."}, {ref:"He 4:9-10",text:"Por tanto, queda un reposo para el pueblo de Dios. Porque el que ha entrado en su reposo, también ha reposado de sus obras, como Dios de las suyas."}], comment:{author:"Síntesis basada en Abraham Heschel · The Sabbath",text:"El reposo divino no es cansancio sino coronación: la creación llega a su telos en el séptimo día. Santificar el tiempo precede a santificar el espacio. El autor de Hebreos lee el sábado como imagen del reposo escatológico en Cristo, cumplido pero aún por consumar."} },
  { id:"gn11", x:1230, y:80, cat:"at", title:"Polvo y aliento de vida", ref:"Gn 2:7", verses:[{ref:"Gn 2:7",text:"Entonces Jehová Dios formó al hombre del polvo de la tierra, y sopló en su nariz aliento de vida, y fue el hombre un ser viviente."}, {ref:"Sal 103:14",text:"Porque él conoce nuestra condición; se acuerda de que somos polvo."}, {ref:"1 Co 15:47-49",text:"El primer hombre es de la tierra, terrenal; el segundo hombre, que es el Señor, es del cielo. Cual el terrenal, tales también los terrenales; y cual el celestial, tales también los celestiales."}], comment:{author:"Síntesis basada en Dietrich Bonhoeffer · Creación y caída",text:"El hombre es polvo animado por el soplo divino: humildad ontológica y dignidad teológica a la vez. Dios no crea al hombre desde fuera sino que se acerca y respira sobre él. Pablo contrasta al primer Adán (terrenal) con Cristo (celestial): la Encarnación rescata al polvo."} },
  { id:"gn12", x:1460, y:80, cat:"at", title:"Edén, árbol y mandato", ref:"Gn 2:15-17", verses:[{ref:"Gn 2:16-17",text:"Y mandó Jehová Dios al hombre, diciendo: De todo árbol del huerto podrás comer, mas del árbol de la ciencia del bien y del mal no comerás; porque el día que de él comieres, ciertamente morirás."}, {ref:"Dt 30:15-16",text:"Mira, yo he puesto delante de ti hoy la vida y el bien, la muerte y el mal; porque yo te mando hoy que ames a Jehová tu Dios, que andes en sus caminos, y guardes sus mandamientos, sus estatutos y sus decretos, para que vivas y seas multiplicado, y Jehová tu Dios te bendiga en la tierra a la cual entras para tomar posesión de ella."}, {ref:"Ro 5:13-14",text:"Pues antes de la ley, había pecado en el mundo; pero donde no hay ley, no se inculpa de pecado. No obstante, reinó la muerte desde Adán hasta Moisés, aun en los que no pecaron a la manera de la transgresión de Adán, el cual es figura del que había de venir."}], comment:{author:"Síntesis basada en Gerhard von Rad · Genesis (OTL)",text:"El mandato del Edén abre la posibilidad de la obediencia libre: sin palabra divina, el hombre no es sujeto moral. La libertad humana se ejerce como confianza en la palabra del Creador. Pablo ve en Adán figura (typos) de Cristo: la desobediencia del primero se resuelve en la obediencia del segundo (Ro 5)."} },
  { id:"gn13", x:1000, y:200, cat:"at", title:"No es buena la soledad", ref:"Gn 2:18-24", verses:[{ref:"Gn 2:18",text:"Y dijo Jehová Dios: No es bueno que el hombre esté solo; le haré ayuda idónea para él."}, {ref:"Pr 18:22",text:"El que halla esposa halla el bien, y alcanza la benevolencia de Jehová."}, {ref:"Ef 5:31-32",text:"Por esto dejará el hombre a su padre y a su madre, y se unirá a su mujer, y los dos serán una sola carne. Grande es este misterio; mas yo digo esto respecto de Cristo y de la iglesia."}], comment:{author:"Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",text:"El \"no es bueno\" introduce la única disonancia en la creación: el hombre necesita alteridad para ser plenamente humano. La \"ezer kenegdó\" (ayuda idónea) no es subordinada sino par complementario. Pablo eleva el matrimonio a misterio cristológico: Cristo y la iglesia (Ef 5)."} },
  { id:"gn14", x:1230, y:200, cat:"at", title:"La serpiente tuerce la palabra", ref:"Gn 3:1-5", verses:[{ref:"Gn 3:1",text:"Pero la serpiente era astuta, más que todos los animales del campo que Jehová Dios había hecho, la cual dijo a la mujer: ¿Conque Dios os ha dicho: No comáis de todo árbol del huerto?"}, {ref:"2 Co 11:3",text:"Pero temo que como la serpiente con su astucia engañó a Eva, vuestros sentidos sean de alguna manera extraviados de la sincera fidelidad a Cristo."}, {ref:"Ap 12:9",text:"Y fue lanzado fuera el gran dragón, la serpiente antigua, que se llama diablo y Satanás, el cual engaña al mundo entero; fue arrojado a la tierra, y sus ángeles fueron arrojados con él."}], comment:{author:"Síntesis basada en Claus Westermann · Genesis 1-11 (CC)",text:"La serpiente no niega la palabra divina sino que la tuerce: \"¿conque Dios os ha dicho?\" planta la duda sobre la bondad del Creador. El ataque es hermenéutico antes que moral. Apocalipsis identifica a la serpiente con Satanás, figura del engañador escatológico que cae derrotado por el Cordero."} },
  { id:"gn15", x:1460, y:200, cat:"at", title:"Caída: fruta y vergüenza", ref:"Gn 3:6-8", verses:[{ref:"Gn 3:6-7",text:"Y vio la mujer que el árbol era bueno para comer, y que era agradable a los ojos, y árbol codiciable para alcanzar la sabiduría; y tomó de su fruto, y comió; y dio también a su marido, el cual comió así como ella. Entonces fueron abiertos los ojos de ambos, y conocieron que estaban desnudos; entonces cosieron hojas de higuera, y se hicieron delantales."}, {ref:"1 Jn 2:16",text:"Porque todo lo que hay en el mundo, los deseos de la carne, los deseos de los ojos, y la vanagloria de la vida, no proviene del Padre, sino del mundo."}, {ref:"Ro 5:12",text:"Por tanto, como el pecado entró en el mundo por un hombre, y por el pecado la muerte, así la muerte pasó a todos los hombres, por cuanto todos pecaron."}], comment:{author:"Síntesis basada en John Currid · Genesis (EPSC)",text:"La triple concupiscencia (bueno para comer, agradable a los ojos, codiciable para sabiduría) prefigura 1 Juan 2:16. La vergüenza y el escondite son síntomas de la ruptura vertical y horizontal. Pablo diagnosticará: por un hombre entró el pecado y la muerte se extendió a todos (Ro 5:12)."} },
  { id:"gn16", x:1000, y:320, cat:"cristo", title:"Protoevangelio: simiente mujer", ref:"Gn 3:15", verses:[{ref:"Gn 3:15",text:"Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; esta te herirá en la cabeza, y tú le herirás en el calcañar."}, {ref:"Is 7:14",text:"Por tanto, el Señor mismo os dará señal: He aquí que la virgen concebirá, y dará a luz un hijo, y llamará su nombre Emanuel."}, {ref:"Ga 4:4",text:"Pero cuando vino el cumplimiento del tiempo, Dios envió a su Hijo, nacido de mujer y nacido bajo la ley."}], comment:{author:"Síntesis basada en Agustín de Hipona · La ciudad de Dios",text:"El protoevangelio es la primera promesa de redención: la simiente de la mujer herirá la cabeza de la serpiente. La enemistad no es natural sino puesta por Dios: la gracia abre el conflicto que terminará en victoria. La tradición ve aquí el primer anuncio de Cristo nacido de mujer (Ga 4:4), vencedor del maligno en la cruz."} },
  { id:"gn17", x:1230, y:320, cat:"at", title:"Maldiciones y promesa", ref:"Gn 3:16-19", verses:[{ref:"Gn 3:19",text:"Con el sudor de tu rostro comerás el pan hasta que vuelvas a la tierra, porque de ella fuiste tomado; pues polvo eres, y al polvo volverás."}, {ref:"Ro 8:20-21",text:"Porque la creación fue sujetada a vanidad, no por su propia voluntad, sino por causa del que la sujetó en esperanza; porque también la creación misma será libertada de la esclavitud de corrupción, a la libertad gloriosa de los hijos de Dios."}, {ref:"Ap 22:3",text:"Y no habrá más maldición; y el trono de Dios y del Cordero estará en ella, y sus siervos le servirán."}], comment:{author:"Síntesis basada en Tremper Longman · Reading Genesis",text:"Las maldiciones no son venganza sino diagnóstico del desorden cósmico que el pecado introduce: dolor, dominio pervertido, sudor y muerte. La promesa de redención implica la liberación de la creación entera (Ro 8). Apocalipsis 22 cierra el canon anunciando el fin de toda maldición."} },
  { id:"gn18", x:1460, y:320, cat:"at", title:"Caín y Abel: la sangre clama", ref:"Gn 4:1-10", verses:[{ref:"Gn 4:7",text:"Si bien hicieres, ¿no serás enaltecido? y si no hicieres bien, el pecado está a la puerta; con todo esto, a ti será su deseo, y tú te enseñorearás de él."}, {ref:"He 11:4",text:"Por la fe Abel ofreció a Dios más excelente sacrificio que Caín, por lo cual alcanzó testimonio de que era justo, dando Dios testimonio de sus ofrendas; y muerto, aún habla por ella."}, {ref:"1 Jn 3:12",text:"No como Caín, que era del maligno, y mató a su hermano. ¿Y por qué causa le mató? Porque sus obras eran malas, y las de su hermano justas."}], comment:{author:"Síntesis basada en Juan Crisóstomo · Homilías sobre Génesis",text:"El pecado está \"a la puerta\" como fiera agazapada: el Creador advierte antes de que la culpa se consume. Abel, primer justo asesinado, se vuelve tipo de Cristo cuya sangre habla mejor que la de Abel (He 12:24). La primera fraternidad humana termina en fratricidio, revelando el abismo del corazón caído."} },
  { id:"gn19", x:1920, y:80, cat:"at", title:"Hijos de Dios, hijas de hombre", ref:"Gn 6:1-4", verses:[{ref:"Gn 6:2",text:"Que viendo los hijos de Dios que las hijas de los hombres eran hermosas, tomaron para sí mujeres, escogiendo entre todas."}, {ref:"Jd 6-7",text:"Y a los ángeles que no guardaron su dignidad, sino que abandonaron su propia morada, los ha guardado bajo oscuridad, en prisiones eternas, para el juicio del gran día; como Sodoma y Gomorra y las ciudades vecinas."}, {ref:"Mt 22:30",text:"Porque en la resurrección ni se casarán ni se darán en casamiento, sino serán como los ángeles de Dios en el cielo."}], comment:{author:"Síntesis basada en Meredith Kline · Kingdom Prologue",text:"El texto es notoriamente oscuro: la línea de Set cruzándose con la de Caín o ángeles rebeldes. Judas vincula el pasaje con ángeles caídos, subrayando la dimensión cósmica del mal. Sea cual sea la lectura, el punto teológico es claro: la mezcla perversa desencadena el juicio del diluvio."} },
  { id:"gn20", x:2150, y:80, cat:"at", title:"Maldad humana, dolor de Dios", ref:"Gn 6:5-7", verses:[{ref:"Gn 6:5-6",text:"Y vio Jehová que la maldad de los hombres era mucha en la tierra, y que todo designio de los pensamientos del corazón de ellos era de continuo solamente el mal. Y se arrepintió Jehová de haber hecho hombre en la tierra, y le dolió en su corazón."}, {ref:"Sal 14:2-3",text:"Jehová miró desde los cielos sobre los hijos de los hombres, Para ver si había algún entendido, Que buscara a Dios. Todos se desviaron, a una se han corrompido; No hay quien haga lo bueno, no hay ni siquiera uno."}, {ref:"Ro 3:10-12",text:"Como está escrito: No hay justo, ni aun uno; no hay quien entienda, no hay quien busque a Dios."}], comment:{author:"Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",text:"El \"arrepentimiento\" divino no es mutación de propósito sino lenguaje antropopático: el dolor de Dios expresa su santidad herida. El diagnóstico de la maldad universal prepara el veredicto paulino (Ro 3). La degradación es total: mente, afecto y acción pervertidos de continuo."} },
  { id:"gn21", x:2380, y:80, cat:"at", title:"Noé halla gracia ante Dios", ref:"Gn 6:8-9", verses:[{ref:"Gn 6:8-9",text:"Pero Noé halló gracia ante los ojos de Jehová. Estas son las generaciones de Noé: Noé, varón justo, era perfecto en sus generaciones; con Dios caminó Noé."}, {ref:"Ez 14:14",text:"si estuviesen en medio de ella estos tres varones, Noé, Daniel y Job, ellos por su justicia librarían únicamente sus propias vidas, dice Jehová el Señor."}, {ref:"He 11:7",text:"Por la fe Noé, cuando fue advertido por Dios acerca de cosas que aún no se veían, con temor preparó el arca en que su casa se salvase; y por esa fe condenó al mundo, y fue hecho heredero de la justicia que viene por la fe."}], comment:{author:"Síntesis basada en Derek Kidner · Genesis (TOTC)",text:"Noé no se salva por mérito: \"halló gracia\" precede a \"varón justo\". La justicia es fruto de la gracia, no causa. Ezequiel lo cuenta entre los tres justos intercesores. Hebreos 11 lo inscribe en la galería de la fe: el arca es predicación en madera, anticipo del bautismo (1 P 3:21)."} },
  { id:"gn22", x:1920, y:200, cat:"at", title:"Arca de madera resinosa", ref:"Gn 6:14-16", verses:[{ref:"Gn 6:14",text:"Hazte un arca de madera de gofer; harás aposentos en el arca, y la calafatearás con brea por dentro y por fuera."}, {ref:"Is 54:9-10",text:"Porque esto me será como en los días de Noé, cuando juré que nunca más las aguas de Noé pasarían sobre la tierra; así he jurado que no me enojaré contra ti, ni te reñiré. Porque los montes se moverán, y los collados temblarán, pero no se apartará de ti mi misericordia, ni el pacto de mi paz se quebrantará, dijo Jehová, el que tiene misericordia de ti."}, {ref:"1 P 3:20-21",text:"los que en otro tiempo desobedecieron, cuando una vez esperaba la paciencia de Dios en los días de Noé, mientras se preparaba el arca, en la cual pocas personas, es decir, ocho, fueron salvadas por agua. El bautismo que corresponde a esto ahora nos salva (no quitando las inmundicias de la carne, sino como la aspiración de una buena conciencia hacia Dios) por la resurrección de Jesucristo,"}], comment:{author:"Síntesis basada en John Walton · Genesis (NIVAC)",text:"El arca es refugio, no nave: no tiene timón porque Dios gobierna. Las dimensiones reflejan proporciones del templo: espacio sagrado para preservar la vida. Pedro lee tipológicamente el agua del diluvio como figura del bautismo que nos salva por la resurrección de Cristo."} },
  { id:"gn23", x:2150, y:200, cat:"pacto", title:"Pacto con Noé: entra al arca", ref:"Gn 6:17-22", verses:[{ref:"Gn 6:18",text:"Mas estableceré mi pacto contigo, y entrarás en el arca tú, tus hijos, tu mujer, y las mujeres de tus hijos contigo."}, {ref:"Is 54:9",text:"Porque esto me será como en los días de Noé, cuando juré que nunca más las aguas de Noé pasarían sobre la tierra; así he jurado que no me enojaré contra ti, ni te reñiré."}, {ref:"He 11:7",text:"Por la fe Noé, cuando fue advertido por Dios acerca de cosas que aún no se veían, con temor preparó el arca en que su casa se salvase; y por esa fe condenó al mundo, y fue hecho heredero de la justicia que viene por la fe."}], comment:{author:"Síntesis basada en O. Palmer Robertson · Christ of the Covenants",text:"El primer \"berit\" explícito de la Escritura es con Noé: gracia antes que ley. El pacto preserva a la creación del exterminio total. La familia de Noé (ocho personas) se vuelve germen de la nueva humanidad. La fe obedece anticipándose a lo que aún no se ve (He 11)."} },
  { id:"gn24", x:2380, y:200, cat:"at", title:"Diluvio cubre la tierra", ref:"Gn 7:17-24", verses:[{ref:"Gn 7:19-20",text:"Y las aguas subieron mucho sobre la tierra; y todos los montes altos que había debajo de todos los cielos, fueron cubiertos. Quince codos más alto subieron las aguas, después que fueron cubiertos los montes."}, {ref:"2 P 3:6-7",text:"por lo cual el mundo de entonces pereció anegado en agua; pero los cielos y la tierra que existen ahora, están reservados por la misma palabra, guardados para el fuego en el día del juicio y de la perdición de los hombres impíos."}, {ref:"Mt 24:38-39",text:"Porque como en los días antes del diluvio estaban comiendo y bebiendo, casándose y dando en casamiento, hasta el día en que Noé entró en el arca, y no entendieron hasta que vino el diluvio y se los llevó a todos, así será también la venida del Hijo del Hombre."}], comment:{author:"Síntesis basada en Kenneth Mathews · Genesis 1-11:26 (NAC)",text:"El diluvio es juicio cósmico y nuevo comienzo: la creación vuelve al caos acuático del 1:2 para renacer. La universalidad del juicio es proporcional a la universalidad del pecado. Jesús toma el diluvio como paradigma de la repentina venida del Hijo del Hombre (Mt 24)."} },
  { id:"gn25", x:1920, y:320, cat:"at", title:"Dios se acuerda de Noé", ref:"Gn 8:1-5", verses:[{ref:"Gn 8:1",text:"Y se acordó Dios de Noé, y de todos los animales, y de todas las bestias que estaban con él en el arca; e hizo pasar Dios un viento sobre la tierra, y disminuyeron las aguas."}, {ref:"Sal 25:6-7",text:"Acuérdate, oh Jehová, de tus piedades y de tus misericordias, Que son perpetuas. De los pecados de mi juventud, y de mis rebeliones, no te acuerdes; Conforme a tu misericordia acuérdate de mí, Por tu bondad, oh Jehová."}, {ref:"Lc 23:42",text:"Y dijo a Jesús: Acuérdate de mí cuando vengas en tu reino."}], comment:{author:"Síntesis basada en Bruce Waltke · Genesis: A Commentary",text:"\"Dios se acordó\" no es recuerdo tras olvido sino acción fiel a su pacto. El viento (ruaj) sobre las aguas hace eco del Espíritu del 1:2: nueva creación. El recuerdo divino es categoría soteriológica: en la cruz, el buen ladrón pide ser recordado (Lc 23)."} },
  { id:"gn26", x:2150, y:320, cat:"pacto", title:"Pacto arcoíris: no más diluvio", ref:"Gn 9:8-17", verses:[{ref:"Gn 9:11",text:"Estableceré mi pacto con vosotros, y no exterminaré ya más toda carne con aguas de diluvio, ni habrá más diluvio para destruir la tierra."}, {ref:"Is 54:9-10",text:"Porque esto me será como en los días de Noé, cuando juré que nunca más las aguas de Noé pasarían sobre la tierra; así he jurado que no me enojaré contra ti, ni te reñiré. Porque los montes se moverán, y los collados temblarán, pero no se apartará de ti mi misericordia, ni el pacto de mi paz se quebrantará, dijo Jehová, el que tiene misericordia de ti."}, {ref:"Ap 4:3",text:"Y el aspecto del que estaba sentado era semejante a piedra de jaspe y de cornalina; y había alrededor del trono un arco iris, semejante en aspecto a la esmeralda."}], comment:{author:"Síntesis basada en O. Palmer Robertson · Christ of the Covenants",text:"El pacto noético es universal: abraza toda criatura viviente, sin distinción de pueblo. El arcoíris es \"arma\" divina colgada en el cielo: símbolo de guerra convertido en señal de paz. Apocalipsis 4 reutiliza el arcoíris alrededor del trono, declarando la fidelidad cósmica del Dios que juzgará y renovará."} },
  { id:"gn27", x:2380, y:320, cat:"at", title:"Embriaguez de Noé y Canaán", ref:"Gn 9:20-27", verses:[{ref:"Gn 9:25-26",text:"Y dijo: Maldito sea Canaán; siervo de siervos será a sus hermanos. Dijo más: Bendito por Jehová mi Dios sea Sem; y sea Canaán su siervo."}, {ref:"Sal 32:1-2",text:"Bienaventurado aquel cuya transgresión ha sido perdonada, y cubierto su pecado. Bienaventurado el hombre a quien Jehová no culpa de iniquidad, y en cuyo espíritu no hay engaño."}, {ref:"Ro 2:16",text:"en el día en que Dios juzgará por Jesucristo los secretos de los hombres, conforme a mi evangelio."}], comment:{author:"Síntesis basada en Gordon Wenham · Genesis 1-15 (WBC)",text:"El justo Noé cae, mostrando que el diluvio no extirpó el pecado del corazón. Cam expone, Sem cubre: la reacción ante la vergüenza revela el carácter. La maldición a Canaán prepara teológicamente la conquista, pero debe leerse con cautela histórica: la gracia cubre la desnudez, no la expone."} },
  { id:"gn28", x:80, y:600, cat:"at", title:"Tabla de naciones: hijos Jafet", ref:"Gn 10:1-5", verses:[{ref:"Gn 10:1",text:"Estas son las generaciones de los hijos de Noé, Sem, Cam y Jafet, a quienes nacieron hijos después del diluvio."}, {ref:"Sal 2:8",text:"Pídeme, y te daré por herencia las naciones, y como posesión tuya los confines de la tierra."}, {ref:"Hch 17:26",text:"Y de una sangre ha hecho todo el linaje de los hombres, para que habiten sobre toda la faz de la tierra; y les ha prefijado el orden de los tiempos, y los límites de su habitación."}], comment:{author:"Síntesis basada en Stephen Dempster · Dominion and Dynasty",text:"La tabla de naciones es única en el antiguo Oriente: ningún texto enumera pueblos como hermanos de un mismo tronco. La unidad del género humano precede a la división de Babel. Pablo en el Areópago recoge esta teología: de una sangre hizo Dios a todos los pueblos (Hch 17)."} },
  { id:"gn29", x:310, y:600, cat:"at", title:"Cam y Cus, Nimrod", ref:"Gn 10:6-12", verses:[{ref:"Gn 10:8-9",text:"Y Cus engendró a Nimrod, quien llegó a ser el primer poderoso en la tierra. Este fue vigoroso cazador delante de Jehová; por lo cual se dice: Así como Nimrod, vigoroso cazador delante de Jehová."}, {ref:"Mi 5:6",text:"y devastarán la tierra de Asiria a espada, y con sus espadas la tierra de Nimrod; y nos librará del asirio, cuando viniere contra nuestra tierra y hollare nuestros confines."}, {ref:"Ap 18:2",text:"Ha caído, ha caído la gran Babilonia, y se ha hecho habitación de demonios y guarida de todo espíritu inmundo."}], comment:{author:"Síntesis basada en Kenneth Mathews · Genesis 1-11:26 (NAC)",text:"Nimrod funda Babel y Nínive: las dos ciudades que encarnarán la oposición imperial al pueblo de Dios. \"Poderoso cazador delante de Yahvé\" sugiere audacia violenta más que piedad. Miqueas y Apocalipsis cierran el arco profetizando la caída de los imperios nacidos en Nimrod."} },
  { id:"gn30", x:540, y:600, cat:"at", title:"Sem, padre de los hebreos", ref:"Gn 10:21-31", verses:[{ref:"Gn 10:21",text:"También le nacieron hijos a Sem, padre de todos los hijos de Heber, y hermano mayor de Jafet."}, {ref:"Lc 3:36",text:"hijo de Cainán, hijo de Arfaxad, hijo de Sem, hijo de Noé, hijo de Lamec,"}, {ref:"He 7:14",text:"Porque manifiesto es que nuestro Señor vino de la tribu de Judá, de la cual nada habló Moisés tocante al sacerdocio."}], comment:{author:"Síntesis basada en John Sailhamer · Genesis (EBC)",text:"La línea de Sem se estrecha hacia Heber (los hebreos) y prepara la genealogía de Taré. La elección comienza a perfilarse: no por mérito sino por gracia. Lucas 3 remonta la genealogía de Jesús hasta Sem y Noé, mostrando que el Verbo encarnado asume toda la línea de la promesa."} },
  { id:"gn31", x:80, y:720, cat:"at", title:"Una lengua y un pueblo", ref:"Gn 11:1", verses:[{ref:"Gn 11:1",text:"Tenía entonces toda la tierra una sola lengua y unas mismas palabras."}, {ref:"Sal 19:14",text:"Sean gratos los dichos de mi boca y la meditación de mi corazón delante de ti, Oh Jehová, roca mía, y redentor mío."}, {ref:"Hch 2:6",text:"Y hecho este estruendo, se juntó la multitud; y estaban confusos, porque cada uno les oía hablar en su propia lengua."}], comment:{author:"Síntesis basada en James Hamilton · God's Glory in Salvation through Judgment",text:"La unidad lingüística original no es maldición sino don creado. El problema no es la lengua común sino su uso para la rebelión. Pentecostés invierte Babel no uniformando sino sanando: cada pueblo oye en su propia lengua el evangelio del Cordero."} },
  { id:"gn32", x:310, y:720, cat:"at", title:"Torre de Babel: hagamos nombre", ref:"Gn 11:3-4", verses:[{ref:"Gn 11:4",text:"Y dijeron: Vamos, edifiquémonos una ciudad y una torre, cuya cúspide llegue al cielo; y hagámonos un nombre, por si fuéremos esparcidos sobre la faz de toda la tierra."}, {ref:"Is 14:13-14",text:"Tú que decías en tu corazón: Subiré al cielo; en lo alto, junto a las estrellas de Dios, levantaré mi trono... sobre las alturas de las nubes subiré, y seré semejante al Altísimo."}, {ref:"Hch 4:12",text:"Y en ningún otro hay salvación; porque no hay otro nombre bajo el cielo, dado a los hombres, en que podamos ser salvos."}], comment:{author:"Síntesis basada en Gerhard von Rad · Genesis (OTL)",text:"\"Hagámonos un nombre\" es el pecado fundacional de Babel: el hombre se busca a sí mismo en lugar de buscar a Dios. La torre al cielo repite el grito de lucero (Is 14). El nombre verdadero se recibe, no se fabrica: el Nombre sobre todo nombre es donado en Jesús (Hch 4:12; Fil 2:9)."} },
  { id:"gn33", x:540, y:720, cat:"at", title:"Dios confunde las lenguas", ref:"Gn 11:5-7", verses:[{ref:"Gn 11:6-7",text:"Y dijo Jehová: He aquí el pueblo es uno, y todos estos tienen un solo lenguaje; y han comenzado la obra, y nada les hará desistir ahora de lo que han pensado hacer. Ahora, pues, descendamos, y confundamos allí su lengua, para que ninguno entienda el habla de su compañero."}, {ref:"Sal 2:4",text:"El que mora en los cielos se reirá; el Señor se burlará de ellos."}, {ref:"Hch 2:4",text:"Y fueron todos llenos del Espíritu Santo, y comenzaron a hablar en otras lenguas, según el Espíritu les daba que hablasen."}], comment:{author:"Síntesis basada en Claus Westermann · Genesis 1-11 (CC)",text:"La ironía es deliciosa: Dios \"desciende\" para ver la torre que pretendía alcanzar el cielo. La confusión de lenguas es juicio y misericordia: detiene la conspiración totalitaria. Pentecostés (Hch 2) no anula las lenguas sino que las redime para la alabanza."} },
  { id:"gn34", x:80, y:840, cat:"at", title:"Dispersión de los pueblos", ref:"Gn 11:8-9", verses:[{ref:"Gn 11:8-9",text:"Así los esparció Jehová desde allí sobre la faz de toda la tierra, y dejaron de edificar la ciudad. Por esto fue llamado el nombre de ella Babel, porque allí confundió Jehová el lenguaje de toda la tierra, y desde allí los esparció sobre la faz de toda la tierra."}, {ref:"Dt 32:8",text:"Cuando el Altísimo hizo heredar a las naciones, Cuando hizo dividir a los hijos de los hombres, Estableció los límites de los pueblos Según el número de los hijos de Israel."}, {ref:"Ap 7:9",text:"Después de esto miré, y he aquí una gran multitud, la cual nadie podía contar, de todas naciones y tribus y pueblos y lenguas, que estaban delante del trono y en la presencia del Cordero, vestidos de ropas blancas, y con palmas en las manos;"}], comment:{author:"Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",text:"Babel significa \"puerta de Dios\" en babilonio, pero el texto juega con \"balal\" (confundir). La dispersión cumple paradójicamente el mandato creacional de llenar la tierra. Apocalipsis 7 muestra el cumplimiento escatológico: toda lengua alaba al Cordero, Babel redimida en Pentecostés."} },
  { id:"gn35", x:310, y:840, cat:"at", title:"Genealogía de Taré a Abram", ref:"Gn 11:27-32", verses:[{ref:"Gn 11:31-32",text:"Y tomó Taré a Abram su hijo, y a Lot hijo de Harán, hijo de su hijo, y a Sarai su nuera, mujer de Abram su hijo, y salió con ellos de Ur de los caldeos, para ir a la tierra de Canaán; y vinieron hasta Harán, y se quedaron allí. Y fueron los días de Taré doscientos cinco años; y murió Taré en Harán."}, {ref:"Jos 24:2",text:"Y dijo Josué a todo el pueblo: Así dice Jehová, Dios de Israel: Vuestros padres habitaron antiguamente al otro lado del río, esto es, Taré, padre de Abraham y de Nacor; y servían a dioses extraños."}, {ref:"Hch 7:2-4",text:"Y él dijo: Varones hermanos y padres, oíd: El Dios de la gloria apareció a nuestro padre Abraham, estando en Mesopotamia, antes que morase en Harán, y le dijo: Sal de tu tierra y de tu parentela, y ven a la tierra que yo te mostraré. Entonces salió de la tierra de los caldeos y habitó en Harán; y de allí, muerto su padre, Dios le trasladó a esta tierra, en la cual vosotros habitáis ahora."}], comment:{author:"Síntesis basada en Nahum Sarna · Genesis (JPS)",text:"La genealogía de Taré reduce el foco de la humanidad a una familia: la elección se precisa. Josué 24 confiesa que Taré servía a dioses ajenos: Abraham es llamado desde el paganismo. Esteban en Hch 7 subraya que el llamado ocurrió en Ur antes que en Harán, mostrando la iniciativa divina."} },
  { id:"gn36", x:540, y:840, cat:"pacto", title:"Llamado: vete de tu tierra", ref:"Gn 12:1-3", verses:[{ref:"Gn 12:2-3",text:"Y haré de ti una nación grande, y te bendeciré, y engrandeceré tu nombre, y serás bendición. Bendeciré a los que te bendijeren, y a los que te maldijeren maldeciré; y serán benditas en ti todas las familias de la tierra."}, {ref:"Is 51:2",text:"Mirad a Abraham vuestro padre, y a Sara que os dio a luz; porque cuando no era más que uno solo lo llamé, y lo bendije y lo multipliqué."}, {ref:"Hch 3:25",text:"Vosotros sois los hijos de los profetas, y del pacto que Dios hizo con nuestros padres, diciendo a Abraham: En tu simiente serán benditas todas las familias de la tierra."}], comment:{author:"Síntesis basada en Bruce Waltke · Genesis: A Commentary",text:"El llamado abrahámico es contraoferta a Babel: en lugar de \"hagámonos un nombre\", Dios promete \"engrandeceré tu nombre\". La bendición a las naciones universaliza el pacto. Pedro en Hch 3 aplica la promesa a la predicación del Cristo resucitado: la simiente es Cristo (Ga 3:16)."} },
  { id:"gn37", x:1000, y:600, cat:"at", title:"Abram obedece a los 75 años", ref:"Gn 12:4-5", verses:[{ref:"Gn 12:4",text:"Y se fue Abram, como Jehová le dijo; y Lot fue con él. Y era Abram de edad de setenta y cinco años cuando salió de Harán."}, {ref:"He 11:8",text:"Por la fe Abraham, siendo llamado, obedeció para salir al lugar que había de recibir como herencia; y salió sin saber a dónde iba."}, {ref:"Ro 4:18",text:"Él creyó en esperanza contra esperanza, para llegar a ser padre de muchas gentes, conforme a lo que se le había dicho: Así será tu descendencia."}], comment:{author:"Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",text:"La obediencia de Abraham es prototipo de la fe que se fía de la palabra antes de ver el cumplimiento. A los 75 años emprende el éxodo personal que prefigura el éxodo nacional. Hebreos 11 lo enlista como padre de los peregrinos: sale sin saber a dónde, porque conoce a Quien lo llama."} },
  { id:"gn38", x:1230, y:600, cat:"at", title:"Promesa de la tierra y altar", ref:"Gn 12:6-7", verses:[{ref:"Gn 12:7",text:"Y apareció Jehová a Abram, y le dijo: A tu descendencia daré esta tierra. Y edificó allí un altar a Jehová, quien le había aparecido."}, {ref:"Sal 105:9-11",text:"La cual concertó con Abraham, y de su juramento a Isaac. La estableció a Jacob por decreto, A Israel por pacto sempiterno, Diciendo: A ti te daré la tierra de Canaán Como porción de vuestra heredad."}, {ref:"Hch 7:5",text:"Y no le dio herencia en ella, ni aun para asentar un pie; pero le prometió que se la daría en posesión, y a su descendencia después de él, cuando él aún no tenía hijo."}], comment:{author:"Síntesis basada en John Walton · Genesis (NIVAC)",text:"La promesa de la tierra es núcleo del pacto: heredad que Abraham no poseyó pero que vio con los ojos de la fe. El altar es respuesta de adoración antes de tener la posesión. Esteban (Hch 7) subraya la paradoja: Abraham recibió la promesa sin la heredad, viviendo de la esperanza."} },
  { id:"gn39", x:1460, y:600, cat:"at", title:"Desciende a Egipto y mentira", ref:"Gn 12:10-13", verses:[{ref:"Gn 12:10",text:"Hubo entonces hambre en la tierra, y descendió Abram a Egipto para morar allá; porque era grande el hambre en la tierra."}, {ref:"Sal 105:13-15",text:"Y andaban de nación en nación, De un reino a otro pueblo, No consintió que nadie los agraviase, y por causa de ellos castigó a los reyes. No toquéis, dijo, a mis ungidos, Ni hagáis mal a mis profetas."}, {ref:"1 P 2:11-12",text:"Amados, yo os ruego como a extranjeros y peregrinos, que os abstengáis de los deseos carnales que batallan contra el alma, manteniendo buena vuestra manera de vivir entre los gentiles."}], comment:{author:"Síntesis basada en Derek Kidner · Genesis (TOTC)",text:"Abraham desconfía bajo presión: la mentira sobre Sara revela que el patriarca no es superhombre. El justo vive por fe pero también tropieza. Dios sin embargo protege a Sara y al pacto: la fidelidad divina no depende del mérito del patriarca. Pedro aprende de estos patriarcas la peregrinación fiel."} },
  { id:"gn40", x:1000, y:720, cat:"at", title:"Abram y Lot se separan", ref:"Gn 13:8-12", verses:[{ref:"Gn 13:8-9",text:"Entonces Abram dijo a Lot: No haya ahora altercado entre nosotros dos, entre mis pastores y los tuyos, porque somos hermanos. ¿No está toda la tierra delante de ti? Yo te ruego que te apartes de mí. Si fueres a la mano izquierda, yo iré a la derecha; y si tú a la derecha, yo iré a la izquierda."}, {ref:"Pr 15:18",text:"El hombre iracundo promueve contiendas; Mas el que tarda en airarse apacigua la rencilla."}, {ref:"Ro 12:18",text:"Si es posible, en cuanto dependa de vosotros, estad en paz con todos los hombres."}], comment:{author:"Síntesis basada en Victor Hamilton · Genesis 1-17 (NICOT)",text:"Abraham cede por paz, dejando a Lot escoger la mejor tierra. La generosidad del patriarca contrasta con la codicia de Lot, que escoge el camino hacia Sodoma. La fe confía que Dios repartirá la herencia. Pablo recoge esta lógica: paz con todos en cuanto dependa de nosotros (Ro 12)."} },
  { id:"gn41", x:1230, y:720, cat:"pacto", title:"Promesa: tierra y descendencia", ref:"Gn 13:14-17", verses:[{ref:"Gn 13:15-16",text:"Porque toda la tierra que ves, la daré a ti y a tu descendencia para siempre. Y haré tu descendencia como el polvo de la tierra; que si alguno puede contar el polvo de la tierra, también tu descendencia será contada."}, {ref:"Sal 47:4",text:"Él nos elegirá nuestras heredades; La hermosura de Jacob, al cual amó. Selah"}, {ref:"Ro 4:13",text:"Porque no por la ley fue dada a Abraham o a su descendencia la promesa de que sería heredero del mundo, sino por la justicia de la fe."}], comment:{author:"Síntesis basada en Bruce Waltke · Genesis: A Commentary",text:"Tras la separación, Dios renueva la promesa con infinito cósmico: polvo de la tierra, heredad eterna. La descendencia incontable apunta a la multitud escatológica. Pablo universaliza la promesa: por la fe Abraham es heredero del mundo, no sólo de Canaán (Ro 4:13)."} },
  { id:"gn42", x:1460, y:720, cat:"cristo", title:"Melquisedec, rey de Salem", ref:"Gn 14:18-20", verses:[{ref:"Gn 14:18-20",text:"Entonces Melquisedec, rey de Salem y sacerdote del Dios Altísimo, sacó pan y vino; y le bendijo, diciendo: Bendito sea Abram del Dios Altísimo, creador de los cielos y de la tierra; y bendito sea el Dios Altísimo, que entregó tus enemigos en tu mano. Y le dio Abram los diezmos de todo."}, {ref:"Sal 110:4",text:"Juró Jehová, y no se arrepentirá: Tú eres sacerdote para siempre según el orden de Melquisedec."}, {ref:"He 7:1-3",text:"Porque este Melquisedec, rey de Salem, sacerdote del Dios Altísimo, que salió a recibir a Abraham que volvía de la derrota de los reyes, y le bendijo, a quien asimismo dio Abraham los diezmos de todo; cuyo nombre significa primeramente Rey de justicia, y también Rey de Salem, esto es, Rey de paz; sin padre, sin madre, sin genealogía; que ni tiene principio de días, ni fin de vida, sino hecho semejante al Hijo de Dios, permanece sacerdote para siempre."}], comment:{author:"Síntesis basada en Geerhardus Vos · Biblical Theology",text:"Melquisedec aparece sin genealogía, rey de justicia y de paz, sacerdote del Altísimo: tipo del sacerdocio real del Mesías. El Salmo 110 lo retoma para anunciar al Cristo. Hebreos 7 lo desarrolla exhaustivamente: Cristo, sacerdote eterno \"según el orden de Melquisedec\", supera al sacerdocio levítico."} },
  { id:"gn43", x:1000, y:840, cat:"at", title:"Simiente propia y heredero", ref:"Gn 15:1-5", verses:[{ref:"Gn 15:4-5",text:"Luego vino a él palabra de Jehová, diciendo: No te heredará este, sino un hijo tuyo será el que te heredará. Y lo llevó fuera, y le dijo: Mira ahora los cielos, y cuenta las estrellas, si las puedes contar. Y le dijo: Así será tu descendencia."}, {ref:"Sal 147:4-5",text:"Él cuenta el número de las estrellas; A todas ellas llama por sus nombres. Grande es el Señor nuestro, y de mucho poder; y su entendimiento es infinito."}, {ref:"Ro 4:19-21",text:"Y no se debilitó en la fe al considerar su cuerpo, que estaba ya como muerto (siendo de casi cien años), o la esterilidad de la matriz de Sara. Tampoco dudó, por incredulidad, de la promesa de Dios, sino que se fortaleció en fe, dando gloria a Dios."}], comment:{author:"Síntesis basada en John Sailhamer · Genesis (EBC)",text:"La promesa se precisa: el heredero no será Eliezer sino un hijo propio. Las estrellas son signo visible de la descendencia incontable. Pablo en Romanos 4 medita este pasaje como paradigma de la fe que no mira la circunstancia sino al Dios que da vida a los muertos."} },
  { id:"gn44", x:1230, y:840, cat:"at", title:"Abram creyó y le fue justicia", ref:"Gn 15:6", verses:[{ref:"Gn 15:6",text:"Y creyó a Jehová, y le fue contado por justicia."}, {ref:"Sal 106:31",text:"Y le fue contado por justicia de generación en generación para siempre."}, {ref:"Ro 4:3",text:"Porque ¿qué dice la Escritura? Creyó Abraham a Dios, y le fue contado por justicia."}], comment:{author:"Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",text:"Génesis 15:6 es el versículo paulino por excelencia: la justificación por la fe sola se ancla aquí. Abraham no obra, sino que confía; Dios le imputa justicia. Romanos 4, Gálatas 3 y Santiago 2 convergen: la fe verdadera, antes que la ley, es fundamento de la relación con Dios."} },
  { id:"gn45", x:1460, y:840, cat:"at", title:"Agar huye; el Dios que ve", ref:"Gn 16:7-13", verses:[{ref:"Gn 16:13",text:"Entonces llamó el nombre de Jehová que con ella hablaba: Tú eres Dios que ve; porque dijo: ¿No he visto también aquí al que me ve?"}, {ref:"Sal 139:1-3",text:"Oh Jehová, tú me has examinado y conocido. Tú has conocido mi sentarme y mi levantarme; Has entendido desde lejos mis pensamientos. Has escudriñado mi andar y mi reposo, y todos mis caminos te son conocidos."}, {ref:"Ga 4:28-29",text:"Así que, hermanos, nosotros, como Isaac, somos hijos de la promesa. Pero como entonces el que había nacido según la carne perseguía al que había nacido según el Espíritu, así también ahora."}], comment:{author:"Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",text:"Agar, la extranjera despreciada, encuentra a Dios en el desierto: \"El Roi\", el Dios que ve. La teofanía a la esclava anticipa el evangelio a los marginados. Pablo en Gálatas 4 contrastará a Agar (ley, esclavitud) con Sara (promesa, libertad), leyendo alegóricamente la historia como parábola del pacto."} },
  { id:"gn46", x:1920, y:600, cat:"pacto", title:"Pacto de circuncisión", ref:"Gn 17:1-8", verses:[{ref:"Gn 17:5-7",text:"Y no se llamará más tu nombre Abram, sino que será tu nombre Abraham, porque te he puesto por padre de muchedumbre de gentes. Y te multiplicaré en gran manera, y haré naciones de ti, y reyes saldrán de ti. Y estableceré mi pacto entre mí y ti, y tu descendencia después de ti en sus generaciones, por pacto perpetuo, para ser tu Dios, y el de tu descendencia después de ti."}, {ref:"Jer 31:33",text:"Pero este es el pacto que haré con la casa de Israel después de aquellos días, dice Jehová: Daré mi ley en su mente, y la escribiré en su corazón; y yo seré a ellos por Dios, y ellos me serán por pueblo."}, {ref:"Ro 4:11",text:"Y recibió la circuncisión como señal, como sello de la justicia de la fe que tuvo estando aún incircunciso; para que fuese padre de todos los creyentes no circuncidados, a fin de que también a ellos la fe les sea contada por justicia;"}], comment:{author:"Síntesis basada en O. Palmer Robertson · Christ of the Covenants",text:"El cambio de nombre (Abram → Abraham) señala nueva identidad: padre de multitudes. La circuncisión es sello del pacto, no origen de la justicia (Ro 4:11). El pacto abrahámico es eterno y se cumple en el nuevo pacto (Jer 31), donde la circuncisión del corazón sustituye a la de la carne."} },
  { id:"gn47", x:2150, y:600, cat:"pacto", title:"Sara: reina de naciones", ref:"Gn 17:15-17", verses:[{ref:"Gn 17:15-16",text:"Dijo también Dios a Abraham: A Sarai tu mujer no la llamarás Sarai, mas Sara será su nombre. Y la bendeciré, y también te daré de ella hijo; sí, la bendeciré, y vendrá a ser madre de naciones; reyes de pueblos vendrán de ella."}, {ref:"Is 54:1",text:"Regocíjate, oh estéril, la que no daba a luz; levanta canción y da voces de júbilo, la que nunca estuvo de parto; porque más son los hijos de la desamparada que los de la casada, ha dicho Jehová."}, {ref:"1 P 3:6",text:"como Sara obedecía a Abraham, llamándole señor; de la cual vosotras habéis venido a ser hijas, si hacéis el bien, sin temer ninguna amenaza."}], comment:{author:"Síntesis basada en Nahum Sarna · Genesis (JPS)",text:"Sarai se vuelve Sara, \"princesa\": la estéril será madre de naciones. La risa incrédula de Abraham (17:17) da nombre al hijo prometido. Isaías 54 recoge el motivo de la estéril que se vuelve fecunda, cum plido en la iglesia (Ga 4:27). Pedro presenta a Sara como modelo de fe obediente (1 P 3)."} },
  { id:"gn48", x:2380, y:600, cat:"at", title:"Tres visitantes y promesa", ref:"Gn 18:1-10", verses:[{ref:"Gn 18:10",text:"Entonces dijo: De cierto volveré a ti; y según el tiempo de la vida, he aquí que Sara tu mujer tendrá un hijo. Y Sara escuchaba a la puerta de la tienda, que estaba detrás de él."}, {ref:"Mal 3:1",text:"He aquí, yo envío mi mensajero, el cual preparará el camino delante de mí; y vendrá súbitamente a su templo el Señor a quien vosotros buscáis, y el ángel del pacto, a quien deseáis vosotros. He aquí viene, ha dicho Jehová de los ejércitos."}, {ref:"He 13:2",text:"No os olvidéis de la hospitalidad, porque por ella algunos, sin saberlo, hospedaron ángeles."}], comment:{author:"Síntesis basada en Gordon Wenham · Genesis 16-50 (WBC)",text:"Los tres visitantes (Yahvé y dos ángeles) permiten la primera teofanía explícita: la hospitalidad abre el camino a la promesa. La reaparición del hijo prometido sella la fidelidad divina. Hebreos 13 recuerda este episodio para exhortar a la hospitalidad, virtud que hospeda al Señor sin saberlo."} },
  { id:"gn49", x:1920, y:720, cat:"at", title:"Intercesión por Sodoma", ref:"Gn 18:22-33", verses:[{ref:"Gn 18:25",text:"Lejos de ti el hacer tal, que hagas morir al justo con el impío, y que sea el justo tratado como el impío; nunca tal hagas. El Juez de toda la tierra, ¿no ha de hacer lo que es justo?"}, {ref:"Sal 11:5-6",text:"Jehová prueba al justo; Pero al malo y al que ama la violencia, su alma los aborrece. Sobre los malos hará llover calamidades; Fuego, azufre y viento abrasador será la porción del cáliz de ellos."}, {ref:"Stg 5:16",text:"Confesaos vuestras ofensas unos a otros, y orad unos por otros, para que seáis sanados. La oración eficaz del justo puede mucho."}], comment:{author:"Síntesis basada en Abraham Kuyper · Pro Rege",text:"Abraham intercede con audacia teológica: el Juez de toda la tierra debe hacer lo justo. La intercesión desciende de cincuenta a diez justos: la misericordia se extiende. El pasaje funda la teología de la intercesión: el justo se acerca a Dios por otros, anticipo de Cristo como intercesor supremo."} },
  { id:"gn50", x:2150, y:720, cat:"at", title:"Destrucción de Sodoma", ref:"Gn 19:24-26", verses:[{ref:"Gn 19:24",text:"Entonces Jehová hizo llover sobre Sodoma y sobre Gomorra azufre y fuego de parte de Jehová desde los cielos;"}, {ref:"Jer 23:14",text:"Y en los profetas de Jerusalén he visto torpezas; cometían adulterios, y andaban en mentiras, y fortalecían las manos de los malos, para que ninguno se convirtiese de su maldad; me fueron todos ellos como Sodoma, y sus moradores como Gomorra."}, {ref:"2 P 2:6",text:"y si condenó por destrucción a las ciudades de Sodoma y de Gomorra, reduciéndolas a ceniza y poniéndolas de ejemplo a los que habían de vivir impíamente."}], comment:{author:"Síntesis basada en Derek Kidner · Genesis (TOTC)",text:"El juicio de Sodoma es paradigma escatológico: el fuego del cielo prefigura el juicio final. La esposa de Lot, mirando atrás, se vuelve monumento de la nostalgia pecadora. Pedro y Judas citan Sodoma como advertencia: la gracia no garantiza perseverancia sin fe que se aparta del mal."} },
  { id:"gn51", x:2380, y:720, cat:"esperanza", title:"Nacimiento de Isaac: risa", ref:"Gn 21:1-3", verses:[{ref:"Gn 21:1-2",text:"Visitó Jehová a Sara, como había dicho, e hizo Jehová con Sara como había hablado. Y Sara concibió y dio a Abraham un hijo en su vejez, en el tiempo que Dios le había dicho."}, {ref:"Sal 113:9",text:"Él hace habitar en familia a la estéril, Que se goza en ser madre de hijos. Aleluya."}, {ref:"He 11:11-12",text:"Por la fe también la misma Sara, siendo estéril, recibió fuerza para concebir; y dio a luz aun fuera del tiempo de la edad, porque creyó que era fiel quien lo había prometido. Por lo cual también, de uno, y ese ya casi muerto, salieron como las estrellas del cielo en multitud, y como la arena innumerable que está a la orilla del mar."}], comment:{author:"Síntesis basada en Kenneth Mathews · Genesis 11:27-50:26 (NAC)",text:"El nacimiento de Isaac es cumplimiento literal: la risa de incredulidad (18:13) se vuelve risa de gozo (21:6). La estéril concibe por la visitación divina, modelo de la esperanza contra esperanza. Hebreos 11 enlista a Sara entre los héroes de la fe: la fidelidad de Dios sostiene la fe de la estéril."} },
  { id:"gn52", x:1920, y:840, cat:"cristo", title:"Prueba: ofrece a tu hijo Isaac", ref:"Gn 22:1-2", verses:[{ref:"Gn 22:2",text:"Y dijo: Toma ahora tu hijo, tu único, Isaac, a quien amas, y vete a tierra de Moriah, y ofrécelo allí en holocausto sobre uno de los montes que yo te diré."}, {ref:"Jn 3:16",text:"Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna."}, {ref:"Ro 8:32",text:"El que no escatimó ni a su propio Hijo, sino que lo entregó por todos nosotros, ¿cómo no nos dará también con él todas las cosas?"}], comment:{author:"Síntesis basada en Greg Beale · The Temple and the Church's Mission",text:"La akedá (atadura de Isaac) es la prueba suprema: Abraham debe entregar al hijo de la promesa. El \"único, amado\" prefigura el Padre que entrega al Hijo (Jn 3:16; Ro 8:32). Moria, donde Salomón edificará el templo (2 Cr 3:1), vincula el sacrificio, el templo y el Gólgota en una sola geografía redentora."} },
  { id:"gn53", x:2150, y:840, cat:"at", title:"Jehová proveerá: carnero", ref:"Gn 22:11-14", verses:[{ref:"Gn 22:13-14",text:"Entonces alzó Abraham sus ojos y miró, y he aquí a sus espaldas un carnero trabado en un zarzal por sus cuernos; y fue Abraham y tomó el carnero, y lo ofreció en holocausto en lugar de su hijo. Y llamó Abraham el nombre de aquel lugar, Jehová proveerá. Por tanto se dice hoy: En el monte de Jehová será provisto."}, {ref:"Is 53:7",text:"Angustiado él, y afligido, no abrió su boca; como cordero fue llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca."}, {ref:"Jn 1:29",text:"El siguiente día vio Juan a Jesús que venía a él, y dijo: He aquí el Cordero de Dios, que quita el pecado del mundo."}], comment:{author:"Síntesis basada en Juan Calvino · Comentario a Génesis",text:"El carnero sustituye a Isaac: el principio de la sustitución vicaria se establece. \"Jehová Jireh\" proclama que Dios provee el sacrificio. El monte Moria, donde será edificado el templo y, más cerca, el Gólgota, concentra la teología del Cordero que quita el pecado del mundo (Jn 1:29)."} },
  { id:"gn54", x:2380, y:840, cat:"at", title:"Esaú vende su primogenitura", ref:"Gn 25:29-34", verses:[{ref:"Gn 25:33-34",text:"Y dijo Jacob: Júramelo en este día. Y él le juró, y vendió a Jacob su primogenitura. Entonces Jacob dio a Esaú pan y del guisado de las lentejas; y él comió y bebió, y se levantó y se fue. Así menospreció Esaú la primogenitura."}, {ref:"Sal 50:5",text:"Juntadme mis santos, los que hicieron conmigo pacto con sacrificio."}, {ref:"He 12:16-17",text:"no sea que haya algún fornicario, o profano, como Esaú, que por una sola comida vendió su primogenitura. Porque ya sabéis que aun después, deseando heredar la bendición, fue desechado, y no hubo oportunidad para el arrepentimiento, aunque la procuró con lágrimas."}], comment:{author:"Síntesis basada en John Currid · Genesis (EPSC)",text:"Esaú desprecia lo sagrado por un plato: la primogenitura es don teológico, no mero privilegio. Hebreos 12 lo presenta como tipo del \"profano\" que cambia lo eterno por lo efímero. La elección divina (Ro 9) no excusa la responsabilidad humana: ambos patriarcas son juzgados según sus obras."} },
  { id:"gn55", x:80, y:1140, cat:"at", title:"Isaac bendice a Jacob engañoso", ref:"Gn 27:18-29", verses:[{ref:"Gn 27:27-29",text:"Y Jacob se acercó, y le besó; y olió Isaac el olor de sus vestidos, y le bendijo, diciendo: Mira, el olor de mi hijo, Como el olor del campo que Jehová ha bendecido; Dios, pues, te dé del rocío del cielo, y de las grosuras de la tierra, y abundancia de trigo y de mosto. Sírvante pueblos, y naciones se inclinen a ti; Sé señor de tus hermanos, y se inclinen ante ti los hijos de tu madre. Malditos los que te maldijeren, y benditos los que te bendijeren."}, {ref:"He 11:20",text:"Por la fe bendijo Isaac a Jacob y a Esaú respecto a cosas venideras."}, {ref:"Ro 9:11-13",text:"(pues no habían aún nacido, ni habían hecho aún ni bien ni mal, para que el propósito de Dios conforme a la elección permaneciese, no por las obras sino por el que llama), se le dijo: El mayor servirá al menor. Como está escrito: A Jacob amé, mas a Esaú aborrecí."}], comment:{author:"Síntesis basada en Victor Hamilton · Genesis 18-50 (NICOT)",text:"La bendición, aunque obtenida con engaño, no puede revocarse: la palabra paterna tiene fuerza irrevocable. Romanos 9 cita a Malaquías para mostrar que la elección precede al mérito. La fe de Isaac (He 11:20) profetiza futuro aunque los actores humanos sean moralmente ambiguos."} },
  { id:"gn56", x:310, y:1140, cat:"cristo", title:"Sueño de la escalera celestial", ref:"Gn 28:12-16", verses:[{ref:"Gn 28:12",text:"Y soñó: y he aquí una escalera que estaba apoyada en tierra, y su extremo tocaba en el cielo; y he aquí ángeles de Dios que subían y descendían por ella."}, {ref:"Sal 24:3-4",text:"¿Quién subirá al monte de Jehová? ¿Y quién estará en su lugar santo? El limpio de manos y puro de corazón; el que no ha elevado su alma a cosas vanas, ni jurado con engaño."}, {ref:"Jn 1:51",text:"Y le dijo: De cierto, de cierto os digo: De aquí en adelante veréis el cielo abierto, y a los ángeles de Dios que suben y descienden sobre el Hijo del Hombre."}], comment:{author:"Síntesis basada en Greg Beale · The Temple and the Church's Mission",text:"La escalera (sulam) une cielo y tierra: Betel es puerta del cielo. Jesús en Jn 1:51 se aplica la imagen: él es la escalera verdadera, el puente entre Dios y los hombres. La geografía sagrada del templo se cristologiza: el Hijo del Hombre es el nuevo Betel."} },
  { id:"gn57", x:540, y:1140, cat:"at", title:"Jacob lucha con el ángel", ref:"Gn 32:24-30", verses:[{ref:"Gn 32:28",text:"Y el varón le dijo: No se dirá más tu nombre Jacob, sino Israel; porque has luchado con Dios y con los hombres, y has vencido."}, {ref:"Os 12:3-4",text:"En el seno materno tomó por el calcañar a su hermano, y con su poder venció al ángel. Venció al ángel, y prevaleció; lloró, y le rogó; en Bet-el le halló, y allí habló con nosotros."}, {ref:"Lc 18:1",text:"También les refirió Jesús una parábola sobre la necesidad de orar siempre, y no desmayar."}], comment:{author:"Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",text:"La lucha nocturna produce el cambio de nombre: Israel, \"el que lucha con Dios\". La coja es herida bendita: el patriarca sale marcado por la gracia. Oseas recupera el episodio como paradigma de la oración perseverante. La verdadera bendición se obtiene luchando con Dios, no huyendo de él."} },
  { id:"gn58", x:80, y:1260, cat:"at", title:"Reconciliación de Jacob y Esaú", ref:"Gn 33:1-4", verses:[{ref:"Gn 33:4",text:"Pero Esaú corrió a su encuentro y le abrazó, y se echó sobre su cuello, y le besó; y lloraron."}, {ref:"Pr 16:7",text:"Cuando los caminos del hombre son agradables a Jehová, Aun a sus enemigos hace estar en paz con él."}, {ref:"Ef 4:32",text:"Antes sed benignos unos con otros, misericordiosos, perdonándoos unos a otros, como Dios también os perdonó a vosotros en Cristo."}], comment:{author:"Síntesis basada en Derek Kidner · Genesis (TOTC)",text:"La reconciliación entre hermanos es don antes que conquista: Esaú corre, abraza, llora, sin exigir reparación. El abrazo del hermano ofendido prefigura la gracia que perdona al enemigo. Pablo exhorta a los efesios con la misma lógica: perdonar como Dios perdonó en Cristo (Ef 4:32)."} },
  { id:"gn59", x:310, y:1260, cat:"at", title:"Dina y Siquem: violencia", ref:"Gn 34:1-2", verses:[{ref:"Gn 34:2",text:"Y la vio Siquem hijo de Hamor heveo, príncipe de aquella tierra, y la tomó, y se acostó con ella, y la deshonró."}, {ref:"Dt 22:25-27",text:"Mas si un hombre hallare en el campo a la joven desposada, y la forzare aquel hombre, acostándose con ella, morirá solamente el hombre que se acostó con ella; mas a la joven no le harás nada; no hay en ella culpa de muerte; pues como cuando alguno se levanta contra su prójimo y le quita la vida, así es en este caso. Porque él la halló en el campo; dio voces la joven desposada, y no hubo quien la librase."}, {ref:"Lc 17:2-3",text:"Mejor le fuera que se le atase al cuello una piedra de molino y se le arrojase al mar, que hacer tropezar a uno de estos pequeñitos. Mirad por vosotros mismos."}], comment:{author:"Síntesis basada en John Sailhamer · Genesis (EBC)",text:"El capítulo 34 es el más oscuro del ciclo de Jacob: violencia sexual y venganza engañosa. La Escritura no oculta la culpa de los patriarcas: Simeón y Leví serán dispersados por su furor (49:5-7). La ley de Deuteronomio y la enseñanza de Jesús sobre los pequeños muestran el corazón de Dios ante la violencia."} },
  { id:"gn60", x:540, y:1260, cat:"at", title:"Dios manda subir a Betel", ref:"Gn 35:1-3", verses:[{ref:"Gn 35:1",text:"Dijo Dios a Jacob: Levántate y sube a Bet-el, y quédate allí; y haz allí un altar al Dios que te apareció cuando huías de tu hermano Esaú."}, {ref:"Sal 122:1",text:"Yo me alegré con los que me decían: A la casa de Jehová iremos."}, {ref:"He 11:13-14",text:"Conforme a la fe murieron todos estos sin haber recibido lo prometido, sino mirándolo de lejos, y creyéndolo, y saludándolo, y confesando que eran extranjeros y peregrinos sobre la tierra. Porque los que esto dicen, claramente dan a entender que buscan una patria;"}], comment:{author:"Síntesis basada en Gordon Wenham · Genesis 16-50 (WBC)",text:"El retorno a Betel es llamado a renovar el pacto: Dios ordena purificación antes del encuentro. Jacob entierra los dioses ajenos: la conversión es depuración concreta. La peregrinación a la casa de Dios (Sal 122) y la fe de los patriarcas (He 11) entrelazan adoración y camino."} },
  { id:"gn61", x:80, y:1380, cat:"pacto", title:"Jacob renombrado Israel", ref:"Gn 35:10-12", verses:[{ref:"Gn 35:10-12",text:"Y le dijo Dios: Tu nombre es Jacob; no se llamará más tu nombre Jacob, sino Israel será tu nombre; y llamó su nombre Israel. También le dijo Dios: Yo soy el Dios omnipotente: crece y multiplícate; una nación y conjunto de naciones procederán de ti, y reyes saldrán de tus lomos. La tierra que he dado a Abraham y a Isaac, la daré a ti, y a tu descendencia después de ti daré la tierra."}, {ref:"Sal 105:8-10",text:"Se acordó para siempre de su pacto; De la palabra que mandó para mil generaciones, La cual concertó con Abraham, y de su juramento a Isaac. La estableció a Jacob por decreto, A Israel por pacto sempiterno,"}, {ref:"Ap 7:4",text:"Y oí el número de los sellados: ciento cuarenta y cuatro mil sellados de todas las tribus de los hijos de Israel."}], comment:{author:"Síntesis basada en Bruce Waltke · Genesis: A Commentary",text:"La confirmación del nombre Israel y la renovación del pacto cierran el ciclo de Jacob. La promesa abrahámica se transmite: tierra, multitud, reyes. La muerte de Raquel al dar a luz a Benjamí marca la historia con dolor. Apocalipsis 7 retomará a las tribus de Israel como imagen del pueblo sellado."} },
  { id:"gn62", x:310, y:1380, cat:"at", title:"Esaú se establece en Seír", ref:"Gn 36:6-8", verses:[{ref:"Gn 36:6-8",text:"Y Esaú tomó sus mujeres, sus hijos y sus hijas, y todas las personas de su casa, y sus ganados, y todas sus bestias, y todo cuanto había adquirido en la tierra de Canaán, y se fue a otra tierra, separándose de Jacob su hermano. Porque los bienes de ellos eran muchos; y no podían habitar juntos, ni la tierra en donde moraban los podía sostener a causa de sus ganados. Y Esaú habitó en el monte de Seir; Esaú es Edom."}, {ref:"Mal 1:3-4",text:"y a Esaú aborrecí, y convertí sus montes en desolación, y abandoné su heredad para los chacales del desierto. Cuando Edom dijere: Nos hemos empobrecido, pero volveremos a edificar lo arruinado; así ha dicho Jehová de los ejércitos: Ellos edificarán, y yo destruiré; y les llamarán territorio de impiedad, y pueblo contra el cual Jehová está indignado para siempre."}, {ref:"He 12:14",text:"Seguid la paz con todos, y la santidad, sin la cual nadie verá al Señor."}], comment:{author:"Síntesis basada en Nahum Sarna · Genesis (JPS)",text:"La separación de Esaú cumple la promesa: Abraham, Isaac y Jacob heredan Canaán; Esaú funda Edom. La genealogía edomita prepara los conflictos posteriores con Israel. Malaquías 1 retoma a Esaú/Edom como símbolo del reprobado, contraste con la santidad exigida al pueblo de Dios (He 12:14)."} },
  { id:"gn63", x:1000, y:1140, cat:"at", title:"Sueños de José: gavillas", ref:"Gn 37:5-11", verses:[{ref:"Gn 37:7",text:"He aquí que atábamos manojos en medio del campo, y he aquí que mi manojo se levantaba y estaba derecho, y que vuestros manojos estaban alrededor y se inclinaban al mío."}, {ref:"Nm 12:6",text:"Y él les dijo: Oíd ahora mis palabras. Cuando haya entre vosotros profeta de Jehová, le apareceré en visión, en sueños hablaré con él."}, {ref:"Mt 1:20",text:"Y pensando él en esto, he aquí un ángel del Señor le apareció en sueños, y le dijo: José, hijo de David, no temas recibir a María tu mujer, porque lo que en ella es engendrado, del Espíritu Santo es."}], comment:{author:"Síntesis basada en Gordon Wenham · Genesis 37-50 (WBC)",text:"Los sueños de José son palabra profética: las gavillas y las estrellas anuncian la exaltación del menor sobre los mayores. En el AT, el sueño es uno de los canales de la revelación divina (Nm 12:6). Mateo mostrará a otro José recibiendo revelación onírica en el nacimiento del Mesías."} },
  { id:"gn64", x:1230, y:1140, cat:"at", title:"José vendido por sus hermanos", ref:"Gn 37:26-28", verses:[{ref:"Gn 37:27-28",text:"Venid, y vendámosle a los ismaelitas, y no sea nuestra mano sobre él; porque él es nuestro hermano, nuestra propia carne. Y sus hermanos convinieron con él. Y cuando pasaban los madianitas mercaderes, sacaron ellos a José de la cisterna, y le trajeron arriba, y le vendieron a los ismaelitas por veinte piezas de plata. Y llevaron a José a Egipto."}, {ref:"Sal 105:17",text:"Envió un varón delante de ellos; A José, que fue vendido por siervo."}, {ref:"Hch 7:9",text:"Los patriarcas, movidos por envidia, vendieron a José para Egipto; pero Dios estaba con él,"}], comment:{author:"Síntesis basada en Tremper Longman · Reading Genesis",text:"La venta de José por veinte piezas de plata es tipo de la traición de Cristo por treinta. Los hermanos movidos por envidia prefiguran a los líderes que entregan a Jesús. Esteban (Hch 7) recoge la tipología: el justo rechazado por los suyos es exaltado por Dios para preservación de muchos."} },
  { id:"gn65", x:1460, y:1140, cat:"at", title:"José tentado por Potifar", ref:"Gn 39:7-9", verses:[{ref:"Gn 39:9",text:"No hay otro mayor que yo en esta casa, y ninguna cosa me ha reservado sino a ti, por cuanto tú eres su mujer; ¿cómo, pues, haría yo este grande mal, y pecaría contra Dios?"}, {ref:"Pr 6:23-25",text:"Porque el mandamiento es lámpara, y la enseñanza es luz, y camino de vida las reprensiones que te instruyen, Para que te guarden de la mala mujer, De la blandura de la lengua de la mujer extraña. No codicies su hermosura en tu corazón, Ni ella te prenda con sus ojos;"}, {ref:"1 Co 6:18",text:"Huid de la fornicación. Cualquier otro pecado que el hombre cometa, está fuera del cuerpo; mas el que fornica, contra su propio cuerpo peca."}], comment:{author:"Síntesis basada en Victor Hamilton · Genesis 18-50 (NICOT)",text:"José resiste no por miedo al amo sino por temor de Dios: el pecado sexual es ante todo traición a Dios. La integridad le cuesta la cárcel, pero Dios está con él. Pablo exhortará a huir de la fornicación (1 Co 6:18): la santidad sexual es testigo del Dios santo en medio de un mundo corrompido."} },
  { id:"gn66", x:1000, y:1260, cat:"at", title:"José interpreta sueños", ref:"Gn 40:8", verses:[{ref:"Gn 40:8",text:"Ellos le dijeron: Hemos tenido un sueño, y no hay quien lo interprete. Entonces les dijo José: ¿No son de Dios las interpretaciones? Contádmelo ahora."}, {ref:"Dn 2:28",text:"Pero hay un Dios en los cielos, el cual revela los misterios, y él ha hecho saber al rey Nabucodonosor lo que ha de acontecer en los postreros días."}, {ref:"1 Co 2:12",text:"Y nosotros no hemos recibido el espíritu del mundo, sino el Espíritu que proviene de Dios, para que sepamos lo que Dios nos ha concedido."}], comment:{author:"Síntesis basada en John Walton · Genesis (NIVAC)",text:"José no se apropia del don: \"¿no son de Dios las interpretaciones?\". La sabiduría es don recibido, no conquista. Daniel repetirá la confesión ante Nabucodonosor (Dn 2:28). La interpretación es ministerio profético: el sabio entrega lo que recibió del Espíritu (1 Co 2)."} },
  { id:"gn67", x:1920, y:1140, cat:"at", title:"José exaltado sobre Egipto", ref:"Gn 41:39-41", verses:[{ref:"Gn 41:40-41",text:"Tú estarás sobre mi casa, y por tu palabra se gobernará todo mi pueblo; solamente en el trono seré yo mayor que tú. Dijo además Faraón a José: He aquí yo te he puesto sobre toda la tierra de Egipto."}, {ref:"Sal 105:20-21",text:"Envió el rey, y le soltó; El señor de los pueblos, y le dejó ir libre. Lo puso por señor de su casa, y por gobernador de todas sus posesiones,"}, {ref:"Fil 2:9-11",text:"Por lo cual Dios también le exaltó hasta lo sumo, y le dio un nombre que es sobre todo nombre, para que en el nombre de Jesús se doble toda rodilla de los que están en los cielos, y en la tierra, y debajo de la tierra."}], comment:{author:"Síntesis basada en Derek Kidner · Genesis (TOTC)",text:"José pasa de la cisterna al trono en trece años: la exaltación tras la humillación es el patrón tipológico de Cristo (Fil 2:9-11). El gentil Faraón reconoce al hebreo exiliado, anticipando el reconocimiento universal del Mesías. La sabiduría de Dios se manifiesta en el salvador exaltado."} },
  { id:"gn68", x:2150, y:1140, cat:"at", title:"Judá garante a Benjamín", ref:"Gn 43:8-9", verses:[{ref:"Gn 43:8-9",text:"Entonces Judá dijo a Israel su padre: Envía al joven conmigo, y nos levantaremos e iremos, a fin de que vivamos y no muramos nosotros, y tú, y nuestros niños. Yo te respondo por él; a mí me pedirás cuenta. Si yo no te lo vuelvo a traer, y si no lo pongo delante de ti, seré para ti el culpable para siempre;"}, {ref:"Gn 49:10",text:"No será quitado el cetro de Judá, ni el legislador de entre sus pies, hasta que venga Siloh; y a él se congregarán los pueblos."}, {ref:"He 7:14",text:"Porque manifiesto es que nuestro Señor vino de la tribu de Judá, de la cual nada habló Moisés tocante al sacerdocio."}], comment:{author:"Síntesis basada en Bruce Waltke · Genesis: A Commentary",text:"Judá, el que propuso vender a José (37:26), se ofrece ahora como garante del hermano menor: la conversión es tangible. La transformación de Judá habilita la profecía de Génesis 49:10: el cetro real permanecerá en su tribu. Cristo, león de Judá (Ap 5:5), nacerá de esta línea reconciliada."} },
  { id:"gn69", x:2380, y:1140, cat:"at", title:"Judá se ofrece por Benjamín", ref:"Gn 44:33", verses:[{ref:"Gn 44:33",text:"te ruego, por tanto, que quede ahora tu siervo en lugar del joven por siervo de mi señor, y que el joven vaya con sus hermanos."}, {ref:"Is 53:5",text:"Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados."}, {ref:"Jn 15:13",text:"Nadie tiene mayor amor que este, que uno ponga su vida por sus amigos."}], comment:{author:"Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",text:"Judá ofrece quedarse esclavo en lugar de Benjamín: el hermano mayor se entrega por el menor. La sustitución vicaria, ya esbozada en el carnero de Isaac, madura ahora en el patriarca. Cristo, descendiente de Judá, cumplirá este patrón: dar la vida por los amigos (Jn 15:13), el Siervo por los muchos (Is 53)."} },
  { id:"gn70", x:1920, y:1260, cat:"cristo", title:"Dios lo encaminó para bien", ref:"Gn 50:20", verses:[{ref:"Gn 50:20",text:"Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo."}, {ref:"Is 55:8-9",text:"Porque mis pensamientos no son vuestros pensamientos, ni vuestros caminos mis caminos, dijo Jehová. Como son más altos los cielos que la tierra, así son mis caminos más altos que vuestros caminos, y mis pensamientos más que vuestros pensamientos."}, {ref:"Ro 8:28",text:"Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados."}], comment:{author:"Síntesis basada en John Stott · The Cross of Christ",text:"Génesis cierra con la más nítida teología de la providencia: la maldad humana es real, pero Dios la integra en su propósito de salvación. José es tipo de Cristo: rechazado por los suyos, exaltado para preservar al pueblo. Romanos 8:28 universaliza el principio: en Cristo, todas las cosas concurren al bien de los amados de Dios."} },
];

const CONNECTIONS = [
  ["gn1","gn2"],
  ["gn2","gn3"],
  ["gn3","gn4"],
  ["gn4","gn5"],
  ["gn5","gn6"],
  ["gn6","gn7"],
  ["gn7","gn8"],
  ["gn8","gn9"],
  ["gn3","gn9"],
  ["gn9","gn10"],
  ["gn10","gn11"],
  ["gn11","gn12"],
  ["gn12","gn13"],
  ["gn13","gn14"],
  ["gn14","gn15"],
  ["gn15","gn16"],
  ["gn16","gn17"],
  ["gn17","gn18"],
  ["gn12","gn16"],
  ["gn18","gn19"],
  ["gn19","gn20"],
  ["gn20","gn21"],
  ["gn21","gn22"],
  ["gn22","gn23"],
  ["gn23","gn24"],
  ["gn24","gn25"],
  ["gn25","gn26"],
  ["gn26","gn27"],
  ["gn21","gn23"],
  ["gn27","gn28"],
  ["gn28","gn29"],
  ["gn29","gn30"],
  ["gn30","gn31"],
  ["gn31","gn32"],
  ["gn32","gn33"],
  ["gn33","gn34"],
  ["gn34","gn35"],
  ["gn29","gn32"],
  ["gn35","gn36"],
  ["gn36","gn37"],
  ["gn37","gn38"],
  ["gn38","gn39"],
  ["gn39","gn40"],
  ["gn40","gn41"],
  ["gn41","gn42"],
  ["gn42","gn43"],
  ["gn43","gn44"],
  ["gn36","gn44"],
  ["gn44","gn45"],
  ["gn45","gn46"],
  ["gn46","gn47"],
  ["gn47","gn48"],
  ["gn48","gn49"],
  ["gn49","gn50"],
  ["gn50","gn51"],
  ["gn51","gn52"],
  ["gn52","gn53"],
  ["gn46","gn52"],
  ["gn53","gn54"],
  ["gn54","gn55"],
  ["gn55","gn56"],
  ["gn56","gn57"],
  ["gn57","gn58"],
  ["gn58","gn59"],
  ["gn59","gn60"],
  ["gn60","gn61"],
  ["gn61","gn62"],
  ["gn55","gn61"],
  ["gn62","gn63"],
  ["gn63","gn64"],
  ["gn64","gn65"],
  ["gn65","gn66"],
  ["gn66","gn67"],
  ["gn67","gn68"],
  ["gn68","gn69"],
  ["gn69","gn70"],
  ["gn64","gn70"],
  ["gn1","gn70"],
  ["gn3","gn16"],
  ["gn8","gn52"],
  ["gn9","gn51"],
  ["gn14","gn64"],
  ["gn16","gn70"],
  ["gn18","gn63"],
  ["gn21","gn36"],
  ["gn23","gn46"],
  ["gn26","gn61"],
  ["gn30","gn36"],
  ["gn32","gn36"],
  ["gn36","gn44"],
  ["gn37","gn67"],
  ["gn43","gn51"],
  ["gn44","gn52"],
  ["gn52","gn64"],
  ["gn52","gn69"],
  ["gn56","gn1"],
  ["gn60","gn28"],
  ["gn62","gn35"],
  ["gn64","gn52"],
  ["gn67","gn22"],
  ["gn69","gn16"],
  ["gn70","gn50"],
  ["gn70","gn1"],
];

const CLUSTERS = [
  [
    0,
    "CREACIÓN Y ORDEN · Gn 1:1-2:25",
    "Creación y orden de Dios",
    "Gn 1:1-2:25",
    "Dios crea los cielos y la tierra, Espíritu aletea, sea la luz, firmamento, tierra seca y vegetación, lumbreras, animales marinos y aves, animales terrestres y hombre, imagen de Dios y dominio, séptimo día reposa, hombre del polvo, Edén y mandato, no buena la soledad, ayuda idónea"
  ],
  [
    1,
    "CAÍDA Y PROMESA · Gn 3:1-5:32",
    "Caída, protoevangelio y línea de Set",
    "Gn 3:1-5:32",
    "serpiente tuerce la palabra, fruta y vergüenza, Dios pregunta, protoevangelio simiente de la mujer, maldiciones y promesa, Caín y Abel, sangre clama, línea de Set, Enoc caminó con Dios"
  ],
  [
    2,
    "DILUVIO Y NUEVO COMIENZO · Gn 6:1-9:29",
    "Diluvio, arca y pacto del arcoíris",
    "Gn 6:1-9:29",
    "hijos de Dios e hijas de hombres, maldad universal y dolor de Dios, Noé halla gracia, arca de madera resinosa, pacto con Noé, diluvio cubre la tierra, Dios se acuerda de Noé, pacto del arcoíris, embriaguez de Noé"
  ],
  [
    3,
    "NACIONES Y BABEL · Gn 10:1-11:32",
    "Tabla de naciones y torre de Babel",
    "Gn 10:1-11:32",
    "hijos de Jafet, Cam y Cus y Nimrod, Sem padre de los hebreos, una lengua y un pueblo, torre de Babel, hagamos nombre, Dios confunde las lenguas, dispersión de los pueblos, genealogía de Taré a Abram"
  ],
  [
    4,
    "ABRAHAM: LLAMADO Y PROMESA · Gn 12:1-15:21",
    "Llamado de Abram y promesa de la simiente",
    "Gn 12:1-15:21",
    "vete de tu tierra, Abram obedece a los 75 años, promesa de la tierra y altar, desciende a Egipto, Abram y Lot se separan, promesa de tierra y descendencia, Melquisedec rey de Salem, simiente propia y heredero, Abram creyó y le fue contado por justicia"
  ],
  [
    5,
    "ABRAHAM: PACTO Y PRUEBA · Gn 16:1-25:18",
    "Pacto de circuncisión y prueba de Isaac",
    "Gn 16:1-25:18",
    "Agar huye y el Dios que ve, pacto de circuncisión, Sara reina de naciones, tres visitantes y promesa del hijo, intercesión por Sodoma, destrucción de Sodoma, nacimiento de Isaac, prueba ofrece a Isaac, Jehová proveerá carnero"
  ],
  [
    6,
    "ISAAC, JACOB Y ESAÚ · Gn 25:19-36:43",
    "Isaac, Jacob y Esaú: la promesa en tensión",
    "Gn 25:19-36:43",
    "Esaú vende primogenitura, Isaac bendice a Jacob, sueño de la escalera celestial, Jacob lucha con el ángel, reconciliación de hermanos, Dina y Siquem, subir a Betel, renombrado Israel, Esaú se establece en Seír"
  ],
  [
    7,
    "JOSÉ: HUMILLACIÓN Y PRISIÓN · Gn 37:1-40:23",
    "José: sueños, venta y prisión",
    "Gn 37:1-40:23",
    "sueños de José, vendido por sus hermanos, tentado por la esposa de Potifar, interpreta sueños en prisión, la mano de Dios con José"
  ],
  [
    8,
    "JOSÉ: EXALTACIÓN Y PROVIDENCIA · Gn 41:39-50:26",
    "José: exaltación y preservación del pueblo",
    "Gn 41:39-50:26",
    "exaltado sobre Egipto, Judá garante de Benjamín, Judá se ofrece por Benjamín, vosotros pensasteis mal Dios lo encaminó para bien"
  ],
];

const INTRO = {
  "title": "Génesis",
  "subtitle": "Estructura del mapa · 9 grupos temáticos",
  "summary": "Génesis es el libro de los comienzos: creación, caída, diluvio, naciones, patriarcas y José. Atribuido tradicionalmente a Moisés (ca. 1440-1400 a.C.) en el desierto del Sinaí, narra el origen del cosmos, del mal, de los pueblos y del pueblo de la promesa. Temas clave: Dios Creador y Señor, Adán como imagen divina, el protoevangelio (3:15), el juicio del diluvio y el pacto del arcoíris, la dispersión de Babel, el pacto abrahámico (12:1-3), la justificación por la fe (15:6), la prueba del sacrificio (22), los patriarcas como portadores de la promesa, y la providencia que preserva al remanente (50:20). Toda la trama apunta a Cristo: Adán (tipo, Ro 5), Abel (sangre justo), Noé (bautismo), Melquisedec (orden sacerdotal), Isaac (resurrección tipológica), Jacob (escalera celestial) y José (exaltación tras humillación). El texto original es hebreo (BHS); se conserva el campo \"greek\" por compatibilidad del sistema, usando el hebreo real con nota aclaratoria.",
  "why_order": "El orden sigue el flujo del libro. (1) Creación y orden: Dios crea por su palabra en seis días y reposa el séptimo; el hombre como imagen y el mandato del Edén (1:1-2:25). (2) Caída y promesa: la serpiente tuerce la palabra, la transgresión introduce la muerte, el protoevangelio anuncia la simiente victoriosa, Caín y Abel muestran la primera fraternidad rota (3:1-5:32). (3) Diluvio y nuevo comienzo: la maldad universal provoca el juicio, Noé halla gracia, el arca preserva y el arcoíris sella el pacto cósmico (6:1-9:29). (4) Naciones y Babel: la tabla de pueblos desemboca en la torre que pretende alcanzar el cielo; Dios dispersa y confunde las lenguas (10:1-11:32). (5) Abraham, llamado y promesa: \"vete de tu tierra\", obediencia a los 75 años, separación de Lot, Melquisedec, simiente propia y la justificación por la fe (12:1-15:21). (6) Abraham, pacto y prueba: Agar y El Roi, circuncisión, los tres visitantes, intercesión por Sodoma, nacimiento de Isaac y la prueba del sacrificio con el carnero sustitutivo (16:1-25:18). (7) Isaac, Jacob y Esaú: primogenitura vendida, bendición robada, escalera de Betel, lucha con el ángel, reconciliación y el renombre Israel (25:19-36:43). (8) José, humillación y prisión: sueños que anuncian exaltación, venta por plata, tentación de la esposa de Potifar y fidelidad en la cárcel (37:1-40:23). (9) José, exaltación y providencia: elevado sobre Egipto, Judá garante de Benjamín y la confesión final: \"vosotros pensasteis mal, pero Dios lo encaminó para bien\" (41:39-50:26)."
};

const VERSIONS = {
  "gen-1:1": {
    "rvr1960": "En el principio creó Dios los cielos y la tierra.",
    "nvi": "En el principio creó Dios los cielos y la tierra.",
    "lbla": "En el principio creó Dios los cielos y la tierra.",
    "note": "Las tres versiones coinciden literalmente: el hebreo 'bereshit bara elohim' es de traducción unánime. 'Bará', reservado a Dios, sugiere creación sin material previo (creación ex nihilo implícita). El plural 'elohim' con verbo singular anticipa, leído cristianamente, el misterio trinitario. Juan 1:1 y Hebreos 11:3 relean este comienzo cristológicamente."
  },
  "gen-1:26-27": {
    "rvr1960": "Entonces dijo Dios: Hagamos al hombre a nuestra imagen, conforme a nuestra semejanza... Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó.",
    "nvi": "Y creó Dios al hombre a su imagen; a imagen de Dios lo creó; varón y hembra los creó.",
    "lbla": "Creó, pues, Dios al hombre a imagen suya; a imagen de Dios lo creó; varón y hembra los creó.",
    "note": "La RVR incluye el plural 'hagamos' del v.26; NVI y LBLA citan sólo el v.27. La dualidad 'imagen' (tselem) y 'semejanza' (demut) es interpretada clásicamente como sustancia y relación. La complementariedad varón-hembra funda la antropología bíblica del matrimonio (Mt 19:4). Col 1:15 aplica 'imagen' a Cristo de forma única."
  },
  "gen-3:15": {
    "rvr1960": "Y pondré enemistad entre ti y la mujer, y entre tu simiente y la simiente suya; esta te herirá en la cabeza, y tú le herirás en el calcañar.",
    "nvi": "Pondré enemistad entre tú y la mujer, y entre tu simiente y la de ella; su simiente te aplastará la cabeza, y tú le morderás el talón.",
    "lbla": "Y pondré enemistad entre tú y la mujer, y entre tu simiente y su simiente; él te herirá en la cabeza, y tú le herirás en el calcañar.",
    "note": "RVR y LBLA conservan 'simiente' (zera); NVI traduce 'descendencia'. El pronombre de LBLA 'él' (singular) recoge la lectura mesiánica: la simiente colectiva se particulariza en Cristo. 'Shuf' significa tanto 'aplastar' (NVI) como 'herir' (RVR/LBLA). El protoevangelio es la primera promesa de redención, cumplida en la cruz (Ga 4:4; Ap 12)."
  },
  "gen-12:1-3": {
    "rvr1960": "Pero Jehová había dicho a Abram: Vete de tu tierra y de tu parentela, y de la casa de tu padre, a la tierra que te mostraré. Y haré de ti una nación grande, y te bendeciré... y serán benditas en ti todas las familias de la tierra",
    "nvi": "El Señor le dijo a Abram: «Deja tu tierra, tu parentela y la casa de tu padre, y ve a la tierra que te mostraré. Haré de ti una nación grande, y te bendeciré... serán benditas todas las familias de la tierra por medio de ti».",
    "lbla": "Y el Señor dijo a Abram: Vete de tu tierra, de entre tus parientes y de la casa de tu padre, a la tierra que yo te mostraré. Haré de ti una nación grande, te bendeciré... y en ti serán benditas todas las familias de la tierra.",
    "note": "Las tres versiones son equivalentes. 'Lech-lecha' (vete para ti) es imperativo con dativo ético que subraya la iniciativa personal de Dios. La promesa universal ('todas las familias de la tierra') se cumple en Cristo (Ga 3:8). El llamado rompe con tres lazos (tierra, parentela, casa paterna) para recibir el don de la tierra nueva."
  },
  "gen-15:6": {
    "rvr1960": "Y creyó a Jehová, y le fue contado por justicia.",
    "nvi": "Abram creyó al Señor, y el Señor lo reconoció a él como justo.",
    "lbla": "Entonces él creyó en el Señor, y Él se lo contó por justicia.",
    "note": "RVR 'le fue contado por justicia'; NVI 'lo reconoció como justo'; LBLA 'se lo contó por justicia'. El hebreo 'he'emin' (creyó) y 'chashav' (imputar, contar) son los términos técnicos que Pablo desplegará en Romanos 4 y Gálatas 3. La justificación por la fe sola encuentra aquí su fundamento veterotestamentario, citado también por Santiago (Stg 2:23)."
  },
  "gen-22:2": {
    "rvr1960": "Y dijo: Toma ahora tu hijo, tu único, Isaac, a quien amas, y vete a tierra de Moriah, y ofrécelo allí en holocausto sobre uno de los montes que yo te diré.",
    "nvi": "Toma a tu hijo, tu único hijo, Isaac, a quien amas, y vete a la región de Moria. Ofrece a tu hijo allí como holocausto, sobre uno de los montes que yo te indicaré.",
    "lbla": "Y dijo: Toma ahora a tu hijo, tu único, a quien amas, Isaac, y ve a la tierra de Moria, y ofrécelo allí en holocausto sobre uno de los montes que yo te diré.",
    "note": "Las tres versiones son casi idénticas. 'Yechidcha' (tu único) y 'asher-ahavta' (a quien amas) son fórmulas retomadas en el bautismo: 'mi Hijo amado' (Mr 1:11). Moria es el monte del templo (2 Cr 3:1) y, según tradición, del Gólgota. La akedá es la prueba suprema que tipifica el sacrificio del Hijo unigénito (Jn 3:16; Ro 8:32)."
  },
  "gen-22:8": {
    "rvr1960": "Y respondió Abraham: Dios se proveerá de cordero para el holocausto, hijo mío. E iban juntos.",
    "nvi": "Abraham respondió: Dios mismo proveerá el cordero para el holocausto, hijo mío. Y siguieron caminando juntos.",
    "lbla": "Y respondió Abraham: Dios proveerá para sí el cordero para el holocausto, hijo mío. Y los dos iban juntos.",
    "note": "RVR 'se proveerá'; NVI 'proveerá'; LBLA 'proveerá para sí'. El hebreo 'yireh-lo' (verá/proveerá para sí) funda el nombre 'Yahvé Jireh' (el Señor proveerá). El cordero sustitutivo es don divino, no invención humana. La frase profética se cumple en el carnero (v.13) y, ulteriormente, en Cristo, Cordero de Dios (Jn 1:29)."
  },
  "gen-28:12": {
    "rvr1960": "Y soñó: y he aquí una escalera que estaba apoyada en tierra, y su extremo tocaba en el cielo; y he aquí ángeles de Dios que subían y descendían por ella.",
    "nvi": "Tuvo un sueño en el que vio una escalinata que estaba apoyada en la tierra, y cuyo extremo superior llegaba hasta el cielo. Por ella subían y bajaban los ángeles de Dios.",
    "lbla": "Y tuvo un sueño, y he aquí, vio en sueños una escalera apoyada en la tierra, cuyo extremo superior llegaba hasta el cielo; y he aquí, los ángeles de Dios subían y bajaban por ella.",
    "note": "RVR 'escalera'; NVI 'escalinata'; LBLA 'escalera'. El hebreo 'sulam' (hapax) es escalera o rampa. La RVR y LBLA conservan la fórmula 'he aquí' (hineh) que articula el ritmo visionario. Jesús en Jn 1:51 se aplica la imagen: el Hijo del Hombre es la escalera verdadera entre cielo y tierra. Betel, 'casa de Dios', se cristologiza."
  },
  "gen-50:20": {
    "rvr1960": "Vosotros pensasteis mal contra mí, mas Dios lo encaminó a bien, para hacer lo que vemos hoy, para mantener en vida a mucho pueblo.",
    "nvi": "Es verdad que vosotros pensasteis hacerme mal, pero Dios lo tornó en bien para lograr lo que hoy vemos: salvar la vida de mucha gente.",
    "lbla": "Vosotros pensasteis hacerme mal, pero Dios lo tornó en bien para que sucediera como hoy, para preservar la vida de mucha gente.",
    "note": "Las tres versiones son equivalentes. El hebreo 'chashav' (pensar, planear) se aplica al mal de los hermanos y al bien de Dios: la soberanía divina no anula la responsabilidad humana. RVR 'encaminó'; NVI/LBLA 'tornó'. Romanos 8:28 universalizará el principio: todas las cosas concurren al bien de los amados de Dios. El patriarca es tipo de Cristo, exaltado tras humillación para preservar al pueblo."
  }
};

const ORIGINAL_TEXTS = {
  "gen-1:1": {
    "greek": "בְּרֵאשִׁ֖ית בָּרָ֣א אֱלֹהִ֑ים אֵ֥ת הַשָּׁמַ֖יִם וְאֵ֥ת הָאָֽרֶץ",
    "translit": "bereshit bara elohim et hashamayim ve'et ha'arets",
    "interlinear": [
      {
        "greek": "בְּרֵאשִׁית",
        "translit": "bereshit",
        "gloss": "En el principio",
        "parse": "preposicion b + sustantivo (reshit = comienzo, primero)"
      },
      {
        "greek": "בָּרָא",
        "translit": "bara",
        "gloss": "creó",
        "parse": "verbo qal perfecto 3ms (bará = crear, sólo sujeto divino)"
      },
      {
        "greek": "אֱלֹהִים",
        "translit": "elohim",
        "gloss": "Dios",
        "parse": "sustantivo masculino plural con sentido singular"
      },
      {
        "greek": "אֵת הַשָּׁמַיִם",
        "translit": "et hashamayim",
        "gloss": "(a) los cielos",
        "parse": "partícula de objeto + articulo + sustantivo dual"
      },
      {
        "greek": "וְאֵת הָאָרֶץ",
        "translit": "ve'et ha'arets",
        "gloss": "y (a) la tierra",
        "parse": "conjuncion + partícula + articulo + sustantivo"
      }
    ],
    "note": "Texto hebreo (BHS). 'Bereshit' abre el tiempo; 'bará', reservado exclusivamente para la acción divina, sugiere creación sin material previo. El objeto doble 'et hashamayim ve'et ha'arets' abarca la totalidad cósmica. Juan 1:1 relee el comienzo cristológicamente: el Verbo eterno es agente de la creación. El plural 'elohim' con verbo singular anticipa, leído cristianamente, el misterio trinitario."
  },
  "gen-1:26-27": {
    "greek": "וַיֹּאמֶר אֱלֹהִים נַעֲשֶׂה אָדָם בְּצַלְמֵנוּ כִּדְמוּתֵנוּ ... וַיִּבְרָא אֱלֹהִים אֶת-הָאָדָם בְּצַלְמוֹ בְּצֶלֶם אֱלֹהִים בָּרָא אֹתוֹ",
    "translit": "vayomer elohim na'aseh adam betzalmenu kidmuteinu ... vayivra elohim et-ha'adam betzalmo betzelem elohim bara oto",
    "interlinear": [
      {
        "greek": "נַעֲשֶׂה",
        "translit": "na'aseh",
        "gloss": "hagamos",
        "parse": "verbo qal imperfecto 1cp (asá = hacer), cohortativo"
      },
      {
        "greek": "אָדָם",
        "translit": "adam",
        "gloss": "hombre",
        "parse": "sustantivo colectivo (adam = humano, vinculado a adamah = tierra)"
      },
      {
        "greek": "בְּצַלְמֵנוּ",
        "translit": "betzalmenu",
        "gloss": "a nuestra imagen",
        "parse": "preposicion b + sustantivo (tselem = imagen) + sufijo 1cp"
      },
      {
        "greek": "כִּדְמוּתֵנוּ",
        "translit": "kidmuteinu",
        "gloss": "conforme a nuestra semejanza",
        "parse": "preposicion k + sustantivo (demut = semejanza) + sufijo 1cp"
      },
      {
        "greek": "בָּרָא אֹתוֹ",
        "translit": "bara oto",
        "gloss": "creó (a) él",
        "parse": "qal perfecto 3ms + partícula de objeto + sufijo 3ms"
      }
    ],
    "note": "Texto hebreo (BHS). El plural 'na'aseh' (hagamos) sugiere pluralidad interna en Dios, leída cristianamente como trinitaria. 'Tselem' (imagen) y 'demut' (semejanza) son casi sinónimos: el hombre refleja a Dios en racionalidad, moralidad y relación. Col 1:15 llama a Cristo 'imagen del Dios invisible': la imagen verdadera restaura la imagen caída."
  },
  "gen-2:7": {
    "greek": "וַיִּיצֶר יְהוָה אֱלֹהִים אֶת-הָאָדָם עָפָר מִן-הָאֲדָמָה וַיִּפַּח בְּאַפָּיו נִשְׁמַת חַיִּים וַיְהִי הָאָדָם לְנֶפֶשׁ חַיָּה",
    "translit": "vayyitzer Adonai elohim et-ha'adam afar min-ha'adamah vayyipach be'appo nishmat chayim vayehi ha'adam lenefesh chayah",
    "interlinear": [
      {
        "greek": "וַיִּיצֶר",
        "translit": "vayyitzer",
        "gloss": "Y formó",
        "parse": "qal imperfecto con vav consecutivo 3ms (yatsar = formar como alfarero)"
      },
      {
        "greek": "יְהוָה אֱלֹהִים",
        "translit": "Adonai elohim",
        "gloss": "Jehová Dios",
        "parse": "nombre propio tetragrámaton + elohim"
      },
      {
        "greek": "עָפָר מִן-הָאֲדָמָה",
        "translit": "afar min-ha'adamah",
        "gloss": "polvo de la tierra",
        "parse": "sustantivo + preposicion + articulo + sustantivo (juego adam/adamah)"
      },
      {
        "greek": "וַיִּפַּח בְּאַפָּיו נִשְׁמַת חַיִּים",
        "translit": "vayyipach be'appo nishmat chayim",
        "gloss": "y sopló en su nariz aliento de vida",
        "parse": "qal imperfecto con vav + preposicion + sustantivo + sustantivo"
      },
      {
        "greek": "לְנֶפֶשׁ חַיָּה",
        "translit": "lenefesh chayah",
        "gloss": "en alma viviente",
        "parse": "preposicion l + sustantivo (nefesh) + adjetivo (chayah)"
      }
    ],
    "note": "Texto hebreo (BHS). El hombre es 'polvo animado': humildad ontológica (adam de adamah) y dignidad teológica (soplo divino). 'Nishmat chayim' es aliento de vida comunicado por Dios. Pablo contrasta al primer Adán (alma viviente) con Cristo, espíritu vivificante (1 Co 15:45). La Encarnación asume este polvo para redimirlo."
  },
  "gen-3:15": {
    "greek": "וְאֵיבָה אָשִׁית בֵּינְךָ וּבֵין הָאִשָּׁה וּבֵין זַרְעֲךָ וּבֵין זַרְעָהּ הוּא יְשׁוּפְךָ רֹאשׁ וְאַתָּה תְּשׁוּפֶנּוּ עָקֵב",
    "translit": "ve'evah ashit beinecha uvein ha'ishah uvein zar'acha uvein zar'ah hu yeshufcha rosh ve'atah teshufenu akev",
    "interlinear": [
      {
        "greek": "וְאֵיבָה אָשִׁית",
        "translit": "ve'evah ashit",
        "gloss": "Y enemistad pondré",
        "parse": "conjuncion + sustantivo (evah = enemistad) + qal perfecto 1cs (shith = poner)"
      },
      {
        "greek": "בֵּינְךָ וּבֵין הָאִשָּׁה",
        "translit": "beinecha uvein ha'ishah",
        "gloss": "entre ti y la mujer",
        "parse": "preposicion + sufijo + conjuncion + articulo + sustantivo"
      },
      {
        "greek": "וּבֵין זַרְעֲךָ וּבֵין זַרְעָהּ",
        "translit": "uvein zar'acha uvein zar'ah",
        "gloss": "y entre tu simiente y su simiente",
        "parse": "zera = simiente, descendencia"
      },
      {
        "greek": "הוּא יְשׁוּפְךָ רֹאשׁ",
        "translit": "hu yeshufcha rosh",
        "gloss": "él te herirá la cabeza",
        "parse": "pronombre + qal imperfecto 3ms (shuf = aplastar) + sustantivo"
      },
      {
        "greek": "וְאַתָּה תְּשׁוּפֶנּוּ עָקֵב",
        "translit": "ve'atah teshufenu akev",
        "gloss": "y tú le herirás el calcañar",
        "parse": "pronombre + qal imperfecto 2ms + sufijo + sustantivo"
      }
    ],
    "note": "Texto hebreo (BHS). El protoevangelio es la primera promesa de redención. La 'simiente de la mujer' (zera) singular colectiva se cristianiza en Cristo nacido de mujer (Ga 4:4). 'Shuf' (herir, aplastar) crea paralelismo: la cabeza de la serpiente será aplastada, el calcañar del Redentor herido. La cruz es simultáneamente victoria y sufrimiento."
  },
  "gen-4:1": {
    "greek": "וְהָאָדָם יָדַע אֶת-חַוָּה אִשְׁתּוֹ וַתַּהַר וַתֵּלֶד אֶת-קַיִן וַתֹּאמֶר קָנִיתִי אִישׁ אֶת-יְהוָה",
    "translit": "veha'adam yada et-chavah ishto vatahar vateled et-kayin vatomer kaniti ish et-Adonai",
    "interlinear": [
      {
        "greek": "וְהָאָדָם יָדַע",
        "translit": "veha'adam yada",
        "gloss": "Y el hombre conoció",
        "parse": "conjuncion + articulo + sustantivo + qal perfecto 3ms (yada = conocer)"
      },
      {
        "greek": "אֶת-חַוָּה אִשְׁתּוֹ",
        "translit": "et-chavah ishto",
        "gloss": "a Eva su mujer",
        "parse": "partícula + nombre propio + sustantivo con sufijo"
      },
      {
        "greek": "וַתַּהַר וַתֵּלֶד אֶת-קַיִן",
        "translit": "vatahar vateled et-kayin",
        "gloss": "y concibió y dio a luz a Caín",
        "parse": "qal imperfecto con vav consecutivo 3fs (harah, yalad)"
      },
      {
        "greek": "קָנִיתִי אִישׁ אֶת-יְהוָה",
        "translit": "kaniti ish et-Adonai",
        "gloss": "he adquirido un varón con (la ayuda de) Jehová",
        "parse": "qal perfecto 1cs (kaná = adquirir) + sustantivo + partícula + nombre divino"
      }
    ],
    "note": "Texto hebreo (BHS). El nombre Caín (Qayin) juega con 'kaniti' (he adquirido): Eva confiesa que Dios es socio de la maternidad. Algunos leen la expresión como grito mesiánico ('he adquirido al hombre, Jehová'). El primer parto post-caída abre la línea de la promesa y, en el siguiente capítulo, del primer fratricidio: la maternidad vivirá en tensión entre esperanza y dolor."
  },
  "gen-6:8": {
    "greek": "וְנֹחַ מָצָא חֵן בְּעֵינֵי יְהוָה",
    "translit": "veNoach matsa chen be'einei Adonai",
    "interlinear": [
      {
        "greek": "וְנֹחַ",
        "translit": "veNoach",
        "gloss": "Y Noé",
        "parse": "conjuncion + nombre propio (noaj = descanso)"
      },
      {
        "greek": "מָצָא",
        "translit": "matsa",
        "gloss": "halló",
        "parse": "qal perfecto 3ms (matsá = hallar)"
      },
      {
        "greek": "חֵן",
        "translit": "chen",
        "gloss": "gracia, favor",
        "parse": "sustantivo (jen = gracia; juego con Noaj)"
      },
      {
        "greek": "בְּעֵינֵי יְהוָה",
        "translit": "be'einei Adonai",
        "gloss": "ante los ojos de Jehová",
        "parse": "preposicion + sustantivo dual + nombre divino"
      }
    ],
    "note": "Texto hebreo (BHS). Hay paronomasia entre 'Noaj' (Noé) y 'jen' (gracia): el nombre del patriarca se vuelve paradigma del favor inmerecido. 'Matsá jen' (hallar gracia) antecede a toda descripción moral: la justicia de Noé es fruto, no causa. Pablo en Ef 2:8-9 formulará el mismo principio: la salvación es por gracia mediante la fe, no por obras."
  },
  "gen-12:1-3": {
    "greek": "וַיֹּאמֶר יְהוָה אֶל-אַבְרָם לֶךְ-לְךָ מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ וּמִבֵּית אָבִיךָ אֶל-הָאָרֶץ אֲשֶׁר אַרְאֶךָּ ... וְנִבְרְכוּ בְךָ כֹּל מִשְׁפְּחֹת הָאֲדָמָה",
    "translit": "vayomer Adonai el-Avram lech-lecha me'artzecha umimoladtecha umibeit avicha el-ha'arets asher areka ... venivrechu becha kol mishpechot ha'adamah",
    "interlinear": [
      {
        "greek": "לֶךְ-לְךָ",
        "translit": "lech-lecha",
        "gloss": "vé por ti (para ti)",
        "parse": "imperativo + preposicion con sufijo (halaj = ir)"
      },
      {
        "greek": "מֵאַרְצְךָ וּמִמּוֹלַדְתְּךָ וּמִבֵּית אָבִיךָ",
        "translit": "me'artzecha umimoladtecha umibeit avicha",
        "gloss": "de tu tierra, de tu parentela, de la casa de tu padre",
        "parse": "tres preposiciones min + sustantivos con sufijo"
      },
      {
        "greek": "אֶל-הָאָרֶץ אֲשֶׁר אַרְאֶךָּ",
        "translit": "el-ha'arets asher areka",
        "gloss": "a la tierra que te mostraré",
        "parse": "preposicion + articulo + sustantivo + relativa + hifil imperfecto 1cs (raá = mostrar)"
      },
      {
        "greek": "וְנִבְרְכוּ בְךָ כֹּל מִשְׁפְּחֹת הָאֲדָמָה",
        "translit": "venivrechu becha kol mishpechot ha'adamah",
        "gloss": "y serán benditas en ti todas las familias de la tierra",
        "parse": "pual imperfecto 3mp (baraj = bendecir) + preposicion + sustantivo + sustantivo"
      }
    ],
    "note": "Texto hebreo (BHS). El llamado abrahámico es contraoferta a Babel: 'lech-lecha' (vete para ti) rompe con la tierra, la parentela y la casa paterna. La promesa universal ('todas las familias de la tierra') se cumplirá en Cristo (Ga 3:8). Pedro en Hch 3:25 la aplica al evangelio: la bendición abraza a todas las naciones mediante la simiente, que es Cristo (Ga 3:16)."
  },
  "gen-12:7": {
    "greek": "וַיֵּרָא יְהוָה אֶל-אַבְרָם וַיֹּאמֶר לְזַרְעֲךָ אֶתֵּן אֶת-הָאָרֶץ הַזֹּאת",
    "translit": "vayera Adonai el-Avram vayomer lezar'acha eten et-ha'arets hazot",
    "interlinear": [
      {
        "greek": "וַיֵּרָא",
        "translit": "vayera",
        "gloss": "Y se apareció",
        "parse": "nifal imperfecto con vav consecutivo 3ms (raá = ver, aparecerse)"
      },
      {
        "greek": "יְהוָה אֶל-אַבְרָם",
        "translit": "Adonai el-Avram",
        "gloss": "Jehová a Abram",
        "parse": "nombre divino + preposicion + nombre propio"
      },
      {
        "greek": "לְזַרְעֲךָ",
        "translit": "lezar'acha",
        "gloss": "a tu simiente",
        "parse": "preposicion + sustantivo (zera = simiente) + sufijo 2ms"
      },
      {
        "greek": "אֶתֵּן אֶת-הָאָרֶץ הַזֹּאת",
        "translit": "eten et-ha'arets hazot",
        "gloss": "daré esta tierra",
        "parse": "qal imperfecto 1cs (natán = dar) + partícula + articulo + sustantivo"
      }
    ],
    "note": "Texto hebreo (BHS). 'Vayera' (se apareció) marca la teofanía: Yahvé se deja ver para sellar la promesa. 'Zera' (simiente) es singular colectiva; Pablo en Ga 3:16 la interpreta cristológicamente: la simiente es Cristo. La tierra es don, no conquista: Abraham la recibe en promesa y la posee por fe."
  },
  "gen-15:6": {
    "greek": "וְהֶאֱמִן בַּיהוָה וַיַּחְשְׁבֶהָ לּוֹ צְדָקָה",
    "translit": "vehe'emin baAdonai vayachsheveha lo tzedakah",
    "interlinear": [
      {
        "greek": "וְהֶאֱמִן",
        "translit": "vehe'emin",
        "gloss": "Y creyó",
        "parse": "hifil perfecto 3ms con vav (he'emin = creer, aman = firme)"
      },
      {
        "greek": "בַּיהוָה",
        "translit": "baAdonai",
        "gloss": "en Jehová",
        "parse": "preposicion b + articulo + nombre divino"
      },
      {
        "greek": "וַיַּחְשְׁבֶהָ",
        "translit": "vayachsheveha",
        "gloss": "y se lo contó",
        "parse": "qal imperfecto con vav consecutivo 3ms + sufijo 3fs (chashav = pensar, contar, imputar)"
      },
      {
        "greek": "לּוֹ צְדָקָה",
        "translit": "lo tzedakah",
        "gloss": "a él por justicia",
        "parse": "preposicion + sufijo + sustantivo (tsedaká = justicia, rectitud)"
      }
    ],
    "note": "Texto hebreo (BHS). Versículo fundacional de la justificación por la fe. 'He'emin' (creyó, hifil de aman) es confianza firme en la palabra divina. 'Chashav' (contar, imputar) es término contable y forense: Dios acredita justicia a Abraham no por obras sino por fe. Pablo (Ro 4:3; Ga 3:6) y Santiago (Stg 2:23) lo citan, mostrando su centralidad para el evangelio."
  },
  "gen-17:1": {
    "greek": "וַיְהִי אַבְרָם בֶּן-תִּשְׁעִים שָׁנָה וְתֵשַׁע שָׁנִים וַיֵּרָא יְהוָה אֶל-אַבְרָם וַיֹּאמֶר אֵלָיו אֲנִי-אֵל שַׁדַּי הִתְהַלֵּךְ לְפָנַי וֶהְיֵה תָמִים",
    "translit": "vayehi Avram ben-tish'im shanah vetesha shanim vayera Adonai el-Avram vayomer elav ani-El Shaddai hit'halech lefanai vehyeh tamim",
    "interlinear": [
      {
        "greek": "בֶּן-תִּשְׁעִים שָׁנָה וְתֵשַׁע שָׁנִים",
        "translit": "ben-tish'im shanah vetesha shanim",
        "gloss": "hijo de noventa y nueve años",
        "parse": "sustantivo + número + sustantivo"
      },
      {
        "greek": "אֲנִי-אֵל שַׁדַּי",
        "translit": "ani-El Shaddai",
        "gloss": "Yo soy El Shaddai (Dios Todopoderoso)",
        "parse": "pronombre + nombre divino (shaddai, etimología discutida)"
      },
      {
        "greek": "הִתְהַלֵּךְ לְפָנַי",
        "translit": "hit'halech lefanai",
        "gloss": "anda delante de mí",
        "parse": "hitpael imperativo (halaj = andar, reflexivo-recíproco)"
      },
      {
        "greek": "וֶהְיֵה תָמִים",
        "translit": "vehyeh tamim",
        "gloss": "y sé perfecto",
        "parse": "qal imperativo + adjetivo (tamim = integro, sin tacha)"
      }
    ],
    "note": "Texto hebreo (BHS). 'El Shaddai' (Dios Todopoderoso) es nombre divino asociado al pacto de circuncisión. 'Hit'halech lefanai' (anda delante de mí) evoca el caminar de Enoc y Noé. 'Tamim' (perfecto, íntegro) no es perfección absoluta sino consagración total: el pacto exige una vida sin reservas. El Nuevo Testamento aplicará este lenguaje a la santidad cristiana."
  },
  "gen-18:14": {
    "greek": "הֲיִפָּלֵא מִיְהוָה דָּבָר לְמוֹעֵד אָשׁוּב אֵלֶיךָ כָּעֵת חַיָּה וּלְשָׂרָה בֵן",
    "translit": "hayipale meAdonai davar lemo'ed ashuv eleicha ka'et chayah uleSara ben",
    "interlinear": [
      {
        "greek": "הֲיִפָּלֵא",
        "translit": "hayipale",
        "gloss": "¿Hay cosa demasiado maravillosa?",
        "parse": "niphal imperfecto 3ms (palá = ser maravilloso, extraordinario)"
      },
      {
        "greek": "מִיְהוָה דָּבָר",
        "translit": "meAdonai davar",
        "gloss": "para Jehová alguna cosa",
        "parse": "preposicion min + nombre divino + sustantivo (davar = palabra, cosa)"
      },
      {
        "greek": "לְמוֹעֵד",
        "translit": "lemo'ed",
        "gloss": "en el tiempo señalado",
        "parse": "preposicion + sustantivo (mo'ed = cita, tiempo fijado)"
      },
      {
        "greek": "אָשׁוּב אֵלֶיךָ כָּעֵת חַיָּה",
        "translit": "ashuv eleicha ka'et chayah",
        "gloss": "volveré a ti en el tiempo de vida",
        "parse": "qal imperfecto 1cs (shuv = volver) + preposicion + sustantivo"
      },
      {
        "greek": "וּלְשָׂרָה בֵן",
        "translit": "uleSara ben",
        "gloss": "y Sara tendrá un hijo",
        "parse": "preposicion + nombre propio + sustantivo"
      }
    ],
    "note": "Texto hebreo (BHS). 'Hayipale meAdonai davar' formula la teología de la omnipotencia: nada es demasiado para Yahvé. El 'mo'ed' (tiempo señalado) subraya la soberanía cronológica de Dios. La pregunta retórica funda la esperanza contra esperanza de Romanos 4: la fe se apoya en el Dios que da vida a los muertos y llama a las cosas que no son como si fueran."
  },
  "gen-22:2": {
    "greek": "וַיֹּאמֶר קַח-נָא אֶת-בִּנְךָ אֶת-יְחִידְךָ אֲשֶׁר-אָהַבְתָּ אֶת-יִצְחָק וְלֶךְ-לְךָ אֶל-אֶרֶץ הַמֹּרִיָּה וְהַעֲלֵהוּ שָׁם לְעֹלָה",
    "translit": "vayomer kach-na et-bincha et-yechidcha asher-ahavta et-Yitzchak ve'lech-lecha el-eretz haMoriyah veha'alehu sham le'olah",
    "interlinear": [
      {
        "greek": "קַח-נָא",
        "translit": "kach-na",
        "gloss": "Toma ahora",
        "parse": "qal imperativo 2ms (laqaj = tomar) + partícula de cortesía (na)"
      },
      {
        "greek": "אֶת-בִּנְךָ אֶת-יְחִידְךָ",
        "translit": "et-bincha et-yechidcha",
        "gloss": "a tu hijo, tu único",
        "parse": "partícula + sustantivo + sufijo + partícula + adjetivo + sufijo (yachid = único)"
      },
      {
        "greek": "אֲשֶׁר-אָהַבְתָּ",
        "translit": "asher-ahavta",
        "gloss": "a quien amas",
        "parse": "relativa + qal perfecto 2ms (ahev = amar)"
      },
      {
        "greek": "אֶל-אֶרֶץ הַמֹּרִיָּה",
        "translit": "el-eretz haMoriyah",
        "gloss": "a la tierra de Moria",
        "parse": "preposicion + sustantivo + nombre propio (Moriah, vinculado a raá = ver)"
      },
      {
        "greek": "וְהַעֲלֵהוּ שָׁם לְעֹלָה",
        "translit": "veha'alehu sham le'olah",
        "gloss": "y ofrécelo allí en holocausto",
        "parse": "hifil imperativo + sufijo + adverbio + sustantivo (olah = lo que sube, holocausto)"
      }
    ],
    "note": "Texto hebreo (BHS). La akedá (atadura) de Isaac es la prueba suprema. 'Yechidja' (tu único) prefigura al Hijo unigénito (Jn 3:16). 'Asher-ahavta' (a quien amas) evoca la voz del bautismo: 'Este es mi Hijo amado' (Mr 1:11). Moria, donde Salomón edificará el templo (2 Cr 3:1), y, según tradición, el Gólgota, concentra la geografía redentora."
  },
  "gen-22:8": {
    "greek": "וַיֹּאמֶר אַבְרָהָם אֱלֹהִים יִרְאֶה-לּוֹ הַשֶּׂה לְעֹלָה בְּנִי",
    "translit": "vayomer Avraham elohim yireh-lo haseh le'olah bni",
    "interlinear": [
      {
        "greek": "וַיֹּאמֶר אַבְרָהָם",
        "translit": "vayomer Avraham",
        "gloss": "Y respondió Abraham",
        "parse": "qal imperfecto con vav + nombre propio"
      },
      {
        "greek": "אֱלֹהִים יִרְאֶה-לּוֹ",
        "translit": "elohim yireh-lo",
        "gloss": "Dios se proveerá",
        "parse": "sustantivo + qal imperfecto 3ms (raá = ver, proveer) + preposicion con sufijo"
      },
      {
        "greek": "הַשֶּׂה לְעֹלָה",
        "translit": "haseh le'olah",
        "gloss": "el cordero para el holocausto",
        "parse": "articulo + sustantivo (seh = cordero) + preposicion + sustantivo"
      },
      {
        "greek": "בְּנִי",
        "translit": "bni",
        "gloss": "hijo mío",
        "parse": "sustantivo + sufijo 1cs (ben = hijo)"
      }
    ],
    "note": "Texto hebreo (BHS). 'Yireh-lo' (verá/proveerá para sí) funda el nombre 'Yahvé Jireh' (el Señor proveerá). El cordero sustitutivo es don divino, no invención humana. La frase profética se cumple en el carnero del zarzal y, ulteriormente, en Cristo, Cordero de Dios que quita el pecado del mundo (Jn 1:29)."
  },
  "gen-28:12": {
    "greek": "וַיַּחֲלֹם וְהִנֵּה סֻלָּם מֻצָּב אַרְצָה וְרֹאשׁוֹ מַגִּיעַ הַשָּׁמָיְמָה וְהִנֵּה מַלְאֲכֵי אֱלֹהִים עֹלִים וְיֹרְדִים בּוֹ",
    "translit": "vayachalom vehineh sulam mutzav artsah verosho maggia hashamaymah vehineh mal'achei elohim olim veyordim bo",
    "interlinear": [
      {
        "greek": "וַיַּחֲלֹם",
        "translit": "vayachalom",
        "gloss": "Y soñó",
        "parse": "qal imperfecto con vav consecutivo 3ms (jalam = soñar)"
      },
      {
        "greek": "סֻלָּם מֻצָּב אַרְצָה",
        "translit": "sulam mutzav artsah",
        "gloss": "una escalera apoyada en tierra",
        "parse": "sustantivo (sulam, hapax) + participio pasivo (natsav = estar parado) + adverbio"
      },
      {
        "greek": "וְרֹאשׁוֹ מַגִּיעַ הַשָּׁמָיְמָה",
        "translit": "verosho maggia hashamaymah",
        "gloss": "y su cima llegaba al cielo",
        "parse": "sustantivo + participio (naga = tocar) + adverbio"
      },
      {
        "greek": "מַלְאֲכֵי אֱלֹהִים עֹלִים וְיֹרְדִים בּוֹ",
        "translit": "mal'achei elohim olim veyordim bo",
        "gloss": "ángeles de Dios subían y descendían en ella",
        "parse": "sustantivo + sustantivo + participios qal (alá = subir, yarad = bajar)"
      }
    ],
    "note": "Texto hebreo (BHS). 'Sulam' (escalera) es hapax del AT: puente entre cielo y tierra. La teofanía funda Betel (casa de Dios). Jesús en Jn 1:51 se aplica la imagen: el Hijo del Hombre es la escalera verdadera, el acceso entre Dios y los hombres. La geografía sagrada del templo se cristologiza: Cristo es el nuevo Betel."
  },
  "gen-32:28": {
    "greek": "וַיֹּאמֶר לֹא יַעֲקֹב יֵאָמֵר עוֹד שִׁמְךָ כִּי אִם-יִשְׂרָאֵל כִּי-שָׂרִיתָ עִם-אֱלֹהִים וְעִם-אֲנָשִׁים וַתּוּכָל",
    "translit": "vayomer lo Ya'akov ye'amer od shimcha ki im-Yisrael ki sarita im-Elohim ve'im-anashim vatuchal",
    "interlinear": [
      {
        "greek": "לֹא יַעֲקֹב יֵאָמֵר עוֹד שִׁמְךָ",
        "translit": "lo Ya'akov ye'amer od shimcha",
        "gloss": "No se dirá más Jacob tu nombre",
        "parse": "negación + nombre propio + nifal imperfecto 3ms (amar) + adverbio + sustantivo + sufijo"
      },
      {
        "greek": "כִּי אִם-יִשְׂרָאֵל",
        "translit": "ki im-Yisrael",
        "gloss": "sino Israel",
        "parse": "conjunciones + nombre propio (Yisrael)"
      },
      {
        "greek": "כִּי-שָׂרִיתָ עִם-אֱלֹהִים וְעִם-אֲנָשִׁים",
        "translit": "ki-sarita im-Elohim ve'im-anashim",
        "gloss": "pues has luchado con Dios y con hombres",
        "parse": "conjuncion + qal perfecto 2ms (saré = luchar) + preposiciones"
      },
      {
        "greek": "וַתּוּכָל",
        "translit": "vatuchal",
        "gloss": "y has prevalecido",
        "parse": "qal imperfecto con vav consecutivo 2ms (yajol = poder, prevalecer)"
      }
    ],
    "note": "Texto hebreo (BHS). El cambio de nombre es cambio de identidad: Jacob (el que toma por el calcañar, el suplantador) se vuelve Israel (el que lucha con Dios). 'Sarita' (luchaste) y 'Yisrael' comparten raíz. La cojera subsiguiente es herida bendita. Oseas 12 recupera el episodio como paradigma de la oración perseverante."
  },
  "gen-37:7": {
    "greek": "הִנֵּה אֲנַחְנוּ מְאַלְּמִים אֲלֻמִּים בְּתוֹךְ הַשָּׂדֶה וְהִנֵּה קָמָה אֲלֻמָּתִי וְגַם-נִצָּבָה וְהִנֵּה תָסֻבְנָה אֲלֻמֹּתֵיכֶם וַתִּשְׁתַּחֲוֶינָה לַאֲלֻמָּתִי",
    "translit": "hineh anachnu me'alimim alumim betoch hasadeh vehineh kamah alumati vegam-nitzavah vehineh tasuvnah alumoteichem vetishtachavenah le'alumati",
    "interlinear": [
      {
        "greek": "מְאַלְּמִים אֲלֻמִּים",
        "translit": "me'alimim alumim",
        "gloss": "estábamos atando gavillas",
        "parse": "piel participio + sustantivo (alumá = gavilla)"
      },
      {
        "greek": "בְּתוֹךְ הַשָּׂדֶה",
        "translit": "betoch hasadeh",
        "gloss": "en medio del campo",
        "parse": "preposicion + articulo + sustantivo"
      },
      {
        "greek": "וְהִנֵּה קָמָה אֲלֻמָּתִי וְגַם-נִצָּבָה",
        "translit": "vehineh kamah alumati vegam-nitzavah",
        "gloss": "y he aquí que mi gavilla se levantó y se puso derecha",
        "parse": "partícula + qal perfecto 3fs (qum = levantarse) + sustantivo + nifal perfecto 3fs"
      },
      {
        "greek": "וַתִּשְׁתַּחֲוֶינָה לַאֲלֻמָּתִי",
        "translit": "vetishtachavenah le'alumati",
        "gloss": "y se inclinaron a mi gavilla",
        "parse": "hishtafel imperfecto con vav 3fp (jistajavá = postrarse)"
      }
    ],
    "note": "Texto hebreo (BHS). El sueño de las gavillas es profecía simbólica: los hermanos se postrarán ante José. 'Jistajavá' (postrarse, adorar) reaparecerá en el cumplimiento (Gn 42:6). Los sueños josefinos son palabra profética cuya verificación se demora años. En el NT, otro José recibirá revelación onírica en torno al nacimiento del Mesías (Mt 1:20)."
  },
  "gen-45:7": {
    "greek": "וַיִּשְׁלָחֵנִי אֱלֹהִים לִפְנֵיכֶם לָשׂוּם לָכֶם שְׁאֵרִית בָּאָרֶץ וּלְהַחֲיֹת לָכֶם לִפְלֵיטָה גְּדֹלָה",
    "translit": "vayishlacheini elohim lifneichem lasum lachem she'erit ba'aretz ule'hachayot lachem lifleitah gedolah",
    "interlinear": [
      {
        "greek": "וַיִּשְׁלָחֵנִי אֱלֹהִים",
        "translit": "vayishlacheini elohim",
        "gloss": "Y me envió Dios",
        "parse": "qal imperfecto con vav consecutivo 3ms + sufijo (shalaj = enviar)"
      },
      {
        "greek": "לִפְנֵיכֶם",
        "translit": "lifneichem",
        "gloss": "delante de vosotros",
        "parse": "preposicion + sustantivo + sufijo 2mp"
      },
      {
        "greek": "לָשׂוּם לָכֶם שְׁאֵרִית בָּאָרֶץ",
        "translit": "lasum lachem she'erit ba'aretz",
        "gloss": "para constituir remanente en la tierra",
        "parse": "qal infinitivo (sum = poner) + preposicion + sustantivo (she'erit = remanente) + preposicion + articulo + sustantivo"
      },
      {
        "greek": "וּלְהַחֲיֹת לָכֶם לִפְלֵיטָה גְּדֹלָה",
        "translit": "ule'hachayot lachem lifleitah gedolah",
        "gloss": "y para preservaros vida por grande liberación",
        "parse": "piel infinitivo (jayá = vivir, preservar vivo) + preposicion + sustantivo (pleitá = escape, liberación) + adjetivo"
      }
    ],
    "note": "Texto hebreo (BHS). 'She'erit' (remanente) y 'pleitá' (liberación) son categorías teológicas centrales: Dios preserva un resto para cumplir la promesa. La misión josefina es tipológicamente misionera: 'enviado delante' para preservar vida. Cristo, enviado por el Padre, cumplirá esta lógica de preservación escatológica (Jn 3:17)."
  },
  "gen-50:20": {
    "greek": "וְאַתֶּם חֲשַׁבְתֶּם עָלַי רָעָה אֱלֹהִים חֲשָׁבָהּ לְטֹבָה בַּעֲבוּר עֲשׂוֹת כַּיּוֹם הַזֶּה לְהַחֲיֹת עַם-רָב",
    "translit": "ve'atem chashavtem alai ra'ah elohim cheshavah letovah ba'avur asot kayom hazeh lehachayot am-rav",
    "interlinear": [
      {
        "greek": "וְאַתֶּם חֲשַׁבְתֶּם עָלַי רָעָה",
        "translit": "ve'atem chashavtem alai ra'ah",
        "gloss": "Y vosotros pensasteis contra mí mal",
        "parse": "pronombre + qal perfecto 2mp (chashav) + preposicion + sufijo + sustantivo (ra)"
      },
      {
        "greek": "אֱלֹהִים חֲשָׁבָהּ לְטֹבָה",
        "translit": "elohim cheshavah letovah",
        "gloss": "Dios lo pensó para bien",
        "parse": "sustantivo + qal perfecto 3ms + sufijo 3fs + preposicion + sustantivo (tov)"
      },
      {
        "greek": "בַּעֲבוּר עֲשׂוֹת כַּיּוֹם הַזֶּה",
        "translit": "ba'avur asot kayom hazeh",
        "gloss": "para hacer como en este día",
        "parse": "conjuncion + qal infinitivo (asá) + preposicion + sustantivo + adjetivo"
      },
      {
        "greek": "לְהַחֲיֹת עַם-רָב",
        "translit": "lehachayot am-rav",
        "gloss": "para preservar con vida a un pueblo grande",
        "parse": "piel infinitivo (jayá) + sustantivo + adjetivo (rav = mucho, grande)"
      }
    ],
    "note": "Texto hebreo (BHS). El versículo cierra Génesis con la más densa teología de la providencia. El mismo verbo 'chashav' (pensar, planear) se aplica a los hermanos (mal) y a Dios (bien): la soberanía divina no anula la responsabilidad humana sino que la integra en un propósito superior. Romanos 8:28 universalizará el principio: todas las cosas concurren al bien de los amados de Dios."
  }
};

const GLOSSARY = {
  "Creación": "Acción divina por la cual Dios llama a la existencia lo que no existe (Ro 4:17). En Gn 1, Dios crea por su palabra ('y dijo Dios...') en seis días y reposa el séptimo. La creación es ex nihilo implícita: 'bará', reservado a Dios, no admite material previo. La doctrina funda la bondad del mundo material, la dignidad de la criatura y la esperanza de la nueva creación (Ap 21).",
  "Pacto": "Del hebreo 'berit'. Acuerdo soberano de Dios con el hombre, no contrato entre iguales. En Génesis aparecen: el pacto con Noé (9:8-17, cósmico, signo del arcoíris), el pacto abrahámico (15, 17, simiente-bendición-tierra) y el pacto renovado con Isaac y Jacob. Los pactos son por gracia, sellan la promesa y apuntan al nuevo pacto en Cristo (Jer 31; Lc 22:20).",
  "Promesa": "Palabra divina que anticipa un cumplimiento futuro. En Génesis, las promesas a los patriarcas (simiente, tierra, bendición universal) son el hilo conductor. Abraham las recibe por fe (He 11:8-19). La promesa no es vaga esperanza sino palabra jurada que sostiene la peregrinación. Pablo en Romanos 4 y Gálatas 3 funda la justificación por la fe en la promesa abrahámica.",
  "Bendición": "Del hebreo 'baraj'. Acción divina o humana de conferir bienestar, vida y presencia. En Génesis, Dios bendice la creación (1:22,28), el séptimo día (2:3), a Abraham (12:2-3) y a los patriarcas. La bendición abrahámica es universal: 'en ti serán benditas todas las familias de la tierra'. Cristo es la bendición final (Hch 3:25-26; Ga 3:14).",
  "Simiente": "Del hebreo 'zera'. Descendencia, linaje. En Gn 3:15 (protoevangelio), la 'simiente de la mujer' es el vencedor de la serpiente. En Abraham, la simiente es multitud y, particularmente, Cristo (Ga 3:16). La categoría teológica de la simiente vincula creación, promesa y cumplimiento cristológico. Es a la vez colectiva (el pueblo) y singular (el Mesías).",
  "Tipo": "Del griego 'typos' (figura, modelo). Persona, evento o institución del AT que prefigura una realidad superior del NT. En Génesis: Adán (tipo de Cristo, Ro 5:14), Abel (justo asesinado), Noé (bautismo, 1 P 3:20-21), Melquisedec (sacerdocio, He 7), Isaac (sacrificio, resurrección tipológica, He 11:19), José (humillación y exaltación). El tipo nunca anula el sentido literal.",
  "Figura": "En teología bíblica, persona o acontecimiento del AT que prefigura a Cristo o a su obra. Génesis es libro de figuras: Adán (primer hombre), Abel (sangre del justo), Noé (arca), Melquisedec (sacerdote-rey), Isaac (hijo de la promesa), Jacob (escalera), Judá (garante), José (preservador). Pablo usa 'typos' explícitamente para Adán en Ro 5:14.",
  "Imagen de Dios": "Del hebreo 'tselem Elohim'. Dignidad constitutiva del ser humano (Gn 1:26-27). No es algo que el hombre tiene sino lo que el hombre es: racionalidad, moralidad, relationalidad, mandato cultural. La imagen fue dañada por la caída pero no abolida (Gn 9:6). Cristo es la imagen perfecta (Col 1:15; 2 Co 4:4). La santificación restaura la imagen conforme a Cristo (Col 3:10).",
  "Protoevangelio": "Del griego 'protos' (primero) + 'evangelion' (evangelio). La promesa de Gn 3:15, primera noticia de redención tras la caída. La 'simiente de la mujer' herirá la cabeza de la serpiente, anticipando la victoria de Cristo sobre Satanás. La tradición patrística y reformada lo reconoce como 'primer evangelio'. Se cumple históricamente en la cruz (Ga 4:4; 1 Jn 3:8; Ap 12).",
  "Arameo": "Lengua semítica emparentada con el hebreo. En el segundo milenio a.C., era la lengua de los arameos y luego lengua franca del Imperio Persa. Algunas secciones tardías del AT están en arameo (Dn 2:4-7:28; Esd 4:8-6:18). Génesis, sin embargo, está escrito en hebreo bíblico clásico, con arameismos menores.",
  "Hebreo bíblico": "Lengua semítica del antiguo Israel, emparentada con el ugarítico, el fenicio y el arameo. Se escribe con consonantes; las vocales fueron fijadas por los masoretas (siglos VI-X d.C.) con signos diacríticos. El hebreo de Génesis es clásico, con arcaísmos y juegos de palabras (adán/adamah, Noaj/jen). Es la lengua original del Pentateuco.",
  "BHS": "Biblia Hebraica Stuttgartensia. Edición crítica del texto masorético del AT, base para la exégesis moderna. Preparada por Karl Elliger y Wilhelm Rudolph (Stuttgart, 1967/1977). Sigue el Códice de Leningrado (B19a, año 1008 d.C.). Las notas críticas registran variantes en los Rollos del Mar Muerto, la Septuaginta y las versiones antiguas.",
  "Masoreta": "Del hebreo 'masorah' (tradición). Eruditos judíos (siglos VI-X d.C.) que fijaron la pronunciación y el texto consonántico del AT mediante signos vocálicos, acentos y notas. El texto masorético es la base de las traducciones modernas del AT. Los masoretas preservaron con reverencia el texto recibido, contando letras y palabras para evitar errores.",
  "Septuaginta": "Versión griega del AT realizada en Alejandría (siglos III-II a.C.), atribuida a 72 traductores. Abreviada LXX. Fue la Biblia de los apóstoles y de la iglesia primitiva. Las citas del AT en el NT suelen seguir la LXX. Donde difiere del texto masorético, ayuda a reconstruir el texto hebreo original. La LXX de Génesis es generalmente fiel al hebreo.",
  "Adán": "Del hebreo 'adam' (hombre, humano), vinculado a 'adamah' (tierra). En Gn 1-2, primer hombre, formado del polvo y animado por el soplo divino. Pablo contrasta al primer Adán (alma viviente, desobediente) con Cristo, el postrer Adán (espíritu vivificante, obediente: 1 Co 15:45; Ro 5:12-21). La tipología Adán/Cristo es clave de la teología paulina.",
  "Eva": "Del hebreo 'chavah' (viviente). En Gn 2:23, 'mujer' (ishah) sacada del hombre (ish); en Gn 3:20, llamada 'Eva' por ser madre de los vivientes. En Gn 3:15, receptora del protoevangelio. Pablo en 1 Timoteo 2:13-15 y 1 Corintios 11:8-12 medita el orden de la creación. Eva prefigura a la iglesia, esposa del postrer Adán (Ef 5).",
  "Noé": "Del hebreo 'Noaj' (descanso). Justo, perfecto en su generación, caminó con Dios (Gn 6:9). Halló gracia (jen, juego con su nombre) ante Yahvé. Construyó el arca, preservó a la creación del diluvio y recibió el pacto del arcoíris. Su embriaguez (Gn 9) muestra que la gracia no perfecciona al hombre de inmediato. Pedro lo presenta como tipo del bautismo (1 P 3:20-21).",
  "Arca": "Del hebreo 'tevah' (caja, arca). En Gn 6-8, la embarcación de madera resinosa que preservó a Noé y a los suyos del diluvio. No tiene timón: Dios gobierna. Las dimensiones (300x50x30 codos) tienen proporciones de templo. Pedro lee el agua del diluvio como figura del bautismo que nos salva por la resurrección de Cristo (1 P 3:20-21).",
  "Arcoíris": "Del hebreo 'qeshet' (arco, normalmente arma). En Gn 9:13-16, señal del pacto noético: el arco de guerra colgado en el cielo se vuelve señal de paz. Dios promete no destruir nuevamente la tierra con diluvio. Apocalipsis 4:3 reutiliza el arcoíris alrededor del trono, declarando la fidelidad cósmica del Dios que juzgará y renovará.",
  "Babel": "Del hebreo 'Bavel' (Babilonia), jugado con 'balal' (confundir). En Gn 11, la torre cuya cima pretendía llegar al cielo. 'Hagámonos un nombre' expresa el pecado fundacional del orgullo colectivo. Dios confunde las lenguas y dispersa. Pentecostés (Hch 2) no uniforma sino que redime la diversidad. Apocalipsis 18 profetiza la caída de Babilonia mística.",
  "Abraham": "Del hebreo 'Avraham' (padre de multitudes), antes 'Avram' (padre exaltado). Llamado en Gn 12, recibe el pacto (15, 17), justificado por la fe (15:6), probado en el sacrificio de Isaac (22). Pablo lo presenta como padre de todos los creyentes (Ro 4). Santiago lo muestra justificado por las obras (Stg 2). La fe abrahámica es modelo del NT.",
  "Circuncisión": "Del hebreo 'mul' (circuncidar). En Gn 17, señal del pacto abrahámico, exigida a todo varón al octavo día. Sello de la justicia por la fe que Abraham tenía estando incircunciso (Ro 4:11). El NT interioriza la señal: circuncisión del corazón (Dt 30:6; Ro 2:29; Col 2:11-12). El bautismo sustituye a la circuncisión como señal del nuevo pacto.",
  "Isaac": "Del hebreo 'Yitzchak' (él ríe). Hijo de la promesa, nacido de Sara estéril a los 90 años. Su nombre recuerda la risa de Abraham y Sara. En Gn 22, atado para el sacrificio y sustituido por el carnero. Pablo lo usa como hijo de la promesa (Ro 9:7; Ga 4:28). Hebreos 11:19 ve en su restitución tipo de la resurrección.",
  "Jacob": "Del hebreo 'Ya'akov' (el que toma por el calcañar, suplantador). Hijo de Isaac, hermano de Esaú. Compra la primogenitura, recibe la bendición por engaño, sueña la escalera de Betel, lucha con el ángel y es renombrado Israel (Gn 32). Padre de las doce tribus. La transformación de Jacob a Israel es tipo de conversión: la gracia cambia el nombre y la cojera.",
  "Israel": "Nombre dado a Jacob tras la lucha nocturna (Gn 32:28). 'Yisrael' significa 'el que lucha con Dios' (de 'saré' = luchar). Designa al patriarca, al pueblo descendiente de las doce tribus y, paulinamente, a la comunidad espiritual de los creyentes (Ro 9:6; Ga 6:16). Apocalipsis 7 enumera las tribus como imagen del pueblo sellado.",
  "Judá": "Cuarto hijo de Jacob y Lea. En Gn 37, propuso vender a José; en Gn 44, se ofrece como garante de Benjamín. La transformación habilita la profecía de Gn 49:10: el cetro no se apartará de Judá hasta que venga Siloh. De Judá nace David y, según la carne, Cristo (Mt 1:2-3; Heb 7:14). El 'león de la tribu de Judá' es título mesiánico (Ap 5:5).",
  "José": "Hijo preferido de Jacob y Raquel. Soñador, vendido por sus hermanos, tentado, preso, intérprete de sueños, exaltado sobre Egipto. Su vida es arquetipo de la providencia (Gn 50:20) y tipo de Cristo: rechazado por los suyos, exaltado para preservar al pueblo. Esteban (Hch 7:9-10) lo presenta como ejemplo del justo perseguido y rescatado por Dios.",
  "Providencia": "Del latín 'providentia' (pre-visión). Doctrina bíblica del gobierno soberano de Dios sobre la creación y la historia. En Gn 50:20, su formulación clásica: la maldad humana es real, pero Dios la integra en su propósito de salvación. Romanos 8:28 universaliza el principio. La providencia no anula la responsabilidad humana: ambas verdades se mantienen en tensión bíblica.",
  "Justificación": "Acto jurídico por el cual Dios declara justo al pecador que cree, no por obras sino por la justicia de Cristo imputada. Fundamento veterotestamentario: Gn 15:6 ('creyó Abraham a Dios y le fue contado por justicia'). Pablo lo desarrolla en Romanos 3-4 y Gálatas 3. Santiago (2:24) complementa: la fe verdadera produce obras. La justificación es por gracia, mediante la fe, por Cristo.",
  "Sacerdocio": "Función de mediación entre Dios y los hombres. En Gn 14, Melquisedec es 'sacerdote del Dios Altísimo', tipo del sacerdocio real del Mesías (Sal 110:4; Heb 7). El sacerdocio levítico se instituye en Éxodo-Levítico. Hebreos muestra que Cristo, sacerdote según el orden de Melquisedec, supera y abroga el sacerdocio levítico, ofreciéndose una vez para siempre.",
  "Melquisedec": "Del hebreo 'Malki-tsedeq' (rey de justicia). Rey de Salem (Jerusalén) y sacerdote del Dios Altísimo (Gn 14:18-20). Sin genealogía en el relato, se vuelve tipo del sacerdocio eterno del Mesías (Sal 110:4). Hebreos 7 lo desarrolla: Cristo, sacerdote 'según el orden de Melquisedec', supera al levítico. Pan y vino prefiguran la Eucaristía según la tradición.",
  "Cordero": "Del hebreo 'seh' (cordero, animal pequeño). En Gn 22:7-8, Abraham profetiza 'Dios proveerá el cordero'. En Gn 22:13, el carnero sustituye a Isaac. El cordero pascual (Ex 12) funda la tipología. Juan el Bautista lo cumple: 'He aquí el Cordero de Dios que quita el pecado del mundo' (Jn 1:29). Apocalipsis presenta al Cordero inmolado como León victorioso (Ap 5:6).",
  "Holocausto": "Del hebreo 'olah' (lo que sube). Sacrificio en el que la víctima se consume entera sobre el altar, símbolo de entrega total a Dios. En Gn 22, Isaac es pedido en holocausto; el carnero lo sustituye. El sistema levítico (Lv 1) lo regulariza. El holocausto prefigura la entrega total de Cristo, sacerdote y víctima (Heb 9-10).",
  "Angelología": "Del griego 'angelos' (mensajero). En Génesis, los ángeles aparecen como querubines guardianes (3:24), mensajeros a Abraham y Lot (18-19), protectores de Agar (16, 21) y en la escalera de Betel (28:12). Los ángeles son seres espirituales, ministeriales (Heb 1:14). Su presencia sella la trascendencia de Dios que se comunica sin ser visto directamente.",
  "Teofanía": "Del griego 'theos' (Dios) + 'phaino' (aparecer). Manifestación visible de Dios. En Génesis: a Abraham en Mamre (18), a Jacob en Betel y Peniel (28, 32), a Moisés en la zarza (Ex 3). Las teofanías preparan la encarnación: Dios se deja ver sin agotar su gloria. Juan 1:18 dice que 'nadie ha visto jamás a Dios; el unigénito Hijo... le ha dado a conocer'.",
  "Adventismo creacional": "Doctrina del séptimo día como cumplimiento escatológico. En Gn 2:1-3, Dios reposa el séptimo día, santificándolo. Hebreos 3-4 lee el reposo divino como imagen del reposo escatológico en Cristo, 'queda un reposo (sabbatismos) para el pueblo de Dios' (Heb 4:9). La creación inaugura un sábado cósmico que se consuma en la nueva creación (Ap 21-22).",
  "Sábado": "Del hebreo 'shabat' (cesar, reposar). En Gn 2:2-3, Dios reposa de su obra el séptimo día y lo santifica. En Ex 20:8-11, mandamiento del sábado fundado en la creación. En Dt 5:12-15, fundado en el éxodo. Jesús es 'Señor del sábado' (Mt 12:8). La carta a los Hebreos lo escatologiza (Heb 4:9-10). El descanso cristiano anticipa el reposo eterno.",
  "Edén": "Del hebreo 'eden' (delicia, placer). Jardín plantado por Dios en el oriente (Gn 2:8-14), morada original del hombre. Cuatro ríos lo riegan: Pisón, Guihón, Tigris y Éufrates. El Edén prefigura el templo y, escatológicamente, la nueva Jerusalén con el árbol de la vida (Ap 22:1-2). La expulsión del Edén (Gn 3:23-24) anticipa el retorno por Cristo, el nuevo Adán.",
  "Escrutinio divino": "Acción por la cual Dios examina el corazón y las obras humanas. En Gn 6:5, Dios ve que 'todo designio del corazón era de continuo solamente el mal'. En Gn 18:21, 'desciende' a verificar el clamor de Sodoma. El escrutinio no es ignorancia divina sino lenguaje condescendiente: la santidad de Dios no puede convivir con el pecado. Fundamento del juicio y de la gracia que justifica."
};

const ADDITIONAL_COMMENTS = {
  "gn1": [
    {
      "author": "Síntesis basada en Gerhard von Rad · Genesis (OTL)",
      "text": "Von Rad subraya que Gn 1:1 es proclamación, no demostración: la fe confiesa al Creador antes que argumente su existencia. 'Bará', reservado a Dios, implica creación sin material previo. El objeto doble 'cielos y tierra' es merismo que abarca la totalidad. La apertura del canon funda todo lo demás: sin creación no hay pacto, sin Creador no hay redención."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino lee en 'bereshit' la eternidad de Dios que precede al tiempo. La creación es acto libre, no necesario: Dios no crea por carencia sino por sobreabundancia de bondad. El verbo 'bará' excluye toda cooperación: la criatura no aporta nada. La doctrina de la creación funda la piedad calvinista: agradecimiento al Creador por todo don."
    }
  ],
  "gn2": [
    {
      "author": "Síntesis basada en John Walton · Genesis (NIVAC)",
      "text": "Walton propone que Gn 1 describe no la creación de la materia sino la ordenación del cosmos como templo. El Espíritu 'aleteando' es presencia activa de Dios preparando su morada. El séptimo día, no los seis anteriores, es el clímax: Dios toma posesión de su templo. La creación es liturgia antes que cosmología."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck subraya la dimensión trinitaria de la creación: del Padre, por el Hijo, en el Espíritu. El 'ruaj Elohim' aleteando es el Espíritu comunicando vida al caos. La creación ex nihilo no es especulación filosófica sino confesión bíblica: todo lo que es, es porque Dios lo llama a ser. Sin creación, no hay criatura ni pacto."
    }
  ],
  "gn3": [
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke observa que la luz del primer día precede a los astros del cuarto: el mito babilónico de Marduk desmantelado. Dios no necesita sol para iluminar: su palabra basta. La separación luz/tinieblas funda el orden moral que la caída perturbará. Pablo recoge la imagen: el evangelio es nueva creación lumínica (2 Co 4:6)."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Confesiones",
      "text": "Agustín medita que la luz primera es luz espiritual, la sabiduría eterna que ilumina toda criatura racional. Antes que los astros, está el Verbo. La creación temporal refleja la eternidad divina. La luz del primer día anticipa la luz de la fe que, brillando en el corazón, lo reforma según la imagen de Dios."
    }
  ],
  "gn4": [
    {
      "author": "Síntesis basada en Nahum Sarna · Genesis (JPS)",
      "text": "Sarna subraya el carácter antipolitéista del relato: el 'raqía' no es bóveda mítica sino imagen cosmológica re-significada. Las aguas superiores no son diosas sino criaturas. La palabra divina ordena sin combatir, a diferencia de los mitos babilónicos. La creación es desmitologización del panteón pagano."
    },
    {
      "author": "Síntesis basada en Greg Beale · The Temple and the Church's Mission",
      "text": "Beale lee el firmamento como techo cósmico del templo divino. La creación entera es morada de Dios, santuario donde el hombre ejerce el sacerdocio real. Cristo, como templo verdadero (Jn 2:21), recapitula la cosmología del Génesis. La iglesia, su cuerpo, prolonga el templo cósmico en el Espíritu (Ef 2:21)."
    }
  ],
  "gn5": [
    {
      "author": "Síntesis basada en Kenneth Mathews · Genesis 1-11:26 (NAC)",
      "text": "Mathews nota que la vegetación se crea 'según su género': el orden cósmico respeta las especies. La semilla introduce el principio de vida que se multiplica, anticipando el reino que crece (Mr 4). La bondad creada funda la teología de la encarnación: la materia puede asumir al Verbo porque fue declarada buena."
    },
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos conecta la fecundidad creada con el mandato de fructificar y multiplicarse. El reino de Dios, predicado por Jesús, retoma la lógica creadora: vida que se desborda. La parábola de la semilla (Mr 4) actualiza el mandato primordial. La redención no abroga la creación, la restaura y la lleva a plenitud."
    }
  ],
  "gn6": [
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner subraya que el sol y la luna son 'lumbreras' anónimas: la astralatría babilónica queda desmantelada. Los astros marcan tiempos litúrgicos: la creación habilita el calendario de la adoración. La luz del cuarto día corona la del primero: ahora los signos visibles sirven a la criatura racional."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Santiago llama a Dios 'Padre de las lumbreras', retomando Gn 1:14. La inmutabilidad divina contrasta con la variabilidad de los astros: las criaturas cambian, el Creador permanece. La teología de la creación fundamenta la confianza en la bondad de los dones divinos, especialmente el don perfecto del nuevo nacimiento."
    }
  ],
  "gn7": [
    {
      "author": "Síntesis basada en Gordon Wenham · Genesis 1-15 (WBC)",
      "text": "Wenham nota que los 'tanninim' (monstruos marinos) no son rivales divinos, a diferencia del mito ugarítico de Yam. La creación bíblica polemiza sin nombrar: Yahvé crea con su palabra lo que los mitos atribuyen a combates cósmicos. La bendición de fecundidad (1:22) es la primera bendición divina a criaturas no humanas."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Answering God",
      "text": "Peterson lee la creación como respuesta a Dios antes que iniciativa humana. Las aves y los pecos obedecen sin protestar: alaban al Creador con su existencia. El hombre, coronación de la creación, es convocado a sumarse a esta liturgia cósmica. El sábado sella la sinfonía de la alabanza."
    }
  ],
  "gn8": [
    {
      "author": "Síntesis basada en Victor Hamilton · Genesis 1-17 (NICOT)",
      "text": "Hamilton muestra que la creación de los animales terrestres prepara la coronación con el hombre. La repetición 'según su género' subraya el orden creado. El hombre no es especie más sino categoría única: imagen divina. Pablo contrastará al primer Adán, alma viviente, con Cristo, espíritu vivificante (1 Co 15:45)."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Surprised by Hope",
      "text": "Wright subraya que la creación material es buena y será redimida, no abandonada. La encarnación es sello divino de la bondad de la carne. La nueva creación no es escape platónico sino transfiguración cósmica (Ap 21-22). El mandato cultural del Génesis se cumple en Cristo, que reconcilia todas las cosas (Col 1:20)."
    }
  ],
  "gn9": [
    {
      "author": "Síntesis basada en Karl Barth · Church Dogmatics III/1",
      "text": "Barth lee la imagen divina en clave relacional: el hombre es 'con-socius' de Dios, ser en encuentro. El plural 'hagamos' sugiere que la imagen incluye la relationalidad intra-divina. Cristo es la imagen verdadera (Col 1:15) que funda la antropología. La imagen no es posesión sino vocación: ser para Dios y para el otro."
    },
    {
      "author": "Síntesis basada en Irenaeo de Lyon · Contra los herejes",
      "text": "Ireneo distingue 'imagen' (inmutable, lo racional y libre) y 'semejanza' (perdida por el pecado, restaurable). La imagen permanece tras la caída (Gn 9:6); la semejanza se recupera en Cristo. El Recapitulador restaura en sí lo que se perdió en Adán. La antropología ireniana fundamenta la dignidad inalienable del ser humano."
    }
  ],
  "gn10": [
    {
      "author": "Síntesis basada en Abraham Heschel · The Sabbath",
      "text": "Heschel ve el séptimo día como 'palacio en el tiempo': la santidad temporal precede a la espacial. El sábado judío es entrenamiento escatológico. El descanso no es ocio sino apertura a la presencia. La teología del sábado subvierte la tiranía del trabajo infinito y devuelve al tiempo su dignidad litúrgica."
    },
    {
      "author": "Síntesis basada en Karl Barth · Church Dogmatics III/1",
      "text": "Barth subraya que el reposo divino no es cansancio sino coronación. La creación llega a su telos el séptimo día: Dios encuentra su deleite en lo creado. El sábado es la meta hacia la cual corren los seis días. La carta a los Hebreos lo escatologiza: 'queda un reposo para el pueblo de Dios' (Heb 4:9)."
    }
  ],
  "gn11": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Creación y caída",
      "text": "Bonhoeffer medita que el hombre es 'polvo animado': humildad ontológica y dignidad teológica inseparables. El soplo divino no es parte de Dios sino don comunicado. La encarnación asume este polvo: el Verbo se hace carne (Jn 1:14). La cruz redime al polvo; la resurrección lo transfigura."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Génesis",
      "text": "Crisóstomo comenta que el soplo divino funda la realeza del hombre sobre la creación. Dios no crea desde lejos sino que se acerca, modela y respira: cercanía condescendiente. El soplo es principio de vida espiritual, no sólo biológica. El alma humana, creada directamente por Dios, lleva su huella."
    }
  ],
  "gn12": [
    {
      "author": "Síntesis basada en Gerhard von Rad · Genesis (OTL)",
      "text": "Von Rad subraya que el mandato del Edén abre la posibilidad de la obediencia libre: sin palabra divina no hay sujeto moral. La prohibición del árbol es límite creativo, no arbitrariedad. La muerte prometida ('el día que comieres') es ante todo ruptura relacional con el Creador, que se cumple ese mismo día."
    },
    {
      "author": "Síntesis basada en O. Palmer Robertson · Christ of the Covenants",
      "text": "Robertson ve en el mandato del Edén el 'pacto de obras' o 'pacto de la creación': vida por obediencia, muerte por desobediencia. La prueba es real: el hombre puede caer. Cristo, segundo Adán, cumple el pacto de obras en nuestro lugar (Ro 5:18-19). La gracia no abroga la ley, la cumple en el Hijo."
    }
  ],
  "gn13": [
    {
      "author": "Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",
      "text": "Brueggemann lee el 'no es bueno que el hombre esté solo' como primera disonancia en la creación. La alteridad es constitutiva del ser humano: la soledad niega la imagen relacional de Dios. La 'ezer kenegdó' (ayuda idónea) es par complementario, no subordinado. El matrimonio funda la comunidad humana."
    },
    {
      "author": "Síntesis basada en Juan Pablo II · Teología del cuerpo",
      "text": "Wojtyla medita que el matrimonio original refleja la imagen trinitaria: don mutuo sin apropiación. La desnudez sin vergüenza (2:25) es transparencia total. La caída introducirá el dominio y la vergüenza (3:7,16). Cristo restituye la dignidad nupcial: la iglesia es esposa del Cordero (Ef 5; Ap 19)."
    }
  ],
  "gn14": [
    {
      "author": "Síntesis basada en Claus Westermann · Genesis 1-11 (CC)",
      "text": "Westermann nota que la serpiente no niega la palabra divina sino que la tuerce: '¿conque Dios os ha dicho?'. El ataque es hermenéutico antes que moral. La duda sobre la bondad del Creador es la puerta del pecado. Apocalipsis identificará a la serpiente con Satanás, el engañador derrotado por el Cordero."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino lee la tentación como asalto a la confianza filial en Dios. La serpiente presenta al Creador como tacaño: 'Dios sabe que el día que comáis... seréis como dioses'. El orgullo es raíz de la caída. Eva debate donde debía obedecer. La fe sencilla habría rechazado la serpiente sin diálogo."
    }
  ],
  "gn15": [
    {
      "author": "Síntesis basada en John Currid · Genesis (EPSC)",
      "text": "Currid muestra la triple concupiscencia (bueno para comer, agradable a los ojos, codiciable para sabiduría) que 1 Jn 2:16 recogerá como paradigma. El pecado no es sólo acto sino desorden interior. La vergüenza y el escondite revelan la ruptura: el hombre huye de Aquel a quien antes buscaba."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck subraya que la caída es acto libre del hombre, no necesidad cósmica. El pecado entra por un hombre (Ro 5:12) y se universaliza: la muerte pasa a todos porque todos pecan. La doctrina del pecado original se ancla aquí. La gracia en Cristo superará al pecado de Adán, no en proporción sino en exceso (Ro 5:20)."
    }
  ],
  "gn16": [
    {
      "author": "Síntesis basada en Agustín de Hipona · La ciudad de Dios",
      "text": "Agustín ve en Gn 3:15 el primer anuncio del Redentor: la simiente de la mujer es Cristo, nacido de mujer (Ga 4:4), vencedor de la serpiente en la cruz. La enemistad no es natural sino puesta por Dios: la gracia abre el conflicto que terminará en victoria. La ciudad de Dios nace en esta promesa."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino llama al protoevangelio 'primera predicación del evangelio'. La simiente colectiva se particulariza en Cristo, cabeza de la iglesia. La herida en el calcañar del Redentor es la cruz; la herida en la cabeza de la serpiente es la victoria pascual. La promesa sostiene a la iglesia hasta el cumplimiento final (Ro 16:20)."
    }
  ],
  "gn17": [
    {
      "author": "Síntesis basada en Tremper Longman · Reading Genesis",
      "text": "Longman subraya que las maldiciones no son venganza sino diagnóstico del desorden cósmico. Dolor en el parto, dominio pervertido, sudor y muerte son síntomas. Pero la promesa de redención envuelve la maldición: la descendencia y la tierra seguirán. Romanos 8 universaliza: la creación gime esperando liberación."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Surprised by Hope",
      "text": "Wright lee las maldiciones como descripción, no decreto arbitrario. El pecado rompe el tejido cósmico y las consecuencias son proporcionales. La redención no es huida del mundo sino restauración de la creación caída. Apocalipsis 22 cierra el canon anunciando el fin de toda maldición: el Cordero en el trono."
    }
  ],
  "gn18": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Génesis",
      "text": "Crisóstomo comenta que el pecado 'está a la puerta como fiera': la advertencia precede al juicio. Caín es advertido, no determinado. La libertad humana se ejerce aun tras la caída. Abel, primer justo asesinado, se vuelve tipo de Cristo cuya sangre habla mejor (Heb 12:24)."
    },
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos ve en la línea de Caín y la línea de Set la polaridad que recorre la Escritura: la ciudad del hombre (4:17) frente a la línea de la promesa (4:26). La primera fraternidad termina en fratricidio; la segunda aprende a invocar el nombre de Yahvé. El conflicto de las dos ciudades atraviesa la historia (Agustín)."
    }
  ],
  "gn19": [
    {
      "author": "Síntesis basada en Meredith Kline · Kingdom Prologue",
      "text": "Kline lee los 'hijos de Dios' como hijos de la línea santa (Set) que se mezclan con las hijas de la línea de Caín. La apostasía por matrimonio mixto desencadena el juicio del diluvio. La santidad del pueblo de Dios, amenazada por asimilación, es tema recurrente en el AT y el NT (2 Co 6:14)."
    },
    {
      "author": "Síntesis basada en Claus Westermann · Genesis 1-11 (CC)",
      "text": "Westermann propone que la unión de hijos de Dios e hijas de hombres refleja mitos antiguos de ángeles rebeldes, retomados por Judas 6-7 y 2 Pedro 2:4. La dimensión cósmica del mal es real: hay principados que actúan en la historia humana. El juicio del diluvio alcanza simultáneamente lo humano y lo angélico."
    }
  ],
  "gn20": [
    {
      "author": "Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",
      "text": "Brueggemann subraya la intensidad del diagnóstico: 'todo designio del corazón era sólo mal de continuo'. El veredicto no es pesimismo antropológico sino constatación profética. El 'arrepentimiento' divino expresa la santidad herida: Dios no convive con el mal. Pablo recogerá: 'no hay justo, ni aun uno' (Ro 3:10)."
    },
    {
      "author": "Síntesis basada en Karl Barth · Church Dogmatics III/3",
      "text": "Barth medita el 'dolor de Dios' como categoría antropopática que revela la seriedad del pacto. Dios no es indiferente: el pecado le duele. La decisión del diluvio no es capricho sino consecuencia de la santidad divina. El juicio es el revés de la gracia: el Dios que ama es también el Dios que no puede tolerar el mal."
    }
  ],
  "gn21": [
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner subraya que 'halló gracia' precede a 'varón justo': la justicia es fruto, no causa. La gracia, no el mérito, funda la salvación de Noé. Ezequiel lo cuenta entre los tres justos intercesores. Hebreos 11 lo inscribe en la galería de la fe: el arca es predicación en madera, anticipo del bautismo."
    },
    {
      "author": "Síntesis basada en Peter Leithart · A House for My Name",
      "text": "Leithart ve en Noé un nuevo Adán: el diluvio es de-creación y re-creación. El arca preserva al germen de humanidad como en un útero. Tras el juicio, Dios renueva el mandato de fructificar (9:1). Cada nueva creación requiere un Adán: Cristo será el último, cuyo bautismo inaugura el cosmos nuevo (1 P 3:21)."
    }
  ],
  "gn22": [
    {
      "author": "Síntesis basada en John Walton · Genesis (NIVAC)",
      "text": "Walton observa que el arca no tiene timón ni vela: no es nave sino refugio. Dios gobierna la trayectoria. Las dimensiones (300x50x30 codos) tienen proporciones del templo: el arca es espacio sagrado. La madera resinosa (gofer) evoca durabilidad. Pedro lee tipológicamente el agua como figura del bautismo."
    },
    {
      "author": "Síntesis basada en Greg Beale · The Temple and the Church's Mission",
      "text": "Beale subraya que el arca es microcosmos del templo cósmico. Los animales limpios e inmundos (Lv 11) prefiguran la distinción que Cristo abrogará (Hch 10). La preservación de la creación en el arca anticipa la nueva creación, donde mora la justicia (2 P 3:13). El bautismo es entrada al arca nueva, Cristo."
    }
  ],
  "gn23": [
    {
      "author": "Síntesis basada en O. Palmer Robertson · Christ of the Covenants",
      "text": "Robertson nota que el primer 'berit' explícito de la Escritura es con Noé: gracia antes que ley. El pacto preserva a la creación del exterminio total. La familia de Noé (ocho personas) se vuelve germen de la nueva humanidad. La fe obedece anticipándose a lo que aún no se ve (Heb 11:7). El pacto noético es universal."
    },
    {
      "author": "Síntesis basada en Geerhardus Vos · Biblical Theology",
      "text": "Vos ve en el pacto con Noé la primera formulación explicita de la gracia soberana tras la caída. Dios 'establece' su pacto (no negocía). La salvación de Noé es por gracia mediante la fe. La gracia redentora se extiende a la creación entera: el pacto abraza animales, no sólo humanos. La economía de la gracia prefigura el cosmos nuevo."
    }
  ],
  "gn24": [
    {
      "author": "Síntesis basada en Kenneth Mathews · Genesis 1-11:26 (NAC)",
      "text": "Mathews subraya que el diluvio es de-creación: las aguas del abismo regresan (cf. 1:2), la creación vuelve al caos acuático. El arca flota sobre el caos: la gracia preserva. La universalidad del juicio es proporcional a la universalidad del pecado. Jesús toma el diluvio como paradigma de su venida (Mt 24:37-39)."
    },
    {
      "author": "Síntesis basada en Peter Leithart · The Baptized Body",
      "text": "Leithart nota que el diluvio es juicio y salvación simultáneos: las mismas aguas hunden al mundo impío y elevan el arca. Pedro (1 P 3:20-21) lee tipológicamente: el bautismo nos salva no por limpiar la carne sino por la resurrección de Cristo. El agua juzga y lava; la cruz condena y redime."
    }
  ],
  "gn25": [
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke explica que 'Dios se acordó' no es recuerdo tras olvido sino categoría de acción fiel: Dios actúa según su pacto. El viento (ruaj) sobre las aguas hace eco del Espíritu del 1:2: nueva creación. El monte Ararat es el primer suelo seco tras el juicio: el arca reposa, la vida recomienza."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham ve en el 'acordarse' divino el patrón escatológico: Dios actuará de nuevo para rescatar a su pueblo. El éxodo, el retorno del exilio y la cruz son nuevos 'acuerdos'. La cruz es el memorial supremo: 'haced esto en memoria de mí' (Lc 22:19). El buen ladrón pide ser recordado (Lc 23:42)."
    }
  ],
  "gn26": [
    {
      "author": "Síntesis basada en O. Palmer Robertson · Christ of the Covenants",
      "text": "Robertson ve el pacto noético como universal y cósmico: abraza toda criatura viviente. El arcoíris es 'arma' divina colgada en el cielo: símbolo de guerra convertido en señal de paz. La promesa de no destruir por diluvio no excluye el juicio final (2 P 3:5-7). Apocalipsis 4 reutiliza el arcoíris alrededor del trono."
    },
    {
      "author": "Síntesis basada en James Hamilton · God's Glory in Salvation through Judgment",
      "text": "Hamilton lee el pacto del arcoíris como momento de salvación mediante juicio: el diluvio juzga al mundo impío y salva al justo Noé. La gloria de Dios resplandece en ambas caras. La creación entera se vuelve testigo del pacto. El arcoíris en Apocalipsis 4 vincula la fidelidad cósmica con el trono del Cordero."
    }
  ],
  "gn27": [
    {
      "author": "Síntesis basada en Gordon Wenham · Genesis 1-15 (WBC)",
      "text": "Wenham nota que el justo Noé cae, mostrando que el diluvio no extirpó el pecado del corazón. Cam expone la vergüenza; Sem y Jafet la cubren: la reacción ante el caído revela el carácter. La maldición a Canaán prepara teológicamente la conquista, pero requiere cautela hermenéutica para no justificar opresiones históricas."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino advierte que incluso los santos caen cuando cesan de velar. El vino, don divino, se vuelve lazo cuando se abusa. La actitud de Sem y Jafet prefigura la caridad que cubre multitud de pecados (1 P 4:8). La gracia cubre, el pecado expone: dos posturas ante la vergüenza del hermano."
    }
  ],
  "gn28": [
    {
      "author": "Síntesis basada en Stephen Dempster · Dominion and Dynasty",
      "text": "Dempster subraya que la tabla de naciones es única en el antiguo Oriente: ningún texto enumera pueblos como hermanos de un mismo tronco. La unidad del género humano precede a la división de Babel. Israel no surge como raza superior sino como familia escogida entre otras. La misión universal nace de esta genealogía."
    },
    {
      "author": "Síntesis basada en N.T. Wright · The New Testament and the People of God",
      "text": "Wright ve en la tabla de naciones el marco de la misión: Israel existe para las naciones. Pablo en el Areópago recoge esta teología: 'de una sangre hizo Dios a todos los pueblos' (Hch 17:26). La elección de Israel no es exclusión de los gentiles sino instrumento de bendición universal (Gn 12:3)."
    }
  ],
  "gn29": [
    {
      "author": "Síntesis basada en Kenneth Mathews · Genesis 1-11:26 (NAC)",
      "text": "Mathews nota que Nimrod funda Babel y Nínive: las dos ciudades que encarnarán la oposición imperial al pueblo de Dios. 'Poderoso cazador delante de Yahvé' sugiere audacia violenta más que piedad. El texto prepara la profecía: Miqueas y Apocalipsis cierran el arco profetizando la caída de los imperios nacidos en Nimrod."
    },
    {
      "author": "Síntesis basada en Greg Beale · The Use of Daniel in Jewish Apocalyptic Literature",
      "text": "Beale ve en Nimrod arquetipo del líder rebelde: Babel se vuelve tipo de Babilonia mística (Ap 17-18). Las ciudades que Nimrod funda reaparecen como sedes de opresión. El linaje del poder violento contrasta con el linaje de la promesa. Cristo, el verdadero rey, derrocará a los Nimrods de la historia."
    }
  ],
  "gn30": [
    {
      "author": "Síntesis basada en John Sailhamer · Genesis (EBC)",
      "text": "Sailhamer nota que la línea de Sem se estrecha hacia Heber (los hebreos) y prepara la genealogía de Taré. La elección comienza a perfilarse: no por mérito sino por gracia. Lucas 3 remonta la genealogía de Jesús hasta Sem y Noé, mostrando que el Verbo encarnado asume toda la línea de la promesa."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck subraya que las genealogías bíblicas no son archivismo sino teología de la providencia: Dios lleva la línea de la promesa a través de generaciones. La elección no es gracia arbitraria sino fidelidad al pacto. Las generaciones prefiguran las del Mesías, hijo de David, hijo de Abraham (Mt 1:1)."
    }
  ],
  "gn31": [
    {
      "author": "Síntesis basada en James Hamilton · God's Glory in Salvation through Judgment",
      "text": "Hamilton nota que la unidad lingüística original no es maldición sino don creado. El problema no es la lengua común sino su uso para la rebelión. Pentecostés invierte Babel no uniformando sino sanando: cada pueblo oye en su propia lengua el evangelio. La diversidad redimida es cumplimiento, no reversión."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright ve en Babel y Pentecostés los dos polos de la teología bíblica de las lenguas. Babel divide por orgullo; Pentecostés unifica en la diversidad por el Espíritu. La iglesia primitiva reúne lo que Babel dispersó: la unidad en Cristo no borra las lenguas sino que las reconcilia en la alabanza."
    }
  ],
  "gn32": [
    {
      "author": "Síntesis basada en Gerhard von Rad · Genesis (OTL)",
      "text": "Von Rad lee 'hagámos un nombre' como el pecado fundacional de Babel: el hombre se busca a sí mismo en lugar de buscar a Dios. La torre al cielo repite el grito de lucero (Is 14). El nombre verdadero se recibe, no se fabrica: el Nombre sobre todo nombre es donado en Jesús (Fil 2:9)."
    },
    {
      "author": "Síntesis basada en Jacques Ellul · The Meaning of the City",
      "text": "Ellul medita que la ciudad bíblica nace en Caín (4:17) y se vuelve Babel en 11: la urbe como proyecto de autonomía humana. Dios dispersa Babel para impedir el totalitarismo. La nueva Jerusalén (Ap 21) redime la ciudad: ya no proyecto humano sino don divino que desciende del cielo."
    }
  ],
  "gn33": [
    {
      "author": "Síntesis basada en Claus Westermann · Genesis 1-11 (CC)",
      "text": "Westermann nota la ironía: Dios 'desciende' para ver la torre que pretendía alcanzar el cielo. La pretensión humana resulta ridícula ante la trascendencia divina. La confusión de lenguas es juicio y misericordia: detiene la conspiración totalitaria. El mal queda fraccionado, el bien puede multiplicarse."
    },
    {
      "author": "Síntesis basada en Karl Barth · Church Dogmatics III/3",
      "text": "Barth ve en la bajada de Dios el lenguaje condescendiente que revela simultáneamente la trascendencia y la cercanía divina. Dios no necesita descender, pero el relato lo presenta así para subrayar el contraste: la torre humana vs. la encarnación del Hijo que verdaderamente baja del cielo (Jn 3:13)."
    }
  ],
  "gn34": [
    {
      "author": "Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",
      "text": "Brueggemann subraya que la dispersión cumple paradójicamente el mandato creacional de llenar la tierra (1:28). El juicio se vuelve cumplimiento: Dios escribe recto con líneas torcidas. Apocalipsis 7 mostrará el cumplimiento escatológico: toda lengua alaba al Cordero. Babel redimida en Pentecostés."
    },
    {
      "author": "Síntesis basada en Stephen Dempster · Dominion and Dynasty",
      "text": "Dempster nota que la dispersión de Babel prepara la misión: las naciones deben ser alcanzadas. Abraham será bendición para todas las familias de la tierra (12:3). Israel, pueblo pequeño entre grandes imperios, lleva la promesa. La iglesia, heredera de Israel, prolonga la misión a toda criatura (Mt 28:19)."
    }
  ],
  "gn35": [
    {
      "author": "Síntesis basada en Nahum Sarna · Genesis (JPS)",
      "text": "Sarna nota que la genealogía de Taré reduce el foco de la humanidad a una familia: la elección se precisa. Josué 24 confiesa que Taré servía a dioses ajenos: Abraham es llamado desde el paganismo. Esteban en Hch 7 subraya que el llamado ocurrió en Ur antes que en Harán, mostrando la iniciativa divina."
    },
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke subraya la esterilidad de Sarai (11:30), dato teológicamente cargado: la línea de la promesa nacerá de vientre estéril. Dios no elige lo fuerte sino lo débil (1 Co 1:27). El patrón se repetirá con Rebeca, Raquel, Ana y, ulteriormente, con Isabel. La gracia se hace visible en la debilidad."
    }
  ],
  "gn36": [
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke lee el llamado abrahámico como contraoferta a Babel: en lugar de 'hagámos un nombre', Dios promete 'engrandeceré tu nombre'. La bendición a las naciones universaliza el pacto. Pedro en Hch 3 aplica la promesa a la predicación del Cristo resucitado: la simiente es Cristo (Ga 3:16)."
    },
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos ve en el llamado a Abraham el inicio del reino de Dios en forma de pacto. La tierra, la simiente y la bendición son dimensiones del reino. Cristo, simiente de Abraham, inaugura el cumplimiento. La iglesia, heredera de la fe de Abraham, participa del reino que crece hasta consumarse."
    }
  ],
  "gn37": [
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos subraya que la obediencia de Abraham es prototipo de la fe que se fía de la palabra antes de ver el cumplimiento. A los 75 años emprende el éxodo personal que prefigura el éxodo nacional. Hebreos 11 lo enlista como padre de los peregrinos: sale sin saber a dónde, porque conoce a Quien lo llama."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino medita la renuncia que el llamado exige: tierra, parentela, casa paterna. La fe es desprendimiento antes que conquista. Abraham no es héroe autónomo sino peregrino conducido por la palabra. La iglesia, heredera de Abraham, vive la misma renuncia: 'buscad primeramente el reino' (Mt 6:33)."
    }
  ],
  "gn38": [
    {
      "author": "Síntesis basada en John Walton · Genesis (NIVAC)",
      "text": "Walton nota que la promesa de la tierra es núcleo del pacto: heredad que Abraham no poseyó pero que vio con los ojos de la fe. El altar es respuesta de adoración antes de tener la posesión. Esteban (Hch 7) subraya la paradoja: Abraham recibió la promesa sin la heredad, viviendo de la esperanza."
    },
    {
      "author": "Síntesis basada en Greg Beale · The Temple and the Church's Mission",
      "text": "Beale ve en la tierra prometida a Abraham tipo del cosmos renovado. Abraham buscaba 'la ciudad que tiene fundamentos, cuyo arquitecto y constructor es Dios' (Heb 11:10). La heredad última no es geográfica sino escatológica: la nueva Jerusalén. Cristo abre el acceso al Padre y a la heredad eterna."
    }
  ],
  "gn39": [
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner subraya que Abraham desconfía bajo presión: la mentira sobre Sara revela que el patriarca no es superhombre. El justo vive por fe pero también tropieza. Dios sin embargo protege a Sara y al pacto: la fidelidad divina no depende del mérito del patriarca. La gracia cubre la debilidad del creyente."
    },
    {
      "author": "Síntesis basada en John Currid · Genesis (EPSC)",
      "text": "Currid nota que la bajada a Egipto por hambre prefigura las bajadas posteriores de Israel (José, María y Jesús en Mt 2). Egipto es lugar de refugio y de esclavitud simultáneamente. La fe del patriarca se prueba en la escasez. La farsa de Sara como hermana revela la fe mezclada con temor humano."
    }
  ],
  "gn40": [
    {
      "author": "Síntesis basada en Victor Hamilton · Genesis 1-17 (NICOT)",
      "text": "Hamilton nota que Abraham cede por paz, dejando a Lot escoger la mejor tierra. La generosidad del patriarca contrasta con la codicia de Lot, que escoge el camino hacia Sodoma. La fe confía que Dios repartirá la herencia. Pablo recoge esta lógica: paz con todos en cuanto dependa de nosotros (Ro 12:18)."
    },
    {
      "author": "Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",
      "text": "Brueggemann subraya que la separación Abraham-Lot no es final sino pastoral: Abraham renuncia al derecho para preservar la paz. La elección de Lot por lo visible ('como el huerto de Jehová') prefigura el riesgo de la elección por la apariencia. Abraham, en cambio, espera la tierra que Dios dará."
    }
  ],
  "gn41": [
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke nota que tras la separación, Dios renueva la promesa con infinito cósmico: polvo de la tierra, heredad eterna. La descendencia incontable apunta a la multitud escatológica. Pablo universaliza la promesa: por la fe Abraham es heredero del mundo, no sólo de Canaán (Ro 4:13)."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright subraya que Pablo en Ro 4:13 amplía la promesa de la tierra a la herencia del mundo. La fe de Abraham no es mera confianza personal sino entrada en el pacto cósmico. La iglesia, heredera de Abraham, recibe la misión de anunciar al mundo la herencia en Cristo. La geografía se vuelve escatología."
    }
  ],
  "gn42": [
    {
      "author": "Síntesis basada en Geerhardus Vos · Biblical Theology",
      "text": "Vos ve en Melquisedec tipo del sacerdocio real del Mesías. Aparece sin genealogía, rey de justicia y de paz, sacerdote del Altísimo. El Salmo 110 lo retoma para anunciar al Cristo. Hebreos 7 lo desarrolla exhaustivamente: Cristo, sacerdote eterno 'según el orden de Melquisedec', supera al sacerdocio levítico."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistle to the Hebrews (NICNT)",
      "text": "Bruce muestra que Hebreos 7 argumenta: Levi, descendiente de Abraham, pagó diezmos a Melquisedec en la persona de su patriarca. El inferior es bendecido por el superior; luego Melquisedec es superior al sacerdocio levítico. Cristo, sacerdote melquisedequiano, ofrece un sacrificio único y eterno, abrogando el levítico."
    }
  ],
  "gn43": [
    {
      "author": "Síntesis basada en John Sailhamer · Genesis (EBC)",
      "text": "Sailhamer nota que la promesa se precisa: el heredero no será Eliezer sino un hijo propio. Las estrellas son signo visible de la descendencia incontable. Pablo en Romanos 4 medita este pasaje como paradigma de la fe que no mira la circunstancia sino al Dios que da vida a los muertos."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Bible in Politics",
      "text": "Bauckham ve en la promesa de la simiente propia la lógica de la elección: Dios no escoge lo numeroso sino lo insignificante para mostrar su poder. La descendencia de Abraham será como las estrellas: imposible de contar. La iglesia, multitud escatológica (Ap 7:9), es cumplimiento de la promesa."
    }
  ],
  "gn44": [
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos subraya que Gn 15:6 es el versículo paulino por excelencia: la justificación por la fe sola se ancla aquí. Abraham no obra, sino que confía; Dios le imputa justicia. Romanos 4, Gálatas 3 y Santiago 2 convergen: la fe verdadera, antes que la ley, es fundamento de la relación con Dios."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino lee en Gn 15:6 el prototipo de la justificación forense: no se infunde justicia sino que se imputa. La fe es instrumento vacío que recibe la justicia de Cristo. Romanos 4 desarrolla esta lógica contra todo mérito humano. La reforma recuperó este texto como fundamento del evangelio."
    }
  ],
  "gn45": [
    {
      "author": "Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",
      "text": "Brueggemann subraya que Agar, la extranjera despreciada, encuentra a Dios en el desierto: 'El Roi', el Dios que ve. La teofanía a la esclava anticipa el evangelio a los marginados. Pablo en Gálatas 4 contrastará a Agar (ley, esclavitud) con Sara (promesa, libertad)."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright lee Gálatas 4 como alegoría pastoral: Agar representa el Sinaí, esclavitud; Sara representa la Jerusalén libre, madre de los creyantes. La historia de Génesis se vuelve parábola del pacto. Los cristianos son hijos de la promesa, no de la esclava: la gracia vence al legalismo."
    }
  ],
  "gn46": [
    {
      "author": "Síntesis basada en O. Palmer Robertson · Christ of the Covenants",
      "text": "Robertson ve en el pacto de circuncisión la formalización del pacto abrahámico: la promesa se sella con señal. El cambio de nombre (Abram → Abraham) señala nueva identidad. La circuncisión es sello del pacto, no origen de la justicia (Ro 4:11). El nuevo pacto circuncida el corazón por el Espíritu."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck subraya que la circuncisión no es mero rito étnico sino señal teológica: pertenencia al pueblo del pacto y renuncia a la carne. El octavo día indica la nueva creación (tras el séptimo de reposo). El bautismo cristiano sustituye a la circuncisión como señal del nuevo pacto (Col 2:11-12)."
    }
  ],
  "gn47": [
    {
      "author": "Síntesis basada en Nahum Sarna · Genesis (JPS)",
      "text": "Sarna nota que Sarai se vuelve Sara, 'princesa': la estéril será madre de naciones. La risa incrédula de Abraham (17:17) da nombre al hijo prometido. Isaías 54 recoge el motivo de la estéril que se vuelve fecunda, cumplido en la iglesia (Ga 4:27). Pedro presenta a Sara como modelo de fe obediente."
    },
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner subraya que el cambio de nombre de Sara coincide con el de Abraham: ambos son transformados por el pacto. La promesa de reyes de pueblos por medio de ella eleva su maternidad a categoría real. Cristo nacerá de esta línea: Hijo de David, Hijo de Abraham (Mt 1:1)."
    }
  ],
  "gn48": [
    {
      "author": "Síntesis basada en Gordon Wenham · Genesis 16-50 (WBC)",
      "text": "Wenham nota que los tres visitantes (Yahvé y dos ángeles) permiten la primera teofanía explícita. La hospitalidad abre el camino a la promesa. La reaparición del hijo prometido sella la fidelidad divina. Hebreos 13 recuerda este episodio para exhortar a la hospitalidad, virtud que hospeda al Señor sin saberlo."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · La Trinidad",
      "text": "Agustín ve en los tres visitantes imagen de la Trinidad: el Padre, el Verbo y el Espíritu visitan a Abraham. La lectura es tímidamente tipológica pero teológicamente fecunda. La promesa del hijo es pronunciada por el Visitante que es a la vez tres. La Encarnación será la visita definitiva del Verbo."
    }
  ],
  "gn49": [
    {
      "author": "Síntesis basada en Abraham Kuyper · Pro Rege",
      "text": "Kuyper medita que Abraham intercede con audacia teológica: el Juez de toda la tierra debe hacer lo justo. La intercesión desciende de cincuenta a diez justos: la misericordia se extiende. El pasaje funda la teología de la intercesión: el justo se acerca a Dios por otros."
    },
    {
      "author": "Síntesis basada en John Stott · The Cross of Christ",
      "text": "Stott ve en la intercesión de Abraham tipo de la intercesión de Cristo. El patriarca se acerca al Juez; Cristo se ofrece a sí mismo al Juez en favor de muchos. La diferencia es infinita: Abraham pide perdón por diez justos; Cristo muere por los impíos (Ro 5:6-8). La cruz es la intercesión definitiva."
    }
  ],
  "gn50": [
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner subraya que el juicio de Sodoma es paradigma escatológico: el fuego del cielo prefigura el juicio final. La esposa de Lot, mirando atrás, se vuelve monumento de la nostalgia pecadora. Pedro y Judas citan Sodoma como advertencia: la gracia no garantiza perseverancia sin fe que se aparta del mal."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham ve en Sodoma tipo de Babilonia mística (Ap 11:8; 18). Las ciudades que persiguen al pueblo de Dios comparten el destino de Sodoma. La esposa de Lot, cristalizada en su nostalgia, advierte contra el amor al mundo. La iglesia, llamada a salir de Babilonia, debe mirar adelante, no atrás."
    }
  ],
  "gn51": [
    {
      "author": "Síntesis basada en Kenneth Mathews · Genesis 11:27-50:26 (NAC)",
      "text": "Mathews subraya que el nacimiento de Isaac es cumplimiento literal: la risa de incredulidad (18:13) se vuelve risa de gozo (21:6). La estéril concibe por la visitación divina, modelo de la esperanza contra esperanza. Hebreos 11 enlista a Sara entre los héroes de la fe."
    },
    {
      "author": "Síntesis basada en Geerhardus Vos · Biblical Theology",
      "text": "Vos ve en el nacimiento de Isaac tipo del nacimiento virginal de Cristo. La esterilidad humana superada por la omnipotencia divina es patrón recurrente: Sara, Rebeca, Raquel, Ana, Isabel. La encarnación, sin padre humano, es el cumplimiento supremo. La fe acoge lo imposible porque conoce al Dios de la promesa."
    }
  ],
  "gn52": [
    {
      "author": "Síntesis basada en Greg Beale · The Temple and the Church's Mission",
      "text": "Beale lee la akedá como tipo del sacrificio del Hijo. El 'único, amado' prefigura al Padre que entrega al Hijo (Jn 3:16; Ro 8:32). Moria, donde Salomón edificará el templo (2 Cr 3:1), vincula el sacrificio, el templo y el Gólgota en una sola geografía redentora. Cristo es el Isaac verdadero."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino medita que la prueba de Abraham revela no a Dios (que ya conoce el corazón) sino al patriarca. La fe probada se vuelve paradigma para la iglesia. El Padre eterno no probó a su Hijo en la cruz por desconocimiento, sino para manifestar su amor al mundo (Jn 3:16). La obediencia de Cristo supera la de Abraham."
    }
  ],
  "gn53": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino lee en el carnero sustitutivo el principio de la sustitución vicaria. Dios provee la víctima; el hombre no la inventa. 'Jehová Jireh' confiesa que la salvación es iniciativa divina. Cristo es el carnero verdadero, proveído por Dios para sustituir a Isaac y a todos los hijos de la promesa."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistle to the Hebrews (NICNT)",
      "text": "Bruce subraya que Hebreos 11:17-19 interpreta la akedá como figura de la resurrección. Abraham creyó que Dios podía resucitar a Isaac; de hecho, 'en figura' lo recibió de entre los muertos. Cristo, el Isaac verdadero, fue muerto y resucitó al tercer día. La fe de Abraham anticipa la fe pascual."
    }
  ],
  "gn54": [
    {
      "author": "Síntesis basada en John Currid · Genesis (EPSC)",
      "text": "Currid subraya que Esaú desprecia lo sagrado por un plato: la primogenitura es don teológico, no mero privilegio. Hebreos 12 lo presenta como tipo del 'profano' que cambia lo eterno por lo efímero. La elección divina (Ro 9) no excusa la responsabilidad humana: ambos patriarcas son juzgados según sus obras."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck medita que la elección de Jacob sobre Esaú (Ro 9:11-13) precede al mérito pero no anula la responsabilidad. El decreto divino y la libertad humana se mantienen en tensión bíblica. La gracia soberana no es arbitrariedad: Dios elige según el propósito eterno en Cristo (Ef 1:4)."
    }
  ],
  "gn55": [
    {
      "author": "Síntesis basada en Victor Hamilton · Genesis 18-50 (NICOT)",
      "text": "Hamilton nota que la bendición, aunque obtenida con engaño, no puede revocarse: la palabra paterna tiene fuerza irrevocable. Romanos 9 cita a Malaquías para mostrar que la elección precede al mérito. La fe de Isaac (Heb 11:20) profetiza futuro aunque los actores humanos sean moralmente ambiguos."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino advierte que la gracia de Dios no se deja frustrar por el pecado humano, aunque tampoco lo aprueba. Jacob es disciplinado por su engaño durante años: lo que sembró, cosechó con Labán. La elección divina santifica, no excusa. El patriarca aprende en la disciplina lo que no aprendió en la bendición."
    }
  ],
  "gn56": [
    {
      "author": "Síntesis basada en Greg Beale · The Temple and the Church's Mission",
      "text": "Beale subraya que la escalera (sulam) une cielo y tierra: Betel es puerta del cielo. Jesús en Jn 1:51 se aplica la imagen: él es la escalera verdadera, el puente entre Dios y los hombres. La geografía sagrada del templo se cristologiza: el Hijo del Hombre es el nuevo Betel."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Jesus and the Victory of God",
      "text": "Wright ve en la escalera de Betel tipo de la encarnación: en Cristo, Dios habita entre los hombres. El templo, lugar de la presencia, se cumple en Jesús ('destruid este templo y en tres días lo levantaré', Jn 2:19). La iglesia, cuerpo de Cristo, prolonga el templo cósmico en el Espíritu."
    }
  ],
  "gn57": [
    {
      "author": "Síntesis basada en Walter Brueggemann · Genesis (Interpretation)",
      "text": "Brueggemann subraya que la lucha nocturna produce el cambio de nombre: Israel, 'el que lucha con Dios'. La cojera es herida bendita: el patriarca sale marcado por la gracia. Oseas recupera el episodio como paradigma de la oración perseverante. La verdadera bendición se obtiene luchando con Dios, no huyendo."
    },
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner nota que el nombre 'Israel' vincula al pueblo con la noche de Peniel: la identidad nacional nace de la herida. La cojera es signo de dependencia: el fuerte aprende a apoyarse en Dios. La iglesia, herida por la cruz de Cristo, lleva la marca de la gracia en su debilidad (2 Co 12:9)."
    }
  ],
  "gn58": [
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner subraya que la reconciliación entre hermanos es don antes que conquista: Esaú corre, abraza, llora, sin exigir reparación. El abrazo del hermano ofendido prefigura la gracia que perdona al enemigo. Pablo exhorta a los efesios con la misma lógica: perdonar como Dios perdonó en Cristo."
    },
    {
      "author": "Síntesis basada en John Sailhamer · Genesis (EBC)",
      "text": "Sailhamer nota que la reconciliación de Esaú con Jacob sorprende: el hermano ofendido no exige venganza. La generosidad de Esaú contrasta con la astucia de Jacob. El patriarca, herido y perdonado, reconoce el rostro de Dios en el rostro del hermano (33:10). La paz es don divino que fluye por manos humanas."
    }
  ],
  "gn59": [
    {
      "author": "Síntesis basada en John Sailhamer · Genesis (EBC)",
      "text": "Sailhamer subraya que el capítulo 34 es el más oscuro del ciclo de Jacob: violencia sexual y venganza engañosa. La Escritura no oculta la culpa de los patriarcas: Simeón y Leví serán dispersados por su furor (49:5-7). La ley de Deuteronomio y la enseñanza de Jesús sobre los pequeños muestran el corazón de Dios."
    },
    {
      "author": "Síntesis basada en Gordon Wenham · Genesis 16-50 (WBC)",
      "text": "Wenham nota que el silencio de Jacob tras la violación de Dina es reprochado por sus hijos y por el narrador. El patriarca omite proteger a la hija. La violencia de Simeón y Leví responde a la omisión paterna. La Escritura no romantiza a los patriarcas: muestra su pecado para exaltar la gracia que los elige."
    }
  ],
  "gn60": [
    {
      "author": "Síntesis basada en Gordon Wenham · Genesis 16-50 (WBC)",
      "text": "Wenham subraya que el retorno a Betel es llamado a renovar el pacto. Dios ordena purificación antes del encuentro. Jacob entierra los dioses ajenos: la conversión es depuración concreta. La peregrinación a la casa de Dios (Sal 122) y la fe de los patriarcas (Heb 11) entrelazan adoración y camino."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Answering God",
      "text": "Peterson lee el retorno a Betel como retorno al primer amor. Jacob había pospuesto la consagración; ahora debe cumplirla. Los dioses ajenos, acumulados en el camino, deben ser enterrados. La santidad es depuración, no adición. La iglesia, llamada a volver al primer amor (Ap 2:4-5), recorre este itinerario."
    }
  ],
  "gn61": [
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke nota que la confirmación del nombre Israel y la renovación del pacto cierran el ciclo de Jacob. La promesa abrahámica se transmite: tierra, multitud, reyes. La muerte de Raquel al dar a luz a Benjamí marca la historia con dolor. Apocalipsis 7 retomará a las tribus de Israel como imagen del pueblo sellado."
    },
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos ve en la renovación del pacto con Jacob la continuidad de la promesa abrahámica. El Dios de Abraham es el Dios de Isaac y el Dios de Jacob (Ex 3:6). Las doce tribus, hijos de Jacob, serán el pueblo del éxodo. Cristo, nuevo Israel, recapitula la historia y abre el pueblo a las naciones."
    }
  ],
  "gn62": [
    {
      "author": "Síntesis basada en Nahum Sarna · Genesis (JPS)",
      "text": "Sarna subraya que la separación de Esaú cumple la promesa: Abraham, Isaac y Jacob heredan Canaán; Esaú funda Edom. La genealogía edomita prepara los conflictos posteriores con Israel. Malaquías 1 retoma a Esaú/Edom como símbolo del reprobado."
    },
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke nota que la lista de los reyes de Edom (Gn 36) precede a cualquier rey en Israel: el autor sagrado subraya que el mundo tiene reyes antes que el pueblo de Dios. El libro de los Jueces mostrará el costo de querer rey como las naciones. El rey verdadero, Cristo, nacerá cuando el pueblo aprenda que sólo Dios basta."
    }
  ],
  "gn63": [
    {
      "author": "Síntesis basada en Gordon Wenham · Genesis 37-50 (WBC)",
      "text": "Wenham subraya que los sueños de José son palabra profética: las gavillas y las estrellas anuncian la exaltación del menor sobre los mayores. En el AT, el sueño es uno de los canales de la revelación divina (Nm 12:6). Mateo mostrará a otro José recibiendo revelación onírica en el nacimiento del Mesías."
    },
    {
      "author": "Síntesis basada en Tremper Longman · Reading Genesis",
      "text": "Longman nota que los sueños josefinos se cumplen literalmente, no alegóricamente. La profecía bíblica puede ser simbólica y concreta a la vez. La paciencia de José entre el sueño y el cumplimiento es modelo de fe: esperar veinte años lo que Dios había anunciado. Cristo esperará la consumación de su reino."
    }
  ],
  "gn64": [
    {
      "author": "Síntesis basada en Tremper Longman · Reading Genesis",
      "text": "Longman subraya que la venta de José por veinte piezas de plata es tipo de la traición de Cristo por treinta. Los hermanos movidos por envidia prefiguran a los líderes que entregan a Jesús. Esteban (Hch 7) recoge la tipología: el justo rechazado por los suyos es exaltado por Dios para preservación de muchos."
    },
    {
      "author": "Síntesis basada en Peter Leithart · A House for My Name",
      "text": "Leithart ve en la cisterna donde José es arrojado tipo de la tumba de Cristo: el justo desciende al pozo para ascender al trono. Los hermanos venden al justo; los líderes entregan al Justo. José es rescatado de la cisterna para ser exaltado en Egipto; Cristo es resucitado de la tumba para ser entronizado a la diestra del Padre."
    }
  ],
  "gn65": [
    {
      "author": "Síntesis basada en Victor Hamilton · Genesis 18-50 (NICOT)",
      "text": "Hamilton nota que José resiste no por miedo al amo sino por temor de Dios: el pecado sexual es ante todo traición a Dios. La integridad le cuesta la cárcel, pero Dios está con él. Pablo exhortará a huir de la fornicación (1 Co 6:18): la santidad sexual es testigo del Dios santo en medio de un mundo corrompido."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a Génesis",
      "text": "Calvino subraya que José confiesa el pecado sexual como ofensa a Dios antes que al marido ofendido. '¿Cómo haría yo este gran mal y pecaría contra Dios?'. La teología correcta produce ética correcta. Quien conoce a Dios como santo no puede usar al prójimo como objeto. La cárcel es precio de la integridad."
    }
  ],
  "gn66": [
    {
      "author": "Síntesis basada en John Walton · Genesis (NIVAC)",
      "text": "Walton nota que José no se apropia del don: '¿no son de Dios las interpretaciones?'. La sabiduría es don recibido, no conquista. Daniel repetirá la confesión ante Nabucodonosor (Dn 2:28). La interpretación es ministerio profético: el sabio entrega lo que recibió del Espíritu."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce ve en José tipo del ministerio profético: el Espíritu habla por él a los paganos. Faraón mismo reconoce: '¿Acaso hallaremos otro como él, en quien esté el Espíritu de Dios?' (Gn 41:38). La sabiduría cristiana es carismática: el Espíritu reparte a cada uno según su voluntad (1 Co 12:11)."
    }
  ],
  "gn67": [
    {
      "author": "Síntesis basada en Derek Kidner · Genesis (TOTC)",
      "text": "Kidner subraya que José pasa de la cisterna al trono en trece años: la exaltación tras la humillación es el patrón tipológico de Cristo (Fil 2:9-11). El gentil Faraón reconoce al hebreo exiliado, anticipando el reconocimiento universal del Mesías. La sabiduría de Dios se manifiesta en el salvador exaltado."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham ve en la exaltación de José tipo de la de Cristo. El Cordero inmolado es el León que vence (Ap 5:5-6). La cruz es trono; la humillación es exaltación. La iglesia, siguiendo a su Señor, aprende que el camino al trono pasa por el servicio y la entrega. La lógica del reino invierte la del mundo."
    }
  ],
  "gn68": [
    {
      "author": "Síntesis basada en Bruce Waltke · Genesis: A Commentary",
      "text": "Waltke subraya que Judá, el que propuso vender a José (37:26), se ofrece ahora como garante del hermano menor: la conversión es tangible. La transformación de Judá habilita la profecía de Génesis 49:10: el cetro real permanecerá en su tribu. Cristo, león de Judá (Ap 5:5), nacerá de esta línea reconciliada."
    },
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos ve en la transformación de Judá preparación para la realeza mesiánica. Cristo, hijo de Judá según la carne (Heb 7:14), cumplirá el rol de garante: él responde por los suyos ante el Padre. El que fue garante de Benjamín se vuelve Garante del nuevo pacto (Heb 7:22)."
    }
  ],
  "gn69": [
    {
      "author": "Síntesis basada en Herman Ridderbos · The Coming of the Kingdom",
      "text": "Ridderbos subraya que Judá ofrece quedarse esclavo en lugar de Benjamín: el hermano mayor se entrega por el menor. La sustitución vicaria, ya esbozada en el carnero de Isaac, madura ahora en el patriarca. Cristo, descendiente de Judá, cumplirá este patrón: dar la vida por los amigos (Jn 15:13)."
    },
    {
      "author": "Síntesis basada en John Stott · The Cross of Christ",
      "text": "Stott ve en Judá tipo de Cristo sustitutivo. Judá, el garante, se ofrece a sí mismo; Cristo, el Garante del nuevo pacto, se ofrece en la cruz. La sustitución no es invención paulina sino patrón bíblico constante: el justo sufre por el injusto (1 P 3:18). La cruz es la culminación de la lógica del Génesis."
    }
  ],
  "gn70": [
    {
      "author": "Síntesis basada en John Stott · The Cross of Christ",
      "text": "Stott lee Gn 50:20 como la más nítida teología de la providencia: la maldad humana es real, pero Dios la integra en su propósito de salvación. José es tipo de Cristo: rechazado por los suyos, exaltado para preservar al pueblo. Romanos 8:28 universaliza el principio: en Cristo, todas las cosas concurren al bien de los amados."
    },
    {
      "author": "Síntesis basada en Abraham Kuyper · Pro Rege",
      "text": "Kuyper medita que Gn 50:20 cierra el libro con la soberanía de Cristo el Rey. El mismo verbo 'chashav' (pensar, planear) se aplica a los hermanos (mal) y a Dios (bien). La cruz es el cumplimiento supremo: 'los que pensasteis mal contra mí' encuentra en Hch 2:23 su clímax pascual. La historia humana es teatro de la gracia soberana."
    }
  ]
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
