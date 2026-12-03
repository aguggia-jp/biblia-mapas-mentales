// Datos de 1 Juan

const BOOK_ID = '1jn';

window.BOOK_META = {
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
};

const NODES = [
  { id:'x1', x:80, y:80, cat:'cristo', title:'El Verbo de vida tocado', ref:'1 Jn 1:1-2', verses:[{ref:'1 Jn 1:1',text:'Lo que era desde el principio, lo que hemos oído, lo que hemos visto con nuestros ojos, lo que contemplamos, y palparon nuestras manos tocante al Verbo de vida'},{ref:'Jn 1:1',text:'En el principio era el Verbo, y el Verbo era con Dios, y el Verbo era Dios.'},{ref:'1 Jn 1:2',text:'porque la vida fue manifestada, y la hemos visto, y damos testimonio, y os manifestamos la vida eterna, la cual estaba con el Padre, y se nos manifestó.'},{ref:'Génesis 1:1',text:'«En el principio creó Dios»: el Verbo de vida desde el principio (Gn 1:1).'}], comment:{author:'Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)',text:'El prólogo recurre a los cinco sentidos (oír, ver, contemplar, palpar) para fundar el testimonio apostólico en la materialidad del Verbo encarnado. Contra el docetismo incipiente, Juan insiste: la vida eterna se dejó tocar. La frase "desde el principio" remite al Verbo eterno y a su manifestación histórica simultáneamente.'} },
  { id:'x2', x:310, y:80, cat:'pacto', title:'Comunión con el Padre', ref:'1 Jn 1:3', verses:[{ref:'1 Jn 1:3',text:'lo que hemos visto y oído, eso os anunciamos, para que también vosotros tengáis comunión con nosotros; y nuestra comunión verdaderamente es con el Padre, y con su Hijo Jesucristo.'},{ref:'Sal 16:11',text:'Me mostrarás la senda de la vida; en tu presencia hay plenitud de gozos; delicias a tu diestra para siempre.'},{ref:'1 Co 1:9',text:'Fiel es Dios, por el cual fuisteis llamados a la comunión con su Hijo Jesucristo nuestro Señor.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)',text:'La koinonía no es intimismo grupal sino participación trinitaria: con los apóstoles, con el Padre y con el Hijo. La comunión eclesial nace de la comunión teológica y la custodia. Romper con la comunidad apostólica es romper con Dios. La encarnación hace posible el acceso al Padre.'} },
  { id:'x3', x:80, y:200, cat:'pacto', title:'Gozo completo', ref:'1 Jn 1:4', verses:[{ref:'1 Jn 1:4',text:'Estas cosas os escribimos, para que vuestro gozo sea cumplido.'},{ref:'Sal 16:11',text:'Me mostrarás la senda de la vida; en tu presencia hay plenitud de gozos; delicias a tu diestra para siempre.'},{ref:'Jn 15:11',text:'Estas cosas os he hablado, para que mi gozo esté en vosotros, y vuestro gozo sea cumplido.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'El evangelio apostólico tiene como meta la alegría plena, no la melancolía religiosa. Juan eco de su propio evangelio (Jn 15:11): el gozo de Cristo comunicado a los suyos. La comunión rota produce tristeza; la comunión restaurada, gozo cumplido.'} },
  { id:'x4', x:310, y:200, cat:'pacto', title:'Dios es luz', ref:'1 Jn 1:5', verses:[{ref:'1 Jn 1:5',text:'Este es el mensaje que hemos oído de él, y os anunciamos: Dios es luz, y no hay ningunas tinieblas en él.'},{ref:'Sal 27:1',text:'Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?'},{ref:'1 Ti 6:16',text:'el único que tiene inmortalidad, que habita en luz inaccesible; a quien ninguno de los hombres ha visto ni puede ver, al cual sea la honra y el imperio sempiterno. Amén.'}], comment:{author:'Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)',text:'La primera de las tres grandes afirmaciones: "Dios es luz" (cf. 4:8, 16 "Dios es amor"; 5:20 "vida eterna"). La luz es moralidad pura, verdad revelada y presencia accesible. No hay mezcla: en él no hay tiniebla alguna. La metafísica moral del apóstol excluye el dualismo práctico que disocia teología y ética.'} },
  { id:'x5', x:80, y:320, cat:'iglesia', title:'Caminar en tinieblas', ref:'1 Jn 1:6', verses:[{ref:'1 Jn 1:6',text:'Si decimos que tenemos comunión con él, y andamos en tinieblas, mentimos, y no practicamos la verdad;'},{ref:'Is 5:20',text:'¡Ay de los que a lo malo dicen bueno, y a lo bueno malo; que hacen de la luz tinieblas, y de las tinieblas luz; que ponen lo amargo por dulce, y lo dulce por amargo!'},{ref:'Ef 5:11',text:'Y no participéis en las obras infructuosas de las tinieblas, sino más bien reprendedlas.'}], comment:{author:'Síntesis basada en Colin Kruse · The Letters of John (TNTC)',text:'La primera de tres pruebas condicionales ("si decimos"). Juan confronta la pretensión espiritual que se acompaña de vida inmoral. La comunión no es estado místico sino estilo observable. La mentira no es sólo verbal sino existencial: decir una cosa y vivir otra.'} },
  { id:'x6', x:310, y:320, cat:'cristo', title:'Sangre que limpia', ref:'1 Jn 1:7', verses:[{ref:'1 Jn 1:7',text:'pero si andamos en luz, como él está en luz, tenemos comunión unos con otros, y la sangre de Jesucristo su Hijo nos limpia de todo pecado.'},{ref:'Ex 24:8',text:'Y Moisés tomó la sangre, y roció sobre el pueblo, y dijo: He aquí la sangre del pacto que Jehová ha hecho con vosotros sobre todas estas cosas.'},{ref:'Ap 1:5',text:'y de Jesucristo el testigo fiel, el primogénito de los muertos, y el soberano de los reyes de la tierra. Al que nos amó, y nos lavó de nuestros pecados con su sangre.'}], comment:{author:'Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)',text:'Caminar en luz no es perfección sin pecado sino transparencia confesante. El presente "limpia" indica acción continua: la sangre de Cristo no agota su virtud en el bautismo sino que opera mientras el creyente camina en luz. Comunión horizontal y limpieza vertical son inseparables.'} },
  { id:'x7', x:80, y:440, cat:'pacto', title:'Confesión del pecado', ref:'1 Jn 1:9', verses:[{ref:'1 Jn 1:9',text:'Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad.'},{ref:'Pr 28:13',text:'El que encubre sus pecados no prosperará; mas el que los confiesa y se aparta alcanzará misericordia.'},{ref:'Stg 5:16',text:'Confesad vuestras ofensas unos a otros, y orad unos por otros, para que seáis sanados. La oración eficaz del justo puede mucho.'}], comment:{author:'Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)',text:'La fidelidad y la justicia de Dios son el fundamento del perdón, no la dignidad del penitente. Confesar (homologeo) es "decir lo mismo" que Dios dice sobre el pecado. La limpieza va más allá del perdón: purifica la maldad residual. La fidelidad de Dios a su pacto en Cristo hace del perdón un acto justo, no una indulgencia.'} },
  { id:'x8', x:310, y:440, cat:'pacto', title:'Engaño y verdad', ref:'1 Jn 1:8, 10', verses:[{ref:'1 Jn 1:8',text:'Si decimos que no tenemos pecado, nos engañamos a nosotros mismos, y la verdad no está en nosotros.'},{ref:'Sal 14:2-3',text:'Jehová miró desde los cielos sobre los hijos de los hombres, para ver si había algún entendido, que buscaba a Dios. Todos se desviaron, a una se han corrompido; no hay quien haga lo bueno, no hay ni siquiera uno.'},{ref:'Ro 3:23',text:'por cuanto todos pecaron, y están destituidos de la gloria de Dios.'}], comment:{author:'Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians',text:'Las otras dos pruebas confrontan la negación del pecado: negar pecado pasado (v.8) y presente (v.10). Ambas hacen a Dios mentiroso (v.10). La doctrina del pecado original es diagnóstica y pastoral: sin ella, la gracia se vuelve superflua. La herejía perfeccionista se autodesengaña.'} },
  { id:'x9', x:80, y:560, cat:'cristo', title:'Abogado y propiciación', ref:'1 Jn 2:1-2', verses:[{ref:'1 Jn 2:1-2',text:'Hijitos míos, estas cosas os escribo para que no pequéis; y si alguno hubiere pecado, abogado tenemos para con el Padre, a Jesucristo el justo. Y él es la propiciación por nuestros pecados; y no solamente por los nuestros, sino también por los de todo el mundo.'},{ref:'Is 53:11',text:'Verá el fruto de la aflicción de su alma, y quedará satisfecho; con su conocimiento justificará mi siervo justo a muchos, y llevará las iniquidades de ellos.'},{ref:'Ro 3:25',text:'a quien Dios puso como propiciación por medio de la fe en su sangre, para manifestar su justicia, a causa de haber pasado por alto, en su paciencia, los pecados pasados.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Epistles of John',text:'El "parakletos" es abogado defensor en el tribunal celestial; el mismo término del Espíritu en el cuarto evangelio (Jn 14:16) se aplica ahora a Cristo. La "hilasmos" no es aplacar a un Dios airado sino proveer el medio por el cual el amor divino permanece justo al perdonar. La propiciación es universal en suficiencia, particular en aplicación.'} },
  { id:'x10', x:310, y:560, cat:'iglesia', title:'Hijos, padres, jóvenes', ref:'1 Jn 2:12-14', verses:[{ref:'1 Jn 2:14',text:'Os he escrito a vosotros, padres, porque habéis conocido al que es desde el principio. Os he escrito a vosotros, jóvenes, porque sois fuertes, y la palabra de Dios permanece en vosotros, y habéis vencido al maligno.'},{ref:'Sal 119:9',text:'¿Con qué limpiará el joven su camino? Con guardar tu palabra.'},{ref:'Ef 6:10',text:'Por lo demás, hermanos míos, fortaleceos en el Señor, y en el poder de su fuerza.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'La triple repetición por edades no es división de clases sino catequesis espirituales: "hijitos" (todos), "padres" (maduros), "jóvenes" (vencedores). El conocimiento del Principio, el perdón de los pecados y la victoria sobre el maligno son los tres pilares de la identidad cristiana. La palabra que permanece es la espada del vencedor.'} },
  { id:'x11', x:540, y:80, cat:'iglesia', title:'No amar al mundo', ref:'1 Jn 2:15', verses:[{ref:'1 Jn 2:15',text:'No améis al mundo, ni las cosas que están en el mundo. Si alguno ama al mundo, el amor del Padre no está en él.'},{ref:'Stg 4:4',text:'¡Oh almas adúlteras! ¿No sabéis que la amistad del mundo es enemistad contra Dios? Cualquiera, pues, que quiera ser amigo del mundo, se constituye enemigo de Dios.'},{ref:'1 Jn 2:16',text:'Porque todo lo que hay en el mundo, los deseos de la carne, los deseos de los ojos, y la vanagloria de la vida, no proviene del Padre, sino del mundo.'},{ref:'Salmo 73:25',text:'«¿A quién tengo yo en los cielos sino a ti?»: no amar al mundo es amar a Dios solo (Sal 73:25).'}], comment:{author:'Síntesis basada en Herman Bavinck · Reformed Dogmatics',text:'El "mundo" aquí no es la creación buena de Dios sino el sistema humano organizado contra él. El amor al Padre y el amor al mundo son mutuamente excluyentes: el corazón no puede servir a dos esposas. Bavinck insiste en que el mandato cultural no es mundialización sino adoración en la creación.'} },
  { id:'x12', x:770, y:80, cat:'iglesia', title:'Triple concupiscencia', ref:'1 Jn 2:16', verses:[{ref:'1 Jn 2:16',text:'Porque todo lo que hay en el mundo, los deseos de la carne, los deseos de los ojos, y la vanagloria de la vida, no proviene del Padre, sino del mundo.'},{ref:'Gn 3:6',text:'Y vio la mujer que el árbol era bueno para comer, y que era agradable a los ojos, y árbol codiciable para alcanzar la sabiduría; y tomó de su fruto, y comió; y dio también a su marido, el cual comió así como ella.'},{ref:'Mt 4:8-9',text:'Otra vez le llevó el diablo a un monte muy alto, y le mostró todos los reinos del mundo y la gloria de ellos, y le dijo: Todo esto te daré, si postrado me adorares.'}], comment:{author:'Síntesis basada en Agustín de Hipona · Tratados sobre la primera epístola de Juan',text:'Las tres concupiscencias recapitulan las tres tentaciones: Eva (bueno para comer, agradable a los ojos, codiciable) y Cristo en el desierto (pan, salto del templo, reinos). Don Adán cayó, Cristo venció. El creyente es injertado en el segundo Adán: su victoria es la nuestra.'} },
  { id:'x13', x:540, y:200, cat:'pacto', title:'El mundo pasa', ref:'1 Jn 2:17', verses:[{ref:'1 Jn 2:17',text:'Y el mundo pasa, y sus deseos; pero el que hace la voluntad de Dios permanece para siempre.'},{ref:'Sal 90:2',text:'Antes que naciesen los montes y formases tú la tierra y el mundo, desde el siglo y hasta el siglo, tú eres Dios.'},{ref:'1 Co 7:31',text:'y los que disfrutan de este mundo, como si no lo disfrutasen; porque la apariencia de este mundo se pasa.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'El contraste entre el "mundo que pasa" (paragetai, presente) y el creyente que "permanece" (menei) anticipa el día del Señor. La ética cristiana es escatológica: vivir lo que no perece. La voluntad de Dios es el áncora eterna en medio del flujo cósmico. Lo que se hace en obediencia permanece.'} },
  { id:'x14', x:770, y:200, cat:'pacto', title:'Última hora y anticristo', ref:'1 Jn 2:18', verses:[{ref:'1 Jn 2:18',text:'Hijitos, ya es el último tiempo. Según vosotros oísteis que el anticristo viene, así ahora han surgido muchos anticristos; por lo cual sabemos que es el último tiempo.'},{ref:'Dn 7:25',text:'Y hablará palabras contra el Altísimo, y a los santos del Altísimo quebrantará, y pensará en cambiar los tiempos y la ley; y serán entregados en su mano hasta tiempo, y tiempos, y medio tiempo.'},{ref:'2 Ts 2:3',text:'Nadie os engañe en ninguna manera; porque no vendrá sin que antes venga la apostasía, y se manifieste el hombre de pecado, el hijo de perdición.'}], comment:{author:'Síntesis basada en Gregory Beale · 1-2 Thessalonians (IVPNTC)',text:'La "última hora" es la era mesiánica inaugurada entre las dos venidas. El anticristo (singular escatológico) se anticipa en muchos anticristos (plural histórico). La herejía cristológica no es desvío marginal sino señal de los tiempos. La escatología juanina es "realizada" pero no consumada: la tensión permanece.'} },
  { id:'x15', x:540, y:320, cat:'iglesia', title:'Salieron de nosotros', ref:'1 Jn 2:19', verses:[{ref:'1 Jn 2:19',text:'Salieron de nosotros, pero no eran de nosotros; porque si hubiesen sido de nosotros, habrían permanecido con nosotros; pero salieron para que se manifestase que no todos son de nosotros.'},{ref:'1 Jn 4:1',text:'Amados, no creáis a todo espíritu, sino probad los espíritus si son de Dios; porque muchos falsos profetas han salido por el mundo.'},{ref:'1 Jn 4:1',text:'Amados, no creáis a todo espíritu, sino probad los espíritus si son de Dios; porque muchos falsos profetas han salido por el mundo.'},{ref:'1 Reyes 19:18',text:'«Siete mil... que no doblaron la rodilla a Baal»: los que salen son los falsos, el remanente queda (1 R 19:18).'}], comment:{author:'Síntesis basada en John Piper · Sermones sobre 1 Juan',text:'La apostasía final revela la fe inicial falsa. La permanencia es signo de la elección, no su causa. La salida es diagnóstica: no es que perdieron la salvación sino que nunca la poseyeron (cf. Mt 13:20-22). La doctrina de la perseverancia produce humildad y vigilancia, no presunción.'} },
  { id:'x16', x:770, y:320, cat:'pacto', title:'Unción del Santo', ref:'1 Jn 2:20-21', verses:[{ref:'1 Jn 2:20',text:'Pero vosotros tenéis la unción del Santo, y conocéis todas las cosas.'},{ref:'Is 11:2',text:'Y reposará sobre él el Espíritu de Jehová; espíritu de sabiduría y de inteligencia, espíritu de consejo y de poder, espíritu de conocimiento y de temor de Jehová.'},{ref:'2 Co 1:21-22',text:'Y el que nos confirma con vosotros en Cristo, y el que nos ungió, es Dios, el cual también nos ha sellado, y nos ha dado las arras del Espíritu en nuestros corazones.'}], comment:{author:'Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)',text:'La "crisma" (charisma) es el Espíritu Santo mismo, no un don carismático subjetivo. El aceite de la consagración sacerdotal y real (Ex 28:41; 1 S 16:13) se aplica ahora a todo creyente. La unción capacita para discernir la verdad: el creyente ungido no necesita maestros gnósticos secretos.'} },
  { id:'x17', x:540, y:440, cat:'cristo', title:'Negar al Hijo y al Padre', ref:'1 Jn 2:22-23', verses:[{ref:'1 Jn 2:23',text:'Todo aquel que niega al Hijo, tampoco tiene al Padre. El que confiesa al Hijo, tiene también al Padre.'},{ref:'Pr 30:4',text:'¿Quién subió al cielo y descendió? ¿Quién encerró los vientos en sus puños? ¿Quién ató las aguas en un paño? ¿Quién afirmó todos los términos de la tierra? ¿Cuál es su nombre, y el nombre de su hijo, si sabes?'},{ref:'Jn 5:23',text:'para que todos honren al Hijo como honran al Padre. El que no honra al Hijo, no honra al Padre que le envió.'}], comment:{author:'Síntesis basada en Richard Bauckham · God Crucified',text:'La identidad de Jesús con el Padre es cristológica y soteriológica simultáneamente. Negar al Hijo es perder al Padre: el monoteísmo cristiano es trinitario o no es bíblico. La herejía anticristo, en su raíz, es cristología deficiente. Confesar al Hijo es tener al Padre: la mediación es exclusiva y suficiente.'} },
  { id:'x18', x:770, y:440, cat:'pacto', title:'Permanecer en la verdad', ref:'1 Jn 2:24', verses:[{ref:'1 Jn 2:24',text:'Lo que habéis oído desde el principio, permanezca en vosotros. Si lo que habéis oído desde el principio permaneciere en vosotros, también vosotros permaneceréis en el Hijo y en el Padre.'},{ref:'Dt 6:6-7',text:'Y estas palabras que yo te mando hoy, estarán sobre tu corazón; y las repetirás a tus hijos, y hablarás de ellas estando en tu casa, y andando por el camino, y al acostarte, y cuando te levantes.'},{ref:'Jn 8:31',text:'Dijo entonces Jesús a los judíos que habían creído en él: Si vosotros permaneciereis en mi palabra, seréis verdaderamente mis discípulos.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'Permanecer (menein) es verbo clave del corpus johannino: la verdad habitada, no sólo escuchada. La "tradición apostólica desde el principio" custodia la novedad del evangelio contra el supuesto progreso gnóstico. La fidelidad no es conservadurismo sino comunión perseverante con el Hijo y el Padre.'} },
  { id:'x19', x:540, y:560, cat:'cristo', title:'Promesa de vida eterna', ref:'1 Jn 2:25', verses:[{ref:'1 Jn 2:25',text:'Y esta es la promesa que él nos hizo, la vida eterna.'},{ref:'Dn 12:2',text:'Y muchos de los que duermen en el polvo de la tierra serán despertados, unos para vida eterna, y otros para vergüenza y confusión perpetua.'},{ref:'Jn 3:16',text:'Porque de tal manera amó Dios al mundo, que ha dado a su Hijo unigénito, para que todo aquel que en él cree, no se pierda, mas tenga vida eterna.'}], comment:{author:'Síntesis basada en Juan Calvino · Comentario sobre la primera epístola de Juan',text:'La promesa no es futuro lejano sino posesión presente: vida eterna es conocer al Padre y al Hijo (Jn 17:3). La certeza de la promesa sostiene la perseverancia. Calvino subraya que la fe se aferra a la promesa, no a las obras ni al mérito: el creyente vive de la palabra dada.'} },
  { id:'x20', x:770, y:560, cat:'pacto', title:'La unción enseña todo', ref:'1 Jn 2:27', verses:[{ref:'1 Jn 2:27',text:'Pero la unción que vosotros recibisteis de él permanece en vosotros, y no necesitáis que nadie os enseñe; así como la unción misma os enseña todas las cosas, y es verdadera, y no es mentira, según ella os ha enseñado, permaneced en él.'},{ref:'Jr 31:34',text:'Y no enseñará más ninguno a su prójimo, ni ninguno a su hermano, diciendo: Conoce a Jehová; porque todos me conocerán, desde el más pequeño de ellos hasta el más grande, dice Jehová.'},{ref:'Jn 14:26',text:'Mas el Consolador, el Espíritu Santo, a quien el Padre enviará en mi nombre, él os enseñará todas las cosas, y os recordará todo lo que yo os he dicho.'},{ref:'Jeremías 31:34',text:'«Todos me conocerán»: la unción del nuevo pacto (Jr 31:34).'}], comment:{author:'Síntesis basada en Judith Lieu · I, II, III John (Hermeneia)',text:'La unción del Espíritu hace innecesaria la enseñanza secreta gnóstica pero no suprime el ministerio apostólico. La interioridad profética de Jeremías 31 se cumple en Pentecostés: el creyente es enseñado por el Espíritu en consonancia con la palabra apostólica. La subjetividad carismática y la objetividad doctrinal se custodian mutuamente.'} },
  { id:'x21', x:1000, y:80, cat:'pacto', title:'Permanecer sin avergonzarse', ref:'1 Jn 2:28', verses:[{ref:'1 Jn 2:28',text:'Y ahora, hijitos, permaneced en él, para que cuando se manifieste, tengamos confianza, y no nos alejemos de él avergonzados en su venida.'},{ref:'Dn 12:2',text:'Y muchos de los que duermen en el polvo de la tierra serán despertados, unos para vida eterna, y otros para vergüenza y confusión perpetua.'},{ref:'1 Jn 4:17',text:'En esto se ha perfeccionado el amor en nosotros, para que tengamos confianza en el día del juicio; pues como él es, así somos nosotros en este mundo.'},{ref:'Daniel 7:13',text:'«Con las nubes del cielo»: el Hijo del Hombre que viene (Dn 7:13).'}], comment:{author:'Síntesis basada en Charles Talbert · Reading the Johannine Literature',text:'La parusía es criterio ético presente: vivir de modo que su manifestación no cause vergüenza. La confianza (parrhesia) ante la venida se cultiva en la permanencia cotidiana. La escatología johannina no es escapista sino motivadora del discipulado continuo.'} },
  { id:'x22', x:1230, y:80, cat:'pacto', title:'Hijos de Dios', ref:'1 Jn 3:1', verses:[{ref:'1 Jn 3:1',text:'Mirad cuál amor nos ha dado el Padre, para que seamos llamados hijos de Dios; por esto el mundo no nos conoce, porque no le conoció a él.'},{ref:'Is 43:6',text:'Diré al norte: Da acá; y al sur: No los retengas; trae de lejos mis hijos, y mis hijas de los confines de la tierra;'},{ref:'Jn 1:12',text:'Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios.'}], comment:{author:'Síntesis basada en Gary Burge · The Letters of John (NIVAC)',text:'El "potapos" griego expresa asombro extático: "¡de qué magnitud de amor!" La filiación es don presente ("seamos llamados") y realidad ontológica ("lo somos", v.2). El desconocimiento del mundo es paradójico: el mundo no reconoce a los hijos porque no reconoció al Hijo unigénito.'} },
  { id:'x23', x:1000, y:200, cat:'cristo', title:'Seremos semejantes a él', ref:'1 Jn 3:2', verses:[{ref:'1 Jn 3:2',text:'Amados, ahora somos hijos de Dios, y aún no se ha manifestado lo que hemos de ser, pero sabemos que cuando él se manifieste, seremos semejantes a él, porque le veremos tal como él es.'},{ref:'Sal 17:15',text:'En cuanto a mí, veré tu rostro en justicia; estaré satisfecho cuando despierte a tu semejanza.'},{ref:'Fil 3:21',text:'el cual transformará el cuerpo de la humillación nuestra, para que sea semejante al cuerpo de la gloria suya, por el poder con el cual puede también sujetar a sí mismo todas las cosas.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)',text:'La esperanza cristiana es la visión beatífica que transforma: "le veremos tal como él es". La semejanza (homoioma) no es absorción panteísta sino conformación moral y gloriosa al Hijo. La visión produce transformación (cf. 2 Co 3:18). La meta escatológica es la comunión consumada en semejanza.'} },
  { id:'x24', x:1230, y:200, cat:'pacto', title:'Pura esperanza', ref:'1 Jn 3:3', verses:[{ref:'1 Jn 3:3',text:'Y todo aquel que tiene esta esperanza en él, se purifica a sí mismo, así como él es puro.'},{ref:'Sal 24:3-4',text:'¿Quién subirá al monte de Jehová? ¿Y quién estará en su lugar santo? El limpio de manos y puro de corazón; el que no ha elevado su alma a cosas vanas, ni jurado con engaño.'},{ref:'2 Co 7:1',text:'Así que, amados, puesto que tenemos tales promesas, limpiémonos de toda contaminación de carne y de espíritu, perfeccionando la santidad en el temor de Dios.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'La escatología genera ética: la esperanza de ser como Cristo purifica ya. La pureza no es medio de salvación sino fruto de la esperanza. El verbo "hagnizei" evoca la purificación sacerdotal: el creyente se prepara para el encuentro escatológico viviendo ya la santidad futura.'} },
  { id:'x25', x:1000, y:320, cat:'pacto', title:'Pecado es anomia', ref:'1 Jn 3:4', verses:[{ref:'1 Jn 3:4',text:'Todo aquel que comete pecado, infringe también la ley; pues el pecado es infracción de la ley.'},{ref:'1 S 15:23',text:'Porque como pecado de adivinación es la rebelión, y como ídolos e idolatría la obstinación. Por cuanto tú has desechado la palabra de Jehová, él también te ha desechado para que no seas rey.'},{ref:'Ro 4:15',text:'Pues la ley produce ira; pero donde no hay ley, tampoco hay transgresión.'}], comment:{author:'Síntesis basada en Colin Kruse · The Letters of John (TNTC)',text:'La definición johannina del pecado como "anomia" (sin ley, desorden) lo sitúa como rebelión ontológica, no como mero error moral. El pecado es rechazo del señorío de Dios. La ley no es código externo sino el orden del gobierno divino: pecar es vivir "sin ley" en el cosmos regido por la Palabra.'} },
  { id:'x26', x:1230, y:320, cat:'cristo', title:'Cristo quita el pecado', ref:'1 Jn 3:5', verses:[{ref:'1 Jn 3:5',text:'Y sabéis que él apareció para quitar nuestros pecados, y no hay pecado en él.'},{ref:'Jn 1:29',text:'El siguiente día vio Juan a Jesús que venía a él, y dijo: He aquí el Cordero de Dios, que quita el pecado del mundo.'},{ref:'He 9:26',text:'de otra manera le hubiera sido necesario padecer muchas veces desde el principio del mundo; pero ahora, en la consumación de los siglos, se ha presentado una vez para siempre por el sacrificio de sí mismo para quitar de en medio el pecado.'},{ref:'Isaías 53:5',text:'«Herido por nuestras rebeliones»: Cristo quita el pecado (Is 53:5).'}], comment:{author:'Síntesis basada en D.A. Carson · The Gospel According to John',text:'La aparición (ephanerothe) de Cristo tiene finalidad soteriológica: "quitar los pecados". La inocencia de Cristo ("no hay pecado en él") califica su sacrificio: sólo el Cordero sin mancha puede llevar el pecado del mundo. Juan ecoa al Bautista: la identidad de Jesús es ser el que quita el pecado.'} },
  { id:'x27', x:1000, y:440, cat:'pacto', title:'No puede pecar', ref:'1 Jn 3:9', verses:[{ref:'1 Jn 3:9',text:'Todo aquel que es nacido de Dios, no practica el pecado, porque la simiente de Dios permanece en él; y no puede pecar, porque es nacido de Dios.'},{ref:'Jr 31:33',text:'Pero este es el pacto que haré con la casa de Israel después de aquellos días, dice Jehová: Daré mi ley en su mente, y la escribiré en su corazón; y yo seré a ellos por Dios, y ellos me serán por pueblo.'},{ref:'1 Pe 1:23',text:'siendo renacidos, no de simiente corruptible, sino de incorruptible, por la palabra de Dios que vive y permanece para siempre.'},{ref:'Ezequiel 36:26',text:'«Os daré corazón nuevo»: la simiente de Dios en el creyente (Ez 36:26).'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)',text:'El presente "no practica" (ou poiei) indica estilo de vida, no impecabilidad absoluta. La "simiente" es la palabra de Dios o el Espíritu que permanece: el nuevo nacimiento rompe el dominio del pecado. La imposibilidad de pecar es imposibilidad de vivir en pecado como proyecto, no ausencia de caídas.'} },
  { id:'x28', x:1230, y:440, cat:'iglesia', title:'Amor fraternal mandato', ref:'1 Jn 3:11', verses:[{ref:'1 Jn 3:11',text:'Porque este es el mensaje que habéis oído desde el principio: Que nos amemos unos a otros.'},{ref:'Lv 19:18',text:'No te vengarás, ni guardarás rencor a los hijos de tu pueblo, sino amarás a tu prójimo como a ti mismo. Yo Jehová.'},{ref:'Jn 13:34',text:'Un mandamiento nuevo os doy: Que os améis unos a otros; como yo os he amado, que también os améis unos a otros.'}], comment:{author:'Síntesis basada en Richard Hays · The Moral Vision of the New Testament',text:'El mandamiento "antiguo y nuevo" es el ágape fraternal: la novedad radica en el modelo ("como yo os he amado") y en el fundamento (la cruz). Hays subraya que para Juan la comunidad amante es el hermeneuta del evangelio: sin amor visible, el testimonio pierde credibilidad. El amor es la epístola viviente.'} },
  { id:'x29', x:1000, y:560, cat:'iglesia', title:'Caín como contraste', ref:'1 Jn 3:12', verses:[{ref:'1 Jn 3:12',text:'No como Caín, que era del maligno, y mató a su hermano. ¿Y por qué causa le mató? Porque sus obras eran malas, y las de su hermano justas.'},{ref:'Gn 4:8',text:'Y dijo Caín a su hermano Abel: Salamos al campo. Y aconteció que estando ellos en el campo, Caín se levantó contra su hermano Abel, y le mató.'},{ref:'He 11:4',text:'Por la fe Abel ofreció a Dios más excelente sacrificio que Caín, por lo cual alcanzó testimonio de que era justo, dando Dios testimonio de sus ofrendas; y muerto, aún habla por ella.'}], comment:{author:'Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)',text:'Caín es paradigma del odio fraternal nacido de la envidia religiosa: el impío persigue al justo. La filiación "del maligno" es moral y ontológica: la paternidad se revela en las obras. El homicidio es la culminación lógica del odio. Juan traza la historia de la humanidad como conflicto entre dos descendencias (Gn 3:15).'} },
  { id:'x30', x:1230, y:560, cat:'pacto', title:'Probar los espíritus', ref:'1 Jn 4:1-3', verses:[{ref:'1 Jn 4:1-2',text:'Amados, no creáis a todo espíritu, sino probad los espíritus si son de Dios; porque muchos falsos profetas han salido por el mundo. En esto conoced el Espíritu de Dios: Todo espíritu que confiesa que Jesucristo ha venido en carne, es de Dios;'},{ref:'Dt 13:1-3',text:'Cuando se levantare en medio de ti profeta o soñador de sueños, y te anunciare señal o prodigios, y si se cumpliere la señal o prodigio que él te anunció diciendo: Vamos en pos de dioses ajenos... no escucharás las palabras de tal profeta.'},{ref:'1 Co 12:3',text:'Por tanto, os hago saber que nadie que hable por el Espíritu de Dios llama anatema a Jesús; y nadie puede llamar a Jesús Señor, sino por el Espíritu Santo.'}], comment:{author:'Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)',text:'El discernimiento espiritual es obligación comunitaria. La prueba cristológica ("Jesucristo venido en carne") confronta el docetismo: el gnosticismo que desprecia la materia niega la encarnación. La confesión de la carne de Cristo es criterio de ortodoxia y de origen divino. El Espíritu siempre confiesa al Verbo encarnado.'} },
  { id:'x31', x:1460, y:80, cat:'pacto', title:'Amémonos unos a otros', ref:'1 Jn 4:7', verses:[{ref:'1 Jn 4:7',text:'Amados, amémonos unos a otros, porque el amor es de Dios. Todo aquel que ama, es nacido de Dios, y conoce a Dios.'},{ref:'Dt 6:5',text:'Y amarás a Jehová tu Dios de todo tu corazón, y de toda tu alma, y con todas tus fuerzas.'},{ref:'Jn 13:34',text:'Un mandamiento nuevo os doy: Que os améis unos a otros; como yo os he amado, que también os améis unos a otros.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'El origen divino del amor lo hace ontológico, no optativo: amar es participar de la vida de Dios. El amor es la prueba del nuevo nacimiento y del conocimiento de Dios. Wright subraya que para Juan el ágape no es virtud genérica sino realidad trinitaria encarnada en el Hijo y donada por el Espíritu.'} },
  { id:'x32', x:1690, y:80, cat:'cristo', title:'Dios envió a su Hijo', ref:'1 Jn 4:9-10', verses:[{ref:'1 Jn 4:9-10',text:'En esto se mostró el amor de Dios para con nosotros, en que Dios envió a su Hijo unigénito al mundo, para que vivamos por él. En esto consiste el amor: no en que nosotros hayamos amado a Dios, sino en que él nos amó a nosotros, y envió a su Hijo en propiciación por nuestros pecados.'},{ref:'Gn 22:12',text:'Y dijo: No extiendas tu mano sobre el muchacho, ni le hagas nada; que ya conozco que temes a Dios, por cuanto no me rehusaste tu hijo, tu único.'},{ref:'Ro 5:8',text:'Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.'}], comment:{author:'Síntesis basada en Colin Kruse · The Letters of John (TNTC)',text:'El amor se define por su origen divino y su dirección salvífica: Dios ama primero, envía al Hijo, propicia por los pecados. El ágape no es respuesta humana sino iniciativa divina. La propiciación es el coste del amor: la cruz no es sustituto del amor sino su expresión suprema. El amor es don caro.'} },
  { id:'x33', x:1460, y:200, cat:'pacto', title:'Quien no ama no conoce a Dios', ref:'1 Jn 4:8', verses:[{ref:'1 Jn 4:8',text:'El que no ama, no ha conocido a Dios; porque Dios es amor.'},{ref:'Ex 34:6-7',text:'Y pasando Jehová por delante de él, proclamó: Jehová! Jehová! fuerte, misericordioso y piadoso; tardo para la ira, y grande en misericordia y verdad; que guarda misericordia a millares, que perdona la iniquidad, la rebelión y el pecado.'},{ref:'1 Co 13:2',text:'Y si tuviese profecía, y entendiese todos los misterios y toda ciencia, y si tuviese toda la fe, de tal manera que trasladase los montes, y no tengo amor, nada soy.'}], comment:{author:'Síntesis basada en Karl Barth · Church Dogmatics',text:'La segunda gran afirmación "Dios es amor" no es definición abstracta sino que se revela en el envío del Hijo (v.9-10). Conocer a Dios es imposible sin amar al hermano: el conocimiento de Dios se prueba en el amor. Barth subraya que "Dios es amor" es la traducción teológica de "Dios es luz": santidad que se da.'} },
  { id:'x34', x:1690, y:200, cat:'pacto', title:'Si nos amamos, Dios permanece', ref:'1 Jn 4:12', verses:[{ref:'1 Jn 4:12',text:'Nadie ha visto jamás a Dios. Si nos amamos unos a otros, Dios permanece en nosotros, y su amor se ha perfeccionado en nosotros.'},{ref:'Ex 33:20',text:'Dijo más: No podrás ver mi rostro; porque no me verá hombre, y vivirá.'},{ref:'Jn 1:18',text:'A Dios nadie le vio jamás; el unigénito Hijo, que está en el seno del Padre, él le ha dado a conocer.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'La invisibilidad de Dios se vuelve visible en el amor fraternal: la comunidad amante es la epifanía de Dios. El amor perfecto (teleioo) no es mero sentimiento sino cumplimiento del designio divino en la historia. La inhabitación de Dios se verifica en el amor practicado, no en experiencias extáticas.'} },
  { id:'x35', x:1460, y:320, cat:'pacto', title:'Testimonio del Espíritu', ref:'1 Jn 4:13', verses:[{ref:'1 Jn 4:13',text:'En esto conocemos que permanecemos en él, y él en nosotros, en que nos ha dado de su Espíritu.'},{ref:'Ez 36:27',text:'Y pondré dentro de vosotros mi Espíritu, y haré que andéis en mis estatutos, y guardéis mis preceptos, y los pongáis por obra.'},{ref:'Ro 8:16',text:'El Espíritu mismo da testimonio a nuestro espíritu, de que somos hijos de Dios.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'El Espíritu es el sello de la inhabitación mutua. La pneumatología johannina es trinitaria y eclesial: el Espíritu donado atestigua la comunión. La subjetividad del testimonio espiritual no es individualista sino eclesial, en sintonía con la confesión apostólica. El Espíritu hace presente al Cristo ascendido.'} },
  { id:'x36', x:1690, y:320, cat:'cristo', title:'Confesión y morada', ref:'1 Jn 4:15', verses:[{ref:'1 Jn 4:15',text:'Todo aquel que confiese que Jesús es el Hijo de Dios, Dios permanece en él, y él en Dios.'},{ref:'Sal 2:7',text:'Yo publicaré el decreto; Jehová me ha dicho: Mi hijo eres tú; yo te engendré hoy.'},{ref:'Ro 10:9',text:'que si confesares con tu boca que Jesús es el Señor, y creyeres en tu corazón que Dios le levantó de los muertos, serás salvo.'}], comment:{author:'Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)',text:'La confesión cristológica es el lugar de la inhabitación: confesar a Jesús como Hijo de Dios es abrirse a la morada trinitaria. La ortodoxia no es mera corrección teórica sino vía mística de comunión. La confesión conduce a la permanencia, la permanencia se expresa en confesión: círculo vital del creyente.'} },
  { id:'x37', x:1460, y:440, cat:'pacto', title:'Día del juicio: confianza', ref:'1 Jn 4:17', verses:[{ref:'1 Jn 4:17',text:'En esto se ha perfeccionado el amor en nosotros, para que tengamos confianza en el día del juicio; pues como él es, así somos nosotros en este mundo.'},{ref:'Sal 27:1',text:'Jehová es mi luz y mi salvación; ¿de quién temeré? Jehová es la fortaleza de mi vida; ¿de quién he de atemorizarme?'},{ref:'2 Co 5:10',text:'Porque es necesario que todos nosotros comparezcamos ante el tribunal de Cristo, para que cada uno reciba según lo que haya hecho mientras estaba en el cuerpo, sea bueno o sea malo.'}], comment:{author:'Síntesis basada en John Piper · Sermones sobre 1 Juan',text:'La confianza escatológica nace del amor perfecto: no porque merezcamos el juicio, sino porque ya participamos de la realidad del Hijo. "Como él es, así somos nosotros": identificación sustitutiva y transformadora. La justificación se vuelve seguridad operativa: el creyente vive ya desde el veredicto final.'} },
  { id:'x38', x:1690, y:440, cat:'pacto', title:'Amor perfecto echa fuera temor', ref:'1 Jn 4:18', verses:[{ref:'1 Jn 4:18',text:'En el amor no hay temor, sino que el perfecto amor echa fuera el temor; porque el temor requiere castigo. De donde el que teme, no ha sido perfeccionado en el amor.'},{ref:'Is 43:1',text:'Ahora, así dice Jehová, Creador tuyo, oh Jacob, y Formador tuyo, oh Israel: No temas, porque yo te redimí; te puse nombre, mío eres tú.'},{ref:'Ro 8:15',text:'Pues no habéis recibido el espíritu de servidumbre para estar otra vez en temor, sino que habéis recibido el espíritu de adopción, por el cual clamamos, ¡Abba, Padre!'}], comment:{author:'Síntesis basada en Agustín de Hipona · Tratados sobre la primera epístola de Juan',text:'El temor servil ante el castigo es incompatible con el amor filial. El amor perfecto (teleia) desplaza el temor, no la reverencia. El que teme aún no ha sido completado: la madurez cristiana es la libertad del hijo (Gá 4:7). Agustín distingue temor servil (castigo) y temor casto (ofender al Padre): sólo el segundo permanece en la gloria.'} },
  { id:'x39', x:1460, y:560, cat:'iglesia', title:'Amemos porque él nos amó', ref:'1 Jn 4:19', verses:[{ref:'1 Jn 4:19',text:'Nosotros le amamos a él, porque él nos amó primero.'},{ref:'Os 2:19',text:'Y te desposaré conmigo para siempre; te desposaré conmigo en justicia, juicio, benignidad y misericordia.'},{ref:'Ro 5:8',text:'Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.'}], comment:{author:'Síntesis basada en Martín Lutero · Comentario sobre la primera epístola de Juan',text:'La prioridad del amor divino es el fundamento de la respuesta humana. "Él nos amó primero": la iniciativa es siempre de Dios. Lutero insiste en que el amor al prójimo es fruto del amor recibido, no mérito para obtenerlo. La gracia precede, el amor responde. El creyente ama porque ya es amado.'} },
  { id:'x40', x:1690, y:560, cat:'iglesia', title:'No amar al hermano es mentira', ref:'1 Jn 4:20-21', verses:[{ref:'1 Jn 4:20',text:'Si alguno dice: Yo amo a Dios, y aborrece a su hermano, es mentiroso. Pues el que no ama a su hermano a quien ha visto, ¿cómo puede amar a Dios a quien no ha visto?'},{ref:'Pr 21:27',text:'El sacrificio de los impíos es abominación; ¿cuánto más ofreciéndolo con maldad?'},{ref:'Stg 2:15-16',text:'Y si un hermano o una hermana están desnudos, y carecen del sustento diario, y alguno de vosotros les dice: Id en paz, calentaos y saciaos, pero no les dais las cosas que son necesarias para el cuerpo, ¿de qué aprovecha?'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)',text:'El argumento es de menor a mayor: si no se ama al hermano visible, no se ama al Dios invisible. La teología sin ética horizontal es auto-engaño. El mandamiento del amor al hermano es el test de la autenticidad religiosa. La verticalidad de la adoración requiere la horizontalidad del servicio: la cruz es ambas maderas.'} },
  { id:'x41', x:1920, y:80, cat:'pacto', title:'El que cree es nacido de Dios', ref:'1 Jn 5:1', verses:[{ref:'1 Jn 5:1',text:'Todo aquel que cree que Jesús es el Cristo, es nacido de Dios; y todo aquel que ama al que engendró, ama al que ha sido engendrado por él.'},{ref:'Sal 2:7',text:'Yo publicaré el decreto; Jehová me ha dicho: Mi hijo eres tú; yo te engendré hoy.'},{ref:'Jn 1:12',text:'Mas a todos los que le recibieron, a los que creen en su nombre, les dio potestad de ser hechos hijos de Dios.'}], comment:{author:'Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)',text:'La fe cristológica ("Jesús es el Cristo") es prueba del nuevo nacimiento. La cadena es sólida: amar a Dios (engendrador) implica amar a sus hijos (engendrados). La filiación divina crea fraternidad eclesial. La fe, el amor y la filiación forman un triángulo indisoluble: quien rompe uno rompe todos.'} },
  { id:'x42', x:2150, y:80, cat:'pacto', title:'Fe vence al mundo', ref:'1 Jn 5:4-5', verses:[{ref:'1 Jn 5:4',text:'Porque todo lo que es nacido de Dios vence al mundo; y esta es la victoria que ha vencido al mundo, nuestra fe.'},{ref:'Sal 18:32-34',text:'Dios es el que me ciñe de poder, y hace perfecto mi camino; quien hace mis pies como de ciervas, y me sostiene en mis alturas; quien adiestra mis manos para la batalla, y mis brazos para tensar arco de bronce.'},{ref:'1 Co 15:57',text:'Mas gracias a Dios, que nos da la victoria por medio de nuestro Señor Jesucristo.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'La victoria es participada: el creyente vence porque ha sido vencido por Cristo. La fe es la "nike" (victoria) que derrota al mundo. El verbo en aoristo "ha vencido" remite a la cruz como evento decisivo; el presente "vence" a la participación del creyente. La fe une al vencedor a la victoria.'} },
  { id:'x43', x:1920, y:200, cat:'cristo', title:'Agua y sangre atestiguan', ref:'1 Jn 5:6-8', verses:[{ref:'1 Jn 5:6',text:'Este es Jesucristo, que vino mediante agua y sangre; no mediante agua solamente, sino mediante agua y sangre. Y el Espíritu es el que da testimonio; porque el Espíritu es la verdad.'},{ref:'Ex 12:13',text:'Y la sangre os será por señal en las casas donde vosotros estéis; y veré la sangre y pasaré de vosotros, y no habrá en vosotros plaga de mortandad cuando hiera la tierra de Egipto.'},{ref:'Jn 19:34',text:'Pero uno de los soldados le abrió el costado con una lanza, y al instante salió sangre y agua.'}], comment:{author:'Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)',text:'El agua (bautismo) y la sangre (cruz) atestiguan la realidad encarnada de Cristo contra el docetismo cerinto. El Espíritu, testigo supremo, articula los testimonios. La tríada tierra (agua, sangre, espíritu) converge en la verdad del Verbo encarnado. La fe cristiana no se funda en visiones privadas sino en eventos históricos testimoniados.'} },
  { id:'x44', x:2150, y:200, cat:'pacto', title:'Testimonio de Dios mayor', ref:'1 Jn 5:9', verses:[{ref:'1 Jn 5:9',text:'Si recibimos el testimonio de los hombres, el testimonio de Dios es mayor; porque este es el testimonio que Dios ha dado acerca de su Hijo.'},{ref:'Nm 23:19',text:'Dios no es hombre, para que mienta, ni hijo de hombre para que se arrepienta. El dijo, ¿y no hará? Habló, ¿y no lo ejecutará?'},{ref:'Jn 5:32-37',text:'Otro es el que da testimonio de mí, y sé que el testimonio que da de mí es verdadero. Vosotros enviasteis mensajeros a Juan, y dio testimonio de la verdad. Pero yo no recibo testimonio de hombre alguno... El Padre que me envió ha dado testimonio de mí.'}], comment:{author:'Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)',text:'El argumento de mayor a menor: si aceptamos testimonio humano, con mayor razón el divino. Dios mismo testifica de su Hijo. La revelación trinitaria tiene al Padre como testigo principal, al Espíritu como testigo presente y al agua-sangre como testigo histórico. La fe cristiana se funda en el testimonio divino que supera toda duda humana.'} },
  { id:'x45', x:1920, y:320, cat:'cristo', title:'Vida en el Hijo', ref:'1 Jn 5:11-12', verses:[{ref:'1 Jn 5:11-12',text:'Y este es el testimonio: que Dios nos ha dado vida eterna; y esta vida está en su Hijo. El que tiene al Hijo, tiene la vida; el que no tiene al Hijo de Dios no tiene la vida.'},{ref:'Dt 30:15',text:'Mira, yo he puesto delante de ti hoy la vida y el bien, la muerte y el mal;'},{ref:'Jn 3:36',text:'El que cree en el Hijo tiene vida eterna; pero el que rehúsa creer en el Hijo no verá la vida, sino que la ira de Dios está sobre él.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Epistles of John',text:'La vida eterna no es don separable del Dador: está en el Hijo. Poseer al Hijo es poseer la vida; carecer del Hijo es carecer de ella. La mediación cristológica es exclusiva y ontológica. La vida no es primarily duración sino relación: conocer al Padre y al Hijo (Jn 17:3). La escatología se concentra en Cristo.'} },
  { id:'x46', x:2150, y:320, cat:'pacto', title:'Saber que tenéis vida eterna', ref:'1 Jn 5:13', verses:[{ref:'1 Jn 5:13',text:'Estas cosas os he escrito a vosotros que creéis en el nombre del Hijo de Dios, para que sepáis que tenéis vida eterna.'},{ref:'Jn 20:31',text:'Pero éstas se han escrito para que creáis que Jesús es el Cristo, el Hijo de Dios, y para que creyendo, tengáis vida en su nombre.'},{ref:'Ro 8:16',text:'El Espíritu mismo da testimonio a nuestro espíritu, de que somos hijos de Dios.'},{ref:'Salmo 16:11',text:'«En tu presencia hay plenitud de gozo»: la seguridad de la vida eterna (Sal 16:11).'}], comment:{author:'Síntesis basada en William Barclay · The Letters of John and Jude (DSB)',text:'El propósito del libro es la seguridad de salvación: "saber que tenéis". La fe cristiana no es esperanza probabilitaria sino certeza apostólica. Barclay subraya que el verbo "saber" (eidenai) aparece repetidamente en el cap. 5: la certidumbre no es presunción sino fruto del testimonio apostólico escrito. La Escritura es el medio divino para asegurar la fe.'} },
  { id:'x47', x:1920, y:440, cat:'iglesia', title:'Oración según voluntad', ref:'1 Jn 5:14-15', verses:[{ref:'1 Jn 5:14',text:'Y esta es la confianza que tenemos en él, que si pedimos alguna cosa conforme a su voluntad, él nos oye.'},{ref:'Sal 145:19',text:'Cumplirá el deseo de los que le temen; oirá asimismo el clamor de ellos, y los salvará.'},{ref:'Jn 15:7',text:'Si permanecéis en mí, y mis palabras permanecen en vosotros, pedid todo lo que queréis, y os será hecho.'}], comment:{author:'Síntesis basada en John Stott · The Letters of John (TNTC)',text:'La oración eficaz se mueve en el campo de la voluntad divina, no del capricho humano. La confianza (parrhesia) es hijas del alineamiento con Dios. La petición conforme a la voluntad se cumple necesariamente: orar es descubrir lo que Dios quiere y pedirlo. La oración no cambia a Dios, conforma al creyente al designio divino.'} },
  { id:'x48', x:2150, y:440, cat:'iglesia', title:'Oración por hermano que peca', ref:'1 Jn 5:16-17', verses:[{ref:'1 Jn 5:16',text:'Si alguno viere a su hermano cometer pecado que no sea de muerte, pedirá, y Dios le dará vida; esto es para los que cometen pecado que no sea de muerte. Hay pecado de muerte, por el cual no digo que se pida.'},{ref:'Job 42:8',text:'Y después de que me haya bendecido, haré que no os afrente; porque no habéis hablado de mí con rectitud, como mi siervo Job.'},{ref:'Stg 5:15-16',text:'Y la oración de fe salvará al enfermo, y el Señor lo levantará; y si hubiere cometido pecados, le serán perdonados. Confesad vuestras ofensas unos a otros, y orad unos por otros, para que seáis sanados.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)',text:'El "pecado de muerte" ha sido leído como pecado escatológico definitivo (blasfemia contra el Espíritu, apostasía) que lleva a la muerte espiritual irremediable. La intercesión por el hermano caído es ministerio eclesial, pero reconoce el límite del endurecimiento final. La oración es pastoral: no todo se resuelve en esta vida.'} },
  { id:'x49', x:1920, y:560, cat:'cristo', title:'Sabemos: oíd, guardad, de Dios', ref:'1 Jn 5:18-19', verses:[{ref:'1 Jn 5:18',text:'Sabemos que todo aquel que ha nacido de Dios, no practica el pecado, pues Aquel que fue engendrado por Dios le guarda, y el maligno no le toca.'},{ref:'Sal 121:7',text:'Jehová te guardará de todo mal; él guardará tu alma.'},{ref:'Jn 17:15',text:'No ruego que los quites del mundo, sino que los guardes del mal.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'Las tres certezas ("sabemos") cierran el cuerpo de la carta: el creyente no vive en pecado (v.18), pertenece a Dios y no al maligno (v.19), el Hijo ha venido y dado entendimiento (v.20). La guarda divina es activa: el maligno "no toca" al creyente. La seguridad cristiana no es pasiva sino custodiada por el Hijo de Dios.'} },
  { id:'x50', x:2150, y:560, cat:'cristo', title:'Entendimiento verdadero', ref:'1 Jn 5:20', verses:[{ref:'1 Jn 5:20',text:'Pero sabemos que el Hijo de Dios ha venido, y nos ha dado entendimiento para conocer al que es verdadero; y estamos en el verdadero, en su Hijo Jesucristo. Este es el verdadero Dios, y la vida eterna.'},{ref:'Jr 9:24',text:'Mas alábese en esto el que se hubiere de alabar: en entenderme y conocerme, que yo soy Jehová, que hago misericordia, juicio y justicia en la tierra; porque estas cosas quiero, dice Jehová.'},{ref:'Jn 17:3',text:'Y esta es la vida eterna: que te conozcan a ti, el único Dios verdadero, y a Jesucristo, a quien has enviado.'},{ref:'Jeremías 9:24',text:'«Alábese en esto: en entenderme y conocerme»: conocer al verdadero Dios (Jr 9:24).'}], comment:{author:'Síntesis basada en D.A. Carson · The Gospel According to John',text:'La cristología alta culmina: Jesucristo es "el verdadero Dios y la vida eterna". El Hijo da entendimiento (dianoia) para conocer al Padre. La vida eterna se define como conocimiento relacional del Padre en el Hijo. Carson subraya que esta declaración es la cima del testimonio apostólico: en Cristo, lo invisible se vuelve conocido y lo eterno se hace presente.'} },
];

const CONNECTIONS = [
  ['x1','x2'],
  ['x2','x3'],
  ['x3','x4'],
  ['x4','x5'],
  ['x5','x6'],
  ['x6','x7'],
  ['x7','x8'],
  ['x8','x9'],
  ['x9','x10'],
  ['x11','x12'],
  ['x12','x13'],
  ['x13','x14'],
  ['x14','x15'],
  ['x15','x16'],
  ['x16','x17'],
  ['x17','x18'],
  ['x18','x19'],
  ['x19','x20'],
  ['x21','x22'],
  ['x22','x23'],
  ['x23','x24'],
  ['x24','x25'],
  ['x25','x26'],
  ['x26','x27'],
  ['x27','x28'],
  ['x28','x29'],
  ['x29','x30'],
  ['x31','x32'],
  ['x32','x33'],
  ['x33','x34'],
  ['x34','x35'],
  ['x35','x36'],
  ['x36','x37'],
  ['x37','x38'],
  ['x38','x39'],
  ['x39','x40'],
  ['x41','x42'],
  ['x42','x43'],
  ['x43','x44'],
  ['x44','x45'],
  ['x45','x46'],
  ['x46','x47'],
  ['x47','x48'],
  ['x48','x49'],
  ['x49','x50'],
  ['x10','x11'],
  ['x20','x21'],
  ['x30','x31'],
  ['x40','x41'],
];

const CLUSTERS = [
  [
    0,
    "LUZ, CONFESIÓN Y COMUNIÓN · 1 Jn 1:1-2:14",
    "Luz, confesión y comunión",
    "1 Jn 1:1-2:14",
    "verbo de vida tocado, comunión con el Padre y el Hijo, Dios es luz, caminar en tinieblas, sangre que limpia, confesión del pecado, abogado y propiciación, mandamientos, mandamiento viejo y nuevo, hijos padres jóvenes, odio al hermano"
  ],
  [
    1,
    "MUNDO, ANTICRISTO Y UNCIÓN · 1 Jn 2:15-27",
    "Mundo, anticristo y unción",
    "1 Jn 2:15-27",
    "no amar al mundo, concupiscencia de la carne, concupiscencia de los ojos, soberbia de la vida, el mundo pasa, última hora, anticristo, salieron de nosotros, unción del Santo, negar al Hijo y al Padre, permanecer, promesa de vida, la unción enseña"
  ],
  [
    2,
    "HIJOS DE DIOS Y AMOR · 1 Jn 2:28-4:6",
    "Hijos de Dios y amor",
    "1 Jn 2:28-4:6",
    "permanecer para no avergonzarse, hijos de Dios, seremos semejantes a él, pureza de esperanza, pecado es anomia, Cristo quita el pecado, no puede pecar, amor fraternal, Caín como contraste, odio es muerte, amor en verdad y obra, probar los espíritus, Jesús venido en carne"
  ],
  [
    3,
    "DIOS ES AMOR · 1 Jn 4:7-21",
    "Dios es amor",
    "1 Jn 4:7-21",
    "amémonos unos a otros, amor es de Dios, no amar es no conocer a Dios, Dios envió a su Hijo, propiciación, amor perfecto echa fuera temor, si nos amamos Dios permanece, testimonio del Espíritu, confesión y morada, día del juicio con confianza, no amar al hermano es mentira"
  ],
  [
    4,
    "FE VENCEDORA Y SEGURIDAD · 1 Jn 5:1-21",
    "Fe vencedora y seguridad",
    "1 Jn 5:1-21",
    "el que cree nace de Dios, fe vence al mundo, testimonio del agua y la sangre, tres que dan testimonio, testimonio de Dios mayor, vida en el Hijo, saber que tenéis vida eterna, oración según voluntad, oración por el hermano que peca, sabemos que somos de Dios, entendimiento verdadero, guardaos de ídolos"
  ]
];

const INTRO = {
  "title": "1 Juan",
  "subtitle": "Estructura del mapa · 5 grupos temáticos",
  "summary": "1 Juan es la carta universal del anciano Juan a las iglesias de Asia Menor, escrita desde Éfeso ca. 85-95 d.C. Combate la cristología docética y la presunción gnóstica de los \"perfectos\" que rompían la comunión. Tres afirmaciones suyas condensan la teología del libro: \"Dios es luz\" (1:5), \"Dios es amor\" (4:8, 16) y \"éste es el verdadero Dios y la vida eterna\" (5:20). El apóstol escribe para que \"sepáis que tenéis vida eterna\" (5:13). Temas: luz frente a tinieblas, confesión y comunión, abogado y propiciación, mundo y anticristo, unción del Santo, hijos de Dios y semejanza con Cristo, amor fraternal como prueba del nuevo nacimiento, amor perfecto que echa fuera el temor, fe vencedora, seguridad de la salvación, oración según voluntad, guardarse de ídolos. La carta es un manual de pruebas del nuevo nacimiento: doctrinales (confesar a Jesús encarnado), morales (no practicar el pecado) y sociales (amar al hermano).",
  "why_order": "El orden sigue el flujo de la carta. (1) El prólogo y la comunión en la luz: el Verbo tocado, comunión con el Padre y el Hijo, \"Dios es luz\", caminar en tinieblas o luz, confesión del pecado, abogado y propiciación, el mandamiento viejo y nuevo, hijos/padres/jóvenes (1:1-2:14). (2) El mundo, el anticristo y la unción: no amar al mundo, las tres concupiscencias, el mundo pasa, la última hora y los anticristos, salieron de nosotros, la unción del Santo, negar al Hijo, permanecer en la verdad, la unción enseña (2:15-27). (3) Los hijos de Dios y el amor: permanecer para no avergonzarse, \"mirad cuál amor\", seremos semejantes a él, pureza de esperanza, pecado como anomia, Cristo quita el pecado, no puede pecar, amor fraternal, Caín como contraste, odio es muerte, probar los espíritus (2:28-4:6). (4) Dios es amor: amémonos unos a otros, Dios envió a su Hijo en propiciación, quien no ama no conoce a Dios, si nos amamos Dios permanece, testimonio del Espíritu, confesión y morada, día del juicio con confianza, el amor perfecto echa fuera el temor, amemos porque él nos amó primero, no amar al hermano es mentira (4:7-21). (5) La fe vencedora y la seguridad: el que cree es nacido de Dios, la fe vence al mundo, testimonio del agua y la sangre, testimonio de Dios mayor, vida en el Hijo, \"saber que tenéis vida eterna\", oración según voluntad, oración por el hermano que peca, \"sabemos\" tres veces, entendimiento verdadero, guardaos de ídolos (5:1-21)."
};

const VERSIONS = {
  "1jn-1:5": {
    "rvr1960": "Este es el mensaje que hemos oído de él, y os anunciamos: Dios es luz, y no hay ningunas tinieblas en él.",
    "nvi": "Este es el mensaje que hemos oído de él y que les anunciamos: Dios es luz y en él no hay ninguna oscuridad.",
    "lbla": "Y este es el mensaje que hemos oído de Él y que te anunciamos: Dios es luz, y en Él no hay tiniebla alguna.",
    "note": "La RVR 'Dios es luz' traduce literalmente 'ho theos phōs estin' (sin artículo antes de phōs, predicado cualitativo). NVI 'oscuridad' por 'tinieblas' adapta al castellano moderno. La triple negación 'ouk estin oudemia' (no hay ninguna) es unificada en las tres versiones. La afirmación ontológica funda la ética: si Dios es puramente luz, la comunión con él exige caminar en luz."
  },
  "1jn-1:9": {
    "rvr1960": "Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad.",
    "nvi": "Si confesamos nuestros pecados, Dios, que es fiel y justo, nos los perdonará, y nos limpiará de toda maldad.",
    "lbla": "Si confesamos nuestros pecados, Él es fiel y justo para perdonarnos los pecados y limpiarnos de toda maldad.",
    "note": "Las tres versiones son casi idénticas. La RVR 'fiel y justo' traduce 'pistos kai dikaios' unido a 'él' (Cristo según el contexto anterior de 2:1, o Dios Padre). NVI explicita 'Dios, que es fiel y justo'. 'Katharisē' (limpie) es aoristo subjuntivo con 'hina' omitido: las versiones lo unifican en 'limpiará/limpiarnos'. La fidelidad y la justicia divinas son fundamento del perdón, no la dignidad humana."
  },
  "1jn-2:15-17": {
    "rvr1960": "No améis al mundo, ni las cosas que están en el mundo. Si alguno ama al mundo, el amor del Padre no está en él. Porque todo lo que hay en el mundo, los deseos de la carne, los deseos de los ojos, y la vanagloria de la vida, no proviene del Padre, sino del mundo. Y el mundo pasa, y sus deseos; pero el que hace la voluntad de Dios permanece para siempre.",
    "nvi": "No amen al mundo ni nada de lo que hay en él. Si alguien ama al mundo, no tiene el amor del Padre. Porque nada de lo que hay en el mundo —los malos deseos del cuerpo, la codicia de los ojos, y la vanidad de la vida— proviene del Padre, sino del mundo. El mundo y sus pasiones van desapareciendo, pero el que hace la voluntad de Dios permanece para siempre.",
    "lbla": "No améis al mundo ni las cosas que están en el mundo. Si alguno ama al mundo, el amor del Padre no está en él. Porque todo lo que hay en el mundo, la pasión de la carne y la pasión de los ojos y la jactancia de la vida, no proviene del Padre, sino del mundo. Y el mundo pasa, y también sus pasiones, pero el que hace la voluntad de Dios permanece para siempre.",
    "note": "RVR 'deseos de la carne' vs NVI 'malos deseos del cuerpo' vs LBLA 'pasión de la carne': el griego 'epithymia tēs sarkos' admite varias traducciones. RVR/LBLA 'vanagloria/jactancia de la vida' traducen 'alazoneia tou biou'; NVI 'vanidad de la vida'. 'Paragetai' (pasa) es presente: el mundo se desvanece ya. RVR/LBLA 'permanece para siempre' vs NVI 'permanece para siempre' unifican 'menei eis ton aiōna'."
  },
  "1jn-3:1": {
    "rvr1960": "Mirad cuál amor nos ha dado el Padre, para que seamos llamados hijos de Dios; por esto el mundo no nos conoce, porque no le conoció a él.",
    "nvi": "Fíjense qué gran amor nos ha dado el Padre, para que se nos llame hijos de Dios! ¡Y esto somos! Por eso el mundo no nos reconoce, porque no lo reconoció a él.",
    "lbla": "Mirad cuán gran amor nos ha otorgado el Padre, para que seamos llamados hijos de Dios; y eso somos. Por esto el mundo no nos conoce, porque no le conoció a Él.",
    "note": "RVR 'Mirad cuál amor' vs NVI 'Fíjense qué gran amor' vs LBLA 'Mirad cuán gran amor': el griego 'idete potapēn agapēn' es exclamativo de magnitud. NVI y LBLA explicitan '¡y esto somos!' (kai esmen) omitido en RVR1960. RVR 'no le conoció' vs NVI 'no lo reconoció' traducen 'ouk egnō' (aoristo: no conoció en el pasado). La filiación es título y realidad ontológica."
  },
  "1jn-3:16": {
    "rvr1960": "En esto conocemos el amor, en que él puso su vida por nosotros; también nosotros debemos poner nuestras vidas por los hermanos.",
    "nvi": "En esto conocimos lo que es el amor: en que Jesucristo entregó su vida por nosotros. Así también nosotros debemos entregar la vida por nuestros hermanos.",
    "lbla": "En esto conocemos el amor, en que Él puso su vida por nosotros; también nosotros debemos poner nuestras vidas por los hermanos.",
    "note": "RVR 'él puso' traduce 'ekeinos ethēken' (aquel puso), sin explicitar 'Cristo'. NVI explicita 'Jesucristo entregó'. LBLA mantiene 'Él puso' como RVR. 'Psychē' (vida/alma) es unificada en 'vida' por las tres versiones. 'Opheilomen' (debemos) indica obligación ética derivada del indicativo de la cruz: el amor de Cristo crea el deber del amor fraternal."
  },
  "1jn-4:7-8": {
    "rvr1960": "Amados, amémonos unos a otros, porque el amor es de Dios. Todo aquel que ama, es nacido de Dios, y conoce a Dios. El que no ama, no ha conocido a Dios; porque Dios es amor.",
    "nvi": "Queridos hermanos, amémonos los unos a los otros, porque el amor viene de Dios. Todo el que ama ha nacido de él y lo conoce. Pero el que no ama no conoce a Dios, porque Dios es amor.",
    "lbla": "Amados, amémonos unos a otros, porque el amor es de Dios; todo el que ama es nacido de Dios y conoce a Dios. El que no ama no conoce a Dios, porque Dios es amor.",
    "note": "RVR 'amémonos unos a otros' vs NVI 'amémonos los unos a los otros' (paráfrasis). 'Pas ho agapōn' (todo el que ama) es unificado. NVI 'ha nacido de él' explicita el pronombre; RVR/LBLA 'nacido de Dios'. La doble afirmación 'Dios es amor' (repetida en v.8 y v.16) es la segunda gran declaración ontológica de la carta. Conocer a Dios y amar son inseparables."
  },
  "1jn-4:18": {
    "rvr1960": "En el amor no hay temor, sino que el perfecto amor echa fuera el temor; porque el temor requiere castigo. De donde el que teme, no ha sido perfeccionado en el amor.",
    "nvi": "En el amor no hay temor, sino que el perfecto amor expulsa el temor, porque el temor supone castigo. El que teme no ha sido perfeccionado en el amor.",
    "lbla": "En el amor no hay temor, sino que el perfecto amor echa fuera el temor, porque el temor involucra castigo, y el que teme no es hecho perfecto en el amor.",
    "note": "RVR 'requiere castigo' vs NVI 'supone castigo' vs LBLA 'involucra castigo': el griego 'ho phobos kolasin echei' es literalmente 'el temor tiene castigo'. 'Exō ballei' (echa fuera) es unificado en 'echa/expulsa'. LBLA 'es hecho perfecto' (pasivo) vs RVR/NVI 'ha sido perfeccionado' (perfecto): el griego 'ou teteleiōtai' es perfecto pasivo. El temor servil ante el castigo es incompatible con el amor filial."
  },
  "1jn-5:13": {
    "rvr1960": "Estas cosas os he escrito a vosotros que creéis en el nombre del Hijo de Dios, para que sepáis que tenéis vida eterna.",
    "nvi": "Les escribo estas cosas a ustedes que creen en el nombre del Hijo de Dios, para que sepan que tienen vida eterna.",
    "lbla": "Estas cosas os he escrito a vosotros que creéis en el nombre del Hijo de Dios, para que sepáis que tenéis vida eterna.",
    "note": "Las tres versiones son prácticamente idénticas. 'Tauta egrapsa hymin' (estas cosas os he escrito) es unificado. 'Hina eidēte' (para que sepáis) traduce el perfecto subjuntivo de 'oida' (saber por experiencia). La vida eterna es posesión presente ('tenéis', 'echete'), no sólo futura. La seguridad de salvación es propósito explícito de la carta: el creyente puede saber que tiene vida eterna."
  },
  "1jn-5:20": {
    "rvr1960": "Pero sabemos que el Hijo de Dios ha venido, y nos ha dado entendimiento para conocer al que es verdadero; y estamos en el verdadero, en su Hijo Jesucristo. Este es el verdadero Dios, y la vida eterna.",
    "nvi": "También sabemos que el Hijo de Dios ha venido y nos ha dado entendimiento para que conozcamos al Dios verdadero. Estamos unidos a ese Dios verdadero por medio de su Hijo Jesucristo. Él es el Dios verdadero y la vida eterna.",
    "lbla": "Y sabemos que el Hijo de Dios ha venido y nos ha dado entendimiento a fin de que conozcamos al que es verdadero; y estamos en aquel que es verdadero, en su Hijo Jesucristo. Este es el verdadero Dios y la vida eterna.",
    "note": "RVR 'al que es verdadero' vs NVI 'al Dios verdadero' (explicita 'theos'). 'Dianoian' (entendimiento) es unificado. NVI 'estamos unidos a ese Dios verdadero' parafrasea 'esmen en tō alēthinō' (estamos en el verdadero). La frase 'houtos estin ho alēthinos theos' (éste es el verdadero Dios) es leída de Cristo por los Padres: cumbre cristológica. La identificación Cristo = verdadero Dios = vida eterna corona la carta."
  }
};

const ORIGINAL_TEXTS = {
  "1jn-1:1": {
    "greek": "Ὃ ἦν ἀπ’ ἀρχῆς, ὃ ἀκηκόαμεν, ὃ ἑωράκαμεν τοῖς ὀφθαλμοῖς ἡμῶν, ὃ ἐθεασάμεθα καὶ αἱ χεῖρες ἡμῶν ἐψηλάφησαν, περὶ τοῦ λόγου τῆς ζωῆς",
    "translit": "Ho ēn ap’ archēs, ho akēkoamen, ho heōrakamen tois ophthalmois hēmōn, ho etheasametha kai hai cheires hēmōn epsēlaphēsan, peri tou logou tēs zōēs",
    "interlinear": [
      {
        "greek": "Ὃ ἦν ἀπ’ ἀρχῆς",
        "translit": "Ho ēn ap’ archēs",
        "gloss": "Lo que era desde el principio",
        "parse": "pronombre relativo + imperfecto + preposición + genitivo (archē = principio)"
      },
      {
        "greek": "ὃ ἀκηκόαμεν",
        "translit": "ho akēkoamen",
        "gloss": "lo que hemos oído",
        "parse": "relativo + perfecto activo indicativo (akouō = oír)"
      },
      {
        "greek": "ὃ ἑωράκαμεν",
        "translit": "ho heōrakamen",
        "gloss": "lo que hemos visto",
        "parse": "relativo + perfecto activo (horaō = ver)"
      },
      {
        "greek": "τοῖς ὀφθαλμοῖς ἡμῶν",
        "translit": "tois ophthalmois hēmōn",
        "gloss": "con nuestros ojos",
        "parse": "artículo + dativo + posesivo (ophthalmos = ojo)"
      },
      {
        "greek": "ὃ ἐθεασάμεθα",
        "translit": "ho etheasametha",
        "gloss": "lo que contemplamos",
        "parse": "relativo + aoristo medio indicativo (theaomai = contemplar)"
      },
      {
        "greek": "αἱ χεῖρες ἡμῶν ἐψηλάφησαν",
        "translit": "hai cheires hēmōn epsēlaphēsan",
        "gloss": "(lo que) nuestras manos palparon",
        "parse": "artículo + nominativo + posesivo + aoristo activo (psēlaphaō = tocar, palpar)"
      },
      {
        "greek": "περὶ τοῦ λόγου τῆς ζωῆς",
        "translit": "peri tou logou tēs zōēs",
        "gloss": "tocante al Verbo de vida",
        "parse": "preposición + genitivo + genitivo (logos, zōē)"
      }
    ],
    "note": "El prólogo recurre a los sentidos para fundar el testimonio apostólico en la materialidad del Verbo encarnado. El perfecto 'akēkoamen-heōrakamen' indica acción pasada con efecto presente: el testimonio permanece. 'Psēlaphēsan' (palpar, tantear) aparece también en Lc 24:39 (cuerpo resucitado). Contra el docetismo, Juan insiste: la vida eterna se dejó tocar."
  },
  "1jn-1:5": {
    "greek": "καὶ ἔστιν αὕτη ἡ ἀγγελία ἣν ἀκηκόαμεν ἀπ’ αὐτοῦ καὶ ἀναγγέλλομεν ὑμῖν, ὅτι ὁ θεὸς φῶς ἐστίν καὶ σκοτία ἐν αὐτῷ οὐκ ἔστιν οὐδεμία",
    "translit": "kai estin hautē hē angelia hēn akēkoamen ap’ autou kai anangellomen hymin, hoti ho theos phōs estin kai skotia en autō ouk estin oudemia",
    "interlinear": [
      {
        "greek": "ἔστιν αὕτη ἡ ἀγγελία",
        "translit": "estin hautē hē angelia",
        "gloss": "éste es el mensaje",
        "parse": "presente + demostrativo + artículo + nominativo (angelia = mensaje)"
      },
      {
        "greek": "ἣν ἀκηκόαμεν ἀπ’ αὐτοῦ",
        "translit": "hēn akēkoamen ap’ autou",
        "gloss": "que hemos oído de él",
        "parse": "relativo + perfecto activo + preposición + genitivo"
      },
      {
        "greek": "καὶ ἀναγγέλλομεν ὑμῖν",
        "translit": "kai anangellomen hymin",
        "gloss": "y os anunciamos",
        "parse": "presente activo + dativo (anangellō = anunciar)"
      },
      {
        "greek": "ὁ θεὸς φῶς ἐστίν",
        "translit": "ho theos phōs estin",
        "gloss": "Dios es luz",
        "parse": "artículo + nominativo + nominativo + presente (phōs = luz, sin artículo: predicado)"
      },
      {
        "greek": "σκοτία ἐν αὐτῷ οὐκ ἔστιν οὐδεμία",
        "translit": "skotia en autō ouk estin oudemia",
        "gloss": "tinieblas en él no hay ninguna",
        "parse": "nominativo + preposición + dativo + negación + presente + adjetivo (skotia = tinieblas, oudemia = ninguna)"
      }
    ],
    "note": "Primera de las tres grandes afirmaciones ontológicas de la carta (cf. 4:8 'Dios es amor'; 5:20 'Dios es verdadero'). 'Phōs' sin artículo es predicado cualitativo: Dios es puramente luz. 'Oudemia' refuerza con doble negación la absoluta ausencia de tiniebla en Dios. La metafísica moral juanina excluye todo dualismo práctico."
  },
  "1jn-1:9": {
    "greek": "ἐὰν ὁμολογῶμεν τὰς ἁμαρτίας ἡμῶν, πιστός ἐστιν καὶ δίκαιος, ἵνα ἀφῇ ἡμῖν τὰς ἁμαρτίας καὶ καθαρίσῃ ἡμᾶς ἀπὸ πάσης ἀδικίας",
    "translit": "ean homologōmen tas hamartias hēmōn, pistos estin kai dikaios, hina aphē hēmin tas hamartias kai katharisē hēmas apo pasēs adikias",
    "interlinear": [
      {
        "greek": "ἐὰν ὁμολογῶμεν",
        "translit": "ean homologōmen",
        "gloss": "si confesamos",
        "parse": "condicional + presente subjuntivo activo (homologeō = confesar, decir lo mismo)"
      },
      {
        "greek": "τὰς ἁμαρτίας ἡμῶν",
        "translit": "tas hamartias hēmōn",
        "gloss": "nuestros pecados",
        "parse": "artículo + acusativo + posesivo (hamartia = pecado)"
      },
      {
        "greek": "πιστός ἐστιν καὶ δίκαιος",
        "translit": "pistos estin kai dikaios",
        "gloss": "fiel es y justo (él)",
        "parse": "nominativo + presente + conjunción + nominativo (pistos = fiel, dikaios = justo)"
      },
      {
        "greek": "ἵνα ἀφῇ ἡμῖν τὰς ἁμαρτίας",
        "translit": "hina aphē hēmin tas hamartias",
        "gloss": "para que perdone nuestros pecados",
        "parse": "conjunción + aoristo subjuntivo activo + dativo + acusativo (aphiēmi = perdonar, dejar)"
      },
      {
        "greek": "καὶ καθαρίσῃ ἡμᾶς ἀπὸ πάσης ἀδικίας",
        "translit": "kai katharisē hēmas apo pasēs adikias",
        "gloss": "y nos limpie de toda maldad",
        "parse": "conjunción + aoristo subjuntivo + acusativo + preposición + genitivo (katharizō = limpiar, adikia = injusticia)"
      }
    ],
    "note": "La fidelidad y la justicia de Dios son fundamento del perdón. 'Homologeō' (decir lo mismo) implica acordar con Dios sobre el diagnóstico del pecado. La limpieza va más allá del perdón: 'katharizō' purifica la contaminación residual. El subjuntivo con 'hina' expresa propósito: Dios perdona para restaurar al caído."
  },
  "1jn-2:1-2": {
    "greek": "τεκνία μου, ταῦτα γράφω ὑμῖν ἵνα μὴ ἁμάρτητε. καὶ ἐάν τις ἁμάρτῃ, παράκλητον ἔχομεν πρὸς τὸν πατέρα Ἰησοῦν Χριστὸν δίκαιον· καὶ αὐτὸς ἱλασμός ἐστιν περὶ τῶν ἁμαρτιῶν ἡμῶν, οὐ περὶ τῶν ἡμετέρων δὲ μόνον ἀλλὰ καὶ περὶ ὅλου τοῦ κόσμου",
    "translit": "teknia mou, tauta graphō hymin hina mē hamartēte. kai ean tis hamartē, paraklēton echomen pros ton patera Iēsoun Christon dikaion; kai autos hilasmos estin peri tōn hamartiōn hēmōn, ou peri tōn hēmeterōn de monon alla kai peri holou tou kosmou",
    "interlinear": [
      {
        "greek": "τεκνία μου",
        "translit": "teknia mou",
        "gloss": "hijitos míos",
        "parse": "nominativo vocativo + posesivo (teknion = hijito, diminutivo)"
      },
      {
        "greek": "ἵνα μὴ ἁμάρτητε",
        "translit": "hina mē hamartēte",
        "gloss": "para que no pequéis",
        "parse": "conjunción + negación + aoristo subjuntivo (hamartanō = pecar)"
      },
      {
        "greek": "ἐάν τις ἁμάρτῃ",
        "translit": "ean tis hamartē",
        "gloss": "si alguno peca",
        "parse": "condicional + indefinido + aoristo subjuntivo"
      },
      {
        "greek": "παράκλητον ἔχομεν",
        "translit": "paraklēton echomen",
        "gloss": "abogado tenemos",
        "parse": "acusativo + presente indicativo (paraklētos = abogado, consolador)"
      },
      {
        "greek": "πρὸς τὸν πατέρα",
        "translit": "pros ton patera",
        "gloss": "para con el Padre",
        "parse": "preposición + acusativo (patēr = padre)"
      },
      {
        "greek": "Ἰησοῦν Χριστὸν δίκαιον",
        "translit": "Iēsoun Christon dikaion",
        "gloss": "Jesucristo el justo",
        "parse": "acusativo + acusativo + adjetivo (dikaios = justo)"
      },
      {
        "greek": "ἱλασμός ἐστιν",
        "translit": "hilasmos estin",
        "gloss": "(él es) propiciación",
        "parse": "nominativo + presente (hilasmos = propiciación, medio de expiación)"
      },
      {
        "greek": "περὶ ὅλου τοῦ κόσμου",
        "translit": "peri holou tou kosmou",
        "gloss": "por todo el mundo",
        "parse": "preposición + genitivo + genitivo (holos = todo, kosmos = mundo)"
      }
    ],
    "note": "'Paraklētos' es el abogado defensor (cf. Jn 14:16 para el Espíritu). 'Hilasmos' (hapax en el NT con este sentido) es el medio por el cual el amor divino permanece justo al perdonar. La suficiencia es universal ('holou tou kosmou'), pero la apropiación es particular. La fórmula anticipa la reforma: sólo Cristo es propiciación válida ante el Padre."
  },
  "1jn-2:15-17": {
    "greek": "Μὴ ἀγαπᾶτε τὸν κόσμον μηδὲ τὰ ἐν τῷ κόσμῳ. ἐάν τις ἀγαπᾷ τὸν κόσμον, οὐκ ἔστιν ἡ ἀγάπη τοῦ πατρὸς ἐν αὐτῷ· ὅτι πᾶν τὸ ἐν τῷ κόσμῳ, ἡ ἐπιθυμία τῆς σαρκὸς καὶ ἡ ἐπιθυμία τῶν ὀφθαλμῶν καὶ ἡ ἀλαζονεία τοῦ βίου, οὐκ ἔστιν ἐκ τοῦ πατρὸς ἀλλὰ ἐκ τοῦ κόσμου ἐστίν. καὶ ὁ κόσμος παράγεται καὶ ἡ ἐπιθυμία αὐτοῦ, ὁ δὲ ποιῶν τὸ θέλημα τοῦ θεοῦ μένει εἰς τὸν αἰῶνα",
    "translit": "Mē agapate ton kosmon mēde ta en tō kosmō. ean tis agapa ton kosmon, ouk estin hē agapē tou patros en autō; hoti pan to en tō kosmō, hē epithymia tēs sarkos kai hē epithymia tōn ophthalmōn kai hē alazoneia tou biou, ouk estin ek tou patros alla ek tou kosmou estin. kai ho kosmos paragetai kai hē epithymia autou, ho de poiōn to thelēma tou theou menei eis ton aiōna",
    "interlinear": [
      {
        "greek": "Μὴ ἀγαπᾶτε τὸν κόσμον",
        "translit": "Mē agapate ton kosmon",
        "gloss": "No améis al mundo",
        "parse": "negación + presente imperativo + acusativo (agapaō, kosmos)"
      },
      {
        "greek": "ἐάν τις ἀγαπᾷ",
        "translit": "ean tis agapa",
        "gloss": "si alguno ama",
        "parse": "condicional + indefinido + presente subjuntivo"
      },
      {
        "greek": "ἡ ἀγάπη τοῦ πατρὸς",
        "translit": "hē agapē tou patros",
        "gloss": "el amor del Padre",
        "parse": "artículo + nominativo + genitivo (agapē, patēr)"
      },
      {
        "greek": "ἡ ἐπιθυμία τῆς σαρκὸς",
        "translit": "hē epithymia tēs sarkos",
        "gloss": "los deseos de la carne",
        "parse": "artículo + nominativo + genitivo (epithymia = deseo, sarx = carne)"
      },
      {
        "greek": "ἡ ἐπιθυμία τῶν ὀφθαλμῶν",
        "translit": "hē epithymia tōn ophthalmōn",
        "gloss": "los deseos de los ojos",
        "parse": "artículo + nominativo + genitivo plural"
      },
      {
        "greek": "ἡ ἀλαζονεία τοῦ βίου",
        "translit": "hē alazoneia tou biou",
        "gloss": "la vanagloria de la vida",
        "parse": "artículo + nominativo + genitivo (alazoneia = jactancia, bios = vida/bienes)"
      },
      {
        "greek": "ὁ κόσμος παράγεται",
        "translit": "ho kosmos paragetai",
        "gloss": "el mundo pasa",
        "parse": "artículo + nominativo + presente pasivo (paragomai = pasar, desvanecer)"
      },
      {
        "greek": "ὁ ποιῶν τὸ θέλημα τοῦ θεοῦ",
        "translit": "ho poiōn to thelēma tou theou",
        "gloss": "el que hace la voluntad de Dios",
        "parse": "artículo + participio presente + acusativo + genitivo (poieō, thelēma, theos)"
      },
      {
        "greek": "μένει εἰς τὸν αἰῶνα",
        "translit": "menei eis ton aiōna",
        "gloss": "permanece para siempre",
        "parse": "presente activo + preposición + acusativo (menō, aiōn)"
      }
    ],
    "note": "Las tres concupiscencias (carne, ojos, soberbia de la vida) recapitulan las tres tentaciones de Eva (Gn 3:6) y de Cristo (Mt 4). 'Alazoneia tou biou' es la jactancia del estatus y la posesión. 'Paragetai' (presente pasivo) indica que el mundo se desvanece ya. El contraste entre 'paragetai' y 'menei' es escatológico: lo que se hace en obediencia permanece."
  },
  "1jn-2:27": {
    "greek": "καὶ ὑμεῖς, τὸ χρῖσμα ὃ ἐλάβετε ἀπ’ αὐτοῦ μένει ἐν ὑμῖν, καὶ οὐ χρείαν ἔχετε ἵνα τις διδάσκῃ ὑμᾶς· ἀλλ’ ὡς τὸ αὐτοῦ χρῖσμα διδάσκει ὑμᾶς περὶ πάντων, καὶ ἀληθές ἐστιν καὶ οὐκ ἔστιν ψεῦδος, καὶ καθὼς ἐδίδαξεν ὑμᾶς, μένετε ἐν αὐτῷ",
    "translit": "kai hymeis, to chrisma ho elabete ap’ autou menei en hymin, kai ou chreian echete hina tis didaskē hymas; all’ hōs to autou chrisma didaskei hymas peri pantōn, kai alēthes estin kai ouk estin pseudos, kai kathōs edidaxen hymas, menete en autō",
    "interlinear": [
      {
        "greek": "τὸ χρῖσμα ὃ ἐλάβετε",
        "translit": "to chrisma ho elabete",
        "gloss": "la unción que recibisteis",
        "parse": "artículo + nominativo + relativo + aoristo activo (chrisma = unción, aceite de unción)"
      },
      {
        "greek": "μένει ἐν ὑμῖν",
        "translit": "menei en hymin",
        "gloss": "permanece en vosotros",
        "parse": "presente activo + preposición + dativo (menō)"
      },
      {
        "greek": "οὐ χρείαν ἔχετε ἵνα τις διδάσκῃ ὑμᾶς",
        "translit": "ou chreian echete hina tis didaskē hymas",
        "gloss": "no tenéis necesidad de que alguien os enseñe",
        "parse": "negación + acusativo + presente + conjunción + indefinido + presente subjuntivo + acusativo (chreia = necesidad, didaskō = enseñar)"
      },
      {
        "greek": "τὸ αὐτοῦ χρῖσμα διδάσκει ὑμᾶς",
        "translit": "to autou chrisma didaskei hymas",
        "gloss": "su unción os enseña",
        "parse": "artículo + genitivo + nominativo + presente + acusativo"
      },
      {
        "greek": "περὶ πάντων",
        "translit": "peri pantōn",
        "gloss": "acerca de todas las cosas",
        "parse": "preposición + genitivo plural (pas = todo)"
      },
      {
        "greek": "ἀληθές ἐστιν καὶ οὐκ ἔστιν ψεῦδος",
        "translit": "alēthes estin kai ouk estin pseudos",
        "gloss": "es verdadero y no es mentira",
        "parse": "nominativo + presente + negación + presente + nominativo (alēthēs, pseudos)"
      },
      {
        "greek": "καθὼς ἐδίδαξεν ὑμᾶς, μένετε ἐν αὐτῷ",
        "translit": "kathōs edidaxen hymas, menete en autō",
        "gloss": "así como os enseñó, permaneced en él",
        "parse": "adverbio comparativo + aoristo + acusativo + presente imperativo + preposición + dativo"
      }
    ],
    "note": "'Chrisma' es la unción del Espíritu (cf. 2:20). La enseñanza interior del Espíritu no suprime el ministerio apostólico (la misma carta es enseñanza apostólica) sino la mediación gnóstica secreta. El cumplimiento de Jr 31:34 ('ya no enseñará ninguno a su prójimo') se realiza en Pentecostés. La subjetividad carismática y la objetividad doctrinal se custodian mutuamente en la unción."
  },
  "1jn-3:1": {
    "greek": "Ἴδετε ποταπὴν ἀγάπην δέδωκεν ἡμῖν ὁ πατὴρ ἵνα τέκνα θεοῦ κληθῶμεν, καὶ ἐσμέν. διὰ τοῦτο ὁ κόσμος οὐ γινώσκει ἡμᾶς ὅτι οὐκ ἔγνω αὐτόν",
    "translit": "Idete potapēn agapēn dedōken hēmin ho patēr hina tekna theou klēthōmen, kai esmen. dia touto ho kosmos ou ginōskei hēmas hoti ouk egnō auton",
    "interlinear": [
      {
        "greek": "Ἴδετε ποταπὴν ἀγάπην",
        "translit": "Idete potapēn agapēn",
        "gloss": "Mirad qué (clase de) amor",
        "parse": "imperativo aoristo + interrogativo/exclamativo + acusativo (potapos = de qué clase, magnitud)"
      },
      {
        "greek": "δέδωκεν ἡμῖν ὁ πατὴρ",
        "translit": "dedōken hēmin ho patēr",
        "gloss": "nos ha dado el Padre",
        "parse": "perfecto activo + dativo + artículo + nominativo (didōmi, patēr)"
      },
      {
        "greek": "ἵνα τέκνα θεοῦ κληθῶμεν",
        "translit": "hina tekna theou klēthōmen",
        "gloss": "para que seamos llamados hijos de Dios",
        "parse": "conjunción + nominativo + genitivo + aoristo subjuntivo pasivo (teknon, theos, kaleō)"
      },
      {
        "greek": "καὶ ἐσμέν",
        "translit": "kai esmen",
        "gloss": "y lo somos",
        "parse": "conjunción + presente indicativo (eimi)"
      },
      {
        "greek": "ὁ κόσμος οὐ γινώσκει ἡμᾶς",
        "translit": "ho kosmos ou ginōskei hēmas",
        "gloss": "el mundo no nos conoce",
        "parse": "artículo + nominativo + negación + presente activo + acusativo (kosmos, ginōskō)"
      },
      {
        "greek": "ὅτι οὐκ ἔγνω αὐτόν",
        "translit": "hoti ouk egnō auton",
        "gloss": "porque no le conoció",
        "parse": "conjunción + negación + aoristo activo + acusativo (ginōskō)"
      }
    ],
    "note": "'Potapēn' expresa asombro extático ante la magnitud del amor. La filiación es doblemente enfática: 'seamos llamados' (título) y 'lo somos' (realidad ontológica). El desconocimiento del mundo es paradójico: no reconoce a los hijos porque no reconoció al Hijo unigénito. La filiación divina es participación en la filiación de Cristo."
  },
  "1jn-3:16": {
    "greek": "ἐν τούτῳ ἐγνώκαμεν τὴν ἀγάπην, ὅτι ἐκεῖνος ὑπὲρ ἡμῶν τὴν ψυχὴν αὐτοῦ ἔθηκεν· καὶ ἡμεῖς ὀφείλομεν ὑπὲρ τῶν ἀδελφῶν τὰς ψυχὰς θεῖναι",
    "translit": "en toutō egnōkamen tēn agapēn, hoti ekeinos hyper hēmōn tēn psychēn autou ethēken; kai hēmeis opheilomen hyper tōn adelfōn tas psychas theinai",
    "interlinear": [
      {
        "greek": "ἐν τούτῳ ἐγνώκαμεν τὴν ἀγάπην",
        "translit": "en toutō egnōkamen tēn agapēn",
        "gloss": "en esto hemos conocido el amor",
        "parse": "preposición + dativo + perfecto activo + acusativo (ginōskō, agapē)"
      },
      {
        "greek": "ὅτι ἐκεῖνος ὑπὲρ ἡμῶν",
        "translit": "hoti ekeinos hyper hēmōn",
        "gloss": "que aquél por nosotros",
        "parse": "conjunción + demostrativo + preposición + genitivo (ekeinos = aquél, hyper = por/en lugar de)"
      },
      {
        "greek": "τὴν ψυχὴν αὐτοῦ ἔθηκεν",
        "translit": "tēn psychēn autou ethēken",
        "gloss": "su vida puso",
        "parse": "artículo + acusativo + genitivo + aoristo activo (psychē = vida/alma, tithēmi = poner)"
      },
      {
        "greek": "ἡμεῖς ὀφείλομεν",
        "translit": "hēmeis opheilomen",
        "gloss": "nosotros debemos",
        "parse": "nominativo + presente indicativo (opheilō = deber, tener obligación)"
      },
      {
        "greek": "ὑπὲρ τῶν ἀδελφῶν τὰς ψυχὰς θεῖναι",
        "translit": "hyper tōn adelfōn tas psychas theinai",
        "gloss": "por los hermanos las vidas poner",
        "parse": "preposición + genitivo + artículo + acusativo + aoristo infinitivo activo (adelphos, psychē, tithēmi)"
      }
    ],
    "note": "El amor se conoce por la cruz: 'ekeinos... ethēken' (aquel puso) define el ágape. 'Hyper' indica sustitución representativa. El deber ('opheilomen') brota del indicativo: lo que Cristo hizo obliga al creyente. El amor fraternal es extensión del amor de la cruz: dar la vida por el hermano, imitación del Señor."
  },
  "1jn-3:23": {
    "greek": "καὶ αὕτη ἐστὶν ἡ ἐντολὴ αὐτοῦ, ἵνα πιστεύσωμεν τῷ ὀνόματι τοῦ υἱοῦ αὐτοῦ Ἰησοῦ Χριστοῦ καὶ ἀγαπῶμεν ἀλλήλους, καθὼς ἔδωκεν ἐντολὴν ἡμῖν",
    "translit": "kai hautē estin hē entolē autou, hina pisteusōmen tō onomati tou huiou autou Iēsou Christou kai agapōmen allēlous, kathōs edōken entolēn hēmin",
    "interlinear": [
      {
        "greek": "αὕτη ἐστὶν ἡ ἐντολὴ αὐτοῦ",
        "translit": "hautē estin hē entolē autou",
        "gloss": "éste es el mandamiento suyo",
        "parse": "demostrativo + presente + artículo + nominativo + genitivo (entolē = mandamiento)"
      },
      {
        "greek": "ἵνα πιστεύσωμεν",
        "translit": "hina pisteusōmen",
        "gloss": "que creamos",
        "parse": "conjunción + aoristo subjuntivo activo (pisteuō = creer)"
      },
      {
        "greek": "τῷ ὀνόματι τοῦ υἱοῦ αὐτοῦ",
        "translit": "tō onomati tou huiou autou",
        "gloss": "en el nombre de su Hijo",
        "parse": "artículo + dativo + genitivo + genitivo (onoma, huios)"
      },
      {
        "greek": "Ἰησοῦ Χριστοῦ",
        "translit": "Iēsou Christou",
        "gloss": "Jesucristo",
        "parse": "genitivo + genitivo"
      },
      {
        "greek": "καὶ ἀγαπῶμεν ἀλλήλους",
        "translit": "kai agapōmen allēlous",
        "gloss": "y nos amemos unos a otros",
        "parse": "conjunción + presente subjuntivo + recíproco acusativo (agapaō, allēlōn = unos a otros)"
      },
      {
        "greek": "καθὼς ἔδωκεν ἐντολὴν ἡμῖν",
        "translit": "kathōs edōken entolēn hēmin",
        "gloss": "como nos dio mandamiento",
        "parse": "comparativo + aoristo activo + acusativo + dativo (didōmi, entolē)"
      }
    ],
    "note": "La unidad del mandamiento cristiano es doble pero indivisible: fe en Cristo y amor al hermano. El singular 'hē entolē' abraza los dos imperativos. Creer y amar no son dos mandamientos yuxtapuestos sino uno solo en dos direcciones. La fe es relacional ('en el nombre') y el amor es recíproco ('unos a otros')."
  },
  "1jn-4:7-8": {
    "greek": "Ἀγαπητοί, ἀγαπῶμεν ἀλλήλους, ὅτι ἡ ἀγάπη ἐκ τοῦ θεοῦ ἐστιν, καὶ πᾶς ὁ ἀγαπῶν ἐκ τοῦ θεοῦ γεγέννηται καὶ γινώσκει τὸν θεόν. ὁ μὴ ἀγαπῶν οὐκ ἔγνω τὸν θεόν, ὅτι ὁ θεὸς ἀγάπη ἐστίν",
    "translit": "Agapētoi, agapōmen allēlous, hoti hē agapē ek tou theou estin, kai pas ho agapōn ek tou theou gegennētai kai ginōskei ton theon. ho mē agapōn ouk egnō ton theon, hoti ho theos agapē estin",
    "interlinear": [
      {
        "greek": "Ἀγαπητοί, ἀγαπῶμεν ἀλλήλους",
        "translit": "Agapētoi, agapōmen allēlous",
        "gloss": "Amados, amémonos unos a otros",
        "parse": "vocativo + presente subjuntivo + recíproco (agapētos = amado, agapaō, allēlōn)"
      },
      {
        "greek": "ἡ ἀγάπη ἐκ τοῦ θεοῦ ἐστιν",
        "translit": "hē agapē ek tou theou estin",
        "gloss": "el amor es de Dios",
        "parse": "artículo + nominativo + preposición + genitivo + presente (agapē, theos, eimi)"
      },
      {
        "greek": "πᾶς ὁ ἀγαπῶν",
        "translit": "pas ho agapōn",
        "gloss": "todo el que ama",
        "parse": "adjetivo + artículo + participio presente (pas, agapaō)"
      },
      {
        "greek": "ἐκ τοῦ θεοῦ γεγέννηται",
        "translit": "ek tou theou gegennētai",
        "gloss": "de Dios ha nacido",
        "parse": "preposición + genitivo + perfecto pasivo (gennaō = engendrar, dar a luz)"
      },
      {
        "greek": "καὶ γινώσκει τὸν θεόν",
        "translit": "kai ginōskei ton theon",
        "gloss": "y conoce a Dios",
        "parse": "conjunción + presente activo + acusativo (ginōskō)"
      },
      {
        "greek": "ὁ μὴ ἀγαπῶν οὐκ ἔγνω τὸν θεόν",
        "translit": "ho mē agapōn ouk egnō ton theon",
        "gloss": "el que no ama no conoció a Dios",
        "parse": "artículo + negación + participio + negación + aoristo activo + acusativo"
      },
      {
        "greek": "ὁ θεὸς ἀγάπη ἐστίν",
        "translit": "ho theos agapē estin",
        "gloss": "Dios es amor",
        "parse": "artículo + nominativo + nominativo + presente (sin artículo: predicado cualitativo)"
      }
    ],
    "note": "Segunda gran afirmación ontológica: 'Dios es amor' (cf. 1:5 'luz'; 5:20 'verdadero'). El ágape define el ser de Dios. El perfecto 'gegennētai' indica nuevo nacimiento con efecto continuo. La secuencia es reveladora: amor → nuevo nacimiento → conocimiento de Dios. El amor no es medio de conocer a Dios sino prueba de que ya se le conoce."
  },
  "1jn-4:8": {
    "greek": "ὁ μὴ ἀγαπῶν οὐκ ἔγνω τὸν θεόν, ὅτι ὁ θεὸς ἀγάπη ἐστίν",
    "translit": "ho mē agapōn ouk egnō ton theon, hoti ho theos agapē estin",
    "interlinear": [
      {
        "greek": "ὁ μὴ ἀγαπῶν",
        "translit": "ho mē agapōn",
        "gloss": "el que no ama",
        "parse": "artículo + negación + participio presente (mē + participio = el que no)"
      },
      {
        "greek": "οὐκ ἔγνω τὸν θεόν",
        "translit": "ouk egnō ton theon",
        "gloss": "no conoció a Dios",
        "parse": "negación + aoristo activo + acusativo (ou + aoristo = negación factual)"
      },
      {
        "greek": "ὁ θεὸς ἀγάπη ἐστίν",
        "translit": "ho theos agapē estin",
        "gloss": "Dios es amor",
        "parse": "artículo + nominativo + predicado nominativo + presente"
      }
    ],
    "note": "El versículo condensa la cristología del amor. 'Agapē' sin artículo es predicado cualitativo: Dios es puramente amor en su ser. El aoristo 'egnō' señala un hecho: quien no ama nunca conoció a Dios. Conocer a Dios no es posesión intelectual sino encuentro transformador: el que lo encuentra, ama como él ama."
  },
  "1jn-4:16": {
    "greek": "καὶ ἡμεῖς ἐγνώκαμεν καὶ πεπιστεύκαμεν τὴν ἀγάπην ἣν ἔχει ὁ θεὸς ἐν ἡμῖν. ὁ θεὸς ἀγάπη ἐστίν, καὶ ὁ μένων ἐν τῇ ἀγάπῃ ἐν τῷ θεῷ μένει καὶ ὁ θεὸς ἐν αὐτῷ μένει",
    "translit": "kai hēmeis egnōkamen kai pepisteukamen tēn agapēn hēn echei ho theos en hēmin. ho theos agapē estin, kai ho menōn en tē agapē en tō theō menei kai ho theos en autō menei",
    "interlinear": [
      {
        "greek": "ἐγνώκαμεν καὶ πεπιστεύκαμεν",
        "translit": "egnōkamen kai pepisteukamen",
        "gloss": "hemos conocido y hemos creído",
        "parse": "perfecto activo + perfecto activo (ginōskō, pisteuō)"
      },
      {
        "greek": "τὴν ἀγάπην ἣν ἔχει ὁ θεὸς ἐν ἡμῖν",
        "translit": "tēn agapēn hēn echei ho theos en hēmin",
        "gloss": "el amor que Dios tiene en nosotros",
        "parse": "artículo + acusativo + relativo + presente + artículo + nominativo + preposición + dativo"
      },
      {
        "greek": "ὁ θεὸς ἀγάπη ἐστίν",
        "translit": "ho theos agapē estin",
        "gloss": "Dios es amor",
        "parse": "artículo + nominativo + predicado + presente"
      },
      {
        "greek": "ὁ μένων ἐν τῇ ἀγάπῃ",
        "translit": "ho menōn en tē agapē",
        "gloss": "el que permanece en el amor",
        "parse": "artículo + participio presente + preposición + dativo (menō)"
      },
      {
        "greek": "ἐν τῷ θεῷ μένει",
        "translit": "en tō theō menei",
        "gloss": "en Dios permanece",
        "parse": "preposición + dativo + presente activo"
      },
      {
        "greek": "καὶ ὁ θεὸς ἐν αὐτῷ μένει",
        "translit": "kai ho theos en autō menei",
        "gloss": "y Dios en él permanece",
        "parse": "conjunción + artículo + nominativo + preposición + dativo + presente"
      }
    ],
    "note": "El perfecto doble ('egnōkamen-pepisteukamen') une conocimiento y fe como actos estables. La mutua inhabitación ('permanece en Dios y Dios en él') evoca Jn 15:4-5 (la vid y los pámpanos). 'Dios es amor' se repite (cf. 4:8): la afirmación ontológica se vuelve experiencia mística accesible al creyente que mora en el ágape."
  },
  "1jn-4:18": {
    "greek": "φόβος οὐκ ἔστιν ἐν τῇ ἀγάπῃ, ἀλλ’ ἡ τελεία ἀγάπη ἔξω βάλλει τὸν φόβον, ὅτι ὁ φόβος κόλασιν ἔχει· ὁ δὲ φοβούμενος οὐ τετελείωται ἐν τῇ ἀγάπῃ",
    "translit": "phobos ouk estin en tē agapē, all’ hē teleia agapē exō ballei ton phobon, hoti ho phobos kolasin echei; ho de phoboumenos ou teteleiōtai en tē agapē",
    "interlinear": [
      {
        "greek": "φόβος οὐκ ἔστιν ἐν τῇ ἀγάπῃ",
        "translit": "phobos ouk estin en tē agapē",
        "gloss": "el temor no está en el amor",
        "parse": "nominativo + negación + presente + preposición + dativo (phobos = temor, agapē)"
      },
      {
        "greek": "ἡ τελεία ἀγάπη",
        "translit": "hē teleia agapē",
        "gloss": "el amor perfecto",
        "parse": "artículo + adjetivo + nominativo (teleios = perfecto, completo, maduro)"
      },
      {
        "greek": "ἔξω βάλλει τὸν φόβον",
        "translit": "exō ballei ton phobon",
        "gloss": "echa fuera el temor",
        "parse": "adverbio + presente activo + acusativo (ballō = echar, lanzar)"
      },
      {
        "greek": "ὁ φόβος κόλασιν ἔχει",
        "translit": "ho phobos kolasin echei",
        "gloss": "el temor castigo tiene",
        "parse": "artículo + nominativo + acusativo + presente (kolasis = castigo, corrección)"
      },
      {
        "greek": "ὁ φοβούμενος",
        "translit": "ho phoboumenos",
        "gloss": "el que teme",
        "parse": "artículo + participio presente medio (phobeomai = temer)"
      },
      {
        "greek": "οὐ τετελείωται ἐν τῇ ἀγάπῃ",
        "translit": "ou teteleiōtai en tē agapē",
        "gloss": "no ha sido perfeccionado en el amor",
        "parse": "negación + perfecto pasivo + preposición + dativo (teleioō = perfeccionar, completar)"
      }
    ],
    "note": "El 'phobos' que el amor echa fuera es el temor servil ante el castigo ('kolasis'), no la reverencia filial. 'Teleia agapē' es el amor maduro que produce libertad de hijo (cf. Ro 8:15). El perfecto 'teteleiōtai' indica proceso: la perfección del amor se va cumpliendo. El temor persistente revela inmadurez relacional con el Padre."
  },
  "1jn-5:13": {
    "greek": "ταῦτα ἔγραψα ὑμῖν ἵνα εἰδῆτε ὅτι ζωὴν ἔχετε αἰώνιον, τοῖς πιστεύουσιν εἰς τὸ ὄνομα τοῦ υἱοῦ τοῦ θεοῦ",
    "translit": "tauta egrapsa hymin hina eidēte hoti zōēn echete aiōnion, tois pisteuousin eis to onoma tou huiou tou theou",
    "interlinear": [
      {
        "greek": "ταῦτα ἔγραψα ὑμῖν",
        "translit": "tauta egrapsa hymin",
        "gloss": "estas cosas os he escrito",
        "parse": "demostrativo + aoristo activo + dativo (graphō = escribir)"
      },
      {
        "greek": "ἵνα εἰδῆτε",
        "translit": "hina eidēte",
        "gloss": "para que sepáis",
        "parse": "conjunción + perfecto subjuntivo activo (oida = saber, conocer por experiencia)"
      },
      {
        "greek": "ὅτι ζωὴν ἔχετε αἰώνιον",
        "translit": "hoti zōēn echete aiōnion",
        "gloss": "que tenéis vida eterna",
        "parse": "conjunción + acusativo + presente + adjetivo (zōē, echō, aiōnios)"
      },
      {
        "greek": "τοῖς πιστεύουσιν",
        "translit": "tois pisteuousin",
        "gloss": "a los que creen",
        "parse": "artículo + dativo + participio presente (pisteuō = creer)"
      },
      {
        "greek": "εἰς τὸ ὄνομα τοῦ υἱοῦ τοῦ θεοῦ",
        "translit": "eis to onoma tou huiou tou theou",
        "gloss": "en el nombre del Hijo de Dios",
        "parse": "preposición + acusativo + genitivo + genitivo (onoma, huios, theos)"
      }
    ],
    "note": "El propósito de la carta es la certidumbre: 'eidēte' (perfecto de oida) implica conocimiento permanente. La vida eterna es posesión presente ('tenéis'), no sólo futura. La fe 'en el nombre' es confianza en la persona revelada. La seguridad cristiana no es presunción sino fruto del testimonio apostólico escrito: la Escritura es el medio divino de la seguridad."
  },
  "1jn-5:20": {
    "greek": "οἴδαμεν δὲ ὅτι ὁ υἱὸς τοῦ θεοῦ ἥκει, καὶ δέδωκεν ἡμῖν διάνοιαν ἵνα γινώσκωμεν τὸν ἀληθινόν· καὶ ἐσμὲν ἐν τῷ ἀληθινῷ, ἐν τῷ υἱῷ αὐτοῦ Ἰησοῦ Χριστῷ. οὗτός ἐστιν ὁ ἀληθινὸς θεὸς καὶ ζωὴ αἰώνιος",
    "translit": "oidamen de hoti ho huios tou theou hēkei, kai dedōken hēmin dianoian hina ginōskōmen ton alēthinon; kai esmen en tō alēthinō, en tō huiō autou Iēsou Christō. houtos estin ho alēthinos theos kai zōē aiōnios",
    "interlinear": [
      {
        "greek": "οἴδαμεν ὅτι ὁ υἱὸς τοῦ θεοῦ ἥκει",
        "translit": "oidamen hoti ho huios tou theou hēkei",
        "gloss": "sabemos que el Hijo de Dios ha venido",
        "parse": "perfecto + conjunción + artículo + nominativo + genitivo + perfecto activo (huios, theos, hēkō = haber venido)"
      },
      {
        "greek": "δέδωκεν ἡμῖν διάνοιαν",
        "translit": "dedōken hēmin dianoian",
        "gloss": "nos ha dado entendimiento",
        "parse": "perfecto activo + dativo + acusativo (didōmi, dianoia = mente, entendimiento)"
      },
      {
        "greek": "ἵνα γινώσκωμεν τὸν ἀληθινόν",
        "translit": "hina ginōskōmen ton alēthinon",
        "gloss": "para que conozcamos al verdadero",
        "parse": "conjunción + presente subjuntivo + acusativo (ginōskō, alēthinos = verdadero)"
      },
      {
        "greek": "ἐσμὲν ἐν τῷ ἀληθινῷ",
        "translit": "esmen en tō alēthinō",
        "gloss": "estamos en el verdadero",
        "parse": "presente + preposición + dativo"
      },
      {
        "greek": "ἐν τῷ υἱῷ αὐτοῦ Ἰησοῦ Χριστῷ",
        "translit": "en tō huiō autou Iēsou Christō",
        "gloss": "en su Hijo Jesucristo",
        "parse": "preposición + dativo + genitivo + dativo + dativo"
      },
      {
        "greek": "οὗτός ἐστιν ὁ ἀληθινὸς θεὸς",
        "translit": "houtos estin ho alēthinos theos",
        "gloss": "éste es el verdadero Dios",
        "parse": "demostrativo + presente + artículo + adjetivo + nominativo (houtos, alēthinos, theos)"
      },
      {
        "greek": "καὶ ζωὴ αἰώνιος",
        "translit": "kai zōē aiōnios",
        "gloss": "y vida eterna",
        "parse": "conjunción + nominativo + adjetivo (zōē, aiōnios)"
      }
    ],
    "note": "Cumbre cristológica de la carta: 'houtos' (éste) puede referirse a Cristo o al Padre; la mayoría de los Padres y exégetas modernos lo leen de Cristo. La venida del Hijo es evento presente ('hēkei', perfecto con valor de presente). El Hijo dona 'dianoia' (entendimiento) para el conocimiento relacional del Padre. 'Vida eterna' es la definición misma del verdadero Dios conocido en el Hijo (cf. Jn 17:3)."
  }
};

const ADDITIONAL_COMMENTS = {
  "x1": [
    {
      "author": "Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)",
      "text": "Brown muestra que el prólogo johannino recurre a los cinco sentidos como fundamento anti-docético. La encarnación no es idea sino evento testimoniado por testigos calificados. El Verbo 'eterno' se manifestó en el tiempo: la fe apostólica no se funda en visiones privadas sino en lo que se oyó, vio y palpó."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 1 Juan",
      "text": "Crisóstomo comenta que el apóstol no dice 'lo que creímos' sino 'lo que palpamos'. La fe cristiana es fundada en la materialidad del Verbo: la vida se dejó tocar. La vida eterna no es abstracción filosófica sino realidad histórica que se hizo accesible a los sentidos. Toda espiritualidad que desprecie el cuerpo traiciona la encarnación."
    }
  ],
  "x2": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall subraya que la koinonía es triple: con los apóstoles, con el Padre y con el Hijo. La comunión horizontal se funda en la vertical: romper con la comunidad apostólica es romper con Dios. La teología trinitaria hace eclesiológicamente imposible el individualismo espiritual."
    },
    {
      "author": "Síntesis basada en Charles Talbert · Reading the Johannine Literature",
      "text": "Talbert lee la comunión como participación en la vida trinitaria. El verbo 'koinoneō' implica compartir una realidad común. Los creyentes no forman un club ético sino una comunidad inserta en el ser de Dios. La fraternidad cristiana es extensión visible de la comunión eterna del Padre y el Hijo."
    }
  ],
  "x3": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que el gozo completo es meta del escrito apostólico. El evangelio no es noticia triste sino alegre. Juan ecoa Jn 15:11: el gozo de Cristo comunicado a los suyos. La comunidad dividida pierde el gozo; la comunión restaurada lo devuelve. La teología pastoral tiene dimensión afectiva."
    },
    {
      "author": "Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)",
      "text": "Thompson nota que el 'gozo cumplido' es escatológico: anticipa el banquete del Cordero. La comunidad que se reconoce en la verdad apostólica experimenta ya la alegría futura. El gozo no es emoción subjetiva sino fruto objetivo de la comunión restaurada. La escritura apostólica es medio de gracia gozosa."
    }
  ],
  "x4": [
    {
      "author": "Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)",
      "text": "Smalley muestra que 'Dios es luz' es predicado cualitativo (sin artículo antes de phōs): Dios es puramente luz. La afirmación es metafísica y moral simultáneamente: define el ser de Dios y la ética del creyente. La doble negación 'ouk estin oudemia' subraya la ausencia absoluta de tiniebla en Dios."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Tratados sobre la primera epístola de Juan",
      "text": "Agustín interpreta 'luz' como verdad y santidad inseparables. Dios ilumina la mente y purifica el corazón. El que camina en tinieblas dice estar en comunión pero miente. La luz divina es a la vez revelación (verdad mostrada) y santificación (vida transformada). No hay gnosis sin hagiografía."
    }
  ],
  "x5": [
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse subraya que las tres pruebas condicionales ('si decimos') confrontan las pretensiones espirituales de los falsos maestros. La primera niega que la comunión con Dios exija una vida moral coherente. La mentira existencial es más sutil que la mentira verbal: proclamar comunión viviendo en tinieblas."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre la primera epístola de Juan",
      "text": "Calvino lee el pasaje como refutación del antinomismo: la gracia no autoriza el desorden. La comunión con Dios que no produce fruto moral es ilusoria. La fe sin obras está muerta (Stg 2:26). Calvino insiste en que el indicativo de la gracia precede al imperativo de la ley, pero no lo suprime."
    }
  ],
  "x6": [
    {
      "author": "Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)",
      "text": "Yarbrough muestra que el presente 'katharizei' (limpia) indica acción continua de la sangre de Cristo. La virtud de la cruz no se agota en la conversión sino que opera mientras el creyente camina en luz. La comunión horizontal y la limpieza vertical son inseparables: no hay perdón sin hermano."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles of John",
      "text": "Bruce subraya que la sangre de Cristo evoca el sacrificio pascual y del pacto (Ex 24:8). La sangre es vida derramada en sustitución. La limpieza es más que perdón: purifica la contaminación residual. El cristiano no vive de memorias del bautismo sino de la virtud presente de la sangre del Cordero."
    }
  ],
  "x7": [
    {
      "author": "Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)",
      "text": "Akin subraya que la fidelidad y la justicia divinas son fundamento del perdón, no la dignidad del penitente. Confesar es 'homologein', decir lo mismo que Dios dice del pecado. La limpieza 'de toda maldad' supera al perdón: purifica la raíz. La fidelidad de Dios a su pacto en Cristo hace del perdón un acto justo, no una indulgencia."
    },
    {
      "author": "Síntesis basada en John Piper · Sermones sobre 1 Juan",
      "text": "Piper lee el versículo como doctrina de la seguridad condicional: el perdón está asegurado al confesante. La fidelidad de Dios es más sólida que nuestros sentimientos de culpa. La justicia divina no se opone al perdón: en la cruz ya fue satisfecha. Confesar es abrir la puerta a un perdón ya ganado."
    }
  ],
  "x8": [
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington contextualiza el debate contra el perfeccionismo gnóstico que negaba el pecado presente. La doctrina del pecado original es diagnóstica: sin ella la gracia se vuelve superflua. Negar pecado pasado (v.8) o presente (v.10) hace a Dios mentiroso. La herejía perfeccionista se autodesengaña."
    },
    {
      "author": "Síntesis basada en D.A. Carson · The Gospel According to John",
      "text": "Carson muestra la coherencia entre 1 Jn 1:8 (todos pecamos) y 1 Jn 3:9 (el nacido de Dios no practica pecado). El primer texto niega el perfeccionismo absoluto; el segundo niega el pecado como proyecto. Ambos se complementan: el creyente cae pero no vive en pecado. La confesión es la prueba de que camina en luz."
    }
  ],
  "x9": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles of John",
      "text": "Bruce subraya que 'paraklētos' es abogado defensor en el tribunal celestial. El mismo término aplicado al Espíritu en Jn 14:16 se aplica ahora a Cristo: la doble paraclesis cubre la culpa y la orfandad. La 'hilasmos' no es aplacar a un Dios airado sino proveer el medio por el cual el amor divino permanece justo al perdonar."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee la universalidad de la propiciación ('por todo el mundo') como suficiencia, no universalismo. La suficiencia ilimitada garantiza la oferta universal del evangelio; la apropiación particular responde a la fe. La cruz no se limita a los elegidos en su virtud, pero se aplica eficazmente sólo a los que creen."
    }
  ],
  "x10": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener contextualiza las tres edades espirituales en la pedagogía antigua. 'Teknia' (hijitos, todos), 'patēres' (padres, maduros), 'neaniskoi' (jóvenes, vencedores). El conocimiento del Principio, el perdón de los pecados y la victoria sobre el maligno son los tres pilares. La palabra que permanece es la espada del vencedor."
    },
    {
      "author": "Síntesis basada en Gary Burge · The Letters of John (NIVAC)",
      "text": "Burge lee la triple repetición como catequesis litúrgica. La madurez cristiana se mide por el conocimiento del Principio (Cristo eterno), la conciencia del perdón y la victoria sobre el maligno. La palabra habitada es la fuente de la fortaleza juvenil. La iglesia es familia intergeneracional."
    }
  ],
  "x11": [
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck distingue el 'mundo' como creación buena (kosmos) y el 'mundo' como sistema humano organizado contra Dios. El amor al Padre y el amor al mundo son mutuamente excluyentes. El mandato cultural no es mundialización sino adoración en la creación. El cristiano ama al mundo como obra de Dios, no como ídolo."
    },
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que el 'amor del Padre' (genitivo objetivo: amor hacia el Padre) no habita en el que ama al mundo. El corazón no puede servir a dos amores: la dirección del afecto determina la pertenencia. El conflicto no es cósmico-dualista sino moral: el creyente debe elegir la fuente de su amor."
    }
  ],
  "x12": [
    {
      "author": "Síntesis basada en Agustín de Hipona · Tratados sobre la primera epístola de Juan",
      "text": "Agustín lee las tres concupiscencias como recapitulación de las tres tentaciones. Eva (Gn 3:6: bueno para comer, agradable a los ojos, codiciable) y Cristo (Mt 4: pan, salto del templo, reinos) se corresponden. Don Adán cayó, Cristo venció. El creyente es injertado en el segundo Adán: su victoria es la nuestra."
    },
    {
      "author": "Síntesis basada en Martín Lutero · Comentario sobre la primera epístola de Juan",
      "text": "Lutero subraya que 'alazoneia tou biou' (vanagloria de la vida) es la jactancia del estatus y la posesión. El mundo ofrece tres ídolos: placer (carne), posesión (ojos), prestigio (vida). La fe los desenmascara como ídolos efímeros. El creyente vive del favor de Dios, no del reconocimiento humano."
    }
  ],
  "x13": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee el contraste 'paragetai' vs 'menei' como escatología ética. El mundo se desvanece ya (presente), el creyente permanece para siempre. La ética cristiana es escatológica: vivir lo que no perece. La voluntad de Dios es el áncora eterna en el flujo cósmico. Lo que se hace en obediencia permanece."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of John and Jude (DSB)",
      "text": "Barclay subraya el verbo 'paragomai' (pasar, desvanecerse como escena teatral). El mundo es escenario efímero; la voluntad de Dios es sustancia permanente. La ética del creyente se mide por lo que permanece. Vivir para lo pasajero es vivir para la nada; vivir para la voluntad divina es vivir para la eternidad."
    }
  ],
  "x14": [
    {
      "author": "Síntesis basada en Gregory Beale · 1-2 Thessalonians (IVPNTC)",
      "text": "Beale muestra que la 'última hora' es la era mesiánica inaugurada entre las dos venidas. El anticristo singular (escatológico) se anticipa en muchos anticristos (plurales históricos). La herejía cristológica no es desvío marginal sino señal de los tiempos. La escatología johannina es realizada pero no consumada."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · Jude, 2 Peter (WBC)",
      "text": "Bauckham conecta los 'anticristos' johanninos con los falsos maestros de Judas y 2 Pedro. La última hora se caracteriza por la apostasía doctrinal, especialmente cristológica. Negar al Hijo es la marca del anticristo. La escatología del NT es polimórfica: múltiples figuras convergen en la misma tensión."
    }
  ],
  "x15": [
    {
      "author": "Síntesis basada en John Piper · Sermones sobre 1 Juan",
      "text": "Piper subraya que la apostasía final revela la fe inicial falsa. La permanencia es signo de la elección, no su causa. La salida es diagnóstica: no es que perdieron la salvación sino que nunca la poseyeron (cf. Mt 13:20-22). La doctrina de la perseverancia produce humildad y vigilancia, no presunción."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall interpreta 'salieron de nosotros' como separación histórica de los docetas. Su salida es prueba de que no pertenecían a la comunión apostólica. La doctrina de la perseverancia no anula las advertencias: ambas se custodian. El creyente persevera porque Dios le guarda, no por su propia fuerza."
    }
  ],
  "x16": [
    {
      "author": "Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)",
      "text": "Thompson muestra que la 'chrisma' es el Espíritu Santo, no un don subjetivo. El aceite de la consagración sacerdotal y real se aplica ahora a todo creyente. La unción capacita para discernir la verdad: el creyente ungido no necesita maestros gnósticos secretos. El sacerdocio universal es pneumatológico."
    },
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse lee 'conocéis todas las cosas' como capacitación espiritual para discernir la mentira. La unción no suprime la enseñanza apostólica (la misma carta lo es) sino que la confirma interiormente. El Espíritu Santo conduce a toda verdad (Jn 16:13) en sintonía con la palabra apostólica. Subjetividad y objetividad se custodian."
    }
  ],
  "x17": [
    {
      "author": "Síntesis basada en Richard Bauckham · God Crucified",
      "text": "Bauckham subraya que la identidad de Jesús con el Padre es cristológica y soteriológica. Negar al Hijo es perder al Padre: el monoteísmo cristiano es trinitario o no es bíblico. La herejía anticristo, en su raíz, es cristología deficiente. Confesar al Hijo es tener al Padre: la mediación es exclusiva y suficiente."
    },
    {
      "author": "Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)",
      "text": "Smalley muestra que el 'anticristo' niega que Jesús sea el Cristo (2:22). La negación cristológica es la marca del anticristo. La confesión recíproca (hijo-padre) establece la economía trinitaria: el Padre se revela por el Hijo, el Hijo conduce al Padre. Toda cristología deficiente produce soteriología deficiente."
    }
  ],
  "x18": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que 'menein' es verbo clave del corpus johannino: la verdad habitada, no sólo escuchada. La 'tradición desde el principio' custodia la novedad del evangelio contra el supuesto progreso gnóstico. La fidelidad no es conservadurismo sino comunión perseverante con el Hijo y el Padre."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre la primera epístola de Juan",
      "text": "Calvino lee 'permanecer' como continuidad en la doctrina apostólica. La verdad no progresa sino que se profundiza. El creyente permanece en lo que oyó desde el principio: la persona y obra de Cristo. La novedad herética disfraza de progreso la apostasía. La ortodoxia es fidelidad creadora."
    }
  ],
  "x19": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre la primera epístola de Juan",
      "text": "Calvino subraya que la promesa de vida eterna es posesión presente y futura. Conocer al Padre y al Hijo (Jn 17:3) es ya vida eterna. La certeza de la promesa sostiene la perseverancia. La fe se aferra a la promesa, no a las obras ni al mérito: el creyente vive de la palabra dada."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee la vida eterna como don y como relación. No es sólo duración sino cualidad de vida: la comunión con Dios inaugurada y consumada. La promesa es seguro porque el Dador es fiel. La esperanza cristiana no es probabilitaria sino certera: fundada en la palabra del Dios que no miente."
    }
  ],
  "x20": [
    {
      "author": "Síntesis basada en Judith Lieu · I, II, III John (Hermeneia)",
      "text": "Lieu subraya que la unción del Espíritu hace innecesaria la enseñanza secreta gnóstica pero no suprime el ministerio apostólico. La interioridad profética de Jeremías 31 se cumple en Pentecostés. La subjetividad carismática y la objetividad doctrinal se custodian mutuamente: el Espíritu enseña conforme a la palabra."
    },
    {
      "author": "Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)",
      "text": "Thompson muestra que la unción enseña 'todas las cosas' en consonancia con la confesión cristológica. La verdad interior no contradice la verdad apostólica externa. El Espíritu es testigo presente del Cristo ascendido. La gnosis cristiana es pneumática y apostólica a la vez: interioridad sin subjetivismo."
    }
  ],
  "x21": [
    {
      "author": "Síntesis basada en Charles Talbert · Reading the Johannine Literature",
      "text": "Talbert subraya que la parusía es criterio ético presente. Vivir de modo que la manifestación de Cristo no cause vergüenza es la ética escatológica. La confianza (parrhēsia) ante la venida se cultiva en la permanencia cotidiana. La escatología johannina no es escapista sino motivadora del discipulado."
    },
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott lee 'no alejarse avergonzado' como prueba pastoral. La vergüenza escatológica revela una vida no alineada con Cristo. La confianza ante la parusía se construye en la fidelidad presente. El creyente vive ya desde el veredicto final: la justificación se vuelve seguridad operativa."
    }
  ],
  "x22": [
    {
      "author": "Síntesis basada en Gary Burge · The Letters of John (NIVAC)",
      "text": "Burge subraya el 'potapos' griego como exclamación de asombro. La filiación es don presente ('seamos llamados') y realidad ontológica ('lo somos'). El desconocimiento del mundo es paradójico: no reconoce a los hijos porque no reconoció al Hijo unigénito. La filiación es participación en la filiación de Cristo."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee la filiación divina como vocación escatológica. Ser hijo de Dios es participar en el designio cósmico de reconciliación. El mundo no conoce a los hijos porque vive bajo el dios de este siglo (2 Co 4:4). La iglesia es familia de Dios anticipando la renovación de toda la creación (Ro 8:19-21)."
    }
  ],
  "x23": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall subraya que la esperanza cristiana es la visión beatífica que transforma. 'Le veremos tal como él es' produce semejanza (homoioma). La visión produce transformación (cf. 2 Co 3:18). La meta escatológica es la comunión consumada en semejanza. La teosis johannina es moral y relacional, no panteísta."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham conecta la visión de 1 Jn 3:2 con Apocalipsis 22:4 ('verán su rostro'). La esperanza cristiana es la visión de Dios que santifica. La semejanza a Cristo no es absorción sino conformación moral y gloriosa. La escatología cristiana es personal y cósmica a la vez: hijos renovados en cosmos renovado."
    }
  ],
  "x24": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que la escatología genera ética: la esperanza de ser como Cristo purifica ya. La pureza no es medio de salvación sino fruto de la esperanza. El verbo 'hagnizei' evoca la purificación sacerdotal: el creyente se prepara para el encuentro escatológico viviendo ya la santidad futura."
    },
    {
      "author": "Síntesis basada en John Piper · Sermones sobre 1 Juan",
      "text": "Piper lee la pureza como fruto de la sed de Dios. Quien espera ver a Cristo se purifica porque su esperanza es relacional. La santidad no es deber moralista sino anhelo escatológico. El creyente puro es el que se ha enamorado de la pureza futura y la anticipa en el presente."
    }
  ],
  "x25": [
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse muestra que el pecado como 'anomia' es rebelión ontológica, no mero error moral. El pecado es rechazo del señorío de Dios. La ley no es código externo sino el orden del gobierno divino: pecar es vivir 'sin ley' en el cosmos regido por la Palabra. La doctrina del pecado es diagnóstica y pastoral."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck subraya que el pecado esencial es anomia: vivir como si Dios no existiera o no gobernara. No es sólo infracción de preceptos sino negación del orden cósmico. El pecado original y actual brotan de la misma raíz: la autonomía humana que se erige en ley. La gracia restaura el orden roto por la rebelión."
    }
  ],
  "x26": [
    {
      "author": "Síntesis basada en D.A. Carson · The Gospel According to John",
      "text": "Carson muestra que 'ephfanerthē' (apareció) tiene finalidad soteriológica: quitar los pecados. La inocencia de Cristo califica su sacrificio: sólo el Cordero sin mancha puede llevar el pecado del mundo. Juan ecoa al Bautista (Jn 1:29): la identidad de Jesús es ser el que quita el pecado."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles of John",
      "text": "Bruce subraya el paralelo con Jn 1:29 ('He aquí el Cordero de Dios que quita el pecado del mundo'). La aparición de Cristo es evento histórico con finalidad soteriológica. La ausencia de pecado en él es condición de su sacrificio vicario. La cristología y la soteriología son inseparables: quién es Cristo determina qué hace."
    }
  ],
  "x27": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall subraya que el presente 'ou poiei' indica estilo de vida, no impecabilidad absoluta. La 'simiente' (sperma) es la palabra de Dios o el Espíritu que permanece. El nuevo nacimiento rompe el dominio del pecado. La imposibilidad de pecar es imposibilidad de vivir en pecado como proyecto, no ausencia de caídas."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Tratados sobre la primera epístola de Juan",
      "text": "Agustín lee 'no puede pecar' como imposibilidad moral del regenerado. La simiente de Dios es el Espíritu que produce obras dignas. La caída es accidental, el pecar como proyecto es incompatible con la filiación. La gracia no suprime la libertad sino que la reorienta al bien como nuevo horizonte natural."
    }
  ],
  "x28": [
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays subraya que para Juan la comunidad amante es el hermeneuta del evangelio. Sin amor visible, el testimonio pierde credibilidad. El amor es la epístola viviente. El mandamiento antiguo y nuevo se distingue en el modelo ('como yo os he amado') y en el fundamento (la cruz)."
    },
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott lee el mandamiento del amor como 'antiguo y nuevo' simultáneamente. Antiguo por el Levítico (19:18), nuevo por el modelo cristológico (Jn 13:34). La novedad radica en la cruz como fundamento y en el Espíritu como capacitación. El amor cristiano es más que ética: es participación en el amor trinitario."
    }
  ],
  "x29": [
    {
      "author": "Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)",
      "text": "Brown subraya que Caín es paradigma del odio fraternal nacido de la envidia religiosa. El impío persigue al justo. La filiación 'del maligno' es moral y ontológica: la paternidad se revela en las obras. El homicidio es la culminación lógica del odio. Juan traza la historia como conflicto entre dos descendencias (Gn 3:15)."
    },
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington contextualiza el uso de Caín en la polémica johannina. Los falsos maestros que persiguen a los fieles son hijos de Caín, no de Abrahán. La verdadera descendencia se prueba en el amor fraternal, no en la etnia ni en la gnosis. La iglesia es Abel perseguido por el Caín gnóstico."
    }
  ],
  "x30": [
    {
      "author": "Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)",
      "text": "Smalley subraya que el discernimiento espiritual es obligación comunitaria. La prueba cristológica ('Jesucristo venido en carne') confronta el docetismo. La confesión de la carne de Cristo es criterio de ortodoxia y de origen divino. El Espíritu siempre confiesa al Verbo encarnado: la pneumatología es cristológicamente condicionada."
    },
    {
      "author": "Síntesis basada en Peter Davids · The Letters of 2 Peter and Jude (Pillar NTC)",
      "text": "Davids conecta el discernimiento johannino con la prueba profética del AT (Dt 13). El falso profeta se reconoce por su cristología. La encarnación no es opinión facultativa sino criterio de salvación. El docetismo desprecia la creación y, por tanto, la redención. Confesar la carne de Cristo es honrar la obra del Creador."
    }
  ],
  "x31": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright subraya que el origen divino del amor lo hace ontológico, no optativo. Amar es participar de la vida de Dios. El amor es la prueba del nuevo nacimiento y del conocimiento de Dios. Para Juan el ágape no es virtud genérica sino realidad trinitaria encarnada en el Hijo y donada por el Espíritu."
    },
    {
      "author": "Síntesis basada en Karl Barth · Church Dogmatics",
      "text": "Barth lee 'Dios es amor' (4:8, 16) como definición del ser divino en acto. El amor no es atributo entre otros sino el modo de ser de Dios en su revelación. El mandato del amor fraternal es participación en la vida trinitaria. La ética cristiana es ontología participada, no moralismo voluntarista."
    }
  ],
  "x32": [
    {
      "author": "Síntesis basada en Colin Kruse · The Letters of John (TNTC)",
      "text": "Kruse subraya que el amor se define por su origen divino y su dirección salvífica. Dios ama primero, envía al Hijo, propicia por los pecados. El ágape no es respuesta humana sino iniciativa divina. La propiciación es el coste del amor: la cruz no es sustituto del amor sino su expresión suprema."
    },
    {
      "author": "Síntesis basada en John Stott · The Cross of Christ",
      "text": "Stott lee 'hilasmos' como medio por el cual el amor divino permanece justo al perdonar. La cruz satisface la justicia y revela el amor simultáneamente. La propiciación no es aplacar a un Dios airado sino proveer el fundamento legal del perdón. La iniciativa divina en amor no anula la justicia, la establece."
    }
  ],
  "x33": [
    {
      "author": "Síntesis basada en Karl Barth · Church Dogmatics",
      "text": "Barth subraya que 'Dios es amor' es la traducción teológica de 'Dios es luz' (1:5). La santidad se da como amor, el amor es santo. Conocer a Dios es imposible sin amar al hermano: el conocimiento de Dios se prueba en el amor. La teología sin ética horizontal es auto-engaño religioso."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee 'Dios es amor' como atributo comunicativo, no como único atributo. Dios es también luz (1:5), fuego consumidor (He 12:29). El amor divino es santo, justo y verdadero. La definición 'Dios es amor' no anula los demás atributos sino que los unifica en el ágape trinitario."
    }
  ],
  "x34": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que la invisibilidad de Dios se vuelve visible en el amor fraternal. La comunidad amante es la epifanía de Dios. El amor perfecto no es mero sentimiento sino cumplimiento del designio divino en la historia. La inhabitación de Dios se verifica en el amor practicado, no en experiencias extáticas."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Tratados sobre la primera epístola de Juan",
      "text": "Agustín lee 'nadie ha visto jamás a Dios' como referencia a la invisibilidad esencial. El amor fraternal hace visible al invisible. La comunidad amante se vuelve icono viviente de la Trinidad. La perfección del amor es la meta histórica del designio divino: Dios reconocido en el mundo por el amor de los suyos."
    }
  ],
  "x35": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener contextualiza el testimonio del Espíritu en la pneumatología johannina (Jn 14-16). El Espíritu es el 'otro Parácleto' que hace presente al Cristo ascendido. La inhabitación mutua (Dios en nosotros, nosotros en Dios) se atestigua por el don del Espíritu. La pneumatología no es mística sino eclesial y misionera."
    },
    {
      "author": "Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)",
      "text": "Thompson subraya que el Espíritu es sello de la inhabitación. La pneumatología johannina es trinitaria: el Espíritu donado por el Hijo glorificado conduce al Padre. El testimonio interior del Espíritu no es individualista sino eclesial, en sintonía con la confesión apostólica. El Espíritu hace presente al Cristo ascendado."
    }
  ],
  "x36": [
    {
      "author": "Síntesis basada en Robert Yarbrough · 1-3 John (BECNT)",
      "text": "Yarbrough subraya que la confesión cristológica es el lugar de la inhabitación. Confesar a Jesús como Hijo de Dios es abrirse a la morada trinitaria. La ortodoxia no es mera corrección teórica sino vía mística de comunión. La confesión conduce a la permanencia, la permanencia se expresa en confesión."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre la primera epístola de Juan",
      "text": "Calvino lee la confesión como acto de fe personal en contenido apostólico. La fe no es mero asentimiento sino confianza en el Hijo confesado. La inhabitación divina responde a la confesión ortodoxa: no hay comunión con el Padre sin mediación del Hijo. La teología trinitaria es la gramática de la salvación."
    }
  ],
  "x37": [
    {
      "author": "Síntesis basada en John Piper · Sermones sobre 1 Juan",
      "text": "Piper subraya que la confianza escatológica nace del amor perfecto. No porque merezcamos el juicio, sino porque ya participamos de la realidad del Hijo. 'Como él es, así somos nosotros': identificación sustitutiva y transformadora. La justificación se vuelve seguridad operativa: el creyente vive ya desde el veredicto final."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee 'como él es, así somos nosotros en este mundo' como escatología anticipada. La identidad con Cristo produce confianza en el juicio. El creyente no vive en el aplazamiento de la condena sino en la anticipación de la absolución. La ética cristiana brota de la identidad ya otorgada en Cristo."
    }
  ],
  "x38": [
    {
      "author": "Síntesis basada en Agustín de Hipona · Tratados sobre la primera epístola de Juan",
      "text": "Agustín distingue temor servil (ante el castigo) y temor casto (de ofender al Padre). Sólo el segundo permanece en la gloria. El amor perfecto (teleia) desplaza el primero pero purifica el segundo. La madurez cristiana es la libertad del hijo (Gá 4:7): servir a Dios por amor, no por miedo."
    },
    {
      "author": "Síntesis basada en Martín Lutero · Comentario sobre la primera epístola de Juan",
      "text": "Lutero subraya que el temor del esclavo (Ro 8:15) es incompatible con el evangelio. La fe justificante produce libertad de hijo. El que teme aún no ha sido perfeccionado en el amor. La pastoral de la conciencia atormentada debe predicar el amor perfecto de la cruz hasta que el temor sea desplazado por la confianza filial."
    }
  ],
  "x39": [
    {
      "author": "Síntesis basada en Martín Lutero · Comentario sobre la primera epístola de Juan",
      "text": "Lutero subraya la prioridad del amor divino como fundamento de la respuesta humana. 'Él nos amó primero': la iniciativa es siempre de Dios. El amor al prójimo es fruto del amor recibido, no mérito para obtenerlo. La gracia precede, el amor responde. El creyente ama porque ya es amado."
    },
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott lee la prioridad divina como antídoto contra el mérito. El creyente no ama para ganar a Dios sino porque ya ha sido ganado. El amor es respuesta y reflejo, no causa. La gracia precede y capacita. La seguridad de ser amado es la única base sostenible del amor al hermano."
    }
  ],
  "x40": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall subraya el argumento de menor a mayor: si no se ama al hermano visible, no se ama al Dios invisible. La teología sin ética horizontal es auto-engaño. El mandamiento del amor al hermano es el test de la autenticidad religiosa. La verticalidad de la adoración requiere la horizontalidad del servicio."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Vida en comunidad",
      "text": "Bonhoeffer lee el amor al hermano visible como prueba del amor a Dios invisible. El amor a Dios se vuelve comprobable en el amor concreto al hermano. La comunidad cristiana es el lugar donde la fe se vuelve visible. Sin fraternidad concreta, la espiritualidad es fuga idealista de la encarnación."
    }
  ],
  "x41": [
    {
      "author": "Síntesis basada en Daniel Akin · 1, 2, 3 John (NAC)",
      "text": "Akin subraya que la fe cristológica ('Jesús es el Cristo') es prueba del nuevo nacimiento. La cadena es sólida: amar a Dios (engendrador) implica amar a sus hijos (engendrados). La filiación divina crea fraternidad eclesial. La fe, el amor y la filiación forman un triángulo indisoluble."
    },
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott lee la cadena amorosa como prueba pastoral. Amar al Padre engendra amor a los hermanos. La fe confesante produce fraternidad observable. La ortodoxia y la ortopraxia no se separan: confesar a Cristo y amar al hermano son dos caras del mismo nuevo nacimiento."
    }
  ],
  "x42": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que la victoria es participada: el creyente vence porque ha sido vencido por Cristo. La fe es la 'nike' que derrota al mundo. El aoristo 'ha vencido' remite a la cruz como evento decisivo; el presente 'vence' a la participación del creyente. La fe une al vencedor a la victoria."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee la victoria de la fe como escatología realizada. La cruz es la victoria sobre el mundo (Jn 12:31; 16:33). El creyente participa por fe en esa victoria ya consumada. La fe no es virtud genérica sino unión con el Cristo victorioso. La ética cristiana brota de la victoria ya ganada."
    }
  ],
  "x43": [
    {
      "author": "Síntesis basada en Raymond Brown · The Epistles of John (Anchor Bible)",
      "text": "Brown muestra que el agua (bautismo) y la sangre (cruz) atestiguan la realidad encarnada de Cristo contra el docetismo cerinto. El Espíritu, testigo supremo, articula los testimonios. La tríada converge en la verdad del Verbo encarnado. La fe cristiana se funda en eventos históricos testimoniados, no en visiones privadas."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles of John",
      "text": "Bruce subraya que el agua y la sangre evocan el bautismo y la cruz, los dos eventos que delimitan el ministerio de Jesús. Cerinto enseñaba que el Cristo descendió en el bautismo y abandonó a Jesús antes de la cruz; Juan insiste en la continuidad. La encarnación es real de principio a fin: la cruz es del Cristo encarnado."
    }
  ],
  "x44": [
    {
      "author": "Síntesis basada en Marianne Meye Thompson · 1-3 John (IVPNTC)",
      "text": "Thompson subraya el argumento de mayor a menor: si aceptamos testimonio humano, con mayor razón el divino. Dios mismo testifica de su Hijo. La revelación trinitaria tiene al Padre como testigo principal, al Espíritu como testigo presente y al agua-sangre como testigo histórico. La fe se funda en el testimonio divino."
    },
    {
      "author": "Síntesis basada en D.A. Carson · The Gospel According to John",
      "text": "Carson conecta el testimonio divino de 1 Jn 5:9 con Jn 5:32-37 (el Padre testifica del Hijo). La cristología johannina es trinitaria desde el cuarto evangelio. El testimonio divino supera toda duda humana. La fe no es salto irracional sino respuesta razonable al testimonio del Dios que no miente."
    }
  ],
  "x45": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistles of John",
      "text": "Bruce subraya que la vida eterna no es don separable del Dador: está en el Hijo. Poseer al Hijo es poseer la vida; carecer del Hijo es carecer de ella. La mediación cristológica es exclusiva y ontológica. La vida no es primarily duración sino relación: conocer al Padre y al Hijo (Jn 17:3)."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre la primera epístola de Juan",
      "text": "Calvino lee la vida eterna como posesión presente por unión con Cristo. La vida está en el Hijo, no se dispensa sin él. La mediación exclusiva no es intolerancia sino ontología: fuera del Hijo no hay vida porque él es la vida (Jn 14:6). La exclusividad cristológica funda la urgencia misionera."
    }
  ],
  "x46": [
    {
      "author": "Síntesis basada en William Barclay · The Letters of John and Jude (DSB)",
      "text": "Barclay subraya que el verbo 'saber' (eidenai) aparece repetidamente en el cap. 5: la certidumbre no es presunción sino fruto del testimonio apostólico escrito. La Escritura es el medio divino para asegurar la fe. La seguridad de salvación es propósito explícito de la carta: el creyente puede saber que tiene vida eterna."
    },
    {
      "author": "Síntesis basada en John Piper · Sermones sobre 1 Juan",
      "text": "Piper lee 'saber que tenéis' como corazón de la seguridad cristiana. La fe no es esperanza probabilitaria sino certeza apostólica. La seguridad no se basa en introspección sino en la promesa externa del evangelio. La doctrina de la seguridad produce gozo, audacia misionera y santidad."
    }
  ],
  "x47": [
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott subraya que la oración eficaz se mueve en el campo de la voluntad divina, no del capricho humano. La confianza (parrhēsia) es hija del alineamiento con Dios. La petición conforme a la voluntad se cumple necesariamente: orar es descubrir lo que Dios quiere y pedirlo. La oración conforma al creyente al designio divino."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario sobre la primera epístola de Juan",
      "text": "Calvino lee la oración conforme a voluntad como la verdadera libertad del orante. Cuanto más se conforma el creyente a la voluntad de Dios, más libre es su oración. La oración no cambia a Dios sino al orante. La confianza en la oración brota de la comunión, no de la técnica."
    }
  ],
  "x48": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Epistles of John (NICNT)",
      "text": "Marshall lee el 'pecado de muerte' como pecado escatológico definitivo (blasfemia contra el Espíritu, apostasía) que lleva a la muerte espiritual irremediable. La intercesión por el hermano caído es ministerio eclesial, pero reconoce el límite del endurecimiento final. La oración es pastoral: no todo se resuelve en esta vida."
    },
    {
      "author": "Síntesis basada en Stephen Smalley · 1, 2, 3 John (WBC)",
      "text": "Smalley propone que el 'pecado de muerte' se refiere a la apostasía cristológica de los falsos maestros que abandonaron la comunidad (2:19). Su negación del Hijo es irremediable porque rechazan la única mediación. La iglesia ora por los caídos pero no por los apóstatas consumados. La pastoral reconoce el límite escatológico."
    }
  ],
  "x49": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright subraya que las tres certezas ('sabemos') cierran el cuerpo de la carta: el creyente no vive en pecado, pertenece a Dios y no al maligno, el Hijo ha venido y dado entendimiento. La guarda divina es activa: el maligno 'no toca' al creyente. La seguridad cristiana no es pasiva sino custodiada por el Hijo."
    },
    {
      "author": "Síntesis basada en John Stott · The Letters of John (TNTC)",
      "text": "Stott lee la triple certeza como conclusión pastoral de la carta. El creyente sabe lo que es (hijo de Dios), sabe a quién pertenece (no al maligno) y sabe en quién confía (el Hijo venido). La seguridad cristiana es triple: moral, cosmológica y cristológica. Cada certeza se prueba en la práctica."
    }
  ],
  "x50": [
    {
      "author": "Síntesis basada en D.A. Carson · The Gospel According to John",
      "text": "Carson subraya que esta declaración es la cima del testimonio apostólico: en Cristo, lo invisible se vuelve conocido y lo eterno se hace presente. 'Houtos' (éste) refiere a Cristo: el verdadero Dios y la vida eterna. La vida eterna se define como conocimiento relacional del Padre en el Hijo (Jn 17:3)."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · God Crucified",
      "text": "Bauckham lee 'éste es el verdadero Dios y la vida eterna' como declaración de deidad de Cristo dentro del monoteísmo bíblico. La identificación Cristo = verdadero Dios no es politeísmo sino cristología trinitaria. La vida eterna es persona (Cristo) y relación (conocerle). El creyente tiene vida porque tiene al Hijo que es la vida."
    }
  ]
};

