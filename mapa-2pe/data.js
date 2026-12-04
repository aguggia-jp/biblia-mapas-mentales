// Datos de 2 Pedro

const BOOK_ID = '2pe';

window.BOOK_META = {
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
};

const NODES = [
  { id:'w1', x:100, y:80, cat:'iglesia', title:'Saludo apostólico', ref:'2 Pe 1:1-2', verses:[{ref:'2 Pe 1:1',text:'Simón Pedro, siervo y apóstol de Jesucristo, a los que habéis alcanzado, por la justicia de nuestro Dios y Salvador Jesucristo, una fe igualmente preciosa que la nuestra.'},{ref:'2 Pe 1:2',text:'Gracia y paz os sean multiplicadas en el conocimiento de Dios y de nuestro Señor Jesús.'},{ref:'1 Pe 1:1-2',text:'Pedro, apóstol de Jesucristo, a los expatriados... elegidos según la presciencia de Dios Padre en santificación del Espíritu, para obedecer y ser rociados con la sangre de Jesucristo.'},{ref:'Jud 1-2',text:'Judas, siervo de Jesucristo... Misericordia y paz y amor os sean multiplicados.'},{ref:'Salmo 89:1',text:'Del griego «eleos». Misericordia y paz: el salmista canta la misericordia eterna del pacto davídico (Sal 89:1). Pedro recibe la misma fórmula del pacto.'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)',text:'Pedro se presenta como "siervo y apóstol", orden inverso al de Pablo: la servidumbre precede a la autoridad. La "fe igualmente preciosa" niveliza a judíos y gentiles en el mismo don. La gracia y la paz se "multiplican" en el conocimiento (epígnosis) de Dios, anticipando el tema central del crecimiento cristiano.'} },
  { id:'w2', x:280, y:80, cat:'cristo', title:'Poder divino y vida', ref:'2 Pe 1:3', verses:[{ref:'2 Pe 1:3',text:'Como todas las cosas que pertenecen a la vida y a la piedad nos han sido dadas por su divino poder, mediante el conocimiento de aquel que nos llamó por su gloria y excelencia.'},{ref:'Sal 84:11',text:'Sol y escudo es Jehová Dios; gracia y gloria dará Jehová. No quitará el bien a los que andan en integridad.'},{ref:'Ef 1:19',text:'y cuál la supereminente grandeza de su poder para con nosotros los que creemos, según la operación del poder de su fuerza.'},{ref:'2 Co 4:6',text:'Porque Dios, que mandó que de las tinieblas resplandeciese la luz, es el que resplandeció en nuestros corazones, para iluminación del conocimiento de la gloria de Dios en la faz de Jesucristo.'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'El "divino poder" (theías dynámeos) de Cristo provee todo lo necesario para vida y piedad. El conocimiento no es intelectualismo sino relación con Aquel que llamó "por su gloria y excelencia". La ética cristiana nace de un recurso divino ya donado, no de un esfuerzo autónomo.'} },
  { id:'w3', x:460, y:80, cat:'pacto', title:'Naturaleza divina', ref:'2 Pe 1:4', verses:[{ref:'2 Pe 1:4',text:'mediante las cuales nos han sido dadas preciosas y grandísimas promesas, para que por ellas llegaseis a ser participantes de la naturaleza divina, habiendo huido de la corrupción que hay en el mundo a causa de la concupiscencia.'},{ref:'Sal 84:11',text:'No quitará el bien a los que andan en integridad.'},{ref:'Jn 1:12',text:'Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios.'},{ref:'1 Jn 3:2',text:'Amados, ahora somos hijos de Dios, y aún no se ha manifestado lo que hemos de ser; pero sabemos que cuando él se manifieste, seremos semejantes a él, porque le veremos tal como él es.'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'"Partícipes de la naturaleza divina" (theías koinonoí fýseos) es el verso más debatido de la carta. No significa fusión panteísta ni deificación ontológica, sino participación moral en la santidad de Dios mediante las promesas. La meta es la huida de la corrupción (fthorá): la teosis es ética y escatológica, no absorción metafísica.'} },
  { id:'w4', x:100, y:200, cat:'iglesia', title:'Cadena de virtudes', ref:'2 Pe 1:5-7', verses:[{ref:'2 Pe 1:5-7',text:'vosotros también, poniendo toda diligencia, añadid a vuestra fe virtud; a la virtud, conocimiento; al conocimiento, dominio propio; al dominio propio, paciencia; a la paciencia, piedad; a la piedad, afecto fraternal; y al afecto fraternal, amor.'},{ref:'Pr 4:18',text:'Mas la senda de los justos es como la luz de la aurora, que va en aumento hasta que el día es perfecto.'},{ref:'Gá 5:22-23',text:'Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza.'},{ref:'1 Ti 6:11',text:'sino tú, oh hombre de Dios, huye de estas cosas, y sigue la justicia, la piedad, la fe, el amor, la paciencia, la mansedumbre.'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'La escalera de ocho peldaños (fe, virtud, conocimiento, dominio propio, paciencia, piedad, afecto fraternal, amor) no es un itinerario sucesivo sino una constelación virtuosa que se edifica simultáneamente. El verbo "epichorēgésate" evoca el coro griego: cada virtud "provee" a la siguiente como el coreuta sostiene al compañero.'} },
  { id:'w5', x:280, y:200, cat:'iglesia', title:'Fructífero en Cristo', ref:'2 Pe 1:8', verses:[{ref:'2 Pe 1:8',text:'Porque si estas cosas están en vosotros, y abundan, no os dejarán estar ociosos ni sin fruto en cuanto al conocimiento de nuestro Señor Jesucristo.'},{ref:'Jn 15:5',text:'Yo soy la vid, vosotros los pámpanos; el que permanece en mí, y yo en él, éste lleva mucho fruto; porque separados de mí nada podéis hacer.'},{ref:'Sal 1:3',text:'Será como árbol plantado junto a corrientes de aguas, que da su fruto en su tiempo, y su hoja no cae; y todo lo que hace, prosperará.'},{ref:'Col 1:10',text:'para que andéis como es digno del Señor, agradándole en todo, llevando fruto en toda buena obra, y creciendo en el conocimiento de Dios.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)',text:'El conocimiento de Cristo no es estéril: produce fruto ético. Las virtudes del v.5-7 son el antídoto contra el ocio (árgoi) y la esterilidad (ákarpoi) que acechan al creyente. La gnosis falsa de los herejes produce libertinaje; el epígnosis verdadero produce obediencia activa.'} },
  { id:'w6', x:460, y:200, cat:'cristo', title:'Olvido del perdón', ref:'2 Pe 1:9', verses:[{ref:'2 Pe 1:9',text:'Pero el que no tiene estas cosas tiene la vista muy corta y ciego, habiendo olvidado la purificación de sus antiguos pecados.'},{ref:'Sal 51:2-3',text:'Lávame más y más de mi maldad, y límpiame de mi pecado. Porque yo reconozco mis rebeliones, y mi pecado está siempre delante de mí.'},{ref:'1 Co 6:11',text:'Y esto erais algunos; mas ya habéis sido lavados, ya habéis sido santificados, ya habéis sido justificados en el nombre del Señor Jesús, y en el Espíritu de nuestro Dios.'},{ref:'Heb 10:22',text:'acerquémonos con corazón sincero, en plena certidumbre de fe, purificados los corazones de mala conciencia, y lavados los cuerpos con agua pura.'}], comment:{author:'Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)',text:'La ceguera espiritual (typhlós) es el síntoma del creyente estancado: ha olvidado que fue purificado. La amnesia del bautismo y del perdón engendra tibieza. La santificación progresiva es ejercicio de memoria: recordar el acto fundante de la gracia para sostener el crecimiento.'} },
  { id:'w7', x:100, y:320, cat:'pacto', title:'Llamamiento firme', ref:'2 Pe 1:10-11', verses:[{ref:'2 Pe 1:10-11',text:'Por lo cual, hermanos, tanto más procurad hacer firme vuestra vocación y elección; porque haciendo estas cosas, no caeréis jamás. Porque de esta manera os será otorgada amplia y generosa entrada en el reino eterno de nuestro Señor y Salvador Jesucristo.'},{ref:'Fil 2:12',text:'Por tanto, amados míos, como siempre habéis obedecido, no como en mi presencia solamente, sino mucho más ahora en mi ausencia, ocupaos en vuestra salvación con temor y temblor.'},{ref:'2 Ts 2:13',text:'Pero nosotros debemos dar siempre gracias a Dios respecto a vosotros, hermanos amados por el Señor, de que Dios os haya escogido desde el principio para salvación, mediante la santificación por el Espíritu y la fe en la verdad.'},{ref:'Heb 6:11',text:'Pero deseamos que cada uno de vosotros muestre la misma solicitud hasta el fin, para plena certeza de la esperanza.'},{ref:'Proverbios 4:18',text:'La senda de los justos es como la luz que va en aumento: la confirmación del llamado vocaciona a la perseverancia sabia.'}], comment:{author:'Síntesis basada en N.T. Wright · Early Christian Letters (For Everyone)',text:'Hacer firme la vocación no es asegurar la elección por obras, sino vivir coherentemente con el llamado recibido. La "entrada abundante" (epichorēgēthḗsetai) al reino eterno combina imagen cívica y litúrgica: el creyente entra como ciudadano honrado en la ciudad escatológica.'} },
  { id:'w8', x:280, y:320, cat:'iglesia', title:'Recordatorio apostólico', ref:'2 Pe 1:12-15', verses:[{ref:'2 Pe 1:12-15',text:'Por esto, yo no dejaré de recordaros siempre estas cosas, aunque vosotros las sepáis, y estáis confirmados en la verdad presente. Pues tengo por justo, en tanto que estoy en esta tienda, despertaros con amonestación; sabiendo que en breve debo dejar mi tienda, como nuestro Señor Jesucristo me ha declarado. También yo procuraré con diligencia que después de mi partida vosotros podáis tener memoria de estas cosas.'},{ref:'Dt 6:12',text:'guárdate que no te olvides de Jehová, que te sacó de la tierra de Egipto, de casa de servidumbre.'},{ref:'Jn 21:18-19',text:'De cierto, de cierto te digo: Cuando eras más joven, te ceñías, e ibas a donde querías; mas cuando ya seas viejo, extenderás tus manos, y te ceñirá otro, y te llevará a donde no quieras. Esto dijo, dando a entender con qué muerte había de glorificar a Dios.'},{ref:'2 Ti 4:6-7',text:'Porque yo ya estoy para ser sacrificado, y el tiempo de mi partida está cercano. He peleado la buena batalla, he acabado la carrera, he guardado la fe.'}], comment:{author:'Síntesis basada en Scot McKnight · 2 Peter (IVPNTC)',text:'Pedro escribe su testamento: sabe que su muerte ("dejar la tienda") es inminente, conforme a la profecía de Cristo en Juan 21. La pedagogía del recuerdo es pastoral: no se enseña por novedad sino por fidelidad. La "partida" (éxodos) es vocablo cargado: Pedro sale de Egipto (la vida presente) rumbo a la tierra prometida.'} },
  { id:'w9', x:460, y:320, cat:'cristo', title:'Testigos de la majestad', ref:'2 Pe 1:16-18', verses:[{ref:'2 Pe 1:16-18',text:'Porque no os hemos dado a conocer el poder y la venida de nuestro Señor Jesucristo siguiendo fábulas artificiosas, sino como hemos visto con nuestros propios ojos su majestad. Pues cuando él recibió de Dios Padre honra y gloria, le fue enviada desde la magnífica gloria una voz que decía: Este es mi Hijo amado, en el cual tengo complacencia. Y nosotros oímos esta voz enviada del cielo, cuando estábamos con él en el monte santo.'},{ref:'Mt 17:5',text:'Mientras él aún hablaba, una nube de luz los cubrió; y he aquí una voz desde la nube, que decía: Este es mi Hijo amado, en quien tengo complacencia; a él oíd.'},{ref:'Sal 2:7',text:'Yo publicaré el decreto; Jehová me ha dicho: Mi hijo eres tú; yo te engendré hoy.'},{ref:'Mr 9:7',text:'Y vino una nube que les hizo sombra, y una voz desde la nube, que decía: Este es mi Hijo amado; a él oíd.'}], comment:{author:'Síntesis basada en Craig Keener · 1-2 Peter, Jude (New Cambridge Bible)',text:'La transfiguración funciona como prenda de la parusía: la "majestad" (megaleiótos) vista en el monte anticipa el poder con que Cristo vendrá. Contra los falsos maestros que acusan a los apóstoles de fabular, Pedro apela al testimonio ocular y auditivo (époplai). El "monte santo" evoca el Sinaí: la nueva revelación cumple la antigua.'} },
  { id:'w10', x:100, y:440, cat:'esperanza', title:'Palabra profética segura', ref:'2 Pe 1:19', verses:[{ref:'2 Pe 1:19',text:'Tenemos también la palabra profética más segura, a la cual hacéis bien en estar atentos como a una antorcha que alumbra en lugar oscuro, hasta que el día esclarezca y el lucero de la mañana salga en vuestros corazones;'},{ref:'Sal 119:105',text:'Lámpara es a mis pies tu palabra, y lumbrera a mi camino.'},{ref:'Is 9:2',text:'El pueblo que andaba en tinieblas vio gran luz; los que moraban en tierra de sombra de muerte, luz resplandeció sobre ellos.'},{ref:'Ap 22:16',text:'Yo Jesús he enviado mi ángel para daros testimonio de estas cosas en las iglesias. Yo soy la raíz y el linaje de David, la estrella resplandeciente de la mañana.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Epistles to the Colossians, to Philemon, and to the Ephesians (NICNT)',text:'La palabra profética es "más segura" (bebaióteron) que la misma experiencia transfiguradora: la Escritura trasciende el éxtasis. La imagen de la lámpara en lugar oscuro retoma el Salmo 119. El "lucero de la mañana" (phōsphóros) es Cristo: la Escritura guía hasta que Cristo amanezca en el corazón y en la historia.'} },
  { id:'w11', x:280, y:440, cat:'pacto', title:'Movidos por el Espíritu', ref:'2 Pe 1:20-21', verses:[{ref:'2 Pe 1:20-21',text:'entendiendo primero esto, que ninguna profecía de la Escritura es de interpretación privada, porque nunca la profecía fue traída por voluntad humana, sino que los santos hombres de Dios hablaron siendo inspirados por el Espíritu Santo.'},{ref:'Nm 12:6',text:'El oyó: Oíd ahora mis palabras. Cuando haya entre vosotros profeta de Jehová, le apareceré en visión, en sueños hablaré con él.'},{ref:'2 Ti 3:16',text:'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia.'},{ref:'Heb 1:1',text:'Dios, habiendo hablado muchas veces y de muchas maneras en otro tiempo a los padres por los profetas.'}], comment:{author:'Síntesis basada en Richard Hays · Reading Backwards',text:'La Escritura no es producto de voluntad privada (idías epilýseos), ni su interpretación puede serlo. Los profetas fueron "llevados" (pherómenoi) por el Espíritu, como velamen hinchado por el viento: iniciativa divina con instrumentos humanos. La inspiración funda la hermenéutica comunitaria y humilde.'} },
  { id:'w12', x:460, y:440, cat:'cristo', title:'Fe igualmente preciosa', ref:'2 Pe 1:1', verses:[{ref:'2 Pe 1:1',text:'Simón Pedro, siervo y apóstol de Jesucristo, a los que habéis alcanzado, por la justicia de nuestro Dios y Salvador Jesucristo, una fe igualmente preciosa que la nuestra.'},{ref:'Hch 10:34-35',text:'Entonces Pedro, abriendo la boca, dijo: En verdad comprendo que Dios no hace acepción de personas, sino que en toda nación se agrada del que le teme y hace justicia.'},{ref:'Hch 15:9',text:'y ninguna diferencia hizo entre nosotros y ellos, purificando por la fe sus corazones.'},{ref:'Ef 2:8',text:'Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios.'},{ref:'Salmo 32:1-2',text:'Bienaventurado el cuya transgresión es perdonada: la justificación por fe (Ro 4:7-8 cita este Salmo). Pedro aplica el mismo principio.'}], comment:{author:'Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians',text:'La fe de los destinatarios es "de igual valor" (isótimon) que la de los apóstoles: no hay cristianismo de segunda clase. El título "Dios y Salvador" (theoú kai sōtēros) aplicado a Cristo afirma su deidad en términos propios del culto imperial, subvirtiendo el poder de César.'} },
  { id:'w13', x:280, y:560, cat:'cristo', title:'Llamados a gloria', ref:'2 Pe 1:3', verses:[{ref:'2 Pe 1:3',text:'Como todas las cosas que pertenecen a la vida y a la piedad nos han sido dadas por su divino poder, mediante el conocimiento de aquel que nos llamó por su gloria y excelencia,'},{ref:'Is 43:7',text:'todos los llamados de mi nombre; para gloria mía los he creado, los formé y los hice.'},{ref:'2 Ts 2:14',text:'a lo cual os llamó mediante nuestro evangelio, para alcanzar la gloria de nuestro Señor Jesucristo.'},{ref:'1 Pe 5:10',text:'Mas el Dios de toda gracia, que nos llamó a su gloria eterna en Jesucristo, después que hayáis padecido un poco de tiempo, él mismo os perfeccione, afirme, fortalezca y establezca.'}], comment:{author:'Síntesis basada en William Barclay · The Letters of James and Peter (DSB)',text:'El llamado de Dios es "por su gloria y excelencia" (idió dóxei kaì aretē): no respondemos a un deber abstracto sino a la hermosura divina. La aretē griega, virtud heroica, es reapropiada como atributo de Cristo que irradia y convoca. La vocación cristiana es estética antes que moral.'} },
  { id:'w14', x:660, y:80, cat:'iglesia', title:'Falsos profetas surgen', ref:'2 Pe 2:1', verses:[{ref:'2 Pe 2:1',text:'Pero hubo también falsos profetas entre el pueblo, como habrá entre vosotros falsos maestros, que introducirán encubiertamente herejías destructoras, y aun negarán al Señor que los rescató, atrayendo sobre sí mismos destrucción repentina.'},{ref:'Dt 13:1-5',text:'Cuando se levantare en medio de ti profeta o soñador de sueños, y te anunciare señal o prodigios... no escucharás las palabras de tal profeta.'},{ref:'Mt 7:15',text:'Guardaos de los falsos profetas, que vienen a vosotros con vestidos de ovejas, pero por dentro son lobos rapaces.'},{ref:'Jud 4',text:'Porque algunos hombres han entrado encubiertamente, los que desde antes habían sido destinados para esta condenación, hombres impíos, que convierten en libertinaje la gracia de nuestro Dios, y niegan a Dios el único soberano, y a nuestro Señor Jesucristo.'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'El paralelo con Judas 4-16 es aquí manifiesto. Pedro recurre a la tipología veterotestamentaria: como hubo falsos profetas en Israel, los habrá en la iglesia. La "herejía destructora" (haíreseis apōleías) no es desviación teológica menor sino abandono del Señor (despóten) que los rescató. Negar al Kyrios es apostasía radical.'} },
  { id:'w15', x:840, y:80, cat:'iglesia', title:'Muchos siguen disolución', ref:'2 Pe 2:2', verses:[{ref:'2 Pe 2:2',text:'Y muchos seguirán sus disoluciones, por causa de los cuales el camino de la verdad será blasfemado.'},{ref:'Pr 5:6',text:'No considera la senda de la vida; sus caminos son instables; no lo sabe.'},{ref:'Ro 2:24',text:'Porque como está escrito, el nombre de Dios es blasfemado entre los gentiles por causa de vosotros.'},{ref:'1 Ti 5:14',text:'Quiero, pues, que las viudas jóvenes se casen, críen hijos, gobiernen su casa, y no den al adversario ninguna ocasión de maledicencia.'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'El "camino" (hodós) era el nombre del cristianismo primitivo (Hch 9:2). Las disoluciones (aselgeíais) de los falsos maestros exponen al evangelio al escarnio público. El libertino no destruye solo su vida: arrastra a muchos y blasfema la verdad. La ética es apologética: la santidad defiende al evangelio.'} },
  { id:'w16', x:1020, y:80, cat:'iglesia', title:'Avaricia y engaño', ref:'2 Pe 2:3', verses:[{ref:'2 Pe 2:3',text:'y por avaricia harán mercadería de vosotros con palabras fingidas. Sobre los tales ya de largo tiempo la condenación no se tarda, y su perdición no se duerme.'},{ref:'1 Ti 6:5',text:'disputas de hombres corruptos de entendimiento y privados de la verdad, que toman la piedad como fuente de ganancia; apártate de los tales.'},{ref:'Jr 6:13',text:'Porque desde el menor de ellos hasta el mayor, cada uno sigue la avaricia; y desde el profeta hasta el sacerdote, todos son engañadores.'},{ref:'Jud 16',text:'Estos son murmuradores, querellosos, que andan según sus propios deseos, cuya boca habla cosas infladas, adulando a las personas para sacar provecho.'},{ref:'Jeremías 6:13',text:'«Porque desde el menor hasta el mayor, cada uno sigue la avaricia»: falsos profetas codiciosos, como en Jr 6:13.'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'La avaricia (pleonexía) convierte la predicación en "mercadería" (emporeúsontai): los creyentes son explotados con palabras fabricadas. Pero el juicio divino "no se duerme" (où kathéudei): la paciencia de Dios no es impotencia. El verbo comercial subvierte el evangelio en producto de consumo.'} },
  { id:'w17', x:660, y:200, cat:'esperanza', title:'Ángeles en abismo', ref:'2 Pe 2:4', verses:[{ref:'2 Pe 2:4',text:'Porque si Dios no perdonó a los ángeles que pecaron, sino que arrojándolos al abismo los entregó a prisiones de oscuridad, para ser reservados al juicio;'},{ref:'Gn 6:2',text:'que viendo los hijos de Dios que las hijas de los hombres eran hermosas, tomaron para sí mujeres, escogiendo entre todas.'},{ref:'Jud 6',text:'Y a los ángeles que no guardaron su dignidad, sino que abandonaron su propia morada, los ha guardado bajo oscuridad en prisiones eternas para el juicio del gran día.'},{ref:'1 Co 6:3',text:'¿No sabéis que hemos de juzgar a los ángeles? ¿Cuánto más las cosas de esta vida?'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'Pedro apela a tradiciones judías sobre los "vigilantes" (1 Henoc), los ángeles que transgredieron y fueron encadenados en el Tártaro. El abismo (seiroi zófou) es prisión provisional hasta el juicio. Si Dios no perdonó a ángeles, menos perdonará a falsos maestros que desprecian su autoridad.'} },
  { id:'w18', x:840, y:200, cat:'pacto', title:'Noé, predicador justo', ref:'2 Pe 2:5', verses:[{ref:'2 Pe 2:5',text:'y si no perdonó al mundo antiguo, sino que guardó a Noé, octavo, pregonero de justicia, con otras siete personas, trayendo el diluvio sobre el mundo de los impíos;'},{ref:'Gn 6:9',text:'Noé, varón justo, era perfecto en sus generaciones; con Dios caminó Noé.'},{ref:'Gn 7:1',text:'Dijo luego Jehová a Noé: Entra tú y toda tu casa en el arca; porque a ti he visto justo delante de mí en esta generación.'},{ref:'Heb 11:7',text:'Por la fe Noé, cuando fue advertido por Dios acerca de cosas que aún no se veían, con temor preparó el arca en que su casa se salvase; y por esa fe condenó al mundo, y fue hecho heredero de la justicia que viene por la fe.'}], comment:{author:'Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)',text:'Noé es "octavo" (ógdōon), enumeración que evoca la tradición judía del octavo justo. Su predicación (kēryx) halló eco sólo en siete oyentes: su familia. Dios preserva al justo en medio del juicio. El patrón (juicio mundial + remanente salvado) tipifica el día del Señor.'} },
  { id:'w19', x:1020, y:200, cat:'pacto', title:'Sodoma y Lot afligido', ref:'2 Pe 2:6-8', verses:[{ref:'2 Pe 2:7-8',text:'y libró al justo Lot, abrumado por la nefanda conducta de los malvados (porque este justo, que moraba entre ellos, afligía cada día su alma justa, viendo y oyendo los hechos injustos de ellos),'},{ref:'Gn 19:24-25',text:'Entonces Jehová hizo llover sobre Sodoma y sobre Gomorra azufre y fuego de parte de Jehová desde los cielos; y destruyó las ciudades, y toda aquella llanura, con todos los moradores de aquellas ciudades, y el fruto de la tierra.'},{ref:'Ez 16:49',text:'He aquí que esta fue la maldad de Sodoma tu hermana: soberbia, saciedad de pan, y abundancia de ociosidad tuvieron ella y sus hijas; y no fortaleció la mano del afligido y del menesteroso.'},{ref:'Lc 17:28-29',text:'Asimismo como sucedió en los días de Lot; comían, bebían, compraban, vendían, plantaban, edificaban; mas el día en que Lot salió de Sodoma, llovió del cielo fuego y azufre, y los destruyó a todos.'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'Lot es "justo" no por heroísmo sino por la atormentada sensibilidad de su alma (kataponoúmenon). La santidad dolida es también santidad. Pedro recurre a Sodoma como paradigma del juicio escatológico sobre la impureza sexual. Dios sabe librar al piadoso de la prueba y reservar al injusto.'} },
  { id:'w20', x:660, y:320, cat:'esperanza', title:'Dios libra al piadoso', ref:'2 Pe 2:9', verses:[{ref:'2 Pe 2:9',text:'sabe el Señor librar de tentación a los piadosos, y reservar a los injustos para ser castigados en el día del juicio;'},{ref:'Sal 34:19',text:'Muchas son las aflicciones del justo, pero de todas ellas le librará Jehová.'},{ref:'1 Co 10:13',text:'No os ha sobrevenido ninguna tentación que no sea humana; pero fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir, sino que dará también juntamente con la tentación la salida, para que podáis soportar.'},{ref:'2 Ti 4:18',text:'Y el Señor me librará de toda obra mala, y me preservará para su reino celestial. A él sea gloria por los siglos de los siglos. Amén.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (BEC)',text:'El verso condensa la teología de la providencia: Dios conoce (oîden) cómo librar al piadoso de la prueba (peirasmoû). Liberación no significa ausencia de sufrimiento sino preservación en él. El juicio puede tardar, pero está reservado: la paciencia divina tiene fecha escatológica.'} },
  { id:'w21', x:840, y:320, cat:'iglesia', title:'Carne y autoridad', ref:'2 Pe 2:10-12', verses:[{ref:'2 Pe 2:10',text:'y mayormente a aquéllos que, andando según la carne en deseos de inmundicia, desprecian el señorío. Atrevidos y contumaces, no temen decir mal de las potestades superiores,'},{ref:'Jud 8-10',text:'No obstante, de la misma manera también estos soñadores mancillan la carne, rechazan la autoridad y blasfeman de las potestades superiores. Pero éstos blasfeman de cuantas cosas no conocen; y en cuantas por naturaleza conocen, se corrompen como animales irracionales.'},{ref:'2 Pe 2:12',text:'Pero éstos, hablando mal de cosas que no entienden, como animales irracionales, nacidos para presa y destrucción, perecerán en su propia perdición.'},{ref:'Salmo 73:22-23',text:'Bestias y brutos ante Dios: los falsos maestros son como bestias (Sal 73:22), pero el creyente tiene la mano de Dios (Sal 73:23).'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar)',text:'Los falsos maestros desprecian "señorío" (kyriótētos), término técnico para potestades angélicas o autoridades civiles. Su libertad es carnal: andan "según la carne en deseos de inmundicia". Hablan de lo que ignoran como bestias irracionales: el libertinaje intelectual y moral es siempre pareja.'} },
  { id:'w22', x:1020, y:320, cat:'pacto', title:'Balaam y la muda', ref:'2 Pe 2:15-16', verses:[{ref:'2 Pe 2:15-16',text:'Han dejado el camino recto, y se han extraviado siguiendo el camino de Balaam hijo de Beor, el cual amó el premio de la maldad, y fue reprendido por su iniquidad; pues una muda bestia de carga, hablando con voz de hombre, refrenó la locura del profeta.'},{ref:'Nm 22:28',text:'Entonces Jehová abrió la boca a la asa, la cual dijo a Balaam: ¿Qué te he hecho, que me azotas ya por tercera vez?'},{ref:'Nm 25:1-2',text:'Moraba Israel en Sitim, y el pueblo empezó a fornicar con las hijas de Moab, las cuales invitaban al pueblo a los sacrificios de sus dioses.'},{ref:'Ap 2:14',text:'Pero tengo unas pocas cosas contra ti: que tienes ahí a los que retienen la doctrina de Balaam, que enseñaba a Balac a poner tropiezo ante los hijos de Israel, a comer cosas sacrificiadas a los ídolos, y a cometer fornicación.'}], comment:{author:'Síntesis basada en Scot McKnight · 2 Peter (IVPNTC)',text:'Balaam es el profeta a sueldo, paradigma del falso maestro movido por avaricia. La asna muda habla con más sentido que el profeta cegado por el lucro. Pedro recurre al AT para retratar a sus contemporáneos: la codicia convierte al maestro en más irracional que la bestia.'} },
  { id:'w23', x:660, y:440, cat:'iglesia', title:'Fuentes sin agua', ref:'2 Pe 2:17', verses:[{ref:'2 Pe 2:17',text:'Estos son fuentes sin agua, y nubes empujadas por la tormenta, para los cuales la más densa oscuridad está reservada para siempre.'},{ref:'Pr 25:14',text:'Como nubes y vientos sin lluvia, así es el que se jacta de falsa generosidad.'},{ref:'Jer 2:13',text:'Porque dos males ha hecho mi pueblo: me dejaron a mí, fuente de agua viva, y cavaron para sí cisternas, cisternas rotas que no retienen agua.'},{ref:'Jud 12-13',text:'Estos son manchas en vuestros ágapes, que comiendo impíamente con vosotros se apacientan a sí mismos; nubes sin agua, llevadas de acá para allá por los vientos; árboles otoñales, sin fruto, dos veces muertos y desarraigados.'}], comment:{author:'Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)',text:'Las imágenes (fuentes secas, niebla barrida) comunican esterilidad e inconsistencia. Los falsos maestros prometen agua viva pero son cisternas rotas. La oscuridad reservada (zófos) retoma el abismo de los ángeles caídos (v.4): el juicio es tiniebla eterna para quienes rechazaron la luz.'} },
  { id:'w24', x:840, y:440, cat:'iglesia', title:'Prometen libertad', ref:'2 Pe 2:18-19', verses:[{ref:'2 Pe 2:18-19',text:'Pues hablando palabras infladas y vanas, seducen con concupiscencias de la carne y disoluciones a los que verdaderamente habían huido de los que viven en error. Les prometen libertad, y son ellos mismos esclavos de corrupción; porque el que es vencido por alguno es hecho esclavo de aquel que lo venció.'},{ref:'Jn 8:34',text:'Jesús les respondió: De cierto, de cierto os digo, que todo aquel que hace pecado, esclavo es del pecado.'},{ref:'Ro 6:16',text:'¿No sabéis que si os sometéis a alguien como esclavos para obedecerle, sois esclavos de aquel a quien obedecéis, sea del pecado para muerte, o de la obediencia para justicia?'},{ref:'Gá 5:13',text:'Porque vosotros, hermanos, a libertad fuisteis llamados; solamente que no uséis la libertad como ocasión para la carne, sino servíos por amor los unos a los otros.'},{ref:'Proverbios 5:22',text:'«Sus propias iniquidades prenden al impío»: el esclavo del pecado confirma Pr 5:22.'}], comment:{author:'Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians',text:'La paradoja del falso libertino: promete libertad y esclaviza. La verdadera libertad cristiana (Gá 5:13) es servicio por amor; la falsa es licencia que esclaviza a la corrupción (fthorá). Las palabras infladas (hyperógka) son retórica vacía: el carismático sin doctrina es peligro pastoral.'} },
  { id:'w25', x:1020, y:440, cat:'esperanza', title:'Perro y puerca', ref:'2 Pe 2:20-22', verses:[{ref:'2 Pe 2:20',text:'Ciertamente, si habiéndose ellos escapado de las contaminaciones del mundo, por el conocimiento del Señor y Salvador Jesucristo, enredándose otra vez en ellas son vencidos, su postrer estado viene a ser peor que el primero.'},{ref:'2 Pe 2:22',text:'Pero les ha acontecido lo del verdadero proverbio: El perro vuelve a su vómito, y la puerca lavada a revolcarse en el cieno.'},{ref:'Pr 26:11',text:'Como perro que vuelve a su vómito, así es el necio que repite su necedad.'},{ref:'Heb 6:4-6',text:'Porque es imposible que los que una vez fueron iluminados y gustaron del don celestial, y fueron hechos partícipes del Espíritu Santo... y recayeron, sean otra vez renovados para arrepentimiento.'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'El estado post-apostata es peor que el anterior: la luz conocida y rechazada endurece. Los dos proverbios (perro, puerca) son crudos a propósito: la apostasía vuelve al ser humano a su condición animal. El conocimiento sin santificación es peligrosísimo: amplifica el juicio.'} },
  { id:'w26', x:660, y:560, cat:'esperanza', title:'Condenación cierta', ref:'2 Pe 2:3-4,12', verses:[{ref:'2 Pe 2:3b',text:'Sobre los tales ya de largo tiempo la condenación no se tarda, y su perdición no se duerme.'},{ref:'Is 13:11',text:'Castigaré al mundo por su maldad, y a los impíos por su iniquidad; y haré que cese la arrogancia de los soberbios, y abatiré la altivez de los fuertes.'},{ref:'2 Ts 1:8-9',text:'en llama de fuego, para dar retribución a los que no conocieron a Dios, ni obedecen al evangelio de nuestro Señor Jesucristo; los cuales sufrirán pena de eterna perdición, excluidos de la presencia del Señor y de la gloria de su poder.'},{ref:'Jud 14-15',text:'De éstos también profetizó Enoc, séptimo desde Adán, diciendo: He aquí, vino el Señor con sus santas decenas de millares, para hacer juicio contra todos.'}], comment:{author:'Síntesis basada en F.F. Bruce · 1 & 2 Thessalonians (WBC)',text:'Tres verbos aseguran la certeza del juicio: "no se tarda" (où bradýnei), "no se duerme" (où kathéudei), "perecerán" (ftharēsontai). El lenguaje judicial es técnico y deliberado. Frente al escepticismo escatológico del cap. 3, Pedro ya aquí declara: la condenación es un reloj en marcha.'} },
  { id:'w27', x:840, y:560, cat:'iglesia', title:'Atrevidos contra gloria', ref:'2 Pe 2:10-13', verses:[{ref:'2 Pe 2:11',text:'mientras que los ángeles, que son mayores en fuerza y en potencia, no pronuncian juicio de maldad contra ellas delante del Señor.'},{ref:'2 Pe 2:13',text:'recibiendo el galardón de su injusticia, ya que tienen por delicia el gozar de delicias cada día. Estos son inmundicias y manchas, quienes aun mientras comen con vosotros, se recrean en sus errores.'},{ref:'Jud 8-9',text:'De la misma manera también estos soñadores mancillan la carne, rechazan la autoridad y blasfeman de las potestades superiores. Pero cuando el arcángel Miguel contendía con el diablo, disputando con él por el cuerpo de Moisés, no se atrevió a proferir juicio de maldición contra él, sino que dijo: El Señor te reprenda.'},{ref:'Zac 3:2',text:'Y dijo Jehová a Satanás: Jehová te reprenda, oh Satanás; Jehová que ha escogido a Jerusalén te reprenda. ¿No es éste un tizón arrebatado del fuego?'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar)',text:'Los ángeles no se atreven a blasfemar contra las potestades caídas (cf. Jud 9: Miguel y el diablo); los falsos maestros sí. La soberbia es índice de ceguera. La impiedad llega al banquete (ágape): comen con los creyentes y manchan la mesa común. La herejía se detecta en la fraternidad rota.'} },
  { id:'w28', x:1220, y:80, cat:'iglesia', title:'Recordatorio ferviente', ref:'2 Pe 3:1-2', verses:[{ref:'2 Pe 3:1-2',text:'Amados, esta es la segunda carta que os escribo, y en ambas despierto con exhortación vuestro limpio entendimiento, para que tengáis memoria de las palabras que antes han sido dichas por los santos profetas, y del mandamiento del Señor y Salvador dado por vuestros apóstoles;'},{ref:'Dt 18:18',text:'Profeta les levantaré de en medio de sus hermanos, como tú; y pondré mis palabras en su boca, y él les hablará todo lo que yo le mandare.'},{ref:'Jn 14:26',text:'Mas el Consolador, el Espíritu Santo, a quien el Padre enviará en mi nombre, él os enseñará todas las cosas, y os recordará todo lo que yo os he dicho.'},{ref:'Jud 17-18',text:'Pero vosotros, amados, tened memoria de las palabras que antes fueron dichas por los apóstoles de nuestro Señor Jesucristo.'}], comment:{author:'Síntesis basada en N.T. Wright · Early Christian Letters (For Everyone)',text:'Pedro explicita su pedagogía: despertar (diégeírein) la mente pura mediante el recuerdo. La revelación tiene tres instancias —profetas, Cristo, apóstoles— que forman una sola cadena. La herejía siempre rompe el eslabón; la ortodoxia lo recibe entero. Memoria y exhortación son gemelas.'} },
  { id:'w29', x:1400, y:80, cat:'esperanza', title:'Burladores escépticos', ref:'2 Pe 3:3-4', verses:[{ref:'2 Pe 3:3-4',text:'Sabiendo primero esto, que en los postreros días vendrán burladores, andando según sus propias concupiscencias, y diciendo: ¿Dónde está la promesa de su advenimiento? Porque desde el día en que los padres durmieron, todas las cosas permanecen así como desde el principio de la creación.'},{ref:'Sal 73:11',text:'Y dicen: ¿Cómo sabe Dios? ¿Y hay conocimiento en el Altísimo?'},{ref:'Is 5:19',text:'Y dicen: Venga ya, apresure su obra, para que la veamos; y acérquese y venga el consejo del Santo de Israel, para que lo sepamos.'},{ref:'Mal 2:17',text:'Habéis hecho cansar a Jehová con vuestras palabras. Y decís: ¿En qué le hemos cansado? En que decís: Todo el que hace lo malo es bueno a los ojos de Jehová, y en los tales se complace.'}], comment:{author:'Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)',text:'El "burlador" (empaíktai) delata la atmósfera cultural del escepticismo helenístico sobre el cosmos: el uniformitarismo ("todo permanece así") era un argumento estoico y epicúreo contra la providencia. Pedro no discute filosofía sino que rebate con la memoria creacional y el juicio pasado (diluvio).'} },
  { id:'w30', x:1580, y:80, cat:'pacto', title:'Ignoran la creación', ref:'2 Pe 3:5-6', verses:[{ref:'2 Pe 3:5-6',text:'Estos ignoran voluntariamente, que en el tiempo antiguo fueron hechos por la palabra de Dios los cielos, y la tierra, que proviene del agua y por el agua subsiste, por lo cual el mundo de entonces pereció anegado en agua;'},{ref:'Gn 1:6-9',text:'Luego dijo Dios: Haya expansión en medio de las aguas, y separe las aguas de las aguas... Júntense las aguas que están debajo de los cielos en un lugar, y descúbrase lo seco. Y fue así.'},{ref:'Sal 24:1-2',text:'De Jehová es la tierra y su plenitud; el mundo, y los que en él habitan. Porque él la fundó sobre los mares, y la afirmó sobre los ríos.'},{ref:'2 Pe 2:5',text:'y si no perdonó al mundo antiguo, sino que guardó a Noé, octavo, pregonero de justicia, con otras siete personas, trayendo el diluvio sobre el mundo de los impíos.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (BEC)',text:'El argumento de los burladores ("todo sigue igual") se desmorona ante el diluvio: el cosmos mismo fue juzgado por la palabra creadora. "Ignorar voluntariamente" (thélontas lanthánein) es la ceguera culpable: no es falta de información sino rechazo del Creador. La creación y el juicio son obras de la misma palabra.'} },
  { id:'w31', x:1220, y:200, cat:'esperanza', title:'Reservados para fuego', ref:'2 Pe 3:7', verses:[{ref:'2 Pe 3:7',text:'pero los cielos y la tierra que existen ahora, por la misma palabra se guardan para el fuego, guardados hasta el día del juicio y de la perdición de los hombres impíos.'},{ref:'Is 66:15-16',text:'Porque he aquí que Jehová vendrá con fuego, y sus carros como torbellino, para descargar su ira con furor, y su reprensión con llamas de fuego. Porque Jehová juzgará con fuego y con espada a todo caral; y serán muchos los muertos de Jehová.'},{ref:'Mal 4:1',text:'Porque he aquí, viene el día ardiente como un horno, y todos los soberbios, y todos los que hacen maldad, serán estopa; aquel día que vendrá los abrasará, ha dicho Jehová de los ejércitos, y no les dejará ni raíz ni rama.'},{ref:'2 Ts 1:7-8',text:'y a vosotros que sois atribulados, daros reposo con nosotros, cuando se manifieste el Señor Jesús desde el cielo con los ángeles de su poder, en llama de fuego, para dar retribución a los que no conocieron a Dios.'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'La misma palabra que creó (v.5) y juzgó con agua (v.6) reserva ahora para el fuego (v.7). El juicio por fuego recoge la tradición profética (Is 66, Mal 4). El cosmos no es estable: es prisión provisional de los impíos. El día del juicio es también "día de la perdición": un solo evento, dos resultados.'} },
  { id:'w32', x:1400, y:200, cat:'esperanza', title:'Mil años como un día', ref:'2 Pe 3:8', verses:[{ref:'2 Pe 3:8',text:'Mas, oh amados, no ignoréis esto: que para con el Señor un día es como mil años, y mil años como un día.'},{ref:'Sal 90:4',text:'Porque mil años delante de tus ojos son como el día de ayer, que pasó, y como una de las vigilias de la noche.'},{ref:'Sal 102:27',text:'Tú eres el mismo, y tus años no se acabarán.'},{ref:'Ap 20:2-3',text:'Y prendió al dragón, la serpiente antigua, que es el diablo y Satanás, y lo ató por mil años; y lo arrojó al abismo, y lo encerró, y puso su sello sobre él, para que no engañase más a las naciones, hasta que fuesen cumplidos mil años.'}], comment:{author:'Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)',text:'Pedro cita el Salmo 90:4 textualmente: la eternidad de Dios relativiza la cronología humana. No es alegoría milenarista sino teología del tiempo: la "tardanza" es paciencia, no abandono. El creyente vive en el tiempo de Dios, no en la urgencia del burlador.'} },
  { id:'w33', x:1580, y:200, cat:'cristo', title:'Paciencia que salva', ref:'2 Pe 3:9', verses:[{ref:'2 Pe 3:9',text:'El Señor no retarda su promesa, según algunos la tienen por tardanza, sino que es paciente para con nosotros, no queriendo que ninguno perezca, sino que todos procedan al arrepentimiento.'},{ref:'Ez 18:23',text:'¿Quiero yo la muerte del impío? dice Jehová el Señor. ¿No vivirá, si se apartare de sus caminos?'},{ref:'1 Ti 2:4',text:'el cual quiere que todos los hombres sean salvos y vengan al conocimiento de la verdad.'},{ref:'Ro 2:4',text:'¿O menosprecias las riquezas de su benignidad, paciencia y longanimidad, ignorando que su benignidad te guía al arrepentimiento?'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'La "tardanza" (bradýtēta) de la parusía se revela como makrothymía: la paciencia divina busca el arrepentimiento (metánoian). La voluntad de Dios es universal en su oferta pero efectiva en los que se convierten. No es universalismo: es urgencia evangelística. El reloj de Dios corre a favor del pecador.'} },
  { id:'w34', x:1220, y:320, cat:'esperanza', title:'Día del Señor, ladrón', ref:'2 Pe 3:10', verses:[{ref:'2 Pe 3:10',text:'Pero el día del Señor vendrá como ladrón en la noche; en el cual los cielos pasarán con grande estruendo, y los elementos ardiendo serán deshechos, y la tierra y las obras que en ella hay serán quemadas.'},{ref:'Is 24:19-20',text:'La tierra se rompe, se rompe; la tierra se desmorona, se desmorona; la tierra se tambalea vacilante como un borracho, y se balancea como una cabaña; y pesa sobre ella su pecado, y caerá, y nunca más se levantará.'},{ref:'1 Ts 5:2',text:'Porque vosotros sabéis perfectamente que el día del Señor vendrá así como ladrón en la noche.'},{ref:'Ap 3:3',text:'Acuérdate, pues, de lo que has recibido y oído; y guárdalo, y arrepiéntete. Pues si no velares, vendré sobre ti como ladrón, y no sabrás a qué hora vendré sobre ti.'}], comment:{author:'Síntesis basada en N.T. Wright · Early Christian Letters (For Everyone)',text:'El "día del Señor" (hēméra Kyríou) es categoría profética (cf. Sof 1, Jl 2): irrupción de Dios en la historia para juzgar y salvar. La imagen del ladrón (kleftēs) retoma a Jesús (Mt 24:43) y a Pablo (1 Ts 5:2). Los "elementos" (stoicheía) —quizá principios cósmicos o astros— arden: la creación se purifica por fuego.'} },
  { id:'w35', x:1400, y:320, cat:'iglesia', title:'Santa y piadosa espera', ref:'2 Pe 3:11-12', verses:[{ref:'2 Pe 3:11-12',text:'Puesto que todas estas cosas han de ser deshechas, ¡cómo no debéis vosotros andar en santa y piadosa manera de vivir, esperando y apresurando la venida del día de Dios! En el cual los cielos, encendiéndose, serán deshechos, y los elementos, siendo quemados, se fundirán.'},{ref:'Tit 2:12-13',text:'enseñándonos que, renunciando a la impiedad y a los deseos mundanos, vivamos en este siglo sobria, justa y piadosamente, aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo.'},{ref:'1 Jn 3:3',text:'Y todo aquel que tiene esta esperanza en él, se purifica a sí mismo, así como él es puro.'},{ref:'2 Pe 1:5-7',text:'vosotros también, poniendo toda diligencia, añadid a vuestra fe virtud...'},{ref:'Isaías 40:6-8',text:'«Toda carne es como hierba»: la palabra de Dios permanece (Is 40:8). Pedro aplica esto a la venida del Señor.'}], comment:{author:'Síntesis basada en Scot McKnight · 2 Peter (IVPNTC)',text:'La escatología genera ética: si el cosmos se purifica, la vida del creyente debe purificarse ya. "Esperar y apresurar" (speúdontes) es paradoja: la oración y la santidad adelantan el día de Dios. La piedad (eúsébeia) es la traducción práctica de la esperanza escatológica.'} },
  { id:'w36', x:1580, y:320, cat:'esperanza', title:'Cielos nuevos prometidos', ref:'2 Pe 3:13', verses:[{ref:'2 Pe 3:13',text:'Pero nosotros esperamos, según sus promesas, cielos nuevos y tierra nueva, en los cuales mora la justicia.'},{ref:'Is 65:17',text:'Porque he aquí que yo crearé nuevos cielos y nueva tierra; y de lo primero no habrá memoria, ni más vendrá al pensamiento.'},{ref:'Is 66:22',text:'Porque como los cielos nuevos y la nueva tierra que yo hago permanecen delante de mí, dice Jehová, así permanecerá vuestra descendencia y vuestro nombre.'},{ref:'Ap 21:1',text:'Vi un cielo nuevo y una tierra nueva; porque el primer cielo y la primera tierra pasaron, y el mar ya no existía más.'}], comment:{author:'Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation',text:'Pedro cita Is 65:17 (cf. 66:22): la promesa de cielos nuevos y tierra nueva es herencia profética cumplida en Cristo. "Mora la justicia" (katoikeî dikaiosýne) caracteriza el nuevo cosmos: la inhabitación de la justicia reemplaza la injusticia presente. La esperanza cristiana no es huida sino recreación.'} },
  { id:'w37', x:1220, y:440, cat:'iglesia', title:'Sin mancha ante Dios', ref:'2 Pe 3:14', verses:[{ref:'2 Pe 3:14',text:'Por lo cual, oh amados, estando en espera de estas cosas, procurad con diligencia ser hallados por él sin mancha e irreprensibles, en paz.'},{ref:'Fil 1:10',text:'para que aprobéis lo mejor, para que seáis sinceros y sin ofensa para el día de Cristo.'},{ref:'1 Ts 3:13',text:'para que sean afirmados vuestros corazones, irreprensibles en santidad delante de Dios nuestro Padre, en la venida de nuestro Señor Jesucristo con todos sus santos.'},{ref:'1 Ti 6:14',text:'que guardes el mandamiento sin mácula ni reprensión, hasta la aparición de nuestro Señor Jesucristo.'},{ref:'Salmo 24:3-4',text:'«¿Quién subirá al monte de Jehová?»: manos limpias y corazón puro, Pedro exige santidad para el día del Señor.'}], comment:{author:'Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)',text:'La esperanza del juicio engendra diligencia (spoudásate): ser hallados "sin mancha" (ásphiloi) e "irreprensibles" (anemphleítoi) y "en paz" (en eirḗne). La paz no es ausencia de conflicto sino reconciliación con Dios. La escatología no es pánico sino sosiego activo: aguardar al Señor en paz es ya participar de su paz.'} },
  { id:'w38', x:1400, y:440, cat:'pacto', title:'Paciencia es salvación', ref:'2 Pe 3:15-16', verses:[{ref:'2 Pe 3:15-16',text:'Y tened entendido que la paciencia de nuestro Señor es para salvación; como también nuestro amado hermano Pablo, según la sabiduría que le ha sido dada, os ha escrito, casi en todas sus epístolas, hablando en ellas de estas cosas, entre las cuales hay algunas difíciles de entender, que los indoctos e inconstantes tuercen, como también las otras Escrituras, para su propia perdición.'},{ref:'Ro 2:4',text:'¿O menosprecias las riquezas de su benignidad, paciencia y longanimidad, ignorando que su benignidad te guía al arrepentimiento?'},{ref:'Ro 11:33',text:'¡Oh profundidad de las riquezas de la sabiduría y de la ciencia de Dios! ¡Cuán insondables son sus juicios, e inescrutables sus caminos!'},{ref:'2 Co 5:18-19',text:'Y todo esto proviene de Dios, quien nos reconcilió consigo mismo por Cristo, y nos dio el ministerio de la reconciliación.'},{ref:'Salmo 90:12',text:'«Enséñanos a contar nuestros días»: la paciencia de Dios es sabiduría (Sal 90:12, citado en 2 Pe 3:8).'}], comment:{author:'Síntesis basada en Craig Keener · 1-2 Peter, Jude (New Cambridge)',text:'Pedro reconoce las cartas de Pablo como "Escritura" (graphá): testimonio temprano del canon emergente. La paciencia del Señor no es retraso sino oportunidad de salvación. Los "indoctos e inconstantes" tuercen (streloúsousin) lo difícil: la herejía nace de la soberbia interpretativa ante lo oscuro.'} },
  { id:'w39', x:1580, y:440, cat:'iglesia', title:'Guardaos del error', ref:'2 Pe 3:17', verses:[{ref:'2 Pe 3:17',text:'Así que vosotros, oh amados, sabiéndolo de antemano, guardaos, no sea que arrastrados por el error de los inicuos, caigáis de vuestra firmeza.'},{ref:'1 Co 10:12',text:'Así que, el que piensa estar firme, mire que no caiga.'},{ref:'Ef 4:14',text:'para que ya no seamos niños fluctuantes, llevados por doquiera de todo viento de doctrina, por estratagema de hombres que para engañar emplean con astucia las artimañas del error.'},{ref:'Heb 2:1',text:'Por tanto, es necesario que con más diligencia atendamos a las cosas que hemos oído, no sea que nos deslicemos.'},{ref:'Proverbios 14:12',text:'«Hay camino que al hombre le parece derecho»: la inestabilidad de los necios confirma Pr 14:12.'}], comment:{author:'Síntesis basada en Douglas Moo · 2 Peter and Jude (BEC)',text:'La advertencia final: estar prevenidos (proginṓskontes) es defensa. La caída de la firmeza (sterēgmós) ocurre por arrastre del error (plánē). La doctrina sana es ancla; la ignorancia, corriente. La santificación es también vigilancia intelectual: amar a Dios con la mente (Mt 22:37).'} },
  { id:'w40', x:1400, y:560, cat:'cristo', title:'Crecer en gracia', ref:'2 Pe 3:18', verses:[{ref:'2 Pe 3:18',text:'Antes bien, creced en la gracia y el conocimiento de nuestro Señor y Salvador Jesucristo. A él sea gloria ahora y hasta el día de la eternidad. Amén.'},{ref:'2 Pe 1:5-7',text:'vosotros también, poniendo toda diligencia, añadid a vuestra fe virtud; a la virtud, conocimiento...'},{ref:'Ef 4:15',text:'sino que siguiendo la verdad en amor, crezcamos en todo en aquel que es la cabeza, esto es, Cristo.'},{ref:'Col 1:10',text:'para que andéis como es digno del Señor, agradándole en todo, llevando fruto en toda buena obra, y creciendo en el conocimiento de Dios.'},{ref:'Proverbios 9:9',text:'«Da al sabio, y será más sabio»: el crecimiento en gracia es sabiduría sapiencial (Pr 9:9).'}], comment:{author:'Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar)',text:'La doxología final condensa la tesis de la carta: crecer en gracia y conocimiento. La gracia (cháris) y el epígnosis enmarcan la espiritualidad cristiana desde el saludo (1:2) hasta el cierre (3:18). La gloria (dóxa) a Cristo "ahora y hasta el día de la eternidad" sella la esperanza escatológica con adoración trinitaria.'} },
];

const CONNECTIONS = [
  ['w1','w2'],
  ['w2','w3'],
  ['w3','w4'],
  ['w4','w5'],
  ['w5','w6'],
  ['w6','w7'],
  ['w7','w8'],
  ['w8','w9'],
  ['w9','w10'],
  ['w10','w11'],
  ['w12','w1'],
  ['w13','w3'],
  ['w1','w4'],
  ['w4','w7'],
  ['w2','w5'],
  ['w10','w6'],
  ['w9','w11'],
  ['w5','w8'],
  ['w14','w15'],
  ['w15','w16'],
  ['w16','w17'],
  ['w17','w18'],
  ['w18','w19'],
  ['w19','w20'],
  ['w20','w21'],
  ['w21','w22'],
  ['w22','w23'],
  ['w23','w24'],
  ['w24','w25'],
  ['w26','w14'],
  ['w27','w21'],
  ['w16','w22'],
  ['w17','w25'],
  ['w20','w26'],
  ['w23','w27'],
  ['w19','w22'],
  ['w28','w29'],
  ['w29','w30'],
  ['w30','w31'],
  ['w31','w32'],
  ['w32','w33'],
  ['w33','w34'],
  ['w34','w35'],
  ['w35','w36'],
  ['w36','w37'],
  ['w37','w38'],
  ['w38','w39'],
  ['w39','w40'],
  ['w32','w34'],
  ['w34','w36'],
  ['w31','w35'],
  ['w36','w40'],
  ['w33','w38'],
  ['w28','w35'],
  ['w1','w40'],
  ['w3','w36'],
  ['w4','w35'],
  ['w5','w40'],
  ['w6','w37'],
  ['w7','w36'],
  ['w8','w28'],
  ['w9','w34'],
  ['w10','w11'],
  ['w11','w38'],
  ['w12','w13'],
  ['w13','w33'],
  ['w14','w29'],
  ['w16','w24'],
  ['w17','w31'],
  ['w18','w30'],
  ['w19','w31'],
  ['w20','w33'],
  ['w22','w39'],
  ['w25','w34'],
  ['w26','w34'],
  ['w27','w29'],
  ['w33','w40'],
  ['w36','w40'],
  ['w34','w40'],
];

const CLUSTERS = [
  [
    0,
    "CRECIMIENTO Y ASEGURAMIENTO · 2 Pe 1:1-21",
    "Crecimiento y aseguramiento",
    "2 Pe 1:1-21",
    "fe preciosa, poder divino, naturaleza divina, cadena de virtudes, fructífero en conocimiento, olvido del perdón, llamamiento firme, entrada al reino eterno, recordatorio apostólico, testigos de la majestad, palabra profética segura, movidos por el Espíritu Santo"
  ],
  [
    1,
    "FALSOS MAESTROS · 2 Pe 2:1-22",
    "Falsos maestros y su condenación",
    "2 Pe 2:1-22",
    "falsos profetas, herejías destructoras, negación del Soberano, avaricia y explotación, ángeles caídos en abismo, mundo antiguo y Noé, Sodoma y Gomorra, Lot afligido, Dios libra al piadoso, atrevimiento contra autoridades, Balaam hijo de Beor, fuentes sin agua, prometen libertad, perro vuelve al vómito"
  ],
  [
    2,
    "DÍA DEL SEÑOR Y ESPERANZA · 2 Pe 3:1-18",
    "Día del Señor y esperanza escatológica",
    "2 Pe 3:1-18",
    "segunda carta como recordatorio, burladores en los postreros días, ignoran la creación y el juicio, palabra reservada para fuego, mil años como un día, paciencia divina, no queriendo que ninguno perezca, día del Señor como ladrón, elementos ardiendo, santa conducta y piedad, cielos nuevos y tierra nueva, sin mancha e irreprensibles, paciencia es salvación, guardaos del error, creced en gracia y conocimiento"
  ]
];

const INTRO = {
  "title": "2 Pedro",
  "subtitle": "Estructura del mapa · 3 grupos temáticos",
  "summary": "2 Pedro es el testamento apostólico de Pedro, escrito poco antes de su muerte (1:14-15) ca. 64-68 d.C. La carta articula tres ejes teológicos: el crecimiento cristiano en virtud y conocimiento (cap. 1), con la promesa de ser \"partícipes de la naturaleza divina\" (1:4); la denuncia de falsos maestros libertinos y su segura condenación —paralelo fuerte con Judas— mediante tipos veterotestamentarios como los ángeles caídos, Noé, Lot y Balaam (cap. 2); y la esperanza escatológica del día del Señor frente a los burladores que niegan la parusía, citando el Sal 90:4 (\"mil años como un día\") e Is 65:17 (\"cielos nuevos y tierra nueva\") (cap. 3). La carta cierra con la exhortación a crecer en gracia y conocimiento de nuestro Señor y Salvador Jesucristo (3:18), enmarcando toda la vida cristiana entre el poder divino que llama (1:3) y la gloria que se le rinde ahora y hasta el día de la eternidad.",
  "why_order": "El orden sigue el flujo de la carta. (1) Crecimiento y aseguramiento (1:1-21): saludo apostólico con fe igualmente preciosa, poder divino que provee vida y piedad, partícipes de la naturaleza divina, cadena de ocho virtudes, fructífero en conocimiento, olvido del perdón como ceguera, llamamiento firme con entrada al reino eterno, testamento apostólico ante la inminente partida, testigos oculares de la majestad en el monte santo, palabra profética más segura como lámpara, inspirados por el Espíritu Santo. (2) Falsos maestros (2:1-22): surgimiento de falsos profetas, herejías destructoras, negación del Soberano que los rescató, avaricia y explotación, tres tipos de juicio pasado (ángeles, mundo antiguo, Sodoma) con remanente salvado (Noé, Lot), Dios libra al piadoso y reserva al injusto, atrevimiento contra potestades, Balaam hijo de Beor amó el premio de la maldad, fuentes sin agua y nubes sin lluvia, prometen libertad y son esclavos de corrupción, el perro vuelve a su vómito. (3) Día del Señor y esperanza (3:1-18): segunda carta como recordatorio, burladores escépticos en los postreros días, ignoran la creación y el diluvio, palabra reservada para fuego, \"mil años como un día\" (Sal 90:4), paciencia divina que busca arrepentimiento, día del Señor como ladrón con elementos ardiendo, santa conducta y piedad, cielos nuevos y tierra nueva (Is 65:17) donde mora la justicia, sin mancha e irreprensibles, la paciencia del Señor es salvación y Pablo como Escritura, guardaos del error, creced en gracia y conocimiento con doxología final."
};

const VERSIONS = {
  "2pe-1:3": {
    "rvr1960": "Como todas las cosas que pertenecen a la vida y a la piedad nos han sido dadas por su divino poder, mediante el conocimiento de aquel que nos llamó por su gloria y excelencia,",
    "nvi": "Su divino poder, al darnos el conocimiento de aquel que nos llamó por su propia gloria y potencia, nos ha concedido todas las cosas que necesitamos para vivir como Dios manda.",
    "lbla": "Visto que su divino poder nos ha concedido todo cuanto concierne a la vida y a la piedad, mediante el verdadero conocimiento de aquel que nos llamó por su propia gloria y excelencia,",
    "note": "La NVI parafrasea 'todo lo que pertenece a vida y piedad' como 'todas las cosas que necesitamos para vivir como Dios manda'. La RVR y LBLA conservan 'por su gloria y excelencia' (idía dóxei kai aretē); la NVI dice 'por su propia gloria y potencia'. El sustantivo 'aretē' (excelencia/virtud) reaparece en 1:5 como virtud del creyente: la excelencia de Cristo es fuente de la virtud cristiana."
  },
  "2pe-1:4": {
    "rvr1960": "mediante las cuales nos han sido dadas preciosas y grandísimas promesas, para que por ellas llegaseis a ser participantes de la naturaleza divina, habiendo huido de la corrupción que hay en el mundo a causa de la concupiscencia.",
    "nvi": "Así nos ha entregado sus preciosas y magníficas promesas para que ustedes, al escapar de la corrupción que hay en el mundo debido a los malos deseos, lleguen a ser partícipes de la naturaleza divina.",
    "lbla": "Por medio de las cuales nos ha concedido sus preciosas y maravillosas promesas, a fin de que por ellas lleguéis a ser partícipes de la naturaleza divina, habiendo escapado de la corrupción que hay en el mundo por causa de la concupiscencia.",
    "note": "Las tres versiones preservan 'partícipes de la naturaleza divina' (theías koinonoí fýseos), clave para la teología ortodoxa de la theēsis. La NVI invierte el orden: primero la huida de la corrupción, luego la participación. La RVR y LBLA mantienen el orden griego: primero la promesa de participación, luego la huida activa. La 'phthora' (corrupción) se opone a la vida divina."
  },
  "2pe-1:21": {
    "rvr1960": "porque nunca la profecía fue traída por voluntad humana, sino que los santos hombres de Dios hablaron siendo inspirados por el Espíritu Santo.",
    "nvi": "Antes bien, la profecía nunca tuvo su origen en la voluntad humana, sino que los profetas hablaron de parte de Dios impulsados por el Espíritu Santo.",
    "lbla": "Porque ninguna profecía fue dada jamás por un acto de voluntad humana, sino que hombres movidos por el Espíritu Santo hablaron de parte de Dios.",
    "note": "La RVR 'traída por voluntad humana' traduce literal 'thelēmati anthrōpou ēnenchthē'; la NVI parafrasea 'tuvo su origen'. 'Fero/menos' (siendo llevados) es imagen del velamen hinchado por el viento: la NVI 'impulsados' y la LBLA 'movidos' capturan la idea. La iniciativa es del Espíritu; los profetas conservan su agencia pero son arrastrados por iniciativa divina. La Escritura no es producto de voluntad privada."
  },
  "2pe-2:1": {
    "rvr1960": "Pero hubo también falsos profetas entre el pueblo, como habrá entre vosotros falsos maestros, que introducirán encubiertamente herejías destructoras, y aun negarán al Señor que los rescató, atrayendo sobre sí mismos destrucción repentina.",
    "nvi": "Pero hubo también falsos profetas entre el pueblo, así como habrá falsos maestros entre ustedes. Estos, con toda clandestinidad, introducirán herejías destructivas; incluso negarán al Soberano que los rescató, provocando su propia y repentina destrucción.",
    "lbla": "Pero hubo también falsos profetas entre el pueblo, como también habrá entre vosotros falsos maestros que introducirán encubiertamente herejías destructoras, y aun negarán al Soberano que los compró, trayendo sobre sí mismos destrucción repentina.",
    "note": "Las tres traducciones preservan 'falsos maestros' (pseudodidáskaloi, hapax NT). 'Despótēs' (Soberano/Amo) traducido 'Señor' por RVR y 'Soberano' por NVI/LBLA. La LBLA 'que los compró' (agorásanta) es más literal; la RVR 'que los rescató' parafrasea. La 'destrucción repentina' (tachinḕn apōleían) reaparece en el v.3: el juicio del falso maestro es rápido y cierto."
  },
  "2pe-3:8": {
    "rvr1960": "Mas, oh amados, no ignoréis esto: que para con el Señor un día es como mil años, y mil años como un día.",
    "nvi": "Además, queridos hermanos, no olviden que para el Señor un solo día es como mil años, y mil años como un solo día.",
    "lbla": "Pero, amados, no ignoréis esto: que para el Señor un día es como mil años, y mil años como un día.",
    "note": "Las tres traducciones son casi idénticas. La cita del Sal 90:4 es literal y directa. La RVR/LBLA 'no ignoréis' traduce 'mḕ lanthanétō'; la NVI 'no olviden' parafrasea. La simetría 'un día como mil años y mil años como un día' subraya la trascendencia divina sobre el tiempo. No es alegoría milenarista sino teología del tiempo de Dios frente a la impaciencia humana."
  },
  "2pe-3:9": {
    "rvr1960": "El Señor no retarda su promesa, según algunos la tienen por tardanza, sino que es paciente para con nosotros, no queriendo que ninguno perezca, sino que todos procedan al arrepentimiento.",
    "nvi": "El Señor no tarda en cumplir su promesa, según entienden algunos la tardanza. Más bien, tiene paciencia con ustedes, porque no quiere que nadie perezca sino que todos se arrepientan.",
    "lbla": "El Señor no se tarda en cumplir su promesa, según algunos la tienen por tardanza, sino que es paciente para con vosotros, no queriendo que nadie perezca, sino que todos vengan al arrepentimiento.",
    "note": "Las tres conservan el contraste 'bradýnei' (tarda) vs 'makrothyméi' (es paciente). La RVR 'no queriendo que ninguno perezca' traduce literal 'mḕ boúlomenós tinas apolésthai'; la NVI 'no quiere que nadie perezca'. La LBLA 'vengan al arrepentimiento' es más literal que la RVR 'procedan al arrepentimiento' (chōrēsai eis metánoian). La paciencia es oportunidad misionera, no retraso accidental."
  },
  "2pe-3:10": {
    "rvr1960": "Pero el día del Señor vendrá como ladrón en la noche; en el cual los cielos pasarán con grande estruendo, y los elementos ardiendo serán deshechos, y la tierra y las obras que en ella hay serán quemadas.",
    "nvi": "Pero el día del Señor vendrá como ladrón. En aquel día los cielos desaparecerán con un estruendo espantoso, los elementos serán destruidos por el fuego, y la tierra, con todo lo que hay en ella, será quemada.",
    "lbla": "Pero el día del Señor vendrá como ladrón, en el cual los cielos pasarán con gran estruendo, y los elementos serán destruidos con fuego intenso, y la tierra y las obras que en ella hay serán quemadas.",
    "note": "Las tres preservan 'como ladrón' (hōs kléptēs), eco de Mt 24:43 y 1 Ts 5:2. La RVR 'elementos ardiendo serán deshechos' traduce 'stoicheía kausómena lythḗsetai'; la NVI y LBLA 'serán destruidos por el fuego'. La RVR añade 'en la noche' (ausente en el mejor texto griego). Variante textual: 'heurethḗsetai' (serán halladas/expuestas) vs 'katakaēsetai' (serán quemadas); la NVI sigue esta última."
  },
  "2pe-3:13": {
    "rvr1960": "Pero nosotros esperamos, según sus promesas, cielos nuevos y tierra nueva, en los cuales mora la justicia.",
    "nvi": "Pero, según su promesa, esperamos cielos nuevos y tierra nueva, en los que habite la justicia.",
    "lbla": "Pero, según su promesa, esperamos cielos nuevos y tierra nueva, en los cuales mora la justicia.",
    "note": "Las tres traducciones son prácticamente idénticas. La cita de Is 65:17 (cf. 66:22) es directa: 'kainoùs ouranoùs kai gēn kainḕn'. El verbo 'prosdokōmen' (esperamos, aguardamos con tensión) es activo: la esperanza cristiana no es pasiva. 'Katoikeî' (mora/habita permanentemente) caracteriza el nuevo cosmos: la justicia habita donde antes reinaba la injusticia."
  },
  "2pe-3:18": {
    "rvr1960": "Antes bien, creced en la gracia y el conocimiento de nuestro Señor y Salvador Jesucristo. A él sea gloria ahora y hasta el día de la eternidad. Amén.",
    "nvi": "Más bien, crezcan en la gracia y en el conocimiento de nuestro Señor y Salvador Jesucristo. ¡A él sea la gloria ahora y para siempre! Amén.",
    "lbla": "Antes bien, creced en la gracia y en el conocimiento de nuestro Señor y Salvador Jesucristo. A él sea la gloria, ahora y hasta el día de la eternidad.",
    "note": "Las tres traducciones coinciden en lo esencial. 'Auxánete' (creced) es presente imperativo: proceso continuo. La RVR 'hasta el día de la eternidad' traduce literal 'eis hēméraan aiōnos'; la NVI 'para siempre' parafrasea. El doble título 'Señor y Salvador' aplicado a Cristo es cristología alta. La carta se cierra con doxología, abrazando el tiempo presente y el eterno."
  }
};

const ORIGINAL_TEXTS = {
  "2pe-1:3-4": {
    "greek": "ὡς πάντα ἡμῖν τῆς θείας δυνάμεως αὐτοῦ τὰ πρὸς ζωὴν καὶ εὐσέβειαν δεδωρημένης, διὰ τῆς ἐπιγνώσεως τοῦ καλέσαντος ἡμᾶς ἰδίᾳ δόξῃ καὶ ἀρετῇ, δι' ὧν τὰ τίμια καὶ μέγιστα ἡμῖν ἐπαγγέλματα δεδώρηται, ἵνα διὰ τούτων γένησθε θείας κοινωνοὶ φύσεως",
    "translit": "hōs panta hēmin tēs theias dynameōs autou ta pros zōēn kai eusebeian dedōrēmenēs, dia tēs epignōseōs tou kalesantos hēmas idia doxē kai aretē, di' hōn ta timia kai megista hēmin epaggelmata dedōrētai, hina dia toutōn genēsthe theias koinonoi physeōs",
    "interlinear": [
      {
        "greek": "πάντα... τὰ πρὸς ζωὴν καὶ εὐσέβειαν",
        "translit": "panta... ta pros zōēn kai eusebeian",
        "gloss": "todo lo necesario para vida y piedad",
        "parse": "neutro plural + preposición + acusativos (zōē = vida, eusebeia = piedad)"
      },
      {
        "greek": "θείας δυνάμεως αὐτοῦ",
        "translit": "theias dynameōs autou",
        "gloss": "(por) su divino poder",
        "parse": "genitivo + genitivo (theios = divino, dynamis = poder)"
      },
      {
        "greek": "ἐπιγνώσεως τοῦ καλέσαντος ἡμᾶς",
        "translit": "epignōseōs tou kalesantos hēmas",
        "gloss": "(mediante el) conocimiento del que nos llamó",
        "parse": "genitivo + genitivo articular participial (epignōsis = conocimiento pleno)"
      },
      {
        "greek": "ἰδίᾳ δόξῃ καὶ ἀρετῇ",
        "translit": "idia doxē kai aretē",
        "gloss": "por su propia gloria y excelencia",
        "parse": "dativo + dativo + dativo (doxa = gloria, aretē = virtud/excelencia)"
      },
      {
        "greek": "θείας κοινωνοὶ φύσεως",
        "translit": "theias koinonoi physeōs",
        "gloss": "partícipes de la naturaleza divina",
        "parse": "adjetivo + nominativo + genitivo (koinōnos = partícipe, physis = naturaleza)"
      }
    ],
    "note": "El divino poder (theía dýnamis) de Cristo provee todo lo necesario para vida y piedad. La meta es 'theías koinonoí fýseos' (partícipes de la naturaleza divina), versículo clave para la teología de la theēsis en la tradición oriental. No significa fusión ontológica sino participación moral en la santidad de Dios mediante las promesas, huyendo de la 'phthorá' (corrupción). El conocimiento (epígnosis) es relacional, no intelectualista."
  },
  "2pe-1:4": {
    "greek": "δι' ὧν τὰ τίμια καὶ μέγιστα ἡμῖν ἐπαγγέλματα δεδώρηται, ἵνα διὰ τούτων γένησθε θείας κοινωνοὶ φύσεως, ἀποφυγόντες τῆς ἐν τῷ κόσμῳ ἐν ἐπιθυμίᾳ φθορᾶς",
    "translit": "di' hōn ta timia kai megista hēmin epaggelmata dedōrētai, hina dia toutōn genēsthe theias koinonoi physeōs, apophygontes tēs en tō kosmō en epithymia phthoras",
    "interlinear": [
      {
        "greek": "τὰ τίμια καὶ μέγιστα ἐπαγγέλματα",
        "translit": "ta timia kai megista epaggelmata",
        "gloss": "las preciosas y grandísimas promesas",
        "parse": "neutros plural nominativo (timios = precioso, megistos = grandísimo, epaggelma = promesa)"
      },
      {
        "greek": "θείας κοινωνοὶ φύσεως",
        "translit": "theias koinonoi physeōs",
        "gloss": "partícipes de la naturaleza divina",
        "parse": "adjetivo + nominativo + genitivo (theios + koinōnos + physis)"
      },
      {
        "greek": "ἀποφυγόντες τῆς... φθορᾶς",
        "translit": "apophygontes tēs... phthoras",
        "gloss": "habiendo huido de la corrupción",
        "parse": "aoristo participio + genitivo (apopheugō = huir, phthora = corrupción)"
      },
      {
        "greek": "ἐν τῷ κόσμῳ ἐν ἐπιθυμίᾳ",
        "translit": "en tō kosmō en epithymia",
        "gloss": "en el mundo en concupiscencia",
        "parse": "preposición + dativo + preposición + dativo (epithymia = deseo, concupiscencia)"
      }
    ],
    "note": "Las promesas (epaggélmata) son el medio divino para la participación en la naturaleza divina. La meta es doble: 'llegar a ser' (génēsthe) participantes y 'haber huido' (apophygóntes) de la corrupción. Theías koinonoí fýseos es clásico para la teología ortodoxa de la theēsis: deificación por gracia, no por naturaleza. La phthorá (corrupción) es el polo opuesto a la vida divina: la santificación es escape activo y participación creciente."
  },
  "2pe-1:10-11": {
    "greek": "διὸ μᾶλλον, ἀδελφοί, σπουδάσατε βεβαίαν ὑμῶν τὴν κλῆσιν καὶ ἐκλογὴν ποιεῖσθαι· ταῦτα γὰρ ποιοῦντες οὐ μὴ πταίσητέ ποτε, οὕτως γὰρ πλουσίως ἐπιχορηγηθήσεται ὑμῖν ἡ εἴσοδος εἰς τὴν αἰώνιον βασιλείαν τοῦ κυρίου ἡμῶν καὶ σωτῆρος Ἰησοῦ Χριστοῦ",
    "translit": "dio mallon, adelphoi, spoudasate bebaian hymōn tēn klēsin kai eklogēn poieisthai· tauta gar poiountes ou mē ptaisēte pote, houtōs gar plousiōs epichorēgēthēsetai hymin hē eisodos eis tēn aiōnion basileian tou kyriou hēmōn kai sōtēros Iēsou Christou",
    "interlinear": [
      {
        "greek": "σπουδάσατε βεβαίαν... τὴν κλῆσιν καὶ ἐκλογὴν",
        "translit": "spoudasate bebaian... tēn klēsin kai eklogēn",
        "gloss": "procurad con diligencia firme... vuestro llamamiento y elección",
        "parse": "aoristo imperativo + acusativo (spoudazō = esforzarse, bebaios = firme, klēsis = llamamiento, eklogē = elección)"
      },
      {
        "greek": "οὐ μὴ πταίσητέ ποτε",
        "translit": "ou mē ptaisēte pote",
        "gloss": "no tropezaréis jamás",
        "parse": "doble negación + subjuntivo aoristo (ptaiō = tropezar)"
      },
      {
        "greek": "πλουσίως ἐπιχορηγηθήσεται",
        "translit": "plousiōs epichorēgēthēsetai",
        "gloss": "ricamente os será provista",
        "parse": "adverbio + futuro pasivo (epichorēgeō = proveer abundantemente)"
      },
      {
        "greek": "ἡ εἴσοδος εἰς τὴν αἰώνιον βασιλείαν",
        "translit": "hē eisodos eis tēn aiōnion basileian",
        "gloss": "la entrada al reino eterno",
        "parse": "nominativo + preposición + acusativo (eisodos = entrada, aiōnios = eterno, basileia = reino)"
      }
    ],
    "note": "Hacer firme la vocación (bebaían... klēsin) no es asegurar la elección por obras sino vivir coherentemente con el llamado. La promesa 'no tropezaréis jamás' (ou mḕ ptaisēte) usa doble negación: imposibilidad categórica de caída final para quien persevera. La 'entrada rica' (eísodos) al reino eterno es imagen cívica: el ciudadano honrado entra con aplauso en la ciudad escatológica. El verbo epichorēgéō repite la metáfora del coro del v.5."
  },
  "2pe-1:19": {
    "greek": "καὶ ἔχομεν βεβαιότερον τὸν προφητικὸν λόγον, ᾧ καλῶς ποιεῖτε προσέχοντες ὡς λύχνῳ φαίνοντι ἐν αὐχμηρῷ τόπῳ, ἕως οὗ ἡμέρα διαύγῃ",
    "translit": "kai echomen bebaioteron ton prophētikon logon, hō kalōs poieite proschontes hōs lychnō phainonti en auchmērō topō, heōs hou hēmera diaugē",
    "interlinear": [
      {
        "greek": "βεβαιότερον τὸν προφητικὸν λόγον",
        "translit": "bebaioteron ton prophētikon logon",
        "gloss": "más firme (es) la palabra profética",
        "parse": "comparativo + acusativo (bebaios = firme, prophētikos = profético, logos = palabra)"
      },
      {
        "greek": "καλῶς ποιεῖτε προσέχοντες",
        "translit": "kalōs poieite proschontes",
        "gloss": "hacéis bien en estar atentos",
        "parse": "adverbio + presente indicativo + participio presente (proséchō = prestar atención)"
      },
      {
        "greek": "ὡς λύχνῳ φαίνοντι",
        "translit": "hōs lychnō phainonti",
        "gloss": "como a lámpara que brilla",
        "parse": "comparativo + dativo + participio (lychnos = lámpara, phainō = brillar)"
      },
      {
        "greek": "ἐν αὐχμηρῷ τόπῳ",
        "translit": "en auchmērō topō",
        "gloss": "en lugar oscuro/seco",
        "parse": "preposición + dativo + dativo (auchmēros = tenebroso, árido)"
      },
      {
        "greek": "ἕως οὗ ἡμέρα διαύγῃ",
        "translit": "heōs hou hēmera diaugē",
        "gloss": "hasta que el día amanezca",
        "parse": "preposición + genitivo + nominativo + subjuntivo (diaugazō = amanecer, resplandecer)"
      }
    ],
    "note": "La Escritura profética es 'bebaióteron' (más firme) que la misma experiencia transfiguradora. La imagen de la lámpara retoma el Sal 119:105. El 'lugar oscuro' (auchmērós tópos) es el mundo presente hasta que amanezca el día escatológico. El verbo diaugázō (amanecer) evoca el lucero de la mañana (phōsphóros) del v.19c: Cristo resplandeciendo en el corazón y en la historia."
  },
  "2pe-1:21": {
    "greek": "οὐ γὰρ θελήματι ἀνθρώπου ἠνέχθη προφητεία ποτέ, ἀλλὰ ὑπὸ πνεύματος ἁγίου φερόμενοι ἐλάλησαν ἀπὸ θεοῦ ἄνθρωποι",
    "translit": "ou gar thelēmati anthrōpou ēnenchthē prophēteia pote, alla hypo pneumatos hagiou pheromenoi elalēsan apo theou anthrōpoi",
    "interlinear": [
      {
        "greek": "οὐ... θελήματι ἀνθρώπου",
        "translit": "ou... thelēmati anthrōpou",
        "gloss": "no... por voluntad humana",
        "parse": "negación + dativo + genitivo (thelēma = voluntad)"
      },
      {
        "greek": "ἠνέχθη προφητεία ποτέ",
        "translit": "ēnenchthē prophēteia pote",
        "gloss": "fue traída profecía alguna vez",
        "parse": "aoristo pasivo + nominativo + adverbio (phero = traer, llevar)"
      },
      {
        "greek": "ὑπὸ πνεύματος ἁγίου φερόμενοι",
        "translit": "hypo pneumatos hagiou pheromenoi",
        "gloss": "por el Espíritu Santo siendo llevados",
        "parse": "preposición + genitivo + participio presente pasivo (hagios = santo)"
      },
      {
        "greek": "ἐλάλησαν ἀπὸ θεοῦ ἄνθρωποι",
        "translit": "elalēsan apo theou anthrōpoi",
        "gloss": "hablaron de parte de Dios hombres",
        "parse": "aoristo + preposición + genitivo + nominativo (laleō = hablar)"
      }
    ],
    "note": "La inspiración no es dictado mecánico sino 'ser llevados' (pherómenoi) por el Espíritu: imagen del velamen hinchado por el viento. Los profetas conservan su personalidad y agencia pero son impulsados por iniciativa divina. La fórmula 'apo theoú ánthrōpoi' (hombres de parte de Dios) subraya el origen divino y el instrumento humano. La Escritura no es producto de voluntad privada (idías epilýseos, v.20)."
  },
  "2pe-2:1": {
    "greek": "ἐγένοντο δὲ καὶ ψευδοπροφῆται ἐν τῷ λαῷ, ὡς καὶ ἐν ὑμῖν ἔσονται ψευδοδιδάσκαλοι οἵτινες παρεισάξουσιν αἱρέσεις ἀπωλείας καὶ τὸν ἀγοράσαντα αὐτοὺς δεσπότην ἀρνούμενοι, ἐπάγοντας ἑαυτοῖς ταχινὴν ἀπώλειαν",
    "translit": "egenonto de kai pseudoprophētai en tō laō, hōs kai en hymin esontai pseudodidaskaloi hoitines pareisaxousin haireseis apōleias kai ton agorasanta autous despotēn arnoumenoi, epagontas heautois tachinēn apōleian",
    "interlinear": [
      {
        "greek": "ψευδοπροφῆται ἐν τῷ λαῷ",
        "translit": "pseudoprophētai en tō laō",
        "gloss": "falsos profetas en el pueblo",
        "parse": "nominativo plural + preposición + dativo (pseudēs = falso, prophētēs = profeta, laos = pueblo)"
      },
      {
        "greek": "ψευδοδιδάσκαλοι",
        "translit": "pseudodidaskaloi",
        "gloss": "falsos maestros",
        "parse": "nominativo plural (didaskalos = maestro)"
      },
      {
        "greek": "αἱρέσεις ἀπωλείας",
        "translit": "haireseis apōleias",
        "gloss": "herejías de perdición",
        "parse": "acusativo plural + genitivo (hairesis = secta, herejía, apōleia = destrucción, perdición)"
      },
      {
        "greek": "τὸν ἀγοράσαντα αὐτοὺς δεσπότην ἀρνούμενοι",
        "translit": "ton agorasanta autous despotēn arnoumenoi",
        "gloss": "al que los compró, Amo, negando",
        "parse": "acusativo + acusativo + acusativo + participio (agorazō = comprar, despótēs = soberano/amo, arneomai = negar)"
      },
      {
        "greek": "ταχινὴν ἀπώλειαν",
        "translit": "tachinēn apōleian",
        "gloss": "destrucción rápida",
        "parse": "acusativo + acusativo (tachinos = veloz)"
      }
    ],
    "note": "El paralelo con Judas 4 es manifiesto: 'falsos maestros' (pseudodidáskaloi, hapax NT) introducirán herejías destructoras. 'Haíreseis apōleías' es genitivo hebraico: herejías que son perdición. El Amo (despótēs) que los compró es Cristo, con eco redentor (cf. 1 Co 6:20; 1 Pe 1:18-19). Negar al despótēs es repudiar la redención: la herejía tiene raíz cristológica y soteriológica, no sólo moral."
  },
  "2pe-2:4": {
    "greek": "εἰ γὰρ ὁ θεὸς ἀγγέλων ἁμαρτησάντων οὐκ ἐφείσατο, ἀλλὰ σειροῖς ζόφου ταρταρώσας παρέδωκεν εἰς κρίσιν τηρουμένους",
    "translit": "ei gar ho theos aggelōn hamartēsantōn ouk epheisato, alla seirois zophou tartarōsas paredōken eis krisin tēroumenous",
    "interlinear": [
      {
        "greek": "ἀγγέλων ἁμαρτησάντων",
        "translit": "aggelōn hamartēsantōn",
        "gloss": "de ángeles que pecaron",
        "parse": "genitivo plural + genitivo participial (hamartanō = pecar)"
      },
      {
        "greek": "οὐκ ἐφείσατο",
        "translit": "ouk epheisato",
        "gloss": "no perdonó",
        "parse": "negación + aoristo medio (pheidomai = perdonar, escatimar)"
      },
      {
        "greek": "σειροῖς ζόφου",
        "translit": "seirois zophou",
        "gloss": "con cadenas de oscuridad",
        "parse": "dativo + genitivo (seiros = cadena, zophos = tiniebla profunda)"
      },
      {
        "greek": "ταρταρώσας",
        "translit": "tartarōsas",
        "gloss": "habiéndolos arrojado al Tártaro",
        "parse": "aoristo participio (tartaróō = arrojar al Tártaro, hapax NT)"
      },
      {
        "greek": "εἰς κρίσιν τηρουμένους",
        "translit": "eis krisin tēroumenous",
        "gloss": "para juicio siendo reservados",
        "parse": "preposición + acusativo + participio presente pasivo (tēreō = guardar, reservar)"
      }
    ],
    "note": "El verbo 'tartaróō' (hapax NT) evoca la mitología griega del Tártaro, prisión subterránea de los condenados. Pedro recurre a la tradición judía de los 'vigilantes' (1 Henoc 12-16; Gn 6:1-4) para ejemplificar el juicio divino. Las cadenas (seiroí) son prisión provisional hasta el juicio final. Si Dios no perdonó a ángeles, menos perdonará a los falsos maestros (argumento a minore ad maius)."
  },
  "2pe-2:9": {
    "greek": "οἶδεν κύριος εὐσεβεῖς ἐκ πειρασμοῦ ῥύεσθαι, ἀδίκους δὲ εἰς ἡμέραν κρίσεως κολαζομένους τηρεῖν",
    "translit": "oiden kyrios eusebeis ek peirasmou rhyesthai, adikous de eis hēmeran kriseōs kolazomenous tērein",
    "interlinear": [
      {
        "greek": "οἶδεν κύριος",
        "translit": "oiden kyrios",
        "gloss": "sabe el Señor",
        "parse": "perfecto indicativo + nominativo (oida = saber, conocer por experiencia)"
      },
      {
        "greek": "εὐσεβεῖς ἐκ πειρασμοῦ ῥύεσθαι",
        "translit": "eusebeis ek peirasmou rhyesthai",
        "gloss": "librar a los piadosos de tentación",
        "parse": "acusativo plural + preposición + genitivo + presente infinitivo (eusebēs = piadoso, peirasmos = prueba, rhyomai = rescatar)"
      },
      {
        "greek": "ἀδίκους... κολαζομένους",
        "translit": "adikous... kolazomenous",
        "gloss": "a los injustos siendo castigados",
        "parse": "acusativo plural + participio presente pasivo (adikos = injusto, kolazō = castigar)"
      },
      {
        "greek": "εἰς ἡμέραν κρίσεως... τηρεῖν",
        "translit": "eis hēmeran kriseōs... tērein",
        "gloss": "para el día del juicio reservar",
        "parse": "preposición + acusativo + genitivo + presente infinitivo (krisis = juicio, tēreō = guardar)"
      }
    ],
    "note": "El verso condensa la teología de la providencia: el Señor 'sabe' (oîden, conocimiento experimental) cómo librar al piadoso de la prueba. La liberación (rhyésthai) no implica ausencia de sufrimiento sino preservación en él. Los injustos son 'reservados' (tēreîn) como los ángeles del v.4: el mismo verbo marca el paralelo judicial. La paciencia divina es oportunista: ahora salva, luego juzgará."
  },
  "2pe-3:9": {
    "greek": "οὐ βραδύνει κύριος τῆς ἐπαγγελίας, ὥς τινες ἡγοῦνται βραδυτῆτα, ἀλλὰ μακροθυμεῖ εἰς ὑμᾶς, μὴ βουλόμενος τινας ἀπολέσθαι ἀλλὰ πάντας εἰς μετάνοιαν χωρῆσαι",
    "translit": "ou bradynei kyrios tēs epaggelias, hōs tines hēgountai bradytēta, alla makrothymei eis hymas, mē boulomenos tinas apolesthai alla pantas eis metanoian chōrēsai",
    "interlinear": [
      {
        "greek": "οὐ βραδύνει κύριος τῆς ἐπαγγελίας",
        "translit": "ou bradynei kyrios tēs epaggelias",
        "gloss": "no tarda el Señor (en cuanto a) la promesa",
        "parse": "negación + presente indicativo + nominativo + genitivo (bradynō = tardar, epaggelia = promesa)"
      },
      {
        "greek": "ἡγοῦνται βραδυτῆτα",
        "translit": "hēgountai bradytēta",
        "gloss": "(algunos) consideran (como) tardanza",
        "parse": "presente medio + acusativo (hēgeomai = considerar, bradytēs = lentitud)"
      },
      {
        "greek": "μακροθυμεῖ εἰς ὑμᾶς",
        "translit": "makrothymei eis hymas",
        "gloss": "es paciente para con vosotros",
        "parse": "presente indicativo + preposición + acusativo (makrothymeō = ser longánime)"
      },
      {
        "greek": "μὴ βουλόμενος τινας ἀπολέσθαι",
        "translit": "mē boulomenos tinas apolesthai",
        "gloss": "no queriendo que ninguno perezca",
        "parse": "negación + participio presente + acusativo + aoristo infinitivo (boulomai = querer, apollymi = perecer)"
      },
      {
        "greek": "πάντας εἰς μετάνοιαν χωρῆσαι",
        "translit": "pantas eis metanoian chōrēsai",
        "gloss": "que todos procedan al arrepentimiento",
        "parse": "acusativo + preposición + acusativo + aoristo infinitivo (metanoia = arrepentimiento, chōreō = ir, llegar a)"
      }
    ],
    "note": "La 'tardanza' (bradýtēta) es reapropiada como makrothymía: la paciencia divina busca el arrepentimiento. La voluntad de Dios (no queriendo que ninguno perezca) es universal en su oferta pero eficaz en los que se convierten: no universalismo, sino urgencia evangelística. El verbo 'chōrēsai' (llegar a) implica espacio para arrepentirse: el tiempo de la parusía es kairós misionero. El reloj de Dios corre a favor del pecador."
  },
  "2pe-3:10": {
    "greek": "ἥξει δὲ ἡ ἡμέρα κυρίου ὡς κλέπτης, ἐν ᾗ οἱ οὐρανοὶ ῥοιζηδὸν παρελεύσονται, στοιχεῖα δὲ καυσούμενα λυθήσεται, καὶ γῆ καὶ τὰ ἐν αὐτῇ ἔργα εὑρεθήσεται",
    "translit": "hexei de hē hēmera kyriou hōs kleptēs, en hē hoi ouranoi rhoizēdon pareleusontai, stoicheia de kausomena lythēsetai, kai gē kai ta en autō erga heurethēsetai",
    "interlinear": [
      {
        "greek": "ἥξει... ἡ ἡμέρα κυρίου",
        "translit": "hexei... hē hēmera kyriou",
        "gloss": "vendrá... el día del Señor",
        "parse": "futuro indicativo + nominativo + genitivo (hēmera = día, kyrios = Señor)"
      },
      {
        "greek": "ὡς κλέπτης",
        "translit": "hōs kleptēs",
        "gloss": "como ladrón",
        "parse": "comparativo + nominativo (kleptēs = ladrón)"
      },
      {
        "greek": "οἱ οὐρανοὶ ῥοιζηδὸν παρελεύσονται",
        "translit": "hoi ouranoi rhoizēdon pareleusontai",
        "gloss": "los cielos con estruendo pasarán",
        "parse": "nominativo plural + adverbio + futuro medio (rhoizēdon = con silbido, estruendo; parerchomai = pasar)"
      },
      {
        "greek": "στοιχεῖα δὲ καυσούμενα λυθήσεται",
        "translit": "stoicheia de kausomena lythēsetai",
        "gloss": "y los elementos ardiendo serán deshechos",
        "parse": "nominativo plural + participio futuro pasivo + futuro pasivo (stoicheia = elementos, kaiō = quemar, lyō = disolver)"
      },
      {
        "greek": "τὰ... ἔργα εὑρεθήσεται",
        "translit": "ta... erga heurethēsetai",
        "gloss": "las obras serán halladas/expuestas",
        "parse": "nominativo plural + futuro pasivo (heuristicos; variante textual: 'heurethēsetai' o 'katakaēsetai' = serán quemadas)"
      }
    ],
    "note": "El 'día del Señor' (hēméra Kyríou) es categoría profética (Sof 1:14-18; Jl 2:31) reactualizada: irrupción final de Dios. La imagen del ladrón (kléptēs) retoma a Jesús (Mt 24:43; Lc 12:39) y a Pablo (1 Ts 5:2). Los 'stoicheía' pueden ser elementos químicos, astros o principios cósmicos: la creación se disuelve en purificación. La variante 'heurethēsetai' (serán halladas/expuestas) o 'katakaēsetai' (serán quemadas) refleja tradiciones textuales: en cualquier caso, las obras humanas quedan al descubierto."
  },
  "2pe-3:13": {
    "greek": "καινοὺς δὲ οὐρανοὺς καὶ γῆν καινὴν κατὰ τὸ ἐπάγγελμα αὐτοῦ προσδοκῶμεν, ἐν οἷς δικαιοσύνη κατοικεῖ",
    "translit": "kainous de ouranous kai gēn kainēn kata to epaggelma autou prosdokōmen, en hois dikaiosynē katoikei",
    "interlinear": [
      {
        "greek": "καινοὺς οὐρανοὺς καὶ γῆν καινὴν",
        "translit": "kainous ouranous kai gēn kainēn",
        "gloss": "cielos nuevos y tierra nueva",
        "parse": "acusativos plural + acusativo singular (kainos = nuevo en calidad, no en tiempo)"
      },
      {
        "greek": "κατὰ τὸ ἐπάγγελμα αὐτοῦ",
        "translit": "kata to epaggelma autou",
        "gloss": "conforme a su promesa",
        "parse": "preposición + acusativo + genitivo (epaggelma = promesa, eco de Is 65:17; 66:22)"
      },
      {
        "greek": "προσδοκῶμεν",
        "translit": "prosdokōmen",
        "gloss": "esperamos",
        "parse": "presente subjuntivo (prosdokaō = aguardar, esperar con tensión)"
      },
      {
        "greek": "ἐν οἷς δικαιοσύνη κατοικεῖ",
        "translit": "en hois dikaiosynē katoikei",
        "gloss": "en los cuales mora la justicia",
        "parse": "preposición + dativo + nominativo + presente indicativo (dikaiosynē = justicia, katoikeō = habitar, morar permanentemente)"
      }
    ],
    "note": "Pedro cita Is 65:17 (cf. 66:22): 'cielos nuevos y tierra nueva' es herencia profética cumplida en Cristo. 'Kainós' significa nuevo en calidad, no en tiempo (vs. 'néos'). La justicia habita (katoikeî) en el nuevo cosmos: la inhabitación de la justicia reemplaza la injusticia presente. La esperanza cristiana no es huida del mundo sino recreación escatológica (cf. Ap 21:1)."
  },
  "2pe-3:18": {
    "greek": "αὐξάνετε δὲ ἐν χάριτι καὶ γνώσει τοῦ κυρίου ἡμῶν καὶ σωτῆρος Ἰησοῦ Χριστοῦ, αὐτῷ ἡ δόξα καὶ νῦν καὶ εἰς ἡμέραν αἰῶνος",
    "translit": "auxanete de en chariti kai gnōsei tou kyriou hēmōn kai sōtēros Iēsou Christou, autō hē doxa kai nyn kai eis hēmeran aiōnos",
    "interlinear": [
      {
        "greek": "αὐξάνετε",
        "translit": "auxanete",
        "gloss": "creced",
        "parse": "presente imperativo activo (auxanō = hacer crecer, crecer)"
      },
      {
        "greek": "ἐν χάριτι καὶ γνώσει",
        "translit": "en chariti kai gnōsei",
        "gloss": "en gracia y (en) conocimiento",
        "parse": "preposición + dativo + dativo (charis = gracia, gnōsis = conocimiento)"
      },
      {
        "greek": "τοῦ κυρίου ἡμῶν καὶ σωτῆρος Ἰησοῦ Χριστοῦ",
        "translit": "tou kyriou hēmōn kai sōtēros Iēsou Christou",
        "gloss": "de nuestro Señor y Salvador Jesucristo",
        "parse": "genitivos articular + genitivo (kyrios = Señor, sōtēr = Salvador, doble título cristológico)"
      },
      {
        "greek": "αὐτῷ ἡ δόξα",
        "translit": "autō hē doxa",
        "gloss": "a él (sea) la gloria",
        "parse": "dativo + nominativo (doxa = gloria)"
      },
      {
        "greek": "καὶ νῦν καὶ εἰς ἡμέραν αἰῶνος",
        "translit": "kai nyn kai eis hēmeran aiōnos",
        "gloss": "tanto ahora como para el día de la eternidad",
        "parse": "adverbio + preposición + acusativo + genitivo (aiōn = eterno)"
      }
    ],
    "note": "La doxología final condensa la tesis de la carta: 'creced' (auxánete) en gracia y conocimiento. La gracia (cháris) y el conocimiento (gnōsis) enmarcan la espiritualidad cristiana desde el saludo (1:2) hasta el cierre (3:18). El doble título 'Señor y Salvador' aplicado a Cristo subraya su deidad y obra. La gloria a Cristo 'ahora y hasta el día de la eternidad' sella la esperanza escatológica con adoración: la vida cristiana se cierra donde comenzó, en la doxología."
  }
};

const ADDITIONAL_COMMENTS = {
  "w1": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "El saludo combina servidumbre y apostolado: Pedro se presenta primero como siervo, después como apóstol. La inversión del orden paulino ('siervo de Jesucristo, llamado a ser apóstol') es deliberada: la autoridad nace del servicio. La 'fe igualmente preciosa' niveliza a judíos y gentiles en el mismo don, sin cristianismo de segunda clase."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "El título 'Dios y Salvador Jesucristo' (1:1) aplica a Cristo la fórmula del culto imperial ('theos kai sōtēr'), subvirtiendo la pretensión cesarista. La gracia y la paz multiplicadas 'en el conocimiento' (epígnosis) anticipan el leitmotiv de la carta: la espiritualidad cristiana es crecimiento en epígnosis, no mera gnosis."
    }
  ],
  "w2": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "El 'divino poder' (theías dynámeos) de Cristo provee todo lo necesario para vida y piedad. La ética cristiana no nace del esfuerzo autónomo sino de un recurso divino ya donado. El llamamiento es 'por su gloria y excelencia': respondemos a la hermosura divina, no a un deber abstracto. La vocación cristiana es estética antes que moral."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas",
      "text": "Crisóstomo comenta que Cristo no nos llamó dejándonos sin recursos, sino que 'todo lo necesario para vida y piedad' fue donado con su llamado. La suficiencia divina no excusa la diligencia humana (v.5) sino que la fundamenta. El poder que llama es el mismo que sustenta el crecimiento."
    }
  ],
  "w3": [
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "La 'participación en la naturaleza divina' debe leerse en clave reformada: comunión moral con Dios mediante las promesas, no absorción ontológica. La meta es la santidad ('habiendo huido de la corrupción'). Bavinck distingue la unión hipostática (Cristo) de la unión mística (creyentes): la gracia participa sin deificar la criatura."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters (For Everyone)",
      "text": "Wright lee 'theías koinonoí fýseos' como vocación humana original: Adán fue creado para reflejar a Dios; en Cristo, la humanidad caída recupera su destino. La santificación es re-creación: volver a ser lo que fuimos llamados a ser. La 'naturaleza divina' es la vida de Dios comunicada, no absorbida, en el creyente."
    }
  ],
  "w4": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "La escalera de ocho virtudes no es sucesiva sino constelar: cada virtud 'provee' (epichorēgēsate) a la siguiente como el coreuta sostiene al compañero. La metáfora del coro griego subraya la comunión virtuosa. La lista cierra con 'amor' (agápē), corona del edificio cristiano: sin amor, las demás virtudes son ruido (1 Co 13)."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Sobre la Trinidad",
      "text": "Para Agustín, la cadena virtuosa de 2 Pe 1:5-7 es jerarquía del amor: la fe se abre en virtud, la virtud en conocimiento, y todo culmina en caridad. El amor es forma de las virtudes: sin él, el conocimiento se vuelve soberbia y la paciencia, estoicismo. La gracia divina sostiene toda la cadena, desde la fe hasta el amor."
    }
  ],
  "w5": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "El conocimiento de Cristo (epígnosis) no es estéril: produce fruto ético. Las virtudes del v.5-7 son antídoto contra el ocio (árgoi) y la esterilidad (ákarpoi) que acechan al creyente. La gnosis falsa de los herejes produce libertinaje (2:18-19); el epígnosis verdadero produce obediencia activa y fructífera."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Segunda Epístola de Pedro",
      "text": "Calvino lee el v.8 como prueba de la fe verdadera: donde las virtudes abundan, la fe es auténtica; donde faltan, la fe es fingida. El conocimiento de Cristo es criterio de legitimidad: la fe sin fruto no es fe sino simulación. La santificación es evidencia externa de la justificación interior."
    }
  ],
  "w6": [
    {
      "author": "Síntesis basada en Scot McKnight · 2 Peter (IVPNTC)",
      "text": "La ceguera (typhlós) del creyente estancado es síntoma de amnesia: ha olvidado la purificación de sus antiguos pecados. La santificación progresiva es ejercicio de memoria: recordar el bautismo y el perdón para sostener el crecimiento. El olvido del fundamento gracioso engendra tibieza y apertura al error."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry comenta que olvidar la purificación es el primer paso hacia la apostasía. Quien no recuerda lo que fue y lo que Cristo hizo por él pierde la gratitud que sostiene la ética. La ceguera aquí es moral, no intelectual: la vista corta (myōpazōn) del creyente se cura renovando la memoria de la gracia recibida."
    }
  ],
  "w7": [
    {
      "author": "Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)",
      "text": "Hacer firme la vocación no es asegurar la elección por obras, sino vivir coherentemente con el llamado. La 'entrada abundante' (epichorēgēthḗsetai) al reino eterno combina imagen cívica y litúrgica: el creyente entra como ciudadano honrado en la ciudad escatológica. El verbo retoma la metáfora del coro del v.5."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles of Paul the Apostle to the Colossians and to Philemon",
      "text": "Bruce conecta 2 Pe 1:10-11 con Filipenses 2:12: 'ocupaos en vuestra salvación con temor y temblor'. La firmeza de la vocación se evidencia en la perseverancia activa. La certeza escatológica (entrada al reino eterno) no anula la diligencia presente, sino que la motiva: el futuro sostenido por gracia produce ética presente."
    }
  ],
  "w8": [
    {
      "author": "Síntesis basada en Craig Keener · 1-2 Peter, Jude (New Cambridge Bible)",
      "text": "La 'partida' (éxodos) de Pedro es vocablo cargado: evoca el éxodo israelita, la salida de Egipto rumbo a la tierra prometida. La muerte cristiana es éxodo: salida del cuerpo-tienda (cf. 2 Co 5:1) rumbo a la morada eterna. La pedagogía del recuerdo es pastoral: no se enseña por novedad sino por fidelidad al depósito."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · Kept by the Power of God",
      "text": "Marshall lee el testamento petrino como paradigma de perseverancia terminal: sabiendo que morirá pronto, Pedro no busca novedades sino reafirmar lo esencial. La fe que se transmite es memoria viva, no especulación. La partida inminente confiere urgencia pastoral: después de él, los destinatarios deberán sostenerse con las verdades recibidas."
    }
  ],
  "w9": [
    {
      "author": "Síntesis basada en Richard Hays · Reading Backwards",
      "text": "La transfiguración funciona como prenda de la parusía: la 'majestad' (megaleiótos) vista en el monte anticipa el poder con que Cristo vendrá. Pedro apela al testimonio ocular (époplai) y auditivo (la voz del Padre) contra los falsos maestros que acusan a los apóstoles de fabular. El 'monte santo' evoca el Sinaí: la nueva revelación cumple la antigua."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay nota que Pedro contrapone el 'fábula artificiosa' (sesofisménois mýthois) de los herejes al testimonio apostólico ocular. La fe cristiana no es mito sino acontecimiento atestiguado. La voz del Padre ('Este es mi Hijo amado') identifica a Jesús como el Siervo (Is 42:1) y el Hijo del Salmo 2: la transfiguración condensa la cristología del AT."
    }
  ],
  "w10": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "La palabra profética es 'más segura' (bebaióteron) que la misma experiencia transfiguradora: la Escritura trasciende el éxtasis. La imagen de la lámpara (lýchnos) en lugar oscuro (auchmērós tópos) retoma el Sal 119:105. La Escritura guía hasta que Cristo amanezca en el corazón (phōsphóros) y en la historia (parusía)."
    },
    {
      "author": "Síntesis basada en J.I. Packer · God Has Spoken",
      "text": "Packer subraya que la suficiencia de la Escritura (principio reformado) tiene raíz aquí: la 'palabra profética más segura' es criterio por encima de toda experiencia subjetiva. La lámpara guía en el lugar oscuro del mundo presente. El creyente que descuida la Escritura queda a merced del misticismo y la subjetividad."
    }
  ],
  "w11": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "La inspiración no es dictado mecánico sino 'ser llevados' (pherómenoi) por el Espíritu: imagen del velamen hinchado por el viento. Los profetas conservan su personalidad y agencia pero son impulsados por iniciativa divina. La Escritura no es producto de voluntad privada (idías epilýseos): la hermenéutica es comunitaria y humilde."
    },
    {
      "author": "Síntesis basada en B.B. Warfield · The Inspiration and Authority of the Bible",
      "text": "Warfield lee 2 Pe 1:21 como texto clásico de la doctrina de la inspiración: los profetas 'fueron llevados' por el Espíritu, no como instrumentos pasivos sino como agentes activos impulsados divinamente. La iniciativa es del Espíritu; la instrumentalidad es humana. La doctrina garantiza la unidad y autoridad de la Escritura."
    }
  ],
  "w12": [
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "La fe de los destinatarios es 'de igual valor' (isótimon) que la de los apóstoles: no hay cristianismo de segunda clase. El título 'Dios y Salvador' (theoú kai sōtēros) aplicado a Cristo afirma su deidad en términos propios del culto imperial, subvirtiendo el poder de César. La fe preciosa es don recibido, no conquista humana."
    },
    {
      "author": "Síntesis basada en N.T. Wright · The Resurrection of the Son of God",
      "text": "Wright lee 'la justicia de nuestro Dios y Salvador Jesucristo' como fórmula alta de cristología: Cristo es Dios y Salvador, fuente de la justicia que dona la fe preciosa. La justificación por la fe en 2 Pedro tiene rostro cristológico: la fe es don de Cristo, no mérito humano. La igualdad de la fe niveliza judíos y gentiles."
    }
  ],
  "w13": [
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "El llamado de Dios es 'por su gloria y excelencia' (idía dóxei kai aretē): no respondemos a un deber abstracto sino a la hermosura divina. La aretē griega, virtud heroica, es reapropiada como atributo de Cristo que irradia y convoca. La vocación cristiana es estética antes que moral: la belleza de Cristo nos llama."
    },
    {
      "author": "Síntesis basada en John Piper · God's Passion for God's Glory",
      "text": "Piper lee el llamamiento 'por su gloria' como teocéntrico: Dios nos llama para manifestar su propia hermosura, no porque seamos dignos. La gloria de Dios es fin último de la creación y de la redención. La aretē de Cristo que irradia en el llamamiento es la misma que produce la virtud del creyente (v.5): la fuente determina el fruto."
    }
  ],
  "w14": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "El paralelo con Judas 4-16 es manifiesto. Pedro recurre a la tipología veterotestamentaria: como hubo falsos profetas en Israel, los habrá en la iglesia. La 'herejía destructora' (haíreseis apōleías) no es desviación teológica menor sino abandono del Señor (despóten) que los rescató. Negar al Kyrios es apostasía radical con raíz cristológica. La voz apostólica converge con Judas: la herejía libertina es negación práctica del Señorío de Cristo."
    },
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner nota que el 'despótes' (Soberano/Amo) que los rescató es Cristo: el verbo 'agorazō' (comprar) tiene eco redentor (cf. 1 Co 6:20; 1 Pe 1:18-19). Negar al Amo que los compró es repudiar la redención. La herejía no es desviación intelectual sino raíz cristológica y soteriológica: la doctrina falsa siempre compromete quién es Cristo y qué hizo."
    }
  ],
  "w15": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "El 'camino' (hodós) era el nombre del cristianismo primitivo (Hch 9:2; 19:9,23). Las disoluciones (aselgeíais) de los falsos maestros exponen al evangelio al escarnio público. El libertino no destruye solo su vida: arrastra a muchos y blasfema la verdad. La ética es apologética: la santidad defiende al evangelio ante el mundo."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que la 'blasfemia del camino' en 2 Pe 2:2 evoca la crítica pagana al cristianismo (cf. Ro 2:24). Los falsos maestros dan a los gentiles ocasión para burlarse del evangelio. La santidad comunitaria no es lujo espiritual sino estrategia misionera: la impureza de los miembros arrastra el nombre de Cristo por el lodo."
    }
  ],
  "w16": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "La avaricia (pleonexía) convierte la predicación en 'mercadería' (emporeúsontai): los creyentes son explotados con palabras fabricadas. El juicio divino 'no se duerme' (où kathéudei): la paciencia de Dios no es impotencia. El verbo comercial subvierte el evangelio en producto de consumo, anticipando los abusos medievales y modernos."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Segunda Epístola de Pedro",
      "text": "Calvino lee las 'palabras fingidas' (plastois lógois) como paradigma de la predicación mercenaria: el falso maestro fabrica discurso para lucrar. La codicia pastoral es prostitución del oficio. La condenación 'no se tarda' (ou bradýnei): aunque parezca tardar, el reloj de Dios marcha. El lucro a costa del evangelio atrae segura perdición."
    }
  ],
  "w17": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Pedro apela a tradiciones judías sobre los 'vigilantes' (1 Henoc 12-16), los ángeles que transgredieron y fueron encadenados en el Tártaro. El abismo (seiroi zófou) es prisión provisional hasta el juicio. Si Dios no perdonó a ángeles, menos perdonará a falsos maestros que desprecian su autoridad: argumento a minore ad maius."
    },
    {
      "author": "Síntesis basada en G.K. Beale · The Book of Revelation (NIGTC)",
      "text": "Beale conecta el Tártaro de 2 Pe 2:4 con el 'abismo' (ábussos) de Apocalipsis 9 y 20: prisión de seres demoníacos hasta el juicio. La tradición judía de los vigilantes caídos (Gn 6:1-4 interpretado) subyace al lenguaje pedrino. La caída angélica es paradigma del juicio divino: ni los seres celestiales transgreden impunemente."
    }
  ],
  "w18": [
    {
      "author": "Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)",
      "text": "Noé es 'octavo' (ógdōon), enumeración que evoca la tradición judía del octavo justo (cf. 2 Enoc). Su predicación (kēryx) halló eco sólo en siete oyentes: su familia. Dios preserva al justo en medio del juicio. El patrón (juicio mundial + remanente salvado) tipifica el día del Señor: la paciencia divina espera durante la predicación."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Creation and Fall",
      "text": "Bonhoeffer lee a Noé como tipo de Cristo: el justo que peregrina en medio de la generación impía. El arca es imagen de la Iglesia: la comunidad de los salvados en medio del juicio. La predicación de Noé es paradigma pastoral: anunciar justicia en una generación sorda. La paciencia de Dios esperó 'en los días de Noé' (1 Pe 3:20)."
    }
  ],
  "w19": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "Lot es 'justo' no por heroísmo sino por la atormentada sensibilidad de su alma (kataponoúmenon). La santidad dolida es también santidad. Pedro recurre a Sodoma como paradigma del juicio escatológico sobre la impureza sexual. Dios sabe librar al piadoso de la prueba y reservar al injusto: la teología del remanente se aplica a la escatología."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas",
      "text": "Crisóstomo subraya que Lot 'afligía cada día su alma justa': la santidad no es insensibilidad sino dolor ante el mal. La convivencia con los impíos no es neutralidad sino tormento. Dios libra al justo afligido y juzga al impío impenitente. La piedad en medio de la corrupción es prueba de vida, no de debilidad."
    }
  ],
  "w20": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "El verso condensa la teología de la providencia: Dios conoce (oîden) cómo librar al piadoso de la prueba (peirasmoû). Liberación no significa ausencia de sufrimiento sino preservación en él. El juicio puede tardar, pero está reservado: la paciencia divina tiene fecha escatológica. El mismo verbo 'tēreō' une a ángeles, injustos y piadosos."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · Kept by the Power of God",
      "text": "Marshall lee el v.9 como fundamento de la perseverancia de los santos: Dios mismo libra al piadoso. La prueba no supera la capacidad divina de preservación. La imagen de 'reservar' (tērein) al injusto para el juicio es doble cara: lo que es gracia para el piadoso es condenación para el impío. La providencia es selectiva según la alianza."
    }
  ],
  "w21": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Los falsos maestros desprecian 'señorío' (kyriótētos), término técnico para potestades angélicas o autoridades civiles. Su libertad es carnal: andan 'según la carne en deseos de inmundicia'. Hablan de lo que ignoran como bestias irracionales: el libertinaje intelectual y moral es siempre pareja."
    },
    {
      "author": "Síntesis basada en Judas (paralelo) · Carta de Judas 8-10",
      "text": "El paralelo de Judas 8-10 ilumina: mientras los ángeles no pronuncian juicio de maldición contra las potestades caídas (cf. Jud 9: Miguel y el diablo), los falsos maestros sí blasfeman. La soberbia es índice de ceguera. La impiedad llega al banquete (ágape): comen con los creyentes y manchan la mesa común."
    }
  ],
  "w22": [
    {
      "author": "Síntesis basada en Scot McKnight · 2 Peter (IVPNTC)",
      "text": "Balaam es el profeta a sueldo, paradigma del falso maestro movido por avaricia. La asna muda habla con más sentido que el profeta cegado por el lucro. Pedro recurre al AT para retratar a sus contemporáneos: la codicia convierte al maestro en más irracional que la bestia. Balaam reaparece en Apocalipsis 2:14 como tipo de los falsos maestros."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham nota que la tradición judía amplificó la figura de Balaam (Filón, Josefo, targumes) como arquetipo del codicioso. Pedro se apoya en esta tradición para denunciar a los falsos maestros contemporáneos. La asna que habla es ironía profética: la bestia reconoce al ángel de Jehová que el profeta no ve. La avaricia ciega más que la bestia muda."
    }
  ],
  "w23": [
    {
      "author": "Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)",
      "text": "Las imágenes (fuentes secas, niebla barrida) comunican esterilidad e inconsistencia. Los falsos maestros prometen agua viva pero son cisternas rotas (cf. Jr 2:13). La oscuridad reservada (zófos) retoma el abismo de los ángeles caídos (v.4): el juicio es tiniebla eterna para quienes rechazaron la luz."
    },
    {
      "author": "Síntesis basada en Judas (paralelo) · Carta de Judas 12-13",
      "text": "El paralelo de Judas 12-13 amplifica las imágenes: 'nubes sin agua, árboles otoñales sin fruto, olas impetuosas del mar, estrellas errantes'. La esterilidad es marca del falso maestro: promete y no da, ofrece vida y produce muerte. La oscuridad reservada es el zófos eterno, prisión paralela al Tártaro de los ángeles caídos."
    }
  ],
  "w24": [
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "La paradoja del falso libertino: promete libertad y esclaviza. La verdadera libertad cristiana (Gá 5:13) es servicio por amor; la falsa es licencia que esclaviza a la corrupción (fthorá). Las palabras infladas (hyperógka) son retórica vacía: el carismático sin doctrina es peligro pastoral. La verdadera libertad requiere verdad."
    },
    {
      "author": "Síntesis basada en Martin Lutero · La libertad cristiana",
      "text": "Lutero leería 2 Pe 2:19 como confirmación de su tesis: 'cristiano es siervo libre de todos y siervo de todos'. La falsa libertad esclaviza porque rechaza la verdad. La verdadera libertad sirve por amor, no se aprovecha por licencia. Los falsos maestros prometen lo que no pueden dar: la libertad sin verdad es nueva esclavitud."
    }
  ],
  "w25": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "El estado post-apostata es peor que el anterior: la luz conocida y rechazada endurece. Los dos proverbios (perro, puerca) son crudos a propósito: la apostasía vuelve al ser humano a su condición animal. El conocimiento sin santificación es peligrosísimo: amplifica el juicio. La caída final tras la iluminación es irreversible."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Institución de la religión cristiana",
      "text": "Calvino distingue iluminación común de regeneración verdadera: los apóstatas de 2 Pe 2:20 fueron iluminados pero no regenerados. Su caída prueba que nunca fueron injertados vitalmente. El conocimiento del Señor sin entrega es blasfemia mayor. La gracia común endurece cuando se rechaza: el estado post-apostata es peor que el de ignorancia."
    }
  ],
  "w26": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Tres verbos aseguran la certeza del juicio: 'no se tarda' (où bradýnei), 'no se duerme' (où kathéudei), 'perecerán' (ftharēsontai). El lenguaje judicial es técnico y deliberado. Frente al escepticismo escatológico del cap. 3, Pedro ya aquí declara: la condenación es un reloj en marcha. La paciencia de Dios es temporal, no infinita."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee la doble negación ('no se tarda', 'no se duerme') como teología reformada del juicio cierto: la paciencia divina no anula la justicia, sólo la pospone para dar lugar al arrepentimiento. La condenación del impío es artículo de fe. Negar el juicio es negar a Dios mismo como juez. El reloj escatológico marcha, aunque el burlador lo ignore."
    }
  ],
  "w27": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Los ángeles no se atreven a blasfemar contra las potestades caídas (cf. Jud 9: Miguel y el diablo); los falsos maestros sí. La soberbia es índice de ceguera. La impiedad llega al banquete (ágape): comen con los creyentes y manchan la mesa común. La herejía se detecta en la fraternidad rota."
    },
    {
      "author": "Síntesis basada en Judas (paralelo) · Carta de Judas 9",
      "text": "El paralelo de Judas 9 (Miguel y el cuerpo de Moisés) subraya el contraste: el arcángel no se atreve a proferir juicio de maldición, sino que dice 'el Señor te reprenda'. Los falsos maestros, en cambio, blasfeman de potestades superiores. La reverencia angélica es medida de la soberbia humana. La humildad es criterio de ortodoxia."
    }
  ],
  "w28": [
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters (For Everyone)",
      "text": "Pedro explicita su pedagogía: despertar (diégeírein) la mente pura mediante el recuerdo. La revelación tiene tres instancias —profetas, Cristo, apóstoles— que forman una sola cadena. La herejía siempre rompe el eslabón; la ortodoxia lo recibe entero. Memoria y exhortación son gemelas: la fidelidad es ejercicio de memoria viva."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · New Testament Theology",
      "text": "Marshall nota la 'tripartición' profetas-apóstoles-Cristo como canon emergente: la palabra apostólica se equipara a la profética y se origina en el mandamiento del Señor. La autoridad apostólica no es innovación sino recepción del mandamiento de Cristo. La sucesión no es institucional sino doctrinal: la verdad recibida, transmitida intacta."
    }
  ],
  "w29": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "El 'burlador' (empaíktai) delata la atmósfera cultural del escepticismo helenístico sobre el cosmos: el uniformitarismo ('todo permanece así') era un argumento estoico y epicúreo contra la providencia. Pedro no discute filosofía sino que rebate con la memoria creacional y el juicio pasado (diluvio). El escepticismo es raíz moral, no intelectual."
    },
    {
      "author": "Síntesis basada en Craig Keener · 1-2 Peter, Jude (New Cambridge Bible)",
      "text": "Keener nota que el argumento del burlador ('todo sigue igual desde la creación') era común en el escepticismo epicúreo y estoico sobre la providencia divina. Pedro lo rebate apelando al diluvio: el cosmos mismo fue juzgado por la palabra creadora. El uniformitarismo es ceguera voluntaria: ignora el pasado y niega el futuro."
    }
  ],
  "w30": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "El argumento de los burladores ('todo sigue igual') se desmorona ante el diluvio: el cosmos mismo fue juzgado por la palabra creadora. 'Ignorar voluntariamente' (thélontas lanthánein) es la ceguera culpable: no es falta de información sino rechazo del Creador. La creación y el juicio son obras de la misma palabra."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee la creación y el juicio como dos obras de la misma palabra divina. La creación ex nihilo por la palabra funda la posibilidad del juicio por la palabra. El uniformitarismo del burlador es epistemológicamente ateo: niega la intervención divina en el cosmos. La memoria creacional es criterio de la esperanza escatológica."
    }
  ],
  "w31": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "La misma palabra que creó (v.5) y juzgó con agua (v.6) reserva ahora para el fuego (v.7). El juicio por fuego recoge la tradición profética (Is 66, Mal 4). El cosmos no es estable: es prisión provisional de los impíos. El día del juicio es también 'día de la perdición': un solo evento, dos resultados."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce nota que el fuego como medio de juicio escatológico recoge la tradición profética (Is 66:15-16; Mal 4:1; Sof 1:18) y se proyecta al Nuevo Testamento (Mt 3:12; 2 Ts 1:7-8; Ap 20:9). La palabra creadora es palabra judicial: lo que Dios sostiene, Dios puede disolver. La paciencia actual no anula la condenación futura."
    }
  ],
  "w32": [
    {
      "author": "Síntesis basada en J.N.D. Kelly · A Commentary on the Epistles of Peter and Jude (HNTC)",
      "text": "Pedro cita el Sal 90:4 textualmente: la eternidad de Dios relativiza la cronología humana. No es alegoría milenarista sino teología del tiempo: la 'tardanza' es paciencia, no abandono. El creyente vive en el tiempo de Dios, no en la urgencia del burlador. La eternidad divina es criterio de la paciencia escatológica."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · La ciudad de Dios",
      "text": "Para Agustín, el Sal 90:4 citado en 2 Pe 3:8 relativiza la cronología humana sin abolir el tiempo. La eternidad de Dios no es infinidad temporal sino presencia total. El 'milenarismo' carnal (Ciudad de Dios XX) es rechazado: el reino milenario es la era presente de la Iglesia. La paciencia divina se mide en siglos, no en horas."
    }
  ],
  "w33": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "La 'tardanza' (bradýtēta) de la parusía se revela como makrothymía: la paciencia divina busca el arrepentimiento (metánoian). La voluntad de Dios es universal en su oferta pero efectiva en los que se convierten. No es universalismo: es urgencia evangelística. El reloj de Dios corre a favor del pecador."
    },
    {
      "author": "Síntesis basada en John Piper · The Pleasures of God",
      "text": "Piper lee 2 Pe 3:9 como teología de la paciencia evangelística: Dios demora la parusía porque se deleita en la conversión. La 'voluntad' de que ninguno perezca es prescriptiva, no decretal: llama a todos, salva a los que se convierten. La paciencia divina es evangelística: cada día de tardanza es día de gracia para el pecador."
    }
  ],
  "w34": [
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters (For Everyone)",
      "text": "El 'día del Señor' (hēméra Kyríou) es categoría profética (cf. Sof 1, Jl 2): irrupción de Dios en la historia para juzgar y salvar. La imagen del ladrón (kleftēs) retoma a Jesús (Mt 24:43) y a Pablo (1 Ts 5:2). Los 'elementos' (stoicheía) —quizá principios cósmicos o astros— arden: la creación se purifica por fuego."
    },
    {
      "author": "Síntesis basada en G.K. Beale · The Book of Revelation (NIGTC)",
      "text": "Beale conecta el 'día del Señor como ladrón' de 2 Pe 3:10 con Apocalipsis 3:3 y 16:15: la venida escatológica sorpresiva es motivo de vigilancia activa. Los 'stoicheía' ardiendo evocan la disolución cósmica de Apocalipsis 20:11: la tierra y el cielo huyeron de la presencia del que se sienta en el trono. La purificación por fuego precede a la nueva creación."
    }
  ],
  "w35": [
    {
      "author": "Síntesis basada en Scot McKnight · 2 Peter (IVPNTC)",
      "text": "La escatología genera ética: si el cosmos se purifica, la vida del creyente debe purificarse ya. 'Esperar y apresurar' (speúdontes) es paradoja: la oración y la santidad adelantan el día de Dios. La piedad (eúsébeia) es la traducción práctica de la esperanza escatológica. La ética nace de la esperanza, no del miedo."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays lee 2 Pe 3:11-12 como paradigma de la ética escatológica: la santidad comunitaria 'apresura' la parusía. La esperanza no es pasiva sino activa: la oración 'venga tu reino' (Mt 6:10) tiene contrapartida pedrina. La piedad cristiana es anticipación del nuevo cosmos donde mora la justicia. La ética es escatología en acción."
    }
  ],
  "w36": [
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Pedro cita Is 65:17 (cf. 66:22): la promesa de cielos nuevos y tierra nueva es herencia profética cumplida en Cristo. 'Mora la justicia' (katoikeî dikaiosýne) caracteriza el nuevo cosmos: la inhabitación de la justicia reemplaza la injusticia presente. La esperanza cristiana no es huida sino recreación."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Surprised by Hope",
      "text": "Wright lee 2 Pe 3:13 como teología de la nueva creación: no es huida del mundo sino su transformación. La justicia que mora en el nuevo cosmos es la misma justicia que los creyentes deben anticipar ya en su conducta santa (v.11,14). La esperanza escatológica es vocación ética: vivir hoy la justicia que habitará mañana."
    }
  ],
  "w37": [
    {
      "author": "Síntesis basada en Gene Green · Jude and 2 Peter (BECNT)",
      "text": "La esperanza del juicio engendra diligencia (spoudásate): ser hallados 'sin mancha' (ásphiloi) e 'irreprensibles' (anemphleítoi) y 'en paz' (en eirḗne). La paz no es ausencia de conflicto sino reconciliación con Dios. La escatología no es pánico sino sosiego activo: aguardar al Señor en paz es ya participar de su paz."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Segunda Epístola de Pedro",
      "text": "Calvino lee el v.14 como santificación escatológica: la esperanza del día del Señor purifica al creyente (cf. 1 Jn 3:3). La paz es shalom: integridad ante Dios, no tranquilidad psicológica. Ser hallado sin mancha no es mérito sino fruto de la gracia que obra en quien aguarda al Señor. La vigilancia es activa, no ansiosa."
    }
  ],
  "w38": [
    {
      "author": "Síntesis basada en Craig Keener · 1-2 Peter, Jude (New Cambridge Bible)",
      "text": "Pedro reconoce las cartas de Pablo como 'Escritura' (graphá): testimonio temprano del canon emergente. La paciencia del Señor no es retraso sino oportunidad de salvación. Los 'indoctos e inconstantes' tuercen (streloúsousin) lo difícil: la herejía nace de la soberbia interpretativa ante lo oscuro."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · Bible and Mission",
      "text": "Bauckham nota que 2 Pe 3:15-16 atestigua la colección paulina circulando como Escritura antes del final del siglo I. Pedro ubica a Pablo en la continuidad profeta-apóstol, pero advierte del riesgo hermenéutico: las cosas 'difíciles de entender' (dynōs epignōstika) son terreno de tuercen. La humildad interpretativa es criterio de ortodoxia."
    }
  ],
  "w39": [
    {
      "author": "Síntesis basada en Douglas Moo · 2 Peter and Jude (Baker Exegetical)",
      "text": "La advertencia final: estar prevenidos (proginṓskontes) es defensa. La caída de la firmeza (sterēgmós) ocurre por arrastre del error (plánē). La doctrina sana es ancla; la ignorancia, corriente. La santificación es también vigilancia intelectual: amar a Dios con la mente (Mt 22:37). La ortodoxia es disciplina de toda la vida."
    },
    {
      "author": "Síntesis basada en John Stott · Christ the Controversialist",
      "text": "Stott lee 2 Pe 3:17 como llamado a la vigilancia doctrinal: la firmeza (sterēgmós) cristiana se pierde por abandono de la verdad, no sólo por pecado moral. El error (plánē) arrastrado es como corriente: el que no ancla en la Escritura es llevado. La santificación intelectual es parte integral del crecimiento cristiano."
    }
  ],
  "w40": [
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "La doxología final condensa la tesis de la carta: crecer en gracia y conocimiento. La gracia (cháris) y el epígnosis enmarcan la espiritualidad cristiana desde el saludo (1:2) hasta el cierre (3:18). La gloria (dóxa) a Cristo 'ahora y hasta el día de la eternidad' sella la esperanza escatológica con adoración trinitaria."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Sermón sobre los pastores",
      "text": "Para Agustín, el 'creced' (auxánete) final es mandato permanente: la vida cristiana no tiene término en esta vida. Crecer en gracia es crecer en dependencia del don; crecer en conocimiento es profundizar en Cristo. La doxología cierra donde todo comenzó: en la gloria de Cristo, ahora y por los siglos. La teología se vuelve alabanza."
    }
  ]
};

