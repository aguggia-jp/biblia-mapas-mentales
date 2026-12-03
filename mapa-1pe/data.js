// Datos de 1 Pedro

const BOOK_ID = '1pe';

window.BOOK_META = {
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
};

const NODES = [
  { id:'v1', x:80, y:80, cat:'iglesia', title:'Saludo a los desterrados', ref:'1 Pe 1:1-2', verses:[{ref:'1 Pe 1:2',text:'elegidos según la presciencia de Dios Padre en santificación del Espíritu, para obedecer y ser rociados con la sangre de Jesucristo: Gracia y paz os sean multiplicadas.'},{ref:'Ex 24:8',text:'Y Moisés tomó la sangre, y roció sobre el pueblo, y dijo: He aquí la sangre del pacto que Jehová ha hecho con vosotros sobre todas estas cosas.'},{ref:'2 Ts 2:13',text:'Pero nosotros debemos dar siempre gracias a Dios respecto a vosotros, hermanos amados por el Señor, de que Dios os haya escogido desde el principio para salvación, mediante la santificación por el Espíritu y la fe en la verdad.'}], comment:{author:'Síntesis basada en Karen Jobes · 1 Peter (BECNT)',text:'El saludo trinitario articula la identidad cristiana como elección del Padre, santificación del Espíritu y rociamiento de la sangre de Cristo. La fórmula evoca el pacto sinaítico (Ex 24:8): la nueva comunidad de desterrados es el Israel renovado. La gracia y la paz "multiplicadas" desbordan el saludo helenístico con bendición apostólica.'} },
  { id:'v2', x:310, y:80, cat:'esperanza', title:'Nueva esperanza viva', ref:'1 Pe 1:3', verses:[{ref:'1 Pe 1:3',text:'Bendito el Dios y Padre de nuestro Señor Jesucristo, que según su grande misericordia nos hizo renacer para una esperanza viva, por la resurrección de Jesucristo de los muertos.'},{ref:'Sal 16:10',text:'Porque no dejarás mi alma en el Seol, ni permitirás que tu Santo vea corrupción.'},{ref:'1 Co 15:20',text:'Mas ahora Cristo ha resucitado de los muertos; primicias de los que durmieron es hecho.'}], comment:{author:'Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)',text:'La bendición inaugural ancla toda la carta en la resurrección: la "esperanza viva" no es optimismo sino certeza escatológica nacida del sepulcro vacío. El "renacer" (anagennēsas) inaugura una existencia nueva cuyo fundamento no es la conducta sino la misericordia grande de Dios. La esperanza está viva porque vive el Cristo que la promete.'} },
  { id:'v3', x:540, y:80, cat:'esperanza', title:'Herencia incorruptible', ref:'1 Pe 1:4-5', verses:[{ref:'1 Pe 1:4',text:'para una herencia incorruptible, incontaminada e inmarcesible, reservada en los cielos para vosotros,'},{ref:'Sal 37:18',text:'Conoce Jehová los días de los perfectos, y la heredad de ellos será para siempre.'},{ref:'Col 1:12',text:'con gozo dando gracias al Padre que nos hizo aptos para participar de la herencia de los santos en luz.'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'La herencia triple calificada (incorruptible, incontaminada, inmarcesible) contrasta con la tierra de Canaán expuesta a la invasión y al saqueo. Los destinatarios, desterrados sin tierra, son herederos del cielo. La reserva divina garantiza la herencia y el poder de Dios guarda a los herederos hasta la revelación final.'} },
  { id:'v4', x:80, y:200, cat:'esperanza', title:'Fe probada más que oro', ref:'1 Pe 1:6-7', verses:[{ref:'1 Pe 1:7',text:'para que sometida a prueba vuestra fe, mucho más preciosa que el oro, el cual aunque perece, sin embargo se prueba con fuego, sea hallada en alabanza, gloria y honra cuando sea manifestado Jesucristo.'},{ref:'Job 23:10',text:'Mas él conoce mi camino; me probará, y saldré como oro.'},{ref:'Stg 1:2-3',text:'Hermanos míos, tened por sumo gozo cuando os halléis en diversas pruebas, sabiendo que la prueba de vuestra fe produce paciencia.'}], comment:{author:'Síntesis basada en J. Ramsey Michaels · 1 Peter (WBC)',text:'El sufrimiento es la fragua donde la fe se purifica: el oro perece pero la fe probada resplandece en la parusía. Pedro invierte la lógica del sufrimiento como castigo: la prueba es pedagogía divina. La alabanza, gloria y honra escatológicas coronan la fe que resistió el fuego.'} },
  { id:'v5', x:310, y:200, cat:'cristo', title:'Cristo, blanco de la fe', ref:'1 Pe 1:8-9', verses:[{ref:'1 Pe 1:8',text:'al cual no habiendo visto le amáis, y en quien creyendo, aunque ahora no lo veáis, os alegráis con gozo inefable y glorioso;'},{ref:'Jn 20:29',text:'Jesús le dijo: Porque me has visto, Tomás, creíste; bienaventurados los que no vieron, y creyeron.'},{ref:'He 11:1',text:'Es, pues, la fe la certeza de lo que se espera, la convicción de lo que no se ve.'},{ref:'Salmo 105:3',text:'«Alégrese el corazón de los que buscan a Jehová»: el gozo sin ver (Sal 105:3).'}], comment:{author:'Síntesis basada en Wayne Grudem · 1 Peter (TNTC)',text:'El amor al Cristo no visto y el gozo inefable son marcas del discípulo escatológico. La fe no es evidencia sensorial sino confianza personal en el Resucitado. El gozo no niega el sufrimiento: lo atraviesa y lo transfigura. El fin de la fe es la salvación del alma.'} },
  { id:'v6', x:540, y:200, cat:'esperanza', title:'Profetas que investigaron', ref:'1 Pe 1:10-12', verses:[{ref:'1 Pe 1:10-11',text:'Acerca de esta salvación, los profetas que profetizaron de la gracia destinada a vosotros, han inquirido y diligentemente buscado, indagando qué persona y qué tiempo indicaba el Espíritu de Cristo que estaba en ellos, el cual anunciaba de antemano los sufrimientos de Cristo, y las glorias que vendrían tras ellos.'},{ref:'Dn 9:2',text:'En el año primero de su reinado, yo Daniel entendí en los libros el número de los años de que habla Jehová al profeta Jeremías, que han de cumplirse sobre las desolaciones de Jerusalén, a saber setenta años.'},{ref:'Lc 10:24',text:'Porque os digo que muchos profetas y reyes desearon ver lo que vosotros veis, y no lo vieron; y oír lo que oís, y no lo oyeron.'}], comment:{author:'Síntesis basada en Richard Hays · Reading Backwards',text:'Los profetas son modelo de exégesis humilde: indagan su propio oráculo sin apropiárselo. El Espíritu de Cristo en ellos anunciaba ya la tensión cruz-gloria que la iglesia ahora proclama. Los ángeles contemplan asombrados el cumplimiento del misterio profético en la comunidad desterrada.'} },
  { id:'v7', x:80, y:320, cat:'iglesia', title:'Mentes preparadas y sobrias', ref:'1 Pe 1:13', verses:[{ref:'1 Pe 1:13',text:'Por tanto, ceñid los lomos de vuestro entendimiento, sed sobrios, y esperad completamente en la gracia que se os traerá cuando Jesucristo sea manifestado.'},{ref:'Ex 12:11',text:'Y lo comeréis así: ceñidos vuestros lomos, vuestro calzado en vuestros pies, y vuestro bordón en vuestra mano; y lo comeréis apresuradamente. Es la Pascua de Jehová.'},{ref:'Ef 6:14',text:'Estad, pues, firmes, ceñidos vuestros lomos con la verdad, y vestidos con la coraza de justicia.'}], comment:{author:'Síntesis basada en John Elliott · 1 Peter (Anchor Bible)',text:'La imagen del éxodo reaparece: ceñir los lomos es estar listo para partir. La esperanza cristiana no es pasiva sino vigilia activa. La sobriedad no es frialdad sino lucidez del desterrado que sabe a dónde vuelve. La gracia futura ya se anticipa en la esperanza presente.'} },
  { id:'v8', x:310, y:320, cat:'pacto', title:'Hijos obedientes, no conformes', ref:'1 Pe 1:14', verses:[{ref:'1 Pe 1:14',text:'como hijos obedientes, no os conforméis a los deseos que antes teníais estando en vuestra ignorancia;'},{ref:'Lv 18:3',text:'No haréis como hacen en la tierra de Egipto, en que habitasteis; ni haréis como hacen en la tierra de Canaán, a la cual yo os conduzco, ni andaréis en sus estatutos.'},{ref:'Ro 12:2',text:'No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad de Dios, agradable y perfecta.'}], comment:{author:'Síntesis basada en Scot McKnight · 1 Peter (NIVAC)',text:'La obediencia filial rompe con el patrón de vida anterior. La "ignorancia" no es excusa sino diagnóstico del estado gentil. La nueva identidad exige no conformarse con la cultura circundante. La santidad cristiana es exodo moral: salir del Egipto del viejo deseo hacia la tierra de la obediencia.'} },
  { id:'v9', x:540, y:320, cat:'pacto', title:'Sed santos como yo soy santo', ref:'1 Pe 1:15-16', verses:[{ref:'1 Pe 1:15-16',text:'sino, como aquel que os llamó es santo, sed también vosotros santos en toda vuestra manera de vivir; porque escrito está: Sed santos, porque yo soy santo.'},{ref:'Lv 19:2',text:'Habla a toda la congregación de los hijos de Israel, y diles: Santos seréis, porque santo soy yo Jehová vuestro Dios.'},{ref:'Mt 5:48',text:'Sed, pues, vosotros perfectos, como vuestro Padre que está en los cielos es perfecto.'}], comment:{author:'Síntesis basada en Herman Bavinck · Reformed Dogmatics',text:'La cita de Levítico 19 transfiere al Israel nuevo el mandato del Sinaí: la santidad es la forma de Dios en su pueblo. No es perfeccionismo moralista sino reproducción del carácter divino en toda conducta (anastrophē). El Dios que llama es el modelo y el agente de la santidad exigida.'} },
  { id:'v10', x:80, y:440, cat:'cristo', title:'Redimidos con sangre preciosa', ref:'1 Pe 1:18-19', verses:[{ref:'1 Pe 1:18-19',text:'sabiendo que fuisteis rescatados de vuestra vana manera de vivir, la cual recibisteis de vuestros padres, no con cosas corruptibles, como oro o plata, sino con la sangre preciosa de Cristo, como de un cordero sin mancha y sin contaminación,'},{ref:'Is 53:7',text:'Angustiado él, y afligido, no abrió su boca; como cordero fue llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca.'},{ref:'Ap 5:9',text:'y cantaban un nuevo cántico, diciendo: Digno eres de tomar el libro y de abrir sus sellos; porque tú fuiste inmolado, y con tu sangre nos has redimido para Dios, de todo linaje y lengua y pueblo y nación.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Message of the New Testament',text:'El rescate no se paga con metales perecederos sino con sangre preciosa. La metáfora del cordero pascual (Ex 12) entrelazada con el Siervo de Isaias 53 condensa la cristología redentora de Pedro. La sangre preciosa es el precio que libera de la vana herencia y abre la herencia incorruptible.'} },
  { id:'v11', x:310, y:440, cat:'cristo', title:'Destinado antes de la creación', ref:'1 Pe 1:20-21', verses:[{ref:'1 Pe 1:20',text:'ya destinado desde antes de la fundación del mundo, pero manifestado en los postreros tiempos por amor de vosotros,'},{ref:'Ap 13:8',text:'Y todos los que moran en la tierra le adoraron, cuyos nombres no están escritos en el libro de la vida del Cordero que fue inmolado desde el principio del mundo.'},{ref:'He 9:26',text:'De otra manera le hubiera sido necesario padecer muchas veces desde el principio del mundo; pero ahora, en la consumación de los siglos, se ha presentado una vez para siempre por el sacrificio de sí mismo para quitar el pecado.'},{ref:'Isaías 53:7',text:'«Como oveja delante de sus trasquiladores»: Cristo predestinado, Siervo sufriente (Is 53:7).'}], comment:{author:'Síntesis basada en I. Howard Marshall · Kept by the Power of God',text:'El Cordero fue destinado antes de la fundación pero manifestado en los últimos tiempos. La cruz no es plan B sino designio eterno del amor trinitario. La manifestación escatológica tiene un destinatario: "por amor de vosotros". La fe y la esperanza del creyente se anclan en el Dios que resucitó a Cristo.'} },
  { id:'v12', x:540, y:440, cat:'iglesia', title:'Purificados, amaos de corazón', ref:'1 Pe 1:22-25', verses:[{ref:'1 Pe 1:22',text:'Habiendo purificado vuestras almas por la obediencia a la verdad, mediante el Espíritu, para el amor fraternal no fingido, amaos unos a otros entrañablemente, de corazón puro;'},{ref:'Is 40:6-8',text:'Voz que decía: Da voces. Y yo respondí: ¿Qué tengo que decir a voces? Que toda carne es hierba, y toda su gloria como flor del campo. La hierba se seca, y la flor se marchita, porque en ella el soplo de Jehová sopla. Ciertamente el pueblo es hierba. Se seca la hierba, se marchita la flor; mas la palabra del Dios nuestro permanece para siempre.'},{ref:'Stg 1:21',text:'Por lo cual, desechando toda inmundicia y abundancia de malidad, recibid con mansedumbre la palabra sembrada en vosotros, la cual puede salvar vuestras almas.'}], comment:{author:'Síntesis basada en Ben Witherington · A Socio-Rhetorical Commentary on 1-2 Peter',text:'La purificación por la obediencia a la verdad desemboca en el amor fraternal no fingido. La cita de Isaias 40 contrasta la caducidad de la carne con la permanencia de la palabra. El nuevo nacimiento se efectúa por esa palabra viva: la predicación del evangelio es instrumento del engendramiento divino.'} },
  { id:'v13', x:700, y:80, cat:'iglesia', title:'Desead la leche espiritual', ref:'1 Pe 2:1-3', verses:[{ref:'1 Pe 2:2',text:'desead, como niños recién nacidos, la leche espiritual no adulterada, para que por ella crezcáis para salvación,'},{ref:'Sal 34:8',text:'Probad y ved que es bueno Jehová; dichoso el hombre que confía en él.'},{ref:'1 Co 3:2',text:'Os di a beber leche, y no vianda; porque aún no erais capaces, ni sois capaces todavía.'}], comment:{author:'Síntesis basada en Karen Jobes · 1 Peter (BECNT)',text:'El recién nacido grita por la leche: la imagen subraya el apetito instintivo del creyente por la palabra. Desechar la malicia, el engaño y la hipocresía es condición de la nutrición. La cita del Salmo 34 ("probad y ved") fundamenta la imagen: la palabra se prueba en la experiencia y nutre hacia la salvación.'} },
  { id:'v14', x:930, y:80, cat:'iglesia', title:'Piedra viva, casa espiritual', ref:'1 Pe 2:4-5', verses:[{ref:'1 Pe 2:4-5',text:'Acercándoos a él, piedra viva, desechada ciertamente por los hombres, mas para Dios escogida y preciosa, vosotros también, como piedras vivas, sed edificados como casa espiritual y sacerdocio santo, para ofrecer sacrificios espirituales aceptables a Dios por medio de Jesucristo.'},{ref:'Sal 118:22',text:'La piedra que desecharon los edificadores ha venido a ser cabeza del ángulo.'},{ref:'Ef 2:20-22',text:'edificados sobre el fundamento de los apóstoles y profetas, siendo la principal piedra del ángulo Jesucristo mismo. En quien todo el edificio, bien coordinado, va creciendo para ser un templo santo en el Señor; en quien vosotros también sois juntamente edificados para morada de Dios en el Espíritu.'}], comment:{author:'Síntesis basada en G.K. Beale · The Temple and the Church\'s Mission',text:'Cristo es piedra viva rechazada por los hombres pero escogida por Dios; la iglesia es agregación de piedras vivas en torno a él. La casa espiritual sucede al templo de piedra: ya no hay santuario geográfico, sino pueblo-edificio. El sacerdocio santo ofrece sacrificios espirituales de alabanza, vida y servicio por medio de Cristo.'} },
  { id:'v15', x:1160, y:80, cat:'cristo', title:'Piedra angular y de tropiezo', ref:'1 Pe 2:6-8', verses:[{ref:'1 Pe 2:6',text:'Por lo cual también contiene la Escritura: He aquí, pongo en Sion la principal piedra del ángulo, escogida, preciosa; y el que creyere en él, no será avergonzado.'},{ref:'Is 28:16',text:'Por tanto, Jehová el Señor dice así: He aquí que yo fundo en Sion una piedra, piedra probada, angular, preciosa, de cimiento estable; el que creyere, no se apresure.'},{ref:'Ro 9:33',text:'como está escrito: He aquí pongo en Sion piedra de tropiezo, y roca que hace caer; y todo el que creyere en él no será avergonzado.'}], comment:{author:'Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)',text:'Pedro entrelaza tres citas (Is 28, Sal 118, Is 8) para trazar la dialéctica de la piedra: angular para los que creen, tropiezo para los desobedientes. Cristo no admite neutralidad: sostiene la casa o aplasta al rebelde. La fe no se avergüenza porque la piedra elegida por Dios sostiene hasta el fin.'} },
  { id:'v16', x:700, y:200, cat:'pacto', title:'Linaje escogido, sacerdocio', ref:'1 Pe 2:9-10', verses:[{ref:'1 Pe 2:9',text:'Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios, para que anunciéis las virtudes de aquel que os llamó de las tinieblas a su luz admirable;'},{ref:'Ex 19:5-6',text:'Ahora, pues, si diereis oído a mi voz, y guardareis mi pacto, vosotros seréis mi especial tesoro sobre todos los pueblos; porque mía es toda la tierra. Y vosotros me seréis un reino de sacerdotes, y gente santa.'},{ref:'Ap 1:6',text:'y nos hizo reyes y sacerdotes para Dios, su Padre; a él sea gloria e imperio por los siglos de los siglos. Amén.'}], comment:{author:'Síntesis basada en N.T. Wright · The New Testament and the People of God',text:'La cita de Ex 19:5-6 transfiere a la iglesia de los desterrados los títulos del Sinaí: linaje escogido, sacerdocio real, nación santa, pueblo adquirido. El Israel renovado ya no se define étnicamente sino por la fe en Cristo. El sacerdocio es "real" porque el pueblo comparte la realeza del Mesías y proclama sus virtudes en el mundo.'} },
  { id:'v17', x:930, y:200, cat:'esperanza', title:'Extranjeros y peregrinos', ref:'1 Pe 2:11-12', verses:[{ref:'1 Pe 2:11',text:'Amados, yo os ruego como a extranjeros y peregrinos, que os abstengáis de los deseos carnales que batallan contra el alma,'},{ref:'Gn 23:4',text:'Extranjero y forastero soy entre vosotros; dadme heredad para sepultura entre vosotros, y sepultaré mi muerta de mi presencia.'},{ref:'He 11:13',text:'Conforme a la fe murieron todos éstos sin haber recibido lo prometido, sino mirándolo de lejos, y creyéndolo, y saludándolo, y confesando que eran extranjeros y peregrinos sobre la tierra.'}], comment:{author:'Síntesis basada en John Elliott · A Home for the Homeless',text:'Los destinatarios son ya socialmente desterrados; Pedro los re-significa teológicamente como paroikoi y parepidēmoi. La identidad de peregrinos no es marginalidad resignada sino vocación misionera: la conducta honesta entre los gentiles será testimonio que desarme la calumnia y glorifique a Dios en el día de la visita.'} },
  { id:'v18', x:1160, y:200, cat:'iglesia', title:'Sumisión por causa del Señor', ref:'1 Pe 2:13-15', verses:[{ref:'1 Pe 2:13-14',text:'Por causa del Señor someteos a toda institución humana, ya sea al rey, como a superior, ya a los gobernadores, como por él enviados para castigo de los malhechores y alabanza de los que hacen el bien.'},{ref:'Pr 8:15',text:'Por mí reinan los reyes, y los príncipes determinan justicia.'},{ref:'Ro 13:1',text:'Sométase toda persona a las autoridades superiores; porque no hay autoridad sino de parte de Dios, y las que hay, por Dios han sido establecidas.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'La sumisión civil no es legitimación del imperio sino "por causa del Señor": obediencia teológica al orden providencial. El silencio de los insensatos se logra haciendo el bien, no con rebelión. La iglesia del Asia Menor sobrevive y testimonia desde la lealtad crítica, no desde la subversión armada.'} },
  { id:'v19', x:700, y:320, cat:'iglesia', title:'Honrad a todos, amad hermanos', ref:'1 Pe 2:17', verses:[{ref:'1 Pe 2:17',text:'Honrad a todos. Amad a los hermanos. Temed a Dios. Honrad al rey.'},{ref:'Pr 24:21',text:'Hijo mío, teme a Jehová y al rey; no te entrometas con los que se rebelan.'},{ref:'Ro 12:10',text:'Amaos los unos a los otros con amor fraternal; en cuanto a honra, prefiriéndoos los unos a los otros.'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'Cuatro imperativos condensan la ética pública cristiana: honra universal, amor fraterno, temor de Dios, honra al rey. La honra a todos no es pleitesía sino reconocimiento de la dignidad humana. El temor a Dios califica la honra al rey: ningún Cesar compite con el Señor.'} },
  { id:'v20', x:930, y:320, cat:'iglesia', title:'Siervos sometidos a los amos', ref:'1 Pe 2:18-20', verses:[{ref:'1 Pe 2:18-19',text:'Criados, estad sujetos con todo respeto a vuestros amos; no solamente a los buenos y sinceros, sino también a los difíciles. Porque esto merece aprobación, si alguno a causa de la conciencia delante de Dios, sufre molestias padeciendo injustamente.'},{ref:'Ef 6:5',text:'Siervos, obedeced a vuestros amos terrenales con temor y temblor, con sencillez de vuestro corazón, como a Cristo;'},{ref:'1 Ti 6:1-2',text:'Todos los que están bajo el yugo de esclavitud, tengan a sus amos por dignos de todo honor, para que no sea blasfemado el nombre de Dios y la doctrina.'},{ref:'Proverbios 30:10',text:'El esclavo y el señor: la sumisión del esclavo es sabiduría (Pr 30:10).'}], comment:{author:'Síntesis basada en J. Ramsey Michaels · 1 Peter (WBC)',text:'La sumisión del esclavo injustamente afligido es gracia (charis) ante Dios. Pedro no legitima la esclavitud sino que redime al esclavo desde dentro, anclando su paciencia en la conciencia ante Dios. Sufrir injustamente con conciencia es participación en el patrón de Cristo, el siervo sufriente de Isaias 53.'} },
  { id:'v21', x:1160, y:320, cat:'cristo', title:'Llamados a seguir sus pisadas', ref:'1 Pe 2:21', verses:[{ref:'1 Pe 2:21',text:'Pues para esto fuisteis llamados; porque también Cristo padeció por nosotros, dejándonos ejemplo, para que sigáis sus pisadas;'},{ref:'Is 53:4',text:'Ciertamente llevó él nuestras enfermedades, y sufrió nuestros dolores; y nosotros le tuvimos por azotado, por herido de Dios y abatido.'},{ref:'Mt 16:24',text:'Entonces Jesús dijo a sus discípulos: Si alguno quiere venir en pos de mí, niéguese a sí mismo, y tome su cruz, y sígame.'}], comment:{author:'Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado',text:'El llamamiento al sufrimiento no es masoquismo sino conformación con Cristo. La "huella" (hypogrammos) que Cristo dejó es el patrón moral del discípulo: no es libre de elegir la cruz, sólo de seguirla. Sufrir como Cristo sufrió es la forma concreta del discipulado bajo el cielo romano.'} },
  { id:'v22', x:700, y:440, cat:'cristo', title:'Cristo sin pecado ni engaño', ref:'1 Pe 2:22-23', verses:[{ref:'1 Pe 2:22-23',text:'el cual no hizo pecado, ni se halló engaño en su boca. quien cuando le maldecían, no respondía con maldición; cuando padecía, no amenazaba, sino encomendaba la causa al que juzga justamente;'},{ref:'Is 53:9',text:'Y se dispuso con los impíos su sepultura, mas con los ricos fue en su muerte; aunque nunca hizo maldad, ni hubo engaño en su boca.'},{ref:'Mt 27:12',text:'Y siendo acusado por los principales sacerdotes y por los ancianos, nada respondió.'}], comment:{author:'Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro',text:'La doble cita de Isaias 53 traza el retrato moral del Siervo: inocencia absoluta y silencio ante la injusticia. El silencio de Cristo no es debilidad sino confianza en el Juez justo. Sufrir sin amenazar es la imitación más alta del Cordero: el discípulo aprende a poner la causa en manos del Padre.'} },
  { id:'v23', x:930, y:440, cat:'cristo', title:'Llevó nuestros pecados en cruz', ref:'1 Pe 2:24-25', verses:[{ref:'1 Pe 2:24',text:'quien llevó él mismo nuestros pecados en su cuerpo sobre el madero, para que nosotros, estando muertos a los pecados, vivamos a la justicia; y por cuya herida fuisteis sanados.'},{ref:'Is 53:5',text:'Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.'},{ref:'Ro 6:11',text:'Así también vosotros consideraos muertos al pecado, pero vivos para Dios en Cristo Jesús, Señor nuestro.'}], comment:{author:'Síntesis basada en Agustín de Hipona · Sermón sobre el Siervo sufriente',text:'La cristología sustitutiva se condensa en el madero: Cristo carga nuestros pecados para que vivamos a la justicia. La cita de Isaias 53 ("por su llaga fuisteis sanados") recibe cumplimiento pascual. La oveja perdida halla al Pastor y al Obispo de las almas: la sanidad es retorno al rebaño.'} },
  { id:'v24', x:1320, y:80, cat:'iglesia', title:'Esposas sumisas y castas', ref:'1 Pe 3:1-2', verses:[{ref:'1 Pe 3:1',text:'Asimismo vosotras, mujeres, estad sujetas a vuestros maridos; para que también los que no creen a la palabra, sean ganados sin palabra por la conducta de sus esposas,'},{ref:'Nm 30:14',text:'Mas si el marido calla a ello de día en día, entonces confirma todos sus votos y todas sus obligaciones que están sobre ella; los confirma.'},{ref:'1 Co 7:14',text:'Porque el marido incrédulo es santificado en la mujer, y la mujer incrédula en el marido; pues de otra manera vuestros hijos serían inmundos, mientras que ahora son santos.'}], comment:{author:'Síntesis basada en Craig Keener · Paul, Women & Wives',text:'La esposa cristiana con marido incrédulo gana sin palabra por conducta casta y temerosa. La evangelización doméstica se realiza desde la veracidad de la vida, no desde la prédica marital. La sumisión no es sumisión a la falsedad sino a la autoridad conyugal como orden querido por Dios.'} },
  { id:'v25', x:1550, y:80, cat:'iglesia', title:'Adorno interior del corazón', ref:'1 Pe 3:3-4', verses:[{ref:'1 Pe 3:3-4',text:'Vuestro atavío no sea el externo de peinados ostentosos, de adornos de oro o de vestidos lujosos, sino el interno, el del corazón, en el incorruptible ornato de un espíritu afable y apacible, que es de grande estima delante de Dios.'},{ref:'Pr 31:30',text:'Engañosa es la gracia, y vana la hermosura; la mujer que teme a Jehová, ésa será alabada.'},{ref:'1 Ti 2:9-10',text:'Asimismo que las mujeres se atavíen de ropa decorosa, con pudor y modestia; no con peinado ostentoso, ni oro, ni perlas, ni vestidos costosos, sino con buenas obras, como corresponde a mujeres que profesan piedad.'}], comment:{author:'Síntesis basada en Karen Jobes · 1 Peter (BECNT)',text:'El adorno interior del corazón afable y apacible es de grande estima delante de Dios. Pedro no prohíbe el cuidado personal sino que reordena las prioridades: lo incorruptible del corazón sobre lo corruptible del espejo. La belleza cristiana es la del carácter formado por el Espíritu.'} },
  { id:'v26', x:1780, y:80, cat:'pacto', title:'Santas mujeres que esperaban', ref:'1 Pe 3:5-6', verses:[{ref:'1 Pe 3:5-6',text:'Porque así también se ataviaban en otro tiempo aquellas santas mujeres que esperaban en Dios, estando sujetas a sus maridos; como Sara obedecía a Abraham, llamándole señor; de quien habéis venido a ser hijas, haciendo el bien, y no estando amedrentadas en ningún temor.'},{ref:'Gn 18:12',text:'Se rió, pues, Sara entre sí, diciendo: ¿Después que he envejecido tendré deleite, siendo también mi señor ya viejo?'},{ref:'Ro 4:19',text:'Y no se debilitó en la fe al considerar su cuerpo, que era ya como muerto (siendo de casi cien años), o la esterilidad de la matriz de Sara.'}], comment:{author:'Síntesis basada en Scot McKnight · 1 Peter (NIVAC)',text:'Sara es modelo de la esposa cristiana: llama "señor" a Abraham y es hija de la promesa. La obediencia no es servilismo sino esperanza activa en Dios. Las hijas de Sara hacen el bien sin temor: la fe que vence el miedo doméstico y social es marca del nuevo Israel de mujeres santas.'} },
  { id:'v27', x:1320, y:200, cat:'iglesia', title:'Maridos, habitar con sabiduría', ref:'1 Pe 3:7', verses:[{ref:'1 Pe 3:7',text:'Vosotros, maridos, igualmente, vivid con ellas sabiamente, dando honor a la mujer como a vaso más frágil, y como a coherederas de la gracia de la vida, para que vuestras oraciones no tengan estorbo.'},{ref:'Gn 1:27',text:'Y creó Dios al hombre a su imagen, a imagen de Dios lo creó; varón y hembra los creó.'},{ref:'Ef 5:25',text:'Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia, y se entregó a sí mismo por ella.'}], comment:{author:'Síntesis basada en Wayne Grudem · 1 Peter (TNTC)',text:'El deber recíproco del marido es habitar con sabiduría, honrando a la mujer como coheredera de la gracia. La reciprocidad del pacto conyugal impide toda dominación grosera. La consecuencia de la injusticia doméstica es el estorbo de la oración: la liturgia se frustra donde el matrimonio se rompe.'} },
  { id:'v28', x:1550, y:200, cat:'iglesia', title:'Bendecid y heredad bendición', ref:'1 Pe 3:8-9', verses:[{ref:'1 Pe 3:9',text:'no devolviendo mal por mal, ni maldición por maldición, sino por el contrario, bendiciendo, sabiendo que fuisteis llamados para que heredaseis bendición.'},{ref:'Sal 34:12-14',text:'¿Qué hombre hay que desee la vida, que desea muchos días para ver el bien? Guarda tu lengua del mal, y tus labios de hablar engaño. Apártate del mal, y haz el bien; busca la paz, y síguela.'},{ref:'Lc 6:28',text:'bendecid a los que os maldicen, y orad por los que os calumnian.'}], comment:{author:'Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)',text:'La no-vengencia es vocación: el cristiano es llamado a heredar bendición, y por tanto a bendecir. La reciprocidad rota (mal por mal, maldición por maldición) se sustituye por la reciprocidad evangélica: bendición por injuria. El Salmo 34 atraviesa toda la sección como telón de fondo.'} },
  { id:'v29', x:1780, y:200, cat:'pacto', title:'Quien quiere amar la vida', ref:'1 Pe 3:10-12', verses:[{ref:'1 Pe 3:10-11',text:'Porque: El que quiere amar la vida y ver días buenos, refrene su lengua de mal, y sus labios no hablen engaño; apártese del mal, y haga el bien; busque la paz, y sígala.'},{ref:'Sal 34:13-14',text:'Guarda tu lengua del mal, y tus labios de hablar engaño. Apártate del mal, y haz el bien; busca la paz, y síguela.'},{ref:'Ro 12:18',text:'Si es posible, en cuanto dependa de vosotros, estad en paz con todos los hombres.'}], comment:{author:'Síntesis basada en William Barclay · The Letters of James and Peter (DSB)',text:'La larga cita del Salmo 34 dibuja el retrato del creyente amante de la vida: lengua refrenada, labios veraces, manos en el bien, pies tras la paz. La ética cristiana tiene su forma en la sabiduría veterotestamentaria. Los ojos del Señor sobre los justos y sus oídos atentos a sus oraciones son el fundamento.'} },
  { id:'v30', x:1320, y:320, cat:'esperanza', title:'Sufrir por hacer el bien', ref:'1 Pe 3:13-14', verses:[{ref:'1 Pe 3:14',text:'Pero también si alguna cosa padecéis por causa de la justicia, bienaventurados vosotros. Y no temáis por su temor, ni os turbéis,'},{ref:'Sal 118:6',text:'Jehová está por mí; no temeré lo que me pueda hacer el hombre.'},{ref:'Mt 5:10',text:'Bienaventurados los que padecen persecución por causa de la justicia, porque de ellos es el reino de los cielos.'}], comment:{author:'Síntesis basada en John Piper · Sermón "Bendita aflicción"',text:'La bienaventuranza escatológica invade el sufrimiento presente: padecer por justicia es ser feliz bajo el cielo de Dios. La cita del Salmo 118 ("no temeré") desarma el miedo al hombre. La no-turbación es fruto de la santificación de Cristo como Señor en el corazón.'} },
  { id:'v31', x:1550, y:320, cat:'pacto', title:'Santificad a Cristo como Señor', ref:'1 Pe 3:15', verses:[{ref:'1 Pe 3:15',text:'Sino santificad a Dios el Señor en vuestros corazones, y estad siempre preparados para presentar defensa con mansedumbre y reverencia ante todo el que os demande razón de la esperanza que hay en vosotros;'},{ref:'Is 8:13',text:'A Jehová de los ejércitos, a él santificad; sea él vuestro temor, y él sea vuestro miedo.'},{ref:'Col 4:6',text:'Sea vuestra palabra siempre con gracia, sazonada con sal, para que sepáis cómo debéis responder a cada uno.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'Santificar a Cristo como Señor en el corazón es transferirle el temor que Isaias reservaba a Yahvé. La apología cristiana no es agresiva sino mansa y reverente: la esperanza se razona, no se impone. La disposición constante a dar razón es marca del discípulo que vive bajo el señorío interior de Cristo.'} },
  { id:'v32', x:1780, y:320, cat:'iglesia', title:'Buena conciencia en Cristo', ref:'1 Pe 3:16-17', verses:[{ref:'1 Pe 3:16',text:'teniendo buena conciencia, para que en lo que murmuran de vosotros como de malhechores, sean avergonzados los que calumnian vuestra buena conducta en Cristo.'},{ref:'Pr 16:7',text:'Cuando los caminos del hombre son agradables a Jehová, aun a sus enemigos hace estar en paz con él.'},{ref:'1 Ti 3:7',text:'También es necesario que tenga buen testimonio de los de afuera, para que no caiga en descrédito y en lazo del diablo.'}], comment:{author:'Síntesis basada en Stanley Hauerwas · The Hauerwas Reader',text:'La buena conciencia no es autojustificación sino transparencia ante Dios. La conducta en Cristo es el argumento vivo que avergüenza al calumniador. Sufrir por hacer el bien es preferible a sufrir por hacer el mal: el sufrimiento injusto es pedagogía, el merecido es corrección.'} },
  { id:'v33', x:1320, y:440, cat:'cristo', title:'Cristo padeció por los pecados', ref:'1 Pe 3:18', verses:[{ref:'1 Pe 3:18',text:'Porque también Cristo padeció una sola vez por los pecados, el justo por los injustos, para llevarnos a Dios, siendo a la verdad muerto en la carne, pero vivificado en el espíritu;'},{ref:'Is 53:11',text:'Verá el fruto de la aflicción de su alma, y quedará satisfecho; con su conocimiento justificará mi siervo justo a muchos, y llevará las iniquidades de ellos.'},{ref:'He 9:28',text:'así también Cristo fue ofrecido una sola vez para llevar los pecados de muchos; y aparecerá por segunda vez, sin relación con el pecado, para salvar a los que le esperan.'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'Cristo padeció "una sola vez" (hapax): la unicidad del sacrificio niega toda repetición sacrificial. El justo por los injustos es fórmula sustitutiva: la cruz es intercambio. El fin es "llevarnos a Dios" (prosagō): el acceso al Padre es el telos de la pasión. La carne muerta y el espíritu vivificado anticipan la cristología pascual.'} },
  { id:'v34', x:1550, y:440, cat:'esperanza', title:'Espíritus en prisión', ref:'1 Pe 3:19-22', verses:[{ref:'1 Pe 3:19',text:'en el cual también fue y predicó a los espíritus encarcelados,'},{ref:'Gn 6:4',text:'Había gigantes en la tierra en aquellos días, y también después que se llegaron los hijos de Dios a las hijas de los hombres, y les engendraron hijos.'},{ref:'1 Pe 4:6',text:'Porque por esto también ha sido predicado el evangelio a los muertos, para que sean juzgados en la carne según los hombres, pero vivan en el espíritu según Dios.'},{ref:'Génesis 6:4',text:'Los espíritus en prisión: los gigantes prefirido (Gn 6:4).'}], comment:{author:'Síntesis basada en J. Ramsey Michaels · 1 Peter (WBC)',text:'El pasaje más enigmático de la carta: Cristo resucitado proclama su triunfo a los espíritus desobedientes del tiempo de Noé. Las interpretaciones (predicación prepasual a los muertos, proclamación pascual del triunfo, predicación por el Espíritu en Noé) conviven; lo cierto es el señorío de Cristo sobre todo poder. El bautismo, antitipo del arca, salva por la resurrección.'} },
  { id:'v35', x:80, y:640, cat:'cristo', title:'Armaos con la mente de Cristo', ref:'1 Pe 4:1', verses:[{ref:'1 Pe 4:1',text:'Puesto que Cristo ha padecido por nosotros en la carne, vosotros también armaos del mismo pensamiento; pues quien ha padecido en la carne, terminó con el pecado,'},{ref:'Ro 6:7',text:'porque el que ha muerto, ha sido justificado del pecado.'},{ref:'Col 3:5',text:'Haced morir, pues, lo terrenal en vosotros: fornicación, impureza, pasiones desordenadas, malos deseos y avaricia, que es idolatría.'},{ref:'Salmo 32:1-2',text:'«Bienaventurado aquel cuya transgresión ha sido perdonada»: el que sufre en la carne descansa del pecado (Sal 32:1).'}], comment:{author:'Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)',text:'Armarse con la mentalidad de la pasión es estrategia cristiana: quien padeció en la carne rompió con el pecado. El bautismo incorporó al creyente a la muerte de Cristo; ahora la mente de la cruz organiza la vida. Sufrir como Cristo no es fatalismo sino armamento para la guerra santa contra el pecado.'} },
  { id:'v36', x:310, y:640, cat:'iglesia', title:'Vivir según voluntad de Dios', ref:'1 Pe 4:2-3', verses:[{ref:'1 Pe 4:2',text:'para no vivir el tiempo que resta en la carne, conforme a las concupiscencias de los hombres, sino conforme a la voluntad de Dios,'},{ref:'1 Ts 4:3',text:'pues la voluntad de Dios es vuestra santificación; que os apartéis de fornicación;'},{ref:'Ef 2:3',text:'entre los cuales también todos nosotros vivimos en otro tiempo en los deseos de nuestra carne, haciendo la voluntad de la carne y de los pensamientos; y éramos por naturaleza hijos de ira, lo mismo que los demás.'},{ref:'Salmo 40:8',text:'«El hacer tu voluntad, Dios mío, me ha agradado»: vivir según la voluntad de Dios (Sal 40:8).'}], comment:{author:'Síntesis basada en Ben Witherington · A Socio-Rhetorical Commentary on 1-2 Peter',text:'El tiempo restante en la carne se rige por la voluntad de Dios, no por las concupiscencias. El catálogo de vicios gentiles (lascivia, codicias, embriaguez, orgías) describe el pasado abandonado. La conversión es cambio de cronómetro: ya no se vive para el deseo sino para la voluntad divina.'} },
  { id:'v37', x:540, y:640, cat:'esperanza', title:'Ya es tiempo de juicio', ref:'1 Pe 4:5-6', verses:[{ref:'1 Pe 4:5-6',text:'Pero ellos darán cuenta al que está preparado para juzgar a los vivos y a los muertos. Porque por esto también ha sido predicado el evangelio a los muertos, para que sean juzgados en la carne según los hombres, pero vivan en el espíritu según Dios.'},{ref:'Ez 18:30',text:'Por tanto, os juzgaré, oh casa de Israel, cada uno según sus caminos, dice Jehová el Señor. Convertíos, y apartaos de todas vuestras transgresiones, y no os será la iniquidad causa de ruina.'},{ref:'2 Ti 4:1',text:'Te encarezco delante de Dios y del Señor Jesucristo, que juzgará a los vivos y a los muertos en su manifestación y en su reino.'}], comment:{author:'Síntesis basada en I. Howard Marshall · 1 Peter (IVPNTC)',text:'Los burladores darán cuenta al Juez de vivos y muertos. El evangelio predicado a los muertos alude probablemente a cristianos ya fallecidos que oyeron en vida la palabra y serán juzgados según los hombres pero vivificados según Dios. La esperanza cristiana atraviesa la muerte: el veredicto humano no es el final.'} },
  { id:'v38', x:80, y:760, cat:'iglesia', title:'Sobre todo, amor ferviente', ref:'1 Pe 4:7-8', verses:[{ref:'1 Pe 4:8',text:'Y ante todo, tened entre vosotros ferviente amor, porque el amor cubrirá multitud de pecados.'},{ref:'Pr 10:12',text:'El odio despierta rencillas; pero el amor cubre todas las transgresiones.'},{ref:'Stg 5:20',text:'sepa que el que hace volver a un pecador del error de su camino, salvará de muerte un alma, y cubrirá multitud de pecados.'}], comment:{author:'Síntesis basada en Juan Calvino · Comentario a 1 Pedro',text:'El fin está cerca: la vigilancia orante es atmósfera del amor ferviente. La cita de Proverbios 10 recibe cumplimiento eclesial: el amor cubre, no oculta cínica sino sanadoramente, la multitud de pecados. El amor no es sentimiento privado sino práctica comunitaria que preserva al rebaño de la disolución.'} },
  { id:'v39', x:310, y:760, cat:'iglesia', title:'Hospitalidad sin murmuración', ref:'1 Pe 4:9', verses:[{ref:'1 Pe 4:9',text:'Hospitalidad unos para con otros sin murmuraciones.'},{ref:'Dt 10:19',text:'Amaréis, pues, al extranjero; porque forasteros fuisteis en la tierra de Egipto.'},{ref:'He 13:2',text:'No os olvidéis de la hospitalidad, porque por ella algunos, sin saberlo, hospedaron ángeles.'}], comment:{author:'Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction',text:'La hospitalidad sin murmuración es virtud típicamente cristiana: la casa abierta al forastero reproduce la hospitalidad divina. Los desterrados del Asia Menor saben lo que es no tener hogar; su apertura al otro es memoria activa del éxodo. Sin murmuración significa sin cálculo: el huésped se recibe como a Cristo.'} },
  { id:'v40', x:540, y:760, cat:'iglesia', title:'Administradores de la gracia', ref:'1 Pe 4:10-11', verses:[{ref:'1 Pe 4:10',text:'Cada uno según el don que ha recibido, minístrelo a los otros, como buenos administradores de la multiforme gracia de Dios.'},{ref:'1 Co 4:7',text:'Porque ¿quién te distingue? ¿o qué tienes que no hayas recibido? Y si lo recibiste, ¿por qué te glorías como si no lo hubieras recibido?'},{ref:'Ro 12:6',text:'De manera que, teniendo diferentes dones, según la gracia que nos es dada, si el de profecía, úsese conforme a la medida de la fe.'},{ref:'Proverbios 18:16',text:'«El don del hombre le ensancha el camino»: el don recibido se administra (Pr 18:16).'}], comment:{author:'Síntesis basada en Karen Jobes · 1 Peter (BECNT)',text:'Todo don es administración de la gracia multiforme de Dios. El que habla, hable como oráculos de Dios; el que sirve, sirva con la fuerza que Dios da. La vocación eclesial es economomaía: ni poseedores ni autores, sino mayordomos. La doxología final cierra la instrucción: a Dios sea la gloria por Jesucristo.'} },
  { id:'v41', x:80, y:880, cat:'esperanza', title:'No os extrañéis del fuego', ref:'1 Pe 4:12', verses:[{ref:'1 Pe 4:12',text:'Amados, no os sorprendáis del fuego de prueba que os ha sobrevenido, como si alguna cosa extraña os aconteciese,'},{ref:'Dn 3:25',text:'He aquí yo veo cuatro hombres sueltos que se pasean en medio del fuego sin sufrir ningún daño, y el aspecto del cuarto es semejante a hijo de los dioses.'},{ref:'1 Co 10:13',text:'No os ha sobrevenido ninguna tentación que no sea humana; pero fiel es Dios, que no os dejará ser tentados más de lo que podéis resistir, sino que dará también juntamente con la tentación la salida, para que podáis soportar.'}], comment:{author:'Síntesis basada en John Elliott · 1 Peter (Anchor Bible)',text:'El "fuego" (pyrōsis) es la prueba presente, quizá persecución neroniana. No es acontecimiento extraño sino comunión con los sufrimientos de Cristo. La sorpresa traicionaría que la iglesia se creyó ajena al drama pascual. El fuego no es condena sino fragua de la identidad cristiana.'} },
  { id:'v42', x:310, y:880, cat:'esperanza', title:'Gozaos en participar de Cristo', ref:'1 Pe 4:13', verses:[{ref:'1 Pe 4:13',text:'sino gozaos por cuanto sois participantes de los sufrimientos de Cristo, para que también en la revelación de su gloria os gocéis con gran alegría.'},{ref:'Sal 89:15-16',text:'Bienaventurado el pueblo que sabe aclamarte; andará, oh Jehová, a la luz de tu rostro. En tu nombre se alegrará todo el día, y en tu justicia será enaltecido.'},{ref:'Ro 8:17',text:'Y si hijos, también herederos; herederos de Dios y coherederos con Cristo, si es que padecemos juntamente con él, para que juntamente con él seamos glorificados.'}], comment:{author:'Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado',text:'El gozo en el sufrimiento es paradójico sólo para quien no ha comprendido la comunión (koinōnia) con Cristo. Participar de los sufrimientos es la antesala de participar de la gloria. La resurrección no se salta la cruz: la recorre. El gozo escatológico se anticipa en el sufrimiento presente.'} },
  { id:'v43', x:540, y:880, cat:'esperanza', title:'Bienaventurados los injuriados', ref:'1 Pe 4:14-16', verses:[{ref:'1 Pe 4:14',text:'Si sois vituperados por el nombre de Cristo, sois bienaventurados, porque el glorioso Espíritu de Dios reposa sobre vosotros. Ciertamente, de ellos, según él, es blasfemado, pero según vosotros es glorificado.'},{ref:'Sal 89:24',text:'Mas mi fieles y mi misericordia estarán con él; y en mi nombre será enaltecido su poder.'},{ref:'Mt 5:11',text:'Bienaventurados sois cuando por mi causa os vituperen y os persigan, y digan toda clase de mal contra vosotros, mintiendo.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Message of the New Testament',text:'El vituperio por el nombre de Cristo es bienaventuranza porque el Espíritu de gloria reposa sobre el creyente perseguido. La paradoja del nombre: blasfemado por los enemigos, glorificado en los creyentes. Sufrir como cristiano es honra; sufrir como homicida o ladrón es vergüenza. La identidad confesada santifica el dolor.'} },
  { id:'v44', x:80, y:1000, cat:'iglesia', title:'Sufrir según voluntad de Dios', ref:'1 Pe 4:17-19', verses:[{ref:'1 Pe 4:19',text:'De modo que los que padecen según la voluntad de Dios, encomienden sus almas al fiel Creador, y hagan el bien.'},{ref:'Job 1:21',text:'y dijo: Desnudo salí del vientre de mi madre, y desnudo volveré allá. Jehová dio, y Jehová quitó; sea el nombre de Jehová bendito.'},{ref:'Lc 23:46',text:'Entonces Jesús, clamando a gran voz, dijo: Padre, en tus manos encomiendo mi espíritu. Y habiendo dicho esto, expiró.'}], comment:{author:'Síntesis basada en N.T. Wright · The Day the Revolution Began',text:'El juicio empieza por la casa de Dios; con mayor razón los desobedientes. El sufrimiento cristiano no es castigo sino purificación escatológica. Encomendar el alma al fiel Creador es imitar a Cristo en la cruz (Lc 23:46). Hacer el bien en medio del fuego es la firma del discipulado: ni victimismo ni revancha, sino entrega activa.'} },
  { id:'v45', x:700, y:640, cat:'iglesia', title:'Ruego a los ancianos', ref:'1 Pe 5:1', verses:[{ref:'1 Pe 5:1',text:'Ruego a los ancianos que están entre vosotros, yo anciano también con ellos, y testigo de los padecimientos de Cristo, que soy también participante de la gloria que será revelada:'},{ref:'Nm 11:16',text:'Entonces Jehová dijo a Moisés: Reúneme setenta varones de los ancianos de Israel, que tú sabes que son ancianos del pueblo y sus principales; y tráelos a la puerta del tabernáculo de reunión, y esperen allí contigo.'},{ref:'2 Jn 1:1',text:'El anciano, a la señora elegida y a sus hijos, a quienes yo amo en la verdad; y no sólo yo, sino también todos los que han conocido la verdad.'}], comment:{author:'Síntesis basada en Wayne Grudem · 1 Peter (TNTC)',text:'Pedro se presenta como co-anciano, testigo de los padecimientos y participante de la gloria venidera. La triple identidad evita el autoritarismo: la autoridad pastoral nace del servicio compartido, no del cargo. El anciano testigo del Calvario es también heredero de la parusía: el pasado pascual y el futuro glorioso sostienen el oficio.'} },
  { id:'v46', x:930, y:640, cat:'iglesia', title:'Apacienten la grey de Dios', ref:'1 Pe 5:2-3', verses:[{ref:'1 Pe 5:2-3',text:'apacentad la grey de Dios que está entre vosotros, cuidando de ella, no por fuerza, sino voluntariamente; no por ganancia deshonesta, sino con ánimo pronto; no como teniendo señorío sobre los que están a vuestro cuidado, sino siendo ejemplos de la grey.'},{ref:'Ez 34:2-3',text:'Hijo de hombre, profetiza contra los pastores de Israel; profetiza, y di a los pastores: Así ha dicho Jehová el Señor: ¡Ay de los pastores de Israel, que se apacientan a sí mismos! ¿No apacientan los rebaños los pastores?'},{ref:'Jn 21:16',text:'Le dijo segunda vez: Simón, hijo de Jonás, ¿me amas? Pedro le respondió: Sí, Señor; tú sabes que te amo. Le dijo: Pastorea mis ovejas.'}], comment:{author:'Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)',text:'El triple contraste (no por fuerza / no por ganancia / no como señorío) protege al pastor de las tres tentaciones clásicas: pereza, codicia, dominación. La grey es de Dios, no del pastor. Apacentar es cuidar, no explotar. El ejemplo sustituye al imperio: el pastor guía con la espalda, no con el látigo.'} },
  { id:'v47', x:1160, y:640, cat:'cristo', title:'Príncipe de los pastores', ref:'1 Pe 5:4', verses:[{ref:'1 Pe 5:4',text:'Y cuando aparezca el Príncipe de los pastores, vosotros recibiréis la corona incorruptible de gloria.'},{ref:'Zac 13:7',text:'Levántate, oh espada, contra el pastor, y contra el hombre compañero mío, dice Jehová de los ejércitos. Hiere al pastor, y serán dispersadas las ovejas; y volveré mi mano contra los pequeños.'},{ref:'He 13:20',text:'Y el Dios de paz que resucitó de los muertos a nuestro Señor Jesucristo, el gran pastor de las ovejas, por la sangre del pacto eterno.'}], comment:{author:'Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)',text:'El "Archipoimēn" es Cristo, Príncipe de los pastores que aparecerá en la parusía. La corona incorruptible de gloria contrasta con las coronas florales de los juegos ístmicos. Los pastores fieles no reciben el aplauso de los hombres sino el reconocimiento del Jefe supremo. El servicio presente se premia en la manifestación futura.'} },
  { id:'v48', x:700, y:760, cat:'iglesia', title:'Someteos los unos a los otros', ref:'1 Pe 5:5', verses:[{ref:'1 Pe 5:5',text:'Igualmente, jóvenes, estad sujetos a los ancianos; y todos, sumisos unos a otros, revestíos de humildad; porque: Dios resiste a los soberbios, y da gracia a los humildes.'},{ref:'Pr 3:34',text:'Ciertamente él escarnecerá a los escarnecedores, y a los humildes dará gracia.'},{ref:'Ef 5:21',text:'sometiéndoos unos a otros en el temor de Dios.'}], comment:{author:'Síntesis basada en Scot McKnight · 1 Peter (NIVAC)',text:'La sumisión mutua es ley de la casa de Dios: los jóvenes a los ancianos y todos a todos. La humildad es vestidura (egkomboomasthai) que identifica al discípulo. La cita de Proverbios 3 estructura la sección: la soberbia encuentra resistencia divina, la humildad encuentra gracia. La jerarquía eclesial se rige por la paradoja evangélica.'} },
  { id:'v49', x:930, y:760, cat:'pacto', title:'Dios resiste a los soberbios', ref:'1 Pe 5:5-6', verses:[{ref:'1 Pe 5:6',text:'Humillaos, pues, bajo la poderosa mano de Dios, para que él os exalte cuando fuere tiempo,'},{ref:'Is 57:15',text:'Porque así dijo el Alto y Sublime, el que habita la eternidad, y cuyo nombre es el Santo: Yo habito en la altura y la santidad, y con el quebrantado y humilde de espíritu, para hacer vivir el espíritu de los humildes, y para vivificar el corazón de los quebrantados.'},{ref:'Stg 4:6',text:'Pero él da mayor gracia. Por esto dice: Dios resiste a los soberbios, y da gracia a los humildes.'}], comment:{author:'Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro',text:'La mano poderosa de Dios es a la vez abajamiento y exaltación. El tiempo del exaltamiento lo fija Dios, no el creyente. La soberbia choca con la resistencia divina: antitēssetai es verbo militar, Dios se forma en línea de batalla contra el soberbio. La humildad es táctica sabia ante el General de los cielos.'} },
  { id:'v50', x:1160, y:760, cat:'esperanza', title:'Echando toda ansiedad sobre Él', ref:'1 Pe 5:7', verses:[{ref:'1 Pe 5:7',text:'echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.'},{ref:'Sal 55:22',text:'Echa sobre Jehová tu carga, y él te sustentará; no dejará para siempre caído al justo.'},{ref:'Mt 6:25',text:'Por tanto os digo: No os afanéis por vuestra vida, qué habéis de comer o qué habéis de beber; ni por vuestro cuerpo, qué habéis de vestir. ¿No es la vida más que el alimento, y el cuerpo más que el vestido?'}], comment:{author:'Síntesis basada en Matthew Henry · Comentario bíblico completo',text:'El verbo "epiripsantes" (echar sobre) supone un acto consciente y total: toda la ansiedad, sin excepción. El fundamento es la solicitud divina: a Dios le importa (melei) el creyente. La ansiedad no es ingenuidad psicológica sino olvido teológico; sanarla es recordar el cuidado del Padre. Echar y cuidar son los dos lados de la fe.'} },
  { id:'v51', x:700, y:880, cat:'iglesia', title:'Velad y resistid al diablo', ref:'1 Pe 5:8-9', verses:[{ref:'1 Pe 5:8',text:'Sed sobrios, y velad; porque vuestro adversario el diablo, como león rugiente, anda alrededor buscando a quien devorar;'},{ref:'Job 1:7',text:'Y Jehová dijo a Satanás: ¿De dónde vienes? Respondiendo Satanás a Jehová, dijo: De rodear la tierra, y de andar por ella.'},{ref:'Ef 6:11',text:'Vestíos de toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo.'}], comment:{author:'Síntesis basada en Stanley Hauerwas · The Hauerwas Reader',text:'El diablo es adversario (antidikos) jurídico y león rugiente: la doble imagen evoca tribunal y selva. La sobriedad y la vigilia son virtudes combativas. Resistir firmes en la fe es táctica comunitaria: las tentaciones del desterrado se vencen en red. Los hermanos en el mundo padecen los mismos sufrimientos: la lucha es universal pero compartida.'} },
  { id:'v52', x:930, y:880, cat:'esperanza', title:'El Dios de toda gracia', ref:'1 Pe 5:10', verses:[{ref:'1 Pe 5:10',text:'Mas el Dios de toda gracia, que nos llamó a su gloria eterna en Jesucristo, después que hayáis padecido un poco de tiempo, él mismo os perfeccione, afirme, fortalezca y establezca.'},{ref:'Sal 138:8',text:'Jehová cumplirá su propósito en mí; tu misericordia, oh Jehová, es para siempre; no desampares la obra de tus manos.'},{ref:'2 Ts 2:16-17',text:'Y el mismo nuestro Señor Jesucristo, y Dios nuestro Padre, el cual nos amó y nos dio consuelo eterno y buena esperanza por gracia, conforte vuestros corazones, y os confirme en toda buena palabra y obra.'}], comment:{author:'Síntesis basada en Karen Jobes · 1 Peter (BECNT)',text:'Los cuatro verbos (perfeccionar, afirmar, fortalecer, establecer) trazan la obra de Dios después del padecimiento breve. La gracia "de toda gracia" es fuente suficiente para cada etapa. El llamamiento a la gloria eterna precede al sufrimiento y lo sobrevive: el "poco tiempo" se mide por el reloj escatológico, no por el cronómetro humano.'} },
  { id:'v53', x:1160, y:880, cat:'iglesia', title:'A él sea gloria y dominio', ref:'1 Pe 5:11', verses:[{ref:'1 Pe 5:11',text:'A él sea la gloria y el dominio por los siglos de los siglos. Amén.'},{ref:'1 Cr 29:11',text:'Tuya, oh Jehová, es la magnificencia, y el poder, la gloria, la victoria y el honor; porque todas las cosas que están en el cielo y en la tierra son tuyas. Tuyo, oh Jehová, es el reino, y tú eres excelso sobre todos.'},{ref:'Ap 1:6',text:'y nos hizo reyes y sacerdotes para Dios, su Padre; a él sea gloria e imperio por los siglos de los siglos. Amén.'}], comment:{author:'Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation',text:'La doxología atribuye a Dios la gloria y el "kratos" (poder soberano, hapax del NT) por los siglos. La fórmula recontextualiza el lenguaje imperial romano bajo la soberanía divina. El Cesar no es kyrios; sólo Dios es el Soberano de los siglos. La doxología cierra el cuerpo de la carta con la confesión antiidolátrica.'} },
  { id:'v54', x:700, y:1000, cat:'iglesia', title:'Saludos desde Babilonia', ref:'1 Pe 5:12-13', verses:[{ref:'1 Pe 5:12-13',text:'Por medio de Silvano, a quien tengo por hermano fiel, os he escrito brevemente, exhortando y testificando que esta es la verdadera gracia de Dios, en la cual estáis. Os saluda la iglesia que está en Babilonia, juntamente con mi hijo Marcos.'},{ref:'Sal 137:1',text:'Junto a los ríos de Babilonia, allí nos sentábamos, y aun llorábamos, acordándonos de Sion.'},{ref:'Hch 12:12',text:'Y habiendo considerado esto, llegó a casa de María la madre de Juan, el que por sobrenombre era Marcos, donde muchos estaban reunidos orando.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Silvano (Silas) es amanuensis y garante; Marcos es hijo espiritual de Pedro. "Babilonia" es criptónimo de Roma: la capital perseguidora recibe el nombre del exilio paradigmático. La "verdadera gracia de Dios" es el resumen teológico de toda la carta: la gracia que sostiene en el fuego es la única verdadera.'} },
  { id:'v55', x:930, y:1000, cat:'pacto', title:'Paz a los que están en Cristo', ref:'1 Pe 5:14', verses:[{ref:'1 Pe 5:14',text:'Os saluda todos vosotros con beso de amor. Paz sea con todos vosotros los que estáis en Cristo Jesús. Amén.'},{ref:'1 Ts 5:26',text:'Saludad a todos los hermanos con beso santo.'},{ref:'Ro 16:16',text:'Saludaos los unos a los otros con beso santo. Os saludan todas las iglesias de Cristo.'},{ref:'Salmo 85:10',text:'«La misericordia y la verdad se encontraron»: el beso de paz une gracia y verdad (Sal 85:10).'}], comment:{author:'Síntesis basada en I. Howard Marshall · 1 Peter (IVPNTC)',text:'El beso de amor es liturgia familiar: la comunidad desterrada se reconoce como hermandad. La paz final condensa la bendición del saludo inicial, ahora multiplicada por toda la carta. "En Cristo Jesús" es la ubicación existencial del creyente: fuera de él no hay paz; en él, toda paz, aun en el fuego de Roma.'} },
];

const CONNECTIONS = [
  ['v1','v2'],
  ['v2','v3'],
  ['v3','v4'],
  ['v4','v5'],
  ['v5','v6'],
  ['v6','v7'],
  ['v7','v8'],
  ['v8','v9'],
  ['v9','v10'],
  ['v10','v11'],
  ['v11','v12'],
  ['v2','v7'],
  ['v9','v12'],
  ['v12','v13'],
  ['v13','v14'],
  ['v14','v15'],
  ['v15','v16'],
  ['v16','v17'],
  ['v17','v18'],
  ['v18','v19'],
  ['v19','v20'],
  ['v20','v21'],
  ['v21','v22'],
  ['v22','v23'],
  ['v14','v16'],
  ['v20','v23'],
  ['v23','v24'],
  ['v24','v25'],
  ['v25','v26'],
  ['v26','v27'],
  ['v27','v28'],
  ['v28','v29'],
  ['v29','v30'],
  ['v30','v31'],
  ['v31','v32'],
  ['v32','v33'],
  ['v33','v34'],
  ['v25','v27'],
  ['v30','v32'],
  ['v33','v35'],
  ['v35','v36'],
  ['v36','v37'],
  ['v37','v38'],
  ['v38','v39'],
  ['v39','v40'],
  ['v40','v41'],
  ['v41','v42'],
  ['v42','v43'],
  ['v43','v44'],
  ['v36','v40'],
  ['v41','v44'],
  ['v44','v45'],
  ['v45','v46'],
  ['v46','v47'],
  ['v47','v48'],
  ['v48','v49'],
  ['v49','v50'],
  ['v50','v51'],
  ['v51','v52'],
  ['v52','v53'],
  ['v53','v54'],
  ['v54','v55'],
  ['v46','v48'],
  ['v50','v52'],
  ['v1','v55'],
  ['v2','v52'],
  ['v3','v47'],
  ['v4','v42'],
  ['v5','v53'],
  ['v6','v37'],
  ['v7','v50'],
  ['v8','v35'],
  ['v9','v25'],
  ['v10','v33'],
  ['v11','v34'],
  ['v12','v13'],
  ['v14','v46'],
  ['v15','v31'],
  ['v16','v47'],
  ['v17','v44'],
  ['v18','v51'],
  ['v20','v35'],
  ['v21','v42'],
  ['v22','v43'],
  ['v23','v33'],
  ['v26','v49'],
  ['v28','v38'],
  ['v29','v50'],
  ['v31','v51'],
  ['v34','v37'],
  ['v38','v46'],
  ['v40','v52'],
  ['v41','v4'],
  ['v44','v7'],
  ['v45','v15'],
  ['v47','v10'],
  ['v49','v9'],
  ['v50','v2'],
  ['v51','v18'],
  ['v52','v11'],
  ['v53','v5'],
  ['v54','v6'],
  ['v55','v1'],
];

const CLUSTERS = [
  [
    0,
    "ESPERANZA VIVA Y SANTIDAD · 1 Pe 1:1-25",
    "Esperanza viva y santidad",
    "1 Pe 1:1-25",
    "apóstol de Jesucristo, elegidos forasteros, esperanza viva por resurrección, herencia incorruptible, prueba de fe más preciosa que oro, profetas investigaron, mentes preparadas, sed santos, redimidos con sangre preciosa, engendrados por palabra"
  ],
  [
    1,
    "PUEBLO ESCOGIDO Y SUMISIÓN · 1 Pe 2:1-25",
    "Pueblo escogido y sumisión",
    "1 Pe 2:1-25",
    "leche espiritual, piedra viva, casa espiritual, piedra angular y de tropiezo, linaje escogido, real sacerdocio, nación santa, extranjeros y peregrinos, sumisión a autoridades, siervos y amos, ejemplo del Siervo sufriente"
  ],
  [
    2,
    "VIDA SANTA Y SUFRIMIENTO · 1 Pe 3:1-22",
    "Vida santa y sufrimiento",
    "1 Pe 3:1-22",
    "esposas sumisas, adorno interior, mujeres santas del AT, maridos sabios, bendecid y heredad bendición, quién quiere amar la vida, santificad a Cristo, esperanza con mansedumbre, Cristo sufrió por los pecados, espíritus en prisión, bautismo"
  ],
  [
    3,
    "VIDA CRISTIANA Y SUFRIMIENTO POR CRISTO · 1 Pe 4:1-19",
    "Vida cristiana y sufrimiento por Cristo",
    "1 Pe 4:1-19",
    "armaos con la mente de Cristo, voluntad de Dios, juicio empieza por la casa, amor ferviente, hospitalidad, buenos administradores, no os extrañe el fuego, gozo en participar de Cristo, bienaventurados los injuriados, sufrir según la voluntad de Dios"
  ],
  [
    4,
    "PASTORES Y GREY, DESPEDIDA · 1 Pe 5:1-14",
    "Pastores y grey, despedida",
    "1 Pe 5:1-14",
    "ruego a los ancianos, apacienten la grey, Príncipe de los pastores, sumisos los jóvenes, Dios resiste al soberbio, echad la ansiedad, velad contra el diablo, Dios de toda gracia, él os perfeccionará, saludos desde Babilonia, paz en Cristo"
  ]
];

const INTRO = {
  "title": "1 Pedro",
  "subtitle": "Estructura del mapa · 5 grupos temáticos",
  "summary": "1 Pedro es una carta circular a los cristianos dispersos en el Asia Menor romano (1:1). Pedro escribe desde \"Babilonia\" (= Roma, 5:13) ca. 62-64 d.C., poco antes de la persecución neroniana. Los ejes teológicos son la esperanza viva nacida de la resurrección (1:3), la santidad del pueblo escogido (1:15-16), el sacerdocio real del Israel renovado (2:9), la sumisión en el orden civil y doméstico (2:13-3:7), el sufrimiento por justicia como participación en Cristo (2:21-25; 4:12-19), el ejemplo del Siervo sufriente de Isaias 53 y la peregrinación de los desterrados. La carta transfiere a la iglesia de origen gentil los títulos del Sinaí y la sostiene con la promesa de una herencia incorruptible reservada en los cielos, mientras el fuego prueba la fe más preciosa que el oro.",
  "why_order": "El orden sigue el flujo de la carta. (1) Pedro abre con el saludo trinitario, la esperanza viva nacida de la resurrección, la herencia incorruptible, la prueba de fe más preciosa que el oro, los profetas que indagaron su propio oráculo, la sobriedad del desterrado, el mandato de santidad del Levítico y la sangre preciosa del Cordero destinado antes de la fundación (1:1-25). (2) La identidad eclesial se despliega en piedras vivas, casa espiritual, sacerdocio real, nación santa, pueblo adquirido; sumisión a las autoridades, honra a todos, sumisión de los siervos y ejemplo del Siervo sufriente que lleva los pecados en el madero (2:1-25). (3) La vida en los hogares mixtos: esposas castas, maridos sabios, bendición por injuria, el Salmo 34 como compás, santificad a Cristo en el corazón, Cristo padeció por los injustos y predicó a los espíritus en prisión (3:1-22). (4) Armarse con la mentalidad de la pasión, vivir según la voluntad de Dios, amor ferviente, hospitalidad, dones como administración de la gracia, no extrañarse del fuego de prueba, gozo en participar de los sufrimientos de Cristo y entrega al fiel Creador (4:1-19). (5) El ruego a los ancianos como co-anciano y testigo, el apacentamiento sin señorío, el Príncipe de los pastores, la sumisión mutua, la humillación bajo la mano de Dios, echar la ansiedad, resistir al diablo, el Dios de toda gracia que perfecciona y la despedida desde Babilonia con beso de amor y paz en Cristo (5:1-14)."
};

const VERSIONS = {
  "1pe-1:3": {
    "rvr1960": "Bendito el Dios y Padre de nuestro Señor Jesucristo, que según su grande misericordia nos hizo renacer para una esperanza viva, por la resurrección de Jesucristo de los muertos,",
    "nvi": "Alabado sea el Dios y Padre de nuestro Señor Jesucristo, que por su gran misericordia nos ha hecho nacer de nuevo mediante la resurrección de Jesucristo, para que tengamos una esperanza viva,",
    "lbla": "Bendito sea el Dios y Padre de nuestro Señor Jesucristo, quien según su gran misericordia, nos ha hecho nacer de nuevo a una esperanza viva, mediante la resurrección de Jesucristo de entre los muertos,",
    "note": "La RVR 'Bendito' traduce 'eulogētos' (bendecido); la NVI parafrasea 'Alabado sea'. La LBLA 'nacer de nuevo a' es más literal que la RVR 'renacer para'. La 'esperanza viva' (elpida zōsan) se preserva en las tres. La resurrección es fundamento cronológico y causal de la nueva esperanza: la carta se ancla en el sepulcro vacío."
  },
  "1pe-1:15-16": {
    "rvr1960": "sino, como aquel que os llamó es santo, sed también vosotros santos en toda vuestra manera de vivir; porque escrito está: Sed santos, porque yo soy santo.",
    "nvi": "sino más bien, así como aquel que los llamó es santo, también ustedes sean santos en todo lo que hagan, pues está escrito: Sean santos, porque yo soy santo.",
    "lbla": "sino que así como aquel que os llamó es santo, así también sed vosotros santos en toda vuestra manera de vivir; porque escrito está: Sed santos, porque yo soy santo.",
    "note": "Las tres traducciones preservan la cita literal de Lv 19:2 ('Sed santos, porque yo soy santo'). La RVR/LBLA 'manera de vivir' traduce 'anastrophē' (conducta); la NVI 'todo lo que hagan' parafrasea. La santidad no es perfeccionismo sino reproducción del carácter divino en toda conducta. El mandato sinaítico se actualiza en el Israel renovado."
  },
  "1pe-1:18-19": {
    "rvr1960": "sabiendo que fuisteis rescatados de vuestra vana manera de vivir, la cual recibisteis de vuestros padres, no con cosas corruptibles, como oro o plata, sino con la sangre preciosa de Cristo, como de un cordero sin mancha y sin contaminación,",
    "nvi": "Como bien saben, ustedes fueron rescatados de la vida inútil que heredaron de sus antepasados. El precio de su rescate no se pagó con cosas perecederas, como el oro o la plata, sino con la sangre preciosa de Cristo, como de un cordero sin mancha y sin defecto.",
    "lbla": "sabiendo que no fuisteis redimidos de vuestra vana manera de vivir (la cual heredasteis de vuestros padres), con cosas perecederas como oro o plata, sino con sangre preciosa, como de un cordero sin tacha y sin mancha, la sangre de Cristo.",
    "note": "La RVR 'rescatados' y la LBLA 'redimidos' traducen el mismo 'elytrōthēte' (lytroō). La LBLA reordena colocando 'la sangre de Cristo' al final para claridad. La NVI 'precio de su rescate' explicita la metáfora comercial. La doble imagen (cordero pascual + Siervo de Is 53) condensa la cristología redentora."
  },
  "1pe-2:9": {
    "rvr1960": "Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios, para que anunciéis las virtudes de aquel que os llamó de las tinieblas a su luz admirable;",
    "nvi": "Pero ustedes son linaje escogido, real sacerdocio, nación santa, pueblo que pertenece a Dios, para que proclamen las obras maravillosas de aquel que los llamó de las tinieblas a su luz admirable.",
    "lbla": "Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido para posesión suya, a fin de que anunciéis las virtudes de aquel que os llamó de las tinieblas a su luz admirable,",
    "note": "Las tres versiones preservan los cuatro títulos del Sinaí (Ex 19:5-6): linaje escogido, real sacerdocio, nación santa, pueblo adquirido. La NVI 'obras maravillosas' sustituye la RVR/LBLA 'virtudes' (aretas). El sacerdocio 'real' (basileion) comparte la realeza del Mesías y proclama las excelencias del Dios que llama."
  },
  "1pe-2:24": {
    "rvr1960": "quien llevó él mismo nuestros pecados en su cuerpo sobre el madero, para que nosotros, estando muertos a los pecados, vivamos a la justicia; y por cuya herida fuisteis sanados.",
    "nvi": "Él mismo, en su cuerpo, llevó al madero nuestros pecados, para que muramos al pecado y vivamos para la justicia. Por sus heridas ustedes fueron sanados.",
    "lbla": "y Él mismo llevó nuestros pecados en su cuerpo sobre la cruz, a fin de que muramos al pecado y vivamos a la justicia, porque por sus heridas fuisteis sanados.",
    "note": "La RVR 'madero' traduce 'xylon'; la LBLA 'cruz' y la NVI 'madero' alternan. La RVR 'estando muertos a los pecados' (apogenomenoi) vs NVI/LBLA 'muramos al pecado'. La cita de Is 53:5 ('por cuya herida fuisteis sanados') recibe cumplimiento pascual. La cruz es expiación y transformación a la vez."
  },
  "1pe-3:15": {
    "rvr1960": "sino santificad a Dios el Señor en vuestros corazones, y estad siempre preparados para presentar defensa con mansedumbre y reverencia ante todo el que os demande razón de la esperanza que hay en vosotros;",
    "nvi": "Más bien, honren en su corazón a Cristo como Señor. Estén siempre preparados para responder a todo el que les pida razón de la esperanza que ustedes tienen,",
    "lbla": "sino santificad a Cristo como Señor en vuestros corazones, estando siempre preparados para presentar defensa ante todo el que os demande razón de la esperanza que hay en vosotros,",
    "note": "La RVR 'santificad a Dios el Señor' sigue la variante 'theon'; la NVI y LBLA 'santificad/honren a Cristo como Señor' siguen la variante 'Christon' (mejor atestiguada). El trasfondo es Is 8:13 ('a Yahvé de los ejércitos, a él santificad'). La apología cristiana es mansa y reverente, no agresiva."
  },
  "1pe-3:18": {
    "rvr1960": "Porque también Cristo padeció una sola vez por los pecados, el justo por los injustos, para llevarnos a Dios, siendo a la verdad muerto en la carne, pero vivificado en el espíritu;",
    "nvi": "Porque Cristo murió por los pecados una vez para siempre, el justo por los injustos, a fin de llevarlos a ustedes a Dios. Murió en el cuerpo pero vivió por el Espíritu,",
    "lbla": "Porque también Cristo murió por los pecados una sola vez, el justo por los injustos, para llevarnos a Dios, muerto en la carne pero vivificado en el espíritu;",
    "note": "La RVR 'padeció' traduce 'epathen'; la NVI/LBLA 'murió'. El 'hapax' (una sola vez) se preserva en las tres: niega toda repetición sacrificial. La RVR 'muerto en la carne, vivificado en el espíritu' es literal; la NVI 'cuerpo/Espíritu' capitaliza. El fin (prosagō) es llevarnos al Padre."
  },
  "1pe-4:8": {
    "rvr1960": "Y ante todo, tened entre vosotros ferviente amor, porque el amor cubrirá multitud de pecados.",
    "nvi": "Sobre todo, ámense profundamente los unos a los otros, porque el amor cubre multitud de pecados.",
    "lbla": "Sobre todo, sed fervientes en vuestro amor los unos por los otros, pues el amor cubre una multitud de pecados.",
    "note": "Las tres traducciones preservan la cita de Pr 10:12. La RVR 'ferviente' traduce 'ektenē' (estirado); la NVI 'profundamente' parafrasea; la LBLA 'fervientes' es más literal. El amor cubre (kalyptei) sin ocultar cínica sino sanadoramente. La caridad es terapia eclesial."
  },
  "1pe-5:7": {
    "rvr1960": "echando toda vuestra ansiedad sobre él, porque él tiene cuidado de vosotros.",
    "nvi": "Depositen en él toda ansiedad, porque él cuida de ustedes.",
    "lbla": "echando toda vuestra ansiedad sobre Él, porque Él tiene cuidado de vosotros.",
    "note": "La RVR y LBLA son casi idénticas: 'echando... porque él tiene cuidado'. La NVI 'Depositando' parafrasea 'epiripsantes' (echar sobre). El verbo 'melei' (tener cuidado, importar) es el fundamento: a Dios le concierne el creyente. La ansiedad se vence recordando la solicitud divina."
  }
};

const ORIGINAL_TEXTS = {
  "1pe-1:3": {
    "greek": "Εὐλογητὸς ὁ θεὸς καὶ πατὴρ τοῦ κυρίου ἡμῶν Ἰησοῦ Χριστοῦ, ὁ κατὰ τὸ πολὺ αὐτοῦ ἔλεος ἀναγεννήσας ἡμᾶς εἰς ἐλπίδα ζῶσαν",
    "translit": "Eulogētos ho theos kai patēr tou kyriou hēmōn Iēsou Christou, ho kata to poly autou eleos anagennēsas hēmas eis elpida zōsan",
    "interlinear": [
      {
        "greek": "Εὐλογητὸς",
        "translit": "Eulogētos",
        "gloss": "Bendito",
        "parse": "adjetivo nominativo (eulogeō = bendecir)"
      },
      {
        "greek": "ἀναγεννήσας ἡμᾶς",
        "translit": "anagennēsas hēmas",
        "gloss": "nos hizo renacer",
        "parse": "aoristo participio + acusativo (anagennaō = engendrar de nuevo)"
      },
      {
        "greek": "εἰς ἐλπίδα ζῶσαν",
        "translit": "eis elpida zōsan",
        "gloss": "para una esperanza viva",
        "parse": "preposición + acusativo + adjetivo (elpis = esperanza, zaō = vivir)"
      }
    ],
    "note": "La bendición inaugural ancla la carta en la resurrección. 'Anagennēsas' (engendrar de nuevo, hapax del NT) inaugura una existencia nueva cuyo fundamento es la misericordia grande de Dios. La esperanza está 'viva' (zōsan) porque vive el Cristo que la promete: no es optimismo sino certeza escatológica nacida del sepulcro vacío."
  },
  "1pe-1:7": {
    "greek": "ἵνα τὸ δοκίμιον ὑμῶν τῆς πίστεως πολὺ τιμιώτερον χρυσίου τοῦ ἀπολλυμένου εὑρεθῇ εἰς ἔπαινον καὶ δόξαν καὶ τιμὴν ἐν ἀποκαλύψει Ἰησοῦ Χριστοῦ",
    "translit": "hina to dokimion hymōn tēs pisteōs poly timiōteron chrysiou tou apollymenou heurethē eis epainon kai doxan kai timēn en apokalypsei Iēsou Christou",
    "interlinear": [
      {
        "greek": "τὸ δοκίμιον",
        "translit": "to dokimion",
        "gloss": "lo probado (la prueba genuina)",
        "parse": "artículo + nominativo (dokimion = metal probado)"
      },
      {
        "greek": "πολὺ τιμιώτερον χρυσίου",
        "translit": "poly timiōteron chrysiou",
        "gloss": "mucho más precioso que oro",
        "parse": "adverbio + comparativo + genitivo (timios = precioso, chrysos = oro)"
      },
      {
        "greek": "τοῦ ἀπολλυμένου",
        "translit": "tou apollymenou",
        "gloss": "que perece",
        "parse": "participio presente medio genitivo (apollumi = perecer)"
      }
    ],
    "note": "La fe probada (dokimion) es más preciosa que el oro probado por fuego. El oro perece; la fe aprobada resplandece en la parusía. La prueba no es castigo sino pedagogía: produce alabanza, gloria y honra escatológicas cuando Cristo sea revelado."
  },
  "1pe-1:13": {
    "greek": "διὸ ἀναζωσάμενοι τὰς ὀσφύας τῆς διανοίας ὑμῶν νήφοντες τελείως ἐλπίσατε ἐπὶ τὴν φερομένην ὑμῖν χάριν ἐν ἀποκαλύψει Ἰησοῦ Χριστοῦ",
    "translit": "dio anazōsamenoi tas osphyas tēs dianoias hymōn nēphontes teleiōs elpisate epi tēn pheromenēn hymin charin en apokalypsei Iēsou Christou",
    "interlinear": [
      {
        "greek": "ἀναζωσάμενοι τὰς ὀσφύας",
        "translit": "anazōsamenoi tas osphyas",
        "gloss": "ceñidos los lomos",
        "parse": "aoristo participio medio + acusativo (anazōnnumi = ceñir, osphys = lomo)"
      },
      {
        "greek": "τήν διανοίας ὑμῶν",
        "translit": "tēs dianoias hymōn",
        "gloss": "del entendimiento de vosotros",
        "parse": "genitivo (dianoia = mente, entendimiento)"
      },
      {
        "greek": "νήφοντες τελείως ἐλπίσατε",
        "translit": "nēphontes teleiōs elpisate",
        "gloss": "sed sobrios, esperad completamente",
        "parse": "participio presente + adverbio + aoristo imperativo (nēphō = velar, elpizō = esperar)"
      }
    ],
    "note": "La imagen del éxodo reaparece: ceñir los lomos es estar listo para partir (Ex 12:11). La esperanza cristiana es vigilia activa, no pasividad. La 'mente' (dianoia) es lo que se ciñe: el desterrado cristiano está listo porque su entendimiento está ordenado por la promesa de la gracia futura."
  },
  "1pe-1:15-16": {
    "greek": "ἀλλὰ κατὰ τὸν καλέσαντα ὑμᾶς ἅγιον καὶ αὐτοὶ ἅγιοι ἐν πάσῃ ἀναστροφῇ γενήθητε, διότι γέγραπται· ἅγιοι ἔσεσθε, ὅτι ἐγὼ ἅγιός",
    "translit": "alla kata ton kalesanta hymas hagion kai autoi hagioi en pasē anastrophē genēthēte, dioti gegraptai· hagioi esesthe, hoti egō hagios",
    "interlinear": [
      {
        "greek": "κατὰ τὸν καλέσαντα",
        "translit": "kata ton kalesanta",
        "gloss": "como el que llamó",
        "parse": "preposición + acusativo + aoristo participio (kaleō = llamar)"
      },
      {
        "greek": "ἅγιοι γενήθητε",
        "translit": "hagioi genēthēte",
        "gloss": "sed santos",
        "parse": "adjetivo + aoristo pasivo imperativo (ginomai = llegar a ser)"
      },
      {
        "greek": "ἐν πάσῃ ἀναστροφῇ",
        "translit": "en pasē anastrophē",
        "gloss": "en toda manera de vivir",
        "parse": "preposición + dativo (anastrophē = conducta)"
      },
      {
        "greek": "ἅγιοι ἔσεσθε",
        "translit": "hagioi esesthe",
        "gloss": "santos seréis",
        "parse": "adjetivo + futuro indicativo (Lv 19:2)"
      }
    ],
    "note": "La cita de Lv 19:2 transfiere al Israel nuevo el mandato sinaítico: la santidad es la forma de Dios en su pueblo. No es perfeccionismo moralista sino reproducción del carácter divino en toda conducta (anastrophē). El Dios que llama es a la vez el modelo y el agente de la santidad exigida."
  },
  "1pe-1:18-19": {
    "greek": "εἰδότες ὅτι οὐ φθαρτοῖς ἀργυρίῳ ἢ χρυσίῳ ἐλυτρώθητε ἐκ τῆς ματαίας ὑμῶν ἀναστροφῆς πατροπαραδότου, ἀλλὰ τιμίῳ αἵματι ὡς ἀμνοῦ ἀμώμου καὶ ἀσπίλου Χριστοῦ",
    "translit": "eidotes hoti ou phthartois argyriō ē chrysiō elythrōthēte ek tēs mataias hymōn anastrophēs patroparadotou, alla timiō haimati hōs amnou amōmou kai aspilou Christou",
    "interlinear": [
      {
        "greek": "οὐ φθαρτοῖς ἀργυρίῳ ἢ χρυσίῳ",
        "translit": "ou phthartois argyriō ē chrysiō",
        "gloss": "no con perecederos plata u oro",
        "parse": "negación + dativos (phthartos = corruptible, argyrios = plata, chrysos = oro)"
      },
      {
        "greek": "ἐλυτρώθητε",
        "translit": "elythrōthēte",
        "gloss": "fuisteis rescatados",
        "parse": "aoristo pasivo indicativo (lytroō = rescatar)"
      },
      {
        "greek": "τιμίῳ αἵματι",
        "translit": "timiō haimati",
        "gloss": "con sangre preciosa",
        "parse": "dativo + dativo (timios = precioso, haima = sangre)"
      },
      {
        "greek": "ἀμνοῦ ἀμώμου καὶ ἀσπίλου",
        "translit": "amnou amōmou kai aspilou",
        "gloss": "de cordero sin mancha y sin contaminación",
        "parse": "genitivos (amnos = cordero, amōmos = sin defecto, aspilos = sin mancha)"
      }
    ],
    "note": "El rescate (lytrōsis) no se paga con metales perecederos sino con sangre preciosa. La metáfora del cordero pascual (Ex 12) entrelazada con el Siervo de Is 53 condensa la cristología redentora de Pedro. La sangre preciosa es el precio que libera de la vana herencia (patroparadotos) y abre la herencia incorruptible."
  },
  "1pe-2:5": {
    "greek": "καὶ αὐτοὶ ὡς λίθοι ζῶντες οἰκοδομεῖσθε οἶκος πνευματικὸς εἰς ἱεράτευμα ἅγιον ἀνενέγκαι πνευματικὰς θυσίας εὐπροσδεκτους θεῷ διὰ Ἰησοῦ Χριστοῦ",
    "translit": "kai autoi hōs lithoi zōntes oikodomeisthe oikos pneumatikos eis hierateuma hagion anenegkai pneumatikas thysias euprosdektous theō dia Iēsou Christou",
    "interlinear": [
      {
        "greek": "ὡς λίθοι ζῶντες",
        "translit": "hōs lithoi zōntes",
        "gloss": "como piedras vivas",
        "parse": "comparación + nominativo + participio (lithos = piedra, zaō = vivir)"
      },
      {
        "greek": "οἰκοδομεῖσθε οἶκος πνευμαματικός",
        "translit": "oikodomeisthe oikos pneumatikos",
        "gloss": "sed edificados casa espiritual",
        "parse": "presente pasivo imperativo + nominativo (oikodomeō = edificar, oikos = casa)"
      },
      {
        "greek": "ἱεράτευμα ἅγιον",
        "translit": "hierateuma hagion",
        "gloss": "sacerdocio santo",
        "parse": "nominativo + adjetivo (hierateuma = sacerdocio corporativo)"
      },
      {
        "greek": "πνευμαματικὰς θυσίας",
        "translit": "pneumatikas thysias",
        "gloss": "sacrificios espirituales",
        "parse": "acusativos (pneumatikos = espiritual, thysia = sacrificio)"
      }
    ],
    "note": "Cristo es la piedra viva; la iglesia es agregación de piedras vivas en torno a él. La casa espiritual sucede al templo de piedra: ya no hay santuario geográfico, sino pueblo-edificio. El sacerdocio santo ofrece sacrificios espirituales de alabanza, vida y servicio por medio de Cristo."
  },
  "1pe-2:9": {
    "greek": "ὑμεῖς δὲ γένος ἐκλεκτόν, βασίλειον ἱεράτευμα, ἔθνος ἅγιον, λαὸς εἰς περιποίησιν, ὅπως τὰς ἀρετὰς ἐξαγγείλητε τοῦ ἐκ σκότους ὑμᾶς καλέσαντος εἰς τὸ θαυμαστὸν αὐτοῦ φῶς",
    "translit": "hymeis de genos eklekton, basileion hierateuma, ethnos hagion, laos eis peripoiesin, hopōs tas aretas exanggeilēte tou ek skotous hymas kalesantos eis to thaumaston autou phōs",
    "interlinear": [
      {
        "greek": "γένος ἐκλεκτόν",
        "translit": "genos eklekton",
        "gloss": "linaje escogido",
        "parse": "nominativo + adjetivo (genos = linaje, eklektos = elegido)"
      },
      {
        "greek": "βασίλειον ἱεράτευμα",
        "translit": "basileion hierateuma",
        "gloss": "real sacerdocio",
        "parse": "adjetivo + nominativo (basileios = real, hierateuma = sacerdocio)"
      },
      {
        "greek": "ἔθνος ἅγιον, λαὸς εἰς περιποίησιν",
        "translit": "ethnos hagion, laos eis peripoiesin",
        "gloss": "nación santa, pueblo para posesión",
        "parse": "nominativo + adjetivo + nominativo + preposición + acusativo (ethnos = nación, peripoiesis = posesión)"
      },
      {
        "greek": "τὰς ἀρετὰς ἐξαγγείλητε",
        "translit": "tas aretas exanggeilēte",
        "gloss": "las virtudes proclaméis",
        "parse": "acusativo + aoristo subjuntivo (aretē = virtud, exangellō = proclamar)"
      }
    ],
    "note": "La cita de Ex 19:5-6 transfiere a la iglesia de origen gentil los títulos del Sinaí. El Israel renovado ya no se define étnicamente sino por la fe en Cristo. El sacerdocio es 'real' (basileion) porque el pueblo comparte la realeza del Mesías y proclama sus 'aretas' (excelencias) en el mundo."
  },
  "1pe-2:21": {
    "greek": "εἰς τοῦτο γὰρ ἐκλήθητε, ὅτι καὶ Χριστὸς ἔπαθεν ὑπὲρ ὑμῶν ὑμῖν ὑπολιμπάνων ὑπογραμμὸν ἵνα ἐπακολουθήσητε τοῖς ἴχνεσιν αὐτοῦ",
    "translit": "eis touto gar eklēthēte, hoti kai Christos epathen hyper hymōn hymin hypolimpanōn hypogrammon hina epakolouthēsēte tois ichnesin autou",
    "interlinear": [
      {
        "greek": "ἐκλήθητε",
        "translit": "eklēthēte",
        "gloss": "fuisteis llamados",
        "parse": "aoristo pasivo indicativo (kaleō = llamar)"
      },
      {
        "greek": "ἔπαθεν ὑπὲρ ὑμῶν",
        "translit": "epathen hyper hymōn",
        "gloss": "padeció por vosotros",
        "parse": "aoristo indicativo + preposición + genitivo (paschō = padecer)"
      },
      {
        "greek": "ὑπολιμπάνων ὑπογραμμὸν",
        "translit": "hypolimpanōn hypogrammon",
        "gloss": "dejando ejemplo",
        "parse": "participio presente + acusativo (hypolimpanō = dejar, hypogrammos = modelo/copia caligráfica)"
      },
      {
        "greek": "ἐπακολουθήσητε τοῖς ἴχνεσιν",
        "translit": "epakolouthēsēte tois ichnesin",
        "gloss": "sigáis las pisadas",
        "parse": "aoristo subjuntivo + dativo (epakoloutheō = seguir, ichnos = pisada)"
      }
    ],
    "note": "El llamamiento al sufrimiento no es masoquismo sino conformación con Cristo. El 'hypogrammos' es el patrón caligráfico que el discípulo reproduce: no es libre de elegir la cruz, sólo de seguirla. Sufrir como Cristo sufrió es la forma concreta del discipulado bajo el cielo romano."
  },
  "1pe-2:22-23": {
    "greek": "ὃς ἁμαρτίαν οὐκ ἐποίησεν οὐδὲ εὑρέθη δόλος ἐν τῷ στόματι αὐτοῦ, ὃς λοιδορούμενος οὐκ ἀντελοιδόρει πάσχων οὐκ ἠπείλει ἀλλὰ παρεδίδου τῷ κρίνοντι δικαίως",
    "translit": "hos hamartian ouk epoiēsen oude heurethē dolos en tō stomati autou, hos loidoroumenos ouk anteloidorei paschōn ouk ēpeilei alla paredidou tō krinonti dikaiōs",
    "interlinear": [
      {
        "greek": "ἁμαρτίαν οὐκ ἐποίησεν",
        "translit": "hamartian ouk epoiēsen",
        "gloss": "pecado no hizo",
        "parse": "acusativo + negación + aoristo (poieō = hacer, hamartia = pecado)"
      },
      {
        "greek": "εὑρέθη δόλος",
        "translit": "heurethē dolos",
        "gloss": "se halló engaño",
        "parse": "aoristo pasivo + nominativo (heuriskō = hallar, dolos = engaño)"
      },
      {
        "greek": "ἀντελοιδόρει",
        "translit": "anteloidorei",
        "gloss": "respondía con maldición",
        "parse": "imperfecto (antiloidoreō = injuriar de vuelta)"
      },
      {
        "greek": "παρεδίδου τῷ κρίνοντι δικαίως",
        "translit": "paredidou tō krinonti dikaiōs",
        "gloss": "encomendaba al que juzga justamente",
        "parse": "imperfecto + dativo + participio (paradidōmi = entregar, krinō = juzgar)"
      }
    ],
    "note": "La doble cita de Is 53:9 traza el retrato moral del Siervo: inocencia absoluta y silencio ante la injuria. El silencio de Cristo no es debilidad sino confianza en el Juez justo. Sufrir sin amenazar es la imitación más alta del Cordero: el discípulo aprende a poner la causa en manos del Padre."
  },
  "1pe-2:24": {
    "greek": "ὃς τὰς ἁμαρτίας ἡμῶν αὐτὸς ἀνήνεγκεν ἐν τῷ σώματι αὐτοῦ ἐπὶ τὸ ξύλον, ἵνα τοῖς ἁμαρτίαις ἀπογενόμενοι τῇ δικαιοσύνῃ ζήσωμεν",
    "translit": "hos tas hamartias hēmōn autos anēnenken en tō sōmati autou epi to xylon, hina tois hamartiais apogenomenoi tē dikaiosynē zēsōmen",
    "interlinear": [
      {
        "greek": "τὰς ἁμαρτίας ἡμῶν",
        "translit": "tas hamartias hēmōn",
        "gloss": "los pecados de nosotros",
        "parse": "acusativo + genitivo (hamartia = pecado)"
      },
      {
        "greek": "αὐτὸς ἀνήνεγκεν",
        "translit": "autos anēnenken",
        "gloss": "él mismo llevó",
        "parse": "pronombre + aoristo indicativo (anapherō = llevar arriba)"
      },
      {
        "greek": "ἐπὶ τὸ ξύλον",
        "translit": "epi to xylon",
        "gloss": "sobre el madero",
        "parse": "preposición + acusativo (xylon = madera, cruz)"
      },
      {
        "greek": "ἀπογενόμενοι τῇ δικαιοσύνῃ ζήσωμεν",
        "translit": "apogenomenoi tē dikaiosynē zēsōmen",
        "gloss": "muertos al pecado, a la justicia vivamos",
        "parse": "participio aoristo + dativo + aoristo subjuntivo (apoginomai = morir a, dikaiosynē = justicia, zaō = vivir)"
      }
    ],
    "note": "La cristología sustitutiva se condensa en el madero (xylon): Cristo carga nuestros pecados para que vivamos a la justicia. La cita de Is 53:5 ('por su llaga fuisteis sanados') recibe cumplimiento pascual. La muerte al pecado es prerequisito de la vida a la justicia: la cruz no es sólo expiación sino también transformación."
  },
  "1pe-2:25": {
    "greek": "ἦτε γὰρ ὡς πρόβατα πλανώμενοι ἀλλὰ ἐπεστράφητε νῦν ἐπὶ τὸν ποιμένα καὶ ἐπίσκοπον τῶν ψυχῶν ὑμῶν",
    "translit": "ēte gar hōs probata planōmenoi alla epestraphēte nyn epi ton poimena kai episkopon tōn psychōn hymōn",
    "interlinear": [
      {
        "greek": "ὡς πρόβατα πλανώμενοι",
        "translit": "hōs probata planōmenoi",
        "gloss": "como ovejas descarriadas",
        "parse": "comparación + nominativo + participio (probaton = oveja, planaō = errar)"
      },
      {
        "greek": "ἐπεστράφητε νῦν ἐπὶ",
        "translit": "epestraphēte nyn epi",
        "gloss": "os habéis vuelto ahora a",
        "parse": "aoristo pasivo indicativo + adverbio + preposición (epistrephō = volver)"
      },
      {
        "greek": "τὸν ποιμένα καὶ ἐπίσκοπον",
        "translit": "ton poimena kai episkopon",
        "gloss": "el pastor y obispo",
        "parse": "acusativos (poimēn = pastor, episkopos = supervisor)"
      },
      {
        "greek": "τῶν ψυχῶν ὑμῶν",
        "translit": "tōn psychōn hymōn",
        "gloss": "de las almas de vosotros",
        "parse": "genitivo (psychē = alma, vida)"
      }
    ],
    "note": "Cristo reúne a las ovejas perdidas como Pastor y Obispo de las almas. Los dos títulos condensan el cuidado pastoral total: pastorear es guiar; supervisar es velar. La conversión (epistrephō) es retorno al rebaño, y la sanidad de Is 53:5 es el reencuentro con quien cuida de las almas."
  },
  "1pe-3:15": {
    "greek": "κύριον δὲ τὸν Χριστὸν ἁγιάσατε ἐν ταῖς καρδίαις ὑμῶν, ἕτοιμοι ἀεὶ πρὸς ἀπολογίαν παντὶ τῷ αἰτοῦντι ὑμᾶς λόγον περὶ τῆς ἐν ὑμῖν ἐλπίδος",
    "translit": "kyrion de ton Christon hagiasate en tais kardiais hymōn, hetoimoi aei pros apologian panti tō aitounti hymas logon peri tēs en hymin elpidos",
    "interlinear": [
      {
        "greek": "κύριον τὸν Χριστὸν ἁγιάσατε",
        "translit": "kyrion ton Christon hagiasate",
        "gloss": "al Señor Cristo santificad",
        "parse": "acusativo + artículo + acusativo + aoristo imperativo (hagiazō = santificar)"
      },
      {
        "greek": "ἐν ταῖς καρδίαις ὑμῶν",
        "translit": "en tais kardiais hymōn",
        "gloss": "en los corazones de vosotros",
        "parse": "preposición + dativo (kardia = corazón)"
      },
      {
        "greek": "ἕτοιμοι ἀεὶ πρὸς ἀπολογίαν",
        "translit": "hetoimoi aei pros apologian",
        "gloss": "listos siempre para defensa",
        "parse": "adjetivo + adverbio + preposición + acusativo (hetoimos = listo, apologia = defensa)"
      },
      {
        "greek": "λόγον περὶ τῆς ἐλπίδος",
        "translit": "logon peri tēs elpidos",
        "gloss": "razón acerca de la esperanza",
        "parse": "acusativo + preposición + genitivo (logos = palabra/razón, elpis = esperanza)"
      }
    ],
    "note": "Santificar a Cristo como Señor en el corazón es transferirle el temor que Is 8:13 reservaba a Yahvé. La apología cristiana no es agresiva sino mansa y reverente: la esperanza se razona, no se impone. La disposición constante a dar razón es marca del discípulo que vive bajo el señorío interior de Cristo."
  },
  "1pe-3:18": {
    "greek": "ὅτι καὶ Χριστὸς ἅπαξ περὶ ἁμαρτιῶν ἔπαθεν, δίκαιος ὑπὲρ ἀδίκων, ἵνα ὑμᾶς προσαγάγῃ τῷ θεῷ θανατωθεὶς μὲν σαρκὶ ζῳοποιηθεὶς δὲ πνεύματι",
    "translit": "hoti kai Christos hapax peri hamartiōn epathen, dikaios hyper adikōn, hina hymas prosagagē tō theō thanatōtheis men sarki zōpoiētheis de pneumati",
    "interlinear": [
      {
        "greek": "ἅπαξ περὶ ἁμαρτιῶν ἔπαθεν",
        "translit": "hapax peri hamartiōn epathen",
        "gloss": "una vez por los pecados padeció",
        "parse": "adverbio + preposición + genitivo + aoristo (hapax = una vez, paschō = padecer)"
      },
      {
        "greek": "δίκαιος ὑπὲρ ἀδίκων",
        "translit": "dikaios hyper adikōn",
        "gloss": "justo por injustos",
        "parse": "nominativo + preposición + genitivo (dikaios = justo, adikos = injusto)"
      },
      {
        "greek": "προσαγάγῃ τῷ θεῷ",
        "translit": "prosagagē tō theō",
        "gloss": "acerque a Dios",
        "parse": "aoristo subjuntivo + dativo (prosagō = conducir, presentar)"
      },
      {
        "greek": "θανατωθεὶς σαρκὶ ζῳοποιηθεὶς πνεύματι",
        "translit": "thanatōtheis sarki zōpoiētheis pneumati",
        "gloss": "muerto en carne, vivificado en espíritu",
        "parse": "participios aoristos pasivos + dativos (thanatoō = matar, zōopoieō = vivificar, sarx = carne, pneuma = espíritu)"
      }
    ],
    "note": "Cristo padeció 'una vez' (hapax): la unicidad del sacrificio niega toda repetición sacrificial. El justo por los injustos es fórmula sustitutiva: la cruz es intercambio. El fin es 'llevarnos a Dios' (prosagō): el acceso al Padre es el telos de la pasión. La carne muerta y el espíritu vivificado anticipan la cristología pascual."
  },
  "1pe-4:8": {
    "greek": "πρὸ πάντων τὴν εἰς ἑαυτοὺς ἀγάπην ἐκτενῆ ἔχοντες, ὅτι ἀγάπη καλύπτει πλῆθος ἁμαρτιῶν",
    "translit": "pro pantōn tēn eis heautous agapēn ektenē echontes, hoti agapē kalyptei plēthos hamartiōn",
    "interlinear": [
      {
        "greek": "πρὸ πάντων",
        "translit": "pro pantōn",
        "gloss": "ante todo",
        "parse": "preposición + genitivo (pro = antes, pas = todo)"
      },
      {
        "greek": "τὴν εἰς ἑαυτοὺς ἀγάπην ἐκτενῆ",
        "translit": "tēn eis heautous agapēn ektenē",
        "gloss": "el amor entre vosotros ferviente",
        "parse": "acusativo + preposición + reflexivo + acusativo + adjetivo (agapē = amor, ektenēs = ferviente, estirado)"
      },
      {
        "greek": "ἀγάπη καλύπτει πλῆθος ἁμαρτιῶν",
        "translit": "agapē kalyptei plēthos hamartiōn",
        "gloss": "el amor cubre multitud de pecados",
        "parse": "nominativo + presente indicativo + acusativo + genitivo (kalyptō = cubrir, plēthos = multitud, cita de Pr 10:12)"
      }
    ],
    "note": "La cita de Pr 10:12 recibe cumplimiento eclesial: el amor cubre, no oculta cínica sino sanadoramente, la multitud de pecados. 'Ektenēs' (ferviente, literalmente 'estirado') describe un amor tenso, sostenido, no tibio. El amor no es sentimiento privado sino práctica comunitaria que preserva al rebaño."
  },
  "1pe-4:12": {
    "greek": "Ἀγαπητοί, μὴ ξενίζεσθε τῇ ἐν ὑμῖν πυρώσει πρὸς πειρασμὸν ὑμῖν γινομένῃ ὡς ξένου ὑμῖν συμβαίνοντος",
    "translit": "Agapētoi, mē xenizesthe tē en hymin pyrōsei pros peirasmon hymin ginomenēi hōs xenou hymin sumbainontos",
    "interlinear": [
      {
        "greek": "Ἀγαπητοί",
        "translit": "Agapētoi",
        "gloss": "Amados",
        "parse": "vocativo (agapētos = amado)"
      },
      {
        "greek": "μὴ ξενízεσθε",
        "translit": "mē xenizesthe",
        "gloss": "no os extrañéis",
        "parse": "negación + presente pasivo imperativo (xenizō = sorprender, ser extranjero)"
      },
      {
        "greek": "τῇ πυρώσει",
        "translit": "tē pyrōsei",
        "gloss": "a la prueba de fuego",
        "parse": "dativo (pyrōsis = ignición, prueba por fuego)"
      },
      {
        "greek": "πρὸς πειρασμὸν",
        "translit": "pros peirasmon",
        "gloss": "para prueba",
        "parse": "preposición + acusativo (peirasmos = prueba, tentación)"
      }
    ],
    "note": "El 'fuego' (pyrōsis) es la prueba presente, quizá persecución neroniana. No es acontecimiento extraño sino comunión con los sufrimientos de Cristo. La sorpresa traicionaría que la iglesia se creyó ajena al drama pascual. El fuego no es condena sino fragua de la identidad cristiana."
  },
  "1pe-5:2": {
    "greek": "ποιμάνατε τὸ ἐν ὑμῖν ποίμνιον τοῦ θεοῦ, ἐπισκοποῦντες μὴ ἀναγκαστῶς ἀλλὰ ἑκουσίως κατὰ θεόν, μηδὲ αἰσχροκερδῶς ἀλλὰ προθύμως",
    "translit": "poimanate to en hymin poimnion tou theou, episkopountes mē anankastōs alla hekousiōs kata theon, mēde aischrokerdōs alla prothymōs",
    "interlinear": [
      {
        "greek": "ποιμάνατε τὸ ποίμνιον",
        "translit": "poimanate to poimnion",
        "gloss": "apacentad el rebaño",
        "parse": "aoristo imperativo + acusativo (poimainō = pastorear, poimnion = rebaño)"
      },
      {
        "greek": "ἐπισκοποῦντες",
        "translit": "episkopountes",
        "gloss": "cuidando",
        "parse": "participio presente (episkopeō = supervisar)"
      },
      {
        "greek": "μὴ ἀναγκαστῶς ἀλλὰ ἑκουσίως",
        "translit": "mē anankastōs alla hekousiōs",
        "gloss": "no por fuerza sino voluntariamente",
        "parse": "negación + adverbio + adverbio (anankastōs = obligadamente, hekousiōs = voluntariamente)"
      },
      {
        "greek": "μηδὲ αἰσχροκερδῶς ἀλλὰ προθύμως",
        "translit": "mēde aischrokerdōs alla prothymōs",
        "gloss": "ni por ganancia deshonesta sino con ánimo pronto",
        "parse": "negación + adverbio + adverbio (aischrokerdōs = por sucia ganancia, prothymōs = con prontitud)"
      }
    ],
    "note": "El triple contraste (no por fuerza / no por ganancia / no como señorío, v. 3) protege al pastor de las tres tentaciones clásicas: pereza, codicia, dominación. La grey es de Dios, no del pastor. Apacentar es cuidar, no explotar. El ejemplo sustituye al imperio: el pastor guía con la espalda, no con el látigo."
  },
  "1pe-5:7": {
    "greek": "πᾶσαν τὴν μέριμναν ὑμῶν ἐπιρίψαντες ἐπ' αὐτόν, ὅτι αὐτῷ μέλει περὶ ὑμῶν",
    "translit": "pasan tēn merimnan hymōn epiripsantes ep' auton, hoti autō melei peri hymōn",
    "interlinear": [
      {
        "greek": "πᾶσαν τὴν μέριμναν",
        "translit": "pasan tēn merimnan",
        "gloss": "toda la ansiedad",
        "parse": "adjetivo + artículo + acusativo (merimna = preocupación, ansiedad)"
      },
      {
        "greek": "ἐπιρίψαντες ἐπ' αὐτόν",
        "translit": "epiripsantes ep' auton",
        "gloss": "echando sobre él",
        "parse": "aoristo participio + preposición + acusativo (epiriptō = echar sobre)"
      },
      {
        "greek": "αὐτῷ μέλει περὶ ὑμῶν",
        "translit": "autō melei peri hymōn",
        "gloss": "a él le importa de vosotros",
        "parse": "dativo + presente indicativo + preposición + genitivo (melō = importar, concernir)"
      }
    ],
    "note": "El verbo 'epiripsantes' (echar sobre) supone un acto consciente y total: toda la ansiedad, sin excepción. El fundamento es la solicitud divina: a Dios le importa (melei) el creyente. La ansiedad no es ingenuidad psicológica sino olvido teológico; sanarla es recordar el cuidado del Padre."
  },
  "1pe-5:10": {
    "greek": "ὁ δὲ θεὸς πάσης χάριτος, ὁ καλέσας ὑμᾶς εἰς τὴν αἰώνιον αὐτοῦ δόξαν ἐν Χριστῷ, ὀλίγον παθόντας αὐτὸς καταρτίσει, στηρίξει, σθενώσει, θεμελιώσει",
    "translit": "ho de theos pasēs charitos, ho kalesas hymas eis tēn aiōnion autou doxan en Christō, oligon pathontas autos katartisei, stērisei, sthenōsei, themeliōsei",
    "interlinear": [
      {
        "greek": "ὁ θεὸς πάσης χάριτος",
        "translit": "ho theos pasēs charitos",
        "gloss": "el Dios de toda gracia",
        "parse": "artículo + nominativo + genitivo (theos = Dios, charis = gracia)"
      },
      {
        "greek": "ὁ καλέσας εἰς τὴν αἰώνιον δόξαν",
        "translit": "ho kalesas eis tēn aiōnion doxan",
        "gloss": "el que llamó a la gloria eterna",
        "parse": "artículo + aoristo participio + preposición + acusativo (kaleō, aiōnios, doxa)"
      },
      {
        "greek": "ὀλίγον παθόντας",
        "translit": "oligon pathontas",
        "gloss": "habiendo padecido un poco",
        "parse": "acusativo + participio aoristo (oligos = poco, paschō = padecer)"
      },
      {
        "greek": "καταρτίσει, στηρίξει, σθενώσει, θεμελιώσει",
        "translit": "katartisei, stērisei, sthenōsei, themeliōsei",
        "gloss": "perfeccionará, afirmará, fortalecerá, establecerá",
        "parse": "cuatro futuros indicativos (katartizō = restaurar, stērizō = confirmar, sthenoō = fortalecer, themelioō = fundamentar)"
      }
    ],
    "note": "Los cuatro verbos futuros (perfeccionar, afirmar, fortalecer, establecer) trazan la obra de Dios después del padecimiento breve. La gracia 'de toda gracia' es fuente suficiente para cada etapa. El llamamiento a la gloria eterna precede al sufrimiento y lo sobrevive: el 'poco tiempo' se mide por el reloj escatológico, no por el cronómetro humano."
  }
};

const ADDITIONAL_COMMENTS = {
  "v1": [
    {
      "author": "Síntesis basada en John Elliott · 1 Peter (Anchor Bible)",
      "text": "El saludo trinitario articula la identidad cristiana como elección del Padre, santificación del Espíritu y rociamiento de la sangre de Cristo. La fórmula evoca el pacto sinaítico (Ex 24:8): la nueva comunidad de desterrados es el Israel renovado, no una secta gentil desligada del AT. La gracia y la paz 'multiplicadas' desbordan el saludo helenístico con bendición apostólica."
    },
    {
      "author": "Síntesis basada en Karen Jobes · 1 Peter (BECNT)",
      "text": "Los destinatarios son 'paroikoi' (residentes sin ciudadanía) de la Diáspora, pero teológicamente son 'elegidos según la presciencia de Dios'. La tensión entre marginalidad social y elección divina estructura toda la carta. El rociamiento de la sangre de Cristo reinterpreta el pacto mosaico: los desterrados del Asia Menor son herederos del Sinaí."
    }
  ],
  "v2": [
    {
      "author": "Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)",
      "text": "La bendición inaugural ancla toda la carta en la resurrección: la 'esperanza viva' no es optimismo sino certeza escatológica nacida del sepulcro vacío. El 'renacer' (anagennēsas) inaugura una existencia nueva cuyo fundamento es la misericordia grande de Dios. La esperanza está viva porque vive el Cristo que la promete."
    },
    {
      "author": "Síntesis basada en N.T. Wright · The Resurrection of the Son of God",
      "text": "Wright lee 1 Pe 1:3 como condensación del evangelio pascual: el nuevo nacimiento se efectúa 'por la resurrección de Jesucristo de entre los muertos'. La esperanza escatológica judía (resurrección al final) se anticipa en un solo hombre, el Mesías. La iglesia participa de esa anticipación por el bautismo y la fe."
    }
  ],
  "v3": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "La herencia triple calificada (incorruptible, incontaminada, inmarcesible) contrasta con la tierra de Canaán expuesta a la invasión y al saqueo. Los destinatarios, desterrados sin tierra, son herederos del cielo. La reserva divina garantiza la herencia y el poder de Dios guarda a los herederos hasta la revelación final."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck ve en la herencia incorruptible la tensión entre el 'ya' y el 'todavía no': la herencia está reservada en los cielos pero los herederos peregrinan en la tierra. La doble garantía (reserva + guarda) descansa en el poder de Dios (dynamin). La escatología petrina es realista: la herencia es segura pero futura."
    }
  ],
  "v4": [
    {
      "author": "Síntesis basada en J. Ramsey Michaels · 1 Peter (WBC)",
      "text": "Michaels analiza la prueba como 'dokimion' (metal probado): la fe se somete al mismo fuego que el oro, pero su valor es superior. El sufrimiento no es castigo sino pedagogía de purificación. La alabanza, gloria y honra escatológicas coronan la fe que resistió el fuego. El modelo sálmico (Sal 66:10) y profético (Zac 13:9) confluyen."
    },
    {
      "author": "Síntesis basada en John Piper · Sermón 'Oro probado'",
      "text": "Piper lee la prueba de la fe como diseño del Padre: el fuego no destruye la fe, la purifica. La fe probada es más preciosa que el oro porque refleja la gloria de Cristo en la parusía. El gozo presente (v. 8) y la alabanza futura (v. 7) enmarcan la prueba: la fe cristiana no es estoicismo sino comunión alegre en la fragua."
    }
  ],
  "v5": [
    {
      "author": "Síntesis basada en Wayne Grudem · 1 Peter (TNTC)",
      "text": "El amor al Cristo no visto y el gozo inefable son marcas del discípulo escatológico. La fe no es evidencia sensorial sino confianza personal en el Resucitado. El gozo no niega el sufrimiento: lo atraviesa y lo transfigura. El fin de la fe (telos) es la salvación del alma, anticipada ya pero consumada en la parusía."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce conecta 1 Pe 1:8 con Jn 20:29: la bienaventuranza del no-ver y creer. La fe cristiana es existencialmente paradójica: ama a quien no ve y se goza en lo que aún no posee. El 'gozo inefable y glorificado' (doxasthē) anticipa la gloria escatológica. La fe de los desterrados replica la fe del Resucitado."
    }
  ],
  "v6": [
    {
      "author": "Síntesis basada en Richard Hays · Reading Backwards",
      "text": "Los profetas son modelo de exégesis humilde: indagan su propio oráculo sin apropiárselo. El Espíritu de Cristo en ellos anunciaba ya la tensión cruz-gloria que la iglesia ahora proclama. Los ángeles contemplan asombrados el cumplimiento del misterio profético en la comunidad desterrada. La cristología es el lente hermenéutico de las Escrituras."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que la investigación profética era ejercicio rabínico habitual, pero Pedro la cristologiza: el Espíritu de Cristo en los profetas ya anunciaba sus sufrimientos y las glorias subsiguientes. La tensión cruz-gloria es clave para leer la historia de la salvación. Los ángeles como espectadores evoca 1 Co 4:9 y Ef 3:10."
    }
  ],
  "v7": [
    {
      "author": "Síntesis basada en John Elliott · 1 Peter (Anchor Bible)",
      "text": "La imagen del éxodo reaparece: ceñir los lomos es estar listo para partir (Ex 12:11). La esperanza cristiana no es pasiva sino vigilia activa. La sobriedad no es frialdad sino lucidez del desterrado que sabe a dónde vuelve. La gracia futura ya se anticipa en la esperanza presente."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a 1 Pedro",
      "text": "Calvino lee el ceñir los lomos del entendimiento como disciplina mental: la mente cristiana se ordena bajo la autoridad de la palabra. La sobriedad (nēphein) evita la embriaguez de las concupiscencias. La esperanza 'completa' (teleiōs) no admite reservas: el creyente se entrega entero a la promesa de la gracia futura."
    }
  ],
  "v8": [
    {
      "author": "Síntesis basada en Scot McKnight · 1 Peter (NIVAC)",
      "text": "La obediencia filial rompe con el patrón de vida anterior. La 'ignorancia' no es excusa sino diagnóstico del estado gentil. La nueva identidad exige no conformarse con la cultura circundante. La santidad cristiana es éxodo moral: salir del Egipto del viejo deseo hacia la tierra de la obediencia."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Hauerwas Reader",
      "text": "Hauerwas ve en la no-conformidad la marca visible de la iglesia: la comunidad cristiana no se rige por los deseos dominantes sino por el patrón del Resucitado. Los 'hijos obedientes' no son sujetos pasivos sino agentes de un Padre. La obediencia es aprendizaje de un nuevo deseo bajo el señorío de Cristo."
    }
  ],
  "v9": [
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "La cita de Lv 19:2 transfiere al Israel nuevo el mandato del Sinaí: la santidad es la forma de Dios en su pueblo. No es perfeccionismo moralista sino reproducción del carácter divino en toda conducta (anastrophē). El Dios que llama es el modelo y el agente de la santidad exigida."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · 1 Peter (IVPNTC)",
      "text": "Marshall subraya que la santidad petrina no es aséctica sino relacional: el Dios santo llama a un pueblo para que refleje su santidad en todas sus relaciones. La cita de Levítico 19 une ética social y culto: la santidad incluye trato justo al extranjero y al pobre. Pedro hereda y universaliza esa visión."
    }
  ],
  "v10": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce conecta 1 Pe 1:18-19 con Is 53: el cordero sin mancha es el Siervo inocente. La sangre preciosa es el precio que libera de la vana herencia y abre la herencia incorruptible. La metáfora pascual (Ex 12) entrelazada con la sustitutiva (Is 53) condensa la cristología redentora."
    },
    {
      "author": "Síntesis basada en G.K. Beale · The Temple and the Church's Mission",
      "text": "Beale ve en la sangre preciosa la transición del antiguo al nuevo pacto: el sistema sacrificial cede al cumplimiento en el Cordero. La 'vana manera de vivir heredada' equivale a la idolatría gentil, contrapuesta a la herencia eterna. El rescate es escape del pecado y entrada a la casa de Dios."
    }
  ],
  "v11": [
    {
      "author": "Síntesis basada en I. Howard Marshall · Kept by the Power of God",
      "text": "El Cordero fue destinado antes de la fundación pero manifestado en los últimos tiempos. La cruz no es plan B sino designio eterno del amor trinitario. La manifestación escatológica tiene un destinatario: 'por amor de vosotros'. La fe y la esperanza del creyente se anclan en el Dios que resucitó a Cristo."
    },
    {
      "author": "Síntesis basada en N.T. Wright · The Day the Revolution Began",
      "text": "Wright lee el 'proginoskon' (conocido de antemano) como designio divino, no como mera presciencia. Cristo fue destinado antes de la fundación: la cruz es evento cósmico programado desde la eternidad. La manifestación 'en los postreros tiempos' inaugura la edad escatológica que la iglesia habita."
    }
  ],
  "v12": [
    {
      "author": "Síntesis basada en Ben Witherington · A Socio-Rhetorical Commentary on 1-2 Peter",
      "text": "La purificación por la obediencia a la verdad desemboca en el amor fraternal no fingido. La cita de Is 40:6-8 contrasta la caducidad de la carne con la permanencia de la palabra. El nuevo nacimiento se efectúa por esa palabra viva: la predicación del evangelio es instrumento del engendramiento divino."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro",
      "text": "Crisóstomo comenta que toda carne es hierba, pero la palabra permanece: el cristiano se ancla no en lo visible sino en la promesa. El amor fraternal 'entrañable, de corazón puro' es fruto de la purificación por la obediencia. La predicación apostólica es semilla divina: el sermón engendra hijos."
    }
  ],
  "v13": [
    {
      "author": "Síntesis basada en Karen Jobes · 1 Peter (BECNT)",
      "text": "El recién nacido grita por la leche: la imagen subraya el apetito instintivo del creyente por la palabra. Desechar la malicia, el engaño y la hipocresía es condición de la nutrición. La cita del Salmo 34 ('probad y ved') fundamenta la imagen: la palabra se prueba en la experiencia y nutre hacia la salvación."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Vida en comunidad",
      "text": "Bonhoeffer ve en la 'leche espiritual' la palabra que sostiene a la comunidad: el recién nacido no puede vivir sin ella. La leche es 'logikos' (racional): la fe no es mística irracional sino nutrición por la palabra. Probar la bondad del Señor es experiencia comunitaria, no individualista."
    }
  ],
  "v14": [
    {
      "author": "Síntesis basada en G.K. Beale · The Temple and the Church's Mission",
      "text": "Cristo es la piedra viva rechazada por los hombres pero escogida por Dios; la iglesia es agregación de piedras vivas en torno a él. La casa espiritual sucede al templo de piedra: ya no hay santuario geográfico, sino pueblo-edificio. El sacerdocio santo ofrece sacrificios espirituales por medio de Cristo."
    },
    {
      "author": "Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)",
      "text": "Davids subraya el paralelo Cristo-iglesia: ambos son 'piedra viva' y 'piedras vivas'. La eclesiología se deriva de la cristología: la iglesia existe por participación en Cristo. Los sacrificios espirituales son aceptables 'por medio de Jesucristo': sin mediación cristológica no hay culto cristiano."
    }
  ],
  "v15": [
    {
      "author": "Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)",
      "text": "Pedro entrelaza tres citas (Is 28, Sal 118, Is 8) para trazar la dialéctica de la piedra: angular para los que creen, tropiezo para los desobedientes. Cristo no admite neutralidad: sostiene la casa o aplasta al rebelde. La fe no se avergüenza porque la piedra elegida por Dios sostiene hasta el fin."
    },
    {
      "author": "Síntesis basada en Richard Hays · Echoes of Scripture in the Gospels",
      "text": "Hays lee la red petrina de tres textos isaianos como hermenéutica cristológica: Is 28:16 (piedra angular), Is 8:14 (piedra de tropiezo) y el Sal 118 (piedra desechada). La cristología petrina se construye con materiales proféticos. La fe o el tropiezo dependen de la relación con la piedra, no de la piedra en sí."
    }
  ],
  "v16": [
    {
      "author": "Síntesis basada en N.T. Wright · The New Testament and the People of God",
      "text": "La cita de Ex 19:5-6 transfiere a la iglesia de los desterrados los títulos del Sinaí: linaje escogido, sacerdocio real, nación santa, pueblo adquirido. El Israel renovado ya no se define étnicamente sino por la fe en Cristo. El sacerdocio es 'real' porque el pueblo comparte la realeza del Mesías y proclama sus virtudes."
    },
    {
      "author": "Síntesis basada en John Elliott · A Home for the Homeless",
      "text": "Elliott sostiene que la transferencia de los títulos sinaíticos re-identifica a los socialmente marginales como el pueblo de Dios. Los desterrados sin casa son 'pueblo adquirido': la pertenencia se invierte. La función misionera (proclamar las virtudes) sustituye al culto territorial: la identidad es vocacional."
    }
  ],
  "v17": [
    {
      "author": "Síntesis basada en John Elliott · 1 Peter (Anchor Bible)",
      "text": "Los destinatarios son ya socialmente desterrados; Pedro los re-significa teológicamente como paroikoi y parepidēmoi. La identidad de peregrinos no es marginalidad resignada sino vocación misionera: la conducta honesta entre los gentiles será testimonio que desarme la calumnia y glorifique a Dios en el día de la visita."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · Resident Aliens",
      "text": "Hauerwas recoge la metáfora petrina: la iglesia es colonia de extranjeros residentes. La abstinencia de los deseos carnales no es puritanismo sino táctica de resistencia. El 'día de la visita' es escatológico: la conducta presente anticipa el juicio y desarma la calumnia con veracidad."
    }
  ],
  "v18": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "La sumisión civil no es legitimación del imperio sino 'por causa del Señor': obediencia teológica al orden providencial. El silencio de los insensatos se logra haciendo el bien, no con rebelión. La iglesia del Asia Menor sobrevive y testimonia desde la lealtad crítica, no desde la subversión armada."
    },
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner subraya que la sumisión es 'por causa del Señor': no obediencia ciega sino obediencia teológicamente calificada. El rey y los gobernadores son 'enviados' por Dios para castigo del mal y alabanza del bien. La libertad cristiana no es anarquía sino servicio libre a un orden querido por Dios."
    }
  ],
  "v19": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Cuatro imperativos condensan la ética pública cristiana: honra universal, amor fraterno, temor de Dios, honra al rey. La honra a todos no es pleitesía sino reconocimiento de la dignidad humana. El temor a Dios califica la honra al rey: ningún Cesar compite con el Señor."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a 1 Pedro",
      "text": "Calvino lee los cuatro imperativos como jerarquía ética: el temor a Dios es la fuente, la honra al rey la aplicación civil, el amor fraterno el ejercicio eclesial, la honra a todos la regla general. Sin el temor a Dios, la honra al rey se vuelve idolatría. La ética cristiana es teonomía razonada, no moralismo autónomo."
    }
  ],
  "v20": [
    {
      "author": "Síntesis basada en J. Ramsey Michaels · 1 Peter (WBC)",
      "text": "La sumisión del esclavo injustamente afligido es gracia (charis) ante Dios. Pedro no legitima la esclavitud sino que redime al esclavo desde dentro, anclando su paciencia en la conciencia ante Dios. Sufrir injustamente con conciencia es participación en el patrón de Cristo, el Siervo sufriente de Is 53."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright lee la sumisión del esclavo como subversión indirecta: el evangelio dignifica al oprimido y re-significa su sufrimiento como participación en Cristo. Pablo en Filemón pide a Onésimo como 'hermano amado'; Pedro pide al esclavo que sufra con conciencia. La semilla de la abolición está en la dignidad restituida."
    }
  ],
  "v21": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado",
      "text": "El llamamiento al sufrimiento no es masoquismo sino conformación con Cristo. La 'huella' (hypogrammos) que Cristo dejó es el patrón moral del discípulo: no es libre de elegir la cruz, sólo de seguirla. Sufrir como Cristo sufrió es la forma concreta del discipulado bajo el cielo romano."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro",
      "text": "Crisóstomo comenta que 'fuisteis llamados' al sufrimiento, no a la gloria inmediata: la vocación cristiana es pascual, no triunfalista. El 'hypogrammos' es el modelo caligráfico que el discípulo reproduce en su vida. Seguir las pisadas de Cristo no es imitar sus milagros sino su entrega en la pasión."
    }
  ],
  "v22": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro",
      "text": "La doble cita de Is 53 traza el retrato moral del Siervo: inocencia absoluta y silencio ante la injusticia. El silencio de Cristo no es debilidad sino confianza en el Juez justo. Sufrir sin amenazar es la imitación más alta del Cordero: el discípulo aprende a poner la causa en manos del Padre."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry lee el silencio de Cristo como modelo de paciencia activa: no respondía con maldición porque encomendaba la causa al Juez justo. La inocencia de labios (no se halló engaño) es el soporte moral del silencio. El discípulo que imita a Cristo renuncia a la venganza verbal: su palabra es bendición, no represalia."
    }
  ],
  "v23": [
    {
      "author": "Síntesis basada en Agustín de Hipona · Sermón sobre el Siervo sufriente",
      "text": "La cristología sustitutiva se condensa en el madero: Cristo carga nuestros pecados para que vivamos a la justicia. La cita de Is 53:5 ('por su llaga fuisteis sanados') recibe cumplimiento pascual. La oveja perdida halla al Pastor y al Obispo de las almas: la sanidad es retorno al rebaño."
    },
    {
      "author": "Síntesis basada en Martín Lutero · Comentario a 1 Pedro",
      "text": "Lutero lee el 'madero' (xylon) como cruz maldita: Cristo carga el pecado en el lugar de la maldición (Dt 21:23). El intercambio (él por nosotros) es el corazón del evangelio. La muerte al pecado y la vida a la justicia son inseparables: la justificación se efectúa en la santificación, no contra ella."
    }
  ],
  "v24": [
    {
      "author": "Síntesis basada en Craig Keener · Paul, Women & Wives",
      "text": "La esposa cristiana con marido incrédulo gana sin palabra por conducta casta y temerosa. La evangelización doméstica se realiza desde la veracidad de la vida, no desde la prédica marital. La sumisión no es sumisión a la falsedad sino a la autoridad conyugal como orden querido por Dios."
    },
    {
      "author": "Síntesis basada en Karen Jobes · 1 Peter (BECNT)",
      "text": "Jobes nota el contexto de 'matrimonios mixtos' (esposa convertida, marido pagano) en el Asia Menor. La conducta casta y temerosa es estrategia evangelizadora silenciosa. La 'palabra' que el marido incrédulo rechaza es la predicación explícita; lo que lo gana es la 'conducta' visible. La evangelización se hace con la espalda del creyente."
    }
  ],
  "v25": [
    {
      "author": "Síntesis basada en Karen Jobes · 1 Peter (BECNT)",
      "text": "El adorno interior del corazón afable y apacible es de grande estima delante de Dios. Pedro no prohíbe el cuidado personal sino que reordena las prioridades: lo incorruptible del corazón sobre lo corruptible del espejo. La belleza cristiana es la del carácter formado por el Espíritu."
    },
    {
      "author": "Síntesis basada en Scot McKnight · 1 Peter (NIVAC)",
      "text": "McKnight lee el contraste entre adorno externo e interno como reorientación de la economía de la belleza: lo verdaderamente bello es lo invisible y permanente. El 'espíritu afable y apacible' (praus kai hēsychion) evoca las bienaventuranzas. La belleza cristiana de la esposa es suaves testimonio mudo."
    }
  ],
  "v26": [
    {
      "author": "Síntesis basada en Scot McKnight · 1 Peter (NIVAC)",
      "text": "Sara es modelo de la esposa cristiana: llama 'señor' a Abraham y es hija de la promesa. La obediencia no es servilismo sino esperanza activa en Dios. Las hijas de Sara hacen el bien sin temor: la fe que vence el miedo doméstico y social es marca del nuevo Israel de mujeres santas."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · 1 Peter (IVPNTC)",
      "text": "Marshall subraya que Sara es modelo de fe, no de sumisión grosera: esperaba en Dios mientras obedecía a Abraham. La 'hija de Sara' es una identidad femenina nueva, libre del 'temor' (ptoēsin). La obediencia cristiana es opuesta al miedo: la esposa creyente hace el bien con dignidad."
    }
  ],
  "v27": [
    {
      "author": "Síntesis basada en Wayne Grudem · 1 Peter (TNTC)",
      "text": "El deber recíproco del marido es habitar con sabiduría, honrando a la mujer como coheredera de la gracia. La reciprocidad del pacto conyugal impide toda dominación grosera. La consecuencia de la injusticia doméstica es el estorbo de la oración: la liturgia se frustra donde el matrimonio se rompe."
    },
    {
      "author": "Síntesis basada en Craig Keener · Paul, Women & Wives",
      "text": "Keener subraya lo revolucionario del mandato en el patriarcado romano: el marido cristiano debía honrar a la esposa, no considerarla propiedad. La 'coheredera de la gracia de la vida' eleva la dignidad femenina a paridad escatológica. La oración estorbada es consecuencia teológica del desorden doméstico."
    }
  ],
  "v28": [
    {
      "author": "Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)",
      "text": "La no-vengencia es vocación: el cristiano es llamado a heredar bendición, y por tanto a bendecir. La reciprocidad rota (mal por mal, maldición por maldición) se sustituye por la reciprocidad evangélica: bendición por injuria. El Salmo 34 atraviesa toda la sección como telón de fondo."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Hauerwas Reader",
      "text": "Hauerwas ve en la bendición por injuria la práctica que define a la iglesia como comunidad contra-cultural: el mundo responde con venganza, la iglesia con bendición. La herencia se recibe bendiciendo, no devolviendo mal. La ética cristiana es respuesta pascual, no reacción natural."
    }
  ],
  "v29": [
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "La larga cita del Salmo 34 dibuja el retrato del creyente amante de la vida: lengua refrenada, labios veraces, manos en el bien, pies tras la paz. La ética cristiana tiene su forma en la sabiduría veterotestamentaria. Los ojos del Señor sobre los justos y sus oídos atentos a sus oraciones son el fundamento."
    },
    {
      "author": "Síntesis basada en John Elliott · 1 Peter (Anchor Bible)",
      "text": "Elliott subraya que el Salmo 34 es el intertexto dominante de 1 Pe 2-3: la cita larga organiza la ética comunitaria. El 'amor a la vida' no es hedonismo sino vocación pascual. La antropología subyacente es relacional: lengua, labios, manos, pies, ojos del Señor componen la ecología de la vida bendita."
    }
  ],
  "v30": [
    {
      "author": "Síntesis basada en John Piper · Sermón 'Bendita aflicción'",
      "text": "La bienaventuranza escatológica invade el sufrimiento presente: padecer por justicia es ser feliz bajo el cielo de Dios. La cita del Salmo 118 ('no temeré') desarma el miedo al hombre. La no-turbación es fruto de la santificación de Cristo como Señor en el corazón."
    },
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner lee la bienaventuranza del sufrimiento por justicia como eco del Sermón del Monte (Mt 5:10). El sufrimiento no es castigo sino marca de la pertenencia al reino. La doble prohibición (no temáis, no os turbéis) cita Is 8:12-13 y prepara el v. 15 (santificad a Cristo). La no-turbación es política del reino."
    }
  ],
  "v31": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Santificar a Cristo como Señor en el corazón es transferirle el temor que Is 8:13 reservaba a Yahvé. La apología cristiana no es agresiva sino mansa y reverente: la esperanza se razona, no se impone. La disposición constante a dar razón es marca del discípulo que vive bajo el señorío interior de Cristo."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays lee 1 Pe 3:15 como carta magna de la apologética cristiana: la disposición a dar razón se funda en la santidad de Cristo en el corazón. La esperanza no es sentimiento privado sino realidad razonable y comunicable. La mansedumbre y el temor (phobos) califican el método apologético: el contenido no se desdice por la forma."
    }
  ],
  "v32": [
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Hauerwas Reader",
      "text": "La buena conciencia no es autojustificación sino transparencia ante Dios. La conducta en Cristo es el argumento vivo que avergüenza al calumniador. Sufrir por hacer el bien es preferible a sufrir por hacer el mal: el sufrimiento injusto es pedagogía, el merecido es corrección."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a 1 Pedro",
      "text": "Calvino lee la buena conciencia como escudo contra la calumnia: el cristiano no se defiende con venganza sino con integridad. La 'buena conducta en Cristo' es verificación pública de la fe. Sufrir haciendo el bien es preferible (kreitton) porque participa del patrón de Cristo; sufrir haciendo el mal es castigo."
    }
  ],
  "v33": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Cristo padeció 'una sola vez' (hapax): la unicidad del sacrificio niega toda repetición sacrificial. El justo por los injustos es fórmula sustitutiva: la cruz es intercambio. El fin es 'llevarnos a Dios' (prosagō): el acceso al Padre es el telos de la pasión. La carne muerta y el espíritu vivificado anticipan la cristología pascual."
    },
    {
      "author": "Síntesis basada en León Morris · The Atonement",
      "text": "Morris ve en 1 Pe 3:18 una cristología sustitutiva clara: el justo por los injustos es intercambio vicario. El 'prosagagē' (acercar a Dios) evoca el acceso sacerdotal al santuario: Cristo abre el camino al Padre. La unicidad del sacrificio (hapax) reafirma la suficiencia de la obra de Cristo frente a toda repetición."
    }
  ],
  "v34": [
    {
      "author": "Síntesis basada en J. Ramsey Michaels · 1 Peter (WBC)",
      "text": "El pasaje más enigmático de la carta: Cristo resucitado proclama su triunfo a los espíritus desobedientes del tiempo de Noé. Las interpretaciones (predicación prepasual a los muertos, proclamación pascual del triunfo, predicación por el Espíritu en Noé) conviven; lo cierto es el señorío de Cristo sobre todo poder. El bautismo, antitipo del arca, salva por la resurrección."
    },
    {
      "author": "Síntesis basada en Wayne Grudem · 1 Peter (TNTC)",
      "text": "Grudem defiende la lectura: Cristo, en el Espíritu, predicó por medio de Noé a sus contemporáneos (ahora espíritus en prisión). El bautismo como antitipo del arca subraya la salvación por la resurrección, no por el rito. La interpretación evita problemas cristológicos (descenso al Hades) y honra el contexto de Noé (Gn 6)."
    }
  ],
  "v35": [
    {
      "author": "Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)",
      "text": "Armarse con la mentalidad de la pasión es estrategia cristiana: quien padeció en la carne rompió con el pecado. El bautismo incorporó al creyente a la muerte de Cristo; ahora la mente de la cruz organiza la vida. Sufrir como Cristo no es fatalismo sino armamento para la guerra santa contra el pecado."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado",
      "text": "Bonhoeffer lee el 'armaos' (hoplisasthe) como disciplina activa: la cruz no es pasividad sino combate. Quien padeció en la carne terminó con el pecado: el sufrimiento unido a Cristo rompe el dominio del deseo. La mente de la pasión es el armamento del discípulo contra toda forma de ego."
    }
  ],
  "v36": [
    {
      "author": "Síntesis basada en Ben Witherington · A Socio-Rhetorical Commentary on 1-2 Peter",
      "text": "El tiempo restante en la carne se rige por la voluntad de Dios, no por las concupiscencias. El catálogo de vicios gentiles (lascivia, codicias, embriaguez, orgías) describe el pasado abandonado. La conversión es cambio de cronómetro: ya no se vive para el deseo sino para la voluntad divina."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a 1 Pedro",
      "text": "Calvino lee el 'tempo restante en la carne' como conciencia escatológica: el cristiano vive bajo el reloj del fin. La voluntad de Dios es norma suficiente: las concupiscencias de los hombres son tiranía derrotada. La libertad cristiana no es licencia sino obediencia nueva al Padre."
    }
  ],
  "v37": [
    {
      "author": "Síntesis basada en I. Howard Marshall · 1 Peter (IVPNTC)",
      "text": "Los burladores darán cuenta al Juez de vivos y muertos. El evangelio predicado a los muertos alude probablemente a cristianos ya fallecidos que oyeron en vida la palabra y serán juzgados según los hombres pero vivificados según Dios. La esperanza cristiana atraviesa la muerte: el veredicto humano no es el final."
    },
    {
      "author": "Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)",
      "text": "Davids defiende la lectura: 'los muertos' son cristianos ya fallecidos, evangelizados en vida y ahora juzgados 'según los hombres' (condenados a muerte) pero 'vivificados según Dios' (en el espíritu). La esperanza atraviesa el veredicto humano. Dios es el Juez final, no los burladores paganos."
    }
  ],
  "v38": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a 1 Pedro",
      "text": "El fin está cerca: la vigilancia orante es atmósfera del amor ferviente. La cita de Pr 10:12 recibe cumplimiento eclesial: el amor cubre, no oculta cínica sino sanadoramente, la multitud de pecados. El amor no es sentimiento privado sino práctica comunitaria que preserva al rebaño de la disolución."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee el 'ferviente' (ektenēs) como amor estirado, sostenido, tenso: no tibio. El fin cerca intensifica la oración y el amor. La sobriedad orante es atmósfera del amor comunitario. Cubrir pecados no es disimular sino perdonar, sanar, mantener la comunión."
    }
  ],
  "v39": [
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "La hospitalidad sin murmuración es virtud típicamente cristiana: la casa abierta al forastero reproduce la hospitalidad divina. Los desterrados del Asia Menor saben lo que es no tener hogar; su apertura al otro es memoria activa del éxodo. Sin murmuración significa sin cálculo: el huésped se recibe como a Cristo."
    },
    {
      "author": "Síntesis basada en John Elliott · 1 Peter (Anchor Bible)",
      "text": "Elliott contextualiza la hospitalidad en el Asia Menor: las iglesias domésticas dependían de casas abiertas para la predicación itinerante. La 'philoxenia' sin 'goggysmos' (murmuración) es virtud eclesial fundamental. El forastero es imagen de Cristo (Mt 25:35). La casa abierta es la iglesia abierta."
    }
  ],
  "v40": [
    {
      "author": "Síntesis basada en Karen Jobes · 1 Peter (BECNT)",
      "text": "Todo don es administración de la gracia multiforme de Dios. El que habla, hable como oráculos de Dios; el que sirve, sirva con la fuerza que Dios da. La vocación eclesial es economomaía: ni poseedores ni autores, sino mayordomos. La doxología final cierra la instrucción: a Dios sea la gloria por Jesucristo."
    },
    {
      "author": "Síntesis basada en Wayne Grudem · 1 Peter (TNTC)",
      "text": "Grudem lee la 'multiforme gracia' (poikilos charis) como pluralidad de dones correspondientes a la pluralidad de necesidades. El que habla (lalein) y el que sirve (diakonein) resumen los dos polos del ministerio: palabra y obra. La doxología reconoce que la fuerza viene de Dios: el ministro es canal, no fuente."
    }
  ],
  "v41": [
    {
      "author": "Síntesis basada en John Elliott · 1 Peter (Anchor Bible)",
      "text": "El 'fuego' (pyrōsis) es la prueba presente, quizá persecución neroniana. No es acontecimiento extraño sino comunión con los sufrimientos de Cristo. La sorpresa traicionaría que la iglesia se creyó ajena al drama pascual. El fuego no es condena sino fragua de la identidad cristiana."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado",
      "text": "Bonhoeffer lee el fuego como marca del discipulado: la cruz no es excepción sino regla. No extrañarse del fuego es haber comprendido que la gracia barata no existe. La prueba es pedagogía, no castigo: el cristiano es probado porque es hijo, no porque sea extraño."
    }
  ],
  "v42": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado",
      "text": "El gozo en el sufrimiento es paradójico sólo para quien no ha comprendido la comunión (koinōnia) con Cristo. Participar de los sufrimientos es la antesala de participar de la gloria. La resurrección no se salta la cruz: la recorre. El gozo escatológico se anticipa en el sufrimiento presente."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Surprised by Hope",
      "text": "Wright lee el gozo escatológico como anticipación de la gloria: el cristiano 'llora con los que lloran' pero 'se goza con esperanza'. La koinōnia de los padecimientos de Cristo no es mística desencarnada sino participación concreta en la cruz. La revelación de la gloria corona lo que el fuego probó."
    }
  ],
  "v43": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "El vituperio por el nombre de Cristo es bienaventuranza porque el Espíritu de gloria reposa sobre el creyente perseguido. La paradoja del nombre: blasfemado por los enemigos, glorificado en los creyentes. Sufrir como cristiano es honra; sufrir como homicida o ladrón es vergüenza. La identidad confesada santifica el dolor."
    },
    {
      "author": "Síntesis basada en John Piper · Sermón 'El Espíritu de gloria'",
      "text": "Piper lee el reposo del Espíritu de gloria como don presente en el sufrimiento: el perseguido no queda solo, el Paráclito lo asiste. El nombre blasfemado por los enemigos es glorificado en los creyentes: la identidad cristiana se hace visible bajo el fuego. Sufrir como cristiano (christianos) es honra, no vergüenza."
    }
  ],
  "v44": [
    {
      "author": "Síntesis basada en N.T. Wright · The Day the Revolution Began",
      "text": "El juicio empieza por la casa de Dios; con mayor razón los desobedientes. El sufrimiento cristiano no es castigo sino purificación escatológica. Encomendar el alma al fiel Creador es imitar a Cristo en la cruz (Lc 23:46). Hacer el bien en medio del fuego es la firma del discipulado: ni victimismo ni revancha, sino entrega activa."
    },
    {
      "author": "Síntesis basada en J. Ramsey Michaels · 1 Peter (WBC)",
      "text": "Michaels lee 'el juicio empieza por la casa de Dios' como teología de la purificación escatológica: la iglesia es probada primero porque es casa de Dios. La cita de Pr 11:31 ('el justo con dificultad se salva') subraya la seriedad del juicio. Encomendar el alma al fiel Creador evoca Lc 23:46 y la entrega de Cristo."
    }
  ],
  "v45": [
    {
      "author": "Síntesis basada en Wayne Grudem · 1 Peter (TNTC)",
      "text": "Pedro se presenta como co-anciano, testigo de los padecimientos y participante de la gloria venidera. La triple identidad evita el autoritarismo: la autoridad pastoral nace del servicio compartido, no del cargo. El anciano testigo del Calvario es también heredero de la parusía: el pasado pascual y el futuro glorioso sostienen el oficio."
    },
    {
      "author": "Síntesis basada en Scot McKnight · 1 Peter (NIVAC)",
      "text": "McKnight lee la auto-presentación de Pedro como pedagogía: el apóstol no se jerarquiza sino que se coloca como co-anciano (sympresbyteros). El testimonio de los padecimientos de Cristo califica su autoridad: vio la cruz. La participación en la gloria venidera anticipa la corona del v. 4: el anciano es heredero del Príncipe."
    }
  ],
  "v46": [
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "El triple contraste (no por fuerza / no por ganancia / no como señorío) protege al pastor de las tres tentaciones clásicas: pereza, codicia, dominación. La grey es de Dios, no del pastor. Apacentar es cuidar, no explotar. El ejemplo sustituye al imperio: el pastor guía con la espalda, no con el látigo."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro",
      "text": "Crisóstomo comenta que la grey es 'de Dios', no del pastor: el pastor es administrador, no dueño. El 'no como señorío' (katakyrieuontes) prohíbe la tiranía clerical. El ejemplo (typoi) es la pedagogía del pastor: su vida es el sermón. La fuerza no convence, el ejemplo sí."
    }
  ],
  "v47": [
    {
      "author": "Síntesis basada en Peter Davids · The First Epistle of Peter (NIGTC)",
      "text": "El 'Archipoimēn' es Cristo, Príncipe de los pastores que aparecerá en la parusía. La corona incorruptible de gloria contrasta con las coronas florales de los juegos ístmicos. Los pastores fieles no reciben el aplauso de los hombres sino el reconocimiento del Jefe supremo. El servicio presente se premia en la manifestación futura."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce conecta 1 Pe 5:4 con Jn 10: 'el buen pastor' y 'el Príncipe de los pastores'. La corona 'incorruptible' (amarantinos) es la de los atletas perecederos invertida: el premio del pastor fiel no se marchita. La parusía como momento del reconocimiento subraya que el ministerio es escatológicamente medido."
    }
  ],
  "v48": [
    {
      "author": "Síntesis basada en Scot McKnight · 1 Peter (NIVAC)",
      "text": "La sumisión mutua es ley de la casa de Dios: los jóvenes a los ancianos y todos a todos. La humildad es vestidura (egkomboomasthai) que identifica al discípulo. La cita de Pr 3:34 estructura la sección: la soberbia encuentra resistencia divina, la humildad encuentra gracia. La jerarquía eclesial se rige por la paradoja evangélica."
    },
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Hauerwas Reader",
      "text": "Hauerwas lee la sumisión mutua como práctica contra-jerárquica: la iglesia no se rige por el dominio sino por la entrega. La 'humildad como vestidura' evoca el lavatorio de pies (Jn 13). La cita de Pr 3:34 desmantela toda pretensión de superioridad: Dios combate al soberbio."
    }
  ],
  "v49": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro",
      "text": "La mano poderosa de Dios es a la vez abajamiento y exaltación. El tiempo del exaltamiento lo fija Dios, no el creyente. La soberbia choca con la resistencia divina: antitēssetai es verbo militar, Dios se forma en línea de batalla contra el soberbio. La humildad es táctica sabia ante el General de los cielos."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · La ciudad de Dios",
      "text": "Agustín lee la humillación como vía a la exaltación: el 'kairos' divino no es el nuestro. La soberbia es pecado capital porque quiere elevarse sin Dios. La cita de Pr 3:34 evoca el combate cósmico: Dios se opone al soberbio porque el soberbio se opone a Dios. La humildad es patriotismo del reino."
    }
  ],
  "v50": [
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "El verbo 'epiripsantes' (echar sobre) supone un acto consciente y total: toda la ansiedad, sin excepción. El fundamento es la solicitud divina: a Dios le importa (melei) el creyente. La ansiedad no es ingenuidad psicológica sino olvido teológico; sanarla es recordar el cuidado del Padre. Echar y cuidar son los dos lados de la fe."
    },
    {
      "author": "Síntesis basada en John Piper · Sermón 'Echad la ansiedad'",
      "text": "Piper lee el 'melei' (a él le importa) como fundamento teológico de la no-ansiedad: el universo es personal, no mecánico. La ansiedad es ateísmo práctico: vivir como si a Dios no le importara. Echar la ansiedad es acto de fe, no de auto-sugestión. El cuidado del Padre es la verdad que vence el agobio."
    }
  ],
  "v51": [
    {
      "author": "Síntesis basada en Stanley Hauerwas · The Hauerwas Reader",
      "text": "El diablo es adversario (antidikos) jurídico y león rugiente: la doble imagen evoca tribunal y selva. La sobriedad y la vigilia son virtudes combativas. Resistir firmes en la fe es táctica comunitaria: las tentaciones del desterrado se vencen en red. Los hermanos en el mundo padecen los mismos sufrimientos: la lucha es universal pero compartida."
    },
    {
      "author": "Síntesis basada en Thomas Schreiner · 1, 2 Peter, Jude (NAC)",
      "text": "Schreiner subraya la dimensión cósmica del combate cristiano: el diablo es 'antidikos' (fiscal en el tribunal) y 'león rugiente' (depredador). La sobriedad y la vigilia son contramedidas. Resistir 'firmes en la fe' (stereoi tē pistei) es táctica eclesial, no individual. Los hermanos en el mundo comparten la misma lucha."
    }
  ],
  "v52": [
    {
      "author": "Síntesis basada en Karen Jobes · 1 Peter (BECNT)",
      "text": "Los cuatro verbos (perfeccionar, afirmar, fortalecer, establecer) trazan la obra de Dios después del padecimiento breve. La gracia 'de toda gracia' es fuente suficiente para cada etapa. El llamamiento a la gloria eterna precede al sufrimiento y lo sobrevive: el 'poco tiempo' se mide por el reloj escatológico, no por el cronómetro humano."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · 1 Peter (IVPNTC)",
      "text": "Marshall lee los cuatro verbos como obra pastoral de Dios: restaurar (katartizō, del médico que repara), afirmar (stērizō, del cimiento que estabiliza), fortalecer (sthenoō, del músculo que tonifica), establecer (themelioō, del arquitecto que fundamenta). El sufrimiento 'breve' (oligon) se mide escatológicamente: la gloria eterna lo eclipsa."
    }
  ],
  "v53": [
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "La doxología atribuye a Dios la gloria y el 'kratos' (poder soberano, hapax del NT) por los siglos. La fórmula recontextualiza el lenguaje imperial romano bajo la soberanía divina. El Cesar no es kyrios; sólo Dios es el Soberano de los siglos. La doxología cierra el cuerpo de la carta con la confesión antiidolátrica."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Pedro",
      "text": "Crisóstomo lee el 'kratos' como poder regio exclusivo de Dios: ningún Cesar lo comparte. La doxología final es acto político: confesar a Dios como Soberano desmantela el culto imperial. El 'por los siglos de los siglos' (eis tous aiōnas tōn aiōnōn) es fórmula litúrgica que excede la cronología del Imperio."
    }
  ],
  "v54": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Silvano (Silas) es amanuensis y garante; Marcos es hijo espiritual de Pedro. 'Babilonia' es criptónimo de Roma: la capital perseguidora recibe el nombre del exilio paradigmático. La 'verdadera gracia de Dios' es el resumen teológico de toda la carta: la gracia que sostiene en el fuego es la única verdadera."
    },
    {
      "author": "Síntesis basada en Ben Witherington · A Socio-Rhetorical Commentary on 1-2 Peter",
      "text": "Witherington lee la mención de Silvano y Marcos como sello apostólico de continuidad: el círculo petrino se enlaza con el paulino (Silas) y con el evangelista (Marcos). 'Babilonia' como criptónimo de Roma teologiza el lugar de la escritura: la capital perseguidora es la nueva Babilonia, y la iglesia es el nuevo Israel desterrado."
    }
  ],
  "v55": [
    {
      "author": "Síntesis basada en I. Howard Marshall · 1 Peter (IVPNTC)",
      "text": "El beso de amor es liturgia familiar: la comunidad desterrada se reconoce como hermandad. La paz final condensa la bendición del saludo inicial, ahora multiplicada por toda la carta. 'En Cristo Jesús' es la ubicación existencial del creyente: fuera de él no hay paz; en él, toda paz, aun en el fuego de Roma."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee el beso de amor y la paz final como sello de la iglesia peregrina: la comunidad desterrada se despide en familia. La paz 'en Cristo Jesús' es ubicación existencial: el creyente habita en Cristo como su patria definitiva. La carta cierra con beso y paz: liturgia íntima de una iglesia que resiste en el fuego."
    }
  ]
};

