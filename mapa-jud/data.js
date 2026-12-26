// Datos de Judas

const BOOK_ID = 'jud';

window.BOOK_META = {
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
};

const NODES = [
  { id:'j1', x:80, y:80, cat:'iglesia', title:'Judas, siervo de Cristo', ref:'Jud 1:1', verses:[{ref:'Jud 1:1',text:'Judas, siervo de Jesucristo, y hermano de Jacobo, a los llamados, santificados en Dios Padre, y guardados en Jesucristo:'},{ref:'Stg 1:1',text:'Santiago, siervo de Dios y del Señor Jesucristo, a las doce tribus que están en la dispersión: Salud.'},{ref:'Mt 13:55',text:'¿No es éste el hijo del carpintero? ¿No se llama su madre María, y sus hermanos, Jacobo, José, Simón y Judas?'},{ref:'Salmo 16:5',text:'«Jehová es la porción de mi herencia»: el llamado y la preservación (Sal 16:5).'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'Judas se presenta como "siervo" (doulos) y "hermano de Jacobo", no como apóstol. La humildad cristológica es notable: hermano carnal de Jesús (Mt 13:55) se llama su esclavo. Los destinatarios son "llamados, santificados en Dios Padre, guardados en Jesucristo": triple identidad que resume el evangelio (vocación, santificación, preservación).'} },
  { id:'j2', x:310, y:80, cat:'pacto', title:'Misericordia, paz y amor', ref:'Jud 1:2', verses:[{ref:'Jud 1:2',text:'Misericordia y paz y amor os sean multiplicados.'},{ref:'Nm 6:25-26',text:'Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.'},{ref:'1 Pe 1:2',text:'elegidos según la presciencia de Dios Padre en santificación del Espíritu, para obedecer y ser rociados con la sangre de Jesucristo: Gracia y paz os sean multiplicadas.'}], comment:{author:'Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)',text:'La tríada "misericordia, paz y amor" sustituye la fórmula común "gracia y paz" (cf. 1 Pe 1:2). La misericordia es clave pastoral de la carta (vv.21-23). El "multiplicados" (plethyntheiēn) evoca la bendición sacerdotal. La paz y el amor son frutos de la misericordia divina recibida y practicada.'} },
  { id:'j3', x:80, y:200, cat:'pacto', title:'Contender por la fe', ref:'Jud 1:3', verses:[{ref:'Jud 1:3',text:'Amados, por la gran solicitud que tenía de escribiros acerca de nuestra común salvación, me ha sido necesario escribiros exhortándoos que contendáis ardientemente por la fe que ha sido una vez dada a los santos.'},{ref:'1 Ti 6:12',text:'Pelea la buena batalla de la fe, echa mano de la vida eterna, a la cual asimismo fuiste llamado, habiendo hecho la buena profesión delante de muchos testigos.'},{ref:'Fil 1:27',text:'Solamente que os comportéis como es digno del evangelio de Cristo, para que o sea que vaya a veros, o que esté ausente, oiga de vosotros, que estáis firmes en un mismo espíritu, combatiendo unánimes por la fe del evangelio.'},{ref:'Jeremías 1:18-19',text:'«He aquí que yo te he puesto... como muro»: contender por la fe es vocación profética (Jr 1:18).'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)',text:'El "agonizesthai" (contender ardientemente) evoca el agon atlético y militar: la fe es empresa que requiere combate. La fe "una vez dada" (hapax) es definitiva: no hay progreso en contenido, sólo profundización. La "común salvación" une a los destinatarios en la fe apostólica. La contienda es defensa, no agresión.'} },
  { id:'j4', x:310, y:200, cat:'pacto', title:'Falsos entraron encubiertos', ref:'Jud 1:4', verses:[{ref:'Jud 1:4',text:'Porque algunos hombres han entrado encubiertamente, los que desde antes habían sido destinados para esta condenación, hombres impíos, que convierten en libertinaje la gracia de nuestro Dios, y niegan a Dios el único soberano, y a nuestro Señor Jesucristo.'},{ref:'Ro 6:1-2',text:'¿Qué, pues, diremos? ¿Permaneceremos en el pecado, para que la gracia abunde? En ninguna manera. Porque los que hemos muerto al pecado, ¿cómo viviremos aún en él?'},{ref:'2 Pe 2:1',text:'Pero hubo también falsos profetas entre el pueblo, como habrá entre vosotros falsos maestros, que introducirán encubiertamente herejías destructoras, y aun negarán al Señor que los rescató, atrayendo sobre sí mismos destrucción repentina.'},{ref:'Malaquías 1:12',text:'«Profanáis mi nombre»: la gracia convertida en libertinaje profana (Mal 1:12).'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'Los "pareisdysan" (entraron solapadamente) evocan infiltración militar. Los falsos maestros convierten la gracia en "aselgeia" (libertinaje): la antinomia pervierte el evangelio. Negar al "único soberano" (despoten) y a Cristo es marca de la impiedad (asebeia). La predestinación al juicio no anula la responsabilidad: el destino revela la conducta.'} },
  { id:'j5', x:80, y:320, cat:'pacto', title:'Jesús salvó y destruyó', ref:'Jud 1:5', verses:[{ref:'Jud 1:5',text:'Mas quiero recordaros, ya que una vez lo habéis sabido, que el Señor, habiendo salvado al pueblo sacándolo de Egipto, destruyó después a los que no creyeron.'},{ref:'Ex 12:51',text:'Y sucedió que el mismo día que Jehová sacó a los hijos de Israel de la tierra de Egipto, por sus ejércitos.'},{ref:'1 Co 10:1-5',text:'Porque no quiero, hermanos, que ignoréis que nuestros padres todos estuvieron bajo la nube, y todos pasaron el mar; y todos en Moisés fueron bautizados en la nube y en el mar... Pero de los más de ellos no se agradó Dios; por lo cual quedaron postrados en el desierto.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)',text:'La mayoría textual lee "Jesús" en lugar de "el Señor": cristología preexistente activa en el Éxodo. La salvación y la destrucción son dos caras del mismo acto divino. El pueblo sacado de Egipto fue luego destruido por incredulidad: la salvación inicial no garantiza la perseverancia. La advertencia es para los creyentes profesos.'} },
  { id:'j6', x:310, y:320, cat:'pacto', title:'Ángeles caídos', ref:'Jud 1:6', verses:[{ref:'Jud 1:6',text:'Y a los ángeles que no guardaron su dignidad, sino que abandonaron su propia morada, los ha guardado bajo oscuridad, en prisiones eternas, para el juicio del gran día;'},{ref:'Gn 6:2,4',text:'viendo los hijos de Dios que las hijas de los hombres eran hermosas, tomaron para sí mujeres, escogiendo entre todas... Había gigantes en la tierra en aquellos días, y también después que se llegaron los hijos de Dios a las hijas de los hombres, y les engendraron hijos.'},{ref:'2 Pe 2:4',text:'Porque si Dios no perdonó a los ángeles que pecaron, sino que arrojándolos al infierno los entregó a prisiones de oscuridad, para ser reservados al juicio;'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'Los ángeles que "no guardaron su archēn" (dignidad/principado) aluden a Gn 6:1-4 en la tradición intertestamentaria (1 Enoc). El abandono de la propia morada es desorden cósmico: el libertinaje de los ángeles prefigura el de los falsos maestros. Las "prisiones eternas" son el Tártaro (cf. 2 Pe 2:4): el juicio es seguro.'} },
  { id:'j7', x:80, y:440, cat:'pacto', title:'Sodoma y Gomorra', ref:'Jud 1:7', verses:[{ref:'Jud 1:7',text:'como Sodoma y Gomorra y las ciudades vecinas, las cuales de la misma manera que aquéllos, habiendo fornicado, e ido en pos de vicios contra naturaleza, fueron puestas por ejemplo, sufriendo el castigo del fuego eterno.'},{ref:'Gn 19:24-25',text:'Entonces Jehová hizo llover sobre Sodoma y sobre Gomorra azufre y fuego de parte de Jehová desde los cielos; y destruyó las ciudades, y toda aquella llanura, con todos los moradores de aquellas ciudades, y el fruto de la tierra.'},{ref:'2 Pe 2:6',text:'y si condenó por destrucción a las ciudades de Sodoma y de Gomorra, reduciéndolas a ceniza y poniéndolas de ejemplo a los que habían de vivir impíamente;'}], comment:{author:'Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)',text:'Sodoma y Gomorra son ejemplo de "vicios contra naturaleza" (sarkos heteras): la fornicación homosexual prefigura el libertinaje de los falsos. El "fuego eterno" es castigo escatológico ya anticipado. La conexión con los ángeles caídos (v.6) y la fornicación es teológica: el desorden sexual es signo de apostasía cósmica.'} },
  { id:'j8', x:310, y:440, cat:'iglesia', title:'Tres ejemplos del AT', ref:'Jud 5-7', verses:[{ref:'Jud 5-7',text:'Mas quiero recordaros... que el Señor, habiendo salvado al pueblo sacándolo de Egipto, destruyó después a los que no creyeron. Y a los ángeles que no guardaron su dignidad... como Sodoma y Gomorra...'},{ref:'Dt 4:32-36',text:'Porque pregunta ahora acerca de los tiempos pasados, que han sido antes de ti, desde el día en que creó Dios al hombre sobre la tierra...'},{ref:'1 Co 10:11',text:'Y estas cosas les acontecieron como ejemplo, y están escritas para amonestarnos a nosotros, a quienes han alcanzado los fines de los siglos.'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)',text:'La tríada de ejemplos (Israel incrédulo, ángeles caídos, Sodoma) cubre los tres órdenes de la creación: pueblo redimido, ángeles celestiales, humanidad gentil. Ninguno está exento del juicio. La triple advertencia es universal: la apostasía es posible en todo orden. La gracia no garantiza la perseverancia sin fidelidad.'} },
  { id:'j9', x:540, y:80, cat:'pacto', title:'Manchan la carne, blasfeman', ref:'Jud 1:8', verses:[{ref:'Jud 1:8',text:'No obstante, de la misma manera también estos soñadores mancillan la carne, rechazan la autoridad y blasfeman de las potestades superiores.'},{ref:'2 Pe 2:10',text:'y mayormente a aquéllos que, andando según la carne, se entregan a la inmundicia y desprecian el señorío. Atrevidos y contumaces, no temen injuriar a las potestades superiores.'},{ref:'2 Pe 2:12',text:'Estos, hablando mal de cosas que no entienden, como animales irracionales, nacidos para presa y destrucción, perecerán en su propia perdición;'},{ref:'Zacarías 3:2',text:'«Jehová te reprenda»: la contienda por el cuerpo de Moisés (Za 3:2).'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'Los "enypniazomenoi" (soñadores) son falsos visionarios que justifican el libertinaje con revelaciones subjetivas. Las tres marcas: mancillar la carne (inmoralidad), rechazar la autoridad (desorden eclesial), blasfemar de las glorias (doxas). El desorden sexual, jerárquico y doctrinal forma un síndrome apostásico.'} },
  { id:'j10', x:770, y:80, cat:'pacto', title:'Miguel y el diablo', ref:'Jud 1:9', verses:[{ref:'Jud 1:9',text:'Pero cuando el arcángel Miguel contendía con el diablo, disputando con él por el cuerpo de Moisés, no se atrevió a proferir juicio de maldición contra él, sino que dijo: El Señor te reprenda.'},{ref:'Dn 10:13',text:'Mas el príncipe del reino de Persia se me opuso por veintiún días; pero he aquí Miguel, uno de los principales príncipes, vino para ayudarme, y yo me quedé allí con los reyes de Persia.'},{ref:'Za 3:2',text:'Y dijo Jehová a Satanás: Jehová te reprenda, oh Satanás; Jehová que ha escogido a Jerusalén te reprenda. ¿No es éste un tizón arrebatado del fuego?'},{ref:'Josué 1:2',text:'Moisés siervo de Jehová: la autoridad de Moisés (Jos 1:2).'},{ref:'2 Pedro 2:11',text:'Los ángeles no pronuncian juicio de maldición contra las autoridades: 2 Pe 2:11 es paralelo directo de Jud 9.'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'El episodio de Miguel disputando con el diablo por el cuerpo de Moisés proviene de la "Asunción de Moisés" (literatura intertestamentaria). El arcángel no se atreve a blasfemar: contraste con los falsos maestros que blasfeman de las glorias. La humildad angélica condena la soberbia humana. "El Señor te reprenda" cita Za 3:2.'} },
  { id:'j11', x:1000, y:80, cat:'pacto', title:'Blasfeman lo que no conocen', ref:'Jud 1:10', verses:[{ref:'Jud 1:10',text:'Pero éstos blasfeman de cuantas cosas no conocen; y en cuantas conocen naturalmente, como animales irracionales, se corrompen en ellas.'},{ref:'Sal 49:12',text:'No obstante, el hombre no permanecerá en la opulencia, sino que es semejante a las bestias que perecen.'},{ref:'2 Pe 2:12',text:'Estos, hablando mal de cosas que no entienden, como animales irracionales, nacidos para presa y destrucción, perecerán en su propia perdición.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)',text:'Los falsos maestros blasfeman de lo que ignoran (lo espiritual) y se corrompen en lo que conocen "fysikōs" (naturalmente, como animales). La gnosis presumida es ignorancia; el conocimiento sin Espíritu es bestial. La racionalidad humana caída se vuelve irracionalidad cuando rechaza la autoridad divina.'} },
  { id:'j12', x:540, y:200, cat:'pacto', title:'Camino de Caín, Balaam, Coré', ref:'Jud 1:11', verses:[{ref:'Jud 1:11',text:'¡Ay de ellos! porque han seguido el camino de Caín, y se lanzaron en el error de Balaam por lucro, y perecieron en la contradicción de Coré.'},{ref:'Gn 4:3-8',text:'Y aconteció andando el tiempo, que Caín trajo del fruto de la tierra una ofrenda a Jehová... Y habló Caín con su hermano Abel; y aconteció que estando ellos en el campo, Caín se levantó contra su hermano Abel, y lo mató.'},{ref:'Nm 16:31-33',text:'Y aconteció que dejando él de hablar todas estas palabras, se abrió la tierra que estaba debajo de ellos. Abrió la tierra su boca y los tragó a ellos, a sus casas, a todos los hombres de Coré, y a todos sus bienes.'},{ref:'Deuteronomio 11:6',text:'Coré y la tierra abriéndose: Dt 11:6 narra el juicio de Coré.'},{ref:'1 Corintios 10:6-10',text:'Estas cosas acontecieron como ejemplos: Pablo usa los mismos eventos del AT como advertencia (1 Co 10:6).'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)',text:'La triple maldición bíblica: Caín (celo homicida), Balaam (profecía por lucro), Coré (rebelión litúrgica). Los tres son modelos de falsos maestros. El "¡ay!" profético anuncia el juicio. La apostasía tiene historia: el pueblo de Dios siempre enfrenta las mismas tentaciones de homicidio, mercantilismo y rebelión.'} },
  { id:'j13', x:770, y:200, cat:'iglesia', title:'Manchas en vuestros ágapes', ref:'Jud 1:12', verses:[{ref:'Jud 1:12',text:'Estos son manchas en vuestros ágapes, que comiendo impíamente con vosotros se apacientan a sí mismos; nubes sin agua, llevadas de aquí para allá por los vientos; árboles otoñales, sin fruto, dos veces muertos y desarraigados;'},{ref:'1 Co 11:20-21',text:'Cuando, pues, os reunís vosotros, esto no es comer la cena del Señor. Porque al comer, cada uno se adelanta a tomar su propia cena; y uno tiene hambre, y otro se embriaga.'},{ref:'2 Pe 2:13-14',text:'recibiendo el galardón de su injusticia, ya que tienen por delicia el gozar de deleites cada día. Estos son inmundicias y manchas, quienes mientras comen con vosotros, se recrean en sus errores;'},{ref:'Ezequiel 34:2-3',text:'«¡Ay de los pastores que se apacientan a sí mismos!»: los falsos maestros son pastores impíos (Ez 34:2).'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'Los falsos son "spilades" (manchas/rocas escondidas) en los ágapes: peligros ocultos en la comunión. Apacentarse a sí mismos invierte el pastoralismo: el líder codicioso se sirve del rebaño. Las cinco metáforas (manchas, nubes sin agua, árboles sin fruto, olas salvajes, estrellas errantes) describen la esterilidad y desorden apostásico.'} },
  { id:'j14', x:1000, y:200, cat:'pacto', title:'Nubes sin agua, árboles secos', ref:'Jud 12-13', verses:[{ref:'Jud 12-13',text:'...nubes sin agua, llevadas de aquí para allá por los vientos; árboles otoñales, sin fruto, dos veces muertos y desarraigados; fieras ondas del mar, que espuman su propia vergüenza; estrellas errantes, para las cuales está reservada eternamente la oscuridad de las tinieblas.'},{ref:'Pr 25:14',text:'Como nubes y vientos sin lluvia, así es el hombre que se jacta falsamente de liberalidad.'},{ref:'Is 57:20',text:'Pero los impíos son como el mar en tempestad, que no puede estarse quieto, y sus aguas arrojan cieno y lodo.'},{ref:'Isaías 57:20-21',text:'«Los impíos son como el mar en tempestad»: Is 57:20 describe a los falsos maestros.'},{ref:'2 Pedro 2:17',text:'Estos son fuentes sin agua: Pedro describe a los mismos falsos maestros como nubes sin agua (2 Pe 2:17).'}], comment:{author:'Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)',text:'Las cinco metáforas cubren la totalidad de la creación: aire (nubes), tierra (árboles), mar (olas), cielos (estrellas). El falso maestro es desorden cósmico: promete agua y no la da, promete fruto y está muerto, produce cieno en vez de paz, extravía en vez de guiar. La apostasía es esterilidad universal.'} },
  { id:'j15', x:540, y:320, cat:'pacto', title:'Enoc profetizó juicio', ref:'Jud 14-15', verses:[{ref:'Jud 14-15',text:'De éstos también profetizó Enoc, séptimo desde Adán, diciendo: He aquí, vino el Señor con sus santas decenas de millar, para hacer juicio contra todos, y dejar convictos a todos los impíos de todas sus obras impías que han hecho impíamente, y de todas las cosas duras que los pecadores impíos han hablado contra él.'},{ref:'Dn 7:10',text:'Un río de fuego procedía y salía de delante de él; millares de millares le servían, y millones de millones asistían delante de él; el Juez se sentó, y los libros fueron abiertos.'},{ref:'1 Ts 3:13',text:'para que sean afirmados vuestros corazones, irreprensibles en santidad delante de Dios nuestro Padre, en la venida de nuestro Señor Jesucristo con todos sus santos.'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'Judas cita 1 Enoc 1:9, libro apócrifo pero usado como ilustración. El "séptimo desde Adán" es dato genealógico de Gn 5. La profecía de Enoc anuncia la parusía con santos para juicio. La triple repetición de "impíos" (asebeis) subraya la impiedad como categoría teológica central. El juicio es cósmico y verbal: obras y palabras.'} },
  { id:'j16', x:770, y:320, cat:'iglesia', title:'Murmuradores, aduladores', ref:'Jud 1:16', verses:[{ref:'Jud 1:16',text:'Estos son murmuradores, querellosos, que andan según sus propios deseos; y su boca habla cosas infladas, adulando a las personas para sacar provecho.'},{ref:'Nm 14:2',text:'Y todos los hijos de Israel murmuraron contra Moisés y contra Aarón; y toda la multitud les habló, diciendo: ¡Ojalá muriéramos en la tierra de Egipto; o en este desierto ojalá muriéramos!'},{ref:'2 Ti 4:3-4',text:'Porque vendrá tiempo cuando no sufrirán la sana doctrina, sino que teniendo comezón de oír, se amontonarán maestros conforme a sus propias concupiscencias, y apartarán de la verdad el oído y se volverán a las fábulas.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)',text:'Las cuatro marcas de los impíos: murmuradores (contra Dios), querellosos (contra el prójimo), hablan infladas (soberbia), adulando por provecho (manipulación). El murmuro reproduce la apostasía de Israel en el desierto. La adulación interesada es inversión del amor fraterno. La impiedad es verbal antes que ética.'} },
  { id:'j17', x:1000, y:320, cat:'pacto', title:'Ejemplos del AT y naturaleza', ref:'Jud 5-16', verses:[{ref:'Jud 1:11',text:'¡Ay de ellos! porque han seguido el camino de Caín, y se lanzaron en el error de Balaam por lucro, y perecieron en la contradicción de Coré.'},{ref:'1 Co 10:6',text:'Mas estas cosas sucedieron como ejemplos para nosotros, para que no codiciemos cosas malas, como ellos codiciaron.'},{ref:'Ro 15:4',text:'Porque las cosas que se escribieron antes, para nuestra enseñanza se escribieron, a fin de que por la paciencia y la consolación de las Escrituras, tengamos esperanza.'},{ref:'Números 14:11',text:'«¿Hasta cuándo no me creeréis?»: la incredulidad en el desierto (Nm 14:11), citado por Judas.'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)',text:'La polémica de Judas combina ejemplos bíblicos (Israel, ángeles, Sodoma, Caín, Balaam, Coré) y naturales (nubes, árboles, olas, estrellas). La creación entera es pedagogía del juicio. La apostasía tiene tipología recurrente: el creyente discernidor reconoce los patrones y se guarda.'} },
  { id:'j18', x:540, y:440, cat:'pacto', title:'Sensuales, sin Espíritu', ref:'Jud 1:19', verses:[{ref:'Jud 1:19',text:'Estos son los que causan divisiones; los sensuales, que no tienen al Espíritu.'},{ref:'1 Co 2:14',text:'Pero el hombre natural no percibe las cosas que son del Espíritu de Dios, pues para él son locura, y no las puede entender, porque se han de discernir espiritualmente.'},{ref:'Ro 8:9',text:'Mas vosotros no vivís según la carne, sino según el Espíritu, si es que el Espíritu de Dios mora en vosotros. Y si alguno no tiene el Espíritu de Cristo, no es de él.'},{ref:'Génesis 6:3',text:'«No contenderá mi espíritu para siempre»: el espíritu de los burladores (Gn 6:3).'}], comment:{author:'Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)',text:'Los falsos son "psuchikoi" (sensuales, animales): viven según el alma (psyche) sin el Espíritu (pneuma). La división eclesial es fruto del desorden pneumatológico. El que no tiene el Espíritu no puede discernir ni obedecer. La pneumatología es criterio de catolicidad: la división revela la ausencia del Espíritu.'} },
  { id:'j19', x:1000, y:440, cat:'iglesia', title:'Recordad palabras apostólicas', ref:'Jud 17-18', verses:[{ref:'Jud 17-18',text:'Pero vosotros, amados, tened memoria de las palabras que antes fueron dichas por los apóstoles de nuestro Señor Jesucristo; cómo os decían: En el postrer tiempo habrá burladores, que andarán según sus malvados deseos.'},{ref:'Hch 20:29-30',text:'Porque yo sé que después de mi partida entrarán en medio de vosotros lobos rapaces, que no perdonarán al rebaño. Y de vosotros mismos se levantarán hombres que hablen cosas perversas para arrastrar tras sí a los discípulos.'},{ref:'1 Ti 4:1',text:'Pero el Espíritu dice claramente que en los postreros tiempos algunos apostatarán de la fe, escuchando a espíritus engañadores y a doctrinas de demonios;'},{ref:'2 Crónicas 24:19',text:'«Envió profetas»: la advertencia contra los apostatas (2 Cr 24:19).'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)',text:'El recordatorio apostólico es antídoto contra la novedad herética. La apostasía no sorprende: fue anunciada. Los "burladores" del postrer tiempo viven según "malvados deseos": la herejía es siempre ethical antes que doctrinal. La vigilancia se funda en la palabra profética apostólica, no en visiones privadas.'} },
  { id:'j20', x:1230, y:80, cat:'pacto', title:'Edificándoos en fe santísima', ref:'Jud 1:20', verses:[{ref:'Jud 1:20',text:'Pero vosotros, amados, edificándoos sobre vuestra santísima fe, orando en el Espíritu Santo,'},{ref:'Col 2:7',text:'arraigados y sobreedificados en él, y confirmados en la fe, así como habéis sido enseñados, abundando en acciones de gracias.'},{ref:'1 Co 14:4',text:'El que habla en lengua extraña, a sí mismo se edifica; el que profetiza, a la iglesia edifica.'},{ref:'Joel 2:28',text:'«Derramaré mi Espíritu»: la oración en el Espíritu Santo (Jl 2:28).'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'La fe "santísima" (hagiotatē) es contenido y vía de santificación. Edificarse sobre ella es catequesis permanente. La oración "en el Espíritu Santo" es complementaria: la ortodoxia requiere piedad pneumática. La subjetividad espiritual y la objetividad doctrinal se sostienen mutuamente.'} },
  { id:'j21', x:1460, y:80, cat:'pacto', title:'Conservaos en amor de Dios', ref:'Jud 1:21', verses:[{ref:'Jud 1:21',text:'conservaos en el amor de Dios, esperando la misericordia de nuestro Señor Jesucristo para vida eterna.'},{ref:'Jn 15:9-10',text:'Como el Padre me ha amado, también yo os he amado; permaneced en mi amor. Si guardareis mis mandamientos, permaneceréis en mi amor; así como yo he guardado los mandamientos de mi Padre, y permanezco en su amor.'},{ref:'Ro 5:5',text:'y la esperanza no avergüenza; porque el amor de Dios ha sido derramado en nuestros corazones por el Espíritu Santo que nos fue dado.'},{ref:'Salmo 16:11',text:'«Sendas de vida»: la misericordia hacia la vida eterna (Sal 16:11).'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)',text:'Conservarse en el amor de Dios es mandamiento activo: el amor es don y tarea. La esperanza de la misericordia es escatológica: la vida eterna como posesión futura que se anticipa. La trilogía de Judas 20-21 (fe, Espíritu, amor) resume la santificación cristiana. La perseverancia es obra trinitaria.'} },
  { id:'j22', x:1230, y:200, cat:'iglesia', title:'Convencer a los que dudan', ref:'Jud 22-23', verses:[{ref:'Jud 22-23',text:'A algunos que dudan, convencedlos. A otros salvad, arrebatándolos del fuego; y de otros tened misericordia con temor, aborreciendo aun la ropa contaminada por la carne.'},{ref:'Gá 6:1',text:'Hermanos, si alguno fuere sorprendido en alguna falta, vosotros que sois espirituales, restauradle con espíritu de mansedumbre, considerándote a ti mismo, no sea que tú también seas tentado.'},{ref:'Stg 5:19-20',text:'Hermanos, si alguno de entre vosotros se ha extraviado de la verdad, y alguno le hace volver, sepa que el que haga volver al pecador del error de su camino, salvará de muerte un alma, y cubrirá multitud de pecados.'},{ref:'Proverbios 24:11-12',text:'«Libra a los que son llevados a la muerte»: rescatar al pecador (Pr 24:11).'}], comment:{author:'Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)',text:'La pastoral diferenciada de Judas: tres niveles de intervención según el estado del pecador. Convencer (diakrinomenous) a los que dudan, salvar arrebatándolos del fuego a los próximos a caer, tener misericordia con temor a los ya enredados. La misericordia no es complicidad: odia incluso la ropa contaminada.'} },
  { id:'j23', x:1460, y:200, cat:'cristo', title:'Salvad arrebatando del fuego', ref:'Jud 1:23', verses:[{ref:'Jud 1:23',text:'A otros salvad, arrebatándolos del fuego; y de otros tened misericordia con temor, aborreciendo aun la ropa contaminada por la carne.'},{ref:'Am 4:11',text:'Os trastorné como cuando Dios trastornó a Sodoma y a Gomorra, y fuisteis como tizón arrebatado del fuego; y con todo no os volvisteis a mí, dice Jehová.'},{ref:'1 Co 3:15',text:'Si la obra de alguno se quemare, él sufrirá pérdida, si bien él mismo será salvo, aunque así como por fuego.'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'El "arrancar del fuego" evoca Am 4:11 (tizón arrebatado) y Zc 3:2. La urgencia pastoral es escatológica: el pecador está al borde del fuego eterno. La metáfora de la ropa contaminada evoca Lv 13-15 (impureza leprosa): la apostasía contagia. La misericordia y el temor se conjugan en la pastoral del rescate.'} },
  { id:'j24', x:1230, y:320, cat:'cristo', title:'Guarda sin caída', ref:'Jud 1:24', verses:[{ref:'Jud 1:24',text:'Y a aquel que es poderoso para guardaros sin caída, y presentaros sin mancha delante de su gloria con gran alegría,'},{ref:'Sal 121:3',text:'No dará tu pie al resbaladero, ni se dormirá el que te guarda.'},{ref:'1 Ts 5:23',text:'Y el mismo Dios de paz os santifique por completo; y todo vuestro ser, espíritu, alma y cuerpo, sea guardado irreprensible para la venida de nuestro Señor Jesucristo.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)',text:'La doxología se funda en el "poder" (dynamenō) divino para guardar "sin caída" (aptaistous) y presentar "sin mancha" (amōmous) ante la gloria. La guardia es divina: la perseverancia es obra de Dios antes que esfuerzo humano. La presentación escatológica evoca el sacrificio pascual sin defecto (Ex 12:5; 1 Pe 1:19).'} },
  { id:'j25', x:1460, y:320, cat:'cristo', title:'Doxología al único Dios', ref:'Jud 1:25', verses:[{ref:'Jud 1:25',text:'al único y sabio Dios, nuestro Salvador, por medio de Jesucristo nuestro Señor, sea gloria y majestad, dominio y autoridad, desde todo el tiempo anterior, y ahora, y por todos los siglos. Amén.'},{ref:'Sal 90:2',text:'Antes que naciesen los montes y formases tú la la tierra y el mundo, desde el siglo y hasta el siglo, tú eres Dios.'},{ref:'1 Ti 1:17',text:'Por tanto, al Rey de los siglos, inmortal, invisible, al único y sabio Dios, sea honor y gloria por los siglos de los siglos. Amén.'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'La doxología culminante: cuatro atributos (gloria, majestad, dominio, autoridad), tres tiempos (antes, ahora, siempre), un mediador (Jesucristo). El "único y sabio Dios" reafirma el monoteísmo cristológico. La mediación de Cristo es vía doxológica: por medio de él el pueblo alaba al Padre. El "amén" final sella la confesión comunitaria.'} },
];

const CONNECTIONS = [
  ['j1','j2'],
  ['j2','j3'],
  ['j3','j4'],
  ['j4','j5'],
  ['j5','j6'],
  ['j6','j7'],
  ['j7','j8'],
  ['j8','j9'],
  ['j10','j11'],
  ['j11','j12'],
  ['j12','j13'],
  ['j13','j14'],
  ['j14','j15'],
  ['j15','j16'],
  ['j16','j17'],
  ['j18','j19'],
  ['j19','j20'],
  ['j20','j21'],
  ['j21','j22'],
  ['j22','j23'],
  ['j23','j24'],
  ['j24','j25'],
  ['j9','j10'],
  ['j17','j18'],
];

const CLUSTERS = [
  [
    0,
    "LLAMADO A CONTENDER POR LA FE · Jud 1-7",
    "Llamado a contender por la fe",
    "Jud 1-7",
    "Judas siervo de Cristo, misericordia paz y amor, contender por la fe entregada una vez, falsos que entraron encubiertos, gracia transformada en libertinaje, Jesús salvó y destruyó, ángeles que no guardaron su dignidad, Sodoma y Gomorra, fornicación y vicios contra natura"
  ],
  [
    1,
    "FALSOS MAESTROS Y EJEMPLOS · Jud 8-16",
    "Falsos maestros y ejemplos",
    "Jud 8-16",
    "manchan la carne, rechazan señorío, blasfeman glorias, Miguel y el diablo disputando, blasfeman lo que no conocen, camino de Caín, error de Balaam, contradicción de Coré, manchas en ágapes, nubes sin agua, árboles otoñales, olas del mar, estrellas errantes, Enoc profetizó juicio, murmuradores y aduladores"
  ],
  [
    2,
    "AMONESTACIÓN Y DOXOLOGÍA · Jud 17-25",
    "Amonestación y doxología",
    "Jud 17-25",
    "recordad palabras apostólicas, burladores en postrer tiempo, sensuales sin Espíritu, edificándoos en fe santísima, orando en Espíritu Santo, conservaos en amor de Dios, esperad misericordia de Cristo, convenced a los que dudan, salvad del fuego, doxología al único Dios Salvador, guarda sin caída, gloria eterna"
  ]
];

const INTRO = {
  "title": "Judas",
  "subtitle": "Estructura del mapa · 3 grupos temáticos",
  "summary": "Judas es la breve carta del hermano de Jesús (cf. Mt 13:55; Mc 6:3) y de Jacobo, escrita ca. 65-80 d.C. a una iglesia amenazada por falsos maestros libertinos que transformaban la gracia de Dios en licencia para la impiedad (v.4). Temas: la contienda (agon) por la fe una vez entregada a los santos, los tres ejemplos del AT (pueblo de Israel en el desierto, ángeles caídos, Sodoma y Gomorra), la polémica contra los falsos maestros con cinco metáforas (manchas en ágapes, nubes sin agua, árboles sin fruto, olas turbulentas, estrellas errantes), el testimonio de Enoc sobre el juicio, la triple advertencia ética (Caín, Balaam, Coré), el recordatorio apostólico de los burladores escatológicos, las cuatro exhortaciones pastorales (edificar, orar, conservar, esperar) y la gran doxología final al único Dios Salvador. La carta usa literatura apocalíptica intertestamentaria (1 Enoc, Asunción de Moisés) como ilustración pero mantiene la ortodoxia del AT y de la fe apostólica. Clausura con una de las doxologías más sublimes del NT (vv.24-25).",
  "why_order": "El orden sigue el flujo de la carta. (1) Saludo trinitario (misericordia, paz, amor), propósito cambiado por la urgencia: contender por la fe una vez entregada; infiltración de impíos que convierten la gracia en libertinaje; tres ejemplos del AT (Israel incrédulo destruido, ángeles caídos encadenados, Sodoma y Gomorra ardiendo) como advertencia universal (vv.1-7). (2) La polémica contra los falsos: soñadores que mancillan la carne, rechazan señorío, blasfeman de las glorias; contraste con la humildad de Miguel ante el diablo; blasfeman lo que ignoran; triple maldición (camino de Caín, error de Balaam, contradicción de Coré); cinco metáforas de esterilidad (manchas, nubes, árboles, olas, estrellas); testimonio de Enoc sobre el juicio escatológico; retrato verbal de los impíos (murmuradores, aduladores) (vv.8-16). (3) Amonestación pastoral: recordatorio de las palabras apostólicas sobre los burladores; cuatro exhortaciones (edificaros en fe santísima, orar en Espíritu Santo, conservaos en amor de Dios, esperad misericordia de Cristo); pastoral diferenciada para los que dudan, los próximos a caer y los enredados; doxología final al único Dios Salvador que guarda sin caída y presenta sin mancha (vv.17-25)."
};

const VERSIONS = {
  "jud-1:3": {
    "rvr1960": "Amados, por la gran solicitud que tenía de escribiros acerca de nuestra común salvación, me ha sido necesario escribiros exhortándoos que contendáis ardientemente por la fe que ha sido una vez dada a los santos.",
    "nvi": "Queridos hermanos, he tenido gran anhelo de escribiros acerca de nuestra común salvación. Pero ahora me veo obligado a hacerlo para rogaros que contendáis vigorosamente por la fe que fue una vez confiada a los santos.",
    "lbla": "Amados, mientras yo con toda solicitud me esforzaba por escribiros acerca de nuestra común salvación, me vi en la necesidad de escribiros para exhortaros a contender ardientemente por la fe que de una vez para siempre fue entregada a los santos.",
    "note": "RVR 'solicitud' vs NVI 'gran anhelo' vs LBLA 'solicitud' traducen 'spoudēn' (diligencia, solicitud). RVR 'contendáis ardientemente' vs NVI 'contendáis vigorosamente' vs LBLA 'contender ardientemente' traducen 'agōnizesthai' (luchar, contender, agōn). RVR 'una vez dada' vs NVI 'una vez confiada' vs LBLA 'de una vez para siempre entregada' traducen 'hapax paradotheisēs' (una vez entregada). La fe es depósito definitivo, no proyecto en evolución."
  },
  "jud-1:4": {
    "rvr1960": "Porque algunos hombres han entrado encubiertamente, los que desde antes habían sido destinados para esta condenación, hombres impíos, que convierten en libertinaje la gracia de nuestro Dios, y niegan a Dios el único soberano, y a nuestro Señor Jesucristo.",
    "nvi": "Ciertos individuos se han infiltrado entre ustedes, a quienes hace tiempo se les había señalado para esta condenación. Son impíos que cambian en libertinaje la gracia de nuestro Dios, y niegan a nuestro único Soberano y Señor, Jesucristo.",
    "lbla": "Porque ciertas personas se han infiltrado encubiertamente, las cuales desde mucho tiempo antes habían sido señaladas para esta condenación, personas impías que convierten la gracia de nuestro Dios en libertinaje, y niegan a nuestro único Dueño y Señor, Jesucristo.",
    "note": "RVR 'entrado encubiertamente' vs NVI 'infiltrado' vs LBLA 'infiltrado encubiertamente' traducen 'pareisēdysan' (hapax NT). RVR 'destinados' vs NVI 'señalado' vs LBLA 'señaladas' traducen 'progegrammenoi' (escritos de antemano). RVR 'único soberano' vs NVI 'único Soberano' vs LBLA 'único Dueño' traducen 'monon despotēn' (único soberano/amo). LBLA identifica a Cristo como el 'único Dueño y Señor', traducción cristológicamente alta."
  },
  "jud-1:20-21": {
    "rvr1960": "Pero vosotros, amados, edificándoos sobre vuestra santísima fe, orando en el Espíritu Santo, conservaos en el amor de Dios, esperando la misericordia de nuestro Señor Jesucristo para vida eterna.",
    "nvi": "Pero ustedes, queridos hermanos, edifíquense sobre la base de su santísima fe, oren en el Espíritu Santo, manténganse en el amor de Dios, mientras esperan que nuestro Señor Jesucristo, en su misericordia, les conceda vida eterna.",
    "lbla": "Pero vosotros, amados, edificándoos en vuestra santísima fe, orando en el Espíritu Santo, conservaos en el amor de Dios, esperando ansiosamente la misericordia de nuestro Señor Jesucristo para vida eterna.",
    "note": "Las tres versiones son casi idénticas. RVR 'edificándoos sobre' vs NVI 'edifíquense sobre la base de' vs LBLA 'edificándoos en' traducen 'epoikodomountes'. 'Hagiōtatēn' (santísima, superlativo) es unificado. RVR/LBLA 'conservaos' vs NVI 'manténganse' traducen 'tērēsate' (aoristo imperativo). La trilogía de santificación (fe, oración en Espíritu, amor de Dios) es claramente preservada."
  },
  "jud-1:22-23": {
    "rvr1960": "A algunos que dudan, convencedlos. A otros salvad, arrebatándolos del fuego; y de otros tened misericordia con temor, aborreciendo aun la ropa contaminada por la carne.",
    "nvi": "Tengan compasión de los que dudan; sálvenlos arrancándolos del fuego. Tengan también compasión de los demás, pero con temor, aborreciendo hasta la ropa contaminada por su naturaleza pecaminosa.",
    "lbla": "Y tened misericordia de algunos que dudan; a otros, salvad, arrebatándolos del fuego; y de otros tened misericordia con temor, aborreciendo aun la ropa contaminada por la carne.",
    "note": "Las variantes textuales son numerosas en este pasaje. RVR 'convencedlos' vs NVI 'tengan compasión' traducen variantes de 'eleate' (misericordia) o 'diakrinomenous' (los que dudan). RVR 'ropa contaminada por la carne' vs NVI 'ropa contaminada por su naturaleza pecaminosa' vs LBLA 'ropa contaminada por la carne' traducen 'ton apo tēs sarkos enochizonta hamartēmatōn chitōna'. La pastoral diferenciada es clara: tres niveles de intervención."
  },
  "jud-1:24": {
    "rvr1960": "Y a aquel que es poderoso para guardaros sin caída, y presentaros sin mancha delante de su gloria con gran alegría,",
    "nvi": "A aquel que es poderoso para impedir que caigan y para presentarlos sin mancha delante de su gloria con gran alegría,",
    "lbla": "Y a aquel que es poderoso para guardaros sin caída y para presentaros sin mancha en presencia de su gloria con gran jubilo,",
    "note": "RVR 'sin caída' vs NVI 'impedir que caigan' vs LBLA 'sin caída' traducen 'aptaistous' (hapax NT, sin tropiezo). RVR 'presentaros sin mancha' vs NVI 'presentarlos sin mancha' vs LBLA 'presentaros sin mancha' traducen 'stēsai amōmous' (presentar sin defecto, vocablo sacrificial). RVR 'gran alegría' vs NVI 'gran alegría' vs LBLA 'gran jubilo' traducen 'en agalliaiē' (exultación, gozo extremo)."
  },
  "jud-1:24-25": {
    "rvr1960": "al único y sabio Dios, nuestro Salvador, por medio de Jesucristo nuestro Señor, sea gloria y majestad, dominio y autoridad, desde todo el tiempo anterior, y ahora, y por todos los siglos. Amén.",
    "nvi": "al único Dios, nuestro Salvador, sea gloria, majestad, dominio y autoridad, por medio de Jesucristo nuestro Señor, antes de todos los siglos, ahora y por todos los siglos. Amén.",
    "lbla": "al único Dios nuestro Salvador, por medio de Jesucristo nuestro Señor, sea gloria, majestad, dominio y autoridad, antes de todos los siglos, y ahora, y por todos los siglos. Amén.",
    "note": "RVR 'único y sabio Dios' vs NVI/LBLA 'único Dios' (omite 'sophō' = sabio, variante textual). RVR 'desde todo el tiempo anterior' vs NVI/LBLA 'antes de todos los siglos' traducen 'pro pantos tou aiōnos'. Los cuatro atributos 'doxa, megalōsynē, kratos, exousia' son unificados en 'gloria, majestad, dominio, autoridad'. La mediación cristológica 'dia Iēsou Christou' es preservada. El 'amén' final sella la confesión."
  }
};

const ORIGINAL_TEXTS = {
  "jud-1:3": {
    "greek": "ἀγωνίζεσθαι περὶ τῆς ἅπαξ παραδοθείσῃ τοῖς ἁγίοις πίστει",
    "translit": "agōnizesthai peri tēs hapax paradotheisēs tois hagiois pistei",
    "interlinear": [
      {
        "greek": "ἀγωνίζεσθαι",
        "translit": "agōnizesthai",
        "gloss": "contender ardientemente",
        "parse": "presente infinitivo medio (agōnizomai = luchar, contender, de agōn)"
      },
      {
        "greek": "περὶ τῆς",
        "translit": "peri tēs",
        "gloss": "por la",
        "parse": "preposición + artículo genitivo (peri = por, acerca de)"
      },
      {
        "greek": "ἅπαξ παραδοθείσῃ",
        "translit": "hapax paradotheisēs",
        "gloss": "una vez entregada",
        "parse": "adverbio + participio aoristo pasivo genitivo (hapax = una vez por todas; paradidōmi = entregar)"
      },
      {
        "greek": "τοῖς ἁγίοις",
        "translit": "tois hagiois",
        "gloss": "a los santos",
        "parse": "artículo + dativo (hagios = santo)"
      },
      {
        "greek": "πίστει",
        "translit": "pistei",
        "gloss": "fe",
        "parse": "dativo (pistis = fe)"
      }
    ],
    "note": "El 'agōnizesthai' evoca el agōn atlético y militar: la fe es empresa que requiere combate. La fe 'hapax paradotheisēs' es definitiva: 'una vez por todas entregada'. No hay progreso en contenido, sólo profundización. La contienda es defensa, no agresión. La fe entregada a los santos es la herencia apostólica que no se renegocia."
  },
  "jud-1:4": {
    "greek": "παρεισέδυσαν γὰρ τινες ἄνθρωποι, οἱ πάλαι προγεγραμμένοι εἰς τοῦτο τὸ κρίμα, ἀσεβεῖς, τὴν τοῦ θεοῦ ἡμῶν χάριν μετατιθέντες εἰς ἀσέλειαν",
    "translit": "pareisēdysan gar tines anthrōpoi, hoi palai progegrammenoi eis touto to krima, asebeis, tēn tou theou hēmōn charin metatithentes eis aseleian",
    "interlinear": [
      {
        "greek": "παρεισέδυσαν",
        "translit": "pareisēdysan",
        "gloss": "se infiltraron solapadamente",
        "parse": "aoristo activo (pareisdyō = entrar solapadamente, hapax NT)"
      },
      {
        "greek": "γάρ τινες ἄνθρωποι",
        "translit": "gar tines anthrōpoi",
        "gloss": "porque algunos hombres",
        "parse": "conjunción + indefinido + nominativo"
      },
      {
        "greek": "οἱ πάλαι προγεγραμμένοι",
        "translit": "hoi palai progegrammenoi",
        "gloss": "los desde antiguo escritos de antemano",
        "parse": "artículo + adverbio + participio perfecto pasivo (prographō = escribir de antemano)"
      },
      {
        "greek": "εἰς τοῦτο τὸ κρίμα",
        "translit": "eis touto to krima",
        "gloss": "para esta condenación",
        "parse": "preposición + demostrativo + artículo + acusativo (krima = juicio, condena)"
      },
      {
        "greek": "ἀσεβεῖς",
        "translit": "asebeis",
        "gloss": "impíos",
        "parse": "nominativo plural (asebēs = impío, sin reverencia)"
      },
      {
        "greek": "τὴν τοῦ θεοῦ ἡμῶν χάριν",
        "translit": "tēn tou theou hēmōn charin",
        "gloss": "la gracia de nuestro Dios",
        "parse": "artículo + genitivo + genitivo + acusativo (charis = gracia)"
      },
      {
        "greek": "μετατιθέντες εἰς ἀσέλειαν",
        "translit": "metatithentes eis aseleian",
        "gloss": "transformando en libertinaje",
        "parse": "participio presente activo + preposición + acusativo (metatithēmi = cambiar, transferir; aséleia = libertinaje, desenfreno)"
      }
    ],
    "note": "'Pareisdyō' (hapax NT) evoca infiltración militar. Los falsos maestros convierten la gracia en 'aséleia' (libertinaje): la antinomia pervierte el evangelio. Los 'progegrammenoi' (escritos de antemano) sugieren predestinación al juicio, pero la conducta confirma el destino. La 'asebeia' (impiedad) es categoría teológica central de la carta: aparece 4 veces en 4 versículos (vv.4, 8, 15)."
  },
  "jud-1:20-21": {
    "greek": "ὑμεῖς δέ, ἀγαπητοί, τὴν ἁγιωτάτην ὑμῶν πίστιν ἐποικοδομοῦντες ἐν ἁγίῳ πνεύματι προσευχόμενοι, ἑαυτοὺς ἐν ἀγάπῃ θεοῦ τηρήσατε",
    "translit": "hymeis de, agapētoi, tēn hagiōtatēn hymōn pistin epoikodomountes en hagiō pneumati proseuchomenoi, heautous en agapē theou tērēsate",
    "interlinear": [
      {
        "greek": "ὑμεῖς δέ, ἀγαπητοί",
        "translit": "hymeis de, agapētoi",
        "gloss": "pero vosotros, amados",
        "parse": "nominativo + conjunción + vocativo (agapētos)"
      },
      {
        "greek": "τὴν ἁγιωτάτην ὑμῶν πίστιν",
        "translit": "tēn hagiōtatēn hymōn pistin",
        "gloss": "vuestra santísima fe",
        "parse": "artículo + superlativo acusativo + genitivo + acusativo (hagiotatos = muy santo; pistis)"
      },
      {
        "greek": "ἐποικοδομοῦντες",
        "translit": "epoikodomountes",
        "gloss": "edificando",
        "parse": "participio presente activo (epoikodomeō = edificar sobre)"
      },
      {
        "greek": "ἐν ἁγίῳ πνεύματι προσευχόμενοι",
        "translit": "en hagiō pneumati proseuchomenoi",
        "gloss": "orando en Espíritu Santo",
        "parse": "preposición + dativo + dativo + participio presente (pneuma, proseuchomai)"
      },
      {
        "greek": "ἑαυτοὺς ἐν ἀγάπῃ θεοῦ τηρήσατε",
        "translit": "heautous en agapē theou tērēsate",
        "gloss": "guardaos a vosotros mismos en el amor de Dios",
        "parse": "acusativo reflexivo + preposición + dativo + genitivo + aoristo imperativo activo (tēreō = guardar)"
      }
    ],
    "note": "La trilogía de santificación: fe santísima, oración en Espíritu Santo, amor de Dios. La fe 'hagiotatē' (superlativo) es contenido y vía de santidad. 'Epoikodomeō' evoca la construcción sobre fundamento. La oración 'en Espíritu Santo' es pneumatológica: el Espíritu intercede (Ro 8:26). Conservarse en el amor de Dios es mandamiento activo: el amor es don y tarea."
  },
  "jud-1:22-23": {
    "greek": "καὶ οὓς μὲν ἐλεᾶτε διακρινομένους, τοὺς δὲ σώζετε ἐκ πυρὸς ἁρπάζοντες, τοὺς δὲ ἐλεᾶτε ἐν φόβῳ, μισοῦντες καὶ τὸν ἀπὸ τῆς σαρκὸς ἐνοχίζοντα ἁμαρτημάτων χιτῶνα",
    "translit": "kai hous men eleate diakrinomenous, tous de sōzete ek pyros harpazontes, tous de eleate en phobō, misountes kai ton apo tēs sarkos enochizonta hamartēmatōn chitōna",
    "interlinear": [
      {
        "greek": "οὓς μὲν ἐλεᾶτε",
        "translit": "hous men eleate",
        "gloss": "a unos, tened misericordia",
        "parse": "acusativo relativo + partícula + presente imperativo (eleeō = tener misericordia)"
      },
      {
        "greek": "διακρινομένους",
        "translit": "diakrinomenous",
        "gloss": "a los que dudan",
        "parse": "participio presente medio/pasivo acusativo (diakrinō = dudar, disputar)"
      },
      {
        "greek": "τοὺς δὲ σώζετε",
        "translit": "tous de sōzete",
        "gloss": "a otros, salvad",
        "parse": "artículo + partícula + presente imperativo (sōzō = salvar)"
      },
      {
        "greek": "ἐκ πυρὸς ἁρπάζοντες",
        "translit": "ek pyros harpazontes",
        "gloss": "arrebatándolos del fuego",
        "parse": "preposición + genitivo + participio presente (harpazō = arrebatar; pyr = fuego)"
      },
      {
        "greek": "τοὺς δὲ ἐλεᾶτε ἐν φόβῳ",
        "translit": "tous de eleate en phobō",
        "gloss": "a otros, tened misericordia con temor",
        "parse": "artículo + partícula + presente imperativo + preposición + dativo (phobos = temor)"
      },
      {
        "greek": "μισοῦντες",
        "translit": "misountes",
        "gloss": "odiando",
        "parse": "participio presente activo (miseō = odiar)"
      },
      {
        "greek": "τὸν ἀπὸ τῆς σαρκὸς ἐνοχίζοντα ἁμαρτημάτων χιτῶνα",
        "translit": "ton apo tēs sarkos enochizonta hamartēmatōn chitōna",
        "gloss": "incluso la ropa contaminada por la carne de los pecados",
        "parse": "acusativo + preposición + genitivo + participio presente + genitivo + acusativo (sarx = carne; enochizō = manchar; chitōn = túnica)"
      }
    ],
    "note": "La pastoral diferenciada de Judas: tres niveles de intervención. Convencer a los 'diakrinomenous' (los que dudan); salvar arrebatando del fuego a los en peligro; tener misericordia con temor a los ya enredados, odiando incluso la ropa contaminada. La misericordia no es complicidad: odia el pecado mientras rescata al pecador. La metáfora de la ropa evoca Lv 13-15 (impureza leprosa): la apostasía contagia."
  },
  "jud-1:24": {
    "greek": "τῷ δὲ δυναμένῳ φυλάξαι ὑμᾶς ἀπταίστους καὶ στῆσαι κατενώπιον τῆς δόξης αὐτοῦ ἀμώμους ἐν ἀγαλλιάσει",
    "translit": "tō dynamenō phylaxai hymas aptaistous kai stēsai katenōpion tēs doxēs autou amōmous en agalliaiē",
    "interlinear": [
      {
        "greek": "τῷ δὲ δυναμένῳ",
        "translit": "tō de dynamenō",
        "gloss": "al que es poderoso",
        "parse": "artículo + partícula + participio presente medio dativo (dynamai = poder)"
      },
      {
        "greek": "φυλάξαι ὑμᾶς ἀπταίστους",
        "translit": "phylaxai hymas aptaistous",
        "gloss": "guardaros sin caída",
        "parse": "aoristo infinitivo + acusativo + adjetivo acusativo (phylaxē = guardar; aptaistos = sin tropiezo, hapax NT)"
      },
      {
        "greek": "καὶ στῆσαι",
        "translit": "kai stēsai",
        "gloss": "y presentar",
        "parse": "conjunción + aoristo infinitivo (histēmi = poner de pie)"
      },
      {
        "greek": "κατενώπιον τῆς δόξης αὐτοῦ",
        "translit": "katenōpion tēs doxēs autou",
        "gloss": "delante de su gloria",
        "parse": "preposición + genitivo + genitivo (katenōpion = delante de; doxa = gloria)"
      },
      {
        "greek": "ἀμώμους",
        "translit": "amōmous",
        "gloss": "sin mancha",
        "parse": "adjetivo acusativo (amōmos = sin defecto, sin mancha, vocablo sacrificial)"
      },
      {
        "greek": "ἐν ἀγαλλιάσει",
        "translit": "en agalliaiē",
        "gloss": "con gran alegría / exultación",
        "parse": "preposición + dativo (agalliasis = exultación, gozo extremo)"
      }
    ],
    "note": "La doxología se funda en el poder (dynamenō) divino para guardar 'aptaistous' (sin tropiezo, hapax NT) y presentar 'amōmous' (sin mancha, vocablo sacrificial de Ex 12:5) ante la gloria. La guardia es divina: la perseverancia es obra de Dios antes que esfuerzo humano. La 'agalliasis' (exultación) es gozo escatológico de la comunión consumada."
  },
  "jud-1:24-25": {
    "greek": "μόνῳ θεῷ σωτῆρι ἡμῶν διὰ Ἰησοῦ Χριστοῦ τοῦ κυρίου ἡμῶν, δόξα καὶ μεγαλωσύνη, κράτος καὶ ἐξουσία, πρὸ παντὸς τοῦ αἰῶνος καὶ νῦν καὶ εἰς πάντας τοὺς αἰῶνας",
    "translit": "monō theō sōtēri hēmōn dia Iēsou Christou tou kyriou hēmōn, doxa kai megalōsynē, kratos kai exousia, pro pantos tou aiōnos kai nyn kai eis pantas tous aiōnas",
    "interlinear": [
      {
        "greek": "μόνῳ θεῷ σωτῆρι ἡμῶν",
        "translit": "monō theō sōtēri hēmōn",
        "gloss": "al único Dios Salvador nuestro",
        "parse": "adjetivo dativo + dativo + dativo + genitivo (monos, theos, sōtēr)"
      },
      {
        "greek": "διὰ Ἰησοῦ Χριστοῦ τοῦ κυρίου ἡμῶν",
        "translit": "dia Iēsou Christou tou kyriou hēmōn",
        "gloss": "por medio de Jesucristo nuestro Señor",
        "parse": "preposición + genitivo + genitivo + genitivo + genitivo (Iēsous, Christos, kyrios)"
      },
      {
        "greek": "δόξα καὶ μεγαλωσύνη",
        "translit": "doxa kai megalōsynē",
        "gloss": "gloria y majestad",
        "parse": "nominativo + conjunción + nominativo (doxa, megalōsynē = majestad)"
      },
      {
        "greek": "κράτος καὶ ἐξουσία",
        "translit": "kratos kai exousia",
        "gloss": "dominio y autoridad",
        "parse": "nominativo + conjunción + nominativo (kratos = poder, exousia = autoridad)"
      },
      {
        "greek": "πρὸ παντὸς τοῦ αἰῶνος",
        "translit": "pro pantos tou aiōnos",
        "gloss": "antes de todo tiempo / siglo",
        "parse": "preposición + genitivo + genitivo (pro = antes; aiōn = siglo, era)"
      },
      {
        "greek": "καὶ νῦν",
        "translit": "kai nyn",
        "gloss": "y ahora",
        "parse": "conjunción + adverbio (nyn = ahora)"
      },
      {
        "greek": "καὶ εἰς πάντας τοὺς αἰῶνας",
        "translit": "kai eis pantas tous aiōnas",
        "gloss": "y por todos los siglos",
        "parse": "conjunción + preposición + acusativo + artículo + acusativo (eis = para; aiōn)"
      }
    ],
    "note": "Doxología culminante: cuatro atributos (gloria, majestad, dominio, autoridad), tres tiempos (antes, ahora, siempre), un mediador (Jesucristo). El 'monō theō' reafirma el monoteísmo cristológico. La mediación de Cristo es vía doxológica: por medio de él el pueblo alaba al Padre. La eternidad triple (pro, nyn, eis) afirma la soberanía divina sobre el tiempo. El 'amén' final (en algunas tradiciones) sella la confesión comunitaria."
  }
};

const ADDITIONAL_COMMENTS = {
  "j1": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham subraya que Judas se presenta como 'siervo' (doulos) y 'hermano de Jacobo', no como apóstol. La humildad cristológica es notable: hermano carnal de Jesús (Mt 13:55) se llama su esclavo. Los destinatarios son 'llamados, santificados en Dios Padre, guardados en Jesucristo': triple identidad que resume el evangelio (vocación, santificación, preservación)."
    },
    {
      "author": "Síntesis basada en John Stott · The Message of 2 Peter and Jude (BST)",
      "text": "Stott lee el saludo como cristología implícita: Judas, hermano de Jesús, no se autotitula pariente sino esclavo. La confesión cristológica se hace desde la humildad. Los creyentes son 'guardados' (tērēmenois) por Cristo: la perseverancia es obra divina antes que esfuerzo humano. La carta abre con la garantía que cerrará la doxología."
    }
  ],
  "j2": [
    {
      "author": "Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner subraya que la tríada 'misericordia, paz y amor' sustituye la fórmula común 'gracia y paz' (cf. 1 Pe 1:2). La misericordia es clave pastoral de la carta (vv.21-23). El 'multiplicados' (plethyntheiēn) evoca la bendición sacerdotal. La paz y el amor son frutos de la misericordia divina recibida y practicada."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters for Everyone",
      "text": "Wright lee la bendición triple como anticipación temática: misericordia (vv.21-23), paz (vv.20-21 con la trilogía de santificación), amor (v.21 conservarse en el amor de Dios). Las tres virtudes son don y tarea. La carta abre con la promesa que se desplegará en el combate por la fe."
    }
  ],
  "j3": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Davids subraya que el 'agōnizesthai' (contender ardientemente) evoca el agōn atlético y militar: la fe es empresa que requiere combate. La fe 'una vez dada' (hapax) es definitiva: no hay progreso en contenido, sólo profundización. La 'común salvación' une a los destinatarios en la fe apostólica. La contienda es defensa, no agresión."
    },
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "Moo lee 'hapax paradotheisēs' como afirmación de la clausura del canon apostólico: la fe no evoluciona, se profundiza. El cambio de propósito epistolar (de escribir sobre salvación común a exhortar al combate) muestra la pastoralidad de Judas: la urgencia desplaza al proyecto original. La fe es depósito, no proyecto."
    }
  ],
  "j4": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "Green subraya que los 'pareisdysan' (entraron solapadamente) evocan infiltración militar. Los falsos maestros convierten la gracia en 'aselgeia' (libertinaje): la antinomia pervierte el evangelio. Negar al 'único soberano' (despoten) y a Cristo es marca de la impiedad (asebeia). La predestinación al juicio no anula la responsabilidad: el destino revela la conducta."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · De Spiritu et Littera",
      "text": "Agustín muestra que 'progegrammenoi' (escritos de antemano) evoca la profecía bíblica de la apostasía escatológica. Los falsos cumplen la Escritura, no la invalidan. La conversión de la gracia en libertinaje es herejía antinómica: cf. Ro 6:1-2. La negación del 'despoten' y de Cristo es cristología deficiente: el antinomismo es siempre traición cristológica."
    }
  ],
  "j5": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "Moo subraya que la mayoría textual lee 'Jesús' en lugar de 'el Señor': cristología preexistente activa en el Éxodo. La salvación y la destrucción son dos caras del mismo acto divino. El pueblo sacado de Egipto fue luego destruido por incredulidad: la salvación inicial no garantiza la perseverancia. La advertencia es para los creyentes profesos."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · A Catholic and Wesleyan Theology of Evangelism",
      "text": "Marshall lee el ejemplo de Israel como advertencia contra la presunción. El Éxodo es tipo del bautismo (1 Co 10:1-5): la salvación iniciada no garantiza la consumación sin perseverancia. La incredulidad en el desierto es paradigma de la apostasía posible dentro del pueblo redimido. La gracia no anula el juicio sobre la incredulidad."
    }
  ],
  "j6": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham muestra que los ángeles que 'no guardaron su archēn' (dignidad/principado) aluden a Gn 6:1-4 en la tradición intertestamentaria (1 Enoc). El abandono de la propia morada es desorden cósmico: el libertinaje de los ángeles prefigura el de los falsos maestros. Las 'prisiones eternas' son el Tártaro (cf. 2 Pe 2:4): el juicio es seguro."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre la epístola de Judas",
      "text": "Calvino conecta el ejemplo angélico con la antropología creacional: ángeles y humanos tienen 'morada' propia que, al abandonarla, produce desorden. El libertinaje sexual de los falsos repite la transgresión angélica. El juicio en 'prisiones eternas' es escatológico: la espera hasta el 'día del gran juicio' es pedagogía de paciencia divina."
    }
  ],
  "j7": [
    {
      "author": "Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner subraya que Sodoma y Gomorra son ejemplo de 'vicios contra naturaleza' (sarkos heteras): la fornicación homosexual prefigura el libertinaje de los falsos. El 'fuego eterno' es castigo escatológico ya anticipado. La conexión con los ángeles caídos (v.6) y la fornicación es teológica: el desorden sexual es signo de apostasía cósmica."
    },
    {
      "author": "Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)",
      "text": "Smalley contextualiza Sodoma como paradigma de juicio escatológico en el AT (cf. Is 1:9; Lm 4:6; Am 4:11). El 'fuego eterno' (pyros aiōniou) no significa finito sino de la era venidera: castigo definitivo. Las 'ciudades vecinas' amplían el juicio a toda la llanura. La gracia no garantiza al impío: Sodoma es 'ejemplo' permanente."
    }
  ],
  "j8": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Davids subraya que la tríada de ejemplos (Israel incrédulo, ángeles caídos, Sodoma) cubre los tres órdenes de la creación: pueblo redimido, ángeles celestiales, humanidad gentil. Ninguno está exento del juicio. La triple advertencia es universal: la apostasía es posible en todo orden. La gracia no garantiza la perseverancia sin fidelidad."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham lee la triada como estructura retórica judía: tres casos completos de apostasía juzgada. La sucesión Israel-ángeles-Sodoma recorre los órdenes cósmicos (redimidos, celestiales, gentiles). La universalidad del juicio es la pedagogía: ninguna categoría está segura. La perseverancia es don divino custodiado en fidelidad activa."
    }
  ],
  "j9": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "Green subraya que los 'enypniazomenoi' (soñadores) son falsos visionarios que justifican el libertinaje con revelaciones subjetivas. Las tres marcas: mancillar la carne (inmoralidad), rechazar la autoridad (desorden eclesial), blasfemar de las glorias (doxas). El desorden sexual, jerárquico y doctrinal forma un síndrome apostásico."
    },
    {
      "author": "Síntesis basada en Martín Lutero · Comentario sobre la epístola de Judas",
      "text": "Lutero lee la blasfemia de las 'doxas' (glorias/autoridades celestiales) como inversión de la jerarquía cósmica. Los falsos desprecian la autoridad angélica, replicando el orgullo de Satanás. El desorden eclesial es siempre síntoma del desorden cósmico. La soberbia humana presume de trascender las mediaciones angélicas establecidas por Dios."
    }
  ],
  "j10": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham subraya que el episodio de Miguel disputando con el diablo por el cuerpo de Moisés proviene de la 'Asunción de Moisés' (literatura intertestamentaria). El arcángel no se atreve a blasfemar: contraste con los falsos maestros que blasfeman de las glorias. La humildad angélica condena la soberbia humana. 'El Señor te reprenda' cita Za 3:2."
    },
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "Moo lee el contraste Miguel-falsos como ironía profética: si el arcángel respeta la autoridad aun frente al diablo, los falsos maestros blasfeman de las glorias. La cita de Za 3:2 ('El Señor te reprenda') es teológicamente densa: el juicio pertenece a Dios, no a las criaturas. La humildad angélica es modelo pastoral."
    }
  ],
  "j11": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "Moo subraya que los falsos maestros blasfeman de lo que ignoran (lo espiritual) y se corrompen en lo que conocen 'fysikōs' (naturalmente, como animales). La gnosis presumida es ignorancia; el conocimiento sin Espíritu es bestial. La racionalidad humana caída se vuelve irracionalidad cuando rechaza la autoridad divina."
    },
    {
      "author": "Síntesis basada en John Piper · Sermones sobre Judas",
      "text": "Piper lee 'fysikōs' (naturalmente) como crítica de la falsa gnosis espiritualista: los maestros presumen de espirituales pero son 'psuchikoi' (animales). El conocimiento sin Espíritu es instinto bestial. La verdadera gnosis es pneumática: viene del Espíritu Santo (v.20). La herejía es siempre orgullosa ignorancia disfrazada de espiritualidad."
    }
  ],
  "j12": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Davids subraya la triple maldición bíblica: Caín (celo homicida), Balaam (profecía por lucro), Coré (rebelión litúrgica). Los tres son modelos de falsos maestros. El '¡ay!' profético anuncia el juicio. La apostasía tiene historia: el pueblo de Dios siempre enfrenta las mismas tentaciones de homicidio, mercantilismo y rebelión."
    },
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "Green lee la triada Caín-Balaam-Coré como síntesis de las tres tentaciones del liderazgo: homicidio del justo (celo religioso), mercantilismo del ministerio (codicia), rebelión contra la autoridad (orgullo clerical). El falso maestro puede caer en una o en las tres. La tipología bíblica es pedagogía para la vigilancia pastoral."
    }
  ],
  "j13": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "Green subraya que los falsos son 'spilades' (manchas/rocas escondidas) en los ágapes: peligros ocultos en la comunión. Apacentarse a sí mismos invierte el pastoralismo: el líder codicioso se sirve del rebaño. Las cinco metáforas (manchas, nubes sin agua, árboles sin fruto, olas salvajes, estrellas errantes) describen la esterilidad y desorden apostásico."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener lee las cinco metáforas como polémica retórica: cada una subraya la inutilidad y el peligro de los falsos. Nubes sin agua: prometen refrigerio y no lo dan. Árboles sin fruto: ostentan vida y están muertos. Olas turbulentas: producen cieno. Estrellas errantes: extravían al navegante. La apostasía es esterilidad cósmica."
    }
  ],
  "j14": [
    {
      "author": "Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner subraya que las cinco metáforas cubren la totalidad de la creación: aire (nubes), tierra (árboles), mar (olas), cielos (estrellas). El falso maestro es desorden cósmico: promete agua y no la da, promete fruto y está muerto, produce cieno en vez de paz, extravía en vez de guiar. La apostasía es esterilidad universal."
    },
    {
      "author": "Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)",
      "text": "Akin lee las metáforas como inversión cósmica: el impío desordena lo que Dios ordenó. Las nubes sin agua contradicen la lluvia de bendición (Dt 28:12); los árboles sin fruto contradicen el árbol de la vida; las olas salvajes son el caos primordial (Is 57:20); las estrellas errantes son los ángeles caídos. El falso es caos personificado."
    }
  ],
  "j15": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham muestra que Judas cita 1 Enoc 1:9, libro apócrifo pero usado como ilustración. El 'séptimo desde Adán' es dato genealógico de Gn 5. La profecía de Enoc anuncia la parusía con santos para juicio. La triple repetición de 'impíos' (asebeis) subraya la impiedad como categoría teológica central. El juicio es cósmico y verbal: obras y palabras."
    },
    {
      "author": "Síntesis basada en Judith Lieu · I, II, III John (Hermeneia)",
      "text": "Lieu subraya que el uso de 1 Enoc no canoniza el libro sino que lo emplea como ilustración persuasiva para lectores familiarizados con la literatura apocalíptica. La profecía de Enoc, séptimo desde Adán, tiene peso simbólico: la perfección (siete) de la genealogía. El juicio alcanza 'a todos los impíos': la universalidad es escatológica."
    }
  ],
  "j16": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "Moo subraya las cuatro marcas de los impíos: murmuradores (contra Dios), querellosos (contra el prójimo), hablan infladas (soberbia), adulando por provecho (manipulación). El murmuro reproduce la apostasía de Israel en el desierto. La adulación interesada es inversión del amor fraterno. La impiedad es verbal antes que ética."
    },
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "Green lee las cuatro marcas como síndrome apostásico: el impío murmura de Dios, contiende con el hermano, se jacta de sí y adula por interés. Las palabras 'infladas' (hyperonka) revelan la hinchazón de la falsa gnosis. La adulación es herramienta del manipulador. La impiedad verbal precede y acompaña la impiedad ética."
    }
  ],
  "j17": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Davids subraya que la polémica de Judas combina ejemplos bíblicos (Israel, ángeles, Sodoma, Caín, Balaam, Coré) y naturales (nubes, árboles, olas, estrellas). La creación entera es pedagogía del juicio. La apostasía tiene tipología recurrente: el creyente discernidor reconoce los patrones y se guarda."
    },
    {
      "author": "Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)",
      "text": "Yarbrough lee la tipología bíblica y natural como retórica profética: el pasado y la creación son testigos contra el presente. Los ejemplos no son adorno sino argumento. La apostasía tiene historia y tiene cosmos: ambos la condenan. El creyente que conoce las Escrituras y observa la creación tiene los criterios para discernir."
    }
  ],
  "j18": [
    {
      "author": "Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner subraya que los falsos son 'psuchikoi' (sensuales, animales): viven según el alma (psyche) sin el Espíritu (pneuma). La división eclesial es fruto del desorden pneumatológico. El que no tiene el Espíritu no puede discernir ni obedecer. La pneumatología es criterio de catolicidad: la división revela la ausencia del Espíritu."
    },
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse lee 'psuchikoi' como antítesis de 'pneumatikoi' (1 Co 2:14-15): los falsos son meramente naturales, sin el Espíritu. La división que causan es signo de su desorden interno. La verdadera comunión eclesial nace del Espíritu (Ef 4:3): el cismático revela su carencia. La pneumatología es criterio de la verdad eclesial."
    }
  ],
  "j19": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "Moo subraya que el recordatorio apostólico es antídoto contra la novedad herética. La apostasía no sorprende: fue anunciada. Los 'burladores' del postrer tiempo viven según 'malvados deseos': la herejía es siempre ética antes que doctrinal. La vigilancia se funda en la palabra profética apostólica, no en visiones privadas."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee el recordatorio como defensa de la ortodoxia apostólica. La apostasía escatológica fue predicha por los apóstoles (cf. Hch 20:29-30; 1 Ti 4:1; 2 Ti 3:1-5). Los burladores niegan la parusía y viven como si no hubiera juicio. La vigilancia es eclesial: la comunidad que recuerda la palabra apostólica se guarda."
    }
  ],
  "j20": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "Green subraya que la fe 'santísima' (hagiotatē) es contenido y vía de santificación. Edificarse sobre ella es catequesis permanente. La oración 'en el Espíritu Santo' es complementaria: la ortodoxia requiere piedad pneumática. La subjetividad espiritual y la objetividad doctrinal se sostienen mutuamente."
    },
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington lee la primera exhortación (edificar en fe santísima) como antídoto a la falsa gnosis: la verdadera gnosis es catequesis apostólica. La oración 'en Espíritu Santo' es lo opuesto a los 'psuchikoi' sin Espíritu. La santificación es trinitaria: fe en el Hijo, oración en el Espíritu, amor del Padre. La ortodoxia es pneumática."
    }
  ],
  "j21": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Davids subraya que conservarse en el amor de Dios es mandamiento activo: el amor es don y tarea. La esperanza de la misericordia es escatológica: la vida eterna como posesión futura que se anticipa. La trilogía de Judas 20-21 (fe, Espíritu, amor) resume la santificación cristiana. La perseverancia es obra trinitaria."
    },
    {
      "author": "Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)",
      "text": "Thompson lee 'esperando la misericordia de nuestro Señor Jesucristo para vida eterna' como tensión escatológica: la misericordia ya recibida se espera en plenitud. La vida eterna es don presente y futuro. La perseverancia no es meritocracia sino espera activa del que ya es guardado por Cristo (v.1). La parusía consuma la misericordia."
    }
  ],
  "j22": [
    {
      "author": "Síntesis basada en Tom Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner subraya la pastoral diferenciada de Judas: tres niveles de intervención según el estado del pecador. Convencer (diakrinomenous) a los que dudan, salvar arrebatándolos del fuego a los próximos a caer, tener misericordia con temor a los ya enredados. La misericordia no es complicidad: odia incluso la ropa contaminada."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of John and Jude (DSB)",
      "text": "Barclay lee los tres niveles como triage pastoral: diagnosticar el estado del pecador y aplicar el remedio apropiado. Los que dudan necesitan convicción; los próximos a caer, rescate urgente; los ya enredados, misericordia cautelosa. La pastoral no es genérica: el discernimiento es condición del cuidado. La misericordia con temor evita el contagio."
    }
  ],
  "j23": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham subraya que el 'arrancar del fuego' evoca Am 4:11 (tizón arrebatado) y Zc 3:2. La urgencia pastoral es escatológica: el pecador está al borde del fuego eterno. La metáfora de la ropa contaminada evoca Lv 13-15 (impureza leprosa): la apostasía contagia. La misericordia y el temor se conjugan en la pastoral del rescate."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles of John and Jude",
      "text": "Bruce lee la doble misericordia (rescate y temor) como pastoral intensa: la urgencia del fuego y la cautela de la impureza. El 'chitōna' (túnica) contaminada por la carne evoca la lepra: el contagio exige distancia. La pastoral del rescate no es ingenua: el que rescata se guarda. La misericordia con temor es virtud cristiana compleja."
    }
  ],
  "j24": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "Moo subraya que la doxología se funda en el 'poder' (dynamenō) divino para guardar 'sin caída' (aptaistous) y presentar 'sin mancha' (amōmous) ante la gloria. La guardia es divina: la perseverancia es obra de Dios antes que esfuerzo humano. La presentación escatológica evoca el sacrificio pascual sin defecto (Ex 12:5; 1 Pe 1:19)."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays lee 'aptaistous' (sin tropiezo, hapax NT) como promesa de la perseverancia divina: el que guarda no resbala. La presentación 'amōmous' (sin mancha) ante la gloria es escatológica: el sacrificio vivo aceptable (Ro 12:1). La 'agalliasis' (exultación) es gozo de la comunión consumada. La doxología nace de la gracia que guarda."
    }
  ],
  "j25": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham subraya que la doxología culminante: cuatro atributos (gloria, majestad, dominio, autoridad), tres tiempos (antes, ahora, siempre), un mediador (Jesucristo). El 'único y sabio Dios' reafirma el monoteísmo cristológico. La mediación de Cristo es vía doxológica: por medio de él el pueblo alaba al Padre. El 'amén' final sella la confesión comunitaria."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas",
      "text": "Crisóstomo lee la doxología como clímax de la carta: la controversia se transfigura en alabanza. El Dios que guarda (v.24) es el Dios que merece toda gloria (v.25). La mediación de Cristo une la alabanza terrena a la celestial. Los tres tiempos (antes, ahora, siempre) abrazan la eternidad. La fe que contenderse termina en adoración."
    }
  ]
};

