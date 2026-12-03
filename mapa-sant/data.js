// Datos de Santiago

const BOOK_ID = 'sant';

window.BOOK_META = {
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
};

const NODES = [
  { id:'s1', x:80, y:80, cat:'iglesia', title:'Saludo: doce tribus', ref:'Stg 1:1', verses:[{ref:'Stg 1:1',text:'Santiago, siervo de Dios y del Señor Jesucristo, a las doce tribus que están en la dispersión: Salud.'},{ref:'Dt 28:25',text:'Jehová te hará caer delante de tus enemigos; por un camino saldrás contra ellos, y por siete caminos huirás de delante de ellos; y serás objeto de espanto a todos los reinos de la tierra.'},{ref:'1 Pe 1:1',text:'Pedro, apóstol de Jesucristo, a los expatriados de la dispersión en Ponto, Galacia, Capadocia, Asia y Bitinia,'}], comment:{author:'Síntesis basada en Douglas Moo · The Letter of James (PNTC)',text:'Santiago se presenta como "siervo" (doulos), no como apóstol ni como hermano según la carne: la autoridad nace del servicio, no del parentesco. "Las doce tribus en la dispersión" evoca el Israel escatológico rehecho por el Mesías y esparcido entre las naciones. La carta es pastoral y universal: escribe a discípulos de origen judío diseminados, herederos del éxodo y de la nueva alianza.'} },
  { id:'s2', x:310, y:80, cat:'esperanza', title:'Gozo en las pruebas', ref:'Stg 1:2-4', verses:[{ref:'Stg 1:2-3',text:'Hermanos míos, tened por sumo gozo cuando os halléis en diversas pruebas, sabiendo que la prueba de vuestra fe produce paciencia.'},{ref:'Sal 66:10',text:'Porque tú nos probaste, oh Dios; nos refinaste como se refina la plata.'},{ref:'Ro 5:3-4',text:'Y no sólo esto, sino que también nos gloriamos en las tribulaciones, sabiendo que la tribulación produce paciencia; y la paciencia, prueba; y la prueba, esperanza;'}], comment:{author:'Síntesis basada en N.T. Wright · Early Christian Letters for Everyone',text:'El mandato del gozo en medio de pruebas no es estoicismo ni optimismo ingenuo: es percepción escatológica. La "prueba" (peirasmos) refina la fe como el fuego refina el oro. La paciencia (hypomonē) no es resignación pasiva sino resistencia activa y perseverante. El creyente goza porque ve el telos: la madurez del pueblo de Dios.'} },
  { id:'s3', x:80, y:200, cat:'iglesia', title:'Pedir sabiduría con fe', ref:'Stg 1:5-8', verses:[{ref:'Stg 1:5-6',text:'Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada. Pero pida con fe, no dudando nada; porque el que duda es semejante a la onda del mar, que es arrastrada por el viento y echada de una parte a otra.'},{ref:'Pr 2:6',text:'Porque Jehová da la sabiduría, y de su boca viene el conocimiento y la inteligencia.'},{ref:'Mt 7:7',text:'Pedid, y se os dará; buscad, y hallaréis; llamad, y se os abrirá.'}], comment:{author:'Síntesis basada en Scot McKnight · The Letter of James (NIV Application)',text:'La sabiduría no es gnosis elitista sino don práctico para vivir las pruebas con discernimiento. Santiago relee Proverbios 2:6 a la luz del Sermón del Monte (Mt 7:7). Pedir "con fe" sin duda es la confianza del hijo que no oscila entre dos opiniones (cf. 1 R 18:21). El hombre de "doble ánimo" (dipsychos) es el opuesto del creyente íntegro.'} },
  { id:'s4', x:310, y:200, cat:'iglesia', title:'El humilde y el rico', ref:'Stg 1:9-11', verses:[{ref:'Stg 1:9-10',text:'El hermano que es de humilde condición, gloríese en su exaltación; pero el que es rico, en su humillación; porque él pasará como la flor de la hierba.'},{ref:'Sal 103:15-16',text:'El hombre, como la hierba son sus días; florece como la flor del campo, que pasó el viento por ella, y pereció, y su lugar no la conocerá más.'},{ref:'1 Ti 6:17',text:'A los ricos de este siglo manda que no sean altivos, ni pongan la esperanza en las riquezas, las cuales son inciertas, sino en el Dios vivo, que nos da todas las cosas en abundancia para que las disfrutemos.'}], comment:{author:'Síntesis basada en Ralph Martin · James (WBC)',text:'Santiago subvierte los valores sociales: el pobre se gloria en su exaltación escatológica y el rico en su fragilidad. La imagen del pasto efímero (Is 40:6-7; Sal 103) desmonta toda arrogancia. La verdadera igualdad se da ante el sol que quema: ricos y pobres comparten la condición mortal, y la cruz nivela toda jactancia.'} },
  { id:'s5', x:80, y:320, cat:'esperanza', title:'Corona de vida', ref:'Stg 1:12', verses:[{ref:'Stg 1:12',text:'Bienaventurado el varón que soporta la tentación; porque cuando hay resistido la prueba, recibirá la corona de vida, que Dios ha prometido a los que le aman.'},{ref:'Dt 7:9',text:'Conoce, pues, que Jehová tu Dios es Dios, Dios fiel, que guarda el pacto y la misericordia a los que le aman y guardan sus mandamientos, hasta mil generaciones.'},{ref:'Ap 2:10',text:'No temas en nada lo que vas a padecer. He aquí, el diablo echará a algunos de vosotros en la cárcel, para que seáis probados, y tendréis tribulación por diez días. Sé fiel hasta la muerte, y yo te daré la corona de la vida.'}], comment:{author:'Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus',text:'La bienaventuranza evoca el Sermón del Monte (Mt 5:3-12) y la promesa del Shema (Dt 7:9). "Soportar" (hypomenō) culmina en "corona de vida", eco de la promesa a los mártires (Ap 2:10). La prueba no es castigo sino vía de coronación. El amor a Dios es la condición del pacto que la corona ratifica.'} },
  { id:'s6', x:310, y:320, cat:'pacto', title:'Tentación: no de Dios', ref:'Stg 1:13-15', verses:[{ref:'Stg 1:13',text:'Cuando alguno es tentado, no diga: Soy tentado por Dios; porque Dios no puede ser tentado por el mal, ni él tienta a nadie;'},{ref:'Job 34:10',text:'Por tanto, varones de entendimiento, oídme: Lejos esté de Dios la impiedad, y del Omnipotente la iniquidad.'},{ref:'Mt 6:13',text:'Y no nos metas en tentación, mas líbranos del mal; porque tuyo es el reino, y el poder, y la gloria, por todos los siglos. Amén.'}], comment:{author:'Síntesis basada en Peter Davids · The Epistle of James (NIGTC)',text:'Santiago distingue prueba (de Dios, para refinar) de tentación (que Dios no envía). El mismo vocablo peirasmos abarca ambos matices, pero el origen los diferencia. Dios es "apeirastos kakōn" (incapaz de ser tentado por el mal). La cadena del pecado va del deseo a la concepción, al nacimiento y a la muerte: una genealogía sombría que la cruz desactiva.'} },
  { id:'s7', x:80, y:440, cat:'cristo', title:'Don perfecto de lo alto', ref:'Stg 1:16-18', verses:[{ref:'Stg 1:17',text:'Toda buena dádiva y todo don perfecto es de lo alto, que desciende del Padre de las luces, en el cual no hay mudanza, ni sombra de variación.'},{ref:'Mal 3:6',text:'Porque yo Jehová no cambio; por esto, hijos de Jacob, no habéis sido consumidos.'},{ref:'Jn 1:9',text:'Aquella luz verdadera, que alumbra a todo hombre, venía a este mundo.'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The Letter of James (AB)',text:'Frente a la tentación (v.13), Santiago exalta la inmutabilidad de Dios como fuente de todo bien. "Padre de las luces" evoca Gn 1:14-18: Dios creó los astros pero no está sometido a sus ciclos. En él no hay "trope" ni sombra de cambio: contraste absoluto con la mutabilidad del hombre de doble ánimo (v.8). La nueva creación es el don perfecto por excelencia.'} },
  { id:'s8', x:310, y:440, cat:'iglesia', title:'Pronto para oír', ref:'Stg 1:19-21', verses:[{ref:'Stg 1:19',text:'Por esto, mis amados hermanos, todo hombre sea pronto para oír, tardo para hablar, tardo para airarse;'},{ref:'Pr 10:19',text:'En las muchas palabras no falta pecado; mas el que refrena sus labios es prudente.'},{ref:'Mt 5:22',text:'Pero yo os digo que cualquiera que se aira contra su hermano, será culpable de juicio; y cualquiera que le diga: Raca, será culpable ante el concilio; y cualquiera que le diga: Necio, será culpable del infierno de fuego.'}], comment:{author:'Síntesis basada en Craig Blomberg · James (Exegetical Commentary on the NT)',text:'La triada "pronto-tardo-tardo" ordena la comunicación cristiana: escuchar la palabra antes que hablarla, y frenar la ira que impide recibirla. Santiago hereda la ética sapiencial (Pr 10:19; 17:27) y la radicaliza con el Sermón del Monte (Mt 5:22). La ira del hombre no produce la justicia de Dios: hay una incompatibilidad litúrgica entre el enojo y la justicia.'} },
  { id:'s9', x:80, y:560, cat:'iglesia', title:'Hacedores de la palabra', ref:'Stg 1:22-25', verses:[{ref:'Stg 1:22',text:'Sed hacedores de la palabra, y no tan solamente oidores, engañándoos a vosotros mismos.'},{ref:'Ez 33:31-32',text:'Y vienen a ti como el pueblo suele venir, y se sientan delante de ti como pueblo mío, y oyen tus palabras, pero no las ponen por obra; antes muestran en sus bocas mucho amor, pero su corazón va tras la avaricia.'},{ref:'Mt 7:24',text:'Cualquiera, pues, que me oye estas palabras, y las hace, le compararé a un hombre prudente, que edificó su casa sobre la roca.'}], comment:{author:'Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado',text:'El contraste entre oír y hacer evoca directamente Mt 7:24-27: las dos casas, los dos cimientos. El "oidor" que no actúa se autoengaña (paralogizomenoi), palabra que denuncia una lógica falsa. La palabra implantada (v.21) exige encarnación: la fe que sólo escucha no es fe, es religiosidad narcisista. La ley perfecta de la libertad exige respuesta activa.'} },
  { id:'s10', x:310, y:560, cat:'iglesia', title:'Religión pura y sin mancha', ref:'Stg 1:26-27', verses:[{ref:'Stg 1:27',text:'La religión pura y sin mácula delante de Dios el Padre es esta: Visitar a los huérfanos y a las viudas en sus tribulaciones, y guardarse sin mancha del mundo.'},{ref:'Sal 68:5',text:'Padre de huérfanos y defensor de viudas es Dios en su santuario.'},{ref:'1 Pe 1:27',text:'para que vuestra fe y esperanza sean en Dios.'}], comment:{author:'Síntesis basada en John Stott · La fe cristiana en sociedad',text:'Santiago redefine "religión" (thrēskeia): no ritual sino ética relacional. Huérfanos y viudas son los desprotegidos por excelencia en el AT (Ex 22:22; Sal 68:5). La doble dimensión —acción social y pureza personal— resiste la falsa dicotomía entre evangelio social y piedad íntima. La religión que agrada al Padre abraza al débil y rechaza la contaminación del mundo.'} },
  { id:'s11', x:620, y:80, cat:'iglesia', title:'No hagáis acepción', ref:'Stg 2:1', verses:[{ref:'Stg 2:1',text:'Hermanos míos, que vuestra fe en nuestro glorioso Señor Jesucristo sea sin acepción de personas.'},{ref:'Lv 19:15',text:'No harás injusticia en el juicio, ni favoreciendo al pobre ni complaciendo al poderoso; con justicia juzgarás a tu prójimo.'},{ref:'Dt 10:17',text:'Porque Jehová vuestro Dios es Dios de dioses y Señor de señores, Dios grande, poderoso y temible, que no hace acepción de personas ni toma cohecho;'},{ref:'Hch 10:34',text:'Entonces Pedro, abriendo la boca, dijo: En verdad comprendo que Dios no hace acepción de personas,'}], comment:{author:'Síntesis basada en Douglas Moo · The Letter of James (TNTC)',text:'La fe en el "Señor glorioso" es incompatible con la acepción de personas (prosōpolēmpsia). El Dios que no hace acepción (Dt 10:17) forma un pueblo que tampoco la hace. La gloria de Cristo juzga toda jerarquía social: en su presencia, el oro del rico y el polvo del pobre pierden peso. La fe verdadera nivela a los creyentes ante el Kyrios.'} },
  { id:'s12', x:850, y:80, cat:'iglesia', title:'Rico y pobre en la iglesia', ref:'Stg 2:2-4', verses:[{ref:'Stg 2:2-3',text:'Porque si en vuestra congregación entra un hombre con anillo de oro y con ropa espléndida, y también entra un pobre con vestido andrajoso, y miráis con agrado al que trae la ropa espléndida y le decís: Siéntate tú aquí en buen lugar; y decís al pobre: Estate tú allí en pie, o siéntate aquí bajo mi estrado;'},{ref:'Pr 14:21',text:'Peca el que menosprecia a su prójimo; mas el que tiene misericordia de los afligidos es bienaventurado.'},{ref:'Gá 3:28',text:'Ya no hay judío ni griego; no hay esclavo ni libre; no hay varón ni mujer; porque todos vosotros sois uno en Cristo Jesús.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'La escena es realista: en las sinagogas cristianas, los asientos estaban jerarquizados según estatus. Santiago denuncia el "mal razonamiento" (dielogisasthe) que reproduce en la asamblea la jerarquía del mundo. La ropa espléndida y el anillo de oro eran marcadores de patronazgo; el estrado era el lugar del inferior. La eucaristía social se rompe cuando se aplica la lógica del foro.'} },
  { id:'s13', x:620, y:200, cat:'esperanza', title:'Herederos del reino', ref:'Stg 2:5', verses:[{ref:'Stg 2:5',text:'Hermanos míos amados, oíd: ¿No ha elegido Dios a los pobres de este mundo, para hacerlos ricos en fe y herederos del reino que ha prometido a los que le aman?'},{ref:'1 Sa 2:8',text:'Levanta del polvo al pobre, y del muladar exalta al menesteroso, para hacerle sentarse con príncipes y heredar un trono de gloria; porque de Jehová son las columnas de la tierra, y él afirmó sobre ellas el mundo.'},{ref:'Lc 6:20',text:'Y alzando los ojos hacia sus discípulos, decía: Bienaventurados vosotros los pobres, porque vuestro es el reino de Dios.'}], comment:{author:'Síntesis basada en N.T. Wright · Early Christian Letters for Everyone',text:'La elección de los pobres es eco del cántico de Ana (1 Sa 2:8) y de la primera bienaventuranza (Lc 6:20). "Pobres en el mundo pero ricos en fe" resume la subversión escatológica del evangelio. El reino prometido a los que aman a Dios es herencia de los que el mundo desprecia. Santiago no romantiza la pobreza: anuncia la elección divina que invierte los criterios del honor.'} },
  { id:'s14', x:850, y:200, cat:'pacto', title:'La ley real: amar al prójimo', ref:'Stg 2:8', verses:[{ref:'Stg 2:8',text:'Si en verdad cumplís la ley real, conforme a la Escritura: Amarás a tu prójimo como a ti mismo, bien hacéis;'},{ref:'Lv 19:18',text:'No te vengarás, ni guardarás rencor a los hijos de tu pueblo, sino amarás a tu prójimo como a ti mismo. Yo Jehová.'},{ref:'Mt 22:39',text:'Y el segundo es semejante: Amarás a tu prójimo como a ti mismo.'}], comment:{author:'Síntesis basada en Richard Hays · The Moral Vision of the New Testament',text:'Santiago llama "ley real" (nomos basilikos) al mandamiento del Levítico porque el Rey la promulgó y el Reino la rige. Jesús lo elevó como segundo gran mandamiento (Mt 22:39). La "ley real" juzga el favoritismo (v.1): si amas al prójimo como a ti mismo, no puedes exaltar al rico y humillar al pobre. La ética del Reino es la hermenéutica de toda la ley.'} },
  { id:'s15', x:620, y:320, cat:'pacto', title:'Toda la ley o nada', ref:'Stg 2:10-11', verses:[{ref:'Stg 2:10',text:'Porque cualquiera que guardare toda la ley, pero ofendiere en un punto, se hace culpable de todos.'},{ref:'Dt 27:26',text:'Maldito el que no confirmare las palabras de esta ley para hacerlas. Y dirá todo el pueblo: Amén.'},{ref:'Gá 3:10',text:'Porque todos los que dependen de las obras de la ley están bajo maldición, pues escrito está: Maldito todo aquel que no permaneciere en todas las cosas escritas en el libro de la ley, para hacerlas.'}], comment:{author:'Síntesis basada en Thomas Schreiner · James (BECNT) / New Testament Theology',text:'La unidad de la ley impide el "cumplimiento parcial": ofender en un punto hace culpable de todos, porque la ley es un todo orgánico. Santiago cita el sexto y séptimo mandamiento (no matarás, no cometerás adulterio) como muestra. La lógica es la misma de Gá 3:10: la ley entera exige obediencia entera. El favoritismo es violación de la unidad legal.'} },
  { id:'s16', x:850, y:320, cat:'esperanza', title:'Ley de libertad', ref:'Stg 2:12-13', verses:[{ref:'Stg 2:12-13',text:'Así hablad, y así proceded, como los que habéis de ser juzgados por la ley de la libertad. Porque juicio sin misericordia se hará con aquel que no hiciere misericordia; y la misericordia triunfa sobre el juicio.'},{ref:'Sal 18:25',text:'Con el misericordioso te mostrarás misericordioso, y recto para con el recto varón;'},{ref:'Mt 5:7',text:'Bienaventurados los misericordiosos, porque ellos alcanzarán misericordia.'}], comment:{author:'Síntesis basada en Peter Davids · The Epistle of James (NIGTC)',text:'La "ley de la libertad" (1:25; 2:12) no es ley abolida sino ley interiorizada por el Espíritu. El juicio final será según misericordia: el que no la practicó será juzgado sin ella. La frase "la misericordia triunfa sobre el juicio" (katakauchatai) personifica la misericordia como vencedora. El creyente vive bajo el reinado misericordioso que juzga con la misma medida con que se midió (Mt 7:2).'} },
  { id:'s17', x:620, y:440, cat:'iglesia', title:'Fe sin obras está muerta', ref:'Stg 2:14-17', verses:[{ref:'Stg 2:17',text:'Así también la fe, si no tiene obras, es muerta en sí misma.'},{ref:'Pr 14:31',text:'El que oprime al pobre afrenta a su Hacedor; mas el que tiene misericordia del pobre, lo honra.'},{ref:'1 Jn 3:17-18',text:'Pero el que tiene bienes de este mundo y ve a su hermano tener necesidad, y cierra contra él su corazón, ¿cómo mora el amor de Dios en él? Hijitos, no amemos de palabra ni de lengua, sino de hecho y en verdad.'}], comment:{author:'Síntesis basada en Martín Lutero · Prefacio a la Epístola de Santiago (1522)',text:'Lutero, aunque dudó del estatus canónico de Santiago ("epístola de paja" comparada con Juan, Romanos, Gálatas y 1 Pedro), comprendió su tesis: una fe sin obras es fe muerta. El problema no es la fe sino su cadaveridad. La pregunta "¿puede esa fe salvarle?" (v.14) es retórica: la fe que no obra no es fe, sólo confesión. Lutero y Santiago coinciden si se distingue fe verdadera (que obra) de fe historica (que sólo asiente).'} },
  { id:'s18', x:850, y:440, cat:'cristo', title:'Los demonios creen y tiemblan', ref:'Stg 2:18-19', verses:[{ref:'Stg 2:19',text:'Tú crees que Dios es uno; bien haces. También los demonios creen, y tiemblan.'},{ref:'Dt 6:4',text:'Oye, Israel: Jehová nuestro Dios, Jehová uno es.'},{ref:'Mc 5:7',text:'Y clamando a gran voz, dijo: ¿Qué tienes conmigo, Jesús, Hijo del Dios Altísimo? Te conjuro por Dios que no me atormentes.'}], comment:{author:'Síntesis basada en Juan Calvino · Comentario a la Epístola de Santiago',text:'Santiago cita el Shema (Dt 6:4) como contenido de la fe ortodoxa. Los demonios también lo confiesan (cf. Mc 5:7) y, sin embargo, no se salvan: la ortodoxia sin obediencia es demoniaca. Calvino matiza: la fe verdadera "nunca está sola" (sola fide numquam sola), siempre produce obras. El problema es la fe meramente intelectual, no la fe justificante que abraza a Cristo con afecto filial.'} },
  { id:'s19', x:620, y:560, cat:'pacto', title:'Abraham, justificado por obras', ref:'Stg 2:20-24', verses:[{ref:'Stg 2:21',text:'¿No fue justificado por las obras Abraham nuestro padre, cuando ofreció a su hijo Isaac sobre el altar?'},{ref:'Gn 22:9-10',text:'Y llegaron al lugar que Dios le había dicho; y edificó Abraham allí un altar, y compuso la leña, y ató a Isaac su hijo, y lo puso en el altar sobre la leña. Y extendió Abraham su mano y tomó el cuchillo para degollar a su hijo.'},{ref:'Ro 4:2-3',text:'Porque si Abraham fue justificado por las obras, tiene de qué gloriarse, pero no para con Dios. Porque ¿qué dice la Escritura? Creyó Abraham a Dios, y le fue contado por justicia.'}], comment:{author:'Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus',text:'El Akedah (atadura de Isaac, Gn 22) es la obra que completa la fe de Abraham. Gn 15:6 (fe) y Gn 22 (obras) no se contradicen: la fe justificante madura en obras justificadoras. Pablo (Ro 4) y Santiago miran caras distintas del mismo prisma: Pablo responde a legalistas que querían circuncidar; Santiago a antinomistas que vaciaban la fe de fruto.'} },
  { id:'s20', x:850, y:560, cat:'pacto', title:'Rahab justificada por obras', ref:'Stg 2:25-26', verses:[{ref:'Stg 2:25',text:'Asimismo también Rahab la ramera, ¿no fue justificada por obras, cuando recibió a los mensajeros y los envió por otro camino?'},{ref:'Jos 2:4',text:'Y la mujer había tomado a los dos varones y los había escondido; y dijo: Es verdad que unos varones vinieron a mí, pero no supe de dónde eran.'},{ref:'He 11:31',text:'Por la fe Rahab la ramera no pereció juntamente con los desobedientes, habiendo recibido a los espías en paz.'}], comment:{author:'Síntesis basada en Scot McKnight · The Letter of James (NIV Application)',text:'Santiago añade a Abraham una extranjera y prostituta: Rahab (Jos 2; 6:22-25). La justificación no es privilegio étnico ni de género. Hebreos 11:31 celebra su fe; Santiago celebra sus obras: recibió y envió. La pareja Abraham-Rahab encuadra el pueblo de Dios entre el patriarca y la marginal. La fe viva cruza fronteras geográficas, sexuales y morales.'} },
  { id:'s21', x:1160, y:80, cat:'iglesia', title:'Maestros y mayor juicio', ref:'Stg 3:1', verses:[{ref:'Stg 3:1',text:'Hermanos míos, no os hagáis muchos maestros, sabiendo que recibiremos mayor condenación.'},{ref:'Ez 3:18',text:'Cuando yo dijere al impío: De cierto morirás; y tú no le amonestares ni le hablares, para que el impío sea advertido de su mal camino a fin de que viva, el impío morirá por su pecado, pero su sangre demandaré de tu mano.'},{ref:'Mt 23:8',text:'Pero vosotros no queráis que os llamen Rabí; porque uno es vuestro Maestro, el Cristo, y todos vosotros sois hermanos.'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The Letter of James (AB)',text:'Santiago advierte contra la inflación del oficio magisterial. La "mayor condenación" (meizon krima) responde a la responsabilidad de modelar con la palabra y la vida. El maestro responde por su lengua (cf. v.2) y por su doctrina. Mt 23:8 desmantela los títulos jerárquicos: un solo Maestro, todos hermanos. El magisterio es servicio, no escalón de honor.'} },
  { id:'s22', x:1390, y:80, cat:'iglesia', title:'Todos ofendemos mucho', ref:'Stg 3:2', verses:[{ref:'Stg 3:2',text:'Porque todos ofendemos muchas veces. Si alguno no ofende en palabra, éste es varón perfecto, capaz también de refrenar todo el cuerpo.'},{ref:'Pr 10:19',text:'En las muchas palabras no falta pecado; mas el que refrena sus labios es prudente.'},{ref:'1 Jn 1:8',text:'Si decimos que no tenemos pecado, nos engañamos a nosotros mismos, y la verdad no está en nosotros.'}], comment:{author:'Síntesis basada en Agustín de Hipona · Sermón sobre la lengua (Enarrationes in Psalmos)',text:'La universalidad del pecado lingüístico ("todos ofendemos") humilla al maestro. Para Agustín, la lengua es el órgano donde se manifiesta la condición caída: ¿quién puede dominar este miembro inquieto? El "varón perfecto" (teleios anēr) no es impecable sino maduro en el dominio de la palabra. Quien controla la lengua controla el cuerpo entero: la lengua es el timón del ser.'} },
  { id:'s23', x:1160, y:200, cat:'iglesia', title:'Freno y timón', ref:'Stg 3:3-5', verses:[{ref:'Stg 3:4-5',text:'Mirad también las naves: aunque tan grandes, y llevadas de impetuosos vientos, son gobernadas con un muy pequeño timón por donde el que las gobierna quiere. Así también la lengua es un miembro pequeño, pero se jacta de grandes cosas.'},{ref:'Pr 18:21',text:'La muerte y la vida están en poder de la lengua, y el que la ama comerá de sus frutos.'},{ref:'Mt 12:34',text:'¡Generación de víboras! ¿Cómo podéis hablar lo bueno, siendo malos? Porque de la abundancia del corazón habla la boca.'}], comment:{author:'Síntesis basada en William Barclay · The Letters of James and Peter (DSB)',text:'Dos metáforas sapienciales: el freno del caballo y el timón del barco. Ambas son pequeñas pero decisivas. Santiago relee Pr 18:21 con imágenes náuticas y ecuestres. La lengua "se jacta" (megalauchelei) de grandes cosas porque su pequeñez engaña. El sabio reconoce en lo pequeño el principio de gobierno: el timón no niega el viento, pero decide el rumbo.'} },
  { id:'s24', x:1390, y:200, cat:'iglesia', title:'La lengua es un fuego', ref:'Stg 3:6-8', verses:[{ref:'Stg 3:6',text:'Y la lengua es un fuego, un mundo de maldad. La lengua está puesta entre nuestros miembros, y contamina todo el cuerpo, e inflama la rueda de la creación, y ella misma es inflamada por el infierno.'},{ref:'Pr 16:27',text:'El hombre inicuo cava en busca de mal, y en sus labios hay como fuego abrasador.'},{ref:'Mt 15:11',text:'No lo que entra en la boca contamina al hombre; mas lo que sale de la boca, esto contamina al hombre.'}], comment:{author:'Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas',text:'Crisóstomo subraya la gradación: la lengua es fuego, mundo de maldad, contaminante del cuerpo, inflamadora del "ciclo de la creación" (trochos tēs geneseōs). Su fuente es la gehenna (Mt 5:22). El paralelo con Mt 15:11 es directo: lo que sale de la boca contamina. La lengua es manifestación del infierno en el micrófono del corazón. Sólo el Espíritu puede apagar este fuego.'} },
  { id:'s25', x:1160, y:320, cat:'cristo', title:'Bendecir y maldecir', ref:'Stg 3:9-12', verses:[{ref:'Stg 3:9',text:'Con ella bendecimos al Dios y Padre, y con ella maldecimos a los hombres, que están hechos a la semejanza de Dios.'},{ref:'Gn 1:26',text:'Entonces dijo Dios: Hagamos al hombre a nuestra imagen, conforme a nuestra semejanza, y señoree en los peces del mar, en las aves de los cielos, en las bestias, en toda la tierra, y en todo animal que se arrastra sobre la tierra.'},{ref:'Mt 12:34',text:'¡Generación de víboras! ¿Cómo podéis hablar lo bueno, siendo malos? Porque de la abundancia del corazón habla la boca.'}], comment:{author:'Síntesis basada en Matthew Henry · Comentario bíblico completo',text:'La contradicción es teológica: la misma boca bendice a Dios y maldice al hombre creado a su imagen (Gn 1:26). La imagen Dei es el fundamento de la dignidad del prójimo: maldecirlo es maldecir el retrato divino. Henry recuerda Mt 12:34: de la abundancia del corazón habla la boca. La doble lengua revela un corazón dividido, síntoma de doble ánimo (1:8).'} },
  { id:'s26', x:1390, y:320, cat:'iglesia', title:'¿Quién es sabio y entendido?', ref:'Stg 3:13', verses:[{ref:'Stg 3:13',text:'¿Quién es sabio y entendido entre vosotros? Muestre por la buena conducta sus obras en sabia mansedumbre.'},{ref:'Pr 11:2',text:'Cuando viene la soberbia, viene también la deshonra; mas con los humildes está la sabiduría.'},{ref:'Mt 5:5',text:'Bienaventurados los mansos, porque ellos recibirán la tierra por heredad.'}], comment:{author:'Síntesis basada en Herman Bavinck · Réforme dogmatique (Sabiduría y teología práctica)',text:'Santiago recupera la pregunta sapiencial: ¿quién es sabio? La respuesta no es teórica sino ética: mostrar obras en "mansedumbre de sabiduría" (praütēti sophias). Bavinck subraya que la sabiduría bíblica se verifica en conducta, no en discurso. Mt 5:5 (la bienaventuranza de los mansos) fundamenta la nueva aristocracia del Reino: los sabios son los mansos, no los oradores.'} },
  { id:'s27', x:1160, y:440, cat:'iglesia', title:'Sabiduría terrenal y diabólica', ref:'Stg 3:14-16', verses:[{ref:'Stg 3:15',text:'Porque esta sabiduría no es la que desciende de lo alto, sino terrenal, animal, diabólica.'},{ref:'Pr 6:16-19',text:'Seis cosas aborrece Jehová, y aun siete abomina su alma: los ojos altivos, la lengua mentirosa, las manos derramadoras de sangre inocente, el corazón que maquina pensamientos inicuos, los pies presurosos para correr al mal, el testigo falso que habla mentiras, y el que siembra discordia entre hermanos.'},{ref:'2 Co 12:20',text:'Pues me temo que cuando llegue, no os halle tales como quiero, y yo sea hallado de vosotros cual no queréis; que haya entre vosotros contiendas, envidias, iras, disensiones, detracciones, murmuraciones, arrogancias, desórdenes;'}], comment:{author:'Síntesis basada en Ben Witherington · Jesus the Sage and the Letter of James',text:'Tres adjetivos califican la sabiduría falsa: terrenal (epigeios), animal (psuchikē), diabólica (daimoniōdēs). Es la antítesis de la sabiduría de lo alto. Don hay celos y ambición, hay desorden (akatastasia) y toda obra perversa. Witherington muestra el paralelo con 2 Co 12:20: las obras de la carne son ruido comunitario. La sabiduría sin paz es estrategia del maligno.'} },
  { id:'s28', x:1390, y:440, cat:'esperanza', title:'Sabiduría de lo alto', ref:'Stg 3:17', verses:[{ref:'Stg 3:17',text:'Pero la sabiduría que es de lo alto es primeramente pura, después pacífica, amable, benigna, llena de misericordia y de buenos frutos, sin incertidumbre ni hipocresía.'},{ref:'Is 32:17',text:'Y el efecto de la justicia será paz; y la labor de la justicia, reposo y seguridad para siempre.'},{ref:'Gá 5:22-23',text:'Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley.'}], comment:{author:'Síntesis basada en N.T. Wright · Early Christian Letters for Everyone',text:'Siete adjetivos describen la sabiduría celestial: pura, pacífica, amable, benigna, misericordiosa, fructífera, sincera. La secuencia contrasta con los siete vicios de Pr 6:16-19. Wright observa el paralelo con el fruto del Espíritu (Gá 5:22-23): sabiduría y Espíritu coinciden en la praxis. La pureza encabeza la lista porque sin ella las demás virtudes se falsifican.'} },
  { id:'s29', x:1160, y:560, cat:'esperanza', title:'Pacificadores siembran paz', ref:'Stg 3:18', verses:[{ref:'Stg 3:18',text:'Y el fruto de justicia se siembra en paz para aquellos que hacen paz.'},{ref:'Sal 34:14',text:'Apártate del mal, y haz el bien; busca la paz, y síguela.'},{ref:'Mt 5:9',text:'Bienaventurados los pacificadores, porque ellos serán llamados hijos de Dios.'}], comment:{author:'Síntesis basada en John Piper · Sermons on James (Desiring God)',text:'El fruto de justicia se siembra "en paz" y por "los que hacen paz" (eirēnopoioi). La justicia y la paz son gemelas (Sal 85:10). Piper subraya la metáfora agrícola: la paz es el terreno donde la justicia fructifica. Mt 5:9 hace de los pacificadores hijos de Dios: la paz activa es semejanza filial. No basta evitar conflictos: hay que producir paz.'} },
  { id:'s30', x:1390, y:560, cat:'esperanza', title:'Fruto de justicia en paz', ref:'Stg 3:17-18', verses:[{ref:'Stg 3:17-18',text:'Pero la sabiduría que es de lo alto es primeramente pura, después pacífica, amable, benigna, llena de misericordia y de buenos frutos, sin incertidumbre ni hipocresía. Y el fruto de justicia se siembra en paz para aquellos que hacen paz.'},{ref:'Os 10:12',text:'Sembrad para vosotros en justicia, segad para vosotros en misericordia; haced para vosotros barbecho; porque es el tiempo de buscar a Jehová, hasta que venga y os enseñe justicia.'},{ref:'He 12:11',text:'Es verdad que ninguna disciplina al presente parece ser causa de gozo, sino de tristeza; pero después da fruto apacible de justicia a los que en ella han sido ejercitados.'}], comment:{author:'Síntesis basada en Richard Hays · The Conversion of the Imagination',text:'Hays muestra que Santiago fusiona imágenes agrícolas veterotestamentarias (Os 10:12; Sal 85:10-13) con la bienaventuranza pacificadora (Mt 5:9). La justicia no se impone: se siembra. La siembra exige paciencia de agricultor (cf. 5:7). He 12:11, en su contexto, también une disciplina y fruto de justicia: la sabiduría del Reino madura en surcos de paz.'} },
  { id:'s31', x:80, y:720, cat:'iglesia', title:'Guerras y contiendas', ref:'Stg 4:1-3', verses:[{ref:'Stg 4:1',text:'¿De dónde vienen las guerras y los pleitos entre vosotros? ¿No es de vuestras pasiones, las cuales combaten en vuestros miembros?'},{ref:'Pr 13:10',text:'Ciertamente la soberbia concebirá contienda; mas los que se aconsejan, tendrán sabiduría.'},{ref:'1 Pe 2:11',text:'Amados, yo os ruego como a extranjeros y peregrinos, que os abstengáis de los deseos carnales que batallan contra el alma,'}], comment:{author:'Síntesis basada en Thomas Schreiner · James (BECNT) / New Testament Theology',text:'Santiago diagnostica el conflicto comunitario con categoría militar: "guerras y batallas" (polemoi kai machai). Su origen son los "placeres" (hēdonai) que combaten en los miembros. 1 Pe 2:11 usa la misma antropología de deseos en guerra. La codicia frustrada (v.2) mata la oración: pedís y no recibís porque pedís mal, para gastar en placeres. La liturgia y la libido son inseparables.'} },
  { id:'s32', x:310, y:720, cat:'pacto', title:'Amistad con el mundo', ref:'Stg 4:4-5', verses:[{ref:'Stg 4:4',text:'¡Adúlteros y adúlteras!, ¿no sabéis que la amistad del mundo es enemistad contra Dios? Cualquiera, pues, que quiera ser amigo del mundo se constituye enemigo de Dios.'},{ref:'Os 3:1',text:'Dijo Jehová otra vez: Ve, ama a una mujer amada de su compañero, y adúltera; como el amor de Jehová para con los hijos de Israel, los cuales miran a dioses ajenos, y aman las tortas de uvas pasas.'},{ref:'1 Jn 2:15',text:'No améis al mundo, ni las cosas que están en el mundo. Si alguno ama al mundo, el amor del Padre no está en él.'}], comment:{author:'Síntesis basada en Ralph Martin · James (WBC)',text:'El lenguaje de adulterio es del AT profético (Os 1-3; Jer 3): la alianza con Dios es nupcial, la infidelidad es idolatría. "Amistad con el mundo" (philia tou kosmou) no es relación con la creación buena sino con el sistema rebelde. 1 Jn 2:15 formula la misma lógica. El Espíritu que habita en nosotros "tiende a envidia" (v.5): celo nupcial de Dios por su pueblo.'} },
  { id:'s33', x:80, y:840, cat:'esperanza', title:'Mayor gracia a humildes', ref:'Stg 4:6', verses:[{ref:'Stg 4:6',text:'Pero él da mayor gracia. Por esto dice: Dios resiste a los soberbios, y da gracia a los humildes.'},{ref:'Pr 3:34',text:'Ciertamente él escarnecerá a los escarnecedores, y a los humildes dará gracia.'},{ref:'1 Pe 5:5',text:'Igualmente, jóvenes, estad sujetos a los ancianos; y todos, sumisos unos a otros, revestíos de humildad; porque: Dios resiste a los soberbios, y da gracia a los humildes.'}], comment:{author:'Síntesis basada en Craig Blomberg · James (ECNT)',text:'Santiago y Pedro (1 Pe 5:5) citan el mismo Proverbios 3:34, mostrando un fondo catequético común. "Mayor gracia" (meizona charin) responde al "mayor juicio" de los maestros (3:1) y al "mayor pecado" del orgullo. La antítesis soberbia-humildad estructura toda la sección: la humildad no es virtud natural sino don que la gracia activa en el que se postra.'} },
  { id:'s34', x:310, y:840, cat:'pacto', title:'Someteos a Dios', ref:'Stg 4:7-10', verses:[{ref:'Stg 4:7',text:'Someteos, pues, a Dios; resistid al diablo, y huirá de vosotros.'},{ref:'Dt 13:4',text:'Tras Jehová vuestro Dios andaréis, y a él temeréis, guardaréis sus mandamientos y escucharéis su voz, a él serviréis, y a él os aferraréis.'},{ref:'Ef 4:27',text:'ni deis lugar al diablo.'}], comment:{author:'Síntesis basada en Peter Davids · The Epistle of James (NIGTC)',text:'Cuatro imperativos enlazados: someteos, resistid, acercaos, limpiaos. La secuencia es litúrgica: la sumisión a Dios precede a la resistencia al diablo. Dt 13:4 fundamenta el "andar tras Jehová". Ef 4:27 confirma la misma táctica: no dar lugar al maligno. El lamento y la exaltación (v.9-10) remiten al Magníficat (Lc 1:52): Dios exalta al humillado.'} },
  { id:'s35', x:80, y:960, cat:'pacto', title:'Un solo legislador y juez', ref:'Stg 4:11-12', verses:[{ref:'Stg 4:11',text:'Hermanos, no murmuréis los unos de los otros. El que murmura del hermano y juzga a su hermano, murmura de la ley y juzga a la ley; pero si juzgas a la ley, no eres hacedor de la ley, sino juez.'},{ref:'Lv 19:16',text:'No andarás chismeando entre tu pueblo. No atentarás contra la vida de tu prójimo. Yo Jehová.'},{ref:'Mt 7:1',text:'No juzguéis, para que no seáis juzgados.'}], comment:{author:'Síntesis basada en Douglas Moo · The Letter of James (PNTC)',text:'Murmurar del hermano es juzgar a la ley (que manda amar al prójimo, 2:8) y usurpar el lugar del único Legislador y Juez. Lv 19:16 prohíbe el chisme en el mismo capítulo del "amarás a tu prójimo". Mt 7:1-2 articula la misma lógica: el que juzga se coloca bajo juicio. Sólo Dios, que puede salvar y destruir, es Juez; el creyente es receptor, no legislador.'} },
  { id:'s36', x:310, y:960, cat:'esperanza', title:'Vanidad de los planes', ref:'Stg 4:13-16', verses:[{ref:'Stg 4:14',text:'¿No sabéis lo que será mañana? Porque ¿qué es vuestra vida? Ciertamente es neblina que se aparece por un poco de tiempo, y luego se desvanece.'},{ref:'Pr 27:1',text:'No te jactes del día de mañana; porque no sabes qué dará de sí el día.'},{ref:'Lc 12:20',text:'Mas Dios le dijo: Necio, esta noche vienen a pedirte tu alma; y lo que has provisto, ¿de quién será?'}], comment:{author:'Síntesis basada en William Barclay · The Letters of James and Peter (DSB)',text:'La vida es "atmis" (vapor, neblina), palabra que reaparece en 1 Pe 1:24 citando Is 40. Barclay muestra que el problema no es planificar sino jactarse sin la cláusula "si el Señor quiere" (v.15). La sabiduría reconoce la contingencia: el comerciante de Jasón y los planes de Hechos 18:21 ilustran la piedad cristiana del "si el Señor quiere". La jactancia es ateísmo práctico.'} },
  { id:'s37', x:80, y:1080, cat:'iglesia', title:'Pecar es no hacer el bien', ref:'Stg 4:17', verses:[{ref:'Stg 4:17',text:'y al que sabe hacer lo bueno, y no lo hace, le es pecado.'},{ref:'Lv 5:17',text:'Finalmente, si una persona pecare, o hiciere alguna de todas aquellas cosas que por mandamiento de Jehová no se han de hacer, aun sin hacerlo a sabiendas, es culpable, y llevará su pecado.'},{ref:'Lc 12:47',text:'Aquel siervo que, conociendo la voluntad de su señor, no se preparó, ni hizo conforme a su voluntad, recibirá muchos azotes;'}], comment:{author:'Síntesis basada en Scot McKnight · The Letter of James (NIV Application)',text:'Santiago amplía la categoría de pecado: no sólo hacer el mal, sino omitir el bien. Es eco de Lv 5:17 (pecado por omisión) y de Lc 12:47 (siervo que sabía y no hizo). La ética del Reino es proactiva: el conocimiento crea obligación. McKnight subraya que esta cláusula sella la unidad temática de la carta: la fe verdadera no es sólo evitar el mal, sino hacer el bien conocido.'} },
  { id:'s38', x:310, y:1080, cat:'esperanza', title:'Lamentos a los ricos opresores', ref:'Stg 5:1-3', verses:[{ref:'Stg 5:1',text:'¡Vamos ahora, ricos! Llorad y aullad por las miserias que os vendrán.'},{ref:'Sal 73:19',text:'¡Cómo son asolados de repente! Desaparecen, perecen por causa de la iniquidad.'},{ref:'Lc 6:24',text:'Mas ¡ay de vosotros, ricos! porque ya tenéis vuestro consuelo.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'El "¡Vamos ahora!" (age nyn) introduce tres ayes proféticos contra ricos opresores. Lc 6:24 ("¡ay de vosotros, ricos!") es el contrapeso de la bienaventuranza a los pobres. Las riquezas "se pudren" y las ropas "son comidas por la polilla" (cf. Mt 6:19): el oro y la ropa, íconos de estatus, se vuelven testigos de cargo. El dinero, ídolo oculto, será expuesto.'} },
  { id:'s39', x:80, y:1200, cat:'pacto', title:'El salario clama al Señor', ref:'Stg 5:4', verses:[{ref:'Stg 5:4',text:'He aquí, clama el jornal de los obreros que han cosechado vuestras tierras, el cual por engaño no les ha sido pagado por vosotros; y los clamores de los que habían segado han entrado en los oídos del Señor de los ejércitos.'},{ref:'Lv 19:13',text:'No oprimirás a tu prójimo, ni le robarás. No retendrás el salario del jornalero de tu hermano hasta el día siguiente.'},{ref:'Col 4:1',text:'Amos, haced lo que es justo y recto con vuestros siervos, sabiendo que también vosotros tenéis un Amo en los cielos.'}], comment:{author:'Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus',text:'La justicia social es teología: el salario retenido "clama" como la sangre de Abel (Gn 4:10) y llega "a los oídos del Señor de los ejércitos" (Sabaoth). Lv 19:13 ya prohibía retener el jornal. Bauckham subraya que el título "Señor de los ejércitos" evoca el Dios guerrero de Israel en defensa del oprimido. La economía es terreno escatológico.'} },
  { id:'s40', x:310, y:1200, cat:'esperanza', title:'Engordados para matanza', ref:'Stg 5:5-6', verses:[{ref:'Stg 5:5',text:'Habéis vivido en deleites sobre la tierra, y disipado; habéis nutrido vuestros corazones como en día de matanza.'},{ref:'Jer 12:3',text:'Y tú, oh Jehová, me conoces; me has visto, y probado mi corazón para contigo; arástralos como a ovejas para el matadero, y señálalos para el día de la destrucción.'},{ref:'1 Co 10:11',text:'Y estas cosas les acontecieron como ejemplos, y están escritas para amonestarnos a nosotros, en quienes han llegado a cabo los fines de los siglos.'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The Letter of James (AB)',text:'La metáfora del ganado engordado para el sacrificio evoca Jer 12:3 y el "día de matanza" profético (Jer 25:34). Los ricos son bestias que ignoran su propio destino. El justo (v.6) es víctima, como el Siervo de Is 53. Johnson lee este pasaje en clave de teología del martirio: la opresión es ya escatología activa; el día del Señor se decide en cómo se trata al justo.'} },
  { id:'s41', x:620, y:720, cat:'esperanza', title:'Paciencia del agricultor', ref:'Stg 5:7-8', verses:[{ref:'Stg 5:7-8',text:'Por tanto, hermanos, tened paciencia hasta la venida del Señor. Mirad cómo el labrador espera el precioso fruto de la tierra, aguardando con paciencia, hasta que reciba la lluvia temprana y la tardía. Tened también vosotros paciencia, y afirmad vuestros corazones, porque la venida del Señor se acerca.'},{ref:'Is 30:18',text:'Por tanto, Jehová esperará para tener piedad de vosotros, y por tanto, será exaltado para tener misericordia de vosotros; porque Jehová es Dios de justicia; bienaventurados todos los que confían en él.'},{ref:'2 Pe 3:9',text:'El Señor no retarda su promesa, según algunos la tienen por tardanza, sino que es paciente para con nosotros, no queriendo que ninguno perezca, sino que todos procedan al arrepentimiento.'}], comment:{author:'Síntesis basada en N.T. Wright · Early Christian Letters for Everyone',text:'La parusía ("venida del Señor") es horizonte activo de la paciencia. La metáfora del agricultor une lluvia temprana (siembra) y tardía (cosecha): el ciclo agrícola de Palestina. Is 30:18 presenta a un Dios que también "espera". 2 Pe 3:9 articula la misma tensión: la paciencia divina es evangelio. La paciencia cristiana no es pasiva: afirma el corazón (v.8) en la promesa cierta.'} },
  { id:'s42', x:850, y:720, cat:'iglesia', title:'No os quejéis, hermanos', ref:'Stg 5:9', verses:[{ref:'Stg 5:9',text:'Hermanos, no os quejéis unos contra otros, para que no seáis condenados; he aquí, el juez está delante de la puerta.'},{ref:'Sal 50:6',text:'Y anunciarán los cielos su justicia, porque Dios es el juez. Selah'},{ref:'Mt 7:1-2',text:'No juzguéis, para que no seáis juzgados. Porque con el juicio con que juzgáis, seréis juzgados, y con la medida con que medís, os será medido.'}], comment:{author:'Síntesis basada en John Stott · La cruz de Cristo y otros estudios prácticos',text:'El verbo "quejarse" (stenazō) evoca el murmullo del desierto (Ex 16:2). La prohibición cierra el círculo del chismeo (4:11) y la murmuración. "El Juez está a la puerta" repite la escatología inminente: la parusía es también tribunal. Stott recuerda Mt 7:1-2: la medida con que medimos vuelve sobre nosotros. La comunidad que espera al Juez no puede erigirse en tribunal mutuo.'} },
  { id:'s43', x:620, y:840, cat:'esperanza', title:'Sufrir como los profetas', ref:'Stg 5:10-11', verses:[{ref:'Stg 5:10',text:'Hermanos míos, tomad por ejemplo de aflicción y de paciencia, a los profetas que hablaron en el nombre del Señor.'},{ref:'2 Cr 36:16',text:'Mas ellos hacían escarnio a los mensajeros de Dios, y menospreciaban sus palabras, burlándose de sus profetas, hasta que subió la ira de Jehová contra su pueblo, y no hubo más remedio.'},{ref:'Mt 5:12',text:'Gozaos y alegraos, porque vuestro galardón es grande en los cielos; porque así persiguieron a los profetas que vivieron antes que vosotros.'}], comment:{author:'Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado',text:'Los profetas son patrón de paciencia en el sufrimiento. 2 Cr 36:16 recuerda que Israel persiguió a sus profetas; Mt 5:12 convierte esa persecución en bienaventuranza. Bonhoeffer subraya que el discipulo no escoge su suerte: la hereda del perfil profético. Sufrir "en el nombre del Señor" es la marca apostólica. La paciencia profética es activa, no resignada: habla y aguarda.'} },
  { id:'s44', x:850, y:840, cat:'esperanza', title:'La paciencia de Job', ref:'Stg 5:11', verses:[{ref:'Stg 5:11',text:'He aquí, tenemos por bienaventurados a los que sufren. Habéis oído la paciencia de Job, y habéis visto el fin del Señor, que el Señor es muy misericordioso y piadoso.'},{ref:'Job 42:10',text:'Y quitó Jehová la aflicción de Job, cuando él hubo orado por sus amigos; y aumentó al doble Jehová todas las cosas que habían sido de Job.'},{ref:'He 6:15',text:'Y así, esperando con paciencia, alcanzó la promesa.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Epistle to the Hebrews and James (NICNT)',text:'Job es paradigma de paciencia, aunque Bruce recuerda que el Job bíblico también protesta y demanda explicaciones. La "paciencia de Job" (hypomonē) es resistencia fiel, no silencio sumiso. El "fin del Señor" (telos kyriou) remite a Job 42:10: la restauración doble. Santiago revela el corazón del Señor: "muy misericordio y compasivo" (polysplanchnos kai oiktirmōn), eco de Ex 34:6.'} },
  { id:'s45', x:620, y:960, cat:'iglesia', title:'No juréis de ninguna manera', ref:'Stg 5:12', verses:[{ref:'Stg 5:12',text:'Pero sobre todo, hermanos míos, no juréis, ni por el cielo, ni por la tierra, ni por ningún otro juramento; sino que vuestro sí sea sí, y vuestro no sea no, para que no caigáis en condenación.'},{ref:'Lv 19:12',text:'Y no juraréis falsamente por mi nombre, profanando así el nombre de tu Dios. Yo Jehová.'},{ref:'Mt 5:34-37',text:'Pero yo os digo: No juréis en ninguna manera; ni por el cielo, porque es el trono de Dios; ni por la tierra, porque es el estrado de sus pies; ni por Jerusalén, porque es la ciudad del gran Rey. Ni por tu cabeza jurarás, porque no puedes hacer blanco o negro un solo cabello. Pero sea vuestro hablar: Sí, sí; no, no; porque lo que es más de esto, de mal procede.'}], comment:{author:'Síntesis basada en Thomas Schreiner · James (BECNT)',text:'Santiago cita casi literalmente el Sermón del Monte (Mt 5:34-37). El "sobre todo" indica la importancia capital: la verdad del creyente no requiere garantías añadidas. Jurar por el cielo o por la tierra es instrumentalizar a Dios. Schreiner subraya la coherencia con Mt 23:16-22: todo juramento indirectamente invoca a Dios. El "sí, sí; no, no" es la palabra transfigurada por la gracia.'} },
  { id:'s46', x:850, y:960, cat:'iglesia', title:'Orar en la aflicción', ref:'Stg 5:13', verses:[{ref:'Stg 5:13',text:'¿Está alguno entre vosotros afligido? Haga oración. ¿Está alguno alegre? Cante alabanzas.'},{ref:'Sal 50:15',text:'E invócame en el día de la angustia; te libraré, y tú me honrarás.'},{ref:'Ef 5:19',text:'hablando entre vosotros con salmos, con himnos y cánticos espirituales, cantando y alzando alabanzas al Señor en vuestros corazones;'}], comment:{author:'Síntesis basada en Douglas Moo · The Letter of James (PNTC)',text:'Dos estados, dos respuestas litúrgicas: la aflicción se vuelve oración, la alegría se vuelve salmo. Moo muestra la integración de vida y liturgia: no hay zona neutral. Sal 50:15 invita a invocar en la angustia; Ef 5:19 articula la alabanza llena del Espíritu. La iglesia que ora y canta en cada estado vive la presencia de Dios en la alternancia de las estaciones humanas.'} },
  { id:'s47', x:620, y:1080, cat:'cristo', title:'Oración de fe salva al enfermo', ref:'Stg 5:14-15', verses:[{ref:'Stg 5:14-15',text:'¿Está alguno enfermo entre vosotros? Llame a los ancianos de la iglesia, y oren por él, ungiéndole con aceite en el nombre del Señor. Y la oración de fe salvará al enfermo, y el Señor lo levantará; y si hubiere cometido pecados, le serán perdonados.'},{ref:'Is 53:5',text:'Mas él herido fue por nuestras rebeliones, molido por nuestros pecados; el castigo de nuestra paz fue sobre él, y por su llaga fuimos nosotros curados.'},{ref:'Mc 6:13',text:'Y echaban fuera muchos demonios, y ungían con aceite a muchos enfermos, y los sanaban.'}], comment:{author:'Síntesis basada en Craig Blomberg · James (ECNT)',text:'El rito une unción (corporal/espiritual) e imposición de manos por los ancianos. Mc 6:13 muestra a los discípulos ungiendo enfermos: la práctica es apostólica. "Salvará" (sōsei) y "levantará" (egersei) tienen resonancia escatológica. La conexión con el perdón (v.15b) revela que la enfermedad puede tener raíz espiritual, aunque no siempre. La sanidad integra cuerpo, alma y comunidad.'} },
  { id:'s48', x:850, y:1080, cat:'iglesia', title:'Confesad y orad unos por otros', ref:'Stg 5:16', verses:[{ref:'Stg 5:16',text:'Confesaos vuestras ofensas unos a otros, y orad unos por otros, para que seáis sanados. La oración eficaz del justo puede mucho.'},{ref:'Lv 5:5',text:'Y será que cuando pecare en alguna de estas cosas, lo confesará aquello en que pecó,'},{ref:'1 Jn 1:9',text:'Si confesamos nuestros pecados, él es fiel y justo para perdonar nuestros pecados, y limpiarnos de toda maldad.'}], comment:{author:'Síntesis basada en Juan Calvino · Comentario a la Epístola de Santiago',text:'La confesión mutua (no sólo privada a Dios ni sólo al sacerdote) crea comunidad terapéutica. Calvino rechaza la confesión auricular obligatoria pero valora la mutua entre hermanos. La oración del justo "puede mucho" (polyschlei): el vocablo polý-ischyō es hapax del NT. La sanidad integral requiere honestidad relacional: no hay oración poderosa sin confesión compartida.'} },
  { id:'s49', x:620, y:1200, cat:'esperanza', title:'Elías: oración eficaz', ref:'Stg 5:17-18', verses:[{ref:'Stg 5:17-18',text:'Elías era hombre sujeto a pasiones semejantes a las nuestras, y oró fervientemente para que no lloviese, y no llovió sobre la tierra por tres años y seis meses. Y otra vez oró, y el cielo dio lluvia, y la tierra produjo su fruto.'},{ref:'1 R 17:1',text:'Entonces Elías tisbita, de los moradores de Galaad, dijo a Acab: Vive Jehová Dios de Israel, en cuya presencia estoy, que no habrá lluvia ni rocío en estos años, sino por mi palabra.'},{ref:'Lc 4:25',text:'Y en verdad os digo que muchas viudas había en Israel en los días de Elías, cuando el cielo fue cerrado por tres años y seis meses, y hubo una gran hambre en toda la tierra.'}], comment:{author:'Síntesis basada en William Barclay · The Letters of James and Peter (DSB)',text:'Elías no es superhombre: "hombre sujeto a pasiones semejantes a las nuestras" (homoiopathēs). El modelo es la oración del profeta (1 R 17:1; 18:42-45), no su heroísmo. Lc 4:25 recuerda los tres años y seis meses de sequía. Barclay subraya que la oración eficaz no requiere santidad heroica sino fidelidad profética: la oración mueve al cielo porque el cielo ya movió al orante.'} },
  { id:'s50', x:850, y:1200, cat:'esperanza', title:'Restaurar al errante', ref:'Stg 5:19-20', verses:[{ref:'Stg 5:19-20',text:'Hermanos, si alguno de entre vosotros se ha extraviado de la verdad, y alguno le hace volver, sepa que el que haga volver al pecador del error de su camino, salvará de muerte un alma, y cubrirá multitud de pecados.'},{ref:'Ez 34:4',text:'No fortalecisteis las débiles, ni curasteis la enferma; no vendasteis la quebrada, ni tornasteis al redil la perdida, ni buscasteis la perdida, sino que las habéis dominado con dureza y con violencia.'},{ref:'1 Pe 4:8',text:'Y sobre todo, tened entre vosotros ferviente amor; porque el amor cubrirá multitud de pecados.'}], comment:{author:'Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus',text:'La carta cierra con un encargo: restaurar al errante. "Extraviarse" (planēthē, cf. 1:16; 5:19) es desviarse de la verdad. La recuperación es salvación "de muerte" y cobertura "de multitud de pecados", eco de Pr 10:12 (citado por 1 Pe 4:8). Bauckham subraya que el epílogo es pastoral: la sabiduría de Santiago no se queda en denuncia, se vuelca en rescate. La teología termina en pastoral del retorno.'} },
];

const CONNECTIONS = [
  ['s1','s2'],
  ['s2','s3'],
  ['s3','s4'],
  ['s4','s5'],
  ['s5','s6'],
  ['s6','s7'],
  ['s7','s8'],
  ['s8','s9'],
  ['s9','s10'],
  ['s2','s5'],
  ['s6','s9'],
  ['s10','s11'],
  ['s11','s12'],
  ['s12','s13'],
  ['s13','s14'],
  ['s14','s15'],
  ['s15','s16'],
  ['s16','s17'],
  ['s17','s18'],
  ['s18','s19'],
  ['s19','s20'],
  ['s11','s14'],
  ['s17','s19'],
  ['s20','s21'],
  ['s21','s22'],
  ['s22','s23'],
  ['s23','s24'],
  ['s24','s25'],
  ['s25','s26'],
  ['s26','s27'],
  ['s27','s28'],
  ['s28','s29'],
  ['s29','s30'],
  ['s24','s25'],
  ['s27','s28'],
  ['s30','s31'],
  ['s31','s32'],
  ['s32','s33'],
  ['s33','s34'],
  ['s34','s35'],
  ['s35','s36'],
  ['s36','s37'],
  ['s37','s38'],
  ['s38','s39'],
  ['s39','s40'],
  ['s31','s34'],
  ['s38','s39'],
  ['s40','s41'],
  ['s41','s42'],
  ['s42','s43'],
  ['s43','s44'],
  ['s44','s45'],
  ['s45','s46'],
  ['s46','s47'],
  ['s47','s48'],
  ['s48','s49'],
  ['s49','s50'],
  ['s43','s44'],
  ['s47','s48'],
  ['s1','s50'],
  ['s2','s41'],
  ['s3','s26'],
  ['s5','s44'],
  ['s6','s31'],
  ['s7','s28'],
  ['s8','s25'],
  ['s9','s17'],
  ['s10','s39'],
  ['s11','s12'],
  ['s13','s19'],
  ['s14','s15'],
  ['s16','s35'],
  ['s17','s20'],
  ['s18','s19'],
  ['s22','s25'],
  ['s24','s31'],
  ['s25','s35'],
  ['s27','s32'],
  ['s28','s33'],
  ['s29','s41'],
  ['s31','s37'],
  ['s32','s38'],
  ['s34','s47'],
  ['s36','s42'],
  ['s38','s40'],
  ['s39','s46'],
  ['s41','s44'],
  ['s42','s50'],
  ['s44','s43'],
  ['s46','s49'],
  ['s48','s50'],
  ['s9','s37'],
  ['s15','s16'],
  ['s23','s24'],
];

const CLUSTERS = [
  [
    0,
    "PRUEBAS, SABIDURÍA Y LENGUA · Stg 1:1-27",
    "Pruebas, sabiduría y lengua",
    "Stg 1:1-27",
    "doce tribus, gozo en pruebas, pedir sabiduría, humilde y rico, corona de vida, tentación vs prueba, don perfecto, prontos para oír, hacedores de la palabra, religión pura"
  ],
  [
    1,
    "FE Y OBRAS, FAVORITISMO · Stg 2:1-26",
    "Fe y obras, favoritismo",
    "Stg 2:1-26",
    "no acepción de personas, rico y pobre, herederos del reino, ley real, toda la ley, ley de libertad, fe sin obras muerta, demonios creen, Abraham justificado, Rahab justificada"
  ],
  [
    2,
    "LA LENGUA Y LA SABIDURÍA · Stg 3:1-18",
    "La lengua y la sabiduría",
    "Stg 3:1-18",
    "maestros y mayor juicio, todos ofendemos, freno y timón, la lengua es fuego, bendecir y maldecir, ¿quién es sabio?, sabiduría terrenal, sabiduría de lo alto, pacificadores, fruto de justicia"
  ],
  [
    3,
    "CONFLICTOS, RIQUEZAS, PACIENCIA · Stg 4:1-5:6",
    "Conflictos, riquezas, paciencia",
    "Stg 4:1-5:6",
    "guerras y contiendas, amistad con el mundo, mayor gracia, someteos a Dios, un solo legislador, vanidad de los planes, pecar y no hacerlo, lamentos a los ricos, salario retenido, engordados para matanza"
  ],
  [
    4,
    "ORACIÓN Y RESTAURACIÓN · Stg 5:7-20",
    "Oración y restauración",
    "Stg 5:7-20",
    "paciencia del agricultor, no os quejéis, sufrir como los profetas, paciencia de Job, no juréis, oración en la aflicción, oración de fe, confesad mutuamente, Elías ora, restaurar al errante"
  ]
];

const INTRO = {
  "title": "Santiago",
  "subtitle": "Estructura del mapa · 5 grupos temáticos",
  "summary": "Santiago, hermano del Señor y columna de la iglesia de Jerusalén, escribe a \"las doce tribus en la dispersión\" una de las cartas más tempranas del NT (ca. 45-50 d.C.). Es el \"Proverbios del Nuevo Testamento\": sabiduría práctica, fe viva que produce obras, dominio de la lengua, advertencia contra el favoritismo y la riqueza opresora, paciencia en el sufrimiento, y oración eficaz. Su teología está profundamente marcada por el Sermón del Monte (Mt 5-7) y por la sabiduría sapiencial del AT (Proverbios, Job, Salmos). El célebre debate fe y obras (Stg 2:24) se complementa con Romanos 3:28: Abraham fue justificado por una fe que produce obras, no por una fe muerta. La carta pide una fe íntegra: sin doble ánimo, sin doble lengua, sin acepción de personas.",
  "why_order": "El orden sigue el flujo de la carta. (1) Saludo a las doce tribus, gozo en las pruebas, sabiduría pedida con fe, humilde y rico, corona de vida, tentación vs prueba, don perfecto de lo alto, prontos para oír, hacedores de la palabra, religión pura que ampara viudas y huérfanos (1:1-27). (2) El favoritismo en la asamblea, el rico y el pobre, los herederos del reino, la ley real del amor, la unidad de la ley, la ley de libertad, fe sin obras muerta, los demonios que creen y tiemblan, Abraham justificado por obras al ofrecer a Isaac, Rahab la ramera justificada por sus obras (2:1-26). (3) Los maestros y el mayor juicio, la lengua como freno y timón, la lengua como fuego de la gehena, la contradicción de bendecir y maldecir, ¿quién es sabio?, la sabiduría terrenal-diabólica, la sabiduría de lo alto, los pacificadores que siembran en paz el fruto de justicia (3:1-18). (4) Las guerras y contiendas nacidas del deseo, la amistad con el mundo como adulterio espiritual, la mayor gracia a los humildes, el someteos a Dios y resistid al diablo, el único Legislador y Juez, la vanidad de los planes sin \"si el Señor quiere\", el pecado de omisión, los lamentos a los ricos opresores cuyo salario clama, los engordados para el día de matanza (4:1-5:6). (5) La paciencia del agricultor hasta la parusía, el no quejarse mutuamente, el modelo de los profetas y de Job, el no jurar, la oración en la aflicción y el canto en la alegría, la unción de los ancianos, la confesión mutua, la oración eficaz de Elías, y el encargo final de restaurar al errante (5:7-20)."
};

const VERSIONS = {
  "sant-1:2-3": {
    "rvr1960": "Hermanos míos, tened por sumo gozo cuando os halléis en diversas pruebas, sabiendo que la prueba de vuestra fe produce paciencia.",
    "nvi": "Mis hermanos, consideren como sumo gozo el enfrentarse a diversas pruebas, porque ya saben que la prueba de su fe produce constancia.",
    "lbla": "Hermanos míos, tened por sumo gozo cuando os halléis en diversas pruebas, sabiendo que la prueba de vuestra fe produce paciencia.",
    "note": "La NVI traduce 'paciencia' como 'constancia' (hypomonē), destacando el carácter activo. La RVR y LBLA mantienen 'sumo gozo' para 'pasan charan' (considerad todo gozo). 'Peirasmos' (pruebas) abarca tanto prueba como tentación: el contexto decide. Las tres versiones preservan la paradoja: gozo en medio de pruebas, no a pesar de ellas. La prueba (dokimion) produce madurez mediante la perseverancia fiel."
  },
  "sant-1:5-6": {
    "rvr1960": "Y si alguno de vosotros tiene falta de sabiduría, pídala a Dios, el cual da a todos abundantemente y sin reproche, y le será dada. Pero pida con fe, no dudando nada; porque el que duda es semejante a la onda del mar, que es arrastrada por el viento y echada de una parte a otra.",
    "nvi": "Si a alguno de ustedes le falta sabiduría, pídala a Dios, y él se la dará, pues Dios da a todos generosamente sin menospreciar a nadie. Pero que pida con fe, sin dudar, porque quien duda es como las olas del mar, agitadas y llevadas de un lado a otro por el viento.",
    "lbla": "Pero si alguno de vosotros se halla falto de sabiduría, que la pida a Dios, el cual da a todos abundantemente y sin reproche, y le será dada. Pero que pida con fe, sin dudar; porque el que duda es semejante a la onda del mar, impulsada por el viento y echada de una parte a otra.",
    "note": "RVR 'abundantemente y sin reproche' traduce 'haplōs kai mē oneidizontos' (con sencillez y sin echar en cara). NVI parafrasea 'generosamente sin menospreciar'. La 'fe sin dudar' se opone al hombre de 'doble ánimo' (dipsychos, v.8). Las tres versiones coinciden en la imagen de la ola: el que duda es inestable como el mar agitado. La fe única recibe; la fe dividida oscila."
  },
  "sant-1:13": {
    "rvr1960": "Cuando alguno es tentado, no diga: Soy tentado por Dios; porque Dios no puede ser tentado por el mal, ni él tienta a nadie;",
    "nvi": "Que nadie, al ser tentado, diga: «Es Dios quien me tienta.» Porque Dios no puede ser tentado por el mal, ni tienta a nadie.",
    "lbla": "Que nadie diga cuando sea tentado: Soy tentado por Dios; porque Dios no puede ser tentado por el mal y él mismo no tienta a nadie.",
    "note": "El griego 'apeirastos kakōn' (no tentado por el mal / inexpertado en el mal) es hapax. Las tres versiones coinciden en la traducción, con matices: RVR 'no puede ser tentado', NVI 'no puede ser tentado', LBLA 'no puede ser tentado'. El punto teológico es decisivo: Dios no es fuente de tentación. La cadena del pecado (v.14-15) muestra que la tentación nace del propio deseo. Dios prueba (para refinar); el deseo tienta (para destruir)."
  },
  "sant-1:27": {
    "rvr1960": "La religión pura y sin mácula delante de Dios el Padre es esta: Visitar a los huérfanos y a las viudas en sus tribulaciones, y guardarse sin mancha del mundo.",
    "nvi": "La religión pura y sin mancha delante de Dios nuestro Padre es ésta: atender a los huérfanos y a las viudas en sus aflicciones, y conservarse limpio de la corrupción del mundo.",
    "lbla": "La religión pura y sin mácula delante de nuestro Dios y Padre es esta: visitar a los huérfanos y a las viudas en su aflicción, y guardarse sin mancha del mundo.",
    "note": "La RVR y LBLA conservan 'religión' (thrēskeia); la NVI también. 'Visitar' (RVR/LBLA) vs 'atender' (NVI): el griego 'episkeptesthai' implica visita con cuidado concreto, no mera inspección. La 'mancha del mundo' (kosmos como sistema rebelde) completa la dimensión social con la personal. La religión verdadera es bidimensional: solidaridad con el débil y pureza frente al mundo."
  },
  "sant-2:17": {
    "rvr1960": "Así también la fe, si no tiene obras, es muerta en sí misma.",
    "nvi": "Así también la fe, si no tiene obras, está completamente muerta.",
    "lbla": "Así también la fe, si no tiene obras, está muerta en sí misma.",
    "note": "Las tres versiones son prácticamente idénticas. NVI añade 'completamente' para reforzar 'nekra ... kath' heautēn' (muerta en sí misma). La tesis de Santiago: la fe sin obras no es fe débil sino fe muerta. Esto no contradice Romanos 3:28 (justificación por fe sin obras de la ley), porque Pablo combate el legalismo judaizante y Santiago combate el antinomismo. La fe verdadera siempre produce obras."
  },
  "sant-2:26": {
    "rvr1960": "Porque como el cuerpo sin espíritu está muerto, así también la fe sin obras está muerta.",
    "nvi": "Porque así como el cuerpo sin espíritu está muerto, así también la fe sin obras está muerta.",
    "lbla": "Porque así como el cuerpo sin espíritu está muerto, así también la fe sin obras está muerta.",
    "note": "Las tres versiones son idénticas. La analogía es antropológica: 'sōma' (cuerpo) sin 'pneuma' (espíritu/aliento) es cadáver; 'pistis' (fe) sin 'erga' (obras) es cadáver. La LXX de Gn 2:7 usa 'pneuma zōēs' para el aliento de vida. La fe que justifica respira obras; la fe sin obras ha perdido el aliento del Espíritu. Santiago cierra el capítulo con el sello del paralelismo."
  },
  "sant-3:9": {
    "rvr1960": "Con ella bendecimos al Dios y Padre, y con ella maldecimos a los hombres, que están hechos a la semejanza de Dios.",
    "nvi": "Con la lengua bendecimos a nuestro Señor y Padre, y con ella maldecimos a las personas, que han sido creadas a imagen de Dios.",
    "lbla": "Con ella bendecimos a nuestro Señor y Padre, y con ella maldecimos a los hombres, que han sido hechos a la semejanza de Dios.",
    "note": "La RVR 'Dios y Padre' traduce 'kyrion kai patera' (Señor y Padre); NVI y LBLA traducen 'Señor y Padre'. La 'semejanza' (RVR/LBLA, homoiōsis) vs 'imagen' (NVI, eikōn): el griego cita Gn 1:26 con 'kath' homoiōsin', NVI parafrasea con 'imagen' (eikōn del mismo versículo). La dignidad humana fundamenta la ética del habla: maldecir al hombre es atentar contra el retrato divino."
  },
  "sant-5:7-8": {
    "rvr1960": "Por tanto, hermanos, tened paciencia hasta la venida del Señor. Mirad cómo el labrador espera el precioso fruto de la tierra, aguardando con paciencia, hasta que reciba la lluvia temprana y la tardía. Tened también vosotros paciencia, y afirmad vuestros corazones, porque la venida del Señor se acerca.",
    "nvi": "Por tanto, hermanos, tengan paciencia hasta la venida del Señor. Vean cómo el agricultor aguarda el fruto precioso de la tierra, esperando con paciencia las lluvias de otoño y de primavera. Tengan también ustedes paciencia y afiancen sus corazones, porque la venida del Señor está cerca.",
    "lbla": "Por tanto, hermanos, sed pacientes hasta la venida del Señor. Mirad al labrador que espera el fruto precioso de la tierra, siendo paciente en ello, hasta que recibe la lluvia temprana y tardía. Sed también vosotros pacientes; fortaleced vuestros corazones, porque la venida del Señor se acerca.",
    "note": "Las tres versiones coinciden en la metáfora agrícola. NVI traduce 'lluvia temprana y tardía' como 'lluvias de otoño y primavera', explicitando el clima palestino. 'Makrothymeō' (tener paciencia larga) aparece tres veces en dos versículos. La 'parusía' (venida del Señor) se menciona dos veces: horizonte escatológico activo. 'Stērixate' (afirmad / afiancad / fortaleced) es el verbo lucano de confirmación eclesial."
  },
  "sant-5:16": {
    "rvr1960": "Confesaos vuestras ofensas unos a otros, y orad unos por otros, para que seáis sanados. La oración eficaz del justo puede mucho.",
    "nvi": "Por tanto, confiésense unos a otros sus pecados, y oren unos por otros, para que sean sanados. La oración del justo es poderosa y eficaz.",
    "lbla": "Por tanto, confesad vuestros pecados unos a otros, y orad unos por otros para que seáis sanados. Mucho puede la oración eficaz del justo.",
    "note": "RVR 'vuestras ofensas' traduce 'tas hamartias' (los pecados); NVI y LBLA 'pecados'. 'Poly ischyei' (mucho puede) y 'energoumenē' (operando/eficaz): NVI combina 'poderosa y eficaz'; RVR/LBLA conservan 'oración eficaz'. La confesión es mutua (allēlois), no auricular jerárquica. La sanidad (iaomai) es integral: cuerpo, alma y comunidad. El justo ora con autoridad activa del poder de Dios."
  }
};

const ORIGINAL_TEXTS = {
  "sant-1:2-3": {
    "greek": "πᾶσαν χαρὰν ἡγήσασθε, ἀδελφοί μου, ὅταν πειρασμοῖς περιπέσητε ποικίλοις, γινώσκοντες ὅτι τὸ δοκίμιον ὑμῶν τῆς πίστεως κατεργάζεται ὑπομονήν",
    "translit": "pasan charan hēgēsasthe, adelphoi mou, hotan peirasmois peripesēte poikilois, ginōskontes hoti to dokimion hymōn tēs pisteōs katergazetai hypomonēn",
    "interlinear": [
      {
        "greek": "πᾶσαν χαρὰν ἡγήσασθε",
        "translit": "pasan charan hēgēsasthe",
        "gloss": "tened por sumo gozo",
        "parse": "acusativo + acusativo + aoristo imperativo (hēgeomai = considerar)"
      },
      {
        "greek": "ὅταν πειρασμοῖς περιπέσητε",
        "translit": "hotan peirasmois peripesēte",
        "gloss": "cuando en pruebas caigáis",
        "parse": "conjunción + dativo + aoristo subjuntivo (peirasmos = prueba, peripiptō = caer en)"
      },
      {
        "greek": "ποικίλοις",
        "translit": "poikilois",
        "gloss": "diversas / multiformes",
        "parse": "dativo plural (poikilos = variado)"
      },
      {
        "greek": "τὸ δοκίμιον ὑμῶν τῆς πίστεως",
        "translit": "to dokimion hymōn tēs pisteōs",
        "gloss": "la prueba de vuestra fe",
        "parse": "nominativo + pronombre + genitivo (dokimion = prueba de autenticidad)"
      },
      {
        "greek": "κατεργάζεται ὑπομονήν",
        "translit": "katergazetai hypomonēn",
        "gloss": "produce paciencia",
        "parse": "presente medio + acusativo (katergazomai = producir, hypomonē = resistencia fiel)"
      }
    ],
    "note": "El mandato del gozo (chara) no es emoción sino 'consideración' (hēgeomai, razonamiento discerniente). 'Peirasmos' abarca prueba (que refina) y tentación (que seduce); Santiago distingue después (v.13). El 'dokimion' es la prueba de autenticidad de la fe, como el oro probado en el fuego. El fruto no es resignación estoica sino 'hypomonē', resistencia activa y fiel del pueblo de Dios."
  },
  "sant-1:5-6": {
    "greek": "εἰ δέ τινος ὑμῶν λείπεται σοφίας, αἰτείτω παρὰ τοῦ διδόντος θεοῦ πᾶσιν ἁπλῶς καὶ μὴ ὀνειδίζοντος, καὶ δοθήσεται αὐτῷ· αἰτείτω δὲ ἐν πίστει μηδὲν διακρινόμενος",
    "translit": "ei de tinos hymōn leipetai sophias, aiteitō para tou didontos theou pasin haplōs kai mē oneidizontos, kai dothēsetai autō; aiteitō de en pistei mēden diakrinomenos",
    "interlinear": [
      {
        "greek": "εἰ δέ τινος ὑμῶν λείπεται",
        "translit": "ei de tinos hymōn leipetai",
        "gloss": "si alguno de vosotros carece",
        "parse": "condicional + genitivo + presente medio (leipō = faltar)"
      },
      {
        "greek": "σοφίας",
        "translit": "sophias",
        "gloss": "(de) sabiduría",
        "parse": "genitivo (sophia = sabiduría práctica)"
      },
      {
        "greek": "αἰτείτω παρὰ τοῦ διδόντος θεοῦ",
        "translit": "aitheitō para tou didontos theou",
        "gloss": "pida al Dios que da",
        "parse": "presente imperativo + preposición + genitivo participial"
      },
      {
        "greek": "πᾶσιν ἁπλῶς καὶ μὴ ὀνειδίζοντος",
        "translit": "pasin haplōs kai mē oneidizontos",
        "gloss": "a todos simplemente y sin reproche",
        "parse": "dativo + adverbio + negación + genitivo participial (haplōs = con sencillez, oneidizō = reprochar)"
      },
      {
        "greek": "αἰτείτω δὲ ἐν πίστει μηδὲν διακρινόμενος",
        "translit": "aitheitō de en pistei mēden diakrinomenos",
        "gloss": "pida en fe sin nada dudando",
        "parse": "presente imperativo + preposición + dativo + negación + participio (diakrinō = juzgar entre dos)"
      }
    ],
    "note": "La sabiduría se pide, no se compra. 'Haplōs' (simplemente, con generosidad sin mezcla) describe al Dios dadivoso. 'Mē oneidizontos' indica que Dios no echa en cara sus dones. 'Diakrinomenos' es el hombre que oscila entre dos opiniones (cf. 1 R 18:21), opuesto al hombre de 'fe única'. La fe y la sabiduría son gemelas: la una pide, la otra recibe."
  },
  "sant-1:13": {
    "greek": "μηδεὶς πειραζόμενος λεγέτω ὅτι Ἀπὸ θεοῦ πειράζομαι· ὁ γὰρ θεὸς ἀπείραστός ἐστιν κακῶν, πειράζει δὲ αὐτὸς οὐδένα",
    "translit": "mēdeis peirazomenos legetō hoti apo theou peirazomai; ho gar theos apeirastos estin kakōn, peirazei de autos oudena",
    "interlinear": [
      {
        "greek": "μηδεὶς πειραζόμενος λεγέτω",
        "translit": "mēdeis peirazomenos legetō",
        "gloss": "nadie siendo tentado diga",
        "parse": "negación + nominativo + participio + presente imperativo (peirazō = tentar/probar)"
      },
      {
        "greek": "Ἀπὸ θεοῦ πειράζομαι",
        "translit": "apo theou peirazomai",
        "gloss": "por Dios soy tentado",
        "parse": "preposición + genitivo + presente pasivo"
      },
      {
        "greek": "ὁ γὰρ θεὸς ἀπείραστός ἐστιν κακῶν",
        "translit": "ho gar theos apeirastos estin kakōn",
        "gloss": "Dios es incapaz de ser tentado por el mal",
        "parse": "nominativo + adjetivo + verbo + genitivo (apeirastos = inexperimentado en)"
      },
      {
        "greek": "πειράζει δὲ αὐτὸς οὐδένα",
        "translit": "peirazei de autos oudena",
        "gloss": "y él no tienta a nadie",
        "parse": "presente activo + pronombre + acusativo (oudeis = nadie)"
      }
    ],
    "note": "El mismo 'peirazō' se usa para prueba y tentación, pero el origen los distingue. 'Apeirastos kakōn' es hapax: Dios es inexpperimentado en el mal, no puede ser atraído por él. La cadena del pecado (v.14-15) describe cómo el deseo propio concibe el pecado, que engendra muerte. Dios prueba para refinar (Job 23:10); el propio deseo tienta para destruir."
  },
  "sant-1:17": {
    "greek": "πᾶσα δόσις ἀγαθὴ καὶ πᾶν δώρημα τέλειον ἄνωθέν ἐστιν καταβαῖνον ἀπὸ τοῦ πατρὸς τῶν φώτων, παρ' ᾧ οὐκ ἔνι παραλλαγὴ ἢ τροπῆς ἀποσκίασμα",
    "translit": "pasa dosis agathē kai pan dōrēma teleion anōthen estin katabainon apo tou patros tōn phōtōn, par' hō ouk eni parallagē ē tropēs aposkiasma",
    "interlinear": [
      {
        "greek": "πᾶσα δόσις ἀγαθὴ",
        "translit": "pasa dosis agathē",
        "gloss": "toda dádiva buena",
        "parse": "nominativo + nominativo + adjetivo (dosis = dádiva)"
      },
      {
        "greek": "πᾶν δώρημα τέλειον",
        "translit": "pan dōrēma teleion",
        "gloss": "todo don perfecto",
        "parse": "nominativo + nominativo + adjetivo (dōrēma = don, teleios = perfecto)"
      },
      {
        "greek": "ἄνωθέν ἐστιν καταβαῖνον",
        "translit": "anōthen estin katabainon",
        "gloss": "de lo alto es, descendiendo",
        "parse": "adverbio + verbo + participio (anōthen = desde arriba)"
      },
      {
        "greek": "ἀπὸ τοῦ πατρὸς τῶν φώτων",
        "translit": "apo tou patros tōn phōtōn",
        "gloss": "del Padre de las luces",
        "parse": "preposición + genitivo + genitivo (phōs = luz, astros de Gn 1)"
      },
      {
        "greek": "οὐκ ἔνι παραλλαγὴ ἢ τροπῆς ἀποσκίασμα",
        "translit": "ouk eni parallagē ē tropēs aposkiasma",
        "gloss": "no hay cambio ni sombra de variación",
        "parse": "negación + impersonal + nominativo + genitivo + nominativo (parallagē = cambio, tropē = solsticio, aposkiasma = sombra proyectada)"
      }
    ],
    "note": "El 'Padre de las luces' evoca Gn 1:14-18 (sol, luna, estrellas), pero Dios trasciende los ciclos astrales: en él no hay 'parallagē' (cambio de naturaleza) ni 'aposkiasma tropēs' (sombra causada por la rotación, como los eclipses). Frente a la tentación (v.13), la inmutabilidad divina es garantía de bondad. El don perfecto por excelencia es el nuevo nacimiento por la palabra de verdad (v.18)."
  },
  "sant-1:27": {
    "greek": "θρησκεία καθαρὰ καὶ ἀμίαντος παρὰ τῷ θεῷ καὶ πατρὶ αὕτη ἐστίν, ἐπισκέπτεσθαι ὀρφανοὺς καὶ χήρας ἐν τῇ θλίψει αὐτῶν, ἄσπιλον ἑαυτὸν τηρεῖν ἀπὸ τοῦ κόσμου",
    "translit": "thrēskeia kathara kai amiantos para tō theō kai patri hautē estin, episkeptesthai orphanous kai chēras en tē thlipsei autōn, aspilon heauton tērein apo tou kosmou",
    "interlinear": [
      {
        "greek": "θρησκεία καθαρὰ καὶ ἀμίαντος",
        "translit": "thrēskeia kathara kai amiantos",
        "gloss": "religión pura e incontaminada",
        "parse": "nominativo + adjetivos (thrēskeia = religión/ritual, katharos = puro, amiantos = sin mancha)"
      },
      {
        "greek": "παρὰ τῷ θεῷ καὶ πατρὶ",
        "translit": "para tō theō kai patri",
        "gloss": "delante del Dios y Padre",
        "parse": "preposición + dativo + dativo"
      },
      {
        "greek": "ἐπισκέπτεσθαι ὀρφανοὺς καὶ χήρας",
        "translit": "episkeptesthai orphanous kai chēras",
        "gloss": "visitar huérfanos y viudas",
        "parse": "presente infinitivo + acusativos (episkeptomai = visitar con cuidado, orphanos = huérfano, chēra = viuda)"
      },
      {
        "greek": "ἐν τῇ θλίψει αὐτῶν",
        "translit": "en tē thlipsei autōn",
        "gloss": "en su tribulación",
        "parse": "preposición + dativo (thlipsis = presión, aflicción)"
      },
      {
        "greek": "ἄσπιλον ἑαυτὸν τηρεῖν ἀπὸ τοῦ κόσμου",
        "translit": "aspilon heauton tērein apo tou kosmou",
        "gloss": "guardarse sin mancha del mundo",
        "parse": "acusativo + pronombre reflexivo + presente infinitivo + preposición (aspilos = sin mancha, tēreō = guardar)"
      }
    ],
    "note": "'Thrēskeia' es la religión como observancia externa; Santiago la redefine con dos dimensiones: solidaridad con los desprotegidos (huérfanos y viudas, categorías clásicas del AT, Sal 68:5) y pureza personal frente al 'mundo' (kosmos como sistema rebelde). Es eco del Shema y del Sermón del Monte: el Dios Padre exige amor activo al débil y corazón indiviso."
  },
  "sant-2:10": {
    "greek": "ὅστις γὰρ ὅλον τὸν νόμον τηρήσῃ, πταίσῃ δὲ ἐν ἑνί, γέγονεν πάντων ἔνοχος",
    "translit": "hostis gar holon ton nomon tērēsē, ptaisēi de en heni, gegonen pantōn enochos",
    "interlinear": [
      {
        "greek": "ὅστις γὰρ ὅλον τὸν νόμον τηρήσῃ",
        "translit": "hostis gar holon ton nomon tērēsē",
        "gloss": "quienquiera que guarde toda la ley",
        "parse": "pronombre relativo + acusativo + acusativo + aoristo subjuntivo (tēreō = custodiar)"
      },
      {
        "greek": "πταίσῃ δὲ ἐν ἑνί",
        "translit": "ptaisēi de en heni",
        "gloss": "pero ofenda en un punto",
        "parse": "aoristo subjuntivo + preposición + dativo (ptaiō = tropezar, ofender)"
      },
      {
        "greek": "γέγονεν πάντων ἔνοχος",
        "translit": "gegonen pantōn enochos",
        "gloss": "se hace culpable de todos",
        "parse": "perfecto indicativo + genitivo + adjetivo (enochos = responsable, culpable)"
      }
    ],
    "note": "La unidad de la ley (Dt 27:26; Gá 3:10) impide el cumplimiento selectivo. 'Ptaiō' (tropezar) evoca el tropezón del quebrantamiento puntual. 'Enochos' es término jurídico: el culpable queda sujeto a la pena. Santiago no niega la justificación por la fe, sino que muestra que el favoritismo es ruptura de la ley real (v.8) y, por tanto, de toda la ley."
  },
  "sant-2:17": {
    "greek": "οὕτως καὶ ἡ πίστις ἐὰν μὴ ἔχῃ ἔργα, νεκρά ἐστιν καθ' ἑαυτήν",
    "translit": "houtōs kai hē pistis ean mē echē erga, nekra estin kath' heautēn",
    "interlinear": [
      {
        "greek": "οὕτως καὶ ἡ πίστις",
        "translit": "houtōs kai hē pistis",
        "gloss": "así también la fe",
        "parse": "adverbio + conjunción + nominativo (pistis = fe)"
      },
      {
        "greek": "ἐὰν μὴ ἔχῃ ἔργα",
        "translit": "ean mē echē erga",
        "gloss": "si no tiene obras",
        "parse": "condicional + negación + presente subjuntivo + acusativo (ergon = obra)"
      },
      {
        "greek": "νεκρά ἐστιν καθ' ἑαυτήν",
        "translit": "nekra estin kath' heautēn",
        "gloss": "muerta está en sí misma",
        "parse": "nominativo + verbo + preposición + pronombre reflexivo (nekros = muerto)"
      }
    ],
    "note": "La fe sin obras no es fe débil sino fe muerta. 'Nekra ... kath' heautēn' subraya la autosuficiencia de la muerte: la fe inerte se basta a sí misma para su propio fracaso. Santiago no enseña la justificación por obras en sentido católico romano posterior, sino que la fe verdadera necesariamente obra. La fe muerta es como el cuerpo sin espíritu (v.26)."
  },
  "sant-2:19": {
    "greek": "σὺ πιστεύεις ὅτι εἷς ἐστιν ὁ θεός; καλῶς ποιεῖς· καὶ τὰ δαιμόνια πιστεύουσιν καὶ φρίσσουσιν",
    "translit": "sy pisteueis hoti heis estin ho theos? kalōs poieis; kai ta daimonia pisteuousin kai phrissousin",
    "interlinear": [
      {
        "greek": "σὺ πιστεύεις",
        "translit": "sy pisteueis",
        "gloss": "tú crees",
        "parse": "pronombre + presente indicativo (pisteuō = creer)"
      },
      {
        "greek": "ὅτι εἷς ἐστιν ὁ θεός",
        "translit": "hoti heis estin ho theos",
        "gloss": "que uno es Dios",
        "parse": "conjunción + nominativo + verbo + nominativo (Shema, Dt 6:4)"
      },
      {
        "greek": "καλῶς ποιεῖς",
        "translit": "kalōs poieis",
        "gloss": "bien haces",
        "parse": "adverbio + presente indicativo"
      },
      {
        "greek": "καὶ τὰ δαιμόνια πιστεύουσιν",
        "translit": "kai ta daimonia pisteuousin",
        "gloss": "también los demonios creen",
        "parse": "conjunción + nominativo + presente indicativo (daimonion = demonio)"
      },
      {
        "greek": "καὶ φρίσσουσιν",
        "translit": "kai phrissousin",
        "gloss": "y tiemblan",
        "parse": "conjunción + presente indicativo (phrissō = erizarse de terror)"
      }
    ],
    "note": "El Shema (Dt 6:4) es el contenido de la fe ortodoxa judía y también demoníaca (cf. Mc 5:7). La fe de asentimiento ('crees que uno es Dios') no es fe justificante. 'Phrissō' describe el escalofrío del terror: los demonios tienen teología correcta y miedo, pero no salvación. Santiago prepara la tesis: la fe viva abraza al Dios único con obras de obediencia."
  },
  "sant-2:23-24": {
    "greek": "καὶ ἐπληρώθη ἡ γραφὴ ἡ λέγουσα· ἐπίστευσεν δὲ Ἀβραὰμ τῷ θεῷ, καὶ ἐλογίσθη αὐτῷ εἰς δικαιοσύνην, καὶ φίλος θεοῦ ἐκλήθη. ὁρᾶτε ὅτι ἐξ ἔργων δικαιοῦται ἄνθρωπος καὶ οὐκ ἐκ πίστεως μόνον",
    "translit": "kai eplērōthē hē graphē hē legousa; episteusen de Abraam tō theō, kai elogisthē autō eis dikaiosynēn, kai philos theou eklēthē. horate hoti ex ergōn dikaioutai anthrōpos kai ouk ek pisteōs monon",
    "interlinear": [
      {
        "greek": "ἐπληρώθη ἡ γραφὴ",
        "translit": "eplērōthē hē graphē",
        "gloss": "se cumplió la Escritura",
        "parse": "aoristo pasivo + nominativo (plēroō = llenar/cumplir)"
      },
      {
        "greek": "ἐπίστευσεν δὲ Ἀβραὰμ τῷ θεῷ",
        "translit": "episteusen de Abraam tō theō",
        "gloss": "Abraham creyó a Dios",
        "parse": "aoristo activo + dativo (cita de Gn 15:6)"
      },
      {
        "greek": "ἐλογίσθη αὐτῷ εἰς δικαιοσύνην",
        "translit": "elogisthē autō eis dikaiosynēn",
        "gloss": "le fue contado por justicia",
        "parse": "aoristo pasivo + dativo + preposición + acusativo (logizomai = imputar)"
      },
      {
        "greek": "καὶ φίλος θεοῦ ἐκλήθη",
        "translit": "kai philos theou eklēthē",
        "gloss": "y fue llamado amigo de Dios",
        "parse": "nominativo + genitivo + aoristo pasivo (philos = amigo, cf. Is 41:8; 2 Cr 20:7)"
      },
      {
        "greek": "ἐξ ἔργων δικαιοῦται ἄνθρωπος",
        "translit": "ex ergōn dikaioutai anthrōpos",
        "gloss": "por obras es justificado el hombre",
        "parse": "preposición + genitivo + presente pasivo + nominativo (dikaiō = justificar)"
      },
      {
        "greek": "καὶ οὐκ ἐκ πίστεως μόνον",
        "translit": "kai ouk ek pisteōs monon",
        "gloss": "y no sólo por fe",
        "parse": "conjunción + negación + preposición + genitivo + adverbio (monon = solamente)"
      }
    ],
    "note": "Santiago cita Gn 15:6 (como Pablo en Ro 4:3) pero lo lee desde Gn 22: el sacrificio de Isaac es la obediencia que 'cumple' la Escritura. 'Amigo de Dios' (Is 41:8; 2 Cr 20:7) es título único de Abraham. La justificación 'ex ergōn' no contradice Ro 3:28 ('sin obras de la ley'): Pablo refuta el legalismo judaizante; Santiago refuta el antinomismo. La fe sola justifica, pero la fe que justifica nunca está sola."
  },
  "sant-2:26": {
    "greek": "ὥσπερ γὰρ τὸ σῶμα χωρὶς πνεύματος νεκρόν ἐστιν, οὕτως καὶ ἡ πίστις χωρὶς ἔργων νεκρά ἐστιν",
    "translit": "hōsper gar to sōma chōris pneumatos nekron estin, houtōs kai hē pistis chōris ergōn nekra estin",
    "interlinear": [
      {
        "greek": "ὥσπερ γὰρ τὸ σῶμα",
        "translit": "hōsper gar to sōma",
        "gloss": "pues como el cuerpo",
        "parse": "adverbio comparativo + conjunción + nominativo (sōma = cuerpo)"
      },
      {
        "greek": "χωρὶς πνεύματος",
        "translit": "chōris pneumatos",
        "gloss": "sin espíritu",
        "parse": "preposición + genitivo (pneuma = espíritu/aliento)"
      },
      {
        "greek": "νεκρόν ἐστιν",
        "translit": "nekron estin",
        "gloss": "está muerto",
        "parse": "nominativo + verbo (nekros = muerto)"
      },
      {
        "greek": "οὕτως καὶ ἡ πίστις",
        "translit": "houtōs kai hē pistis",
        "gloss": "así también la fe",
        "parse": "adverbio + conjunción + nominativo"
      },
      {
        "greek": "χωρὶς ἔργων νεκρά ἐστιν",
        "translit": "chōris ergōn nekra estin",
        "gloss": "sin obras muerta está",
        "parse": "preposición + genitivo + nominativo + verbo"
      }
    ],
    "note": "La analogía es antropológica y teológica: el cuerpo sin 'pneuma' (aliento/espíritu) es cadáver; la fe sin obras es cadáver. El paralelo sella la tesis del capítulo 2. La fe y las obras son tan inseparables como el cuerpo y el aliento. Santiago no opone fe y obras, sino fe viva y fe muerta. La fe verdadera respira obras."
  },
  "sant-3:1-2": {
    "greek": "μὴ πολλοὶ διδάσκαλοι γίνεσθε, ἀδελφοί μου, εἰδότες ὅτι μεῖζον κρίμα λημψόμεθα· πολλὰ γὰρ πταίομεν ἅπαντες",
    "translit": "mē polloi didaskaloi ginesthe, adelphoi mou, eidotes hoti meizon krima lēmpsometha; polla gar ptaiomen hapantes",
    "interlinear": [
      {
        "greek": "μὴ πολλοὶ διδάσκαλοι γίνεσθε",
        "translit": "mē polloi didaskaloi ginesthe",
        "gloss": "no os hagáis muchos maestros",
        "parse": "negación + nominativo + nominativo + presente imperativo (didaskalos = maestro)"
      },
      {
        "greek": "εἰδότες ὅτι",
        "translit": "eidotes hoti",
        "gloss": "sabiendo que",
        "parse": "participio perfecto + conjunción (oida = saber)"
      },
      {
        "greek": "μεῖζον κρίμα λημψόμεθα",
        "translit": "meizon krima lēmpsometha",
        "gloss": "mayor juicio recibiremos",
        "parse": "comparativo + acusativo + futuro indicativo (krima = juicio/condenación, lambanō = recibir)"
      },
      {
        "greek": "πολλὰ γὰρ πταίομεν ἅπαντες",
        "translit": "polla gar ptaiomen hapantes",
        "gloss": "porque todos ofendemos mucho",
        "parse": "acusativo + conjunción + presente indicativo + nominativo (ptaiō = tropezar)"
      }
    ],
    "note": "El oficio de 'didaskalos' conlleva 'meizon krima': responsabilidad acrecentada por el modelaje con la palabra y la vida. La universalidad del pecado ('todos ofendemos', eco de 1 R 8:46) humilla al maestro antes de exaltarle. Santiago prepara la sección sobre la lengua (v.3-12): quien enseña con la boca ha de gobernarla con la vida."
  },
  "sant-3:9": {
    "greek": "ἐν αὐτῇ εὐλογοῦμεν τὸν κύριον καὶ πατέρα, καὶ ἐν αὐτῇ καταρῶμεθα τοὺς ἀνθρώπους τοὺς κατ' ὁμοίωσιν θεοῦ γεγενημένους",
    "translit": "en autē eulogoumen ton kyrion kai patera, kai en autē katōrometha tous anthrōpous tous kath' homoiōsin theou gegenēmenous",
    "interlinear": [
      {
        "greek": "ἐν αὐτῇ εὐλογοῦμεν",
        "translit": "en autē eulogoumen",
        "gloss": "con ella bendecimos",
        "parse": "preposición + dativo + presente indicativo (eulogeō = bien decir, bendecir)"
      },
      {
        "greek": "τὸν κύριον καὶ πατέρα",
        "translit": "ton kyrion kai patera",
        "gloss": "al Señor y Padre",
        "parse": "acusativo + conjunción + acusativo (Dios como Kyrios y Pater)"
      },
      {
        "greek": "καὶ ἐν αὐτῇ καταρῶμεθα",
        "translit": "kai en autē katōrometha",
        "gloss": "y con ella maldecimos",
        "parse": "conjunción + preposición + dativo + presente medio (kataraomai = maldecir)"
      },
      {
        "greek": "τοὺς ἀνθρώπους τοὺς κατ' ὁμοίωσιν θεοῦ γεγενημένους",
        "translit": "tous anthrōpous tous kath' homoiōsin theou gegenēmenous",
        "gloss": "a los hombres hechos a semejanza de Dios",
        "parse": "acusativo + acusativo + preposición + acusativo + genitivo + participio perfecto (homoiōsis = semejanza, ginomai = llegar a ser)"
      }
    ],
    "note": "La contradicción es teológica: la misma boca bendice al Creador y maldice al hombre creado 'kath' homoiōsin theou' (Gn 1:26). La imagen Dei fundamenta la dignidad inviolable del prójimo: maldecir al hombre es blasfemar contra su Modelo. Santiago desenmascara la esquizofrenia espiritual: la doble boca revela el corazón dividido (cf. 1:8, dipsychos)."
  },
  "sant-3:17-18": {
    "greek": "ἡ δὲ ἄνωθεν σοφία πρῶτον μὲν ἁγνή ἐστιν, ἔπειτα εἰρηνική, ἐπιεικής, εὐπειθής, μεστὴ ἐλέους καὶ καρπῶν ἀγαθῶν, ἀδιάκριτος, ἀνυπόκριτος· καρπὸς δὲ δικαιοσύνης ἐν εἰρήνῃ σπείρεται τοῖς ποιοῦσιν εἰρήνην",
    "translit": "hē de anōthen sophia prōton men hagnē estin, epeita eirēnikē, epieikēs, eupeithēs, mestē eleous kai karpōn agathōn, adiakritos, anhypokritos; karpos de dikaiosynēs en eirēnē speiretai tois poiousin eirēnēn",
    "interlinear": [
      {
        "greek": "ἡ δὲ ἄνωθεν σοφία",
        "translit": "hē de anōthen sophia",
        "gloss": "la sabiduría de lo alto",
        "parse": "nominativo + adverbio + nominativo (anōthen = desde arriba)"
      },
      {
        "greek": "πρῶτον μὲν ἁγνή",
        "translit": "prōton men hagnē",
        "gloss": "primeramente pura",
        "parse": "adverbio + partícula + nominativo (hagnos = puro, sin mezcla)"
      },
      {
        "greek": "ἔπειτα εἰρηνική",
        "translit": "epeita eirēnikē",
        "gloss": "luego pacífica",
        "parse": "adverbio + nominativo (eirēnikos = que trae paz)"
      },
      {
        "greek": "ἐπιεικής, εὐπειθής",
        "translit": "epieikēs, eupeithēs",
        "gloss": "amable, dócil",
        "parse": "nominativos (epieikēs = razonable, eupeithēs = dispuesto a persuadirse)"
      },
      {
        "greek": "μεστὴ ἐλέους καὶ καρπῶν ἀγαθῶν",
        "translit": "mestē eleous kai karpōn agathōn",
        "gloss": "llena de misericordia y de buenos frutos",
        "parse": "nominativo + genitivos (mestos = lleno, eleos = misericordia)"
      },
      {
        "greek": "ἀδιάκριτος, ἀνυπόκριτος",
        "translit": "adiakritos, anhypokritos",
        "gloss": "sin incertidumbre, sin hipocresía",
        "parse": "nominativos (adiakritos = indiviso, anhypokritos = sin fingimiento)"
      },
      {
        "greek": "καρπὸς δὲ δικαιοσύνης ἐν εἰρήνῃ σπείρεται",
        "translit": "karpos de dikaiosynēs en eirēnē speiretai",
        "gloss": "y el fruto de justicia en paz se siembra",
        "parse": "nominativo + genitivo + preposición + dativo + presente pasivo (speirō = sembrar)"
      },
      {
        "greek": "τοῖς ποιοῦσιν εἰρήνην",
        "translit": "tois poiousin eirēnēn",
        "gloss": "a los que hacen paz",
        "parse": "dativo + participio + acusativo (eirēnopoios = pacificador, cf. Mt 5:9)"
      }
    ],
    "note": "Siete adjetivos describen la sabiduría celestial, en contraste con los siete vicios de Pr 6:16-19. La secuencia (pura-pacífica-amable-dócil-misericordiosa-fructífera-sincera) evoca el fruto del Espíritu (Gá 5:22-23). El v.18 sella la sección: la justicia se siembra en paz por pacificadores. La metáfora agrícola anticipa 5:7-8 (la paciencia del agricultor)."
  },
  "sant-4:7": {
    "greek": "ὑπάγετε οὖν, ἀντιθῆτε τῷ διαβόλῳ, καὶ φεύξεται ἀφ' ὑμῶν· ἐγγίσατε τῷ θεῷ, καὶ ἐγγιεῖ ὑμῖν",
    "translit": "hypagete oun, antithēte tō diabolō, kai pheuxetai aph' hymōn; eggisate tō theō, kai engiei hymin",
    "interlinear": [
      {
        "greek": "ὑπάγετε οὖν",
        "translit": "hypagete oun",
        "gloss": "así pues, id / someteos",
        "parse": "presente imperativo + conjunción (hypagō = ir, aquí contextualmente someterse)"
      },
      {
        "greek": "ἀντιθῆτε τῷ διαβόλῳ",
        "translit": "antithēte tō diabolō",
        "gloss": "resistid al diablo",
        "parse": "aoristo imperativo + dativo (antitithēmi = oponerse, diabolos = calumniador)"
      },
      {
        "greek": "καὶ φεύξεται ἀφ' ὑμῶν",
        "translit": "kai pheuxetai aph' hymōn",
        "gloss": "y huirá de vosotros",
        "parse": "conjunción + futuro medio + preposición + genitivo (pheugō = huir)"
      },
      {
        "greek": "ἐγγίσατε τῷ θεῷ",
        "translit": "eggisate tō theō",
        "gloss": "acercaos a Dios",
        "parse": "aoristo imperativo + dativo (eggizō = acercarse)"
      },
      {
        "greek": "καὶ ἐγγιεῖ ὑμῖν",
        "translit": "kai engiei hymin",
        "gloss": "y él se acercará a vosotros",
        "parse": "conjunción + futuro + dativo"
      }
    ],
    "note": "Cuatro imperativos enlazan sumisión-resistencia-aproximación-acogida. La sumisión a Dios (v.7a) es condición de la resistencia al diablo (cf. Ef 6:11-13; 1 Pe 5:9). El 'acercarse' (eggizō) es vocablo cultual (Lv 10:3; Sal 145:18): la liturgia de la vida cristiana. La promesa 'se acercará a vosotros' reafirma la iniciativa divina que responde al humilde (v.6)."
  },
  "sant-4:14": {
    "greek": "οἵτινες οὐκ ἐπίστασθε τὸ τῆς αὔριον ποία ἡ ζωὴ ὑμῶν· ἀτμὶς γάρ ἐστε ἡ πρὸς ὀλίγον φαινομένη, ἔπειτα καὶ ἀφανιζομένη",
    "translit": "hoitines ouk epistasthe to tēs aurion poia hē zōē hymōn; atmis gar este hē pros oligon phainomenē, epeita kai aphanizomenē",
    "interlinear": [
      {
        "greek": "οἵτινες οὐκ ἐπίστασθε",
        "translit": "hoitines ouk epistasthe",
        "gloss": "los cuales no sabéis",
        "parse": "pronombre relativo + negación + presente indicativo (epistamai = saber)"
      },
      {
        "greek": "τὸ τῆς αὔριον",
        "translit": "to tēs aurion",
        "gloss": "lo del mañana",
        "parse": "artículo + genitivo (aurion = mañana)"
      },
      {
        "greek": "ποία ἡ ζωὴ ὑμῶν",
        "translit": "poia hē zōē hymōn",
        "gloss": "qué será vuestra vida",
        "parse": "interrogativo + nominativo + genitivo (zōē = vida)"
      },
      {
        "greek": "ἀτμὶς γάρ ἐστε",
        "translit": "atmis gar este",
        "gloss": "porque sois neblina",
        "parse": "nominativo + conjunción + verbo (atmis = vapor, eco de Sal 39:5; 102:3; 144:4 LXX)"
      },
      {
        "greek": "ἡ πρὸς ὀλίγον φαινομένη",
        "translit": "hē pros oligon phainomenē",
        "gloss": "que aparece por un poco",
        "parse": "nominativo + preposición + acusativo + participio (phainō = aparecer)"
      },
      {
        "greek": "ἔπειτα καὶ ἀφανιζομένη",
        "translit": "epeita kai aphanizomenē",
        "gloss": "y luego se desvanece",
        "parse": "adverbio + conjunción + participio (aphanizō = hacer desaparecer)"
      }
    ],
    "note": "La vida es 'atmis' (vapor, neblina), eco directo de los Salmos LXX (Sal 39:5; 101:3; 143:4) y de 1 Pe 1:24 citando Is 40:6. La jactancia empresarial (v.13) ignora la contingencia radical. La sabiduría reconoce el límite (Sal 90:12) y la dependencia del 'si el Señor quiere' (v.15). La fragilidad no es nihilismo sino puerta a la teonomía: vivir bajo el querer del Señor."
  },
  "sant-5:7-8": {
    "greek": "μακροθυμήσατε οὖν, ἀδελφοί, ἕως τῆς παρουσίας τοῦ κυρίου. ἰδοὺ ὁ γεωργὸς ἐκδέχεται τὸν τίμιον καρπὸν τῆς γῆς μακροθυμῶν ἐπ' αὐτῷ ἕως λάβῃ πρόιμον καὶ ὄψιμον. μακροθυμήσατε καὶ ὑμεῖς, στηρίξατε τὰς καρδίας ὑμῶν, ὅτι ἡ παρουσία τοῦ κυρίου ἤγγικεν",
    "translit": "makrothymēsate oun, adelphoi, heōs tēs parousias tou kyriou. idou ho geōrgos ekdechetai ton timion karpon tēs gēs makrothymōn ep' autō heōs labēi proimon kai opsimon. makrothymēsate kai hymeis, stērixate tas kardias hymōn, hoti hē parousia tou kyriou ēngiken",
    "interlinear": [
      {
        "greek": "μακροθυμήσατε οὖν, ἀδελφοί",
        "translit": "makrothymēsate oun, adelphoi",
        "gloss": "tened paciencia, pues, hermanos",
        "parse": "aoristo imperativo + conjunción + vocativo (makrothymeō = paciencia larga)"
      },
      {
        "greek": "ἕως τῆς παρουσίας τοῦ κυρίου",
        "translit": "heōs tēs parousias tou kyriou",
        "gloss": "hasta la venida del Señor",
        "parse": "preposición + genitivo + genitivo (parousia = presencia/venida)"
      },
      {
        "greek": "ὁ γεωργὸς ἐκδέχεται",
        "translit": "ho geōrgos ekdechetai",
        "gloss": "el agricultor espera",
        "parse": "nominativo + presente medio (geōrgos = labrador, ekdechomai = aguardar)"
      },
      {
        "greek": "τὸν τίμιον καρπὸν τῆς γῆς",
        "translit": "ton timion karpon tēs gēs",
        "gloss": "el fruto precioso de la tierra",
        "parse": "acusativo + acusativo + genitivo (timios = precioso, karpos = fruto)"
      },
      {
        "greek": "μακροθυμῶν ἐπ' αὐτῷ",
        "translit": "makrothymōn ep' autō",
        "gloss": "pacientemente sobre él",
        "parse": "participio + preposición + dativo"
      },
      {
        "greek": "ἕως λάβῃ πρόιμον καὶ ὄψιμον",
        "translit": "heōs labēi proimon kai opsimon",
        "gloss": "hasta que reciba temprana y tardía",
        "parse": "preposición + aoristo subjuntivo + acusativos (proimos = lluvia temprana, opsimos = tardía, Dt 11:14)"
      },
      {
        "greek": "στηρίξατε τὰς καρδίας ὑμῶν",
        "translit": "stērixate tas kardias hymōn",
        "gloss": "afirmad vuestros corazones",
        "parse": "aoristo imperativo + acusativo + genitivo (stērizō = establecer, fijar)"
      },
      {
        "greek": "ἡ παρουσία τοῦ κυρίου ἤγγικεν",
        "translit": "hē parousia tou kyriou ēngiken",
        "gloss": "la venida del Señor se ha acercado",
        "parse": "nominativo + genitivo + perfecto activo (eggizō = acercar)"
      }
    ],
    "note": "La parusía es horizonte activo: dos veces aparece 'parousia tou kyriou'. La metáfora agrícola evoca Dt 11:14 (lluvia temprana y tardía) y la esperanza profética (Os 6:3; Jl 2:23). 'Makrothymia' es la paciencia larga de Dios y del creyente. 'Stērizate' (afirmad) es verbo usado por Lucas para confirmar iglesias (Hch 14:22; 16:5). El perfecto 'ēngiken' subraya la inminencia escatológica ya inaugurada."
  },
  "sant-5:16": {
    "greek": "ἐξομολογεῖσθε οὖν ἀλλήλοις τὰς ἁμαρτίας καὶ εὔχεσθε ὑπὲρ ἀλλήλων ὅπως ἰαθῆτε· πολὺ ἰσχύει δέησις δικαίου ἐνεργουμένη",
    "translit": "exomologeisthe oun allēlois tas hamartias kai euchesthe hyper allēlōn hopōs iathēte; poly ischyei deēsis dikaiou energoumenē",
    "interlinear": [
      {
        "greek": "ἐξομολογεῖσθε οὖν ἀλλήλοις",
        "translit": "exomologeisthe oun allēlois",
        "gloss": "confesaos pues unos a otros",
        "parse": "presente medio + conjunción + dativo recíproco (exomologeō = confesar abiertamente)"
      },
      {
        "greek": "τὰς ἁμαρτίας",
        "translit": "tas hamartias",
        "gloss": "(vuestras) ofensas",
        "parse": "acusativo plural (hamartia = pecado)"
      },
      {
        "greek": "καὶ εὔχεσθε ὑπὲρ ἀλλήλων",
        "translit": "kai euchesthe hyper allēlōn",
        "gloss": "y orad unos por otros",
        "parse": "conjunción + presente medio + preposición + genitivo recíproco (euchomai = orar)"
      },
      {
        "greek": "ὅπως ἰαθῆτε",
        "translit": "hopōs iathēte",
        "gloss": "para que seáis sanados",
        "parse": "conjunción final + aoristo pasivo subjuntivo (iaomai = sanar)"
      },
      {
        "greek": "πολὺ ἰσχύει δέησις δικαίου",
        "translit": "poly ischyei deēsis dikaiou",
        "gloss": "mucho puede la oración del justo",
        "parse": "adverbio + presente indicativo + nominativo + genitivo (ischyō = tener fuerza, deēsis = súplica, dikaios = justo)"
      },
      {
        "greek": "ἐνεργουμένη",
        "translit": "energoumenē",
        "gloss": "(cuando) opera / es eficaz",
        "parse": "participio presente medio/pasivo (energeō = operar)"
      }
    ],
    "note": "La confesión mutua es comunitaria, no auricular jerárquica. 'Exomologeō' es confesión abierta (Mt 3:6; Hch 19:18). La oración recíproca procura sanidad (iaomai, integral). 'Poly ischyei' describe la eficacia intensa; el justo (cf. 2:23-24) ora con autoridad. 'Energoumenē' (operando) sugiere que la oración es canal del-energy divino: la súplica activa el poder de Dios en la comunidad."
  },
  "sant-5:19-20": {
    "greek": "ἀδελφοί μου, ἐάν τις ἐν ὑμῖν πλανηθῇ ἀπὸ τῆς ἀληθείας καὶ ἐπιστρέψῃ τις αὐτόν, γινωσκέτω ὅτι ὁ ἐπιστρέψας ἁμαρτωλὸν ἐκ πλάνης ὁδοῦ αὐτοῦ σώσει ψυχὴν αὐτοῦ ἐκ θανάτου καὶ καλύψει πλῆθος ἁμαρτιῶν",
    "translit": "adelphoi mou, ean tis en hymin planēthē apo tēs alētheias kai epistrepsē tis auton, ginōsketō hoti ho epistrepsas hamartōlon ek planēs hodou autou sōsei psychēn autou ek thanatou kai kalysei plēthos hamartiōn",
    "interlinear": [
      {
        "greek": "ἐάν τις ἐν ὑμῖν πλανηθῇ",
        "translit": "ean tis en hymin planēthē",
        "gloss": "si alguno entre vosotros se extravía",
        "parse": "condicional + nominativo + preposición + dativo + aoristo pasivo subjuntivo (planaō = errar, engañar)"
      },
      {
        "greek": "ἀπὸ τῆς ἀληθείας",
        "translit": "apo tēs alētheias",
        "gloss": "de la verdad",
        "parse": "preposición + genitivo (alētheia = verdad)"
      },
      {
        "greek": "καὶ ἐπιστρέψῃ τις αὐτόν",
        "translit": "kai epistrepsē tis auton",
        "gloss": "y alguno le hace volver",
        "parse": "conjunción + aoristo subjuntivo activo + acusativo (epistrephō = convertir, volver)"
      },
      {
        "greek": "γινωσκέτω ὅτι",
        "translit": "ginōsketō hoti",
        "gloss": "sepa que",
        "parse": "presente imperativo + conjunción (ginōskō = conocer)"
      },
      {
        "greek": "ὁ ἐπιστρέψας ἁμαρτωλὸν",
        "translit": "ho epistrepsas hamartōlon",
        "gloss": "el que hace volver a un pecador",
        "parse": "artículo + participio aoristo + acusativo (hamartōlos = pecador)"
      },
      {
        "greek": "ἐκ πλάνης ὁδοῦ αὐτοῦ",
        "translit": "ek planēs hodou autou",
        "gloss": "del error de su camino",
        "parse": "preposición + genitivo + genitivo + genitivo (planē = extravío, hodos = camino)"
      },
      {
        "greek": "σώσει ψυχὴν αὐτοῦ ἐκ θανάτου",
        "translit": "sōsei psychēn autou ek thanatou",
        "gloss": "salvará su alma de muerte",
        "parse": "futuro + acusativo + genitivo + preposición + genitivo (sōzō = salvar, psychē = alma/vida, thanatos = muerte)"
      },
      {
        "greek": "καὶ καλύψει πλῆθος ἁμαρτιῶν",
        "translit": "kai kalysei plēthos hamartiōn",
        "gloss": "y cubrirá multitud de pecados",
        "parse": "conjunción + futuro + acusativo + genitivo (kalyptō = cubrir, plēthos = multitud, cita de Pr 10:12)"
      }
    ],
    "note": "El epílogo es pastoral: la teología de Santiago se vuelve rescate del errante. 'Planē' (extravío) reaparece en 1:16; 5:19, encuadrando la carta. 'Epistrephō' es verbo de conversión (Hch 3:19; 26:20). 'Cubrir multitud de pecados' cita Pr 10:12 (cf. 1 Pe 4:8): el amor cubre, no oculta cínica sino redime. La salvación 'de muerte' es escatológica: el restaurador coopera en la obra pastoral de Dios."
  }
};

const ADDITIONAL_COMMENTS = {
  "s1": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas",
      "text": "Crisóstomo subraya que Santiago no reclama su parentesco carnal con Jesús como título de autoridad. Ser 'siervo de Dios y del Señor Jesucristo' es mayor dignidad que ser hermano según la carne. Las doce tribus evocan la continuidad del pueblo de Dios: el Israel escatológico, no étnico, sino mesiánico. La dispersión es geográfica y existencial: la iglesia peregrina."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry lee el saludo como programa: siervo = obediencia; doce tribus = universalidad; dispersión = condición peregrina. Santiago preside la iglesia de Jerusalén (Hch 15; Gá 2:9) y escribe como pastor a los suyos dispersos tras la persecución (Hch 8:1). La 'salud' (chairein) es saludo helenístico minimizado: lo que sigue son pruebas y pastoralidad, no cortesía."
    }
  ],
  "s2": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado",
      "text": "Bonhoeffer insiste en que el gozo en las pruebas no es emoción sino obediencia: 'considerad' (hēgeomai) es razonamiento discerniente, no sentimiento espontáneo. La gracia barata evade la prueba; la gracia cara la abraza como vía de configuración con Cristo. La hypomonē producida no es resignación sino resistencia fiel que el mundo no puede entender."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Enarrationes in Psalmos",
      "text": "Para Agustín, el oro se prueba en el fuego y la fe en la tribulación. El Sal 66:10 (nos refinaste como plata) es clave: la prueba purifica, no destruye. El creyente goza no por la prueba en sí sino por su fruto escatológico: la madurez (teleioi) del pueblo de Dios. La prueba es pedagogía del Padre, no condena del Juez."
    }
  ],
  "s3": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola de Santiago",
      "text": "Calvino muestra que la sabiduría de Santiago no es especulativa sino práctica: discernimiento para vivir las pruebas. Pedirla con fe es no oscilar entre dos opiniones (1 R 18:21). El hombre 'dipsychos' (de doble ánimo) es inestable como la ola. La fe única recibe; la fe dividida se disipa. La integridad es condición de la oración eficaz."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay subraya que 'haplōs' significa 'con generosidad sin mezcla'. Dios no da con cálculo ni reproche. La imagen de la ola del mar evoca la inconstancia (cf. Ef 4:14). El que duda no recibe porque no confía en el Dador. La sabiduría pedida en fe es don que se vuelve discernimiento ético: saber qué hacer en la prueba."
    }
  ],
  "s4": [
    {
      "author": "Síntesis basada en Scot McKnight · The Letter of James (NIV Application)",
      "text": "McKnight lee la paradoja social: el pobre se gloria en su exaltación (elevarse en Cristo) y el rico en su humillación (reconocer su fragilidad). La imagen del pasto efímero (Is 40:6-7; Sal 103:15-16) desmantela la arrogancia. La cruz nivela toda jactancia: ricos y pobres comparten la mortalidad, y la esperanza escatológica invierte el orden."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistle to the Hebrews and James (NICNT)",
      "text": "Bruce observa que el sol que quema (kausōn) evoca el siroco palestino: viento ardiente que seca la hierba en horas. La riqueza es aún más frágil: se marchita en medio de sus negocios. El rico que se gloria en su humillación reconoce que su prosperidad es bruma. La verdadera gloria es escatológica, no económica."
    }
  ],
  "s5": [
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters for Everyone",
      "text": "Wright lee la bienaventuranza en clave de Sermón del Monte (Mt 5:3-12). La 'corona de la vida' es la corona de victoria (stephanos), no la diadema del rey. Prometida a 'los que aman a Dios' (Dt 7:9; 1 Co 2:9). Soportar la prueba es vía de coronación, no de mero aguantar. La parusía traerá la corona visible."
    },
    {
      "author": "Síntesis basada en John Piper · Sermón sobre Santiago 1:12 (Desiring God)",
      "text": "Piper subraya que la corona está prometida 'a los que le aman'. El amor a Dios es la condición del pacto, no un mérito. La prueba no es castigo sino pedagogía de amor: el Padre disciplina al hijo que recibe (He 12:6). Soportar es resistir en amor, no aguantar en frío. La corona es ratificación pública del amor secreto."
    }
  ],
  "s6": [
    {
      "author": "Síntesis basada en Martín Lutero · Prefacio a la Epístola de Santiago (1522)",
      "text": "Lutero, aunque dudó del canon de Santiago, valoró este pasaje: distingue prueba (de Dios) de tentación (que no viene de Dios). La cadena del deseo-concepción-nacimiento-muerte es aguda observación antropológica. Dios es 'apeirastos kakōn', incapaz de ser atraído por el mal. La tentación nace de dentro, no de fuera: el corazón es el campo del demonio."
    },
    {
      "author": "Síntesis basada en Peter Davids · The Epistle of James (NIGTC)",
      "text": "Davids muestra que 'peirasmos' es vocablo ambivalente: prueba (que refina, de Dios) o tentación (que seduce, del propio deseo). La cadena v.14-15 es única en el NT: epithymia concibe hamartia, hamartia engendra thanatos. El verbo 'exelkō' (atraer) y 'deleazō' (cebar) son vocablos de pesca: el deseo es anzuelo que captura."
    }
  ],
  "s7": [
    {
      "author": "Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus",
      "text": "Bauckham muestra que 'Padre de las luces' evoca Gn 1:14-18 (los astros como luces). Pero Dios no está sometido a los ciclos astrales como los dioses helenísticos: en él no hay 'parallagē' (cambio de naturaleza) ni 'aposkiasma tropēs' (sombra de rotación, como los eclipses). La inmutabilidad divina es garantía de bondad frente a la tentación."
    },
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The Letter of James (AB)",
      "text": "Johnson lee el v.18 como clímax: la 'palabra de verdad' (logos alētheias) engendra al creyente como 'aparchē' (primicias) de la nueva creación. El verbo 'apekuēsen' (dio a luz) personifica a la palabra como madre. Las primicias evocan Ex 23:19 y la ofrenda sagrada. La nueva creación es don perfecto por excelencia, opuesto a la tentación."
    }
  ],
  "s8": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener ubica la triada 'pronto-tardo-tardo' en la ética moral popular judía y estoica, pero radicalizada por Santiago. La ira era considerada virtud en el mundo antiguo (cf. Aristóteles); Santiago la relativiza. La 'palabra implantada' (emphyton logon) es la Torá interiorizada por el Espíritu. La ira la bloquea: hay incompatibilidad litúrgica entre enojo y justicia."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · New Testament Theology",
      "text": "Marshall ve aquí resonancia del Sermón del Monte (Mt 5:22 sobre la ira contra el hermano). La 'ira del hombre' (orgē anthrōpou) se opone a la 'justicia de Dios' (dikaiosynē theou). La justicia que Dios produce no es compatible con la ira que el hombre genera. La ascesis del habla es previa a la recepción de la palabra."
    }
  ],
  "s9": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado",
      "text": "Bonhoeffer desarrolló su teología de la 'gracia cara' a partir de pasajes como éste. El oidor que no actúa se autoengaña con una lógica falsa (paralogizomai). La palabra exige encarnación: el cristianismo sin obras es religiosidad narcisista. La 'ley perfecta de la libertad' es la palabra activa que el creyente contempla y práctica."
    },
    {
      "author": "Síntesis basada en Thomas Schreiner · James (BECNT)",
      "text": "Schreiner subraya el paralelo con Mt 7:24-27: las dos casas, los dos cimientos. El 'poiētēs logou' (hacedor de la palabra) resiste la tormenta; el oidor que no actúa se derrumba. La 'ley perfecta de la libertad' (1:25) no es ley abolida sino interiorizada. Mirar en el espejo y olvidarse es la metáfora del autoengaño."
    }
  ],
  "s10": [
    {
      "author": "Síntesis basada en John Stott · La fe cristiana en sociedad",
      "text": "Stott ve en Santiago 1:27 la síntesis de la ética social cristiana: amparo al débil y pureza personal. Las viudas y los huérfanos son los desprotegidos del AT (Ex 22:22; Sal 68:5). La doble dimensión evita el ritualismo estéril y el activismo sin santidad. La religión pura es relacional y personal a la vez."
    },
    {
      "author": "Síntesis basada en Craig Blomberg · James (ECNT)",
      "text": "Blomberg observa que 'thrēskeia' (religión) en el griego helenístico se refería a la observancia ritual externa. Santiago la redefine con dos dimensiones: acción social y pureza. Sin obras de misericordia, la piedad es fraude; sin pureza, la misericordia es ideología. El mundo del que el creyente se guarda es el sistema rebelde (cf. 4:4)."
    }
  ],
  "s11": [
    {
      "author": "Síntesis basada en Ralph Martin · James (WBC)",
      "text": "Martin muestra que la 'fe en nuestro Señor Jesucristo glorioso' es incompatibile con la prosōpolēmpsia. La gloria (doxa) de Cristo juzga toda jerarquía social. En su presencia, el oro del rico y el polvo del pobre pierden peso relativo. La fe verdadera nivela a los creyentes ante el Kyrios. El favoritismo traiciona la gloria del Señor."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Réforme dogmatique",
      "text": "Bavinck lee la prohibición del favoritismo como consecuencia de la doctrina de la imagen Dei y del pacto. Dios no hace acepción (Dt 10:17) y forma un pueblo semejante. La distinción entre ricos y pobres en la asamblea reproduce el orden del mundo y contradice el orden del Reino. La fe verdadera es igualadora porque reconoce al mismo Señor."
    }
  ],
  "s12": [
    {
      "author": "Síntesis basada en Douglas Moo · The Letter of James (PNTC)",
      "text": "Moo reconstruye la escena realista: en las sinagogas cristianas, los asientos estaban jerarquizados. El 'buen lugar' era para los notables; el 'estrado' (hypopodion) era el lugar del inferior. La ropa espléndida y el anillo de oro eran marcadores de patronazgo. Reproducir esa jerarquía en la asamblea es aplicar la lógica del foro a la eucaristía."
    },
    {
      "author": "Síntesis basada en Ben Witherington · Jesus the Sage and the Letter of James",
      "text": "Witherington subraya que el 'mal razonamiento' (dielogisasthe) del v.4 juzga según las apariencias, como hacen los malos jueces (cf. Jn 7:24). La asamblea cristiana no puede ser tribunal social. La fe verdadera crea una comunidad 'sin distinciones' (Gá 3:28), donde el honor se da por el bautismo y no por la riqueza."
    }
  ],
  "s13": [
    {
      "author": "Síntesis basada en D.A. Carson · From Sabbath to Lord's Day / New Testament Theology",
      "text": "Carson conecta la elección de los pobres con el cántico de Ana (1 Sa 2:8) y la primera bienaventuranza (Lc 6:20). 'Pobres en el mundo pero ricos en fe' resume la subversión escatológica. No es romanticismo de la pobreza sino elección divina que invierte criterios de honor. El reino prometido a los que aman a Dios es herencia de los despreciados."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters for Everyone",
      "text": "Wright observa que 'herederos del reino' es lenguaje de soberanía escatológica. Los pobres, que el sistema ignora, son los herederos. El reino prometido (v.5) juzga el favoritismo (v.1): si los pobres son herederos, exaltar al rico es traición. La fe en el Señor glorioso produce iglesia que invierte los criterios de honor."
    }
  ],
  "s14": [
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays ve en la 'ley real' la hermenéutica cristiana del AT: el mandamiento del amor (Lv 19:18) elevado por Jesús (Mt 22:39) rige toda la ley. La 'ley real' juzga el favoritismo: amar al prójimo como a sí mismo impide exaltar al rico y humillar al pobre. La ética del Reino es criterio hermenéutico para toda la Torá."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistle to the Hebrews and James (NICNT)",
      "text": "Bruce recuerda que 'basilikos' (real) se refiere a la ley promulgada por el Rey (Cristo) y rige el Reino. Lv 19:18 está en el mismo capítulo que Lv 19:15 (no acepción de personas): la coherencia interna del Levítico es notable. Santiago recupera la unidad ética del AT y la relee cristológicamente."
    }
  ],
  "s15": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener muestra que la unidad de la ley era axioma judío (cf. Dt 27:26). Santiago lo aplica al favoritismo: si rompes un punto (no adulterar, no matar) te haces culpable de toda. La cita de los mandamientos sexto y séptimo (no matarás, no cometerás adulterio) muestra continuidad con el Decálogo. La ley es unidad orgánica."
    },
    {
      "author": "Síntesis basada en Thomas Schreiner · James (BECNT)",
      "text": "Schreiner subraya que la lógica de Stg 2:10 es la misma de Gá 3:10 y Ro 3:19-20: la ley entera exige obediencia entera. Pero Santiago no está debatiendo justificación inicial sino la consistencia ética del creyente. El favoritismo rompe la ley real (v.8) y, por tanto, toda la ley. La fe verdadera guarda la ley como unidad."
    }
  ],
  "s16": [
    {
      "author": "Síntesis basada en Peter Davids · The Epistle of James (NIGTC)",
      "text": "Davids muestra que la 'ley de la libertad' (1:25; 2:12) no es ley abolida sino interiorizada por el Espíritu. El juicio final será 'según misericordia' (cf. Mt 5:7; 6:14-15; 18:32-35). 'La misericordia triunfa sobre el juicio' (katakauchatai) personifica la misericordia como vencedora. El creyente vive bajo el reinado misericordioso."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry comenta que el juicio sin misericordia es el del que no practicó misericordia (cf. Mt 18:32-35, parábola del siervo despiadado). La medida con que medimos vuelve sobre nosotros (Mt 7:2). La ley de libertad es ley del Reino que juzga con la misma vara con que se midió. La misericordia no es opción sino condición."
    }
  ],
  "s17": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola de Santiago",
      "text": "Calvino aclara que Santiago no contradice la justificación por la fe sola (Ro 3:28). La fe verdadera 'nunca está sola' (sola fide numquam sola): siempre produce obras. El problema de Santiago es la fe meramente intelectual (assensus), no la fe fiducial que abraza a Cristo. Pablo refuta el legalismo; Santiago refuta el antinomismo. Coinciden en lo esencial."
    },
    {
      "author": "Síntesis basada en John Piper · The Future of Justification (síntesis aplicada a Santiago)",
      "text": "Piper matiza que la fe que justifica es fiducial y fructífera. Santiago denuncia la fe muerta (nekra); Pablo defiende la fe viva (zōsa). La fe que no obra no es fe débil sino cadáver. Las imágenes de s1 (oración sin vestido y sin alimento) son retórica profética: el cristianismo sin misericordia es fraude. La fe verdadera abraza y obra."
    }
  ],
  "s18": [
    {
      "author": "Síntesis basada en Martín Lutero · Prefacio a la Epístola de Santiago (1522)",
      "text": "Lutero consideraba Santiago 'epístola de paja' comparada con el Evangelio de Juan, Romanos, Gálatas y 1 Pedro, porque le faltaba la claridad cristológica paulina. Sin embargo, en este pasaje Lutero reconoce agudeza: los demonios también confiesan el Shema y, sin embargo, no se salvan. La fe muerta es demoníaca; la fe viva abraza al Dios único con obras de obediencia."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay subraya que 'phrissō' (tiemblan) describe el escalofrío del terror (cf. Mc 5:7, donde el demonio confiesa a Jesús como Hijo del Altísimo). La teología correcta sin obediencia es demoníaca. La fe verdadera abraza al Dios único con obras de amor al prójimo. La ortodoxia sin ética es herejía práctica, aunque sea doctrina correcta."
    }
  ],
  "s19": [
    {
      "author": "Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus",
      "text": "Bauckham muestra que Santiago lee Gn 15:6 (fe) a la luz de Gn 22 (Akedah). La justificación por obras de Abraham no contradice a Pablo: Santiago mira el cumplimiento de la fe en el sacrificio de Isaac, Pablo mira el momento inicial de la justificación por la fe. 'Amigo de Dios' (philos theou) es título único (Is 41:8; 2 Cr 20:7)."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · De fide et operibus",
      "text": "Para Agustín, Abraham fue justificado por la fe que obra por el amor (fides quae per dilectionem operatur, Gá 5:6). La fe verdadera se vuelve obra por la caridad. No hay contradicción entre Pablo y Santiago: la fe inicial madura en obras de amor. El Akedah manifiesta la fe justificante como fe obediente."
    }
  ],
  "s20": [
    {
      "author": "Síntesis basada en Scot McKnight · The Letter of James (NIV Application)",
      "text": "McKnight ve en la pareja Abraham-Rahab el cuadro inclusivo del pueblo de Dios: el patriarca y la marginal, el judío y la cananea, el varón y la mujer, el circunciso y la prostituta. La fe viva cruza fronteras geográficas, sexuales y morales. Rahab anticipa la inclusión de los gentiles (cf. Mt 1:5, en la genealogía de Cristo)."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas",
      "text": "Crisóstomo comenta que Santiago añade a Abraham a Rahab para humillar la jactancia étnica. Si Abraham, el patriarca, fue justificado por obras, también Rahab, la prostituta. La gracia no hace acepción de personas. La fe verdadera obra de manera distinta en cada caso: Abraham ofreciendo, Rahab escondiendo; pero ambos creyeron y obraron."
    }
  ],
  "s21": [
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The Letter of James (AB)",
      "text": "Johnson observa que el oficio de 'didaskalos' en la iglesia primitiva conllevaba autoridad y, por tanto, mayor responsabilidad (cf. Hch 13:1; Ef 4:11). El 'meizon krima' responde al modelaje con la palabra y la vida. Santiago prepara la sección sobre la lengua (3:2-12): quien enseña con la boca ha de gobernarla con la vida. El maestro es primero discípulo."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Vida en comunidad",
      "text": "Bonhoeffer advierte que el ministerio de la enseñanza puede convertirse en pedestal. El 'no muchos maestros' protege a la comunidad de la inflación magisterial y al maestro del orgullo. El servicio de la palabra es ministerio (diakonia), no señorío. La palabra enseñada juzga primero al que la enseña (cf. Ro 2:21-23)."
    }
  ],
  "s22": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola de Santiago",
      "text": "Calvino ve en 'todos ofendemos' (pánta ptaíomen) la confesión de la universalidad del pecado, eco de 1 R 8:46. El maestro no es impecable; sólo el 'varón perfecto' (teleios anēr) controla su lengua, y esa perfección es madurez en camino, no impecabilidad. Quien controla la lengua controla el cuerpo entero (v.2b): la lengua es el timón del ser."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · New Testament Theology",
      "text": "Marshall ve resonancia con 1 Jn 1:8: si decimos que no tenemos pecado, nos engañamos. La humildad del maestro nace de la conciencia de su propia ofensa lingüística. El 'varón perfecto' no es impecable sino íntegro: la madurez cristiana se mide por el dominio de la palabra. La lengua es el frente de batalla decisivo."
    }
  ],
  "s23": [
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay muestra que las dos metáforas (freno y timón) son sapienciales: pequeñas piezas que gobiernan grandes fuerzas. El freno del caballo (cf. Pr 26:3) y el timón del barco son imágenes vivas en un mundo mediterráneo. La lengua 'se jacta' (megalauchelei) de grandes cosas porque su pequeñez engaña. El sabio reconoce en lo pequeño el principio de gobierno."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistle to the Hebrews and James (NICNT)",
      "text": "Bruce recuerda Pr 18:21: 'la muerte y la vida están en poder de la lengua'. Las metáforas de Santiago ilustran este axioma sapiencial. El freno decide el rumbo del caballo; el timón decide el rumbo de la nave; la lengua decide el rumbo de la vida. La jactancia de la lengua es proporcional a su capacidad de destrucción."
    }
  ],
  "s24": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas",
      "text": "Crisóstomo comenta la gradación: la lengua es fuego, mundo de maldad, contaminante del cuerpo, inflamadora del 'ciclo de la creación' (trochos tēs geneseōs). Su fuente es la gehenna (Mt 5:22). El paralelo con Mt 15:11 es directo: lo que sale de la boca contamina. La lengua es manifestación del infierno en el micrófono del corazón."
    },
    {
      "author": "Síntesis basada en D.A. Carson · From Sabbath to Lord's Day / New Testament Theology",
      "text": "Carson ve en 'trochos tēs geneseōs' (rueda de la creación/vida) una imagen cósmica: la lengua inflama toda la creación. La gehenna como fuente subraya la dimensión demoníaca del mal lingüístico. Nadie puede domar la lengua solo (v.8): sólo el Espíritu que santifica el corazón puede aquietar la boca. La lengua es epifenómeno del corazón."
    }
  ],
  "s25": [
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry subraya la contradicción teológica: la misma boca bendice a Dios y maldice al hombre creado a su imagen (Gn 1:26). La imagen Dei fundamenta la dignidad inviolable del prójimo: maldecirlo es blasfemar contra el Modelo. Mt 12:34 ('de la abundancia del corazón habla la boca') es paralelo: la doble lengua revela un corazón dividido."
    },
    {
      "author": "Síntesis basada en John Piper · Sermón sobre Santiago 3:9-12 (Desiring God)",
      "text": "Piper radicaliza: maldecir a un hombre creado a imagen de Dios es blasfemia indirecta. La fuente (manantial) no puede dar agua dulce y amarga (v.11); la higuera no da aceitunas (v.12). Las imágenes son imposibilidades naturales: revelan la perversidad de la doble lengua. La fe verdadera produce palabras coherentes con la bendición."
    }
  ],
  "s26": [
    {
      "author": "Síntesis basada en Herman Bavinck · Réforme dogmatique",
      "text": "Bavinck recuerda que la sabiduría bíblica se verifica en conducta (Pr 11:2: con los humildes está la sabiduría). Santiago recupera la pregunta sapiencial ('¿quién es sabio?') y la responde éticamente: muestre por la buena conducta sus obras en 'mansedumbre de sabiduría' (praütēti sophias). La sabiduría no es discurso sino vida."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters for Everyone",
      "text": "Wright ve resonancia con Mt 5:5 (bienaventurados los mansos). La nueva aristocracia del Reino la forman los mansos, no los oradores. La 'sabia mansedumbre' contrasta con la 'sabiduría' falsa del v.14 (celos amargos, ambición). La sabiduría de lo alto se manifiesta en conducta humilde, no en elocuencia altiva."
    }
  ],
  "s27": [
    {
      "author": "Síntesis basada en Ben Witherington · Jesus the Sage and the Letter of James",
      "text": "Witherington muestra que los tres adjetivos 'epigeios, psychikē, daimoniōdēs' (terrenal, animal, diabólica) son antítesis de la sabiduría de lo alto. Don hay celos y ambición, hay 'akatastasia' (desorden) y toda obra perversa. El paralelo con 2 Co 12:20 (obras de la carne) es notable: la falsa sabiduría produce ruido comunitario."
    },
    {
      "author": "Síntesis basada en Ralph Martin · James (WBC)",
      "text": "Martin observa que 'psychikē' (animal, mera alma) es lo opuesto a 'pneumatikē' (espiritual, 1 Co 2:14-15). La sabiduría sin el Espíritu es meramente natural, sin dimensión escatológica. 'Daimoniōdēs' (diabólica) indica su origen último. La falsa sabiduría es estrategia del maligno disfrazada de prudencia."
    }
  ],
  "s28": [
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters for Everyone",
      "text": "Wright observa el paralelo con el fruto del Espíritu (Gá 5:22-23): sabiduría y Espíritu coinciden en la praxis. Los siete adjetivos (pura, pacífica, amable, benigna, misericordiosa, fructífera, sincera) contrastan con los siete vicios de Pr 6:16-19. La pureza encabeza la lista porque sin ella las demás virtudes se falsifican."
    },
    {
      "author": "Síntesis basada en Douglas Moo · The Letter of James (PNTC)",
      "text": "Moo subraya que 'anōthen' (de lo alto) es la misma palabra de 1:17 (don perfecto de lo alto) y 3:15 (sabiduría de lo alto). La sabiduría celestial es don, no conquista. 'Adiakritos' (sin incertidumbre, sin dividirse) se opone al 'dipsychos' (1:8, hombre de doble ánimo). La sabiduría única produce vida íntegra."
    }
  ],
  "s29": [
    {
      "author": "Síntesis basada en John Piper · Sermón sobre Santiago 3:18 (Desiring God)",
      "text": "Piper subraya la metáfora agrícola: la paz es el terreno donde la justicia fructifica. No basta evitar conflictos: hay que producir paz. Mt 5:9 hace de los pacificadores hijos de Dios: la paz activa es semejanza filial. La justicia y la paz son gemelas (Sal 85:10): la una sin la otra se falsifica."
    },
    {
      "author": "Síntesis basada en Scot McKnight · The Letter of James (NIV Application)",
      "text": "McKnight ve en Stg 3:18 la síntesis: la sabiduría de lo alto produce pacificadores que siembran justicia en paz. La siembra exige paciencia de agricultor (cf. 5:7-8). Los 'eirēnopoioi' (hacedores de paz) son agentes activos, no pasivos. La justicia no se impone por la fuerza sino que se siembra en relaciones reconciliadas."
    }
  ],
  "s30": [
    {
      "author": "Síntesis basada en Richard Hays · The Conversion of the Imagination",
      "text": "Hays muestra que Santiago fusiona imágenes agrícolas del AT (Os 10:12; Sal 85:10-13) con la bienaventuranza pacificadora (Mt 5:9). La justicia no se impone: se siembra. He 12:11 también une disciplina y fruto apacible de justicia. La sabiduría del Reino madura en surcos de paz. La paciencia del agricultor (5:7) es la del pacificador."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · De civitate Dei (Libro XIX sobre la paz)",
      "text": "Para Agustín, la paz (pax) es 'tranquillitas ordinis': la tranquilidad del orden. La justicia y la paz son inseparables: sin justicia no hay paz verdadera, sin paz la justicia no fructifica. El pacificador cristiano siembra justicia para cosechar paz. La ciudad de Dios se construye con la sabiduría de lo alto."
    }
  ],
  "s31": [
    {
      "author": "Síntesis basada en Thomas Schreiner · James (BECNT)",
      "text": "Schreiner muestra que Santiago diagnostica el conflicto comunitario con categoría militar: 'polemoi kai machai' (guerras y batallas). Su origen son los 'hēdonai' (placeres) que combaten en los miembros. La codicia frustrada (v.2) mata la oración: 'pedís y no recibís porque pedís mal' (v.3). La liturgia y la libido son inseparables."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Ética",
      "text": "Bonhoeffer ve en Stg 4:1-3 una teología de la concupiscencia: el deseo no satisface produce violencia. Las 'guerras' comunitarias son síntoma del deseo desordenado. La oración corrupta (pedir para gastos en placeres) es ideología disfrazada de piedad. La comunidad que no examina sus deseos no tiene oración verdadera."
    }
  ],
  "s32": [
    {
      "author": "Síntesis basada en Ralph Martin · James (WBC)",
      "text": "Martin muestra que el lenguaje de adulterio es del AT profético (Os 1-3; Jer 3; Ez 16): la alianza con Dios es nupcial, la infidelidad es idolatría. 'Amistad con el mundo' (philia tou kosmou) no es relación con la creación buena sino con el sistema rebelde. 1 Jn 2:15 formula la misma lógica. El Espíritu 'tiende a envidia' (v.5): celo nupcial."
    },
    {
      "author": "Síntesis basada en Martín Lutero · Sermón sobre los dos reinos (aplicado a Santiago 4:4)",
      "text": "Lutero distingue el 'mundo' como creación buena (que el cristiano ama) y el 'mundo' como sistema rebelde (que el cristiano rechaza). Santiago habla del segundo. La amistad con el mundo es enemistad con Dios porque es lealtad dividida. El creyente está en el mundo pero no es del mundo (Jn 17:15-16)."
    }
  ],
  "s33": [
    {
      "author": "Síntesis basada en Craig Blomberg · James (ECNT)",
      "text": "Blomberg subraya que Santiago y Pedro (1 Pe 5:5) citan el mismo Proverbios 3:34, mostrando un fondo catequético común. 'Mayor gracia' (meizona charin) responde al 'mayor juicio' de los maestros (3:1) y al 'mayor pecado' del orgullo. La antítesis soberbia-humildad estructura toda la sección 4:6-10."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola de Santiago",
      "text": "Calvino comenta que la gracia mayor responde a la culpa mayor: donde abundó el pecado, sobreabundó la gracia (Ro 5:20). La humildad no es virtud natural sino don que la gracia activa en el que se postra. El Dios que resiste a los soberbios es el mismo que da gracia a los humildes: dos caras de la misma santidad."
    }
  ],
  "s34": [
    {
      "author": "Síntesis basada en Peter Davids · The Epistle of James (NIGTC)",
      "text": "Davids muestra que los cuatro imperativos (someteos, resistid, acercaos, limpiaos) forman una secuencia litúrgica. La sumisión a Dios precede a la resistencia al diablo (cf. Ef 4:27). 'Acercaos' (eggizō) es verbo cultual (Lv 10:3; Sal 145:18). El lamento y la exaltación (v.9-10) remiten al Magníficat (Lc 1:52)."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay subraya que 'antithēte tō diabolō' (resistid al diablo) presupone sumisión previa a Dios. El diablo huye del creyente sometido, no del creyente autónomo. 'Eggisate tō theō' (acercaos a Dios) es invitación cultual: el creyente entra al santuario por la humildad. La ascesis cristiana es litúrgica antes que moral."
    }
  ],
  "s35": [
    {
      "author": "Síntesis basada en Douglas Moo · The Letter of James (PNTC)",
      "text": "Moo muestra que murmurar del hermano es juzgar a la ley (que manda amar al prójimo, 2:8) y usurpar el lugar del único Legislador. Lv 19:16 prohíbe el chisme en el mismo capítulo del 'amarás a tu prójimo'. Mt 7:1-2 articula la misma lógica. Sólo Dios, que puede salvar y destruir, es Juez; el creyente es receptor."
    },
    {
      "author": "Síntesis basada en John Stott · La cruz de Cristo",
      "text": "Stott ve en Stg 4:11-12 la prohibición de usurpar el lugar de Dios. El murmurador se constituye en juez del hermano y, por tanto, en juez de la ley que manda amarlo. La humildad cristiana prohíbe esta arrogancia. Sólo el Kyrios puede juzgar; el creyente está bajo la ley, no sobre ella. La crítica mutua es ateísmo práctico."
    }
  ],
  "s36": [
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay muestra que 'atmis' (vapor, neblina) reaparece en 1 Pe 1:24 citando Is 40:6-7. La vida es frágil y breve. El problema no es planificar sino jactarse sin la cláusula 'si el Señor quiere' (v.15). La sabiduría reconoce la contingencia. La jactancia empresarial es ateísmo práctico: actuar como si Dios no existiera."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters for Everyone",
      "text": "Wright subraya que el 'si el Señor quiere' no es fórmula mágica sino reconocimiento de la soberanía divina sobre los planes humanos. La vida cristiana es planificación bajo teonomía. La imagen de la neblina (atmis) evoca los Salmos (Sal 39:5; 102:3; 144:4 LXX) y llama a la sabiduría que numera los días (Sal 90:12)."
    }
  ],
  "s37": [
    {
      "author": "Síntesis basada en Scot McKnight · The Letter of James (NIV Application)",
      "text": "McKnight ve en Stg 4:17 la ampliación de la categoría de pecado: no sólo hacer el mal, sino omitir el bien. Es eco de Lv 5:17 (pecado por omisión) y de Lc 12:47 (siervo que sabía y no hizo). La ética del Reino es proactiva: el conocimiento crea obligación. La fe verdadera no es sólo evitar el mal, sino hacer el bien conocido."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistle to the Hebrews and James (NICNT)",
      "text": "Bruce observa que la cláusula sella la unidad temática de la carta: la fe verdadera obra lo bueno. La omisión del bien conocido es pecado, tan real como la comisión del mal. La antropología subyacente asume que el creyente sabe lo bueno (cf. Ro 2:15) y, por tanto, es responsable. La fe sin fruto es omisión culpable."
    }
  ],
  "s38": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener muestra que el 'age nyn' (¡vamos ahora!) introduce tres ayes proféticos contra ricos opresores. Lc 6:24 ('¡ay de vosotros, ricos!') es el contrapeso de la bienaventuranza a los pobres. Las riquezas 'se pudren' y las ropas son 'comidas por la polilla' (cf. Mt 6:19): el oro y la ropa, íconos de estatus, se vuelven testigos de cargo."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry comenta que los ricos aquí no son todos los ricos, sino los ricos opresores (cf. 5:4-6). Las riquezas 'podridas' y las ropas 'comidas por polilla' son imágenes proféticas (Is 50:9; 51:8). El oro y la plata 'se oxidan' (v.3) y su óxido será testigo en el juicio. La riqueza acumulada sin uso generoso se vuelve cargo."
    }
  ],
  "s39": [
    {
      "author": "Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus",
      "text": "Bauckham subraya que el título 'Señor de los ejércitos' (Sabaoth) evoca el Dios guerrero de Israel en defensa del oprimido. El salario retenido 'clama' como la sangre de Abel (Gn 4:10). Lv 19:13 ya prohibía retener el jornal. La economía es terreno escatológico: Dios escucha el clamor del obrero defraudado."
    },
    {
      "author": "Síntesis basada en John Piper · Sermón sobre Santiago 5:4 (Desiring God)",
      "text": "Piper radicaliza: la justicia social no es opcional sino teología. El salario retenido es clamor que llega a los oídos del Sabaoth. La idolatría del dinero se manifiesta en la injusticia laboral. El empleador cristiano no puede retener el salario: es robo con agravante de que la víctima es el débil. El clamor llega al tribunal de Dios."
    }
  ],
  "s40": [
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The Letter of James (AB)",
      "text": "Johnson lee este pasaje en clave de teología del martirio: la opresión es ya escatología activa. La metáfora del ganado engordado evoca Jer 12:3 ('día de matanza') y Jer 25:34. Los ricos son bestias que ignoran su propio destino. El 'justo' (v.6) es víctima, como el Siervo de Is 53. El día del Señor se decide en cómo se trata al justo."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · New Testament Theology",
      "text": "Marshall ve resonancia con la teología del Siervo sufriente (Is 53:7). El justo que no resiste es figura cristológica (cf. Hch 8:32-33). La opresión al justo es pecado contra Cristo mismo (Hch 9:4: 'Saulo, ¿por qué me persigues?'). El día de matanza se decide en el trato al justo: criterio del juicio final (Mt 25:40)."
    }
  ],
  "s41": [
    {
      "author": "Síntesis basada en N.T. Wright · Early Christian Letters for Everyone",
      "text": "Wright ve en la parusía el horizonte activo de la paciencia. La metáfora del agricultor une lluvia temprana (siembra) y tardía (cosecha): el ciclo agrícola de Palestina (Dt 11:14). Is 30:18 presenta a un Dios que también 'espera'. La paciencia cristiana no es pasiva: afirma el corazón (v.8) en la promesa cierta."
    },
    {
      "author": "Síntesis basada en Douglas Moo · The Letter of James (PNTC)",
      "text": "Moo subraya que 'makrothymēsate' (tened paciencia) aparece tres veces en dos versículos: la paciencia larga es la virtud escatológica. El agricultor 'ekdechetai' (aguarda) el fruto precioso. La parusía (parousia) se menciona dos veces: horizonte activo, no pasivo. El perfecto 'ēngiken' (se ha acercado) subraya la inminencia inaugurada."
    }
  ],
  "s42": [
    {
      "author": "Síntesis basada en John Stott · La cruz de Cristo",
      "text": "Stott ve en 'stenazō' (quejarse) el murmullo del desierto (Ex 16:2). La prohibición cierra el círculo del chismeo (4:11) y la murmuración. 'El Juez está a la puerta' repite la escatología inminente: la parusía es también tribunal. La medida con que medimos vuelve sobre nosotros (Mt 7:1-2). La comunidad que espera al Juez no puede erigirse en tribunal mutuo."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · Enarrationes in Psalmos",
      "text": "Para Agustín, el murmullo contra el hermano es pecado contra la caridad. El 'juez a la puerta' es Cristo que viene: el corazón murmurador será expuesto. Sal 50:6 ('Dios es el juez') es paralelo. La comunidad que vive bajo la parusía cultiva el silencio misericordioso. La paciencia escatológica se vuelve silencio fraterno."
    }
  ],
  "s43": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · El precio del discipulado",
      "text": "Bonhoeffer subraya que el discípulo no escoge su suerte: la hereda del perfil profético. Sufrir 'en el nombre del Señor' es la marca apostólica. La paciencia profética es activa, no resignada: habla y aguarda. Mt 5:12 convierte la persecución de los profetas en bienaventuranza. El creyente se une a la cadena de los testigos."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre las epístolas católicas",
      "text": "Crisóstomo recuerda que Israel persiguió a sus profetas (2 Cr 36:16; Mt 23:37). Santiago invita a tomarlos como ejemplo de paciencia en el sufrimiento. Los profetas hablaron 'en el nombre del Señor': su palabra era de Dios, su suerte fue de rechazo. La paciencia profética es perseverar hablando, no callar aguantando."
    }
  ],
  "s44": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Epistle to the Hebrews and James (NICNT)",
      "text": "Bruce recuerda que el Job bíblico también protesta y demanda explicaciones. La 'paciencia de Job' (hypomonē) es resistencia fiel, no silencio sumiso. El 'fin del Señor' (telos kyriou) remite a Job 42:10: la restauración doble. Santiago revela el corazón del Señor: 'polysplanchnos kai oiktirmōn', eco de Ex 34:6."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay subraya que Job es paradigma de paciencia aunque en el libro bíblico Job debate, protesta y demanda. La 'paciencia de Job' es fidelidad en la pregunta, no silencio en la sumisión. El 'fin del Señor' muestra que Dios restaura y compadece. La bienaventuranza del que sufre (v.11) es escatológica, no resignación estoica."
    }
  ],
  "s45": [
    {
      "author": "Síntesis basada en Thomas Schreiner · James (BECNT)",
      "text": "Schreiner subraya que Santiago cita casi literalmente el Sermón del Monte (Mt 5:34-37). El 'sobre todo' indica la importancia capital. Jurar por el cielo o la tierra es instrumentalizar a Dios. La coherencia con Mt 23:16-22 es notable: todo juramento indirectamente invoca a Dios. El 'sí, sí; no, no' es la palabra transfigurada."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry comenta que los cristianos del primer siglo recibían la prohibición del juramento como ética del Sermón del Monte. La verdad del creyente no requiere garantías añadidas. El 'sí, sí; no, no' es la palabra del Reino, donde la honestidad es completa. Tertuliano y los primeros apologistas testifican que los cristianos no juraban."
    }
  ],
  "s46": [
    {
      "author": "Síntesis basada en Douglas Moo · The Letter of James (PNTC)",
      "text": "Moo muestra la integración de vida y liturgia: no hay zona neutral. Sal 50:15 invita a invocar en la angustia; Ef 5:19 articula la alabanza llena del Espíritu. La iglesia que ora y canta en cada estado vive la presencia de Dios en la alternancia de las estaciones humanas. La aflicción y la alegría son ambas ocasiones litúrgicas."
    },
    {
      "author": "Síntesis basada en Peter Davids · The Epistle of James (NIGTC)",
      "text": "Davids subraya que 'proseuchesthō' (ore) y 'psalletō' (cante salmos) son presentes imperativos: prácticas continuas. El Sal 50:15 ('invócame en el día de la angustia') es paralelo. La alabanza (Ef 5:19) no es opcional sino respuesta natural a la alegría. La vida cristiana integra oración y canto según la estación."
    }
  ],
  "s47": [
    {
      "author": "Síntesis basada en Craig Blomberg · James (ECNT)",
      "text": "Blomberg muestra que el rito une unción (corporal/espiritual) e imposición de manos por los ancianos. Mc 6:13 muestra a los discípulos ungiendo enfermos: la práctica es apostólica. 'Sōsei' (salvará) y 'egersei' (levantará) tienen resonancia escatológica. La conexión con el perdón (v.15b) revela que la enfermedad puede tener raíz espiritual."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays ve en Stg 5:14-15 una eclesiología de cuidado pastoral: los ancianos (presbíteros) son agentes de sanidad. La unción con aceite tiene valor simbólico (Espíritu, sanidad) y medicinal (Is 1:6; Lc 10:34). La oración de fe (euche pisteōs) es clamero confiado al Dios que sana. La sanidad integra cuerpo, alma y comunidad."
    }
  ],
  "s48": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a la Epístola de Santiago",
      "text": "Calvino rechaza la confesión auricular obligatoria medieval pero valora la mutua entre hermanos. La confesión mutua (no sólo a Dios ni sólo al sacerdote) crea comunidad terapéutica. La oración del justo 'poly ischyei': el vocablo es hapax del NT. La sanidad integral requiere honestidad relacional: no hay oración poderosa sin confesión compartida."
    },
    {
      "author": "Síntesis basada en John Piper · Sermón sobre Santiago 5:16 (Desiring God)",
      "text": "Piper subraya que la confesión mutua rompe el aislamiento del pecado. El cristiano que confiesa a su hermano recibe oración, sanidad y restauración. La oración del justo 'poly ischyei': no por la cantidad sino por la calidad de fe. La eficacia de la oración está enlazada a la integridad relacional. Confesión y oración son gemelas terapéuticas."
    }
  ],
  "s49": [
    {
      "author": "Síntesis basada en William Barclay · The Letters of James and Peter (DSB)",
      "text": "Barclay subraya que Elías no es superhombre: 'homoiopathēs hēmin' (sujeto a pasiones semejantes a las nuestras). El modelo es la oración del profeta (1 R 17:1; 18:42-45), no su heroísmo. Lc 4:25 recuerda los tres años y seis meses de sequía. La oración eficaz no requiere santidad heroica sino fidelidad profética."
    },
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The Letter of James (AB)",
      "text": "Johnson observa que Elías es modelo de oración porque oró 'proseuchē proseuxato' (oración oró, semitismo intensivo). La sequía y la lluvia son actos proféticos: la oración mueve el cielo porque el cielo ya movió al orante. El modelo profético (1 R 17-18) y la fragilidad humana ('homoiopathēs') coinciden: la oración del justo es eficaz."
    }
  ],
  "s50": [
    {
      "author": "Síntesis basada en Richard Bauckham · James: Wisdom of James, Brother of Jesus",
      "text": "Bauckham subraya que el epílogo es pastoral: la teología de Santiago se vuelve rescate del errante. 'Planē' (extravío) reaparece en 1:16 y 5:19, encuadrando la carta. 'Epistrephō' es verbo de conversión (Hch 3:19; 26:20). 'Cubrir multitud de pecados' cita Pr 10:12 (cf. 1 Pe 4:8): el amor cubre, no oculta cínico sino redime."
    },
    {
      "author": "Síntesis basada en Scot McKnight · The Letter of James (NIV Application)",
      "text": "McKnight ve en el epílogo la síntesis de la carta: la sabiduría de Santiago no se queda en denuncia sino que se vuelca en rescate. La restauración del errante es pastoral del retorno. El que restaura coopera en la obra de Dios: salva un alma de muerte y cubre multitud de pecados. La fe verdadera se vuelve búsqueda del hermano perdido."
    }
  ]
};