const GLOSSARY = {
  "Esperanza": "Del griego 'elpis'. En 1 Pe 1:3, la esperanza es 'viva' (zōsan) porque nace de la resurrección. No es optimismo natural sino certeza escatológica anclada en el sepulcro vacío. La esperanza cristiana atraviesa el sufrimiento (1:13; 3:15) y se razona con mansedumbre ante el que pide cuenta.",
  "Santidad": "Del griego 'hagiōsynē' / 'hagios'. En 1 Pe 1:15-16, Pedro cita Lv 19:2 ('sed santos porque yo soy santo') y transfiere al Israel nuevo el mandato sinaítico. La santidad es reproducción del carácter divino en toda conducta (anastrophē), no perfeccionismo moralista.",
  "Sacerdocio real": "Del griego 'basileion hierateuma' (1 Pe 2:9). Cita de Ex 19:5-6. El pueblo cristiano comparte la realeza del Mesías y ejerce sacerdocio corporativo. 'Real' no es adorno sino propiedad: el pueblo es sacerdocio porque el Rey lo es. Las 'aretas' (excelencias) se proclaman en el mundo.",
  "Sumisión": "Del griego 'hypotassō' (ordenarse bajo). En 1 Pe 2:13 (autoridades civiles), 2:18 (amos), 3:1 (esposas), 5:5 (jóvenes a ancianos). La sumisión no es servilismo sino reconocimiento del orden querido por Dios. Se funda 'por causa del Señor' y no anula la dignidad de la coheredera (3:7).",
  "Sufrimiento": "Del griego 'paschō' / 'pathēma'. Tema central de 1 Pedro (1:11; 2:19-23; 3:18; 4:1, 12-19; 5:9-10). El sufrimiento injusto es participación en los padecimientos de Cristo (4:13) y pedagogía de purificación (1:6-7). No es castigo sino comunión con el Siervo sufriente de Is 53.",
  "Exilio": "Del griego 'paroikia' / 'paroikos' (residencia sin ciudadanía). En 1 Pe 1:1, los destinatarios son 'parapideēmoi' (desterrados) de la Diáspora. Pedro re-significa teológicamente la marginalidad social como vocación peregrina. La iglesia es 'paroikos' en el Imperio: residente sin pertenecer.",
  "Regeneración": "Del griego 'anagennēsis' (1 Pe 1:3, 23). Hapax del NT: el acto divino de engendrar de nuevo a los creyentes mediante la resurrección de Cristo y la palabra viva. No es reforma moral sino nuevo nacimiento escatológico. La semilla imperecedera es la palabra predicada (1:25).",
  "Peregrinos": "Del griego 'parepidēmos' (1 Pe 1:1; 2:11). El término designa al residente temporal sin derecho de ciudadanía. Abraham y los patriarcas se confesaron 'extranjeros y peregrinos' (He 11:13). La iglesia desterrada comparte la identidad patriarcal: vive en el mundo sin ser del mundo.",
  "Linaje escogido": "Del griego 'genos eklekton' (1 Pe 2:9). Cita de Ex 19:5-6 e Is 43:20. La elección no es privilegio sino vocación: el linaje se constituye por la fe en Cristo, no por la sangre. La iglesia del Asia Menor, socialmente marginal, recibe el título honorífico del Sinaí.",
  "Nación santa": "Del griego 'ethnos hagion' (1 Pe 2:9). Título sinaítico (Ex 19:6) transferido a la iglesia de origen gentil. La nueva 'nación' no se define por territorio, lengua o etnia, sino por la fe y el bautismo. La santidad colectiva califica al pueblo entero, no sólo a su élite.",
  "Piedra viva": "Del griego 'lithos zōn' (1 Pe 2:4-5). Cristo es la piedra rechazada por los hombres pero escogida por Dios. La iglesia es agregación de 'piedras vivas' en torno a él: cada creyente es unidad edificante. La vida de la piedra es participación en la resurrección del Cristo-piedra.",
  "Casa espiritual": "Del griego 'oikos pneumatikos' (1 Pe 2:5). La iglesia sucede al templo de piedra: ya no hay santuario geográfico, sino pueblo-edificio habitado por el Espíritu. Las piedras vivas se ensamblan en torno a la piedra angular (Cristo). La casa espiritual alberga el sacerdocio santo.",
  "Piedra angular": "Del griego 'akrogōniaios' (1 Pe 2:6). Cita de Is 28:16. Cristo es la piedra principal del ángulo que sostiene todo el edificio. Para los que creen, la piedra angular da firmeza; para los desobedientes (cita de Is 8:14), la misma piedra es tropiezo. La cristología no admite neutralidad.",
  "Sangre preciosa": "Del griego 'timion haima' (1 Pe 1:19). La sangre de Cristo como cordero sin mancha es el precio del rescate (lytrōsis). La preciosidad ('timios') contrasta con la vileza del oro y la plata perecederos. La sangre preciosa inaugura el nuevo pacto y libera de la vana herencia.",
  "Cordero sin mancha": "Del griego 'amnos amōmos kai aspilos' (1 Pe 1:19). Triple calificación: cordero (pascual, Ex 12), sin defecto (sacrificial, Lv 22), sin mancha (moral). La cristología entrelaza el cordero pascual y el Siervo de Is 53. La inocencia del Cordero fundamenta su obra sustitutiva.",
  "Siervo sufriente": "Título de Is 53, citado o aludido en 1 Pe 2:22-25. El Siervo inocente carga las iniquidades de muchos y justifica al cargar con ellos. Pedro aplica a Cristo el retrato isaiano: inocencia, silencio, sustitución, sanidad. El discípulo es llamado a 'seguir sus pisadas' (2:21).",
  "Bautismo": "Del griego 'baptisma' (1 Pe 3:21). El bautismo es antitipo del arca de Noé: salva por la resurrección de Jesucristo, no por quitar la inmundicia de la carne sino como 'eperōtēma' (petición/compromiso) de buena conciencia ante Dios. La salvación bautismal es escatológica y pascual.",
  "Conciencia": "Del griego 'syneidēsis'. En 1 Pe 2:19, 3:16, 3:21. La conciencia es el órgano moral que evalúa la conducta ante Dios. La buena conciencia califica la apología cristiana (3:16) y el bautismo (3:21). Sufrir con conciencia ante Dios es participación en el patrón de Cristo (2:19).",
  "Hospitalidad": "Del griego 'philoxenia' (amor al extranjero). En 1 Pe 4:9, la hospitalidad 'sin murmuración' es virtud típicamente cristiana. La casa abierta al forastero reproduce la hospitalidad divina. Los desterrados del Asia Menor saben lo que es no tener hogar; su apertura es memoria activa del éxodo.",
  "Don": "Del griego 'charisma' (1 Pe 4:10). Cada creyente recibe un don como 'administración de la multiforme gracia de Dios'. El don no es posesión sino mayordomía: se recibe para servir. La pluralidad de dones refleja la 'poikilos' (multiforme) gracia divina que se reparte según el beneplácito del Espíritu.",
  "Administradores": "Del griego 'oikonomos' (1 Pe 4:10). El mayordomo administra lo que no es suyo: la gracia de Dios. La mayordomía califica toda actividad eclesial: el que habla, como oráculos de Dios; el que sirve, con la fuerza que Dios da. La doxología corona la mayordomía: a Dios sea la gloria.",
  "Fuego de prueba": "Del griego 'pyrōsis' (1 Pe 4:12). Imagen del horno que prueba el metal. El fuego es la prueba presente, quizá persecución neroniana. No es acontecimiento extraño sino comunión con los padecimientos de Cristo. El fuego purifica la fe más preciosa que el oro probado (1:7).",
  "Bienaventurados": "Del griego 'makarioi'. En 1 Pe 3:14 (sufrir por justicia) y 4:14 (injuriados por el nombre de Cristo). La bienaventuranza escatológica invade el sufrimiento presente. El Espíritu de gloria reposa sobre el perseguido. La paradoja evangélica invierte el cálculo mundano del éxito.",
  "Anciano": "Del griego 'presbyteros' (1 Pe 5:1). Pedro se presenta como 'co-anciano' (sympresbyteros), evitando el autoritarismo. El anciano pastoral no es jerarca sino siervo. La autoridad nace del testimonio de los padecimientos de Cristo y de la participación en la gloria venidera.",
  "Pastor": "Del griego 'poimēn' (1 Pe 2:25; 5:2-4). Cristo es el Pastor y Obispo de las almas (2:25) y el Príncipe de los pastores (5:4). Los ancianos apacientan el rebaño de Dios como sub-pastores del Pastor supremo. El pastoreo es cuidado, no dominación: guía con el ejemplo, no con el látigo.",
  "Obispo": "Del griego 'episkopos' (1 Pe 2:25). Cristo es 'poimēn kai episkopos' de las almas. El obispo supervisa y vela; en el NT, el término es intercambiable con presbítero. Pedro cristologiza el título: el verdadero obispo de las almas es Cristo. Los ancianos humanos ejercen el oficio en nombre de él.",
  "Príncipe de los pastores": "Del griego 'Archipoimēn' (1 Pe 5:4). Hapax del NT: Cristo como Pastor supremo que aparecerá en la parusía. La corona incorruptible de gloria que otorga contrasta con las coronas florales de los juegos ístmicos. El servicio pastoral presente se premia en la manifestación futura.",
  "Humildad": "Del griego 'tapeinophrosynē' (1 Pe 5:5). La humildad es vestidura (egkomboomasthai) que identifica al discípulo. La cita de Pr 3:34 ('Dios resiste a los soberbios, da gracia a los humildes') estructura la sección. La humillación bajo la mano poderosa de Dios precede a la exaltación escatológica (5:6).",
  "Soberbia": "Del griego 'hyperēphania' / 'hyperēphanos'. En 1 Pe 5:5, Dios 'antitassetai' (se opone en línea de batalla) al soberbio. La soberbia choca con la resistencia divina: es táctica militar cósmica. La humildad cristiana no es auto-desprecio sino realismo teológico ante el General de los cielos.",
  "Ansiedad": "Del griego 'merimna' (1 Pe 5:7). La ansiedad es peso que se 'echa sobre' (epiriptō) Dios. El fundamento es la solicitud divina: a Dios le importa (melei) el creyente. La ansiedad no es ingenuidad psicológica sino olvido teológico; sanarla es recordar el cuidado del Padre.",
  "Diablo": "Del griego 'diabolos' (calumniador). En 1 Pe 5:8, el diablo es 'antidikos' (adversario jurídico) y león rugiente. Anda alrededor buscando a quien devorar. La táctica cristiana es 'sobrios, velad, resistid firmes en la fe'. La lucha es universal pero compartida: los hermanos padecen los mismos sufrimientos.",
  "Adversario": "Del griego 'antidikos' (1 Pe 5:8). Término jurídico: el fiscal en el tribunal. El diablo es adversario del creyente ante Dios. La metáfora del león rugiente complementa la jurídica: el adversario no sólo acusa sino que devora. La resistencia firme en la fe desarma ambas estrategias.",
  "Gracia": "Del griego 'charis'. En 1 Pe 1:2, 1:10, 1:13, 3:7, 4:10, 5:5, 5:10, 5:12. La 'verdadera gracia de Dios' (5:12) es el resumen teológico de la carta. La gracia 'multiforme' (poikilos) se administra por dones. El 'Dios de toda gracia' (5:10) perfecciona, afirma, fortalece y establece a los que padecen un poco.",
  "Gloria": "Del griego 'doxa'. En 1 Pe 1:7, 1:11, 1:21, 1:24, 2:20, 4:11, 4:13-14, 5:1, 5:4, 5:10-11. La gloria escatológica corona a los que padecen con Cristo. El Espíritu de gloria reposa sobre el perseguido (4:14). La corona de gloria incorruptible (5:4) supera las coronas perecederas.",
  "Paz": "Del griego 'eirēnē'. En 1 Pe 1:2 (paz multiplicada) y 5:14 (paz a los que están en Cristo). La paz final condensa la bendición del saludo inicial. La paz no es ausencia de conflicto sino plenitud escatológica 'en Cristo Jesús'. El beso de amor es liturgia familiar de la paz.",
  "Babilonia": "En 1 Pe 5:13, 'la iglesia que está en Babilonia' saluda. Es criptónimo de Roma: la capital perseguidora recibe el nombre del exilio paradigmático (Sal 137). La elección del criptónimo protege a la comunidad y teologiza el lugar: Roma es la nueva Babilonia, y la iglesia es el nuevo Israel desterrado.",
  "Silvano": "Del latín Silvanus = Silas (1 Pe 5:12). Amenuensis y garante de la carta. Compañero misionero de Pablo (Hch 15:22, 40; 16:19, 25; 17:4, 10, 14; 18:5). Pedro lo llama 'hermano fiel'. La carta lleva implícita la redacción de un colaborador, lo que une el círculo petrino y el paulino.",
  "Beso de amor": "Del griego 'philema agapēs' (1 Pe 5:14). Saludo litúrgico de la comunidad desterrada que se reconoce como hermandad. El beso de amor (equivalente al 'beso santo' paulino, Ro 16:16; 1 Co 16:20; 1 Ts 5:26) sella la paz final y la identidad familiar de la iglesia peregrina."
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