const GLOSSARY = {
  "Comunión": "Del griego 'koinōnia' (participación, socia, comunión). En 1 Jn 1:3, la comunión con el Padre y el Hijo fundamenta la comunión apostólica y eclesial. No es intimismo místico sino participación trinitaria objetiva. Romper con la comunidad apostólica es romper con Dios. La comunión horizontal nace de la vertical.",
  "Luz": "Del griego 'phōs' (luz, brillo). En 1 Jn 1:5, 'Dios es luz' es la primera gran afirmación ontológica de la carta. La luz es moralidad pura, verdad revelada, presencia accesible. No hay mezcla: en él no hay tiniebla alguna. Caminar en luz es vivir en transparencia confesante, no en perfección sin pecado.",
  "Tinieblas": "Del griego 'skotia' (oscuridad moral y espiritual). En 1 Jn 1:5-6, las tinieblas son incompatibles con Dios y con la comunión. Caminar en tinieblas es vivir en desorden moral negando la verdad. La mentira existencial (decir comunión y andar en tinieblas) es la primera herejía práctica que Juan confronta.",
  "Verdad": "Del griego 'alētheia' (verdad, realidad manifiesta). En 1 Jn, la verdad es objetiva (la palabra apostólica) y subjetiva (vivida en el creyente). 'Practicar la verdad' (1:6) es vivir conforme a la luz. El Espíritu es la verdad (5:6). La verdad es persona (Cristo, Jn 14:6) y contenido doctrinal (la confesión cristológica).",
  "Mentira": "Del griego 'pseudos' (mentira, falsedad). En 1 Jn 1:6, 10; 2:4, 21-22, la mentira es existencial (decir comunión sin vivir en luz) y doctrinal (negar que Jesús es el Cristo). El mentiroso por excelencia es el anticristo (2:22). Satanás es 'padre de mentira' (Jn 8:44): toda mentira participa de su paternidad.",
  "Confesión": "Del griego 'homologeō' (decir lo mismo, confesar). En 1 Jn 1:9, confesar los pecados es acordar con Dios en su diagnóstico. En 1 Jn 2:23; 4:15, confesar al Hijo es proclamar la verdad cristológica. La confesión une verdad objetiva (lo confesado) y subjetiva (el confesante): fe personal en contenido apostólico.",
  "Abogado": "Del griego 'paraklētos' (llamado al lado, abogado defensor, consolador). En 1 Jn 2:1, Cristo es el parácleto ante el Padre por el creyente pecador; en Jn 14:16, el Espíritu es el parácleto junto a los discípulos. La doble paraclesis trinitaria cubre la culpa (Cristo abogado) y la orfandad (Espíritu consolador).",
  "Propiciación": "Del griego 'hilasmos' (medio de expiación, propiciación). En 1 Jn 2:2; 4:10, Cristo es la propiciación por los pecados. No es aplacar a un Dios airado sino proveer el medio por el cual el amor divino permanece justo al perdonar. La suficiencia es universal, la apropiación particular. La cruz es expresión del amor, no su sustituto.",
  "Mundo": "Del griego 'kosmos' (mundo, sistema ordenado). En 1 Jn 2:15-17, el mundo es el sistema humano organizado contra Dios, no la creación buena. Sus tres concupiscencias (carne, ojos, soberbia de la vida) recapitulan las tentaciones. El mundo pasa (paragetai) pero el que hace la voluntad de Dios permanece (menei).",
  "Anticristo": "Del griego 'antichristos' (contra-Cristo, en lugar de Cristo). En 1 Jn 2:18, 22; 4:3; 2 Jn 7, los muchos anticristos históricos anticipan al anticristo escatológico. Su marca es negar que Jesús es el Cristo venido en carne. La herejía cristológica no es desvío marginal sino manifestación de la última hora.",
  "Unción": "Del griego 'chrisma' (unción, aceite de consagración). En 1 Jn 2:20, 27, la unción del Santo es el Espíritu Santo mismo, no un don carismático subjetivo. El aceite sacerdotal y real (Ex 28:41; 1 S 16:13) se aplica ahora a todo creyente. La unción capacita para discernir la verdad sin maestros gnósticos secretos.",
  "Permanecer": "Del griego 'menō' (morar, permanecer, abide). Verbo clave del corpus johannino (1 Jn: 24 veces). Permanecer en Cristo (2:6), en su palabra (2:14), en la unción (2:27), en la luz (2:10), en el amor (4:16). La permanencia es signo de la elección (2:19) y condición de la comunión. El que permanece lleva fruto (Jn 15:5).",
  "Amor": "Del griego 'agapē' (amor oblativo, elección deliberada del bien del otro). En 1 Jn, el ágape es la prueba del nuevo nacimiento (4:7), definición de Dios mismo (4:8, 16) y mandamiento supremo (3:11, 23). El amor se conoce por la cruz (3:16) y se practica hacia el hermano visible (4:20). Es origen divino y prueba humana.",
  "Hijos de Dios": "Del griego 'tekna theou' (hijos de Dios por nuevo nacimiento). En 1 Jn 3:1-2, la filiación es don presente ('lo somos') y esperanza futura ('seremos semejantes a él'). Distinta de la filiación única de Cristo (huios), la del creyente es adoptiva y participada. El mundo desconoce a los hijos porque no conoció al Hijo.",
  "Nuevo nacimiento": "Del griego 'gennaō' (engendrar, dar a luz). En 1 Jn 2:29; 3:9; 4:7; 5:1, 4, 18, el perfecto pasivo 'gegennētai' indica el nuevo nacimiento con efecto continuo. La simiente de Dios (3:9) permanece en el creyente. El nuevo nacimiento produce no-practicar-el-pecado, amar al hermano y vencer al mundo.",
  "Pecado": "Del griego 'hamartia' (error, fracaso moral). En 1 Jn 3:4, 'pecado es anomia' (sin ley, desorden): rebelión contra el señorío de Dios. El creyente nacido de Dios 'no practica' pecado (3:9, presente continuo): no impecabilidad absoluta sino ruptura con el pecado como proyecto. Confesar el pecado (1:9) es la prueba de caminar en luz.",
  "Anomia": "Del griego 'anomia' (sin ley, desorden, ilegalidad). En 1 Jn 3:4, el pecado se define como anomia: vivir como si Dios no gobernara. No es infracción de un código externo sino rebelión contra el orden divino. La antinomia práctica es incompatible con la filiación: el hijo obedece al Padre.",
  "Hermano": "Del griego 'adelphos' (hermano de sangre o de fe). En 1 Jn, el amor al hermano es prueba del amor a Dios (4:20-21). La fraternidad cristiana nace del nuevo nacimiento común: hijos del mismo Padre son hermanos entre sí. El odio al hermano es homicidio en germen (3:15) y negación de la vida divina.",
  "Perfección": "Del griego 'teleioō' (completar, madurar, perfeccionar). En 1 Jn 2:5; 4:12, 17-18, el amor perfecto (teleia) echa fuera el temor y produce confianza en el día del juicio. No es impecabilidad absoluta sino madurez relacional con el Padre. La perfección es escatológica (consumación) y presente (proceso).",
  "Temor": "Del griego 'phobos' (temor, reverencia, terror). En 1 Jn 4:18, el temor servil ante el castigo ('kolasis') es incompatible con el amor filial. Distinguido del temor reverente (Fil 2:12), el phobos del 1 Jn es el temor del esclavo (Ro 8:15). El amor perfecto lo echa fuera produciendo libertad de hijo.",
  "Confianza": "Del griego 'parrhēsia' (libertad de palabra, franqueza, valentía). En 1 Jn 2:28; 3:21; 4:17; 5:14, la confianza ante la parusía, en la oración y en el día del juicio es fruto del amor perfecto y de la permanencia en Cristo. La parresía apostólica es libertad de hijo, no descaro del presuntuoso.",
  "Fe": "Del griego 'pistis' (fe, confianza, fidelidad). En 1 Jn 5:4, la fe es la victoria que vence al mundo. Su contenido es confesar que Jesús es el Hijo de Dios (5:1, 5). La fe no es mero asentimiento sino confianza personal en el nombre del Hijo (5:13). La fe produce amor (Gá 5:6) y victoria (1 Jn 5:4).",
  "Vida eterna": "Del griego 'zōē aiōnios' (vida de la era venidera). En 1 Jn 1:2; 2:25; 3:15; 5:11-13, 20, la vida eterna es posesión presente del creyente, no sólo futuro. Se identifica con el Hijo (5:11-12) y se define como conocer al Padre y al Hijo (Jn 17:3). La vida eterna es relación, no sólo duración.",
  "Testimonio": "Del griego 'martyria' (testimonio, atestiguación). En 1 Jn 5:6-11, tres testimonios convergen en Cristo: el Espíritu, el agua y la sangre. El testimonio de Dios es mayor que el humano (5:9). El apóstol da testimonio de lo que vio y oyó (1:2). La fe cristiana se funda en testimonio apostólico y trinitario.",
  "Agua y sangre": "Símbolos del bautismo y la cruz de Cristo en 1 Jn 5:6. Contra el docetismo cerinto (que sostenía que el Cristo descendió sobre Jesús en el bautismo y lo abandonó antes de la cruz), Juan insiste: Jesús vino 'mediante agua y sangre', los dos eventos de su ministerio. La realidad encarnada se atestigua en el inicio y el fin.",
  "Espíritu": "Del griego 'pneuma' (espíritu, viento, aliento). En 1 Jn 4:1-3, el Espíritu de Dios confiesa a Jesús venido en carne; en 4:13, su don es señal de la inhabitación divina; en 5:6, es el testigo supremo de la verdad de Cristo. El Espíritu enseña (2:27) y conduce a toda verdad (Jn 16:13). Toda confesión ortodoxa es obra suya.",
  "Carne": "Del griego 'sarx' (carne, humanidad). En 1 Jn 2:16, la 'concupiscencia de la carne' es uno de los tres polos del mundo. En 4:2, confesar a Jesucristo venido 'en carne' (sarx) es criterio de ortodoxia contra el docetismo. La encarnación del Verbo (Jn 1:14) es fundamento de la salvación: lo no asumido no es redimido.",
  "Mandamiento": "Del griego 'entolē' (orden, mandamiento). En 1 Jn, el mandamiento es 'antiguo y nuevo' a la vez (2:7-8): el amor fraternal revelado por Cristo y renovado en su cruz. La guarda de los mandamientos prueba el conocimiento de Dios (2:3-4). El mandamiento único abraza fe en Cristo y amor al hermano (3:23).",
  "Unción del Santo": "Fórmula de 1 Jn 2:20. El 'Santo' es Cristo (cf. Jn 6:69); la unción es el Espíritu Santo dado por Cristo resucitado (Jn 20:22). La unción hace innecesaria la mediación gnóstica secreta pero no suprime la enseñanza apostólica. Capacita al creyente para discernir la verdad y residir en ella.",
  "Ídolos": "Del griego 'eidōlon' (imagen, ídolo). En 1 Jn 5:21, la advertencia final 'guardaos de los ídolos' cierra la carta. Los ídolos son todo lo que sustituye a Dios como objeto de adoración y confianza: el mundo, el yo, las herejías cristológicas. La verdadera adoración al Dios verdadero (5:20) excluye todo ídolo. El cierre es pastoraly no decorativo."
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
