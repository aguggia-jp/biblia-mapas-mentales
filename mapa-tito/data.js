// Datos de Tito

const BOOK_ID = 'tit';

window.BOOK_META = {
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
};

const NODES = [
  { id:'q1', x:80, y:80, cat:'iglesia', title:'Saludo apostólico a Tito', ref:'Tit 1:1-4', verses:[{ref:'Tit 1:1-4',text:'Pablo, siervo de Dios y apóstol de Jesucristo, conforme a la fe de los escogidos de Dios y el conocimiento de la verdad que es según la piedad, en la esperanza de la vida eterna... a Tito, verdadero hijo en la común fe: Gracia, misericordia y paz, de Dios Padre y del Señor Jesucristo nuestro Salvador.'},{ref:'Nm 6:24-26',text:'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.'},{ref:'1 Ti 1:1-2',text:'Pablo, apóstol de Jesucristo por mandato de Dios nuestro Salvador, y del Señor Jesucristo, nuestra esperanza, a Timoteo, verdadero hijo en la fe: Gracia, misericordia y paz, de Dios nuestro Padre y de Cristo Jesús nuestro Señor.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'El saludo triple de Tito es el más teológicamente denso de las Pastorales: Pablo es "siervo de Dios" (título del AT aplicado a Moisés y los profetas) y "apóstol de Jesucristo". La cadena fe→conocimiento→piedad→esperanza articula el orden pastoral: la verdad se conoce para vivirse. La fórmula triádica "gracia, misericordia y paz" enlaza la bendición sacerdotal de Nm 6 con la liturgia cristiana.'} },
  { id:'q2', x:310, y:80, cat:'pacto', title:'Siervo de Dios y apóstol', ref:'Tit 1:1', verses:[{ref:'Tit 1:1',text:'Pablo, siervo de Dios y apóstol de Jesucristo, conforme a la fe de los escogidos de Dios y el conocimiento de la verdad que es según la piedad,'},{ref:'Ex 14:31',text:'Y Israel vio el grande mano que Jehová había hecho en Egipto; y el pueblo temió a Jehová, y creyeron a Jehová y a su siervo Moisés.'},{ref:'Ro 1:1',text:'Pablo, siervo de Jesucristo, llamado a ser apóstol, apartado para el evangelio de Dios.'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'Pablo se presenta primero como "siervo de Dios" (doulos theou), título que en el AT designa a Moisés, David y los profetas. Sólo después añade "apóstol de Jesucristo". El orden invierte el prestigio: la servidumbre precede al envío. Pablo se inscribe en la línea de los siervos proféticos que mediaron el pacto.'} },
  { id:'q3', x:540, y:80, cat:'pacto', title:'Verdad según piedad', ref:'Tit 1:1', verses:[{ref:'Tit 1:1',text:'...y el conocimiento de la verdad que es según la piedad,'},{ref:'Pr 1:7',text:'El principio de la sabiduría es el temor de Jehová; los insensatos desprecian la sabiduría y la enseñanza.'},{ref:'1 Ti 6:3-5',text:'Si alguno enseña otra cosa, y no se conforma a las sanas palabras de nuestro Señor Jesucristo, y a la doctrina que es conforme a la piedad, está envanecido...'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'La "verdad según piedad" (alētheia kat\' eusebeian) es el sello epistemológico de las Pastorales: el conocimiento verdadero se mide por la vida piadosa que produce. La gnosis sin eusebeia es falsa gnosis. Proverbios 1 ya ataba sabiduría y temor del Señor; Pablo radicaliza la unión bajo el espectro de los falsos maestros.'} },
  { id:'q4', x:770, y:80, cat:'esperanza', title:'Esperanza de vida eterna', ref:'Tit 1:2', verses:[{ref:'Tit 1:2',text:'en la esperanza de la vida eterna, la cual Dios, que no miente, prometió desde antes del principio de los siglos,'},{ref:'Dn 12:2',text:'Y muchos de los que duermen en el polvo de la tierra serán despertados, unos para vida eterna, y otros para vergüenza y confusión perpetua.'},{ref:'1 Jn 2:25',text:'Y esta es la promesa que él nos hizo, la vida eterna.'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'El apostolado se ejerce "en la esperanza de la vida eterna". Daniel 12 es el primer texto claro del AT sobre la resurrección corporal; 1 Juan la confirma como promesa. La esperanza no es opinión optimista sino ancla teológica que sostiene el ministerio. Pablo es apóstol porque la vida eterna ya fue prometida y aguarda su consumación.'} },
  { id:'q5', x:80, y:200, cat:'pacto', title:'Dios que no miente', ref:'Tit 1:2', verses:[{ref:'Tit 1:2',text:'...la cual Dios, que no miente, prometió desde antes del principio de los siglos,'},{ref:'Nm 23:19',text:'Dios no es hombre, para que mienta, ni hijo de hombre para que se arrepienta. El dijo, ¿y no hará? Habló, ¿y no lo ejecutará?'},{ref:'He 6:17-18',text:'por lo cual, queriendo Dios mostrar más abundantemente a los herederos de la promesa la inmutabilidad de su consejo, intermedió con juramento; para que por dos cosas inmutables, en las cuales es imposible que Dios mienta, tengamos un aliento grande y saludable los que nos hemos acogido a la esperanza puesta delante de nosotros.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'El título "Dios que no miente" (apseudēs theos, hapax NT) cita Números 23:19, palabra de Balaam sobre la fidelidad divina. En un contexto cretense de mentira proverbial (1:12), Pablo subraya el contraste ontológico: el Dios verdadero es veraz por naturaleza. Hebreos 6 ratifica con doble inmutabilidad (palabra y juramento).'} },
  { id:'q6', x:310, y:200, cat:'pacto', title:'Prometió antes de los siglos', ref:'Tit 1:2-3', verses:[{ref:'Tit 1:2-3',text:'...la cual Dios, que no miente, prometió desde antes del principio de los siglos, y a su debido tiempo manifestó su palabra por la predicación que me fue encomendada por mandato de Dios nuestro Salvador,'},{ref:'Sal 33:11',text:'El consejo de Jehová permanecerá para siempre; los pensamientos de su corazón por todas las generaciones.'},{ref:'2 Ti 1:9',text:'quien nos salvó y llamó con llamamiento santo, no conforme a nuestras obras, sino según el propósito suyo y la gracia que nos fue dada en Cristo Jesús antes de los tiempos de los siglos,'}], comment:{author:'Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)',text:'La promesa es "antes del principio de los siglos" (pro chronōn aiōniōn): el pacto eterno precede la creación. La revelación ocurre "a su debido tiempo" (kairois idiois): el kairós divino rige la historia. La predicación apostólica es la manifestación temporal del designio eterno. La eternidad irrumpe por el kerigma.'} },
  { id:'q7', x:540, y:200, cat:'iglesia', title:'Predicación encomendada', ref:'Tit 1:3', verses:[{ref:'Tit 1:3',text:'y a su debido tiempo manifestó su palabra por la predicación que me fue encomendada por mandato de Dios nuestro Salvador,'},{ref:'Is 52:7',text:'¡Cuán hermosos son sobre los montes los pies del que trae alegres nuevas, del que anuncia la paz, del que trae nuevas del bien, del que publica salvación, del que dice a Sion: ¡Tu Dios reina!'},{ref:'1 Co 9:16-17',text:'Pues si anuncio el evangelio, no tengo por qué gloriarme; porque me es impuesta necesidad; y ¡ay de mí si no anunciare el evangelio! Por lo que, si lo hago voluntariamente, recompensa tendré; pero si por necesidad, comisión me ha sido encomendada.'}], comment:{author:'Síntesis basada en Juan Crisóstomo · Homilías sobre Tito',text:'Crisóstomo subraya que Pablo no se gloría de la predicación: la recibe como "mandato" (epitagē) divino. El kerigma no es invención apostólica sino palabra confiada. La comisión evoca al heraldo de Is 52 y al comisionado de 1 Co 9. La "manifestación" (phanerōsis) de la palabra eterna acontece en la predicación histórica.'} },
  { id:'q8', x:770, y:200, cat:'iglesia', title:'Tito, verdadero hijo en la fe', ref:'Tit 1:4', verses:[{ref:'Tit 1:4',text:'a Tito, verdadero hijo en la común fe: Gracia, misericordia y paz, de Dios Padre y del Señor Jesucristo nuestro Salvador.'},{ref:'Sal 145:4',text:'Generación a generación celebrará tus obras, y anunciará tus poderosos hechos.'},{ref:'Gá 2:1-3',text:'Después, pasados catorce años, subí otra vez a Jerusalén con Bernabé, llevando también conmigo a Tito.'}], comment:{author:'Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)',text:'Tito es "verdadero hijo en la común fe" (gnēsios teknon koinē pistei). La "común fe" rompe la distinción judío/gentil que el concilio de Jerusalén ratificó (Gá 2:1-3): Tito, gentil incircunciso, es hijo legítimo sin torah ceremonial. La paternidad apostólica se funda en la fe compartida, no en la etnia.'} },
  { id:'q9', x:80, y:320, cat:'iglesia', title:'Te dejé en Creta, corrige', ref:'Tit 1:5', verses:[{ref:'Tit 1:5',text:'Por esta causa te dejé en Creta, para que corrigieses lo deficiente, y establecieses ancianos en cada ciudad, así como yo te mandé;'},{ref:'Nm 11:16-17',text:'Entonces Jehová dijo a Moisés: Reúneme setenta varones de los ancianos de Israel... y yo descenderé y hablaré allí contigo, y tomaré del espíritu que está en ti, y pondré en ellos; y llevarán contigo la carga del pueblo, y no la llevarás tú solo.'},{ref:'Hch 14:23',text:'Y constituyeron ancianos en cada iglesia, y habiendo orado con ayunos, los encomendaron al Señor en quien habían creído.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Creta era isla grande con ciudades autónomas (Cnosos, Gortina) y tradición mitológica de mentira (Epiménides). Pablo delega en Tito la "corrección" (epidiorthōsē) de las fallas estructurales y la ordenación de ancianos en cada ciudad, replicando el modelo de Hch 14. La misión se institucionaliza sin clericalizarse.'} },
  { id:'q10', x:310, y:320, cat:'iglesia', title:'Ancianos en cada ciudad', ref:'Tit 1:5', verses:[{ref:'Tit 1:5',text:'Por esta causa te dejé en Creta, para que corrigieses lo deficiente, y establecieses ancianos en cada ciudad, así como yo te mandé;'},{ref:'Ex 18:21-22',text:'Además escoge tú de entre todo el pueblo varones de virtud, temerosos de Dios, varones de verdad, que aborrezcan la avaricia; y ponlos sobre el pueblo por jefes de mil, de cien, de cincuenta y de diez... y juzguen ellos al pueblo en todo tiempo.'},{ref:'Hch 20:17',text:'Enviando, pues, desde Mileto a Éfeso, hizo llamar a los ancianos de la iglesia.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'La ordenación "en cada ciudad" (kat\' polin) refleja la estrategia misionera: cada ciudad-iglesia tiene su propio presbiterio. El modelo del Éxodo 18 (Jetro) se reactualiza: varones probados, temerosos de Dios, sin codicia. Hechos 20 muestra el presbiterio efesio. La pluralidad pastoral custodia contra el monocentralismo carismático.'} },
  { id:'q11', x:540, y:320, cat:'iglesia', title:'Irreprensible, una sola mujer', ref:'Tit 1:6', verses:[{ref:'Tit 1:6',text:'el que fuere irreprensible, marido de una sola mujer, y tenga hijos creyentes que no estén acusados de disolución ni de rebeldía.'},{ref:'Pr 5:18-19',text:'Sea bendita tu fuente, y alégrate con la mujer de tu juventud, como cierva amada y graciosa gacela.'},{ref:'1 Ti 3:2',text:'Pero es necesario que el obispo sea irreprensible, marido de una sola mujer, sobrio, prudente, decoroso, hospedador, apto para enseñar;'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'"Irreprensible" (anepilēmptos) abre la lista de requisitos: sin acusación pendiente, no sin pecado. "Marido de una sola mujer" (mias gynaikos anēr) prohíbe la poligamia, el concubinato y las segundas nupcias frívolas tras divorcio. La fidelidad conyugal es el primer indicador de aptitud pastoral. La paralela con 1 Ti 3:2 muestra el criterio común.'} },
  { id:'q12', x:770, y:320, cat:'iglesia', title:'Obispo, mayordomo de Dios', ref:'Tit 1:7-8', verses:[{ref:'Tit 1:7-8',text:'Porque es necesario que el obispo sea irreprensible, como mayordomo de Dios; no soberbio, no iracundo, no dado al vino, no pendenciero, no codicioso de ganancias deshonestas; sino hospedador, amante de lo bueno, prudente, justo, santo, dueño de sí mismo;'},{ref:'Is 22:20-21',text:'En aquel día yo llamaré a mi siervo Eliaquim hijo de Hilcías, y lo vestiré de tus vestiduras, y lo ceñiré de tu talabarte, y entregaré en sus manos tu potestad; y será padre para el morador de Jerusalén, y para la casa de Judá.'},{ref:'1 Co 4:1-2',text:'Así, pues, téngannos los hombres por servidores de Cristo, y administradores de los misterios de Dios. Ahora bien, se requiere de los administradores que cada uno sea hallado fiel.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'El obispo (episkopos) es "mayordomo de Dios" (oikonomos theou). El mayordomo no es dueño sino administrador fiduciario de la casa. Elisaquim en Is 22 prefigura el oficio. 1 Co 4 funda el criterio: fidelidad, no creatividad. La autoridad pastoral es delegada, no originaria. Las cinco prohibiciones (soberbia, ira, vino, pendencia, codicia) y seis virtudes delatan los vicios típicos del poder clerical.'} },
  { id:'q13', x:80, y:440, cat:'pacto', title:'Retenedor de la palabra fiel', ref:'Tit 1:9', verses:[{ref:'Tit 1:9',text:'retenedor de la palabra fiel tal como ha sido enseñada, para que también pueda exhortar con sana enseñanza y convencer a los que contradicen.'},{ref:'Dt 6:6-7',text:'Y estas palabras que yo te mando hoy, estarán sobre tu corazón; y las repetirás a tus hijos, y hablarás de ellas estando en tu casa, andando por el camino, al acostarte y cuando te levantes.'},{ref:'2 Ti 1:13-14',text:'Retén la forma de las sanas palabras que de mí oíste, en la fe y amor que es en Cristo Jesús. Guarda el buen depósito por el Espíritu Santo que mora en nosotros.'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'El obispo "retiene" (antechomenos) la palabra fiel según fue enseñada (kata tēn didachēn). El verbo antechō implica agarre firme, no memorización pasiva. La palabra es "fiel" (pistos) porque viene de Dios, no de los hombres. La fidelidad al depósito es condición del oficio pastoral (cf. 2 Ti 1:13-14).'} },
  { id:'q14', x:310, y:440, cat:'iglesia', title:'Falsos de la circuncisión', ref:'Tit 1:10-11', verses:[{ref:'Tit 1:10-11',text:'Porque hay aún muchos contumaces, habladores de vanidades y engañadores, mayormente los de la circuncisión, a los cuales es preciso tapar la boca; que trastornan casas enteras, enseñando por ganancia deshonesta lo que no conviene.'},{ref:'Jer 23:16',text:'Así ha dicho Jehová de los ejércitos: No escuchéis las palabras de los profetas que os profetizan; os hacen vanos, hablan visión de su propio corazón, no de la boca de Jehová.'},{ref:'Hch 15:1',text:'Entonces algunos que venían de Judea enseñaban a los hermanos: Si no os circuncidáis conforme al rito de Moisés, no podéis ser salvos.'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)',text:'Los falsos maestros son "mayormente los de la circuncisión" (malista hoi ek tēs peritomēs): judaizantes que importan el error del concilio de Hch 15. La "ganancia deshonesta" (aischros kerdos) revela móvil económico. La boca se tapa (epistomizein) con autoridad pastoral, no con censura civil. Casas enteras son trastornadas.'} },
  { id:'q15', x:540, y:440, cat:'pacto', title:'Puros e impuros en Creta', ref:'Tit 1:12-16', verses:[{ref:'Tit 1:12-16',text:'Uno de ellos, su propio profeta, dijo: Los cretenses, siempre mentirosos, malas bestias, glotones ociosos. Este testimonio es verdadero; por tanto, repréndelos duramente... Todas las cosas son puras para los puros, mas para los corrompidos e incrédulos nada les es puro; pues hasta su mente y su conciencia están corrompidas. Profesan conocer a Dios, pero con los hechos lo niegan, siendo abominables y rebeldes, reprobados en cuanto a toda buena obra.'},{ref:'Is 29:13',text:'Dice, pues, el Señor: Porque este pueblo se acerca a mí con su boca, y con sus labios me honra, pero su corazón está lejos de mí, y su temor de mí consiste en mandamiento de hombres que les han sido enseñados;'},{ref:'Mc 7:6-8',text:'Respondiendo él, les dijo: Hipócritas, bien profetizó de vosotros Isaías, como está escrito: Este pueblo de labios me honra, mas su corazón está lejos de mí. Pues en vano me honran, enseñando como doctrinas mandamientos de hombres.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'Keener identifica el "propio profeta" con Epiménides de Creta (s. VI a.C.). Pablo cita a un pagano como testimonio profético, similar a su cita de Arato en Hch 17. "Para los puros todo es puro" (panta kathara tois katharois) eco de Jesús (Mc 7) y paralelo a Ro 14:20. La pureza es ontológico-moral, no ceremonial. Los falsos profesan conocer a Dios pero lo niegan con hechos: gnosis sin eusebeia.'} },
  { id:'q16', x:1000, y:80, cat:'iglesia', title:'Habla sana doctrina', ref:'Tit 2:1', verses:[{ref:'Tit 2:1',text:'Pero tú, habla lo que está de acuerdo con la sana doctrina.'},{ref:'Pr 4:20-22',text:'Hijo mío, está atento a mis palabras; inclina tu oído a mis razones. No se aparten de tus ojos; guárdalas en lo profundo de tu corazón; porque son vida a los que las hallan, y medicina a todo su cuerpo.'},{ref:'1 Ti 1:10',text:'...para los fornicarios, para los sodomitas, para los secuestradores, para los mentirosos y perjuros, y para cuanto se oponga a la sana doctrina,'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'El "pero tú" (su de) opone a Tito a los falsos maestros. La "sana doctrina" (hygiainousa didaskalia) es enseñanza saludable: produce vida santa, no disolución. La metáfora médica es constante en las Pastorales. La ortodoxia se mide por la salud ética que produce, no por la elegancia especulativa.'} },
  { id:'q17', x:1230, y:80, cat:'iglesia', title:'Ancianos sobrios, sanos en fe', ref:'Tit 2:2', verses:[{ref:'Tit 2:2',text:'Que los ancianos sean sobrios, serios, prudentes, sanos en la fe, en el amor, en la paciencia.'},{ref:'Lv 19:32',text:'Delante de las canas te levantarás, y honrarás el rostro del anciano, y de tu Dios tendrás temor. Yo Jehová.'},{ref:'1 Pe 5:5',text:'Igualmente, jóvenes, estad sujetos a los ancianos; y todos, sumisos unos a otros, revestíos de humildad; porque: Dios resiste a los soberbios, y da gracia a los humildes.'}], comment:{author:'Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles',text:'Hendriksen nota que los "ancianos" (presbytai) aquí son varones de edad, no oficiales. La sobriedad (nēphalios), seriedad (semnotēs) y prudencia (sōphrōn) son virtudes de madurez. Levítico 19 ordena honrar las canas; 1 Pedro 5 pide sumisión. La iglesia se edifica sobre la sabiduría de los ancianos piadosos. La triple "sananza" en fe, amor y paciencia es la triada pastoral.'} },
  { id:'q18', x:1460, y:80, cat:'iglesia', title:'Ancianas reverentes, maestras', ref:'Tit 2:3', verses:[{ref:'Tit 2:3',text:'Las ancianas asimismo sean reverentes en su porte; no calumniadoras, no esclavas del vino, maestras del bien;'},{ref:'Pr 31:30',text:'Engañosa es la gracia, y vana la hermosura; la mujer que teme a Jehová, ésa será alabada.'},{ref:'1 Ti 2:9-10',text:'Asimismo que las mujeres se atavíen de ropa decorosa, con pudor y modestia; no con peinado ostentoso, ni oro, ni perlas, ni vestidos lujosos, sino con buenas obras, como conviene a mujeres que profesan piedad.'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'Las ancianas deben ser "reverentes en su porte" (hieroprepeis en katastēmati). El adjetivo evoca lo sagrado (hierón): el cuerpo vestido es liturgia. Proverbios 31 alaba a la mujer que teme al Señor; 1 Ti 2 conecta el atuendo con las buenas obras. La reverencia no es puritanismo sino estética bautismal. El hapax "kalodidaskalos" (maestra del bien) abre el oficio pedagógico femenino.'} },
  { id:'q19', x:1690, y:80, cat:'pacto', title:'Mujeres jóvenes aman familia', ref:'Tit 2:4-5', verses:[{ref:'Tit 2:4-5',text:'que enseñen a las mujeres jóvenes a amar a sus maridos y a sus hijos, a ser prudentes, castas, cuidadosas de su casa, buenas, sujetas a sus maridos, para que la palabra de Dios no sea blasfemada.'},{ref:'Gn 2:24',text:'Por tanto, dejará el hombre a su padre y a su madre, y se unirá a su mujer, y serán una sola carne.'},{ref:'Ef 5:25',text:'Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia, y se entregó a sí mismo por ella,'}], comment:{author:'Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)',text:'Barclay observa la paradoja: hay que "enseñar a amar" (philandreōn, philoteknous) al marido y a los hijos. El amor conyugal y maternal no es sólo instinto: requiere pedagogía. Génesis 2 funda la una-carne; Efesios 5 lo eleva a tipo Cristo-iglesia. Las ancianas son maestras del amor doméstico. La lista (prudencia, castidad, cuidado del hogar) no es represión sino sabiduría doméstica.'} },
  { id:'q20', x:1000, y:200, cat:'iglesia', title:'Para que no sea blasfemada', ref:'Tit 2:5', verses:[{ref:'Tit 2:5',text:'...buenas, sujetas a sus maridos, para que la palabra de Dios no sea blasfemada.'},{ref:'Is 52:5',text:'Y ahora, ¿qué tengo yo aquí, dice Jehová, puesto que mi pueblo fue llevado gratuitamente? Sus gobernantes aúllan, dice Jehová, y continuamente todo el día es mi nombre blasfemado.'},{ref:'1 Ti 6:1',text:'Todos los que están bajo el yugo de esclavitud, tengan a sus amos por dignos de todo honor, para que no sea blasfemado el nombre de Dios y la doctrina.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'Marshall subraya el criterio evangelístico: la conducta doméstica afecta la recepción del evangelio. La "blasfemia" (blasphēmeitai) a la Palabra es efecto del mal testimonio. Isaías 52 ya denunciaba la blasfemia causada por Israel en el exilio. La ética cristiana es apología o deshonra del Nombre.'} },
  { id:'q21', x:1230, y:200, cat:'iglesia', title:'Jóvenes prudentes, sé ejemplo', ref:'Tit 2:6-7', verses:[{ref:'Tit 2:6-7',text:'Exhorta asimismo a los jóvenes a que sean prudentes; presentándote tú en todo como ejemplo de buenas obras; en la enseñanza mostrando integridad, seriedad,'},{ref:'Pr 1:4',text:'Dará sagacidad a los simples, y a los jóvenes inteligencia y consejo.'},{ref:'1 Ti 4:12',text:'Ninguno tenga en poco tu juventud, sino sé ejemplo de los creyentes en palabra, conducta, amor, espíritu, fe y pureza.'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'Stott conecta "sé ejemplo" (seauton parechō typon) con 1 Ti 4:12 y 1 Pe 5:3. La pedagogía pastoral no es teoría sino encarnación: el pastor joven es paradigma vivo. La "prudencia" (sōphronein) es la virtud pastoral por excelencia. La seriedad (semnotēs) no es rigidez sino gravedad lúcida.'} },
  { id:'q22', x:1460, y:200, cat:'iglesia', title:'Enseñanza con integridad, sana', ref:'Tit 2:7-8', verses:[{ref:'Tit 2:7-8',text:'presentándote tú en todo como ejemplo de buenas obras; en la enseñanza mostrando integridad, seriedad, palabra sana e irreprochable, de modo que el adversario se avergüence, no teniendo mal alguno que decir de vosotros.'},{ref:'Sal 19:14',text:'Sean gratos los dichos de mi boca y mis pensamientos delante de ti, oh Jehová, roca mía, y redentor mío.'},{ref:'1 Pe 2:12',text:'manteniendo buena vuestra manera de vivir entre los gentiles; para que en lo que murmuran de vosotros como de malhechores, glorifiquen a Dios en el día de la visitación, al considerar vuestras buenas obras.'}], comment:{author:'Síntesis basada en F.F. Bruce · New Testament History',text:'La "palabra sana" (hygiēs logos) e irreprochable silencia al adversario. La palabra no es sólo contenido sino discurso: tono, oportunidad, verdad. La ortología pastoral es apologética muda. 1 Pe 2:12 promete que la buena conducta avergüenza al calumniador. El pastor no defiende el evangelio sólo con argumentos: lo encarna.'} },
  { id:'q23', x:1690, y:200, cat:'iglesia', title:'Esclavos sujetos, no defraudan', ref:'Tit 2:9-10', verses:[{ref:'Tit 2:9-10',text:'Exhorta a los siervos a que se sujeten a sus amos, que agraden en todo, que no sean respondones; que no defrauden, sino que muestren toda buena lealtad, para que en todo adornen la doctrina de Dios nuestro Salvador.'},{ref:'Dt 24:14-15',text:'No oprimirás al jornalero pobre y menesteroso, ya sea de tus hermanos o de los extranjeros que habitan en tu tierra dentro de tus ciudades. En su día le darás su jornal, y no se pondrá el sol sobre él, porque es pobre, y con él sostiene su vida; para que no clame contra ti a Jehová, y sea en ti pecado.'},{ref:'Ef 6:5-6',text:'Siervos, obedeced a vuestros amos terrenales con temor y temblor, con sencillez de vuestro corazón, como a Cristo; no sirviendo al ojo, como los que quieren agradar a los hombres, sino como siervos de Cristo, de corazón haciendo la voluntad de Dios;'},{ref:'1 Pe 2:18-19',text:'Siervos, estad sujetos con todo respeto a vuestros amos; no solamente a los buenos y humanos, sino también a los difíciles. Porque esto merece aprobación, si alguno a causa de la conciencia ante Dios, sufre molestias padeciendo injustamente.'}], comment:{author:'Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians',text:'Witherington nota que el código doméstico para esclavos no sanciona la esclavitud sino que la subvierte éticamente. El esclavo cristiano es agente moral libre: "no defrauden" es mandato al que el esclavo tiene acceso. Efesios 6 y 1 Pedro 2 son paralelos. La sumisión no es servilismo sino lealtad cristológica.'} },
  { id:'q24', x:1000, y:320, cat:'iglesia', title:'Adornen la doctrina de Dios', ref:'Tit 2:10', verses:[{ref:'Tit 2:10',text:'...que no defrauden, sino que muestren toda buena lealtad, para que en todo adornen la doctrina de Dios nuestro Salvador.'},{ref:'Ex 19:5',text:'Ahora, pues, si diereis oído a mi voz, y guardareis mi pacto, vosotros seréis mi especial tesoro sobre todos los pueblos; porque mía es toda la tierra.'},{ref:'1 Ti 6:1',text:'Todos los que están bajo el yugo de esclavitud, tengan a sus amos por dignos de todo honor, para que no sea blasfemado el nombre de Dios y la doctrina.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Keener subraya el verbo "adornar" (kosmeō): el esclavo se vuelve joyero del evangelio. El kosmos es orden bello; la ética del siervo es ornamento del Nombre. La belleza salva: la doctrina se viste con la conducta del creyente. La doctrina de "Dios nuestro Salvador" (theou sōtēros hēmōn) aplica al Padre el título que 1:4 da al Hijo, articulando la unidad trinitaria.'} },
  { id:'q25', x:1230, y:320, cat:'cristo', title:'Gracia de Dios se manifestó', ref:'Tit 2:11', verses:[{ref:'Tit 2:11',text:'Porque la gracia de Dios se ha manifestado para salvación a todos los hombres,'},{ref:'Is 40:5',text:'Y se manifestará la gloria de Jehová, y toda carne juntamente la verá; porque la boca de Jehová ha hablado.'},{ref:'Jn 1:14',text:'Y aquel Verbo fue hecho carne, y habitó entre nosotros (y vimos su gloria, gloria como del unigénito del Padre), lleno de gracia y de verdad.'}], comment:{author:'Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)',text:'Fee subraya que "se manifestó" (epephanē, aoristo pasivo de epiphainō) evoca la epifanía, término que reaparece en 2:13 (epiphaneia) y 3:4 (epephanē). La gracia no es concepto sino evento histórico: la encarnación-redención. "Sōtērios" como adjetivo subraya que la gracia es salvadora por naturaleza. "Pasin anthrōpois" no es universalismo abstracto sino universalidad de oferta.'} },
  { id:'q26', x:1460, y:320, cat:'pacto', title:'Renunciando a la impiedad', ref:'Tit 2:12', verses:[{ref:'Tit 2:12',text:'enseñándonos que, renunciando a la impiedad y a los deseos mundanos, vivamos en este siglo sobria, justa y piadosamente,'},{ref:'Sal 1:1',text:'Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores, ni en silla de escarnecedores se ha sentado;'},{ref:'Ro 6:1-2',text:'¿Qué, pues, diremos? ¿Perseveraremos en el pecado para que la gracia abunde? En ninguna manera. Porque los que hemos muerto al pecado, ¿cómo viviremos aún en él?'}], comment:{author:'Síntesis basada en Herman Bavinck · Reformed Dogmatics',text:'Bavinck lee "paideuō" (educar/disciplinar): la gracia es pedagogía divina, no mero perdón. El aoristo "arnēsamenoi" implica ruptura decisiva con la impiedad (asebeia, antítesis de eusebeia) y los deseos mundanos. La triple virtud articula las tres relaciones: consigo mismo (sōphronōs, sobrio), con el prójimo (dikaiōs, justo) y con Dios (eusebōs, piadoso). La ética cristiana se vive "en este siglo" (nyn aiōni), escatología inaugurada sin escapismo.'} },
  { id:'q27', x:1690, y:320, cat:'cristo', title:'Gran Dios y Salvador Cristo', ref:'Tit 2:13', verses:[{ref:'Tit 2:13',text:'aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo,'},{ref:'Dn 7:13-14',text:'Miraba yo en la visión de la noche, y he aquí con las nubes del cielo venía uno como un hijo de hombre... y le fue dado dominio, gloria y reino...'},{ref:'2 Pe 3:12',text:'esperando y apresurándoos para la venida del día de Dios, en el cual los cielos, encendiéndose, han de deshacerse, y los elementos, ardiendo, se funden?'}], comment:{author:'Síntesis basada en Richard Bauckham · Jesus and the Eyewitnesses',text:'Bauckham defiende la "regla de Sharp": un artículo griego para dos sustantivos singulares personales del mismo caso unidos por kai indica que "gran Dios" y "Salvador" se refieren ambos a Jesucristo. Es uno de los textos más explícitos del NT sobre la deidad de Cristo. La "epiphaneia" era término del culto imperial romano que Pablo reapropia: la verdadera manifestación gloriosa no es la del emperador sino la de Cristo parusíaco.'} },
  { id:'q28', x:1000, y:440, cat:'cristo', title:'Se dio a sí mismo por nosotros', ref:'Tit 2:14', verses:[{ref:'Tit 2:14',text:'quien se dio a sí mismo por nosotros para redimirnos de toda iniquidad y purificar para sí un pueblo propio, celoso de buenas obras.'},{ref:'Is 53:10',text:'Con todo eso, Jehová quiso quebrantarlo, sujetándole a padecimiento. Cuando haya puesto su vida en expiación por el pecado, verá linaje, vivirá por largos días, y la voluntad de Jehová será en su mano prosperada.'},{ref:'Ef 5:25-27',text:'Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia, y se entregó a sí mismo por ella, para santificarla, habiéndola purificado en el lavamiento del agua por la palabra, a fin de presentársela a sí mismo, una iglesia gloriosa...'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'Wright lee "edōken heauton" (se dio a sí mismo) como lenguaje vicario que repite Gá 1:4 y Ef 5:25. "Lytroō" evoca el rescate pagando precio (lytron). El Siervo de Is 53 prefigura la auto-entrega. La doble finalidad (redimir y purificar) articula justificación y santificación: el precio pagado y la limpieza obrada. La cruz es rescate y baño.'} },
  { id:'q29', x:1230, y:440, cat:'iglesia', title:'Pueblo propio, celoso de obras', ref:'Tit 2:14-15', verses:[{ref:'Tit 2:14-15',text:'...y purificar para sí un pueblo propio, celoso de buenas obras. Esto habla, exhorta y reprende con toda autoridad. Nadie te menosprecie.'},{ref:'Ex 19:5-6',text:'Ahora, pues, si diereis oído a mi voz, y guardareis mi pacto, vosotros seréis mi especial tesoro sobre todos los pueblos... y vosotros me seréis un reino de sacerdotes, y gente santa.'},{ref:'1 Pe 2:9',text:'Mas vosotros sois linaje escogido, real sacerdocio, nación santa, pueblo adquirido por Dios, para que anunciéis las virtudes de aquel que os llamó de las tinieblas a su luz admirable;'}], comment:{author:'Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)',text:'Guthrie nota que "laon periousion" (pueblo de posesión especial) es hapax neotestamentario que cita la LXX de Ex 19:5; Dt 7:6. La elección se destina a la santidad: el pueblo redimido es purificado para ser "celoso" (zēlōtēs) de buenas obras. Pablo cierra con tres imperativos: habla, exhorta, reprende. La autoridad pastoral no es optativa. Nadie te menosprecie: la autoridad se ejerce, no se implora.'} },
  { id:'q30', x:80, y:740, cat:'iglesia', title:'Sujétense a gobernantes', ref:'Tit 3:1', verses:[{ref:'Tit 3:1',text:'Recuérdales que se sujeten a los gobernantes y a las autoridades, que obedezcan, que estén dispuestos a toda buena obra.'},{ref:'Pr 8:15-16',text:'Por mí reinan los reyes, y los príncipes determinan justicia. Por mí dominan los príncipes, y los nobles, y todos los jueces de la tierra.'},{ref:'Ro 13:1',text:'Sométase toda persona a las autoridades superiores; porque no hay autoridad sino de parte de Dios, y las que hay, por Dios han sido establecidas.'},{ref:'1 Pe 2:13-14',text:'Por causa del Señor someteos a toda institución humana, ya sea al rey, como superior, ya a los gobernadores, como por él enviados para castigo de los malhechores y alabanza de los que hacen bien.'}], comment:{author:'Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)',text:'Oden lee el mandato civil como extensión del código doméstico. Romanos 13 y 1 Pedro 2 son paralelos. La obediencia no es absoluta (cf. Hch 5:29) sino general. El cretense cristiano no conspira contra Roma; testimonia con buena ciudadanía. La sumisión civil es prontitud para toda buena obra, no silencio cómplice.'} },
  { id:'q31', x:310, y:740, cat:'pacto', title:'Amables, mansedumbre con todos', ref:'Tit 3:2', verses:[{ref:'Tit 3:2',text:'que a nadie difamen, que no sean pendencieros, sino amables, mostrando toda mansedumbre para con todos los hombres.'},{ref:'Sal 18:35',text:'Tú diste también a tu siervo el escudo de tu salvación; tu diestra me sostuvo, y tu benignidad me acrecentó.'},{ref:'Mt 11:29',text:'Llevad mi yugo sobre vosotros, y aprended de mí, que soy manso y humilde de corazón; y hallaréis descanso para vuestras almas;'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'Stott subraya la "praïtēs" (mansedumbre) como virtud cristológica por excelencia. Mt 11:29 muestra a Cristo manso y humilde de corazón. La mansedumbre no es debilidad sino fuerza domada. El Salmo 18:35 alaba la benevolencia (anavah) de Dios. La nueva conducta del cretense imita al Cordero. La amabilidad (epieikeia) es la elasticidad moral del redimido.'} },
  { id:'q32', x:540, y:740, cat:'pacto', title:'Éramos insensatos, rebeldes', ref:'Tit 3:3', verses:[{ref:'Tit 3:3',text:'Porque nosotros también éramos en otro tiempo insensatos, rebeldes, extraviados, esclavos de concupiscencias y deleites diversos, viviendo en malicia y envidia, aborrecibles, y aborreciéndonos unos a otros.'},{ref:'Is 53:6',text:'Todos nosotros nos descarriamos como ovejas, cada cual se apartó por su camino; mas Jehová cargó en él el pecado de todos nosotros.'},{ref:'Ro 3:10-12',text:'Como está escrito: No hay justo, ni aun uno; no hay quien entienda, no hay quien busque a Dios. Todos se desviaron, a una se hicieron inútiles; no hay quien haga lo bueno, no hay ni siquiera uno.'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'Towner nota la catarsis pastoral: antes de proclamar la gracia, Pablo confiesa el abismo. La lista de siete vicios (insensatos, rebeldes, extraviados, esclavos, viviendo en malicia, aborrecibles, aborreciéndonos) describe la patología cretense que también fue la nuestra. Romanos 3 canoniza el diagnóstico. La memoria del propio pecado desactiva la soberbia pastoral.'} },
  { id:'q33', x:770, y:740, cat:'pacto', title:'Bondad y filantropía de Dios', ref:'Tit 3:4', verses:[{ref:'Tit 3:4',text:'Pero cuando se manifestó la bondad de Dios nuestro Salvador, y su amor para con los hombres,'},{ref:'Sal 145:8-9',text:'Misericordioso y clemente es Jehová, lento para la ira, y grande en misericordia. Bueno es Jehová para con todos, y sus misericordias sobre todas sus obras.'},{ref:'1 Jn 4:9-10',text:'En esto se mostró el amor de Dios para con nosotros, en que Dios envió a su Hijo unigénito al mundo, para que vivamos por él. En esto consiste el amor: no en que nosotros hayamos amado a Dios, sino en que él nos amó a nosotros, y envió a su Hijo en propiciación por nuestros pecados.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'Mounce analiza la dupla "chrēstotēs kai philanthrōpia". "Philanthrōpia" era término del griego clásico para la benevolencia divina hacia la humanidad, hapax en Pastorales. El verbo "ephephanē" (mismo de 2:11) unifica la epifanía de la gracia (encarnación) y la epifanía de la bondad (cruz). El Salmo 145 canta la misericordia divina; 1 Juan 4 la explica como propiciación. La filantropía divina no es sentimentalismo sino entrega vicaria.'} },
  { id:'q34', x:80, y:860, cat:'cristo', title:'No por obras, por misericordia', ref:'Tit 3:5', verses:[{ref:'Tit 3:5',text:'nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino por su misericordia, por el lavamiento de la regeneración y de la renovación en el Espíritu Santo,'},{ref:'Gn 15:6',text:'Y creyó a Jehová, y le fue contado por justicia.'},{ref:'Ef 2:8-9',text:'Porque por gracia sois salvos por medio de la fe; y esto no de vosotros, pues es don de Dios; no por obras, para que nadie se gloríe.'},{ref:'Ro 3:27-28',text:'¿Dónde, pues, está la jactancia? Quedada excluida. ¿Por cuál ley? ¿Por la de las obras? No, sino por la ley de la fe. Concluimos, pues, que el hombre es justificado por fe sin las obras de la ley.'}], comment:{author:'Síntesis basada en John Piper · The Future of Justification',text:'Piper subraya "ouk ex ergōn" (no por obras) como afirmación paulina clásica (Ef 2:9; Ro 3:27). La salvación es por misericordia (eleos), no por mérito. La gracia precede, produce y perfecciona la fe. Toda jactancia queda excluida. El cretense antes aborrecible es salvado enteramente por don, no por transacción. La misericordia es la fuente, no el premio.'} },
  { id:'q35', x:310, y:860, cat:'cristo', title:'Lavamiento de regeneración', ref:'Tit 3:5', verses:[{ref:'Tit 3:5',text:'nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino por su misericordia, por el lavamiento de la regeneración y de la renovación en el Espíritu Santo,'},{ref:'Ez 36:25-27',text:'Esparciré sobre vosotros agua limpia, y seréis limpios de todas vuestras inmundicias; y de todos vuestros ídolos os limpiaré. Os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros... y pondré dentro de vosotros mi Espíritu.'},{ref:'Jn 3:5',text:'Respondió Jesús: De cierto, de cierto te digo, que el que no naciere de agua y del Espíritu, no puede entrar en el reino de Dios.'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'Knight lee "loutrou palingenesias" (lavamiento de regeneración) a la luz de Ez 36:25-27 (aspersión de agua + corazón nuevo + Espíritu). El bautismo es signo visible del lavamiento interior obrado por el Espíritu. La regeneración es punctiliar: el nuevo nacimiento (Jn 3:5). La gracia es enteramente don, no transacción. La nueva creación irrumpe por el agua del Espíritu.'} },
  { id:'q36', x:540, y:860, cat:'cristo', title:'Renovación del Espíritu Santo', ref:'Tit 3:5', verses:[{ref:'Tit 3:5',text:'...por el lavamiento de la regeneración y de la renovación en el Espíritu Santo,'},{ref:'Sal 51:10',text:'Crea en mí, oh Dios, un corazón limpio, y renueva un espíritu recto dentro de mí.'},{ref:'Ro 12:2',text:'No os conforméis a este siglo, sino transformaos por medio de la renovación de vuestro entendimiento, para que comprobéis cuál sea la buena voluntad agradable y perfecta de Dios.'}], comment:{author:'Síntesis basada en Herman Bavinck · Reformed Dogmatics',text:'Bavinck articula los dos tiempos del Espíritu: la regeneración punctiliar (palingenesia) y la renovación procesual (anakainōsis). El Salmo 51 pide corazón limpio y espíritu recto; Ro 12:2 ordena la transformación por renovación del entendimiento. El Espíritu obra ambos: hace nacer y hace crecer. La santificación es continuación de la regeneración, no apéndice.'} },
  { id:'q37', x:770, y:860, cat:'cristo', title:'Derramado abundantemente', ref:'Tit 3:6', verses:[{ref:'Tit 3:6',text:'el cual derramó en nosotros abundantemente por Jesucristo nuestro Salvador,'},{ref:'Jl 2:28',text:'Y después de esto, derramaré mi Espíritu sobre toda carne, y profetizarán vuestros hijos y vuestras hijas; vuestros ancianos soñarán sueños, y vuestros jóvenes verán visiones.'},{ref:'Hch 2:33',text:'Así que, exaltado por la diestra de Dios, y habiendo recibido del Padre la promesa del Espíritu Santo, ha derramado esto que vosotros veis y oís.'}], comment:{author:'Síntesis basada en Gordon Fee · God\'s Empowering Presence',text:'Fee lee el "derramar abundantemente" (ekcheō) como cumplimiento de Jl 2:28 (Pentecostés, Hch 2:33). El Espíritu no se dosifica: se da ricamente. El Padre es la fuente (3:5), el Hijo el mediador (3:6), el Espíritu el don derramado (3:5-6). La economía trinitaria se despliega. La abundancia del don contradice toda teología del Espíritu como privilegio elitista.'} },
  { id:'q38', x:80, y:980, cat:'pacto', title:'Justificados por su gracia', ref:'Tit 3:7', verses:[{ref:'Tit 3:7',text:'para que justificados por su gracia, viniésemos a ser herederos conforme a la esperanza de la vida eterna.'},{ref:'Ro 8:16-17',text:'El Espíritu mismo da testimonio a nuestro espíritu, de que somos hijos de Dios. Y si hijos, también herederos; herederos de Dios y coherederos con Cristo, si es que padecemos juntamente con él, para que juntamente con él seamos glorificados.'},{ref:'Sal 37:11',text:'Pero los mansos heredarán la tierra, y se recrearán con abundancia de paz.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'Marshall nota la clausura circular: la carta abrió "esperanza de vida eterna" (1:2) y ahora se repite (3:7). La justificación conduce a la herencia. El Salmo 37 promete a los mansos heredar la tierra. Romanos 8 articula la filiación-herencia-coherencia. La vida eterna no es solo futura sino herencia presente del justificado.'} },
  { id:'q39', x:310, y:980, cat:'iglesia', title:'Palabra fiel, insiste firme', ref:'Tit 3:8', verses:[{ref:'Tit 3:8',text:'Palabra fiel es esta, y en estas cosas quiero que insistas con firmeza, para que los que creen en Dios procuren ocuparse en buenas obras. Esto es bueno y útil a los hombres.'},{ref:'Dt 32:4',text:'Él es la Roca, cuya obra es perfecta, porque todos sus caminos son rectitud; Dios de verdad, y sin ninguna iniquidad en él; es justo y recto.'},{ref:'1 Ti 1:15',text:'Palabra fiel y digna de ser recibida por todos: que Cristo Jesús vino al mundo para salvar a los pecadores, de los cuales yo soy el primero.'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'La fórmula "palabra fiel" (pistos ho logos) introduce un núcleo dogmático en las Pastorales (1 Ti 1:15; 3:1; 4:9; 2 Ti 2:11; Tit 3:8). Aquí se refiere a 3:4-7, el bloque trinitario. La insistencia "con firmeza" (diabebaiousthai) es verbo fuerte: afirmar con confianza. La doctrina se encarna en buenas obras.'} },
  { id:'q40', x:540, y:980, cat:'iglesia', title:'Procuren buenas obras', ref:'Tit 3:8', verses:[{ref:'Tit 3:8',text:'...para que los que creen en Dios procuren ocuparse en buenas obras. Esto es bueno y útil a los hombres.'},{ref:'Dt 10:12-13',text:'Ahora, pues, Israel, ¿qué pide Jehová tu Dios de ti, sino que temas a Jehová tu Dios, que andes en todos sus caminos, y que lo ames, y sirvas a Jehová tu Dios con todo tu corazón y con toda tu alma; que guardes los mandamientos de Jehová y sus estatutos y decretos...'},{ref:'Ef 2:10',text:'Porque somos hechura suya, creados en Cristo Jesús para hacer buenas obras, las cuales Dios preparó de antemano para que anduviésemos en ellas.'}], comment:{author:'Síntesis basada en J.I. Packer · Knowing God',text:'Packer lee el verbo "phrontizō" (cuidar, ocuparse) como término intensivo: las buenas obras no son opcionales sino tarea prioritaria del creyente. Efesios 2:10 funda la secuencia: salvados por gracia, creados para buenas obras. La fe sin obras es doctrina muerta. La insistencia pastoral se dirige a que los creyentes "procuren" no ocasionalmente sino habitualmente.'} },
  { id:'q41', x:770, y:980, cat:'iglesia', title:'Evita necias, hereje deséchalo', ref:'Tit 3:9-11', verses:[{ref:'Tit 3:9-11',text:'Pero evita las cuestiones necias, y genealogías, y contenciones, y discusiones acerca de la ley; porque son vanas y inútiles. Al hombre que cause divisiones, después de una y otra amonestación, deséchalo, sabiendo que el tal se ha pervertido, y peca y está condenado por su propio juicio.'},{ref:'Pr 20:3',text:'Honra es del hombre dejar la contienda; mas todo insensato se envuelve en ella.'},{ref:'Mt 18:15-17',text:'Por tanto, si tu hermano peca contra ti, ve y repréndele estando tú y él solos; si te oyere, has ganado a tu hermano... Y si no les oyere a ellos, dilo a la iglesia; y si no oyere a la iglesia, tenle por gentil y publicano.'},{ref:'Ro 16:17',text:'Mas os ruego, hermanos, que os fijéis en los que causan divisiones y tropiezos en contra de la doctrina que vosotros habéis aprendido, y que os apartéis de ellos.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Keener observa que "hairetikos" (hapax NT) era término del partido filosófico; en el NT es facción destructiva (1 Co 11:19; Gá 5:20). La disciplina eclesial es gradual: dos amonestaciones y luego exclusión. Mt 18:15-17 funda el protocolo. La disciplina busca el arrepentimiento, no la venganza. El hereje "se condena por su propio juicio": su exclusión es auto-infligida.'} },
  { id:'q42', x:80, y:1100, cat:'iglesia', title:'Aprende a ocuparte en obras', ref:'Tit 3:13-14', verses:[{ref:'Tit 3:13-14',text:'A Zenas intérprete de la ley, y a Apolos, encamínales con diligencia, de manera que nada les falte. Y aprendan también los nuestros a ocuparse en buenas obras para los casos de necesidad, para que no sean sin fruto.'},{ref:'Is 1:17',text:'Aprended a hacer el bien; buscad juicio, restituid al agraviado, haced justicia al huérfano, amparad a la viuda.'},{ref:'Gá 6:9-10',text:'No nos cansemos, pues, de hacer el bien; porque a su tiempo segaremos, si no desmayamos. Así que, según tengamos oportunidad, hagamos bien a todos, y mayormente a los de la familia de la fe.'},{ref:'Stg 2:14-17',text:'Hermanos míos, ¿de qué aprovecha si alguien dice que tiene fe, y no tiene obras? ¿Puede esa fe salvarle?... la fe, si no tiene obras, está muerta en sí misma.'}], comment:{author:'Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles',text:'Hendriksen nota el lazo entre misión y ética: el envío de Zenas y Apolos es ocasión pedagógica. "Aprendan los nuestros" (manthanetōsan) implica que las buenas obras se aprenden practicándolas. Gálatas 6:9-10 manda no cansarse de hacer el bien. Santiago 2 vincula fe y obras. El creyente sin fruto es contradicción: la fe verdadera produce.'} },
  { id:'q43', x:1000, y:740, cat:'pacto', title:'Núcleo pacto: Dios no miente', ref:'Tit 1:1-3', verses:[{ref:'Tit 1:1-3',text:'Pablo, siervo de Dios y apóstol de Jesucristo... en la esperanza de la vida eterna, la cual Dios, que no miente, prometió desde antes del principio de los siglos, y a su debido tiempo manifestó su palabra por la predicación que me fue encomendada por mandato de Dios nuestro Salvador.'},{ref:'Nm 23:19',text:'Dios no es hombre, para que mienta, ni hijo de hombre para que se arrepienta. El dijo, ¿y no hará?'},{ref:'He 6:17-18',text:'por lo cual, queriendo Dios mostrar más abundantemente a los herederos de la promesa la inmutabilidad de su consejo, intermedió con juramento; para que por dos cosas inmutables, en las cuales es imposible que Dios mienta, tengamos un aliento grande y saludable...'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'El núcleo del pacto articula la promesa eterna del Dios veraz. "Apseudēs theos" (hapax NT) cita Nm 23:19; en contexto cretense de mentira proverbial, el contraste ontológico es decisivo. La promesa "antes de los siglos" se manifestó "a su debido tiempo" por el kerigma. La fidelidad divina funda la esperanza pastoral. Hebreos 6 ratifica con doble inmutabilidad (palabra y juramento).'} },
  { id:'q44', x:1230, y:740, cat:'iglesia', title:'Núcleo eclesiológico: ancianos', ref:'Tit 1:5-9', verses:[{ref:'Tit 1:5-9',text:'Por esta causa te dejé en Creta, para que corrigieses lo deficiente, y establecieses ancianos en cada ciudad... es necesario que el obispo sea irreprensible, como mayordomo de Dios... retenedor de la palabra fiel tal como ha sido enseñada, para que también pueda exhortar con sana enseñanza y convencer a los que contradicen.'},{ref:'Ex 18:21',text:'Además escoge tú de entre todo el pueblo varones de virtud, temerosos de Dios, varones de verdad, que aborrezcan la avaricia; y ponlos sobre el pueblo por jefes...'},{ref:'Hch 14:23',text:'Y constituyeron ancianos en cada iglesia, y habiendo orado con ayunos, los encomendaron al Señor en quien habían creído.'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'El núcleo eclesiológico ordena la iglesia: presbiterio plural por ciudad, obispo-mayordomo irreprensible, doble lista de vicios y virtudes, retención de la palabra fiel para exhortar y convencer. "Presbyteros" y "episkopos" designan el mismo oficio en las Pastorales. El modelo del Éxodo 18 (Jetro) y Hechos 14 (Pablo) se reactualiza. La autoridad pastoral es delegada, no originaria.'} },
  { id:'q45', x:1460, y:740, cat:'cristo', title:'Núcleo cristológico: gracia', ref:'Tit 2:11-14', verses:[{ref:'Tit 2:11-14',text:'Porque la gracia de Dios se ha manifestado para salvación a todos los hombres, enseñándonos que, renunciando a la impiedad y a los deseos mundanos, vivamos en este siglo sobria, justa y piadosamente, aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo, quien se dio a sí mismo por nosotros para redimirnos de toda iniquidad y purificar para sí un pueblo propio, celoso de buenas obras.'},{ref:'Is 40:5',text:'Y se manifestará la gloria de Jehová, y toda carne juntamente la verá; porque la boca de Jehová ha hablado.'},{ref:'Ef 5:25-27',text:'Maridos, amad a vuestras mujeres, así como Cristo amó a la iglesia, y se entregó a sí mismo por ella, para santificarla, habiéndola purificado en el lavamiento del agua por la palabra...'}], comment:{author:'Síntesis basada en Richard Bauckham · Jesus and the Eyewitnesses',text:'El núcleo cristológico condensa la cristología densa del libro. La gracia se manifestó (epephanē); Cristo es "gran Dios y Salvador" (regla de Sharp, deidad explícita); "se dio a sí mismo" (lenguaje vicario); "para redimir y purificar" (justificación y santificación); "pueblo propio" (cita de Ex 19:5). El párrafo articula encarnación, expiación, santificación y parusía en cuatro versículos. La cristología produce ética misionera.'} },
  { id:'q46', x:1690, y:740, cat:'cristo', title:'Núcleo soteriológico: regenera', ref:'Tit 3:4-7', verses:[{ref:'Tit 3:4-7',text:'Pero cuando se manifestó la bondad de Dios nuestro Salvador, y su amor para con los hombres, nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino por su misericordia, por el lavamiento de la regeneración y de la renovación en el Espíritu Santo, el cual derramó en nosotros abundantemente por Jesucristo nuestro Salvador, para que justificados por su gracia, viniésemos a ser herederos conforme a la esperanza de la vida eterna.'},{ref:'Ez 36:25-27',text:'Esparciré sobre vosotros agua limpia, y seréis limpios... Os daré corazón nuevo, y pondré espíritu nuevo dentro de vosotros... y pondré dentro de vosotros mi Espíritu.'},{ref:'Ro 8:16-17',text:'El Espíritu mismo da testimonio a nuestro espíritu, de que somos hijos de Dios. Y si hijos, también herederos; herederos de Dios y coherederos con Cristo...'}], comment:{author:'Síntesis basada en Herman Bavinck · Reformed Dogmatics',text:'El núcleo soteriológico despliega la economía trinitaria: el Padre fuente (v.4-5), el Espíritu agente (v.5-6), el Hijo mediador (v.6). "No por obras" excluye toda jactancia. "Lavamiento de regeneración" cita Ez 36:25-27. "Renovación" es proceso continuo. "Derramado abundantemente" cumple Jl 2:28. La cadena se cierra con justificación-herencia-esperanza de vida eterna. La soteriología es enteramente don, no transacción.'} },
  { id:'q47', x:1000, y:860, cat:'iglesia', title:'Núcleo ético: obras como fruto', ref:'Tit 3:8,14', verses:[{ref:'Tit 3:8',text:'Palabra fiel es esta, y en estas cosas quiero que insistas con firmeza, para que los que creen en Dios procuren ocuparse en buenas obras. Esto es bueno y útil a los hombres.'},{ref:'Tit 3:14',text:'Y aprendan también los nuestros a ocuparse en buenas obras para los casos de necesidad, para que no sean sin fruto.'},{ref:'Miq 6:8',text:'Oh hombre, él te ha declarado lo que es bueno, y qué pide Jehová de ti: solamente hacer justicia, y amar misericordia, y humillarte ante tu Dios.'},{ref:'Ef 2:10',text:'Porque somos hechura suya, creados en Cristo Jesús para hacer buenas obras, las cuales Dios preparó de antemano para que anduviésemos en ellas.'},{ref:'Stg 2:17',text:'Así también la fe, si no tiene obras, está muerta en sí misma.'}], comment:{author:'Síntesis basada en J.I. Packer · Knowing God',text:'El núcleo ético articula la inseparabilidad fe-obras. "Kala erga" aparece 8 veces en Tito: las buenas obras son el fruto esperado de la justificación. La palabra fiel (3:8) introduce el mandato: "procuren ocuparse". El aprendizaje es práctico (3:14). Efesios 2:10 funda la secuencia: salvados por gracia, creados para obras. Santiago 2 sella: fe sin obras está muerta. La ética pastoral no es apéndice sino consecuencia necesaria.'} },
  { id:'q48', x:1230, y:860, cat:'esperanza', title:'Núcleo escatológico: esperanza', ref:'Tit 2:13; 3:7', verses:[{ref:'Tit 2:13',text:'aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo,'},{ref:'Tit 3:7',text:'para que justificados por su gracia, viniésemos a ser herederos conforme a la esperanza de la vida eterna.'},{ref:'Dn 7:13-14',text:'Miraba yo en la visión de la noche, y he aquí con las nubes del cielo venía uno como un hijo de hombre, que vino hasta el Anciano de días... y le fue dado dominio, gloria y reino, para que todos los pueblos, naciones y lenguas le sirvieran; su dominio es dominio eterno...'},{ref:'1 Jn 3:2-3',text:'Amados, ahora somos hijos de Dios, y aún no se ha manifestado lo que hemos de ser, pero sabemos que cuando él se manifieste, seremos semejantes a él, porque le veremos tal como él es. Y todo aquel que tiene esta esperanza en él, se purifica a sí mismo, así como él es puro.'}], comment:{author:'Síntesis basada en N.T. Wright · The Resurrection of the Son of God',text:'El núcleo escatológico articula la doble epifanía: la pasada (2:11) y la futura (2:13). La "esperanza bienaventurada" (makarian elpida) es la parusía visible de Cristo. La esperanza de vida eterna (3:7) encuadra toda la carta (cf. 1:2). 1 Juan 3 conecta esperanza y purificación. La vida piadosa vive entre las dos epifanías. La ética cristiana no es nostalgic sino expectante: aguarda al Rey que viene.'} },
  { id:'q49', x:1460, y:860, cat:'cristo', title:'Núcleo trinitario: economía', ref:'Tit 1:3-4; 2:13; 3:4-6', verses:[{ref:'Tit 1:3-4',text:'...por mandato de Dios nuestro Salvador... Gracia, misericordia y paz, de Dios Padre y del Señor Jesucristo nuestro Salvador.'},{ref:'Tit 2:13',text:'aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo,'},{ref:'Tit 3:4-6',text:'Pero cuando se manifestó la bondad de Dios nuestro Salvador, y su amor para con los hombres, nos salvó... por el lavamiento de la regeneración y de la renovación en el Espíritu Santo, el cual derramó en nosotros abundantemente por Jesucristo nuestro Salvador,'},{ref:'Is 48:16',text:'Acercaos a mí, oíd esto: desde el principio no hablé en secreto; desde que eso se hizo, allí estaba yo. Y ahora me envió Jehová el Señor, y su Espíritu.'},{ref:'Mt 28:19',text:'Por tanto, id, y haced discípulos a todas las naciones, bautizándolos en el nombre del Padre, y del Hijo, y del Espíritu Santo;'}], comment:{author:'Síntesis basada en Fred Sanders · The Triune God',text:'El núcleo trinitario recorre el libro. "Dios nuestro Salvador" (Padre, 1:3; 3:4); "Cristo nuestro Salvador" (Hijo, 1:4; 2:13; 3:6); el "Espíritu Santo" derramado por Cristo (3:5-6). La economía de la salvación es trinitaria: el Padre es la fuente, el Hijo el mediador, el Espíritu el don. Tres "sōtēr" (Salvador) en una operación. Tito es uno de los textos más densos del NT sobre la economía trinitaria. La salvación no es obra solitaria del Hijo sino movimiento intra-trinitario.'} },
  { id:'q50', x:1690, y:860, cat:'iglesia', title:'Núcleo pastoral: sana doctrina', ref:'Tit 2:1-10', verses:[{ref:'Tit 2:1',text:'Pero tú, habla lo que está de acuerdo con la sana doctrina.'},{ref:'Tit 2:10',text:'...no defrauden, sino que muestren toda buena lealtad, para que en todo adornen la doctrina de Dios nuestro Salvador.'},{ref:'Mal 2:7',text:'Porque los labios del sacerdote han de guardar la sabiduría, y de su boca buscarán la ley; porque mensajero es de Jehová de los ejércitos.'},{ref:'1 Ti 3:14-15',text:'Esto te escribo, aunque tengo la esperanza de ir pronto a verte, para que si tardo, sepas cómo debes conducirte en la casa de Dios, que es la iglesia del Dios vivo, columna y baluarte de la verdad.'},{ref:'2 Ti 4:2',text:'que prediques la palabra, que instes a tiempo y fuera de tiempo; redarguye, reprende, exhorta con toda paciencia y doctrina.'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'El núcleo pastoral articula el oficio docente de Tito. La "sana doctrina" (2:1) se "adorna" con la conducta (2:10): la verdad se enseña y se vive. El código doméstico (ancianos, ancianas, jóvenes, esclavos) es aplicación concreta. 1 Ti 3:15 funda la iglesia como "columna y baluarte de la verdad"; 2 Ti 4:2 manda predicar la palabra. La pastoral de Tito une ortodoxia y ortopraxia en un solo oficio: enseñar para que se viva.'} },
];

const CONNECTIONS = [
  ['q1','q2'],
  ['q2','q3'],
  ['q3','q4'],
  ['q4','q5'],
  ['q5','q6'],
  ['q6','q7'],
  ['q7','q8'],
  ['q8','q9'],
  ['q9','q10'],
  ['q10','q11'],
  ['q11','q12'],
  ['q12','q13'],
  ['q13','q14'],
  ['q14','q15'],
  ['q1','q5'],
  ['q6','q13'],
  ['q9','q14'],
  ['q3','q15'],
  ['q12','q14'],
  ['q15','q16'],
  ['q16','q17'],
  ['q17','q18'],
  ['q18','q19'],
  ['q19','q20'],
  ['q20','q21'],
  ['q21','q22'],
  ['q22','q23'],
  ['q23','q24'],
  ['q24','q25'],
  ['q25','q26'],
  ['q26','q27'],
  ['q27','q28'],
  ['q28','q29'],
  ['q16','q25'],
  ['q18','q20'],
  ['q22','q24'],
  ['q25','q28'],
  ['q26','q29'],
  ['q19','q21'],
  ['q29','q30'],
  ['q30','q31'],
  ['q31','q32'],
  ['q32','q33'],
  ['q33','q34'],
  ['q34','q35'],
  ['q35','q36'],
  ['q36','q37'],
  ['q37','q38'],
  ['q38','q39'],
  ['q39','q40'],
  ['q40','q41'],
  ['q41','q42'],
  ['q32','q34'],
  ['q33','q38'],
  ['q35','q36'],
  ['q39','q42'],
  ['q30','q39'],
  ['q34','q41'],
  ['q43','q44'],
  ['q44','q45'],
  ['q45','q46'],
  ['q46','q47'],
  ['q47','q48'],
  ['q48','q49'],
  ['q49','q50'],
  ['q43','q49'],
  ['q44','q50'],
  ['q45','q48'],
  ['q46','q47'],
  ['q43','q45'],
  ['q1','q43'],
  ['q5','q43'],
  ['q9','q44'],
  ['q10','q44'],
  ['q25','q45'],
  ['q27','q45'],
  ['q33','q46'],
  ['q35','q46'],
  ['q39','q47'],
  ['q40','q47'],
  ['q27','q48'],
  ['q38','q48'],
  ['q6','q49'],
  ['q8','q49'],
  ['q16','q50'],
  ['q22','q50'],
  ['q4','q48'],
  ['q13','q44'],
  ['q15','q45'],
  ['q42','q47'],
  ['q44','q50'],
  ['q49','q46'],
  ['q43','q49'],
];

const CLUSTERS = [
  [
    0,
    "SALUDO Y COMISIÓN EN CRETA · Tit 1:1-16",
    "Saludo y comisión en Creta",
    "Tit 1:1-16",
    "siervo de Dios y apóstol, verdad según piedad, esperanza de vida eterna, Dios no miente, prometió antes de los siglos, predicación encomendada, Tito verdadero hijo, te dejé en Creta, ancianos en cada ciudad, irreprensible, marido de una sola mujer, obispo mayordomo, retenedor de la palabra fiel, falsos de la circuncisión, profeta cretense, puros e impuros"
  ],
  [
    1,
    "ENSEÑANZA SANA: GRUPOS EN LA IGLESIA · Tit 2:1-15",
    "Enseñanza sana: grupos en la iglesia",
    "Tit 2:1-15",
    "habla lo que conviene a la sana doctrina, ancianos sobrios, ancianas reverentes, maestras del bien, mujeres jóvenes aman maridos e hijos, para que la palabra no sea blasfemada, jóvenes prudentes sé ejemplo, enseñanza con integridad, palabra sana, esclavos sujetos, adornen la doctrina, gracia de Dios se manifestó, renunciando a la impiedad, esperanza bienaventurada, gran Dios y Salvador, se dio a sí mismo, pueblo propio, celoso de buenas obras"
  ],
  [
    2,
    "GRACIA Y BUENAS OBRAS · Tit 3:1-15",
    "Gracia y buenas obras",
    "Tit 3:1-15",
    "sujétense a gobernantes, dispuestos a toda buena obra, amables, mansedumbre, éramos insensatos, bondad de Dios nuestro Salvador, no por obras, su misericordia, lavamiento de regeneración, renovación en el Espíritu Santo, derramado abundantemente, justificados por gracia, herederos de vida eterna, palabra fiel, procuren ocuparse en buenas obras, evita cuestiones necias, hereje deséchalo, aprende a ocuparte en buenas obras"
  ],
  [
    3,
    "NÚCLEO TEMÁTICO · VERSÍCULOS CLAVE DEL LIBRO",
    "Núcleo temático del libro",
    "Tit 1-3",
    "núcleo del pacto: Dios no miente, núcleo eclesiológico: ancianos en cada ciudad, núcleo cristológico: la gracia se manifestó, núcleo soteriológico: lavamiento de regeneración, núcleo ético: buenas obras como fruto, núcleo escatológico: esperanza bienaventurada, núcleo trinitario: Padre Hijo y Espíritu, núcleo pastoral: sana doctrina para grupos"
  ]
];

const INTRO = {
  "title": "Tito",
  "subtitle": "La gracia que se manifestó para salvación y disciplina · 3 capítulos, 4 clusters",
  "summary": "Tito es la epístola paulina que articula el orden eclesial cretense, la sana doctrina doméstica y la economía trinitaria de la salvación. Escrita por Pablo a Tito, su delegado en la isla de Creta (ca. 62-64 d.C.), la carta responde a una situación misionera joven: iglesias en cada ciudad sin ancianos ordenados, falsos maestros judaizantes que trastornan casas, y creyentes que necesitan aprender a vivir la piedad en el hogar y en la ciudad. La triada teológica sostiene todo: \"Dios nuestro Salvador\" (1:3; 2:10; 3:4), \"Cristo nuestro Salvador\" (1:4; 2:13; 3:6) y el \"Espíritu Santo\" derramado abundantemente (3:5). El capítulo 1 ordena la iglesia: saludo denso sobre fe, conocimiento, piedad y esperanza (1:1-4), comisión a Tito en Creta para ordenar ancianos en cada ciudad (1:5), requisitos del obispo-mayordomo con listas negativas y positivas (1:6-9), y refutación de los falsos maestros de la circuncisión con la cita del profeta Epiménides (\"los cretenses siempre mentirosos\", 1:12) y el principio \"para los puros todo es puro\" (1:15). El capítulo 2 disciplina la casa: ancianos sobrios, ancianas reverentes maestras del bien, mujeres jóvenes que aman a maridos e hijos, jóvenes prudentes con el pastor como ejemplo, esclavos sujetos que adornan la doctrina (2:1-10); y culmina con el gran párrafo cristológico: \"la gracia de Dios se ha manifestado para salvación a todos los hombres, enseñándonos que, renunciando a la impiedad y a los deseos mundanos, vivamos en este siglo sobria, justa y piadosamente, aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo, quien se dio a sí mismo por nosotros para redimirnos de toda iniquidad y purificar para sí un pueblo propio, celoso de buenas obras\" (2:11-14). El capítulo 3 sella la ética civil (sumisión a autoridades, prontos para buenas obras, mansedumbre), recuerda el pasado aborrecible (3:3), y despliega la soteriología trinitaria: la bondad y filantropía de Dios se manifestaron, nos salvó no por obras sino por su misericordia, por el lavamiento de la regeneración y la renovación en el Espíritu Santo, derramado abundantemente por Jesucristo, para que justificados por gracia seamos herederos de la vida eterna (3:4-7). La palabra fiel (3:8) concluye: las buenas obras son fruto de la fe, no raíz. La palabra clave es \"piedad\" (eusebeia) y \"buenas obras\" (kala erga), inseparables de la gracia manifestada.",
  "why_order": "El orden sigue el flujo de la carta más un clúster sintetizador. (1) El clúster \"Saludo y comisión en Creta\" (1:1-16) abre con el saludo apostólico más teológicamente denso de las Pastorales (1:1-4), donde Pablo se presenta como siervo de Dios y apóstol conforme a la fe de los escogidos, el conocimiento de la verdad según piedad y la esperanza de la vida eterna prometida por el Dios que no miente (Nm 23:19) antes de los siglos; sigue la comisión a Tito para corregir lo deficiente y establecer ancianos en cada ciudad (1:5), los requisitos del obispo-mayordomo con cinco vicios y seis virtudes más la cualidad teológica de retener la palabra fiel para exhortar y convencer (1:6-9), y la refutación de los falsos maestros de la circuncisión con la cita de Epiménides, el principio \"para los puros todo es puro\" y el diagnóstico de mente y conciencia corrompidas (1:10-16). (2) El clúster \"Enseñanza sana: grupos en la iglesia\" (2:1-15) despliega el código doméstico de la sana doctrina: ancianos sobrios-sanos en fe-amor-paciencia; ancianas reverentes no calumniadoras, maestras del bien que enseñan a las jóvenes a amar maridos e hijos y a ser sujetas para que la palabra no sea blasfemada; jóvenes prudentes con el pastor como ejemplo de buenas obras; esclavos sujetos que adornan la doctrina (2:1-10); y culmina con el párrafo cristológico-pneumatológico central: la gracia se manifestó (epephanē), renunciando a la impiedad, aguardando la esperanza bienaventurada y la epifanía del gran Dios y Salvador Jesucristo que se dio a sí mismo para redimir y purificar un pueblo propio celoso de buenas obras (2:11-14). (3) El clúster \"Gracia y buenas obras\" (3:1-15) sella la ética civil (sumisión, prontitud para buenas obras, mansedumbre), recuerda el pasado aborrecible (3:3), y despliega el bloque soteriológico trinitario: la bondad y filantropía de Dios se manifestaron, nos salvó no por obras sino por su misericordia, por el lavamiento de regeneración y renovación en el Espíritu Santo derramado abundantemente por Cristo, para que justificados por gracia seamos herederos de vida eterna (3:4-7); sigue la palabra fiel que hay que insistir para que los creyentes procuren buenas obras (3:8), la evitación de cuestiones necias, la disciplina del hereje tras dos amonestaciones (3:9-11), los planes de invierno en Nicópolis con Artemas o Tíquico, el envío de Zenas y Apolos, y el mandato de aprender a ocuparse en buenas obras para no ser sin fruto (3:12-15). (4) El clúster \"Núcleo temático\" recoge ocho versículos-clave que sintetizan la teología del libro: el núcleo del pacto (Dios no miente, 1:1-3), el núcleo eclesiológico (ancianos en cada ciudad, 1:5-9), el núcleo cristológico (la gracia se manifestó, 2:11-14), el núcleo soteriológico (lavamiento de regeneración, 3:4-7), el núcleo ético (buenas obras como fruto, 3:8.14), el núcleo escatológico (esperanza bienaventurada, 2:13; 3:7), el núcleo trinitario (Padre, Hijo y Espíritu, 1:3-4; 2:13; 3:4-6), y el núcleo pastoral (sana doctrina para grupos, 2:1-10). Estos ocho nodos permiten al lector ubicar de un vistazo la arquitectura teológica de Tito: pacto → iglesia → Cristo → salvación → ética → esperanza → Trinidad → pastoral."
};

const VERSIONS = {
  "tit-1:1": {
    "rvr1960": "Pablo, siervo de Dios y apóstol de Jesucristo, conforme a la fe de los escogidos de Dios y el conocimiento de la verdad que es según la piedad,",
    "nvi": "Pablo, siervo de Dios y apóstol de Jesucristo, para fomentar la fe que es propia de los escogidos de Dios y el conocimiento de la verdad que según la piedad,",
    "lbla": "Pablo, siervo de Dios y apóstol de Jesucristo, conforme a la fe de los escogidos de Dios y al pleno conocimiento de la verdad que es según la piedad,",
    "note": "La RVR traduce 'kata' como 'conforme a' para fe y conocimiento; la NVI invierte la relación con 'para fomentar'; la LBLA usa 'pleno conocimiento' para epignōsis. La cadena fe→conocimiento→verdad→piedad articula el orden epistemológico pastoral. La 'eusebeia' (piedad) es la palabra clave de las Pastorales: la ortodoxia que produce ortopraxia."
  },
  "tit-1:2": {
    "rvr1960": "en la esperanza de la vida eterna, la cual Dios, que no miente, prometió desde antes del principio de los siglos,",
    "nvi": "Dios, que no miente, ya había prometido esta vida desde la eternidad,",
    "lbla": "en la esperanza de la vida eterna, la cual Dios, que no miente, prometió antes del comienzo del tiempo,",
    "note": "Las tres traducciones coinciden en 'Dios que no miente' (apseudēs theos, hapax NT, eco de Nm 23:19). La NVI reorganiza la frase omitiendo 'esperanza de vida eterna' como comienzo. La LBLA 'antes del comienzo del tiempo' es más literal que la RVR 'desde antes del principio de los siglos' para 'pro chronōn aiōniōn'. En un contexto cretense de mentira proverbial, el contraste ontológico es decisivo."
  },
  "tit-1:5": {
    "rvr1960": "Por esta causa te dejé en Creta, para que corrigieses lo deficiente, y establecieses ancianos en cada ciudad, así como yo te mandé;",
    "nvi": "Por esto te dejé en Creta, para que pusieras en orden lo que quedaba por hacer, y en cada pueblo nombraras ancianos de la iglesia, como te encargué.",
    "lbla": "Por esta causa te dejé en Creta, para que corrigieras lo que falta y nombraras ancianos en cada ciudad, así como te mandé,",
    "note": "La RVR 'corrigieses lo deficiente' traduce 'epidiorthōsē' (hapax NT); la NVI 'pusieras en orden lo que quedaba por hacer' es más explicativa; la LBLA 'corrigieras lo que falta'. La misión se institucionaliza sin clericalizarse: 'kata polin presbyterous' (ancianos en cada ciudad) refleja la estrategia misionera de Hch 14:23."
  },
  "tit-1:9": {
    "rvr1960": "retenedor de la palabra fiel tal como ha sido enseñada, para que también pueda exhortar con sana enseñanza y convencer a los que contradicen.",
    "nvi": "Debe retener con firmeza el mensaje fiel, tal como ha sido enseñado, para que también pueda exhortar con sana doctrina y refutar a los que se oponen.",
    "lbla": "reteniendo la palabra fiel que es conforme a la enseñanza, para que pueda exhortar con sana doctrina y refutar a los que contradicen.",
    "note": "RVR 'retenedor' (sustantivado) vs NVI 'debe retener con firmeza' vs LBLA 'reteniendo' (participio): el griego 'antechomenon' es participio presente medio. El oficio pastoral tiene doble dirección: 'parakalein' (exhortar) y 'elenchein' (convencer/refutar). 'Hygiainousa didaskalia' es metáfora médica: la ortodoxia sana, la herejía enferma."
  },
  "tit-2:11": {
    "rvr1960": "Porque la gracia de Dios se ha manifestado para salvación a todos los hombres,",
    "nvi": "En verdad, Dios ha manifestado a todos los hombres su gracia, que es fuente de salvación,",
    "lbla": "Porque la gracia de Dios se ha manifestado, trayendo salvación a todos los hombres,",
    "note": "La RVR 'se ha manifestado' traduce 'epephanē' (aoristo pasivo de epiphainō). La NVI reorganiza: 'Dios ha manifestado... su gracia, que es fuente de salvación'. La LBLA 'trayendo salvación' interpreta 'sōtērios' como participio. La universalidad 'pasin anthrōpois' no es universalismo abstracto sino universalidad de oferta: la gracia no reconoce frontera étnica."
  },
  "tit-2:13": {
    "rvr1960": "aguardando la esperanza bienaventurada y la manifestación gloriosa de nuestro gran Dios y Salvador Jesucristo,",
    "nvi": "mientras aguardamos la esperanza bienaventurada y la manifestación de la gloria de nuestro gran Dios y Salvador Jesucristo,",
    "lbla": "aguardando la esperanza bienaventurada y la manifestación de la gloria de nuestro gran Dios y Salvador, Cristo Jesús,",
    "note": "Las tres traducciones capturan la densidad cristológica. La 'regla de Sharp' (un artículo griego para dos sustantivos singulares personales del mismo caso unidos por kai) indica que 'gran Dios' y 'Salvador' se refieren ambos a Jesucristo. Es uno de los textos más explícitos del NT sobre la deidad de Cristo. La 'epiphaneia' era término del culto imperial reapropiado por Pablo."
  },
  "tit-2:14": {
    "rvr1960": "quien se dio a sí mismo por nosotros para redimirnos de toda iniquidad y purificar para sí un pueblo propio, celoso de buenas obras.",
    "nvi": "Él se entregó por nosotros para rescatarnos de toda maldad y purificar para sí un pueblo propio, eager de hacer el bien.",
    "lbla": "quien se dio a sí mismo por nosotros, para redimirnos de toda iniquidad y purificar para sí un pueblo para posesión Suya, celoso de buenas obras.",
    "note": "Las tres traducciones mantienen el lenguaje vicario 'se dio a sí mismo' (edōken heauton). NVI 'rescatar' vs RVR/LBLA 'redimir' para 'lytrōsētai'. 'Laon periousion' (pueblo de posesión especial) es hapax neotestamentario que cita la LXX de Ex 19:5; Dt 7:6. La cristología vicaria produce ética: el pueblo redimido es 'celoso de buenas obras'."
  },
  "tit-3:5": {
    "rvr1960": "nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino por su misericordia, por el lavamiento de la regeneración y de la renovación en el Espíritu Santo,",
    "nvi": "nos salvó, no por nuestras propias obras de justicia sino por su misericordia. Nos lavó, y nos hizo nacer de nuevo por el Espíritu Santo,",
    "lbla": "nos salvó, no por obras de justicia que nosotros hubiéramos hecho, sino según su misericordia, por medio del lavamiento de la regeneración y de la renovación por el Espíritu Santo,",
    "note": "RVR/LBLA mantienen 'loutrou palingenesias' (lavamiento de regeneración) como frase unitaria; la NVI lo desdoblia en dos acciones ('nos lavó, nos hizo nacer de nuevo'). El trasfondo es Ez 36:25-27 (aspersión + corazón nuevo + Espíritu). El bautismo es signo visible del lavamiento interior obrado por el Espíritu. La gracia es enteramente don, no transacción."
  },
  "tit-3:8": {
    "rvr1960": "Palabra fiel es esta, y en estas cosas quiero que insistas con firmeza, para que los que creen en Dios procuren ocuparse en buenas obras. Esto es bueno y útil a los hombres.",
    "nvi": "Este es mensaje digno de confianza, y quiero que insistas en estas cosas, para que los que han creído en Dios se afanen en hacer el bien. Esto es bueno y útil para todos.",
    "lbla": "Esta es una declaración fiel, y concerning estas cosas quiero que hables con confianza, para que los que han creído en Dios procuren ocuparse en buenas obras. Esto es bueno y útil a los hombres.",
    "note": "La fórmula 'pistos ho logos' introduce un núcleo dogmático en las Pastorales (cinco ocurrencias: 1 Ti 1:15; 3:1; 4:9; 2 Ti 2:11; Tit 3:8). El verbo 'diabebaiousthai' (RVR/LBLA 'insistas con firmeza', NVI 'insistas') es intensivo. El propósito es práctico: 'phrontizōsin kalōn ergōn' (procuren buenas obras). La doctrina se encarna en ética."
  }
};

const ORIGINAL_TEXTS = {
  "tit-1:1": {
    "greek": "Παῦλος δοῦλος θεοῦ, ἀπόστολος δὲ Ἰησοῦ Χριστοῦ, κατὰ πίστιν ἐκλεκτῶν θεοῦ καὶ ἐπίγνωσιν ἀληθείας τῆς κατʼ εὐσέβειαν",
    "translit": "Paulos doulos theou, apostolos de Iēsou Christou, kata pistin eklektōn theou kai epignōsin alētheias tēs kat' eusebeian",
    "interlinear": [
      {
        "greek": "Παῦλος",
        "translit": "Paulos",
        "gloss": "Pablo",
        "parse": "nominativo propio"
      },
      {
        "greek": "δοῦλος θεοῦ",
        "translit": "doulos theou",
        "gloss": "siervo de Dios",
        "parse": "nominativo + genitivo (doulos = esclavo)"
      },
      {
        "greek": "ἀπόστολος δὲ Ἰησοῦ Χριστοῦ",
        "translit": "apostolos de Iēsou Christou",
        "gloss": "y apóstol de Jesucristo",
        "parse": "nominativo + conjunción + genitivo + genitivo"
      },
      {
        "greek": "κατὰ πίστιν ἐκλεκτῶν θεοῦ",
        "translit": "kata pistin eklektōn theou",
        "gloss": "conforme a la fe de los escogidos de Dios",
        "parse": "preposición + acusativo + genitivo + genitivo"
      },
      {
        "greek": "καὶ ἐπίγνωσιν ἀληθείας",
        "translit": "kai epignōsin alētheias",
        "gloss": "y (al) conocimiento de la verdad",
        "parse": "conjunción + acusativo + genitivo (epignōsis = reconocimiento pleno)"
      },
      {
        "greek": "τῆς κατʼ εὐσέβειαν",
        "translit": "tēs kat' eusebeian",
        "gloss": "la (verdad) que es según piedad",
        "parse": "genitivo + preposición + acusativo (eusebeia = piedad)"
      }
    ],
    "note": "El saludo más teológicamente denso de las Pastorales. Pablo se presenta primero como 'doulos theou' (título del AT aplicado a Moisés y los profetas) y luego como apóstol. La cadena 'fe → conocimiento → verdad → piedad' articula el orden epistemológico pastoral: la verdad se conoce para vivirse piadosamente. 'Epignōsis' no es gnosis especulativa sino reconocimiento transformador. 'Eusebeia' (piedad) es la palabra clave de las Pastorales: la ortodoxia que produce ortopraxia."
  },
  "tit-1:2": {
    "greek": "ἐπʼ ἐλπίδι ζωῆς αἰωνίου, ἧν ἐπηγγείλατο ὁ ἀψευδὴς θεὸς πρὸ χρόνων αἰωνίων",
    "translit": "ep' elpidi zōēs aiōniou, hēn epēnggeilato ho apseudēs theos pro chronōn aiōniōn",
    "interlinear": [
      {
        "greek": "ἐπʼ ἐλπίδι",
        "translit": "ep' elpidi",
        "gloss": "sobre (la) esperanza",
        "parse": "preposición + dativo (elpis)"
      },
      {
        "greek": "ζωῆς αἰωνίου",
        "translit": "zōēs aiōniou",
        "gloss": "de vida eterna",
        "parse": "genitivo + genitivo (aiōnios = eterno)"
      },
      {
        "greek": "ἧν ἐπηγγείλατο",
        "translit": "hēn epēnggeilato",
        "gloss": "que prometió",
        "parse": "acusativo relativo + aoristo medio indicativo (epangellomai = prometer)"
      },
      {
        "greek": "ὁ ἀψευδὴς θεὸς",
        "translit": "ho apseudēs theos",
        "gloss": "el Dios que no miente",
        "parse": "artículo + nominativo + nominativo (apseudēs = sin mentira, hapax NT)"
      },
      {
        "greek": "πρὸ χρόνων αἰωνίων",
        "translit": "pro chronōn aiōniōn",
        "gloss": "antes de tiempos eternos",
        "parse": "preposición + genitivo + genitivo"
      }
    ],
    "note": "'Apseudēs theos' (Dios no-mentiroso) es hapax neotestamentario que cita Nm 23:19. En un contexto cretense de mentira proverbial (Epiménides, citado en 1:12), Pablo subraya el contraste ontológico: el Dios verdadero es veraz por naturaleza. La promesa fue 'antes de tiempos eternos' (pro chronōn aiōniōn): el pacto eterno precede la creación. La esperanza no es optimismo sino certeza fundada en el carácter divino."
  },
  "tit-1:3": {
    "greek": "ἐφανέρωσεν δὲ καιροῖς ἰδίοις τὸν λόγον αὐτοῦ ἐν κηρύγματι ᾧ ἐπιστεύθην ἐγὼ κατʼ ἐπιταγὴν τοῦ σωτῆρος ἡμῶν θεοῦ",
    "translit": "ephanerōsen de kairois idiois ton logon autou en kērygmati hō episteuthēn egō kat' epitagēn tou sōtēros hēmōn theou",
    "interlinear": [
      {
        "greek": "ἐφανέρωσεν δὲ",
        "translit": "ephanerōsen de",
        "gloss": "y manifestó",
        "parse": "aoristo indicativo + conjunción (phaneroō = manifestar)"
      },
      {
        "greek": "καιροῖς ἰδίοις",
        "translit": "kairois idiois",
        "gloss": "a su debido tiempo",
        "parse": "dativo + dativo (kairos idios = tiempo propio)"
      },
      {
        "greek": "τὸν λόγον αὐτοῦ",
        "translit": "ton logon autou",
        "gloss": "su palabra",
        "parse": "acusativo + genitivo"
      },
      {
        "greek": "ἐν κηρύγματι",
        "translit": "en kērygmati",
        "gloss": "por (la) predicación",
        "parse": "preposición + dativo (kērygma = proclamación)"
      },
      {
        "greek": "ᾧ ἐπιστεύθην ἐγὼ",
        "translit": "hō episteuthēn egō",
        "gloss": "que a mí fue confiada",
        "parse": "dativo relativo + aoristo pasivo + nominativo"
      },
      {
        "greek": "κατʼ ἐπιταγὴν",
        "translit": "kat' epitagēn",
        "gloss": "por mandato",
        "parse": "preposición + acusativo (epitagē = orden, mandato)"
      },
      {
        "greek": "τοῦ σωτῆρος ἡμῶν θεοῦ",
        "translit": "tou sōtēros hēmōn theou",
        "gloss": "de nuestro Salvador Dios",
        "parse": "genitivo + genitivo + genitivo (sōtēr = salvador)"
      }
    ],
    "note": "El 'kairos idios' es el tiempo propio de Dios, no el cronos calendárico. La palabra eterna se manifesta históricamente por el kerigma. El verbo 'episteuthēn' (aoristo pasivo de pisteuō) subraya que el apostolado es confianza recibida, no lograda. 'Epitagē' (mandato) evoca la orden militar o imperial, ahora al servicio del Salvador. La frase 'sōtēros hēmōn theou' aplica el título 'sōtēr' al Padre, articulando con 1:4 (Cristo Salvador) y 3:4-6 la economía trinitaria."
  },
  "tit-1:4": {
    "greek": "Τίτῳ γνησίῳ τέκνῳ κατὰ κοινὴν πίστιν· χάρις καὶ ἔλεος καὶ εἰρήνη ἀπὸ θεοῦ πατρὸς καὶ κυρίου Ἰησοῦ Χριστοῦ τοῦ σωτῆρος ἡμῶν",
    "translit": "Titō gnēsiō teknō kata koinēn pistin; charis kai eleos kai eirēnē apo theou patros kai kyriou Iēsou Christou tou sōtēros hēmōn",
    "interlinear": [
      {
        "greek": "Τίτῳ γνησίῳ τέκνῳ",
        "translit": "Titō gnēsiō teknō",
        "gloss": "a Tito, verdadero hijo",
        "parse": "dativo + dativo + dativo (gnēsios = genuino, teknon = hijo)"
      },
      {
        "greek": "κατὰ κοινὴν πίστιν",
        "translit": "kata koinēn pistin",
        "gloss": "según común fe",
        "parse": "preposición + acusativo + acusativo (koinos = común/compartido)"
      },
      {
        "greek": "χάρις καὶ ἔλεος καὶ εἰρήνη",
        "translit": "charis kai eleos kai eirēnē",
        "gloss": "gracia, misericordia y paz",
        "parse": "nominativo + conjunción + nominativo + conjunción + nominativo"
      },
      {
        "greek": "ἀπὸ θεοῦ πατρὸς",
        "translit": "apo theou patros",
        "gloss": "de Dios Padre",
        "parse": "preposición + genitivo + genitivo"
      },
      {
        "greek": "καὶ κυρίου Ἰησοῦ Χριστοῦ",
        "translit": "kai kyriou Iēsou Christou",
        "gloss": "y del Señor Jesucristo",
        "parse": "conjunción + genitivo + genitivo + genitivo"
      },
      {
        "greek": "τοῦ σωτῆρος ἡμῶν",
        "translit": "tou sōtēros hēmōn",
        "gloss": "nuestro Salvador",
        "parse": "artículo + genitivo + genitivo (sōtēr = salvador)"
      }
    ],
    "note": "'Gnēsios teknō' (hijo genuino) evoca la filiación espiritual de 1 Ti 1:2 (Timoteo) y 2 Ti 1:2. 'Koinē pistis' (fe común) rompe la distinción judío/gentil ratificada en el concilio de Jerusalén (Gá 2:1-3): Tito, gentil incircunciso, es hijo legítimo sin torah ceremonial. La triada 'charis, eleos, eirēnē' cristologiza la bendición sacerdotal de Nm 6. El título 'sōtēr' se aplica tanto al Padre como al Hijo, articulando la unidad de operación salvífica trinitaria."
  },
  "tit-1:5": {
    "greek": "τούτου χάριν κατέλιπόν σε ἐν Κρήτῃ, ἵνα τὰ λείποντα ἐπιδιορθώσῃ καὶ καταστήσῃς κατὰ πόλιν πρεσβυτέρους, ὡς ἐγώ σοι διεταξάμην",
    "translit": "toutou charin katelipon se en Krētē, hina ta leiponta epidiorthōsē kai katastēsēs kata polin presbyterous, hōs egō soi dietaxamēn",
    "interlinear": [
      {
        "greek": "τούτου χάριν",
        "translit": "toutou charin",
        "gloss": "por esta causa",
        "parse": "genitivo + acusativo pospositivo (charin = causa)"
      },
      {
        "greek": "κατέλιπόν σε ἐν Κρήτῃ",
        "translit": "katelipon se en Krētē",
        "gloss": "te dejé en Creta",
        "parse": "aoristo + acusativo + preposición + dativo (kataleipō = dejar atrás)"
      },
      {
        "greek": "ἵνα τὰ λείποντα ἐπιδιορθώσῃ",
        "translit": "hina ta leiponta epidiorthōsē",
        "gloss": "para que corrijas lo deficiente",
        "parse": "conjunción + artículo + participio presente + aoristo subjuntivo (epidiorthoō = corregir, hapax NT)"
      },
      {
        "greek": "καὶ καταστήσῃς κατὰ πόλιν πρεσβυτέρους",
        "translit": "kai katastēsēs kata polin presbyterous",
        "gloss": "y establezcas por ciudad ancianos",
        "parse": "conjunción + aoristo subjuntivo + preposición + acusativo + acusativo (kathistēmi = poner, presbyteros)"
      },
      {
        "greek": "ὡς ἐγώ σοι διεταξάμην",
        "translit": "hōs egō soi dietaxamēn",
        "gloss": "como yo te ordené",
        "parse": "adverbio + nominativo + dativo + aoristo medio (diatassō = ordenar)"
      }
    ],
    "note": "'Epidiorthoō' es hapax neotestamentario: corregir lo que aún falta. La misión se institucionaliza sin clericalizarse. 'Kata polin presbyterous' refleja la estrategia misionera: cada ciudad-iglesia tiene su propio presbiterio, replicando Hch 14:23. El verbo 'kathistēmi' evoca la ordenación. La misión paulina delega en Tito una tarea que él no podrá realizar solo: la pluralidad pastoral custodia contra el monocentralismo carismático."
  },
  "tit-1:6": {
    "greek": "εἴ τίς ἐστιν ἀνέγκλητος, μιᾶς γυναικὸς ἀνήρ, τέκνα ἔχων πιστά, μὴ ἐν κατηγορίᾳ ἀσωτίας ἢ ἀνυπότακτα",
    "translit": "ei tis estin anenklētos, mias gynaikos anēr, tekna echōn pista, mē en katēgoria asōtias ē anhypotakta",
    "interlinear": [
      {
        "greek": "εἴ τίς ἐστιν ἀνέγκλητος",
        "translit": "ei tis estin anenklētos",
        "gloss": "si alguno es irreprensible",
        "parse": "condicional + nominativo + indicativo + nominativo (anegklētos = sin acusación)"
      },
      {
        "greek": "μιᾶς γυναικὸς ἀνήρ",
        "translit": "mias gynaikos anēr",
        "gloss": "marido de una (sola) mujer",
        "parse": "genitivo + genitivo + nominativo (mias gynaikos anēr)"
      },
      {
        "greek": "τέκνα ἔχων πιστά",
        "translit": "tekna echōn pista",
        "gloss": "teniendo hijos creyentes",
        "parse": "acusativo + participio nominativo + acusativo (pistos = fiel/creyente)"
      },
      {
        "greek": "μὴ ἐν κατηγορίᾳ ἀσωτίας",
        "translit": "mē en katēgoria asōtias",
        "gloss": "no en acusación de disolución",
        "parse": "negación + preposición + dativo + genitivo (asōtia = vida disoluta, hijo pródigo)"
      },
      {
        "greek": "ἢ ἀνυπότακτα",
        "translit": "ē anhypotakta",
        "gloss": "o de rebeldía",
        "parse": "conjunción + acusativo (anyypotaktos = no sometido)"
      }
    ],
    "note": "'Anegklētos' (irreprensible, sin acusación pendiente) abre la lista: no significa sin pecado sino sin cargo formal. 'Mias gynaikos anēr' (marido de una mujer) es fórmula que prohíbe poligamia, concubinato y segundas nupcias frívolas tras divorcio. 'Pista tekna' (hijos creyentes) verifica la pedagogía pastoral del hogar: el padre que no disciplina a sus hijos no puede pastorear la iglesia. 'Asōtia' es el vocablo del hijo pródigo (Lc 15:13): vida desperdiciada."
  },
  "tit-1:9": {
    "greek": "ἀντεχόμενον τοῦ κατὰ τὴν διδαχὴν πιστοῦ λόγου, ἵνα δυνατὸς ᾖ καὶ παρακαλεῖν ἐν τῇ διδασκαλίᾳ τῇ ὑγιαινούσῃ καὶ τοὺς ἀντιλέγοντας ἐλέγχειν",
    "translit": "antechomenon tou kata tēn didachēn pistou logou, hina dynatos ē kai parakalein en tē didaskalia tē hygiainousē kai tous antilegontas elenchein",
    "interlinear": [
      {
        "greek": "ἀντεχόμενον",
        "translit": "antechomenon",
        "gloss": "reteniendo (firme)",
        "parse": "participio presente medio nominativo (antechō = asirse firme)"
      },
      {
        "greek": "τοῦ κατὰ τὴν διδαχὴν πιστοῦ λόγου",
        "translit": "tou kata tēn didachēn pistou logou",
        "gloss": "de la palabra fiel conforme a la enseñanza",
        "parse": "genitivo + preposición + artículo + dativo + genitivo + genitivo"
      },
      {
        "greek": "ἵνα δυνατὸς ᾖ",
        "translit": "hina dynatos ē",
        "gloss": "para que sea capaz",
        "parse": "conjunción + nominativo + subjuntivo"
      },
      {
        "greek": "καὶ παρακαλεῖν",
        "translit": "kai parakalein",
        "gloss": "tanto de exhortar",
        "parse": "conjunción + infinitivo presente (parakaleō = llamar junto, exhortar)"
      },
      {
        "greek": "ἐν τῇ διδασκαλίᾳ τῇ ὑγιαινούσῃ",
        "translit": "en tē didaskalia tē hygiainousē",
        "gloss": "con la enseñanza saludable",
        "parse": "preposición + artículo + dativo + artículo + participio presente (hygiainō = sanar)"
      },
      {
        "greek": "καὶ τοὺς ἀντιλέγοντας ἐλέγχειν",
        "translit": "kai tous antilegontas elenchein",
        "gloss": "y de refutar a los que contradicen",
        "parse": "conjunción + artículo + participio presente + infinitivo (elencheō = convencer, refutar)"
      }
    ],
    "note": "'Antechomenos' implica agarre firme, no memorización pasiva. La palabra es 'pistos' (fiel) porque viene de Dios, no de hombres. El oficio pastoral tiene doble dirección: 'parakalein' (exhortar) a los fieles y 'elenchein' (convencer/refutar) a los contradictores. 'Hygiainousa didaskalia' (enseñanza saludable) es metáfora médica constante en las Pastorales: la ortodoxia se mide por la salud ética que produce."
  },
  "tit-1:12": {
    "greek": "εἶπέν τις ἐξ αὐτῶν, ἴδιος αὐτῶν προφήτης· Κρῆτες ἀεὶ ψεῦσται, κακὰ θηρία, γαστέρες ἀργαί",
    "translit": "eipen tis ex autōn, idios autōn prophētēs; Krētes aei pseustai, kaka thēria, gasteres argai",
    "interlinear": [
      {
        "greek": "εἶπέν τις ἐξ αὐτῶν",
        "translit": "eipen tis ex autōn",
        "gloss": "dijo uno de ellos",
        "parse": "aoristo + nominativo indefinido + preposición + genitivo"
      },
      {
        "greek": "ἴδιος αὐτῶν προφήτης",
        "translit": "idios autōn prophētēs",
        "gloss": "su propio profeta",
        "parse": "adjetivo + genitivo + nominativo (prophētēs)"
      },
      {
        "greek": "Κρῆτες ἀεὶ ψεῦσται",
        "translit": "Krētes aei pseustai",
        "gloss": "cretenses siempre mentirosos",
        "parse": "nominativo + adverbio + nominativo (pseustēs = mentiroso)"
      },
      {
        "greek": "κακὰ θηρία",
        "translit": "kaka thēria",
        "gloss": "malas bestias",
        "parse": "nominativo + nominativo (thērion = bestia salvaje)"
      },
      {
        "greek": "γαστέρες ἀργαί",
        "translit": "gasteres argai",
        "gloss": "vientres ociosos",
        "parse": "nominativo + nominativo (gastēr = vientre, argos = ocioso)"
      }
    ],
    "note": "El 'propio profeta' es Epiménides de Creta (s. VI a.C.), cuya tetralogía 'Kreta' decía que Zeus era 'tumba' de los cretenses (negando la inmortalidad divina). Pablo cita a un pagano como testimonio profético, paralelo a su cita de Arato en Hch 17:28. La triple acusación (mentirosos, bestias, glotones) describe la patología moral del entorno. La estrategia pastoral usa el conocimiento cultural como diagnóstico."
  },
  "tit-1:15": {
    "greek": "πάντα καθαρὰ τοῖς καθαροῖς· τοῖς δὲ μεμιαμμένοις καὶ ἀπίστοις οὐδὲν καθαρόν, ἀλλὰ μεμίανται αὐτῶν καὶ ὁ νοῦς καὶ ἡ συνείδησις",
    "translit": "panta kathara tois katharois; tois de memiammenois kai apistois ouden katharon, alla memiantai autōn kai ho nous kai hē syneidēsis",
    "interlinear": [
      {
        "greek": "πάντα καθαρὰ",
        "translit": "panta kathara",
        "gloss": "todas las cosas (son) puras",
        "parse": "nominativo neutro plural + nominativo (katharos = puro)"
      },
      {
        "greek": "τοῖς καθαροῖς",
        "translit": "tois katharois",
        "gloss": "para los puros",
        "parse": "artículo + dativo"
      },
      {
        "greek": "τοῖς δὲ μεμιαμμένοις",
        "translit": "tois de memiammenois",
        "gloss": "pero a los contaminados",
        "parse": "artículo + conjunción + participio perfecto pasivo (miainō = manchar)"
      },
      {
        "greek": "καὶ ἀπίστοις",
        "translit": "kai apistois",
        "gloss": "y incrédulos",
        "parse": "conjunción + dativo (apistos = sin fe)"
      },
      {
        "greek": "οὐδὲν καθαρόν",
        "translit": "ouden katharon",
        "gloss": "nada (es) puro",
        "parse": "nominativo + nominativo"
      },
      {
        "greek": "ἀλλὰ μεμίανται αὐτῶν",
        "translit": "alla memiantai autōn",
        "gloss": "sino que está manchado de ellos",
        "parse": "conjunción + perfecto pasivo + genitivo"
      },
      {
        "greek": "καὶ ὁ νοῦς καὶ ἡ συνείδησις",
        "translit": "kai ho nous kai hē syneidēsis",
        "gloss": "tanto la mente como la conciencia",
        "parse": "conjunción + artículo + nominativo + conjunción + artículo + nominativo (nous, syneidēsis)"
      }
    ],
    "note": "'Panta kathara tois katharois' es principio que evoca a Jesús (Mc 7) y paralelo a Ro 14:20. La pureza es ontológico-moral, no ceremonial. El perfecto 'memiantai' indica mancha consolidada: el impío ha sido y permanece contaminado. La contaminación afecta 'nous' (mente) y 'syneidēsis' (conciencia), es decir, la razón y el órgano moral. La gnosis sin eusebeia no limpia: corrompe más."
  },
  "tit-2:1": {
    "greek": "σὺ δὲ λάλει ἃ πρέπει τῇ ὑγιαινούσῃ διδασκαλίᾳ",
    "translit": "su de lalei ha prepei tē hygiainousē didaskalia",
    "interlinear": [
      {
        "greek": "σὺ δὲ",
        "translit": "su de",
        "gloss": "pero tú",
        "parse": "pronombre personal + conjunción"
      },
      {
        "greek": "λάλει",
        "translit": "lalei",
        "gloss": "habla",
        "parse": "imperativo presente activo (laleō = hablar)"
      },
      {
        "greek": "ἃ πρέπει",
        "translit": "ha prepei",
        "gloss": "lo que conviene",
        "parse": "acusativo relativo + verbo impersonal (prepō = ser conveniente)"
      },
      {
        "greek": "τῇ ὑγιαινούσῃ διδασκαλίᾳ",
        "translit": "tē hygiainousē didaskalia",
        "gloss": "a la sana enseñanza",
        "parse": "artículo + participio presente + dativo (hygiainō = sanar, didaskalia = enseñanza)"
      }
    ],
    "note": "El 'su de' (pero tú) opone a Tito a los falsos maestros (1:10-16). El imperativo 'lalei' (presente) indica continuidad: hablar siempre lo conveniente. 'Prepō' evoca lo que es apto o conveniente. 'Hygiainousa didaskalia' (enseñanza saludable) es la metáfora médica de las Pastorales: la ortodoxia sana, la herejía enferma. La ortodoxia se mide por la salud ética que produce, no por la elegancia especulativa."
  },
  "tit-2:11": {
    "greek": "ἐπεφάνη γὰρ ἡ χάρις τοῦ θεοῦ σωτήριος πᾶσιν ἀνθρώποις",
    "translit": "ephephanē gar hē charis tou theou sōtērios pasin anthrōpois",
    "interlinear": [
      {
        "greek": "ἐπεφάνη γὰρ",
        "translit": "ephephanē gar",
        "gloss": "porque se manifestó",
        "parse": "aoristo indicativo pasivo + conjunción (epiphainō = aparecer, brillar sobre)"
      },
      {
        "greek": "ἡ χάρις τοῦ θεοῦ",
        "translit": "hē charis tou theou",
        "gloss": "la gracia de Dios",
        "parse": "artículo + nominativo + genitivo (charis = gracia)"
      },
      {
        "greek": "σωτήριος",
        "translit": "sōtērios",
        "gloss": "salvadora",
        "parse": "nominativo (adjetivo: salvífica, traedora de salvación)"
      },
      {
        "greek": "πᾶσιν ἀνθρώποις",
        "translit": "pasin anthrōpois",
        "gloss": "a todos los hombres",
        "parse": "dativo + dativo (pas + anthrōpos)"
      }
    ],
    "note": "'Epephanē' (aoristo pasivo de epiphainō) evoca la epifanía, término que reaparece en 2:13 (epiphaneia) y 3:4 (epephanē). La gracia no es concepto sino evento histórico: la encarnación-redención. 'Sōtērios' como adjetivo subraya que la gracia es salvadora por naturaleza. 'Pasin anthrōpois' no es universalismo abstracto sino universalidad de oferta: la gracia no reconoce frontera étnica. La universalidad no anula la particularidad de la fe."
  },
  "tit-2:12": {
    "greek": "παιδεύουσα ἡμᾶς, ἵνα ἀρνησάμενοι τὴν ἀσέβειαν καὶ τὰς κοσμικὰς ἐπιθυμίας, σωφρόνως καὶ δικαίως καὶ εὐσεβῶς ζήσωμεν ἐν τῷ νῦν αἰῶνι",
    "translit": "paideuousa hēmas, hina arnēsamenoi tēn asebeian kai tas kosmikas epithymias, sōphronōs kai dikaiōs kai eusebōs zēsōmen en tō nyn aiōni",
    "interlinear": [
      {
        "greek": "παιδεύουσα ἡμᾶς",
        "translit": "paideuousa hēmas",
        "gloss": "educándonos",
        "parse": "participio presente activo + acusativo (paideuō = educar, disciplinar)"
      },
      {
        "greek": "ἵνα ἀρνησάμενοι",
        "translit": "hina arnēsamenoi",
        "gloss": "para que, renunciando",
        "parse": "conjunción + aoristo participio medio (arneomai = negar, renunciar)"
      },
      {
        "greek": "τὴν ἀσέβειαν",
        "translit": "tēn asebeian",
        "gloss": "(a) la impiedad",
        "parse": "artículo + acusativo (asebeia = impiedad, antónimo de eusebeia)"
      },
      {
        "greek": "καὶ τὰς κοσμικὰς ἐπιθυμίας",
        "translit": "kai tas kosmikas epithymias",
        "gloss": "y a los deseos mundanos",
        "parse": "conjunción + artículo + acusativo + acusativo (kosmikos, epithymia)"
      },
      {
        "greek": "σωφρόνως καὶ δικαίως καὶ εὐσεβῶς",
        "translit": "sōphronōs kai dikaiōs kai eusebōs",
        "gloss": "sobria, justa y piadosamente",
        "parse": "tres adverbios (sōphronōs, dikaiōs, eusebōs)"
      },
      {
        "greek": "ζήσωμεν ἐν τῷ νῦν αἰῶνι",
        "translit": "zēsōmen en tō nyn aiōni",
        "gloss": "vivamos en el ahora siglo",
        "parse": "aoristo subjuntivo + preposición + artículo + dativo + dativo (zaō, aiōn)"
      }
    ],
    "note": "'Paideuō' es educar/disciplinar: la gracia es pedagogía divina, no mero perdón. El aoristo 'arnēsamenoi' implica ruptura decisiva con la impiedad (asebeia, antítesis de eusebeia) y los deseos mundanos. La triple virtud articula las tres relaciones: consigo mismo (sōphronōs, sobrio), con el prójimo (dikaiōs, justo) y con Dios (eusebōs, piadoso). La ética cristiana se vive 'en este siglo' (nyn aiōni), escatología inaugurada sin escapismo."
  },
  "tit-2:13": {
    "greek": "προσδεχόμενοι τὴν μακαρίαν ἐλπίδα καὶ ἐπιφάνειαν τῆς δόξης τοῦ μεγάλου θεοῦ καὶ σωτῆρος ἡμῶν Ἰησοῦ Χριστοῦ",
    "translit": "proschomenoi tēn makarian elpida kai epiphaneian tēs doxēs tou megalou theou kai sōtēros hēmōn Iēsou Christou",
    "interlinear": [
      {
        "greek": "προσδεχόμενοι",
        "translit": "proschomenoi",
        "gloss": "aguardando",
        "parse": "participio presente medio nominativo (prosdechomai = esperar, recibir)"
      },
      {
        "greek": "τὴν μακαρίαν ἐλπίδα",
        "translit": "tēn makarian elpida",
        "gloss": "la bienaventurada esperanza",
        "parse": "artículo + acusativo + acusativo (makarios = bienaventurado, elpis)"
      },
      {
        "greek": "καὶ ἐπιφάνειαν",
        "translit": "kai epiphaneian",
        "gloss": "y (la) manifestación",
        "parse": "conjunción + acusativo (epiphaneia = aparición visible)"
      },
      {
        "greek": "τῆς δόξης",
        "translit": "tēs doxēs",
        "gloss": "de la gloria",
        "parse": "artículo + genitivo (doxa = gloria)"
      },
      {
        "greek": "τοῦ μεγάλου θεοῦ",
        "translit": "tou megalou theou",
        "gloss": "del gran Dios",
        "parse": "artículo + genitivo + genitivo"
      },
      {
        "greek": "καὶ σωτῆρος ἡμῶν",
        "translit": "kai sōtēros hēmōn",
        "gloss": "y (de nuestro) Salvador",
        "parse": "conjunción + genitivo + genitivo"
      },
      {
        "greek": "Ἰησοῦ Χριστοῦ",
        "translit": "Iēsou Christou",
        "gloss": "Jesucristo",
        "parse": "genitivo + genitivo"
      }
    ],
    "note": "Densidad cristológica alta. La 'regla de Sharp' (un artículo griego para dos sustantivos singulares personales del mismo caso unidos por kai) indica que 'gran Dios' y 'Salvador' se refieren ambos a Jesucristo. Es uno de los textos más explícitos del NT sobre la deidad de Cristo. La 'epiphaneia' era término del culto imperial romano que Pablo reapropia: la verdadera manifestación gloriosa no es la del emperador sino la de Cristo parusíaco. La esperanza cristiana es parusía visible."
  },
  "tit-2:14": {
    "greek": "ὃς ἔδωκεν ἑαυτὸν ὑπὲρ ἡμῶν, ἵνα λυτρώσηται ἡμᾶς ἀπὸ πάσης ἀνομίας καὶ καθαρίσῃ ἑαυτῷ λαὸν περιούσιον, ζηλωτὴν καλῶν ἔργων",
    "translit": "hos edōken heauton hyper hēmōn, hina lytrōsētai hēmas apo pasēs anomias kai katharisē heautō laon periousion, zēlōtēn kalōn ergōn",
    "interlinear": [
      {
        "greek": "ὃς ἔδωκεν ἑαυτὸν",
        "translit": "hos edōken heauton",
        "gloss": "quien se dio a sí mismo",
        "parse": "pronombre relativo + aoristo + acusativo reflexivo (didōmi)"
      },
      {
        "greek": "ὑπὲρ ἡμῶν",
        "translit": "hyper hēmōn",
        "gloss": "por nosotros",
        "parse": "preposición + genitivo (hyper = en lugar de, a favor de)"
      },
      {
        "greek": "ἵνα λυτρώσηται ἡμᾶς",
        "translit": "hina lytrōsētai hēmas",
        "gloss": "para redimirnos",
        "parse": "conjunción + aoristo subjuntivo medio + acusativo (lytroō = rescatar pagando precio)"
      },
      {
        "greek": "ἀπὸ πάσης ἀνομίας",
        "translit": "apo pasēs anomias",
        "gloss": "de toda iniquidad",
        "parse": "preposición + genitivo + genitivo (anomia = sin ley, iniquidad)"
      },
      {
        "greek": "καὶ καθαρίσῃ ἑαυτῷ",
        "translit": "kai katharisē heautō",
        "gloss": "y purificar para sí",
        "parse": "conjunción + aoristo subjuntivo + dativo reflexivo (katharizō = purificar)"
      },
      {
        "greek": "λαὸν περιούσιον",
        "translit": "laon periousion",
        "gloss": "pueblo propio",
        "parse": "acusativo + acusativo (periousios = posesión especial, hapax NT)"
      },
      {
        "greek": "ζηλωτὴν καλῶν ἔργων",
        "translit": "zēlōtēn kalōn ergōn",
        "gloss": "celoso de buenas obras",
        "parse": "acusativo + genitivo + genitivo (zēlōtēs = celador)"
      }
    ],
    "note": "'Edōken heauton' (se dio a sí mismo) repite el lenguaje vicario de Gá 1:4 y Ef 5:25. 'Lytroō' evoca el rescate pagando precio (lytron). 'Laon periousion' (pueblo de posesión especial) es hapax neotestamentario que cita la LXX de Ex 19:5; Dt 7:6; 14:2. La elección se destina a la santidad: el pueblo redimido es purificado para ser celoso de buenas obras. La cristología vicaria produce ética misionera."
  },
  "tit-3:4": {
    "greek": "ὅτε δὲ ἡ χρηστότης καὶ ἡ φιλανθρωπία ἐπεφάνη τοῦ σωτῆρος ἡμῶν θεοῦ",
    "translit": "hote de hē chrēstotēs kai hē philanthrōpia ephephanē tou sōtēros hēmōn theou",
    "interlinear": [
      {
        "greek": "ὅτε δὲ",
        "translit": "hote de",
        "gloss": "pero cuando",
        "parse": "adverbio + conjunción"
      },
      {
        "greek": "ἡ χρηστότης",
        "translit": "hē chrēstotēs",
        "gloss": "la bondad",
        "parse": "artículo + nominativo (chrēstotēs = benignidad)"
      },
      {
        "greek": "καὶ ἡ φιλανθρωπία",
        "translit": "kai hē philanthrōpia",
        "gloss": "y el amor a los hombres",
        "parse": "conjunción + artículo + nominativo (philanthrōpia = filantropía, hapax en Pastorales)"
      },
      {
        "greek": "ἐπεφάνη",
        "translit": "ephephanē",
        "gloss": "se manifestó",
        "parse": "aoristo indicativo pasivo (epiphainō)"
      },
      {
        "greek": "τοῦ σωτῆρος ἡμῶν θεοῦ",
        "translit": "tou sōtēros hēmōn theou",
        "gloss": "de nuestro Salvador Dios",
        "parse": "genitivo + genitivo + genitivo"
      }
    ],
    "note": "La dupla 'chrēstotēs kai philanthrōpia' es inusual en Pablo. 'Philanthrōpia' era término del griego clásico para la benevolencia divina hacia la humanidad. El verbo 'ephephanē' (mismo de 2:11) unifica la epifanía de la gracia (encarnación) y la epifanía de la bondad (cruz). El título 'sōtēros hēmōn theou' aplica al Padre el mismo término que 1:4 aplica a Cristo y 3:6 retoma. La economía trinitaria se despliega: el Padre es la fuente, el Hijo el mediador, el Espíritu el don derramado."
  },
  "tit-3:5": {
    "greek": "οὐκ ἐξ ἔργων τῶν ἐν δικαιοσύνῃ ἃ ἐποιήσαμεν ἡμεῖς, ἀλλὰ κατὰ τὸ αὐτοῦ ἔλεος ἔσωσεν ἡμᾶς διὰ λουτροῦ παλιγγενεσίας καὶ ἀνακαινώσεως πνεύματος ἁγίου",
    "translit": "ouk ex ergōn tōn en dikaiosynē ha epoiēsamen hēmeis, alla kata to autou eleos esōsen hēmas dia loutrou palingenesias kai anakainōseōs pneumatos hagiou",
    "interlinear": [
      {
        "greek": "οὐκ ἐξ ἔργων",
        "translit": "ouk ex ergōn",
        "gloss": "no por obras",
        "parse": "negación + preposición + genitivo"
      },
      {
        "greek": "τῶν ἐν δικαιοσύνῃ",
        "translit": "tōn en dikaiosynē",
        "gloss": "las (hechas) en justicia",
        "parse": "genitivo + preposición + dativo (dikaiosynē)"
      },
      {
        "greek": "ἃ ἐποιήσαμεν ἡμεῖς",
        "translit": "ha epoiēsamen hēmeis",
        "gloss": "que nosotros hicimos",
        "parse": "acusativo relativo + aoristo + nominativo"
      },
      {
        "greek": "ἀλλὰ κατὰ τὸ αὐτοῦ ἔλεος",
        "translit": "alla kata to autou eleos",
        "gloss": "sino según su misericordia",
        "parse": "conjunción + preposición + acusativo + genitivo + acusativo (eleos)"
      },
      {
        "greek": "ἔσωσεν ἡμᾶς",
        "translit": "esōsen hēmas",
        "gloss": "nos salvó",
        "parse": "aoristo indicativo + acusativo (sōzō)"
      },
      {
        "greek": "διὰ λουτροῦ παλιγγενεσίας",
        "translit": "dia loutrou palingenesias",
        "gloss": "por el lavamiento de regeneración",
        "parse": "preposición + genitivo + genitivo (loutron = baño, palingenesia = nuevo nacimiento)"
      },
      {
        "greek": "καὶ ἀνακαινώσεως",
        "translit": "kai anakainōseōs",
        "gloss": "y (de la) renovación",
        "parse": "conjunción + genitivo (anakainōsis = renovación, hapax en Pastorales)"
      },
      {
        "greek": "πνεύματος ἁγίου",
        "translit": "pneumatos hagiou",
        "gloss": "del Espíritu Santo",
        "parse": "genitivo + genitivo"
      }
    ],
    "note": "Versículo soteriológico capital de las Pastorales. 'Ouk ex ergōn' (no por obras) es la afirmación paulina clásica (Ef 2:9; Ro 3:27). 'Loutron palingenesias' (lavamiento de regeneración) tiene trasfondo en Ez 36:25-27 (aspersión de agua + corazón nuevo + Espíritu). El bautismo es signo visible del lavamiento interior obrado por el Espíritu. 'Anakainōsis' es proceso continuo: el Espíritu obra tanto la regeneración punctiliar como la renovación procesual. La gracia es enteramente don."
  },
  "tit-3:7": {
    "greek": "ἵνα δικαιωθέντες τῇ ἐκείνου χάριτι κληρονόμοι γενώμεθα κατʼ ἐλπίδα ζωῆς αἰωνίου",
    "translit": "hina dikaiōthentes tē ekeinou chariti klēronomoi genōmetha kat' elpida zōēs aiōniou",
    "interlinear": [
      {
        "greek": "ἵνα δικαιωθέντες",
        "translit": "hina dikaiōthentes",
        "gloss": "para que justificados",
        "parse": "conjunción + aoristo participio pasivo nominativo (dikaioō = declarar justo)"
      },
      {
        "greek": "τῇ ἐκείνου χάριτι",
        "translit": "tē ekeinou chariti",
        "gloss": "por su gracia",
        "parse": "dativo + genitivo + dativo (charis)"
      },
      {
        "greek": "κληρονόμοι γενώμεθα",
        "translit": "klēronomoi genōmetha",
        "gloss": "seamos herederos",
        "parse": "nominativo + aoristo subjuntivo medio (ginomai + klēronomos)"
      },
      {
        "greek": "κατʼ ἐλπίδα",
        "translit": "kat' elpida",
        "gloss": "conforme a (la) esperanza",
        "parse": "preposición + acusativo (elpis)"
      },
      {
        "greek": "ζωῆς αἰωνίου",
        "translit": "zōēs aiōniou",
        "gloss": "de vida eterna",
        "parse": "genitivo + genitivo"
      }
    ],
    "note": "El bloque soteriológico (3:4-7) culmina con la triple cadena: justificación - herencia - esperanza de vida eterna. 'Dikaiōthentes' (aoristo pasivo) subraya la declaración forense de Dios: el cretense antes aborrecible es declarado justo. 'Klēronomos' evoca la herencia familiar, ahora de la vida eterna. La clausura circular es notable: la carta abrió con 'esperanza de vida eterna' (1:2) y aquí la repite, encuadrando todo el escrito."
  },
  "tit-3:8": {
    "greek": "πιστὸς ὁ λόγος, καὶ περὶ τούτων βούλομαί σε διαβεβαιοῦσθαι, ἵνα φροντίζωσιν καλῶν ἔργων προϊστάμενοι οἱ πεπιστευκότες θεῷ",
    "translit": "pistos ho logos, kai peri toutōn boulomai se diabebaiousthai, hina phrontizōsin kalōn ergōn proistamenoi hoi pepisteukotes theō",
    "interlinear": [
      {
        "greek": "πιστὸς ὁ λόγος",
        "translit": "pistos ho logos",
        "gloss": "fiel (es) la palabra",
        "parse": "nominativo + artículo + nominativo"
      },
      {
        "greek": "καὶ περὶ τούτων",
        "translit": "kai peri toutōn",
        "gloss": "y acerca de estas cosas",
        "parse": "conjunción + preposición + genitivo"
      },
      {
        "greek": "βούλομαί σε διαβεβαιοῦσθαι",
        "translit": "boulomai se diabebaiousthai",
        "gloss": "quiero que insistas con firmeza",
        "parse": "presente indicativo + acusativo + infinitivo presente (diabebaioumai = afirmar confiadamente)"
      },
      {
        "greek": "ἵνα φροντίζωσιν",
        "translit": "hina phrontizōsin",
        "gloss": "para que procuren",
        "parse": "conjunción + presente subjuntivo (phrontizō = pensar en, cuidar)"
      },
      {
        "greek": "καλῶν ἔργων",
        "translit": "kalōn ergōn",
        "gloss": "(en) buenas obras",
        "parse": "genitivo + genitivo"
      },
      {
        "greek": "προϊστάμενοι",
        "translit": "proistamenoi",
        "gloss": "ocupándose",
        "parse": "participio presente medio nominativo (proistēmi = presidir, cuidar)"
      },
      {
        "greek": "οἱ πεπιστευκότες θεῷ",
        "translit": "hoi pepisteukotes theō",
        "gloss": "los que han creído en Dios",
        "parse": "artículo + participio perfecto activo + dativo"
      }
    ],
    "note": "La fórmula 'pistos ho logos' introduce un núcleo dogmático en las Pastorales (1 Ti 1:15; 3:1; 4:9; 2 Ti 2:11; Tit 3:8). Aquí se refiere al bloque trinitario de 3:4-7. El verbo 'diabebaiousthai' (afirmar confiadamente) es intensivo: el pastor debe insistir. El propósito (hina) es práctico: los creyentes 'phrontizōsin' (cuiden de) buenas obras. La doctrina se encarna en ética. La fe sin obras es doctrina muerta."
  }
};

const ADDITIONAL_COMMENTS = {
  "q1": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall observa que el saludo de Tito es el más teológicamente denso de las Pastorales: condensa fe, conocimiento, verdad, piedad y esperanza en cuatro versículos. La cadena es epistemológica y existencial a la vez: la verdad se conoce para vivirse piadosamente, y esta piedad se ordena a la esperanza de la vida eterna. Pablo se inscribe en la línea de los siervos proféticos del AT."
    },
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce subraya que 'doulos theou' (siervo de Dios) precede a 'apostolos' (apóstol): la servidumbre funda el envío. La fórmula triádica 'gracia, misericordia y paz' enlaza la bendición sacerdotal de Números 6 con la liturgia cristiana. La 'común fe' (koinē pistis) rompe la distinción judío/gentil ratificada en el concilio de Jerusalén (Gá 2:1-3)."
    }
  ],
  "q2": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight nota que 'doulos theou' es título del AT aplicado a Moisés (Dt 34:5), David (Sal 89:3) y los profetas (Am 3:7). Pablo se inscribe en la línea de los mediadores del pacto. Sólo después añade 'apóstol de Jesucristo'. El orden invierte el prestigio: la servidumbre precede al envío. Ex 14:31 funda la categoría: Israel creyó a Dios y a su siervo Moisés."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Tito",
      "text": "Crisóstomo comenta que el siervo no busca gloria propia sino la del Señor. El apóstol se llama siervo antes que enviado: la humildad es condición del ministerio. Romanos 1:1 usa la misma fórmula. La cadena siervo-apóstol funda la autoridad pastoral en la entrega total al Señor."
    }
  ],
  "q3": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner subraya que 'alētheia kat' eusebeian' es el sello epistemológico de las Pastorales: la verdad se mide por la vida piadosa que produce. La gnosis sin eusebeia es falsa gnosis. Proverbios 1:7 ya ataba sabiduría y temor del Señor. Pablo radicaliza la unión frente a los falsos maestros que profesan conocer sin vivir."
    },
    {
      "author": "Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)",
      "text": "Oden lee la cadena fe→conocimiento→verdad→piedad como orden sacramental: la fe acoge, el conocimiento profundiza, la verdad conforma, la piedad manifesta. La teología pastoral no es gnosis especulativa sino reconocimiento transformador. La 'epignōsis' es encuentro que cambia la vida, no información que enorgullece."
    }
  ],
  "q4": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya que el apostolado se ejerce 'en la esperanza de la vida eterna'. Daniel 12 es el primer texto claro del AT sobre la resurrección corporal. 1 Juan 2:25 la confirma como promesa. La esperanza no es opinión optimista sino ancla teológica que sostiene el ministerio en medio de la mentira cretense."
    },
    {
      "author": "Síntesis basada en N.T. Wright · The Resurrection of the Son of God",
      "text": "Wright lee 'elpis zōēs aiōniou' como esperanza corporal y cósmica, no evasión platónica. La vida eterna del AT (Dn 12) es resurrección corporal; en Cristo ya es realidad inaugurada (Jn 5:24-29). La esperanza pastoral no es consuelo privado sino confianza pública en el Dios que resucita."
    }
  ],
  "q5": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce analiza 'apseudēs theos' (hapax NT) como cita directa de Nm 23:19, palabra de Balaam. En contexto cretense de mentira proverbial (Epiménides, citado en 1:12), el contraste ontológico es decisivo. Hebreos 6:17-18 ratifica con doble inmutabilidad: palabra y juramento. La fidelidad divina funda toda esperanza pastoral."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck fundamenta el pacto de gracia en el carácter inmutable de Dios. Números 23:19 es texto base: 'Dios no es hombre para que mienta'. La fidelidad divina no es debilidad ante el pecado sino constancia en la alianza. El apóstata pierde los beneficios del pacto pero no anula el pacto mismo. La esperanza pastoral descansa en el ser de Dios."
    }
  ],
  "q6": [
    {
      "author": "Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)",
      "text": "Fee subraya que la promesa 'antes de los siglos' (pro chronōn aiōniōn) funda el pacto eterno. La revelación acontece 'a su debido tiempo' (kairois idiois): el kairós divino rige la historia. La predicación apostólica es manifestación temporal del designio eterno. La eternidad irrumpe por el kerigma."
    },
    {
      "author": "Síntesis basada en Michael Horton · The Christian Faith",
      "text": "Horton ve aquí el pacto de redención intra-trinitario: el Padre elige, el Hijo redime, el Espíritu aplica. La gracia fue dada 'en Cristo Jesús' antes de los siglos. La vocación de Tito se ancla en un decreto eterno de amor, no en mérito temporal. 2 Timoteo 1:9 articula el mismo misterio."
    }
  ],
  "q7": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre Tito",
      "text": "Crisóstomo subraya que Pablo no se gloría de la predicación: la recibe como 'mandato' (epitagē) divino. El kerigma no es invención apostólica sino palabra confiada. La comisión evoca al heraldo de Is 52 y al comisionado de 1 Co 9. La manifestación de la palabra eterna acontece en la predicación histórica."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener observa que 'epitagē' era término del lenguaje imperial romano: orden del emperador. Pablo se concibe como heraldo del Salvador, no como predicador autónomo. El 'kairos idios' es el tiempo propio de Dios, no el cronos calendárico. La predicación es acto de obediencia, no de creatividad."
    }
  ],
  "q8": [
    {
      "author": "Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)",
      "text": "Oden lee 'gnēsios teknon koinē pistei' como ruptura radical: la 'común fe' rompe la distinción judío/gentil. Tito, gentil incircunciso (Gá 2:1-3), es hijo legítimo sin torah ceremonial. La paternidad apostólica se funda en la fe compartida, no en la etnia. La iglesia es familia por bautismo, no por sangre."
    },
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington nota que 'gnēsios' (genuino, legítimo) era término del derecho familiar grecorromano: hijo reconocido con plenos derechos. Tito no es hijo adoptivo de segundo rango sino heredero pleno. La 'koinē pistis' es la fe común que iguala a judío y gentil en la mesa del Padre. Gálatas 2 selló este principio en Jerusalén."
    }
  ],
  "q9": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener ubica Creta como isla grande con ciudades autónomas (Cnosos, Gortina) y tradición mitológica de mentira (Epiménides). Pablo delega en Tito la 'corrección' (epidiorthōsē, hapax NT) de las fallas estructurales. La misión se institucionaliza sin clericalizarse. Hch 14:23 provee el modelo apostólico."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · New Testament History",
      "text": "Bruce observa que Creta tenía fuerte población judía desde el s. II a.C. y que el evangelio llegó probablemente en Pentecostés (Hch 2:11). Pablo no había completado la estructuración de las iglesias. Tito hereda una obra misionera joven que requiere orden. El 'epidiorthoō' implica ajuste fino, no fundación desde cero."
    }
  ],
  "q10": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee 'kata polin presbyterous' como estrategia misionera descentralizada: cada ciudad-iglesia tiene su propio presbiterio. El modelo del Éxodo 18 (Jetro) se reactualiza: varones probados, temerosos de Dios, sin codicia. Hechos 20 muestra el presbiterio efesio. La pluralidad pastoral custodia contra el monocentralismo carismático."
    },
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight subraya que el verbo 'kathistēmi' (establecer) evoca la ordenación. No hay ordenación sin requisitos (1:6-9), pero tampoco hay requisitos sin ordenación: el carisma requiere reconocimiento comunitario. La pluralidad de ancianos por ciudad es criterio pastoral, no opción organizativa. El presbiterio refleja la pluralidad del Padre, Hijo y Espíritu."
    }
  ],
  "q11": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight analiza 'anegklētos' (irreprensible) como apertura de toda la lista: no significa sin pecado sino sin cargo formal pendiente. 'Mias gynaikos anēr' prohíbe poligamia, concubinato y segundas nupcias frívolas tras divorcio. La fidelidad conyugal es el primer indicador de aptitud pastoral. El paralelo con 1 Ti 3:2 muestra el criterio común."
    },
    {
      "author": "Síntesis basada en John Piper · Brothers, We Are Not Professionals",
      "text": "Piper insiste en que 'mias gynaikos anēr' no es requisito de perfección conyugal sino de fidelidad exclusiva. El pastor es 'hombre de una mujer' por compromiso singular. La casa es semillero del presbiterio: quien no pastorea a su mujer no pastorea a la iglesia. El hogar pastoral es parroquia primaria."
    }
  ],
  "q12": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall lee 'episkopos' como 'oikonomos theou' (mayordomo de Dios). El mayordomo no es dueño sino administrador fiduciario. Elisaquim en Is 22 prefigura el oficio. 1 Co 4:1-2 funda el criterio: fidelidad, no creatividad. Las cinco prohibiciones y seis virtudes delatan los vicios típicos del poder clerical."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales",
      "text": "Calvino comenta que los cinco vicios enumerados son los pecados típicos del poder clerical: soberbia (authadēs), ira (orgilos), vino (paroinos), pendencia (plektēs), codicia (aischrokerdēs). Cada uno corrompe el oficio de modo específico. Proverbios 16:18 advierte que la soberbia precede la caída pastoral."
    }
  ],
  "q13": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner subraya el verbo 'antechō' (asirse firme): implica agarre activo, no memorización pasiva. La palabra es 'pistos' (fiel) porque viene de Dios, no de hombres. El oficio pastoral tiene doble dirección: 'parakalein' (exhortar) y 'elenchein' (convencer). La fidelidad al depósito es condición del oficio."
    },
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer ve en el 'antechomenos' la fidelidad transmisiva: el pastor no es autor del mensaje sino guardián. La 'palabra fiel' es el depósito apostólico que se retiene, no se inventa. 2 Ti 1:13-14 sella el oficio: retén la forma de las sanas palabras, guarda el buen depósito. La ortodoxia es custodia agradecida, no creatividad orgullosa."
    }
  ],
  "q14": [
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)",
      "text": "Johnson lee 'malista hoi ek tēs peritomēs' como referencia a judaizantes que importan el error del concilio de Hch 15. La 'ganancia deshonesta' revela móvil económico. La boca se tapa (epistomizein) con autoridad pastoral, no con censura civil. Casas enteras son trastornadas por la enseñanza lucrativa."
    },
    {
      "author": "Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)",
      "text": "Guthrie nota que 'epistomizein' (tapar la boca) es verbo fuerte: la autoridad pastoral no tolera la herejía destructiva. La 'ganancia deshonesta' (aischros kerdos) era tentación permanente del clero itinerante. Jeremías 23:16 ya denunciaba a los profetas que hablaban visión de su propio corazón. La casa trastornada es síntoma de la herejía que prospera."
    }
  ],
  "q15": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener identifica el 'propio profeta' con Epiménides de Creta (s. VI a.C.), poeta cuya tetralogía 'Kreta' decía que Zeus era 'tumba' de los cretenses. Pablo cita a un pagano como testimonio profético, similar a su cita de Arato en Hch 17:28. La reprensión 'dura' (apōmōs) busca 'sanidad en la fe'."
    },
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce lee 'panta kathara tois katharois' como eco de Jesús (Mc 7) y paralelo a Ro 14:20. La pureza es ontológico-moral, no ceremonial. Los falsos profesan conocer a Dios pero lo niegan con hechos: gnosis sin eusebeia. La conciencia cauterizada (miainomenē) repite el diagnóstico de 1 Ti 4:2."
    }
  ],
  "q16": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall lee el 'su de' (pero tú) como antítesis a los falsos maestros (1:10-16). La 'hygiainousa didaskalia' es metáfora médica: la ortodoxia sana, la herejía enferma. La ortodoxia se mide por la salud ética que produce. Tito debe hablar 'lo que conviene', no lo que impresiona."
    },
    {
      "author": "Síntesis basada en Kevin Vanhoozer · The Drama of Doctrine",
      "text": "Vanhoozer lee la sana doctrina como guión del drama de la redención. La herejía improvisa; la ortodoxia obedece. La 'hygiainousa' no es elegancia especulativa sino salud que se verifica en la conducta. Tito es actor principal en el drama cretense: su palabra sana produce una iglesia sana."
    }
  ],
  "q17": [
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen nota que los 'presbytai' aquí son varones de edad, no oficiales. La sobriedad (nēphalios), seriedad (semnotēs) y prudencia (sōphrōn) son virtudes de madurez. Levítico 19 ordena honrar las canas; 1 Pedro 5 pide sumisión. La iglesia se edifica sobre la sabiduría de los ancianos piadosos."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee la triple 'sananza' (hygiainontes en pistei, agapē, hypomonē) como triada pastoral. La fe mira a Dios, el amor al prójimo, la paciencia al sufrimiento. 1 Co 13:13 canoniza la triada; Pr 16:31 corona la vejez piadosa. El anciano sano es el creyente que no se endurece con los años."
    }
  ],
  "q18": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner subraya 'hieroprepeis' (reverentes en su porte): el adjetivo evoca lo sagrado (hierón). El cuerpo vestido es liturgia. Proverbios 31 alaba a la mujer que teme al Señor; 1 Ti 2 conecta el atuendo con las buenas obras. La reverencia no es puritanismo sino estética bautismal."
    },
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott destaca el hapax 'kalodidaskalos' (maestra del bien): las ancianas enseñan lo bello-bueno (kalos). La pedagogía femenina de la fe aparece en Loida y Eunice (2 Ti 1:5). El oficio no es magisterio formal sino transmisión doméstica. La mujer sabia de Pr 31:26 abre su boca con sabiduría."
    }
  ],
  "q19": [
    {
      "author": "Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)",
      "text": "Barclay observa la paradoja: hay que 'enseñar a amar' (philandreōn, philoteknous) al marido y a los hijos. El amor conyugal y maternal no es sólo instinto: requiere pedagogía. Génesis 2 funda la una-carne; Efesios 5 lo eleva a tipo Cristo-iglesia. Las ancianas son maestras del amor doméstico."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee la maternidad pedagogizada como oficio sagrado. El amor maternal no es biología sino disciplina. Proverbios 22:6 instruye; 2 Ti 3:15 muestra el fruto en Timoteo, educado desde la niñez. La madre cristiana es primera catequista. La casa es parroquia donde se aprende a amar."
    }
  ],
  "q20": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall subraya el criterio evangelístico: la conducta doméstica afecta la recepción del evangelio. La 'blasfemia' (blasphēmeitai) a la Palabra es efecto del mal testimonio. Isaías 52:5 ya denunciaba la blasfemia causada por Israel en el exilio. La ética cristiana es apología o deshonra del Nombre."
    },
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott conecta 'para que no sea blasfemada' con 1 Ti 6:1 (esclavos) y 1 Pe 2:12 (buena conducta). La evangelización del mundo pagano depende de la conducta visible del creyente. La blasfemia no es solo verbal: la mala vida blasfema. La casa cristiana es sermón silencioso del evangelio."
    }
  ],
  "q21": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott conecta 'sé ejemplo' (seauton parechō typon) con 1 Ti 4:12 y 1 Pe 5:3. La pedagogía pastoral no es teoría sino encarnación: el pastor joven es paradigma vivo. La 'prudencia' (sōphronein) es la virtud pastoral por excelencia. La seriedad (semnotēs) no es rigidez sino gravedad lúcida."
    },
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen lee el 'typos' (ejemplo) como patrón visible. El joven Tito es modelo para los jóvenes cretenses. Pr 1:4 promete sagacidad al joven. La pedagogía pastoral no se delega en teoría: el pastor es sermon viviente. La prudencia (sōphrosynē) es la virtud matriz de las Pastorales."
    }
  ],
  "q22": [
    {
      "author": "Síntesis basada en F.F. Bruce · New Testament History",
      "text": "Bruce lee la 'palabra sana' (hygiēs logos) como discurso saludable. La palabra no es sólo contenido sino tono, oportunidad, verdad. La ortología pastoral es apologética muda. 1 Pe 2:12 promete que la buena conducta avergüenza al calumniador. El adversario queda sin munición cuando el pastor habla con integridad."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall nota que 'aphthoria' (integridad, incorrupción) es hapax NT que califica la enseñanza. La doctrina no adulterada produce palabra irreprochable. La dialéctica entre contenido (didaskalia) y discurso (logos) evita toda dicotomía entre teoría y práctica. El pastor enseña con la boca y con la vida."
    }
  ],
  "q23": [
    {
      "author": "Síntesis basada en Ben Witherington · Letters and Homilies for Hellenized Christians",
      "text": "Witherington nota que el código doméstico para esclavos no sanciona la esclavitud sino que la subvierte éticamente. El esclavo cristiano es agente moral libre: 'no defrauden' es mandato al que el esclavo tiene acceso. Efesios 6 y 1 Pedro 2 son paralelos. La sumisión no es servilismo sino lealtad cristológica."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener observa que 'mē antilegontas' (no respondones) invertía el estereotipo del esclavo astuto en la comedia grecorromana. El esclavo cristiano es contracultural: obediente sincero, no calculador. La 'pistis' (lealtad) del siervo cristiano era argumento apologético en una sociedad que despreciaba a los esclavos. Filemón es el caso de aplicación práctica."
    }
  ],
  "q24": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener subraya el verbo 'kosmeō' (adornar): el esclavo se vuelve joyero del evangelio. El kosmos es orden bello; la ética del siervo es ornamento del Nombre. La belleza salva: la doctrina se viste con la conducta del creyente. La doctrina de 'Dios nuestro Salvador' aplica al Padre el título que 1:4 da al Hijo."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales",
      "text": "Calvino comenta que el evangelio adorna al que lo adorna. La doctrina no es joya escondida sino vestido visible. El esclavo que no defrauda predica sin abrir la boca. La belleza del evangelio se manifiesta en la conducta ética del último de los creyentes. Ningún estado es demasiado bajo para adornar la doctrina."
    }
  ],
  "q25": [
    {
      "author": "Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)",
      "text": "Fee subraya 'epephanē' (aoristo pasivo de epiphainō): la gracia no es concepto sino evento histórico, la encarnación-redención. 'Sōtērios' como adjetivo subraya que la gracia es salvadora por naturaleza. 'Pasin anthrōpois' no es universalismo abstracto sino universalidad de oferta. La gracia no reconoce frontera étnica."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · Jesus and the Eyewitnesses",
      "text": "Bauckham lee la 'epiphaneia' como reapropiación del culto imperial romano: la verdadera manifestación gloriosa no es la del emperador sino la de Cristo. El verbo 'epiphainō' (brillar sobre) evoca la luz que irrumpe (Lc 1:78-79). La gracia se ha manifestado: el evento pascual es la epifanía definitiva."
    }
  ],
  "q26": [
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee 'paideuō' (educar/disciplinar) como pedagogía divina: la gracia no es mero perdón sino formación. El aoristo 'arnēsamenoi' implica ruptura decisiva con la impiedad. La triple virtud articula las tres relaciones: consigo mismo (sōphronōs), con el prójimo (dikaiōs) y con Dios (eusebōs)."
    },
    {
      "author": "Síntesis basada en John Piper · The Future of Justification",
      "text": "Piper subraya que la gracia que justifica es la misma que santifica. No hay dos gracias: una para perdonar y otra para transformar. La 'paideia' de la gracia es disciplina que libera. La ética del creyente nace de la gracia, no la complementa. Romanos 6:1-2 sella el principio: la gracia abunda porque el pecado ha muerto."
    }
  ],
  "q27": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jesus and the Eyewitnesses",
      "text": "Bauckham defiende la 'regla de Sharp': un artículo griego para dos sustantivos singulares personales del mismo caso unidos por kai indica que 'gran Dios' y 'Salvador' se refieren ambos a Jesucristo. Es uno de los textos más explícitos del NT sobre la deidad de Cristo. La 'epiphaneia' era término del culto imperial romano reapropiado."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright lee 'megalou theou kai sōtēros' como cristología densa: Cristo es el gran Dios que vuelve. La esperanza bienaventurada (makarian elpida) es la parusía visible. Daniel 7:13-14 funda la venida del hijo de hombre. La 'makarios' evoca las bienaventuranzas (Mt 5): la esperanza cristiana es bienaventuranza escatológica."
    }
  ],
  "q28": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee 'edōken heauton' (se dio a sí mismo) como lenguaje vicario que repite Gá 1:4 y Ef 5:25. 'Lytroō' evoca el rescate pagando precio (lytron). El Siervo de Is 53 prefigura la auto-entrega. La doble finalidad (redimir y purificar) articula justificación y santificación. La cruz es rescate y baño."
    },
    {
      "author": "Síntesis basada en John Stott · The Cross of Christ",
      "text": "Stott ve en 'lytrōsētai' (redimir) el lenguaje del mercado de esclavos: el precio pagado es la vida del Redentor. 'Apo pasēs anomias' (de toda iniquidad) es universal cualitativa: la redención cubre todo pecado. La purificación es complemento: el rescate no solo libera sino que limpia. La cruz es rescate y lavamiento."
    }
  ],
  "q29": [
    {
      "author": "Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)",
      "text": "Guthrie nota que 'laon periousion' (pueblo de posesión especial) es hapax neotestamentario que cita la LXX de Ex 19:5; Dt 7:6. La elección se destina a la santidad: el pueblo redimido es purificado para ser 'celoso' (zēlōtēs) de buenas obras. Los tres imperativos finales (habla, exhorta, reprende) sellan la autoridad pastoral."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays lee 'zēlōtēn kalōn ergōn' como pasión santa por el bien. El celo no es fanatismo sino entrega activa. El pueblo propio es agente ético, no espectador pasivo. Los tres imperativos (lalei, parakalei, elenche) muestran que la doctrina se proclama, se aplica y se defiende. Nadie te menosprecie: la autoridad pastoral se ejerce, no se ruega."
    }
  ],
  "q30": [
    {
      "author": "Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)",
      "text": "Oden lee el mandato civil como extensión del código doméstico. Romanos 13 y 1 Pedro 2 son paralelos. La obediencia no es absoluta (cf. Hch 5:29) sino general. El cretense cristiano no conspira contra Roma; testimonia con buena ciudadanía. La sumisión civil es prontitud para toda buena obra, no silencio cómplice."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que Creta era provincia romana con historia de piratería y revuelta. La exhortación a la sumisión civil era contracultural para cretenses con tradición de insurgencia. Pablo no sanciona el imperio sino que pastorea una iglesia que vive en él. La prontitud para toda buena obra es la ciudadanía alternativa."
    }
  ],
  "q31": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya 'praïtēs' (mansedumbre) como virtud cristológica por excelencia. Mt 11:29 muestra a Cristo manso y humilde de corazón. La mansedumbre no es debilidad sino fuerza domada. El Salmo 18:35 alaba la benevolencia de Dios. La nueva conducta del cretense imita al Cordero."
    },
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer lee 'epieikeia' (amabilidad, condescendencia) como virtud del fuerte que baja al débil. El cretense antes 'aborrecible' (3:3) ahora es amable: la conversión es postural. Filipenses 4:5 manda 'vuestra gentileza sea conocida de todos los hombres'. La amabilidad pastoral reproduce la benignidad de Dios manifestada en Cristo."
    }
  ],
  "q32": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner nota la catarsis pastoral: antes de proclamar la gracia, Pablo confiesa el abismo. La lista de siete vicios describe la patología cretense que también fue la nuestra. Romanos 3:10-12 canoniza el diagnóstico. La memoria del propio pecado desactiva la soberbia pastoral. Solo el que fue insensato puede anunciar la sabiduría."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth lee 'ēmeis ēmen' (nosotros éramos) como confesión solidaria. Pablo no señala al otro desde fuera: se incluye en la antropología del pecado. La gracia no se anuncia desde la colina de los justos sino desde el abismo compartido. El pastor que olvida su pasado aborrecible pierde la compasión del evangelio."
    }
  ],
  "q33": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce analiza la dupla 'chrēstotēs kai philanthrōpia'. 'Philanthrōpia' era término del griego clásico para la benevolencia divina, hapax en Pastorales. El verbo 'ephephanē' (mismo de 2:11) unifica la epifanía de la gracia y la epifanía de la bondad. El Salmo 145 canta la misericordia; 1 Juan 4 la explica como propiciación."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce nota que 'philanthrōpia' era virtud atribuida a dioses y emperadores buenos. Pablo la atribuye al Dios verdadero manifestado en Cristo. La filantropía divina no es sentimentalismo sino entrega vicaria. 1 Jn 4:9-10 lo explica: el amor se muestra en el Hijo enviado como propiciación. La epifanía de Cristo es la filantropía encarnada."
    }
  ],
  "q34": [
    {
      "author": "Síntesis basada en John Piper · The Future of Justification",
      "text": "Piper subraya 'ouk ex ergōn' como afirmación paulina clásica (Ef 2:9; Ro 3:27). La salvación es por misericordia (eleos), no por mérito. La gracia precede, produce y perfecciona la fe. Toda jactancia queda excluida. El cretense antes aborrecible es salvado enteramente por don, no por transacción."
    },
    {
      "author": "Síntesis basada en Thomas Schreiner · New Testament Theology",
      "text": "Schreiner lee 'ouk ex ergōn tōn en dikaiosynē' como exclusión de toda justicia previa. Las obras que el creyente pudo hacer antes de la gracia no son mérito sino deuda. La misericordia (eleos) es la fuente, no el premio. Romanos 9:16 sella el principio: no depende del que quiere ni del que corre, sino de Dios que tiene misericordia."
    }
  ],
  "q35": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight lee 'loutrou palingenesias' a la luz de Ez 36:25-27 (aspersión de agua + corazón nuevo + Espíritu). El bautismo es signo visible del lavamiento interior obrado por el Espíritu. La regeneración es punctiliar: el nuevo nacimiento (Jn 3:5). La gracia es enteramente don, no transacción."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck articula los dos tiempos del Espíritu: la regeneración punctiliar (palingenesia) y la renovación procesual (anakainōsis). El Salmo 51 pide corazón limpio y espíritu recto. La regeneración es el nuevo nacimiento obrado por el Espíritu en el momento de la justificación. La santificación es continuación de la regeneración."
    }
  ],
  "q36": [
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck articula los dos tiempos del Espíritu: la regeneración punctiliar (palingenesia) y la renovación procesual (anakainōsis). El Salmo 51 pide corazón limpio y espíritu recto; Ro 12:2 ordena la transformación por renovación del entendimiento. El Espíritu obra ambos: hace nacer y hace crecer. La santificación es continuación de la regeneración."
    },
    {
      "author": "Síntesis basada en John Owen · The Holy Spirit",
      "text": "Owen ve en 'anakainōsis' la obra progresiva del Espíritu que renueva la imagen de Dios en el creyente. La regeneración es punctiliar; la renovación es procesual. Ambas son obra del mismo Espíritu. 2 Corintios 4:16 articula el paralelo: aunque nuestro hombre exterior se va desgastando, el interior se renueva de día en día."
    }
  ],
  "q37": [
    {
      "author": "Síntesis basada en Gordon Fee · God's Empowering Presence",
      "text": "Fee lee el 'derramar abundantemente' (ekcheō) como cumplimiento de Jl 2:28 (Pentecostés, Hch 2:33). El Espíritu no se dosifica: se da ricamente. El Padre es la fuente (3:5), el Hijo el mediador (3:6), el Espíritu el don derramado. La economía trinitaria se despliega. La abundancia del don contradice toda teología del Espíritu como privilegio elitista."
    },
    {
      "author": "Síntesis basada en Michael Horton · The Christian Faith",
      "text": "Horton lee 'dià Iēsou Christou' (por Jesucristo) como mediación cristológica del don del Espíritu. El Hijo recibe del Padre y derrama sobre los suyos (Jn 14:26; 15:26; Hch 2:33). La pentecostalización de la iglesia es obra del Cristo exaltado. La abundancia indica plenitud escatológica: no hay medio Espíritu, solo don pleno."
    }
  ],
  "q38": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall nota la clausura circular: la carta abrió 'esperanza de vida eterna' (1:2) y ahora se repite (3:7). La justificación conduce a la herencia. El Salmo 37 promete a los mansos heredar la tierra. Romanos 8 articula la filiación-herencia-coherencia. La vida eterna no es solo futura sino herencia presente del justificado."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee 'klēronomoi' (herederos) como vocablo familiar: el creyente entra en la herencia del Hijo. Romanos 8:16-17 articula la lógica: si hijos, también herederos, coherederos con Cristo. La herencia no es mérito sino derecho de familia. La vida eterna es posesión presente (ya) y consumación futura (todavía)."
    }
  ],
  "q39": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight analiza 'pistos ho logos' como fórmula que introduce un núcleo dogmático en las Pastorales (1 Ti 1:15; 3:1; 4:9; 2 Ti 2:11; Tit 3:8). Aquí se refiere al bloque trinitario de 3:4-7. El verbo 'diabebaiousthai' (afirmar confiadamente) es intensivo. La doctrina se encarna en buenas obras."
    },
    {
      "author": "Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)",
      "text": "Guthrie nota que 'palabra fiel' ocurre cinco veces en las Pastorales como sello de confianza apostólica. Cada vez introduce un núcleo dogmático: el evangelio del Salvador (1 Ti 1:15), el oficio episcopal (1 Ti 3:1), la piedad (1 Ti 4:9), el himno bautismal (2 Ti 2:11), la soteriología trinitaria (Tit 3:8). La fidelidad depende del origen divino."
    }
  ],
  "q40": [
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer lee 'phrontizō' (cuidar, ocuparse) como término intensivo: las buenas obras no son opcionales sino tarea prioritaria del creyente. Efesios 2:10 funda la secuencia: salvados por gracia, creados para buenas obras. La fe sin obras es doctrina muerta. La insistencia pastoral se dirige a que los creyentes 'procuren' habitualmente."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays ve en 'proistamenoi' (presidir, cuidar) la diligencia activa del creyente. Las buenas obras no son ocurrencias sino ocupación. La ética cristiana es proactive, no reactiva. Santiago 2 sella: la fe sin obras está muerta. El creyente que solo evita el mal no cumple: debe ocuparse del bien. La gracia produce diligencia, no pereza."
    }
  ],
  "q41": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener observa que 'hairetikos' (hapax NT) era término del partido filosófico; en el NT es facción destructiva (1 Co 11:19; Gá 5:20). La disciplina eclesial es gradual: dos amonestaciones y luego exclusión. Mt 18:15-17 funda el protocolo. La disciplina busca el arrepentimiento, no la venganza. El hereje 'se condena por su propio juicio'."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales",
      "text": "Calvino comenta que la exclusión del hereje tras dos amonestaciones evita la proliferación del mal. La paciencia pastoral no es tolerancia infinita. El verbo 'paraiteou' (evitar) aplica a las cuestiones necias; 'apostētō' (aléjate) aplica al hereje impenitente. La disciplina es medicinal, no punitiva: busca despertar al que se ha endurecido."
    }
  ],
  "q42": [
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen nota el lazo entre misión y ética: el envío de Zenas y Apolos es ocasión pedagógica. 'Aprendan los nuestros' (manthanetōsan) implica que las buenas obras se aprenden practicándolas. Gálatas 6:9-10 manda no cansarse de hacer el bien. Santiago 2 vincula fe y obras. El creyente sin fruto es contradicción."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee 'manthanetōsan' (aprendan) como pedagogía práctica. Las buenas obras se aprenden haciéndolas, no teorizándolas. El fruto es consecuencia de la savia (Jn 15:5). Zenas y Apolos no son solo mensajeros sino occasion de aprendizaje práctico. La iglesia que cuida a sus misioneros aprende a cuidar al prójimo."
    }
  ],
  "q43": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall lee el núcleo del pacto como fundamento ontológico de toda la carta. 'Apseudēs theos' cita Nm 23:19; en contexto cretense de mentira proverbial, el contraste ontológico es decisivo. La promesa 'antes de los siglos' se manifestó 'a su debido tiempo' por el kerigma. La fidelidad divina funda la esperanza pastoral."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth ve en la 'promesa antes de los siglos' el pacto de redención intra-trinitario. La iniciativa es de Dios: El prometió, manifestó, encomendó. El apostolado es respuesta a un acto divino anterior. Hebreos 6 ratifica con doble inmutabilidad: palabra y juramento. La esperanza pastoral no es optimismo sino certeza fundada en el ser de Dios."
    }
  ],
  "q44": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight subraya que 'presbyteros' y 'episkopos' designan el mismo oficio en las Pastorales. La doble lista de vicios y virtudes no es casuística sino diagnóstico de los pecados típicos del poder clerical. El obispo es mayordomo (oikonomos), no dueño. La retención de la palabra fiel capacita para exhortar y convencer."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener observa que el modelo del Éxodo 18 (Jetro) estructura el presbiterio: varones probados, temerosos de Dios, sin codicia. Hechos 14:23 y 20:17 muestran la práctica apostólica. La pluralidad pastoral por ciudad custodia contra el monocentralismo carismático. El oficio es de servicio, no de dominio (1 Pe 5:3)."
    }
  ],
  "q45": [
    {
      "author": "Síntesis basada en Richard Bauckham · Jesus and the Eyewitnesses",
      "text": "Bauckham lee el núcleo cristológico (2:11-14) como condensación máxima: la gracia se manifestó (encarnación), Cristo es gran Dios y Salvador (deidad), se dio a sí mismo (expiación), para redimir y purificar (justificación y santificación), pueblo propio (elección), celoso de buenas obras (ética). Cuatro versículos que articulan todo el evangelio."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright ve en 2:11-14 una cristología narrativa densa. La epifanía (epephanē) recapitula encarnación, ministerio, cruz y parusía. La 'regla de Sharp' (2:13) declara la deidad explícita de Cristo. 'Edōken heauton' (se dio a sí mismo) repite Gá 1:4 y Ef 5:25. El párrafo es credo cristológico comprimido: Cristo es Dios, Salvador, Redentor y Señor de la ética."
    }
  ],
  "q46": [
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee el núcleo soteriológico (3:4-7) como despliegue de la economía trinitaria: el Padre fuente (v.4-5), el Espíritu agente (v.5-6), el Hijo mediador (v.6). 'No por obras' excluye toda jactancia. 'Lavamiento de regeneración' cita Ez 36:25-27. La cadena se cierra con justificación-herencia-esperanza de vida eterna."
    },
    {
      "author": "Síntesis basada en John Owen · The Holy Spirit",
      "text": "Owen ve en 3:4-7 la obra del Espíritu como agente de la salvación trinitaria. La regeneración (palingenesia) es punctiliar; la renovación (anakainōsis) es procesual. El derramamiento abundantemente cumple Jl 2:28. La soteriología es enteramente don: el Padre quiere, el Hijo media, el Espíritu aplica. No hay mérito humano en la cadena."
    }
  ],
  "q47": [
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer lee el núcleo ético como inseparabilidad fe-obras. 'Kala erga' aparece 8 veces en Tito: las buenas obras son el fruto esperado de la justificación. La palabra fiel (3:8) introduce el mandato: 'procuren ocuparse'. El aprendizaje es práctico (3:14). Efesios 2:10 funda la secuencia. Santiago 2 sella: fe sin obras está muerta."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays ve en la recurrencia de 'kala erga' (buenas obras) la marca pastoral de Tito. La gracia no solo perdona: produce. La 'palabra fiel' (3:8) ordena insistir para que los creyentes procuren obras. El aprendizaje (3:14) es práctico: el creyente se ejercita en el bien. La ética no es apéndice sino consecuencia necesaria de la gracia."
    }
  ],
  "q48": [
    {
      "author": "Síntesis basada en N.T. Wright · The Resurrection of the Son of God",
      "text": "Wright lee el núcleo escatológico como doble epifanía: la pasada (2:11) y la futura (2:13). La 'esperanza bienaventurada' (makarian elpida) es la parusía visible de Cristo. La esperanza de vida eterna (3:7) encuadra toda la carta (cf. 1:2). 1 Juan 3 conecta esperanza y purificación. La vida piadosa vive entre las dos epifanías."
    },
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya que la esperanza cristiana no es vaga sino parusíaca: aguarda la manifestación gloriosa del gran Dios y Salvador Jesucristo. La vida eterna se prometió 'antes de los siglos' (1:2) y se hereda 'conforme a la esperanza' (3:7). La ética del 'aguardando' (proschomenoi) es activa, no pasiva: el creyente espera trabajando."
    }
  ],
  "q49": [
    {
      "author": "Síntesis basada en Fred Sanders · The Triune God",
      "text": "Sanders lee el núcleo trinitario: tres 'sōtēr' (Salvador) en una operación. El Padre es la fuente (1:3; 3:4), el Hijo el mediador (1:4; 2:13; 3:6), el Espíritu el don derramado (3:5-6). Tito es uno de los textos más densos del NT sobre la economía trinitaria. La salvación no es obra solitaria del Hijo sino movimiento intra-trinitario."
    },
    {
      "author": "Síntesis basada en Michael Horton · The Christian Faith",
      "text": "Horton articula la 'obra externa' del Dios trino: el Padre envía, el Hijo encarna, el Espíritu aplica. Tito 3:4-6 condensa esta economía en una sola frase. La 'philanthrōpia' del Padre se muestra en el derramamiento del Espíritu por Cristo. La salvación es enteramente trinitaria: ni modalismo ni triteísmo, sino una operación en tres personas."
    }
  ],
  "q50": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott lee el núcleo pastoral como oficio docente encarnado. La 'sana doctrina' (2:1) se 'adorna' con la conducta (2:10): la verdad se enseña y se vive. El código doméstico (ancianos, ancianas, jóvenes, esclavos) es aplicación concreta. 1 Ti 3:15 funda la iglesia como columna y baluarte de la verdad. La pastoral de Tito une ortodoxia y ortopraxia."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · Working the Angles",
      "text": "Peterson ve en el código doméstico de Tito 2 la encarnación de la verdad en cinco audiencias: ancianos, ancianas, mujeres jóvenes, jóvenes, esclavos. La sana doctrina no es abstracta: se traduce en ética generacional. El pastor que enseña sin aplicar es hereje implícito. La enseñanza de Tito es paradigma del pastor-teólogo que es también pastor-pedagogo."
    }
  ]
};