const GLOSSARY = {
  "Fe": "Del griego 'pistis' (fe, confianza, contenido creído). En Jud 3, la fe 'una vez entregada a los santos' (hapax) es el depósito apostólico definitivo. No es mera confianza subjetiva sino contenido objetivo: la enseñanza de los apóstoles sobre Cristo. La fe es fundamento sobre el que se edifica (v.20) y herencia que se custodia con combativa fidelidad.",
  "Contienda": "Del griego 'agōn' (lucha, combate, certamen) y 'agōnizomai' (contender). En Jud 3, 'contender ardientemente por la fe' evoca el agōn atlético y militar. La fe es empresa que requiere combate espiritual. No es agresión sino defensa del depósito apostólico contra la infiltración herética. La contienda es virtud pastoral.",
  "Apostasía": "Del griego 'apostasia' (abandono, defección) y 'aphistēmi' (apartarse). En Jud, la apostasía es abandono de la fe por la impiedad (asebeia) y el libertinaje (aséleia). Los tres ejemplos del AT (Israel, ángeles, Sodoma) ilustran la posibilidad de la apostasía aun en los redimidos. La perseverancia es don divino y tarea humana.",
  "Misericordia": "Del griego 'eleos' (compasión, misericordia) y 'eleeō' (tener misericordia). En Jud, la misericordia es don divino (v.21: 'esperando la misericordia de nuestro Señor Jesucristo para vida eterna') y virtud pastoral (vv.22-23: tener misericordia con los que dudan, con temor, arrebatando del fuego). La misericordia no es complicidad: odia el pecado mientras rescata al pecador.",
  "Doxología": "Del griego 'doxologia' (palabra de gloria). En Jud 24-25, la doxología culminante al 'único y sabio Dios, nuestro Salvador, por medio de Jesucristo nuestro Señor'. Cuatro atributos (gloria, majestad, dominio, autoridad), tres tiempos (antes, ahora, siempre), un mediador (Cristo). La carta cierra no con amonestación sino con alabanza al Dios que guarda.",
  "Impíos": "Del griego 'asebēs' (sin reverencia, impío). En Jud, los 'asebeis' son los falsos maestros libertinos que transforman la gracia en impiedad (v.4). La raíz 'asebeia' (impiedad) aparece 4 veces en 4 versículos (vv.4, 8, 15): es categoría teológica central de la carta. La impiedad es la actitud que no teme a Dios y por ello pervierte su gracia.",
  "Ágape": "Del griego 'agapē' (amor) y 'agapai' (comidas fraternas). En Jud 12, los falsos maestros son 'manchas en vuestros ágapes': las comidas de comunión eclesial profanadas por su presencia interesada. El ágape fraterno era contexto de la Cena del Señor en la iglesia primitiva (1 Co 11:20-22). La profanación del ágape es signo de la apostasía interna.",
  "Burladores": "Del griego 'empaiktai' (burladores, escarnecedores). En Jud 18 (citando a los apóstoles), los burladores del postrer tiempo viven según sus malvados deseos. La apostasía escatológica se manifiesta en la burla de la verdad y el seguimiento de las concupiscencias. El burlador es el anti-profeta: en vez de hablar por Dios, se ríe de Dios.",
  "Encarnación": "Del latín 'incarnatio' (encarnarse). En Jud, aunque la palabra no aparece, la cristología subyace: Cristo es 'el único Soberano y Señor' (v.4), mediador de la doxología (v.25). La fe 'una vez entregada' incluye la confesión cristológica. Negar al Señor (v.4) es apostasía cristológica. La gracia pervertida en libertinaje traiciona al Señor encarnado.",
  "Sensuales": "Del griego 'psuchikoi' (animales, naturales, sin Espíritu). En Jud 19, los falsos son 'psuchikoi, pneuma mē echontes' (sensuales, que no tienen el Espíritu). El adjetivo opone lo psuchikos (alma natural, sin Espíritu) a lo pneumatikos (espiritual, cf. 1 Co 2:14-15). La división eclesial es signo de la ausencia del Espíritu.",
  "Enoc": "Del hebreo 'Hanok' (dedicado). En Jud 14-15, Enoc, 'séptimo desde Adán', profetizó la parusía del Señor con santos para juicio. La cita proviene de 1 Enoc 1:9 (literatura intertestamentaria). Judas usa el texto como ilustración, no como canon. El 'séptimo desde Adán' evoca la genealogía perfecta de Gn 5. La profecía de Enoc anuncia el juicio escatológico.",
  "Miguel": "Del hebreo 'Mi-ka-el' (¿quién como Dios?). En Jud 9, el arcángel Miguel disputa con el diablo por el cuerpo de Moisés. Es uno de los principales príncipes angélicos (Dn 10:13; 12:1; Ap 12:7). Su humildad ante el diablo ('El Señor te reprenda') contrasta con la soberbia blasfema de los falsos maestros. El arcángel no se atreve a pronunciar juicio de maldición.",
  "Caín": "Del hebreo 'Qayin' (lanza, fabricante de lanzas). En Jud 11, el 'camino de Caín' es modelo de apostasía: el celo homicida del que rechaza la ofrenda aceptada (Gn 4). Caín es el primer perseguidor del justo, padre de los impíos. El falso maestro que persigue al fiel recorre el camino de Caín. La herejía es homicida en su raíz.",
  "Balaam": "Del hebreo 'Bil'am'. En Jud 11, el 'error de Balaam' es la profecía por lucro (Nm 22-24; Ap 2:14). Balaam enseñó a Balac a poner tropiezo ante Israel. El falso maestro que se aprovecha del pueblo por dinero recorre el error de Balaam. La avaricia es apostasía profética: el ministerio convertido en negocio traiciona el evangelio.",
  "Coré": "Del hebreo 'Qorah' (calvo). En Jud 11, la 'contradicción de Coré' es la rebelión litúrgica contra la autoridad sacerdotal de Aarón (Nm 16). Coré y sus seguidores fueron tragados por la tierra. El falso maestro que rechaza la autoridad apostólica recorre la contradicción de Coré. La rebelión eclesial es juicio seguro: la tierra abre su boca."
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