const GLOSSARY = {
  "Crecimiento": "Del griego 'auxanō' (crecer). En 2 Pe 3:18, mandato final: crecer en gracia y conocimiento. El crecimiento cristiano es cualitativo (no sólo cuantitativo): la vida del creyente se expande en la gracia que recibe y en el epígnosis de Cristo que profundiza. Es crecimiento en simetría: doctrina y vida, ortodoxia y ortopraxia.",
  "Naturaleza divina": "Del griego 'theia physis' (2 Pe 1:4). Los creyentes llegan a ser 'partícipes de la naturaleza divina' (theías koinonoí fýseos) mediante las promesas. La fórmula, clave para la teología ortodoxa de la theēsis, no significa fusión ontológica sino participación moral en la santidad de Dios, huyendo de la 'phthora' (corrupción). La meta es la comunión, no la absorción.",
  "Piedad": "Del griego 'eusebeia' (devoción reverente). En 2 Pe 1:3,6,7; 3:11. La piedad es vida integramente orientada a Dios: doctrina encarnada en conducta. La piedad tiene su fuente en el poder divino (1:3) y su ejercicio en la cadena de virtudes (1:5-7). La piedad escatológica (3:11) nace de la esperanza del día del Señor.",
  "Conocimiento": "Del griego 'epignōsis' (conocimiento pleno, relacional). En 2 Pe, es vocablo clave: 1:2,3,8; 2:20; 3:18. No es mera información sino conocimiento personal de Cristo que transforma. Frente a la 'gnōsis' falsa de los herejes (que produce libertinaje), el 'epignōsis' verdadero produce obediencia activa y crecimiento.",
  "Virtud": "Del griego 'aretē' (excelencia, valentía heroica). En 2 Pe 1:3,5. En 1:3, es atributo de Cristo que irradia y convoca; en 1:5, es virtud del creyente añadida a la fe. La aretē griega (valentía del héroe) es bautizada como excelencia cristiana: la vocación nace de la hermosura divina y se traduce en conducta heroica.",
  "Falsos maestros": "Del griego 'pseudodidaskaloi' (hapax NT, 2 Pe 2:1). Enseñan herejías destructoras, niegan al Soberano que los rescató, explotan con palabras fingidas, prometen libertad y esclavizan. Pedro los retrata con imágenes del AT (Balaam, fuentes sin agua, perro que vuelve al vómito) y los asocia al juicio de los ángeles caídos, Sodoma y el diluvio.",
  "Falsos profetas": "Del griego 'pseudoprophētai'. En 2 Pe 2:1, hubo falsos profetas en Israel; habrá falsos maestros en la iglesia. La tipología veterotestamentaria (Dt 13; Jr 14:14; 23:16) funda el discernimiento cristológico: el falso profeta se reconoce por su fruto (Mt 7:15-20) y por negar al Señor (2 Pe 2:1).",
  "Herejías destructoras": "Del griego 'haireseis apōleias' (2 Pe 2:1). Genitivo hebraico: herejías que son perdición. La 'hairesis' griega era escuela filosófica; en el NT es secta divisiva (Hch 24:5, 1 Co 11:19). La herejía destructora niega al Soberano que rescató: tiene raíz cristológica y soteriológica. Sufraga su propia perdición.",
  "Avaricia": "Del griego 'pleonexia' (2 Pe 2:3,14). Es el deseo de tener más, codicia insaciable. En 2 Pe, los falsos maestros explotan con 'palabras fingidas' por avaricia. La avaricia es idolatría (Col 3:5): el dinero ocupa el lugar de Dios. Balaam (2:15) es el tipo del falso maestro movido por el premio de la maldad.",
  "Burladores": "Del griego 'empaiktai' (2 Pe 3:3). En los postreros días, vendrán burladores andando según sus concupiscencias, diciendo '¿Dónde está la promesa de su advenimiento?'. El burlador no es ateo teórico sino hedonista práctico: niega la parusía para legitimar su libertinaje. El escepticismo escatológico es siempre raíz moral, no intelectual.",
  "Parusía": "Del griego 'parousia' (presencia, venida). En 2 Pe 1:16; 3:4,12. Es la venida de Cristo en gloria para juzgar y salvar. Pedro defiende su certeza frente a los burladores: la 'tardanza' es paciencia divina que busca arrepentimiento (3:9). La parusía es evento cósmico (3:10): cielos y elementos ardiendo, tierra purificada.",
  "Día del Señor": "Del griego 'hēmera kyriou' (2 Pe 3:10). Categoría profética (Sof 1:14-18; Jl 2:31; Is 13:6-9): irrupción de Dios en la historia para juzgar y salvar. En 2 Pe, el día del Señor vendrá como ladrón, los cielos pasarán con estruendo, los elementos ardiendo serán deshechos. Es día de juicio y de recreación.",
  "Cielos nuevos y tierra nueva": "Fórmula profética (Is 65:17; 66:22; 2 Pe 3:13; Ap 21:1). La esperanza cristiana no es huida del mundo sino recreación escatológica. 'Kainós' significa nuevo en calidad, no en tiempo. En el nuevo cosmos 'mora la justicia' (katoikeî dikaiosýnē): la injusticia presente es reemplazada por la inhabitación permanente de la justicia divina.",
  "Mil años como un día": "Cita del Sal 90:4 en 2 Pe 3:8. 'Para el Señor un día es como mil años, y mil años como un día'. La trascendencia divina sobre el tiempo relativiza la cronología humana. No es alegoría milenarista (cf. Ap 20) sino teología del tiempo: la 'tardanza' de la parusía es paciencia, no abandono.",
  "Paciencia divina": "Del griego 'makrothymia' (2 Pe 3:9,15). La paciencia de Dios busca el arrepentimiento humano. La 'tardanza' de la parusía es makrothymía: longanimidad que da espacio para la conversión. La paciencia tiene fecha escatológica: terminará con el día del Señor. Es oportunidad misionera, no tolerancia infinita.",
  "Arrepentimiento": "Del griego 'metanoia' (2 Pe 3:9). Cambio de mente y de vida que produce fruto. Dios quiere que 'todos procedan al arrepentimiento'. El verbo 'chōreō' (ir, llegar a) implica espacio para arrepentirse: el tiempo de la parusía es kairós misionero. La paciencia divina es funcional al arrepentimiento humano.",
  "Escatología": "Doctrina de las últimas cosas. En 2 Pe, articulada en torno al día del Señor, la parusía, cielos nuevos y tierra nueva. La escatología pedrina es cósmica (no sólo individual): el cosmos se purifica por fuego y se recrea en justicia. La ética cristiana (3:11-14) nace de la esperanza escatológica.",
  "Elementos": "Del griego 'stoicheia' (2 Pe 3:10,12). Puede referirse a elementos químicos (tierra, agua, aire, fuego), astros o principios cósmicos. En 2 Pe, los elementos 'ardiendo serán deshechos': la creación se disuelve en purificación. La escatología cósmica supera tanto el inmanentismo estoico como el espiritualismo gnóstico.",
  "Ladrón en la noche": "Imagen escatológica (2 Pe 3:10; cf. Mt 24:43; Lc 12:39; 1 Ts 5:2; Ap 3:3). El día del Señor vendrá 'como ladrón' (hōs kleptēs): sin aviso, sorpresivamente. La imagen no enseña terror sino vigilancia activa. El creyente no es tomado por sorpresa porque vive en expectativa santa y piadosa.",
  "Balaam": "Profeta gentil del AT (Nm 22-24). En 2 Pe 2:15-16, es tipo del falso maestro movido por avaricia. Amó 'el premio de la maldad' y fue reprendido por una asna muda. Su nombre se asocia con la enseñanza que induce a la fornicación y la idolatría (Ap 2:14). La codicia profética es más irracional que la bestia.",
  "Sodoma y Gomorra": "Ciudades destruidas por fuego del cielo (Gn 19). En 2 Pe 2:6, paradigma del juicio escatológico sobre la impureza sexual. Dios las redujo a cenizas como ejemplo a los impíos. Lot, justo afligido por la nefanda conducta, fue librado. Sodoma se convirtió en tipo escatológico del juicio (Lc 17:28-30; Jud 7).",
  "Noé": "Del hebreo 'consuelo'. En 2 Pe 2:5, 'pregonero de justicia' (kēryx dikaiosynēs). Predicó durante la construcción del arca; sólo ocho personas se salvaron. Noé es tipo del remanente salvado en medio del juicio. La paciencia de Dios esperó en los días de Noé (1 Pe 3:20): hoy la paciencia espera para arrepentimiento.",
  "Lot": "Sobrino de Abraham (Gn 11-19). En 2 Pe 2:7-8, 'justo' que afligía cada día su alma justa viendo y oyendo los hechos injustos de Sodoma. Dios lo libró de la destrucción. La santidad dolida es también santidad: la atormentada sensibilidad de Lot ante el mal muestra que la justificación no es incompatible con la lucha interior.",
  "Ángeles caídos": "En 2 Pe 2:4, ángeles que pecaron y fueron arrojados al Tártaro (tartarōsas, hapax NT). Encadenados en oscuridad (seirois zophou) para el juicio. Pedro recurre a la tradición judía de los 'vigilantes' (1 Henoc 12-16; Gn 6:1-4). Si Dios no perdonó a ángeles, no perdonará a falsos maestros: argumento a minore ad maius.",
  "Transfiguración": "Evento narrado en Mt 17:1-8; Mr 9:2-8; Lc 9:28-36. En 2 Pe 1:16-18, Pedro apela a su experiencia ocular y auditiva como prenda de la parusía. Cristo recibió 'honra y gloria' del Padre; la voz 'Este es mi Hijo amado' confirma la filiación. El 'monte santo' evoca el Sinaí: la nueva revelación cumple la antigua."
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