const GLOSSARY = {
  "Prueba": "Del griego 'peirasmos'. En Stg 1:2-4, las pruebas refinan la fe como el fuego al oro. Dios prueba para madurar (dokimion produce hypomonē). La prueba no es castigo sino pedagogía escatológica. Santiago distingue prueba (de Dios, que refina) de tentación (que no proviene de Dios, v.13).",
  "Tentación": "Del griego 'peirasmos' (mismo vocablo). En Stg 1:13-15, la tentación nace del propio deseo (epithymia), no de Dios. La cadena del pecado: deseo concibe pecado, el pecado engendra muerte. Dios es 'apeirastos kakōn' (incapaz de ser tentado por el mal). La tentación puede ser resistida (4:7).",
  "Sabiduría": "Del griego 'sophia'. En Stg 1:5, se pide a Dios que da 'haplōs' (con sencillez). En 3:13-18, se distingue la sabiduría de lo alto (pura, pacífica, amable, misericordiosa) de la terrenal, animal y diabólica (3:15-16). Santiago es el 'Proverbios del NT': la sabiduría se verifica en conducta mansa.",
  "Fe": "Del griego 'pistis'. En Stg 2, la fe verdadera produce obras; sin obras está muerta (2:17, 26). No contradice Ro 3:28: Pablo combate el legalismo, Santiago el antinomismo. La fe que justifica nunca está sola (Calvino: 'sola fide numquam sola'). La fe se pide 'sin dudar' (1:6) y se muestra por obras (2:18).",
  "Obras": "Del griego 'erga'. En Stg 2, las obras son fruto necesario de la fe viva. Abraham (Gn 22) y Rahab (Jos 2) son los ejemplos. No son mérito sino manifestación. La fe sin obras es cadáver (2:26). Las obras completan la fe (2:22) y la hacen perfecta (teleioō, 2:22).",
  "Justificación": "Del griego 'dikaiō'. En Stg 2:21,24, Abraham y Rahab son 'justificados por obras'. El debate con Romanos 3:28 es clásico: Pablo habla de justificación inicial por fe sin obras de la ley; Santiago habla de justificación demostrada por obras que son fruto de la fe. Gn 15:6 (fe) y Gn 22 (obras) son momentos complementarios.",
  "Lengua": "Del griego 'glōssa'. En Stg 3, es miembro pequeño con gran poder: freno del caballo, timón del barco, fuego, mundo de maldad. Es inflamada por la gehena (3:6). Bendice a Dios y maldice al hombre hecho a imagen de Dios (3:9). Sólo el Espíritu puede domarla; ningún hombre puede domarla solo (3:8).",
  "Favoritismo": "Del griego 'prosōpolēmpsia' (acepción de personas). En Stg 2:1, es incompatible con la fe en el Señor glorioso. Lv 19:15 y Dt 10:17 fundan la prohibición. El favoritismo reproduce en la asamblea la jerarquía del mundo y contradice la elección de los pobres (2:5). Es violación de la ley real del amor (2:8).",
  "Paciencia": "Del griego 'hypomonē' (resistencia fiel) y 'makrothymia' (paciencia larga). La hypomonē se produce por la prueba (1:3-4) y recibe la corona de vida (1:12). La makrothymia caracteriza al agricultor que espera la parusía (5:7-8) y a los profetas (5:10) y a Job (5:11). No es resignación sino resistencia activa.",
  "Oración": "Del griego 'proseuchē' y 'deēsis'. En Stg 5, la oración es respuesta a la aflicción (v.13), sanidad con unción (v.14-15), confesión mutua (v.16) y modelo de Elías (v.17-18). La oración del justo 'poly ischyei' (mucho puede, 5:16). Se pide con fe sin dudar (1:6). Pedir mal es pedir para gastos en placeres (4:3).",
  "Religión": "Del griego 'thrēskeia' (observancia externa). En Stg 1:26-27, se redefine con dos dimensiones: amparar huérfanos y viudas y guardarse sin mancha del mundo. No ritual sino ética relacional y personal. El vocablo aparece sólo aquí y en Hch 26:5 (culto farisaico) y Col 2:18 (culto a los ángeles).",
  "Perseverancia": "Del griego 'hypomonē'. En Stg 1:3-4, la prueba produce perseverancia, y la perseverancia obra perfecta y completa. El varón que persevera bajo prueba recibe la corona de vida (1:12). Es virtud activa: resistencia fiel, no pasividad. Los profetas (5:10) y Job (5:11) son modelos.",
  "Corona de vida": "Promesa de Stg 1:12 a los que aman a Dios y soportan la prueba. En Ap 2:10, paralela a los mártires de Esmirna. La corona (stephanos) es de victoria, no de realeza (diadēma). Promesa escatológica ratificada por el pacto de amor (Dt 7:9). La prueba no es castigo sino vía de coronación.",
  "Don perfecto": "Del griego 'dōrēma teleion'. En Stg 1:17, todo don perfecto desciende del Padre de las luces. El don perfecto por excelencia es el nuevo nacimiento por la palabra de verdad (1:18). Frente a la tentación (1:13), la inmutabilidad divina garantiza la bondad de sus dones.",
  "Ley real": "Del griego 'nomos basilikos'. En Stg 2:8, es el mandamiento 'amarás a tu prójimo como a ti mismo' (Lv 19:18). 'Real' porque el Rey la promulgó y el Reino la rige. Jesús la elevó como segundo gran mandamiento (Mt 22:39). Juzga el favoritismo (2:1) y toda discriminación social.",
  "Ley de libertad": "Expresión de Stg 1:25 y 2:12. La ley de Dios no es yugo opresor sino vía de libertad, porque interiorizada por el Espíritu (cf. Jer 31:33). El creyente será juzgado por esta ley (2:12). La libertad no es autonomía sino obediencia filial. La misericordia triunfa sobre el juicio (2:13).",
  "Hacedor de la palabra": "En Stg 1:22-25, el creyente es llamado a ser 'poiētēs logou', no sólo oidor. El contraste con Mt 7:24-27 (dos casas, dos cimientos) es directo. El oidor que no actúa se autoengaña (paralogizomai). La palabra implantada exige encarnación. La fe que sólo escucha es religiosidad narcisista.",
  "Amparo de viudas y huérfanos": "En Stg 1:27, núcleo de la religión pura. Viudas y huérfanos son los desprotegidos por excelencia en el AT (Ex 22:22; Sal 68:5; Is 1:17). La iglesia hereda el mandato del AT. La visitación (episkeptesthai) implica cuidado concreto, no mera inspección. La iglesia que ignora al desprotegido no tiene religión pura.",
  "Doce tribus en la dispersión": "Destinatarios de Santiago (1:1). 'La dispersión' (diaspora) designa a los judíos fuera de Palestina (cf. Jn 7:35; 1 Pe 1:1). 'Las doce tribus' evoca el Israel escatológico rehecho por el Mesías. Santiago escribe a discípulos de origen judío diseminados, herederos del éxodo y de la nueva alianza.",
  "Mancha del mundo": "En Stg 1:27, el creyente debe guardarse 'aspilon ... apo tou kosmou'. El 'mundo' (kosmos) no es la creación buena sino el sistema rebelde (cf. 4:4). La pureza cristiana es relacional y social: amparo al débil y rechazo de la corrupción mundana. La doble dimensión evita el ritualismo estéril y el activismo sin santidad.",
  "Ira del hombre": "En Stg 1:19-20, el creyente debe ser 'tardo para airarse' porque 'la ira del hombre no obra la justicia de Dios'. La orge anthrōpou es pasión humana, no celo divino. Ex 32:19 (ira de Moisés) y Mt 5:22 (ira contra el hermano) son contrapuntos. La ira impide recibir la palabra implantada (1:21).",
  "Demonios": "Del griego 'daimonia'. En Stg 2:19, los demonios creen que Dios es uno (Shema) y tiemblan (phrissō). La fe de asentimiento no es fe justificante. Mc 5:7 muestra a los demonios confesando a Jesús como Hijo del Altísimo. La ortodoxia sin obediencia es demoníaca. La fe verdadera abraza al Dios único con obras.",
  "Amigo de Dios": "Título de Abraham en Stg 2:23 (cf. Is 41:8; 2 Cr 20:7). En Gn 15:6, Abraham creyó y le fue contado por justicia; en Gn 22, su obediencia selló la amistad. 'Amigo de Dios' (philos theou) es título único, no dado a otros patriarcas. La fe que obra produce amistad íntima con Dios.",
  "Rahab": "Prostituta cananea de Jericó que escondió a los espías (Jos 2; 6:22-25). En Stg 2:25, es ejemplo de justificación por obras. En He 11:31, ejemplo de fe. En Mt 1:5, ancestra de Cristo. La pareja Abraham-Rahab encuadra el pueblo de Dios entre el patriarca y la marginal: la fe viva cruza fronteras geográficas, sexuales y morales.",
  "Abraham": "Patriarca al que Dios llamó en Gn 12. En Stg 2:21-23, su justificación se ilustra con Gn 15:6 (fe) y Gn 22 (obras). Pablo (Ro 4) y Santiago leen a Abraham desde ángulos complementarios. El Akedah (atadura de Isaac) es la obra que completa la fe. Abraham es \"amigo de Dios\" (Is 41:8).",
  "Freno": "Del griego 'chalinos'. En Stg 3:3, metáfora para la lengua: pequeño freno gobierna caballo impetuoso. La metáfora es sapiencial (Pr 26:3). El freno no niega la fuerza del caballo pero la encauza. La lengua es el freno del ser: pequeños ajustes verbales redirigen la vida entera.",
  "Timón": "Del griego 'pēdalion'. En Stg 3:4, metáfora náutica para la lengua: pequeño timón gobierna nave grande movida por vientos impetuosos. La metáfora enfatiza la desproporción entre causa y efecto. El timón decide el rumbo aunque no niegue el viento. La lengua decide el destino aunque sea pequeña.",
  "Infierno": "Del griego 'gehenna' (Stg 3:6). Valle de Hinón, lugar de fuego (Jer 7:31-32). En el NT, lugar de condenación final (Mt 5:22, 29-30; 10:28). Santiago dice que la lengua es inflamada por la gehenna: el fuego del infierno se manifesta en el micrófono del corazón. Sólo el Espíritu puede apagar este fuego.",
  "Sabiduría de lo alto": "En Stg 3:17, sabiduría 'anōthen' (de lo alto, de Dios). Siete adjetivos: pura, pacífica, amable, benigna, misericordiosa, fructífera, sincera. Se contrasta con la terrenal, animal, diabólica (3:15). El paralelo con el fruto del Espíritu (Gá 5:22-23) muestra que sabiduría y Espíritu coinciden en la praxis.",
  "Sabiduría terrenal": "En Stg 3:14-16, sabiduría 'epigeios' (terrenal), 'psychikē' (animal, mera alma), 'daimoniōdēs' (diabólica). Se manifiesta en celos amargos y ambición egoísta. Produce desorden (akatastasia) y toda obra perversa. Es la antítesis de la sabiduría de lo alto. Sin paz es estrategia del maligno.",
  "Pacificador": "Del griego 'eirēnopoios'. En Stg 3:18 (cf. Mt 5:9), los pacificadores siembran en paz el fruto de justicia. No es pasivo evasor de conflictos sino activo productor de paz. La paz y la justicia son gemelas (Sal 85:10). El pacificador es hijo de Dios porque reproduce el obrar filial del Padre.",
  "Amistad con el mundo": "En Stg 4:4, 'philia tou kosmou' es enemistad con Dios. El 'mundo' (kosmos) es el sistema rebelde (cf. 1 Jn 2:15). El lenguaje de adulterio es del AT profético (Os 1-3; Jer 3): la alianza con Dios es nupcial, la infidelidad es idolatría. La amistad con el mundo excluye el amor del Padre.",
  "Gracia mayor": "En Stg 4:6, Dios da 'meizona charin' (mayor gracia), cita de Pr 3:34. La gracia responde a la humildad y resiste a la soberbia. 1 Pe 5:5 cita el mismo Proverbios. La antítesis soberbia-humildad estructura toda la sección 4:6-10. La gracia mayor responde al mayor juicio (3:1) y al mayor pecado del orgullo.",
  "Soberbia": "Del griego 'hyperēphania'. En Stg 4:6, Dios resiste a los soberbios (Pr 3:34). La soberbia es raíz de conflictos (4:1-2) y de juzgar al hermano (4:11-12). Es lo opuesto a la sabiduría de lo alto (3:13, mansedumbre). El soberbio se constituye en juez de la ley (4:11), usurpando el lugar del único Legislador.",
  "Humildad": "Virtud cristiana central en Stg 4:6-10. Dios da gracia a los humildes (Pr 3:34). El humilde se somete a Dios (4:7), se acerca a él (4:8), se limpia las manos y purifica el corazón (4:8), se aflige y lamenta (4:9) y se humilla para que Dios le exalte (4:10). Es el camino del Magníficat (Lc 1:52).",
  "Bruma": "Del griego 'atmis' (vapor, neblina). En Stg 4:14, la vida humana es bruma que aparece y desaparece. Echo de Sal 39:5; 102:3; 144:4 LXX y de 1 Pe 1:24 (citando Is 40:6). La fragilidad no es nihilismo sino puerta a la teonomía: vivir bajo el 'si el Señor quiere' (4:15). La jactancia empresarial ignora la contingencia.",
  "Unción con aceite": "En Stg 5:14, rito de los ancianos por el enfermo. Mc 6:13 muestra a los discípulos ungiendo enfermos: práctica apostólica. El aceite tiene valor simbólico (Espíritu, sanidad) y medicinal (Is 1:6; Lc 10:34). La unción en el nombre del Señor une gesto y autoridad. La oración de fe salva (sōzei) y levanta (egeirei).",
  "Restaurar al errante": "Encargo final de Stg 5:19-20. 'Epistrephō' es verbo de conversión (Hch 3:19; 26:20). El que restaura salva un alma de muerte y cubre multitud de pecados (cita de Pr 10:12, cf. 1 Pe 4:8). La teología de Santiago se vuelve pastoral: la sabiduría no se queda en denuncia sino en rescate del errante."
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