const GLOSSARY = {
  "Siervo de Dios": "Del griego 'doulos theou'. En Tit 1:1, Pablo se presenta primero como 'siervo de Dios' (título del AT aplicado a Moisés, David y los profetas) y luego como apóstol de Jesucristo. El orden invierte el prestigio: la servidumbre precede al envío. Pablo se inscribe en la línea de los siervos proféticos que mediaron el pacto.",
  "Apóstol": "Del griego 'apostolos' (enviado). En Tit 1:1, Pablo es apóstol de Jesucristo. El apostolado no es empresa personal sino envío autorizado por el Resucitado. La fe de los escogidos y el conocimiento de la verdad conforman el contenido que el apóstol sirve.",
  "Piedad": "Del griego 'eusebeia'. En Tit 1:1, la verdad se conoce 'según la piedad'. Es la palabra clave de las Pastorales: la ortodoxia que produce ortopraxia. La 'eusebeia' no es mero ritual sino vida santa ante Dios. Su antónimo es 'asebeia' (impiedad, Tit 2:12).",
  "Sana doctrina": "Del griego 'hygiainousa didaskalia' (enseñanza saludable). En Tit 1:9; 2:1, la sana doctrina es metáfora médica: la teología que produce salud ética. La herejía enferma; la ortodoxia sana. La ortodoxia se mide por el fruto ético y pastoral, no por la elegancia especulativa.",
  "Esperanza de vida eterna": "Del griego 'elpis zōēs aiōniou'. En Tit 1:2 y 3:7, encuadra toda la carta. Daniel 12 es el primer texto claro del AT sobre la resurrección corporal; 1 Juan 2:25 la confirma como promesa. La esperanza no es opinión optimista sino ancla teológica fundada en el Dios que no miente.",
  "Dios no miente": "Del griego 'apseudēs theos' (hapax NT). En Tit 1:2, cita Nm 23:19 (palabra de Balaam sobre la fidelidad divina). En un contexto cretense de mentira proverbial (Epiménides, Tit 1:12), Pablo subraya el contraste ontológico: el Dios verdadero es veraz por naturaleza. He 6:17-18 ratifica con doble inmutabilidad.",
  "Anciano/Presbítero": "Del griego 'presbyteros'. En Tit 1:5, Tito debe establecer ancianos en cada ciudad. El presbiterio es plural por congregación. El modelo del Éxodo 18 (Jetro) se reactualiza: varones probados, temerosos de Dios, sin codicia. Hechos 20 muestra el presbiterio efesio.",
  "Obispo/Supervisor": "Del griego 'episkopos'. En Tit 1:7, el obispo es mayordomo de Dios. En las Pastorales, 'presbyteros' y 'episkopos' designan el mismo oficio. El obispo no es dueño sino administrador fiduciario de la casa. La autoridad pastoral es delegada, no originaria.",
  "Mayordomo": "Del griego 'oikonomos'. En Tit 1:7, el obispo es 'mayordomo de Dios' (oikonomos theou). El mayordomo no es dueño sino administrador. Elisaquim en Is 22 prefigura el oficio. 1 Co 4:1-2 funda el criterio: fidelidad, no creatividad. La fidelidad al depósito es condición del oficio pastoral.",
  "Irreprensible": "Del griego 'anegklētos' (sin acusación pendiente). En Tit 1:6-7, abre la lista de requisitos del obispo. No significa sin pecado sino sin cargo formal probado. La reputación pública es criterio pastoral. El paralelo con 1 Ti 3:2 muestra el criterio común de las Pastorales.",
  "Marido de una sola mujer": "Del griego 'mias gynaikos anēr'. En Tit 1:6 y 1 Ti 3:2, fórmula que prohíbe poligamia, concubinato y segundas nupcias frívolas tras divorcio. La fidelidad conyugal es el primer indicador de aptitud pastoral. La casa es semillero del presbiterio: quien no pastorea a su mujer no pastorea a la iglesia.",
  "Fábulas judaicas": "Del griego 'Ioudaikois mythois'. En Tit 1:14, Pablo reprueba las fábulas judaicas y mandamientos de hombres. Son leyendas haggádicas y halajá marginal que desplazan el centro del evangelio. La verdad según piedad es el antídoto. Cf. 1 Ti 1:4; 4:7; 2 Ti 4:4.",
  "Circuncisión": "Del griego 'peritomē'. En Tit 1:10, los falsos maestros son 'mayormente los de la circuncisión' (malista hoi ek tēs peritomēs): judaizantes que importan el error del concilio de Hch 15. La justificación por la fe excluye la circuncisión como requisito (Gá 2:1-5).",
  "Para los puros todo es puro": "Del griego 'panta kathara tois katharois'. En Tit 1:15, principio que evoca a Jesús (Mc 7) y paralelo a Ro 14:20. La pureza es ontológico-moral, no ceremonial. La gnosis sin eusebeia no limpia: corrompe más. La conciencia cauterizada ve impureza donde el puro ve creación buena.",
  "Conciencia corrompida": "Del griego 'miainomenē syneidēsis'. En Tit 1:15, la mente y la conciencia están manchadas. El perfecto 'memiantai' indica mancha consolidada. La contaminación afecta el 'nous' (razón) y la 'syneidēsis' (órgano moral). Sin regeneración, el conocimiento de Dios se pervierte en idolatría (Ro 1:21-23).",
  "Reprobado": "Del griego 'adokimos' (no probado, reprobado). En Tit 1:16, los falsos profesan conocer a Dios pero lo niegan con hechos, siendo 'adokimos' para toda buena obra. El verbo dokimazō (probar) tiene su opuesto en adokimos. Cf. 2 Ti 3:8 (Jannes y Jambres réprobos en la fe).",
  "Maestras del bien": "Del griego 'kalodidaskalos' (hapax NT). En Tit 2:3, las ancianas son 'maestras del bien'. La pedagogía femenina de la fe aparece en Loida y Eunice (2 Ti 1:5). El oficio no es magisterio formal sino transmisión doméstica. La mujer sabia de Pr 31 abre su boca con sabiduría.",
  "Sujetas a sus maridos": "Del griego 'hypotassomenas'. En Tit 2:5, la sujeción no significa inferioridad ontológica sino orden funcional dentro del hogar cristológico (Ef 5:22-24). La sujeción mutua de Ef 5:21 es el contexto. El modelo es Cristo-iglesia, no señor-vasalla.",
  "Palabra sana": "Del griego 'hygiēs logos'. En Tit 2:8, la palabra sana e irreprochable silencia al adversario. La palabra no es sólo contenido sino discurso: tono, oportunidad, verdad. La ortología pastoral es apologética muda. 1 Pe 2:12 promete que la buena conducta avergüenza al calumniador.",
  "Adornen la doctrina": "Del griego 'kosmōsōsin tēn didaskalian'. En Tit 2:10, 'adornar' (kosmeō) convierte al esclavo en joyero del evangelio. El kosmos es orden bello; la ética del siervo es ornamento del Nombre. La belleza salva: la doctrina se viste con la conducta del creyente.",
  "Gracia de Dios": "Del griego 'charis tou theou'. En Tit 2:11, la gracia se ha manifestado (epephanē). La gracia no es concepto sino evento histórico: la encarnación-redención. Jn 1:14 es el eco joánico: el Verbo habitó entre nosotros. La gracia es pedagogía divina que enseña a renunciar a la impiedad.",
  "Se manifestó": "Del griego 'epiphainō' (brillar sobre, aparecer). En Tit 2:11 y 3:4 (epephanē) y 2:13 (epiphaneia). La epifanía es aparición visible. El término reapropia el culto imperial romano: la verdadera manifestación gloriosa no es la del emperador sino la de Cristo. La vida piadosa vive entre las dos epifanías (pasada y futura).",
  "Salvación a todos los hombres": "Del griego 'sōtērios pasin anthrōpois'. En Tit 2:11, la universalidad no es universalismo abstracto sino universalidad de oferta: la gracia no reconoce frontera étnica. Is 49:6 muestra al Siervo como luz de naciones; 1 Ti 2:4 confirma la voluntad salvífica universal. La particularidad de la fe no anula la universalidad del ofrecimiento.",
  "Renunciando a la impiedad": "Del griego 'arnēsamenoi tēn asebeian'. En Tit 2:12, la gracia enseña la renuncia (aoristo: ruptura decisiva). La 'asebeia' (impiedad) es antítesis de 'eusebeia' (piedad). La gracia no sólo perdona: forma. La justificación conduce a la santificación. La fe sin obras es doctrina muerta.",
  "Esperanza bienaventurada": "Del griego 'makarian elpida'. En Tit 2:13, la esperanza bienaventurada es la parusía visible de Cristo. La 'makarios' evoca las bienaventuranzas (Mt 5). La esperanza cristiana no es vaga sino parusíaca: aguarda la manifestación gloriosa del gran Dios y Salvador Jesucristo.",
  "Gran Dios y Salvador": "Del griego 'megalou theou kai sōtēros hēmōn Iēsou Christou'. En Tit 2:13, la 'regla de Sharp' (un artículo griego para dos sustantivos singulares personales del mismo caso unidos por kai) indica que 'gran Dios' y 'Salvador' se refieren ambos a Jesucristo. Es uno de los textos más explícitos del NT sobre la deidad de Cristo.",
  "Pueblo propio": "Del griego 'laon periousion' (hapax NT). En Tit 2:14, cita la LXX de Ex 19:5; Dt 7:6; 14:2. 'Periousios' significa posesión especial, tesoro peculiar. La elección se destina a la santidad: el pueblo redimido es purificado para ser celoso de buenas obras. La cristología vicaria produce ética misionera.",
  "Celoso de buenas obras": "Del griego 'zēlōtēn kalōn ergōn'. En Tit 2:14, el pueblo propio es 'celoso' (zēlōtēs, mismo término de Hch 22:3 para el celo de Pablo por la ley). Las buenas obras no son opcionales: son el fruto de la redención. El celo aquí no es fanatismo sino pasión santa por el bien.",
  "Someteos a autoridades": "Del griego 'hypotassesthai exousiais'. En Tit 3:1, la sumisión civil remite a Ro 13:1. Pr 8:15-16 funda el gobierno en la sabiduría divina. La obediencia no es absoluta (cf. Hch 5:29) sino general. El cretense cristiano no conspira contra Roma; testimonia con buena ciudadanía.",
  "Mansedumbre": "Del griego 'praïtēs'. En Tit 3:2, virtud cristológica por excelencia. Mt 11:29 muestra a Cristo manso y humilde de corazón. La mansedumbre no es debilidad sino fuerza domada. El Salmo 18:35 alaba la benevolencia (anavah) de Dios. La nueva conducta del cretense imita al Cordero.",
  "Bondad de Dios": "Del griego 'chrēstotēs'. En Tit 3:4, junto a 'philanthrōpia' (amor a los hombres). El Sal 145:8-9 canta la misericordia divina. La bondad se manifestó en la encarnación-redención. La 'chrēstotēs' es uno de los frutos del Espíritu (Gá 5:22). Dios es bueno por naturaleza, no por cálculo.",
  "Filantropía": "Del griego 'philanthrōpia' (amor a los hombres, hapax en Pastorales). En Tit 3:4, era término del griego clásico para la benevolencia divina hacia la humanidad. La filantropía divina no es sentimentalismo sino entrega vicaria: 1 Jn 4:9-10 lo explica como propiciación. La epifanía de Cristo es la filantropía encarnada.",
  "Lavamiento de regeneración": "Del griego 'loutrou palingenesias'. En Tit 3:5, frase única en el NT. El trasfondo profético es Ez 36:25-27 (aspersión de agua limpia + corazón nuevo + Espíritu). El bautismo es signo visible del lavamiento interior obrado por el Espíritu. La regeneración es punctiliar: el nuevo nacimiento (Jn 3:5).",
  "Renovación en el Espíritu Santo": "Del griego 'anakainōseōs pneumatos hagiou'. En Tit 3:5, junto al lavamiento de regeneración. La 'anakainōsis' es proceso continuo: el Espíritu obra tanto la regeneración punctiliar como la renovación procesual. Ro 12:2 ordena la transformación por renovación del entendimiento. El Salmo 51 pide corazón limpio y espíritu recto.",
  "Justificados por gracia": "Del griego 'dikaiōthentes tē chariti'. En Tit 3:7, fórmula paulina clásica (Ro 3:24; Ef 2:8-9). La justificación es declaración forense de Dios: el cretense antes aborrecible es declarado justo. La gracia es el medio (instrumento), no el motivo meritorio. Is 53:11 prefigura al Siervo que justifica a muchos.",
  "Herederos": "Del griego 'klēronomoi'. En Tit 3:7, justificados por gracia devenimos herederos conforme a la esperanza de vida eterna. Ro 8:16-17 articula la filiación-herencia-coherencia con Cristo. La herencia no es mérito sino derecho de familia: el creyente es hijo, luego heredero. La vida eterna es herencia presente del justificado.",
  "Palabra fiel": "Del griego 'pistos ho logos'. En Tit 3:8, fórmula que introduce un núcleo dogmático en las Pastorales (1 Ti 1:15; 3:1; 4:9; 2 Ti 2:11; Tit 3:8). Aquí se refiere al bloque trinitario de 3:4-7. La fidelidad de la palabra depende de su origen divino, no de la aprobación humana. La doctrina se encarna en ética: las buenas obras son fruto de la fe.",
  "Causa divisiones (hereje)": "Del griego 'hairetikos' (hapax NT). En Tit 3:10, el hombre que causa divisiones. La 'hairesis' era partido filosófico o religioso; en el NT es facción destructiva (1 Co 11:19; Gá 5:20). La disciplina eclesial es gradual: dos amonestaciones y luego exclusión. Mt 18:15-17 funda el protocolo. La disciplina busca el arrepentimiento, no la venganza."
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
