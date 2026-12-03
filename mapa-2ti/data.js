// Datos de 2 Timoteo

const BOOK_ID = '2ti';

window.BOOK_META = {
  "book_id": "2ti",
  "book_name": "2 Timoteo",
  "book_abbr": "2 Ti",
  "testament": "NT",
  "canonical_position": 55,
  "chapters": 4,
  "author_traditional": "Pablo",
  "date_written": "ca. 66-67 d.C.",
  "place_written": "Roma (prisión)",
  "category": "iglesia",
  "clusters": 4
};

const NODES = [
  { id:'k1', x:80, y:80, cat:'iglesia', title:'Saludo apostólico final', ref:'2 Ti 1:1-2', verses:[{ref:'2 Ti 1:1-2',text:'Pablo, apóstol de Jesucristo por la voluntad de Dios, según la promesa de la vida que es en Cristo Jesús, a Timoteo, amado hijo: Gracia, misericordia y paz, de Dios Padre y de nuestro Señor Jesucristo.'},{ref:'Nm 6:24-26',text:'Jehová te bendiga, y te guarde; Jehová haga resplandecer su rostro sobre ti, y tenga de ti misericordia; Jehová alce sobre ti su rostro, y ponga en ti paz.'},{ref:'1 Ti 1:1-2',text:'Pablo, apóstol de Jesucristo por mandato de Dios nuestro Salvador, y del Señor Jesucristo, nuestra esperanza, a Timoteo, verdadero hijo en la fe: Gracia, misericordia y paz, de Dios nuestro Padre y de Cristo Jesús nuestro Señor.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'El último saludo paulino repite la fórmula triádica de 1 Timoteo pero intensifica el fundamento: aquí Pablo es apóstol "según la promesa de la vida". En prisión y cercano al martirio, subraya que su vocación no depende del éxito sino del designio eterno. La bendición sacerdotal de Números 6 reaparece cristologizada, vinculando el sacerdocio antiguo con la gracia final.'} },
  { id:'k2', x:310, y:80, cat:'esperanza', title:'Promesa de vida en Cristo', ref:'2 Ti 1:1', verses:[{ref:'2 Ti 1:1',text:'según la promesa de la vida que es en Cristo Jesús,'},{ref:'Dt 30:15-16',text:'Mira, yo he puesto delante de ti hoy la vida y el bien, el bien y la muerte, el mal; para que ames a Jehová tu Dios, para andar en sus caminos, y para guardar sus mandamientos.'},{ref:'1 Jn 2:25',text:'Y esta es la promesa que él nos hizo, la vida eterna.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'El apostolado de Pablo nace "según la promesa de la vida". No es cargo conquistado sino don prometido. La promesa abraza desde Deuteronomio ("la vida y el bien") hasta 1 Juan ("la vida eterna"). En la carta del martirio, la vida es exactamente lo que Pablo no perderá: la promesa es más fuerte que la espada.'} },
  { id:'k3', x:540, y:80, cat:'iglesia', title:'Timoteo, amado hijo', ref:'2 Ti 1:2', verses:[{ref:'2 Ti 1:2',text:'a Timoteo, amado hijo: Gracia, misericordia y paz, de Dios Padre y de nuestro Señor Jesucristo.'},{ref:'Pr 17:6',text:'Corona de los viejos son los hijos de los hijos; y la honra de los hijos, sus padres.'},{ref:'1 Co 4:17',text:'Por esto mismo os he enviado a Timoteo, que es mi hijo amado y fiel en el Señor, el cual os recordará mi proceder en Cristo.'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'En la primera carta Timoteo era "verdadero hijo en la fe"; ahora, en el testamento final, es "amado hijo". La paternidad apostólica madura hacia el afecto desnudo del despedirse. Pablo no acumula títulos: en el umbral de la muerte sólo importa la comunión familiar en Cristo.'} },
  { id:'k4', x:80, y:200, cat:'iglesia', title:'Gracias con limpia conciencia', ref:'2 Ti 1:3', verses:[{ref:'2 Ti 1:3',text:'Doy gracias a Dios, al cual sirvo desde mis mayores con limpia conciencia, de que sin cesar me acuerdo de ti en mis oraciones noche y día;'},{ref:'Sal 24:3-4',text:'¿Quién subirá al monte de Jehová? ¿Y quién estará en su lugar santo? El limpio de manos y puro de corazón; el que no ha elevado su alma a cosas vanas, ni jurado con engaño.'},{ref:'Hch 23:1',text:'Entonces Pablo, mirando fijamente al concilio, dijo: Varones hermanos, yo con toda buena conciencia he vivido delante de Dios hasta el día de hoy.'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'Pablo sirve a Dios "desde mis mayores": la herencia farisea no se repudia, se purifica. La "limpia conciencia" del Salmo 24 es la condición de acceso a Dios. Acción de gracias, memoria y oración nocturna forman la triada devocional del apóstol encarcelado. La limpia conciencia no es mérito sino don custodiado.'} },
  { id:'k5', x:310, y:200, cat:'iglesia', title:'Oración noche y día', ref:'2 Ti 1:3-4', verses:[{ref:'2 Ti 1:3-4',text:'...sin cesar me acuerdo de ti en mis oraciones noche y día; deseando verte, al acordarme de tus lágrimas, para llenarme de gozo;'},{ref:'Sal 119:148',text:'Se anticipan mis ojos a las vigilias de la noche, para meditar en tus mandamientos.'},{ref:'Col 4:2',text:'Perseverad en la oración, velando en ella con acción de gracias.'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'La oración "noche y día" evoca el rezo monástico que Pablo ya practicaba como fariseo, ahora centrado en Cristo. Las "lágrimas" de Timoteo, probablemente en la última despedida, conmueven al apóstol preso. La memoria espiritual es lazo eclesial: orar por el otro es sostenerlo desde la distancia.'} },
  { id:'k6', x:540, y:200, cat:'pacto', title:'Fe no fingida en ti', ref:'2 Ti 1:5', verses:[{ref:'2 Ti 1:5',text:'trayendo a la memoria la fe no fingida que hay en ti, la cual habitó primero en tu abuela Loida, y en tu madre Eunice, y estoy seguro que en ti también.'},{ref:'Dt 6:6-7',text:'Y estas palabras que yo te mando hoy, estarán sobre tu corazón; y las repetirás a tus hijos, y hablarás de ellas estando en tu casa, andando por el camino, al acostarte y cuando te levantes.'},{ref:'1 Ti 1:5',text:'Pues el propósito de este mandamiento es el amor nacido de corazón limpio, y de buena conciencia, y de fe no fingida.'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'La "fe no fingida" (anypokritos pistis) es herencia doméstica: Loida y Eunice la transmitieron antes que Pablo. El judaismo devoto de Listra cumplió el mandato del Shema (Dt 6). La sucesión apostólica comienza en la mesa familiar, donde la Escritura germina en el niño. La fe no es invento de Pablo sino río que le precede.'} },
  { id:'k7', x:80, y:320, cat:'pacto', title:'Fe de Loida y Eunice', ref:'2 Ti 1:5', verses:[{ref:'2 Ti 1:5',text:'...la cual habitó primero en tu abuela Loida, y en tu madre Eunice, y estoy seguro que en ti también.'},{ref:'2 R 22:1-2',text:'Cuando comenzó a reinar Josías era de ocho años, y reinó treinta y un años en Jerusalén... E hizo lo recto ante los ojos de Jehová, y anduvo en todo el camino de David su padre, sin apartarse a derecha ni a izquierda.'},{ref:'Hch 16:1',text:'Después llegó a Derbe y a Listra; y he aquí, había allí cierto discípulo llamado Timoteo, hijo de una mujer judía creyente, pero de padre griego.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Loida y Eunice forman una cadena matriarcal de fe en un hogar mixto (Hch 16:1). En el mundo grecorromano, las mujeres transmitían la Torá a los hijos pequeños. La fe de Timoteo tiene raíz materna antes que apostólica. Pablo honra la genealogía espiritual femenina como cuna del pastor.'} },
  { id:'k8', x:310, y:320, cat:'iglesia', title:'Aviva el fuego del don', ref:'2 Ti 1:6', verses:[{ref:'2 Ti 1:6',text:'Por lo cual te aconsejo que avives el fuego del don de Dios que está en ti por la imposición de mis manos;'},{ref:'Lv 6:12-13',text:'El fuego encendido sobre el altar no ha de apagarse, sino que el sacerdote pondrá en él leña cada mañana... Fuego perpetuo arderá sobre el altar; no se apagará.'},{ref:'1 Ti 4:14',text:'No descuides el don que hay en ti, que te fue dado mediante profecía con la imposición de las manos del presbiterio.'}], comment:{author:'Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles',text:'El verbo "anazōpyreō" (volver a avivar el fuego) evoca el altar del holocausto cuyo fuego no debía apagarse (Lv 6). El don carismático recibido por imposición no es estático: requiere soplo continuo. El ministerio es brasa que se atenúa sin aliento espiritual. La ordenación es comienzo, no coronamiento.'} },
  { id:'k9', x:540, y:320, cat:'cristo', title:'Espíritu de poder y de amor', ref:'2 Ti 1:7', verses:[{ref:'2 Ti 1:7',text:'Porque no nos ha dado Dios espíritu de cobardía, sino de poder, amor y dominio propio.'},{ref:'Is 11:2',text:'Y reposará sobre él el Espíritu de Jehová; espíritu de sabiduría y de inteligencia, espíritu de consejo y de poder, espíritu de conocimiento y de temor de Jehová.'},{ref:'Ro 8:15',text:'Pues no habéis recibido el espíritu de esclavitud para estar otra vez en temor, sino que habéis recibido el espíritu de adopción, por el cual clamamos: ¡Abba, Padre!'},{ref:'Gá 5:22-23',text:'Mas el fruto del Espíritu es amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre, templanza; contra tales cosas no hay ley.'}], comment:{author:'Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)',text:'La tríada "poder, amor, dominio propio" (dynamis, agapē, sōphronismos) desplaza el "espíritu de cobardía". No es otro Espíritu sino el Espíritu recibido en tres manifestaciones operativas. El poder para testimoniar, el amor para sufrir y la disciplina para ordenar el ministerio. Frente a la prisión de Pablo, Timoteo recibe espíritu contrario al miedo, eco del fruto del Espíritu que enumera Gálatas 5.'} },
  { id:'k10', x:80, y:440, cat:'cristo', title:'No te avergüences del Señor', ref:'2 Ti 1:8', verses:[{ref:'2 Ti 1:8',text:'Por tanto, no te avergüences de dar testimonio de nuestro Señor, ni de mí, preso suyo, sino participa de las aflicciones por el evangelio según el poder de Dios,'},{ref:'Sal 119:46',text:'Hablaré de tus testimonios delante de los reyes, y no me avergonzaré.'},{ref:'Ro 1:16',text:'Porque no me avergüenzo del evangelio, porque es poder de Dios para salvación a todo aquel que cree; al judío primeramente, y también al griego.'}], comment:{author:'Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)',text:'La "vergüenza" era virtud social grecorromana; Pablo la invierte. Avergonzarse del evangelio es traicionarlo; avergonzarse del preso es romper la comunión. El testimonio cristiano es público y solidario: incluye al Señor encadenado y al apóstol encadenado. Participar de las aflicciones es compartir la gloria (Ro 8:17).'} },
  { id:'k11', x:310, y:440, cat:'iglesia', title:'Pablo, preso del Señor', ref:'2 Ti 1:8', verses:[{ref:'2 Ti 1:8',text:'...ni de mí, preso suyo, sino participa de las aflicciones por el evangelio según el poder de Dios,'},{ref:'Sal 105:17-18',text:'Envió un varón delante de ellos, a José, que fue vendido por siervo. Afligieron sus pies con grillos; en hierro fue puesta su persona.'},{ref:'Ef 6:20',text:'por el cual soy embajador en cadenas; que con denuedo hable de él, como debo hablar.'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)',text:'Pablo es "desmios" (encadenado), no del César sino del Señor. La cadena es marca de pertenencia, no de derrota. José en Egipto prefigura al preso injusto que Dios exalta. La comunión con el apóstol encadenado no es opción sentimental sino exigencia del evangelio cuya cruz incluye al testigo.'} },
  { id:'k12', x:540, y:440, cat:'cristo', title:'Dios salvó y llamó con santo', ref:'2 Ti 1:9', verses:[{ref:'2 Ti 1:9',text:'quien nos salvó y llamó con llamamiento santo, no conforme a nuestras obras, sino según el propósito suyo y la gracia que nos fue dada en Cristo Jesús antes de los tiempos de los siglos,'},{ref:'Is 49:1',text:'Oídme, costas lejanas, y escuchad, pueblos lejanos. Jehová me llamó desde el vientre; desde las entrañas de mi madre tuvo mi nombre en su memoria.'},{ref:'Ro 8:28-30',text:'Y sabemos que a los que aman a Dios, todas las cosas les ayudan a bien, esto es, a los que conforme a su propósito son llamados. Porque a los que antes conoció, también los predestinó...'},{ref:'Gá 1:15',text:'Pero cuando agradó a Dios, que me apartó desde el vientre de mi madre, y me llamó por su gracia,'}], comment:{author:'Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)',text:'Salvación y llamamiento son dos caras del mismo acto divino: la gracia que rescata es la gracia que comisiona. El "llamamiento santo" no es genérico: es el ministerio que asume Timoteo. La elección eterna ("antes de los tiempos de los siglos") fundamenta la vocación presente, evitando tanto el mérito como el azar. Pablo mismo lo confesó a los gálatas: separado desde el vientre y llamado por gracia.'} },
  { id:'k13', x:80, y:560, cat:'cristo', title:'Gracia antes de los siglos', ref:'2 Ti 1:9', verses:[{ref:'2 Ti 1:9',text:'...sino según el propósito suyo y la gracia que nos fue dada en Cristo Jesús antes de los tiempos de los siglos,'},{ref:'Jer 1:5',text:'Antes que te formase en el vientre te conocí, y antes que nacieses te santifiqué, te di por profeta a las naciones.'},{ref:'Ef 1:4-5',text:'según nos escogió en él antes de la fundación del mundo, para que fuésemos santos y sin mancha delante de él, en amor habiéndonos predestinado para ser adoptados hijos suyos por medio de Jesucristo...'}], comment:{author:'Síntesis basada en Herman Bavinck · Reformed Dogmatics',text:'La gracia fue "dada en Cristo" antes de la creación. El pacto de redención intra-trinitario precede al pacto de obras y al de gracia. La elección no es fría: es gracia en Cristo, pre-vista en la cruz antes de los siglos. La vocación de Timoteo se ancla en un decreto eterno de amor, no en mérito temporal.'} },
  { id:'k14', x:310, y:560, cat:'cristo', title:'Cristo abolió la muerte', ref:'2 Ti 1:10', verses:[{ref:'2 Ti 1:10',text:'pero que ahora ha sido manifestada por la aparición de nuestro Salvador Jesucristo, el cual quitó la muerte y sacó a la luz la vida y la inmortalidad por el evangelio,'},{ref:'Is 25:8',text:'Destruirá a la muerte para siempre; y enjugará Jehová el Señor toda lágrima de todos los rostros; y quitará la afrenta de su pueblo de sobre toda la tierra; porque Jehová lo ha dicho.'},{ref:'1 Co 15:54',text:'Y cuando esto corruptible se haya vestido de incorrupción, y esto mortal se haya vestido de inmortalidad, entonces se cumplirá la palabra que está escrita: Sorbida es la muerte en victoria.'}], comment:{author:'Síntesis basada en F.F. Bruce · The Message of the New Testament',text:'Cristo "katargēsen" (abolió, anuló) la muerte: no la erradicó aún físicamente pero la privó de su aguijón. La epifanía del Salvador cumple la profecía de Isaías 25. Vida e inmortalidad se iluminan "por el evangelio": la palabra predicada trae luz a la tumba. En el umbral del martirio, Pablo cita el himno pascual como coraza.'} },
  { id:'k15', x:540, y:560, cat:'iglesia', title:'Predicador, apóstol y maestro', ref:'2 Ti 1:11', verses:[{ref:'2 Ti 1:11',text:'del cual yo fui constituido predicador y apóstol y maestro de los gentiles;'},{ref:'Is 52:7',text:'¡Cuán hermosos son sobre los montes los pies del que trae alegres nuevas, del que anuncia la paz, del que trae nuevas del bien, del que publica salvación, del que dice a Sion: ¡Tu Dios reina!'},{ref:'Hch 9:15',text:'El Señor le dijo: Ve, porque instrumento escogido me es éste, para llevar mi nombre en presencia de los gentiles, y de reyes, y de los hijos de Israel.'}], comment:{author:'Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)',text:'Tres oficios convergen en Pablo: heraldo (kēryx), enviado (apostolos) y maestro (didaskalos). El heraldo proclama lo recibido del Rey; el apóstol representa al que lo envía; el maestro instruye para que el mensaje fructifique. La cárcel no abroga la triple comisión: la carta del preso sigue siendo acto apostólico.'} },
  { id:'k16', x:80, y:680, cat:'cristo', title:'Padezco, no me avergüenzo', ref:'2 Ti 1:12', verses:[{ref:'2 Ti 1:12',text:'Por lo cual asimismo padezco esto; pero no me avergüenzo, porque yo sé a quién he creído, y estoy seguro que es poderoso para guardar mi depósito para aquel día.'},{ref:'Job 19:25',text:'Yo sé que mi Redentor vive, y al fin se levantará sobre el polvo;'},{ref:'Ro 1:16',text:'Porque no me avergüenzo del evangelio, porque es poder de Dios para salvación a todo aquel que cree...'}], comment:{author:'Síntesis basada en Martyn Lloyd-Jones · Exposiciones sobre las Pastorales',text:'El padecimiento no humilla sino que verifica la fe. "Sé a quién he creído" repite la confianza de Job en su Redentor. La fe no es opinión sobre doctrinas sino relación personal con Aquel que guarda el depósito. El "día aquel" es el tribunal de Cristo donde el depósito será devuelto intacto.'} },
  { id:'k17', x:310, y:680, cat:'iglesia', title:'Retén las sanas palabras', ref:'2 Ti 1:13', verses:[{ref:'2 Ti 1:13',text:'Retén la forma de las sanas palabras que de mí oíste, en la fe y amor que es en Cristo Jesús.'},{ref:'Pr 4:20-21',text:'Hijo mío, está atento a mis palabras; inclina tu oído a mis razones. No se aparten de tus ojos; guárdalas en medio de tu corazón.'},{ref:'2 Ts 2:15',text:'Así que, hermanos, estad firmes, y retened la doctrina que habéis aprendido, sea por palabra, sea por carta nuestra.'}], comment:{author:'Síntesis basada en Tom Schreiner · New Testament Theology',text:'La "forma" (hypotypōsis) es el molde doctrinal recibido apostólicamente. No es creatividad sino transmisión fiel. La ortodoxia se guarda en dos virtudes: fe y amor, ambas "en Cristo Jesús". La doctrina sin amor se vuelve escolástica; el amor sin doctrina, sentimental. Pablo ata ambas como condición de retención.'} },
  { id:'k18', x:540, y:680, cat:'iglesia', title:'El buen depósito y Onesíforo', ref:'2 Ti 1:14-18', verses:[{ref:'2 Ti 1:14',text:'Guarda el buen depósito por el Espíritu Santo que mora en nosotros.'},{ref:'Pr 23:23',text:'Compra la verdad, y no la vendas; la sabiduría, la enseñanza y la inteligencia.'},{ref:'1 Ti 6:20',text:'Oh Timoteo, guarda lo que se te ha encomendado, evitando los profanos y vanos ruidos y oposiciones de la falsamente llamada ciencia,'}], comment:{author:'Síntesis basada en Juan Crisóstomo · Homilías sobre 2 Timoteo',text:'El "depósito" (parathēkē) es el evangelio confiado; custodiarlo es obra trinitaria: "por el Espíritu Santo que mora en nosotros". La fidelidad no es esfuerzo solitario sino cooperación con el Espíritu. Onesíforo (1:16-18) ilustra el contraste: donde Asia desertó, un solo amigo buscó al preso. Custodiar el depósito incluye custodiar al hermano preso.'} },
  { id:'k19', x:1000, y:80, cat:'iglesia', title:'Esfuérzate en la gracia', ref:'2 Ti 2:1', verses:[{ref:'2 Ti 2:1',text:'Tú, pues, hijo mío, esfuérzate en la gracia que es en Cristo Jesús.'},{ref:'Jos 1:9',text:'Mira que te mando que te esfuerces y seas valiente; no temas ni desmayes, porque Jehová tu Dios estará contigo en dondequiera que vayas.'},{ref:'Ef 6:10',text:'Por lo demás, hermanos míos, fortaleceos en el Señor, y en el poder de su fuerza.'}], comment:{author:'Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction',text:'El imperativo "endynamou" (sé fortalecido) es pasivo: la fuerza se recibe, no se fabrica. La gracia en Cristo Jesús es su fuente. Josué recibe el mismo mandato antes de la conquista; Timoteo, antes de la sucesión. La fortaleza pastoral no es temperamento sino dependencia activa de la gracia.'} },
  { id:'k20', x:1230, y:80, cat:'iglesia', title:'Encarga a hombres fieles', ref:'2 Ti 2:2', verses:[{ref:'2 Ti 2:2',text:'Lo que has oído de mí ante muchos testigos, esto encarga a hombres fieles que sean idóneos para enseñar también a otros.'},{ref:'Sal 145:4',text:'Generación a generación celebrará tus obras, y anunciará tus proezas.'},{ref:'1 Co 11:2',text:'Os alabo, hermanos, porque en todo os acordáis de mí, y retenéis las instrucciones tal como os las entregué.'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'El encadenamiento es cuádruple: Pablo → Timoteo → hombres fieles → otros. La sucesión apostólica no es jerarquía mágica sino transmisión pedagógica. "Idóneos para enseñar" es criterio: el depósito no se confía a cualquiera. La cadena se rompe cuando el eslabón olvida que es puente, no meta.'} },
  { id:'k21', x:1460, y:80, cat:'iglesia', title:'Soldado de Jesucristo', ref:'2 Ti 2:3-4', verses:[{ref:'2 Ti 2:3-4',text:'Tú, pues, sufre penalidades como buen soldado de Jesucristo. Ninguno que milita se enreda en los negocios de la vida, a fin de agradar a aquel que lo tomó por soldado.'},{ref:'Sal 91:5',text:'No tendrás temor de espanto repentino, ni de la ruina de los impíos cuando viniere;'},{ref:'Ef 6:11-12',text:'Vestíos de toda la armadura de Dios, para que podáis estar firmes contra las asechanzas del diablo. Porque no tenemos lucha contra sangre y carne, sino contra principados...'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'La imagen del soldado es la primera de tres metáforas (soldado, atleta, labrador). "Sufrir penalidades" (kakopatheō) une el vocabulario militar con el martiriológico. El soldado no se enreda en "negocios de la vida": la entrega singular agrada al que lo alistó. El pastor dividido entre mil tareas pierde la guerra que importa.'} },
  { id:'k22', x:1000, y:200, cat:'iglesia', title:'Atleta, según reglas', ref:'2 Ti 2:5', verses:[{ref:'2 Ti 2:5',text:'Y también el que lucha como atleta, no es coronado si no lucha legítimamente.'},{ref:'1 Co 9:24-25',text:'¿No sabéis que los que corren en el estadio, todos a la verdad corren, pero uno solo se lleva el premio? Corred de tal manera que lo obtengáis. Todo aquel que lucha, de todo se abstiene...'},{ref:'Is 40:31',text:'pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.'}], comment:{author:'Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)',text:'El atleta "agonizomenos" compite según reglas (nomimōs). El atajo descalifica: la ortodoxia y la ética son las reglas del ministerio. La corona no es para el astuto sino para el fiel. Pablo en 1 Corintios 9 ya usó la imagen; aquí la radicaliza: no basta correr, hay que correr legítimamente.'} },
  { id:'k23', x:1230, y:200, cat:'iglesia', title:'Labrador, partícipe del fruto', ref:'2 Ti 2:6', verses:[{ref:'2 Ti 2:6',text:'El labrador, para participar de los frutos, debe trabajar primero.'},{ref:'Pr 27:18',text:'Quien cuida una higuera comerá su fruto, y el que mira por los intereses de su señor será honrado.'},{ref:'1 Co 9:7',text:'¿Quién fue jamás soldado a sus propias expensas? ¿Quién planta viña y no come de su fruto? ¿O quién apacienta el rebaño y no toma de la leche del rebaño?'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'El labrador trabaja antes de comer: la paciencia agrícola es virtud pastoral. No hay fruto sin arado previo. La metáfora desmonta la impaciencia carismática que busca cosecha sin siembra. El ministerio es agricultura de almas: tiempo, sudor, espera. El fruto compartido es el salario del que siembra.'} },
  { id:'k24', x:1460, y:200, cat:'cristo', title:'Acuérdate de Jesucristo', ref:'2 Ti 2:8', verses:[{ref:'2 Ti 2:8',text:'Acuérdate de Jesucristo, del linaje de David, resucitado de los muertos conforme a mi evangelio,'},{ref:'2 S 7:12-13',text:'Y cuando tus días sean cumplidos, y duermas con tus padres, yo levantaré después de ti a uno de tu linaje... Yo confirmaré su reino.'},{ref:'Ro 1:3-4',text:'acerca de su Hijo, nuestro Señor Jesucristo, que era del linaje de David según la carne, que fue declarado Hijo de Dios con poder, según el Espíritu de santidad, por la resurrección de entre los muertos,'}], comment:{author:'Síntesis basada en N.T. Wright · Paul and the Faithfulness of God',text:'Cristo "del linaje de David" cumple el pacto davídico de 2 Samuel 7; "resucitado de los muertos" lo instala como Rey mesianico. Esta fórmula casi credo condensa el evangelio paulino. Acordarse de Cristo es anclar la teología pastoral en historia: encarnación davídica, resurrección corporal. La memoria es antídoto contra el gnosticismo.'} },
  { id:'k25', x:1000, y:320, cat:'iglesia', title:'Pablo preso, palabra no presa', ref:'2 Ti 2:9', verses:[{ref:'2 Ti 2:9',text:'por el cual sufro penalidades hasta estar preso como malhechor; ¡pero la palabra de Dios no está presa!'},{ref:'Is 55:11',text:'así será mi palabra que sale de mi boca; no volverá a mí vacía, sino que hará lo que yo quiero, y será prosperada en aquello para que la envié.'},{ref:'Fil 1:12-14',text:'Quiero que sepáis, hermanos, que las cosas que me han sucedido, han redundado más bien para el progreso del evangelio... y la mayoría de los hermanos, cobrando aliento en el Señor con mis prisiones, se atreven mucho más a hablar la palabra sin temor.'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'Paradoja: el apóstol encadenado, la palabra libre. Las cadenas detienen al cuerpo pero no al logos. Isaías 55 había prometido que la palabra correría; el preso lo verifica. La prisión de Pablo multiplicó el testimonio (Flp 1:14). El ministerio no se mide por libertad de movimiento sino por fecundidad de la palabra.'} },
  { id:'k26', x:1230, y:320, cat:'pacto', title:'Todo por los escogidos', ref:'2 Ti 2:10', verses:[{ref:'2 Ti 2:10',text:'Por tanto, todo lo soporto por amor de los escogidos, para que ellos también obtengan la salvación que es en Cristo Jesús con gloria eterna.'},{ref:'Is 49:6',text:'poco es para mí que tú seas mi siervo para levantar las tribus de Jacob, y para que restaures el remanente de Israel; también te di por luz de las naciones, para que seas mi salvación hasta lo postrero de la tierra.'},{ref:'Col 1:24',text:'Ahora me gozo en lo que padezco por vosotros, y cumplo en mi carne lo que falta de las aflicciones de Cristo por su cuerpo, que es la iglesia;'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'Pablo soporta "por los escogidos": el sufrimiento apostólico es vicario-instrumental, no expiatorio. El Siervo de Isaías 49 carga por las naciones; Pablo lo imita. La salvación "con gloria eterna" tiene dos tiempos: ya la justificación, todavía la glorificación. El ministro acepta el costo presente por el fruto escatológico.'} },
  { id:'k27', x:1460, y:320, cat:'esperanza', title:'Si morimos, reinaremos', ref:'2 Ti 2:11-12', verses:[{ref:'2 Ti 2:11-12',text:'Palabra fiel es esta: Si somos muertos con él, también viviremos con él; si sufrimos, también reinaremos con él; si le negáremos, él también nos negará.'},{ref:'Dn 7:18',text:'Después recibirán el reino los santos del Altísimo, y poseerán el reino hasta el siglo, eternamente y para siempre.'},{ref:'Ro 6:8',text:'Porque si fuimos plantados juntamente con él en la semejanza de su muerte, así también lo seremos en la de su resurrección;'}], comment:{author:'Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)',text:'Cuatro condicionales (muerte, sufrimiento, negación, infidelidad) articulan el himno bautismal. Morir con Cristo garantiza vivir; sufrir garantiza reinar. Negar produce negación (Mt 10:33). La palabra fiel es sello del bautismo: el discipulado es co-muerte y co-reino. Daniel 7 había prometido el reino a los santos; Pablo lo aplica a los co-crucificados.'} },
  { id:'k28', x:1000, y:440, cat:'cristo', title:'Él permanece fiel', ref:'2 Ti 2:13', verses:[{ref:'2 Ti 2:13',text:'Si fuéremos infieles, él permanece fiel; él no puede negarse a sí mismo.'},{ref:'Nm 23:19',text:'Dios no es hombre, para que mienta, ni hijo de hombre para que se arrepienta. El lo dijo, ¿y no hará? Lo habló, ¿y no lo ejecutará?'},{ref:'1 Co 1:9',text:'Fiel es Dios, por el cual fuisteis llamados a la comunión con su Hijo Jesucristo nuestro Señor.'}], comment:{author:'Síntesis basada en Karl Barth · Dogmática eclesial',text:'La fidelidad de Dios no depende de la nuestra. No es indulgencia barata: es ontología trinitaria. Dios no puede negarse a sí mismo porque su ser es fidelidad. La apostasía humana no anula la alianza divina, aunque sí acarrea juicio. La seguridad del creyente descansa en el carácter de Dios, no en su constancia.'} },
  { id:'k29', x:1230, y:440, cat:'iglesia', title:'Amonesta contra palabras', ref:'2 Ti 2:14', verses:[{ref:'2 Ti 2:14',text:'Recuérdales esto, exhortándoles delante del Señor a que no contiendan sobre palabras, lo cual para nada aprovecha, sino que es para perdición de los oyentes.'},{ref:'Pr 20:3',text:'Honra es del hombre dejar la contienda; mas todo insensato se envuelve en ella.'},{ref:'1 Ti 6:4-5',text:'está envanecido, nada sabe, y delira acerca de cuestiones y contiendas de palabras, de las cuales nacen envidias, pleitos, maledicencias, malas sospechas...'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'La "contienda sobre palabras" (logomacheō) es el deporte del falso maestro. Pablo la opone al provecho: la teología que no edifica destruye. La presencia del Señor ("delante del Señor") solemniza la amonestación: no es debate académico sino disciplina eclesial. La palabra es para salvación, no para trofeos dialécticos.'} },
  { id:'k30', x:1460, y:440, cat:'iglesia', title:'Obrero aprobado, traza bien', ref:'2 Ti 2:15', verses:[{ref:'2 Ti 2:15',text:'Procura con diligencia presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse, que usa bien la palabra de verdad.'},{ref:'Pr 22:29',text:'¿Has visto hombre solícito en su trabajo? Delante de los reyes estará; no estará delante de los de baja condición.'},{ref:'Stg 3:1',text:'Hermanos míos, no os hagáis muchos maestros, sabiendo que recibiremos mayor condenación.'},{ref:'Gá 1:8-9',text:'Mas aun si nosotros o un ángel del cielo, os anunciare otro evangelio diferente del que os hemos anunciado, sea anatema. Como antes hemos dicho, también ahora decimos: Si alguno os predica diferente evangelio... sea anatema.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'El "obrero aprobado" (dokimos ergatēs) corta recto (orthotomeō) la palabra de verdad. El verbo evoca al cantero que traza surcos derechos o al sacerdote que parte recto el pan. La ortodoxia es labor artesanal: precisa, sin desvíos. La aprobación es ante Dios, no ante auditorio. Sin vergüenza es la marca del obrero que no mezcla oro con paja; predicar otro evangelio es anatema según Gálatas 1.'} },
  { id:'k31', x:1000, y:560, cat:'iglesia', title:'Evita profanidades', ref:'2 Ti 2:16', verses:[{ref:'2 Ti 2:16',text:'Mas evita profanas y vanas palabrerías, porque conducen más y más a la impiedad.'},{ref:'Pr 14:7',text:'Vete de delante del hombre necio, porque en él no hallarás labios de ciencia.'},{ref:'1 Ti 4:7',text:'desecha las fábulas profanas y de viejas. Ejercítate para la piedad;'}], comment:{author:'Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)',text:'Las "palabrerías profanas" (bebēlos kenophōnia) son charlas vacías de lo sagrado. No son neutras: conducen a la impiedad (asebeia). El verbo "prokoptō" indica progreso, pero en dirección equivocada. Evitar no es cobarde sino pastoral: el silencio frente al necio es obediencia. La impiedad es destino del verbo profano.'} },
  { id:'k32', x:1230, y:560, cat:'iglesia', title:'Himeneo y Fileto: gangrena', ref:'2 Ti 2:17-18', verses:[{ref:'2 Ti 2:17-18',text:'Y su palabra carcomerá como gangrena. De los cuales son Himeneo y Fileto, que se desviaron de la verdad, diciendo que la resurrección ya se ha efectuado, y trastornan la fe de algunos.'},{ref:'2 R 19:35',text:'Y aconteció que aquella misma noche salió el ángel de Jehová, y mató en el campamento de los asirios a ciento ochenta y cinco mil...'},{ref:'2 Pe 2:1-2',text:'Pero hubo también falsos profetas entre el pueblo, como habrá entre vosotros falsos maestros, que introducirán encubiertamente herejías destructoras...'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)',text:'La gangrena (gangraina) es imagen médica: doctrina que pudre al cuerpo. Himeneo y Fileto enseñan que la resurrección "ya se efectuó": probablemente una lectura espiritualizada que negaba la resurrección corporal futura. Toda herejía que espiritualiza la carne trastorna la fe. El error escatológico no es inocente: gangrena el testimonio.'} },
  { id:'k33', x:1460, y:560, cat:'pacto', title:'Fundamento firme de Dios', ref:'2 Ti 2:19', verses:[{ref:'2 Ti 2:19',text:'Pero el fundamento de Dios está firme, teniendo este sello: Conoce el Señor a los que son suyos; y: Apártese de iniquidad todo aquel que invoca el nombre de Cristo.'},{ref:'Nm 16:5',text:'y habló a Coré y a todo su séquito, diciendo: Mañana mostrará Jehová quién es suyo, y quién es santo, y a él se acercará...'},{ref:'1 Co 3:11',text:'Porque nadie puede poner otro fundamento que el que está puesto, el cual es Jesucristo.'}], comment:{author:'Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales',text:'El fundamento (themelios) tiene doble sello: electionario ("conoce el Señor a los suyos", Nm 16) y ético ("apártese de iniquidad"). El sello une predestinación y santidad. La herejía no conmueve el fundamento; sólo revela quiénes están sobre él y quiénes fuera. La perseverancia en santidad es marca del elegido.'} },
  { id:'k34', x:1000, y:680, cat:'iglesia', title:'Vasos de honra y de deshonra', ref:'2 Ti 2:20-21', verses:[{ref:'2 Ti 2:20-21',text:'Mas en una casa grande, no solamente hay vasos de oro y de plata, sino también de madera y de barro; y unos para usos honrosos, y otros para usos viles. Así que, si alguno se limpiare de estas cosas, será instrumento para honra, santificado, útil al Señor, y dispuesto para toda buena obra.'},{ref:'Lv 6:28',text:'asimismo la vasija de barro en que fuere cocida será quebrada; y si fuere cocida en vasija de bronce, será frotada y lavada con agua.'},{ref:'Ro 9:21',text:'¿O no tiene potestad el alfarero sobre el barro, para hacer de la misma masa un vaso para honra y otro para deshonra?'}], comment:{author:'Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles',text:'La casa grande (oikos megas) es la iglesia visible, mezcla de vasos nobles y viles. La distinción no es de origen sino de uso y pureza. "Si alguno se limpiare": la utilidad pastoral depende de la santidad personal. El vaso limpio es instrumento (skeuos) para honra, santificado, útil, dispuesto. Cuatro adjetivos del ministerio fiel.'} },
  { id:'k35', x:1230, y:680, cat:'iglesia', title:'Huye pasiones, sigue justicia', ref:'2 Ti 2:22', verses:[{ref:'2 Ti 2:22',text:'Huye también de las pasiones juveniles, y sigue la justicia, la fe, el amor y la paz, con los que de corazón limpio invocan al Señor.'},{ref:'Pr 4:14-15',text:'No entres por la vereda de los impíos, y no vayas por el camino de los malos. Evítalo, no pases por él; apártate de él, pasa;'},{ref:'1 Ti 6:11',text:'Mas tú, oh hombre de Dios, huye de estas cosas, y sigue la justicia, la piedad, la fe, el amor, la paciencia, la mansedumbre.'}], comment:{author:'Síntesis basada en Charles Spurgeon · Sermones sobre el ministerio',text:'La ascesis pastoral es movimiento doble: huir de pasiones juveniles (neōterikai epithymiai) y perseguir cuatro virtudes. La juventud no es solo edad: es inclinación inconstante. La comunidad es contexto: "con los que invocan al Señor". La santidad no es solitaria: se persigue en compañía de corazones limpios.'} },
  { id:'k36', x:1460, y:680, cat:'iglesia', title:'Siervo del Señor, no contiende', ref:'2 Ti 2:24-26', verses:[{ref:'2 Ti 2:24-25',text:'Porque el siervo del Señor no debe ser contencioso, sino amable para con todos, apto para enseñar, sufrido; que con mansedumbre corrija a los que se oponen, por si quizá Dios les conceda que se arrepientan para conocer la verdad,'},{ref:'Is 53:7',text:'Angustiado él, y afligido, no abrió su boca; como cordero fue llevado al matadero; y como oveja delante de sus trasquiladores, enmudeció, y no abrió su boca.'},{ref:'1 Pe 5:5',text:'Igualmente, jóvenes, estad sujetos a los ancianos; y todos, sumisos unos a otros, revestíos de humildad; porque: Dios resiste a los soberbios, y da gracia a los humildes.'}], comment:{author:'Síntesis basada en J.I. Packer · Knowing God',text:'El "siervo del Señor" (doulos kyriou) es cuádruple en virtudes: amable, apto para enseñar, sufrido, manso. La corrección no busca victoria dialéctica sino arrepentimiento del opositor. El verbo "metanoeō" es don de Dios: el ministro sólo abre la puerta. El lazo del diablo (v. 26) rompe la fe; la mansedumbre pastoral rescata.'} },
  { id:'k37', x:80, y:820, cat:'iglesia', title:'Postreros días peligrosos', ref:'2 Ti 3:1', verses:[{ref:'2 Ti 3:1',text:'También debes saber esto: que en los postreros días vendrán tiempos peligrosos,'},{ref:'Dn 12:4',text:'Pero tú, Daniel, cierra las palabras y sella el libro hasta el tiempo del fin. Muchos correrán de aquí para allá, y la ciencia se aumentará.'},{ref:'1 Ti 4:1',text:'Pero el Espíritu dice claramente que en los postreros tiempos algunos apostatarán de la fe, escuchando a espíritus engañadores y a doctrinas de demonios;'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'Los "postreros días" ya comenzaron con Pentecostés y corren hasta la parusía. "Tiempos peligrosos" (chalepoi kairoi) describe un clima moral, no una fecha calendárica. Daniel 12 había anunciado el "tiempo del fin" como carrera y aumento de ciencia; Pablo lo intensifica con el peligro moral. La iglesia vive escatológicamente toda su historia.'} },
  { id:'k38', x:310, y:820, cat:'iglesia', title:'Catálogo de vicios del fin', ref:'2 Ti 3:2-4', verses:[{ref:'2 Ti 3:2-4',text:'Porque habrá hombres amantes de sí mismos, avaros, vanagloriosos, soberbios, blasfemos, desobedientes a los padres, ingratos, impíos, sin afecto natural, implacables, calumniadores, intemperantes, crueles, aborrecedores de lo bueno, traidores, impetuosos, infatuados, amadores de los deleites más que de Dios,'},{ref:'Pr 6:16-19',text:'Seis cosas aborrece Jehová, y aún siete abomina su alma: los ojos altivos, la lengua mentirosa, las manos derramadoras de sangre inocente, el corazón que maquina pensamientos inicuos, los pies presurosos para correr al mal, el testigo falso que habla mentiras, y el que siembra discordia entre hermanos.'},{ref:'Ro 1:29-31',text:'estando atestados de toda injusticia, fornicación, perversidad, avaricia, maldad; llenos de envidia, de homicidios, de contiendas, de engaños y de malignidades; murmuradores, detractores, aborrecedores de Dios, injuriosos, soberbios, altivos, inventores de males, desobedientes a los padres,'}], comment:{author:'Síntesis basada en Richard Hays · The Moral Vision of the New Testament',text:'Diecinueve vicios encabezados por "amantes de sí mismos" (philautoi). El catálogo invierte el orden creacional: el amor propio reemplaza el amor a Dios y al prójimo. El cierre es demoledor: "amadores de los deleites más que de Dios". Romanos 1 ya mostraba este descenso; aquí se universaliza como signo del fin. La apostasía es reorganización del amor.'} },
  { id:'k39', x:540, y:820, cat:'iglesia', title:'Apariencia de piedad', ref:'2 Ti 3:5', verses:[{ref:'2 Ti 3:5',text:'que tendrán apariencia de piedad, pero negarán la eficacia de ella; a éstos evita.'},{ref:'Is 29:13',text:'Dice, pues, el Señor: Porque este pueblo se me acerca con su boca, y con sus labios me honra, pero su corazón está lejos de mí, y su temor de mí consiste en mandamientos de hombres que les han sido enseñados;'},{ref:'Tit 1:16',text:'Profesan conocer a Dios, pero con los hechos lo niegan, siendo abominables y desobedientes, reprobados en cuanto a toda buena obra.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'La "apariencia de piedad" (morphōsis eusebeias) tiene forma sin fuerza (dynamis). Jesús ya había denunciado este culto hueco (Is 29:13; Mt 15:8). El verbo "negar" (ērnēmenoi) es el mismo de 2:13. La fe sin poder es peor que el ateísmo: disfraza la apostasía con ropaje devoto. Evitar (apotrepou) no es intolerancia sino higiene pastoral.'} },
  { id:'k40', x:80, y:940, cat:'iglesia', title:'Mujeres cargadas de pecados', ref:'2 Ti 3:6-7', verses:[{ref:'2 Ti 3:6-7',text:'Porque de éstos son los que se meten en las casas y capturan a las mujercillas cargadas de pecados, arrastradas por diversas concupiscencias. Estas siempre están aprendiendo, y nunca pueden llegar al conocimiento de la verdad.'},{ref:'Pr 7:10-11',text:'Cuando he aquí, una mujer le sale al encuentro, con hábito de ramera y astuta de corazón. Alborotada y revoltosa, sus pies no pueden estar en su casa;'},{ref:'2 Pe 2:14',text:'teniendo los ojos llenos de adulterio, no se sacian de pecar, seducen a las almas inconstantes, tienen el corazón ejercitado en codicia, hijos de maldición,'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Los falsos maestros "capturan" (aichmalōtizontes) mujeres vulnerables. No es misógina: denuncia la manipulación. Las "mujercillas" son probablemente viudas ociosas de 1 Ti 5:13. El aprendizaje perpetuo sin verdad es síntoma gnóstico: acumular enseñanzas sin arribar al conocimiento. El pastor protege al débil del falso maestro.'} },
  { id:'k41', x:310, y:940, cat:'at', title:'Jannes y Jambres resisten', ref:'2 Ti 3:8', verses:[{ref:'2 Ti 3:8',text:'Y de la manera que Jannes y Jambres resistieron a Moisés, así también éstos resisten a la verdad, hombres corruptos de entendimiento, réprobos en cuanto a la fe.'},{ref:'Ex 7:11-12',text:'Entonces llamó también el faraón sabios y hechiceros, y lo hicieron también los hechiceros de Egipto con sus encantamientos; pues echó cada uno su vara, las cuales se volvieron culebras; mas la vara de Aarón devoró las varas de ellos.'},{ref:'Hch 13:8-11',text:'Entonces Saulo, lleno del Espíritu Santo, fijando en él los ojos, dijo: ¡Oh, lleno de todo engaño y de toda fraude, hijo del diablo, enemigo de toda justicia! ¿No cesarás de trastornar los caminos rectos del Señor?...'}], comment:{author:'Síntesis basada en F.F. Bruce · The Message of the New Testament',text:'Jannes y Jambres son nombres de la tradición judía para los magos de Faraón que opusieron sus varas a la de Aarón. Pablo cita una tradición no bíblica pero conocida. El paralelo es tipológico: los falsos maestros repiten la resistencia maga a la verdad. Su intelecto corrupto produce réprobe (adokimos) fe. La mentira histórica prefigura la herejía presente.'} },
  { id:'k42', x:540, y:940, cat:'iglesia', title:'Su insensatez será manifiesta', ref:'2 Ti 3:9', verses:[{ref:'2 Ti 3:9',text:'Mas no irán más adelante; porque su insensatez será manifiesta a todos, como también lo fue la de aquéllos.'},{ref:'Job 5:13',text:'Él prende a los sabios en la astucia de ellos, y el consejo de los perversos es entorpecido;'},{ref:'Hch 13:11',text:'Ahora, pues, he aquí la mano del Señor está contra ti, y serás ciego, y no verás el sol por algún tiempo. E inmediatamente cayeron sobre él oscuridad y tinieblas; y andando alrededor, buscaba quien le condujese por la mano.'}], comment:{author:'Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)',text:'La "insensatez" (anoia) de los falsos maestros será manifiesta "como la de aquéllos": los magos egipcios confesaron "el dedo de Dios" (Ex 8:19). La herejía tiene fecha de caducidad: el tiempo la expone. La promesa sostiene al pastor tentado a desesperar: la verdad no necesita defensa triunfal, sólo paciencia.'} },
  { id:'k43', x:80, y:1060, cat:'iglesia', title:'Mi doctrina y mi conducta', ref:'2 Ti 3:10-11', verses:[{ref:'2 Ti 3:10',text:'Pero tú has seguido mi doctrina, conducta, propósito, fe, longanimidad, amor, paciencia,'},{ref:'Sal 119:66',text:'Enséñame buen sentido, ciencia y razón, porque tus mandamientos he creído.'},{ref:'1 Co 4:16-17',text:'Por tanto, os ruego que me imitéis. Por esto mismo os he enviado a Timoteo... el cual os recordará mi proceder en Cristo, de la manera que enseño en todas partes y en todas las iglesias.'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)',text:'Nueve rasgos del apóstol (doctrina, conducta, propósito, fe, longanimidad, amor, paciencia, persecuciones, padecimientos) forman el curriculum pastoral. La doctrina no se separa de la conducta: el maestro es enseñanza encarnada. Timoteo "ha seguido" (parēkolouthēsas) no ideas sino un vida. El discipulado es imitación de trayectoria, no memorización de contenido.'} },
  { id:'k44', x:310, y:1060, cat:'iglesia', title:'Antioquía, Iconio y Listra', ref:'2 Ti 3:11', verses:[{ref:'2 Ti 3:11',text:'persecuciones, padecimientos, como los que me sobrevinieron en Antioquía, en Iconio, en Listra; persecuciones que he sufrido; pero de todas me libró el Señor.'},{ref:'Sal 34:19',text:'Muchas son las aflicciones del justo, pero de todas ellas le librará Jehová.'},{ref:'Hch 14:19-20',text:'Entonces vinieron unos judíos de Antioquía y de Iconio, que persuadieron a la multitud, y habiendo apedreado a Pablo, le arrastraron fuera de la ciudad, pensando que estaba ya muerto. Entonces rodeándole los discípulos, se levantó y entró en la ciudad...'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Las tres ciudades de la primera misión (Hch 13-14) son topografía del sufrimiento apostólico. En Listra, donde Timoteo vio apedrear a Pablo, ahora Timoteo pastorea. La geografía del dolor es pedagogía: el discípulo aprende lo que el maestro padeció. La liberación no evita la persecución, la atraviesa.'} },
  { id:'k45', x:540, y:1060, cat:'esperanza', title:'Todos los piadosos padecen', ref:'2 Ti 3:12', verses:[{ref:'2 Ti 3:12',text:'Y también todos los que quieren vivir piadosamente en Cristo Jesús padecerán persecución;'},{ref:'Dn 3:17-18',text:'He aquí nuestro Dios a quien servimos puede librarnos del horno de fuego ardiendo; y de tu mano, oh rey, nos librará. Y si no, sepas, oh rey, que no serviremos a tus dioses, ni tampoco adoraremos la estatua que has levantado.'},{ref:'Jn 15:20',text:'Acordaos de la palabra que yo os he dicho: El siervo no es mayor que su señor. Si a mí me han perseguido, también a vosotros os perseguirán; si han guardado mi palabra, también guardarán la vuestra.'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'"Todos" sin excepción: la persecución no es accidente sino consecuencia de la piedad cristológica. Los tres amigos de Daniel 3 prefiguran esta certeza. La ausencia de persecución puede ser signo de asimilación, no de bendición. La piedad (eusebeia) "en Cristo Jesús" choca con el espíritu del mundo; el choque es inevitable.'} },
  { id:'k46', x:80, y:1180, cat:'iglesia', title:'Los malos irán de mal en peor', ref:'2 Ti 3:13', verses:[{ref:'2 Ti 3:13',text:'Mas los malos hombres y los engañadores irán de mal en peor, engañando y siendo engañados.'},{ref:'Ec 8:11',text:'Por cuanto no se ejecuta luego sentencia sobre la mala obra, el corazón de los hijos de los hombres está en ellos plenamente dispuesto para hacer el mal.'},{ref:'2 Pe 2:1-3',text:'Pero hubo también falsos profetas entre el pueblo, como habrá entre vosotros falsos maestros, que introducirán encubiertamente herejías destructoras... y por avaricia harán mercadería de vosotros con palabras fingidas...'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'El "progreso" de los malos es descendente: de mal en peor (prokopsei epi cheiron). El verbo "planō" (engañar) es recíproco: engañan y son engañados. La apostasía es espiral: el falso maestro se vuelve víctima de su propio engaño. Eclesiastés 8:11 ya diagnosticaba la impunidad como acelerador del mal. La apostasía no es estática.'} },
  { id:'k47', x:310, y:1180, cat:'iglesia', title:'Permanece en lo aprendido', ref:'2 Ti 3:14', verses:[{ref:'2 Ti 3:14',text:'Pero persiste tú en lo que has aprendido y te persuadiste, sabiendo de quién has aprendido;'},{ref:'Dt 4:9',text:'Por tanto, guárdate, y guarda tu alma con diligencia, para que no te olvides de las cosas que tus ojos han visto, ni se aparten de tu corazón todos los días de tu vida; sino que las enseñes a tus hijos y a los hijos de tus hijos.'},{ref:'Col 2:6-7',text:'Por tanto, de la manera que habéis recibido al Cristo Jesús el Señor, andad en él; arraigados y sobreedificados en él, confirmados en la fe, así como habéis sido enseñados, abundando en acciones de gracias.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'"Permanece" (mene) evoca el mandato de Juan 15. La doctrina recibida tiene autor apostólica ("de quién has aprendido"). El antídoto contra la apostasía es la fidelidad a la tradición. Colosenses 2:6-7 usa la misma imagen de arraigo. La novedad teológica suele ser herejía disfrazada de profundización.'} },
  { id:'k48', x:540, y:1180, cat:'iglesia', title:'Desde niño las Escrituras', ref:'2 Ti 3:15', verses:[{ref:'2 Ti 3:15',text:'y que desde la niñez has sabido las Sagradas Escrituras, las cuales te pueden hacer sabio para la salvación por la fe que es en Cristo Jesús.'},{ref:'Dt 6:6-7',text:'Y estas palabras que yo te mando hoy, estarán sobre tu corazón; y las repetirás a tus hijos, y hablarás de ellas estando en tu casa, andando por el camino, al acostarte y cuando te levantes.'},{ref:'Jn 5:39',text:'Escudriñad las Escrituras; porque a vosotros os parece que en ellas tenéis la vida eterna; y ellas son las que dan testimonio de mí;'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'Las "Sagradas Escrituras" (hiera grammata) son el AT que Loida y Eunice enseñaron a Timoteo. "Desde la niñez" (brephos) evoca la pedagogía del Shema (Dt 6). La Escritura hace sabio "para salvación por la fe en Cristo Jesús": el AT no se cumple en sí mismo sino en Cristo. Juan 5:39 ya lo había dicho: las Escrituras testifican de Cristo.'} },
  { id:'k49', x:80, y:1300, cat:'iglesia', title:'Toda la Escritura es inspirada', ref:'2 Ti 3:16', verses:[{ref:'2 Ti 3:16',text:'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia,'},{ref:'Sal 19:7',text:'La ley de Jehová es perfecta, que vuelve el alma; el testimonio de Jehová es fiel, que hace sabio al sencillo;'},{ref:'2 Pe 1:20-21',text:'entendiendo primero esto, que ninguna profecía de la Escritura es de interpretación privada, porque nunca la profecía fue traída por voluntad humana, sino que los santos hombres de Dios hablaron siendo inspirados por el Espíritu Santo.'}], comment:{author:'Síntesis basada en B.B. Warfield · The Inspiration and Authority of the Bible',text:'"Theopneustos" (inspirada por Dios, lit. exhalada por Dios) es hapax neotestamentario. No significa "inspiradora" sino "exhalada por Dios". La Escritura tiene origen divino y por eso cuatro funciones prácticas: enseñar (didaskalia), refutar (elenchos), corregir (epanorthōsis), instruir en justicia (paideia). La inspiración no es teoría sino garantía operativa del pastorado.'} },
  { id:'k50', x:310, y:1300, cat:'iglesia', title:'El hombre de Dios sea perfecto', ref:'2 Ti 3:17', verses:[{ref:'2 Ti 3:17',text:'a fin de que el hombre de Dios sea perfecto, enteramente preparado para toda buena obra.'},{ref:'Sal 1:1-3',text:'Bienaventurado el varón que no anduvo en consejo de malos, ni estuvo en camino de pecadores, ni en silla de escarnecedores se ha sentado; sino que en la ley de Jehová está su delicia, y en su ley medita de día y de noche. Será como árbol plantado juntamente a corrientes de aguas...'},{ref:'Col 1:28',text:'a quien anunciamos, amonestando a todo hombre, y enseñando a todo hombre en toda sabiduría, a fin de presentar perfecto en Cristo Jesús a todo hombre;'}], comment:{author:'Síntesis basada en J.I. Packer · Knowing God',text:'El "hombre de Dios" (anthrōpos theou) evoca a Moisés, David y Elías (Dt 33:1; 1 R 17:24). La Escritura lo hace "artios" (enteramente apto) y "exērtismenos" (completamente equipado) para toda buena obra. La perfección pastoral no es misticismo sino competencia bíblica. La Escritura no es ornamento sino herramienta del oficio.'} },
  { id:'k51', x:540, y:1300, cat:'iglesia', title:'Escritura útil para enseñar', ref:'2 Ti 3:16-17', verses:[{ref:'2 Ti 3:16',text:'Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia,'},{ref:'Sal 119:9',text:'¿Con qué limpiará el joven su camino? Con guardar tu palabra.'},{ref:'He 4:12',text:'Porque la palabra de Dios es viva y eficaz, y más cortante que toda espada de dos filos, y penetra hasta partir el alma y el espíritu, las coyunturas y los tuétanos, y discierne los pensamientos y las intenciones del corazón.'}], comment:{author:'Síntesis basada en Charles Spurgeon · Sermones sobre la Escritura',text:'Las cuatro utilidades (didaskalia, elenchos, epanorthōsis, paideia) son dos positivas (enseñar, instruir) y dos negativas (refutar, corregir). La Escritura es brújula y bisturí: orienta y opera. Hebreos 4:12 amplifica: la palabra discierne pensamientos e intenciones. El pastor que no la usa pastorea a ciegas.'} },
  { id:'k52', x:80, y:1420, cat:'iglesia', title:'Sabia para salvación por fe', ref:'2 Ti 3:15', verses:[{ref:'2 Ti 3:15',text:'...las cuales te pueden hacer sabio para la salvación por la fe que es en Cristo Jesús.'},{ref:'Is 55:3',text:'Inclinad vuestro oído, y venid a mí; oíd, y vivirá vuestra alma; y haré con vosotros pacto eterno, las misericordias firmes a David.'},{ref:'Ro 1:16-17',text:'Porque no me avergüenzo del evangelio, porque es poder de Dios para salvación a todo aquel que cree... Porque en el evangelio la justicia de Dios se revela por fe y para fe, como está escrito: Mas el justo por la fe vivirá.'}], comment:{author:'Síntesis basada en Tom Schreiner · New Testament Theology',text:'La Escritura hace sabio "para salvación": su fin no es información sino rescate. La sabiduría bíblica culmina en la fe en Cristo. Romanos 1:16-17 articula el mismo binomio: evangelio, poder, salvación, fe. La Escritura sin Cristo es letra que mata (2 Co 3:6); con Cristo, es camino de salvación. Timoteo aprendió el AT pero llegó a Cristo.'} },
  { id:'k53', x:310, y:1420, cat:'iglesia', title:'Réprobos en cuanto a la fe', ref:'2 Ti 3:7-8', verses:[{ref:'2 Ti 3:8',text:'Y de la manera que Jannes y Jambres resistieron a Moisés, así también éstos resisten a la verdad, hombres corruptos de entendimiento, réprobos en cuanto a la fe.'},{ref:'Job 28:28',text:'Y dijo al hombre: He aquí que el temor del Señor es la sabiduría, y el apartarse del mal, la inteligencia.'},{ref:'2 Co 10:5',text:'derribando argumentos y toda altivez que se levanta contra el conocimiento de Dios, y llevando cautivo todo pensamiento a la obediencia a Cristo,'}], comment:{author:'Síntesis basada en Agustín de Hipona · De Doctrina Christiana',text:'Los falsos maestros "resisten a la verdad" (anthistatai tē alētheia). Agustín distingue "uti" (usar) de "frui" (gozar): la Escritura se usa para gozar de Dios. Los réprobos invierten el orden: usan a Dios para gozarse en sí mismos. La verdad no es posesión intelectual sino Persona a quien se obedece. La inteligencia bíblica nace del temor del Señor.'} },
  { id:'k54', x:1000, y:820, cat:'esperanza', title:'Te encargo delante de Dios', ref:'2 Ti 4:1', verses:[{ref:'2 Ti 4:1',text:'Te encargo delante de Dios y del Señor Jesucristo, que juzgará a los vivos y a los muertos en su manifestación y en su reino,'},{ref:'Dt 10:17-18',text:'Porque Jehová vuestro Dios es Dios de dioses y Señor de señores, Dios grande, poderoso y temible, que no hace acepción de personas, ni toma cohecho; que hace justicia al huérfano y a la viuda; y ama al extranjero dándole pan y vestido.'},{ref:'Hch 10:42',text:'Y nos mandó que predicásemos al pueblo, y testificásemos que él es el que Dios ha puesto por juez de vivos y muertos.'}], comment:{author:'Síntesis basada en William Mounce · Pastoral Epistles (PNTC)',text:'La solemnidad del encargo apela a la venida del Juez. La predicación no es preferencia pastoral sino mandato escatológico. "En su manifestación y en su reino" une epifanía (parusía) y reinado. La urgencia de predicar nace de la certeza del juicio. La ausencia de predicación no es debilidad sino desobediencia al Rey que viene.'} },
  { id:'k55', x:1230, y:820, cat:'iglesia', title:'Predica la palabra', ref:'2 Ti 4:2', verses:[{ref:'2 Ti 4:2',text:'que prediques la palabra; que instes a tiempo y fuera de tiempo; redarguye, reprende, exhorta con toda paciencia y doctrina.'},{ref:'Is 58:1',text:'Clama a voz en cuello, no te detengas; alza tu voz como trompeta, y anuncia a mi pueblo su rebelión, y a la casa de Jacob su pecado.'},{ref:'Hch 20:20-21',text:'y cómo nada que fuese útil he rehuido de anunciaros y enseñaros, públicamente y por las casas, testificando a judíos y a gentiles acerca del arrepentimiento para con Dios, y de la fe en nuestro Señor Jesucristo.'}], comment:{author:'Síntesis basada en John Stott · Guard the Truth (BST)',text:'"Predica la palabra" (kēryxon ton logon) es el imperativo central del testamento paulino. "A tiempo y fuera de tiempo" (eukairōs akairōs) rompe la comodidad del calendario pastoral. Cuatro verbos despliegan el ministerio: redarguye, reprende, exhorta, enseña. La paciencia y la doctrina son las dos alas que sostienen el vuelo de la predicación.'} },
  { id:'k56', x:1460, y:820, cat:'iglesia', title:'No sufrirán sana doctrina', ref:'2 Ti 4:3', verses:[{ref:'2 Ti 4:3',text:'Porque vendrá tiempo cuando no sufrirán la sana doctrina, sino que teniendo comezón de oír, se amontonarán maestros conforme a sus propias concupiscencias,'},{ref:'Is 30:10',text:'los cuales dicen a los videntes: No veáis; y a los profetas: No nos profeticéis lo recto, decidnos cosas suaves, profetizad mentiras;'},{ref:'2 Pe 2:1-3',text:'Pero hubo también falsos profetas entre el pueblo, como habrá entre vosotros falsos maestros... y por avaricia harán mercadería de vosotros con palabras fingidas...'}], comment:{author:'Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)',text:'La "comezón de oír" (kēthēn akoēs) es patología auditiva: el oyente busca lo que halaga, no lo que sana. La apostasía produce mercado de maestros a la carta. Isaías 30 lo había anunciado: "decidnos cosas suaves, profetizad mentiras". La sana doctrina duele; el falso maestro anestesia. Predicar a tiempo y fuera de tiempo incluye el tiempo de la comezón.'} },
  { id:'k57', x:1000, y:940, cat:'iglesia', title:'Se volverán a fábulas', ref:'2 Ti 4:4', verses:[{ref:'2 Ti 4:4',text:'y apartarán de la verdad el oído y se volverán a las fábulas.'},{ref:'Jer 5:31',text:'los profetas profetizan mentira, y los sacerdotes dirigen por sus manos; y mi pueblo así lo quiere. ¿Qué, pues, haréis cuando llegue el fin?'},{ref:'1 Ti 1:4',text:'ni presten atención a fábulas y genealogías sin término, que más bien producen disputas que edificación de Dios que es por fe.'}], comment:{author:'Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)',text:'El verbo "apartar" (apotrepō) y "volverse" (ektrepō) describe una torsión voluntaria del oído. La apostasía es postural: el cuerpo se orienta hacia la fábula. Jeremías 5:31 vincula el falso profeta con el pueblo que "así lo quiere". La herejía es co-producción entre maestro cómplice y oyente exigente. La verdad requiere oído recto.'} },
  { id:'k58', x:1230, y:940, cat:'iglesia', title:'Sé sobrio, obra de evangelista', ref:'2 Ti 4:5', verses:[{ref:'2 Ti 4:5',text:'Pero tú sé sobrio en todo, soporta las aflicciones, haz obra de evangelista, cumple tu ministerio.'},{ref:'Ez 3:17',text:'Hijo de hombre, yo te he puesto por atalaya a la casa de Israel; oirás, pues, tú la palabra de mi boca, y los amonestarás de mi parte.'},{ref:'1 Pe 5:8',text:'Sed sobrios, y velad; porque vuestro adversario el diablo, como león rugiente, anda alrededor buscando a quien devorar;'}], comment:{author:'Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)',text:'Cuatro imperativos cierran la misión de Timoteo: sé sobrio (nēphe), soporta (kakopathēson), haz obra de evangelista (euangelistou ergon), cumple tu ministerio (diakonian plērophorēson). La sobriedad no es frialdad sino lucidez; el evangelista no reemplaza al pastor sino que lo complementa. El ministerio se cumple, no se abandona.'} },
  { id:'k59', x:1460, y:940, cat:'cristo', title:'Yo ya estoy siendo derramado', ref:'2 Ti 4:6', verses:[{ref:'2 Ti 4:6',text:'Porque yo ya estoy para ser sacrificado, y el tiempo de mi partida está cercano.'},{ref:'Sal 116:15',text:'Estimada es a los ojos de Jehová la muerte de sus santos.'},{ref:'Fil 2:17',text:'Y si fuere derramado en libación sobre el sacrificio y servicio de vuestra fe, me gozo y regocijo con todos vosotros.'}], comment:{author:'Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles',text:'"Ya estoy siendo derramado" (ēdē spendomai) usa el verbo de la libación sacrificial. La muerte de Pablo es ofrenda, no derrota. El Salmo 116 estima la muerte de los santos. La "partida" (analysis) es vocablo náutico: soltar amarras. Pablo no muere, zarpa. El testamento pastoral nace de la lucidez del que ve el puerto.'} },
  { id:'k60', x:1000, y:1060, cat:'esperanza', title:'He peleado la buena batalla', ref:'2 Ti 4:7', verses:[{ref:'2 Ti 4:7',text:'He peleado la buena batalla, he acabado la carrera, he guardado la fe.'},{ref:'2 R 2:9-10',text:'Cuando hubieron pasado, Elías dijo a Eliseo: Pide lo que quieras que haga por ti, antes que sea quitado de ti. Y dijo Eliseo: Te ruego que una doble porción de tu espíritu sea sobre mí.'},{ref:'1 Ti 6:12',text:'Pelea la buena batalla de la fe, echa mano de la vida eterna, a la cual asimismo fuiste llamado, habiendo hecho la buena profesión delante de muchos testigos.'}], comment:{author:'Síntesis basada en Martyn Lloyd-Jones · Exposiciones sobre las Pastorales',text:'Tres verbos en perfecto: he peleado (ēgōnismai), he acabado (teteleka), he guardado (tetērēka). El perfecto es logro consolidado. 1 Timoteo 6:12 mandaba "pelea"; ahora el mandato es memoria cumplida. La carrera no se corre para iniciar sino para terminar. Guardar la fe es conservar intacto el depósito hasta el fin.'} },
  { id:'k61', x:1230, y:1060, cat:'esperanza', title:'He acabado la carrera', ref:'2 Ti 4:7', verses:[{ref:'2 Ti 4:7',text:'He peleado la buena batalla, he acabado la carrera, he guardado la fe.'},{ref:'Is 40:31',text:'pero los que esperan a Jehová tendrán nuevas fuerzas; levantarán alas como águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.'},{ref:'He 12:1-2',text:'...corramos con paciencia la carrera que tenemos por delante, puestos los ojos en Jesús, el autor y consumador de la fe...'}], comment:{author:'Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters',text:'La "carrera" (dromos) es vocablo del estadio. Hebreos 12 corre "con paciencia" mirando a Jesús. Pablo no se jacta: confiesa haber terminado lo que empezó. La perseverancia final es don tan gratuito como el arrepentimiento inicial. La carrera terminada es evidencia de la gracia que sostuvo cada paso.'} },
  { id:'k62', x:1460, y:1060, cat:'cristo', title:'He guardado la fe', ref:'2 Ti 4:7', verses:[{ref:'2 Ti 4:7',text:'He peleado la buena batalla, he acabado la carrera, he guardado la fe.'},{ref:'1 R 19:14',text:'Y él dijo: Yo he sido muy celoso por Jehová Dios de los ejércitos; porque los hijos de Israel han dejado tu pacto, han derribado tus altares, y han matado a espada a tus profetas; y sólo yo he quedado, y me buscan para quitarme la vida.'},{ref:'Ap 3:11',text:'He aquí, yo vengo pronto; retén lo que tienes, para que ninguno tome tu corona.'}], comment:{author:'Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)',text:'"Guardé la fe" (tetērēka tēn pistin) puede significar la fe subjetiva (mi fidelidad) u objetiva (el depósito doctrinal). Ambas se implican: guardar la doctrina requiere fidelidad personal. Apocalipsis 3:11 manda "retén lo que tienes". Elías creía haber quedado solo (1 R 19); Pablo confiesa que la fe permaneció intacta en él. El depósito se devuelve sin mella.'} },
  { id:'k63', x:1000, y:1180, cat:'esperanza', title:'Corona de justicia guardada', ref:'2 Ti 4:8', verses:[{ref:'2 Ti 4:8',text:'Por lo demás, me está guardada la corona de justicia, la cual me dará el Señor, juez justo, en aquel día; y no sólo a mí, sino también a todos los que aman su venida.'},{ref:'Is 62:3',text:'Y serás corona de gloria en la mano de Jehová, y diadema de reino en la mano del Dios tuyo.'},{ref:'Stg 1:12',text:'Bienaventurado el varón que soporta la tentación; porque cuando hayare aprobado, recibirá la corona de vida, que Dios ha prometido a los que le aman.'}], comment:{author:'Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)',text:'La "corona de justicia" (stephanos dikaiosynēs) no es premio a méritos sino recompensa a la fe que peleó. Santiago 1:12 promete la corona de vida a los que aman a Dios. La corona es "guardada" (apokeitai): ya está reservada. "Aquel día" es el tribunal de Cristo. La esperanza escatológica es colectiva: "a todos los que aman su venida".'} },
  { id:'k64', x:1230, y:1180, cat:'cristo', title:'El Señor, justo juez', ref:'2 Ti 4:8', verses:[{ref:'2 Ti 4:8',text:'...la cual me dará el Señor, juez justo, en aquel día; y no sólo a mí, sino también a todos los que aman su venida.'},{ref:'Gn 18:25',text:'Lejos de ti el hacer tal, que hagas morir al justo con el impío, y que sea el justo tratado como el impío; nunca tal hagas. El Juez de toda la tierra, ¿no ha de hacer lo que es justo?'},{ref:'Hch 17:31',text:'por cuanto ha establecido un día en el cual ha de juzgar al mundo con justicia, por aquel varón a quien designó, dando fe a todos con haberle levantado de los muertos.'}], comment:{author:'Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation',text:'El "juez justo" (dikaios kritēs) es título que Abraham reconoció (Gn 18:25). Pablo apela al mismo carácter divino en el umbral del martirio. Hechos 17:31 identifica al Juez: Cristo resucitado. La corona se entrega "en aquel día" del juicio. La esperanza cristiana no es evasiva: atraviesa el tribunal confiando en el Juez que ya fue justificado en el Espíritu (1 Ti 3:16).'} },
  { id:'k65', x:1460, y:1180, cat:'iglesia', title:'Demas me ha desamparado', ref:'2 Ti 4:10', verses:[{ref:'2 Ti 4:10',text:'Porque Demas, desamparándome, ha amado este mundo, y se ha ido a Tesalónica; Crescente, a Galacia, y Tito, a Dalmacia.'},{ref:'2 S 15:30-31',text:'Y David subía la cuesta del monte de los Olivos; y lloraba mientras subía, y tenía la cabeza cubierta, y descalzo. Y todo el pueblo que traía consigo cubría cada uno su cabeza, y subían llorando mientras iban. Entonces David dio aviso, diciendo: Ahitofel está entre los que conspiraron con Absalom contra David...'},{ref:'Col 4:14',text:'Os saluda Lucas el médico amado, y Demas.'}], comment:{author:'Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)',text:'Demas "amó este mundo" (agapēsas ton nyn aiōna): el mismo verbo del amor a la venida de Cristo (v.8). El amor se ordena o al mundo o a la parusía. Colosenses 4:14 lo nombraba colaborador; ahora desertó. Ahitofel prefigura al colaborador que traiciona. La apostasía de Demas duele como despedida íntima en la carta final.'} },
  { id:'k66', x:1000, y:1300, cat:'iglesia', title:'Lucas y Marcos con Pablo', ref:'2 Ti 4:11', verses:[{ref:'2 Ti 4:11',text:'Sólo Lucas está conmigo. Toma a Marcos y tráele contigo, porque me es útil para el ministerio.'},{ref:'Ec 4:9-10',text:'Mejores son dos que uno; porque tienen mejor paga de su trabajo. Porque si cayeren, el uno levantará a su compañero; pero ¡ay del solo! que cuando cayere, no habrá segundo que lo levante.'},{ref:'Hch 15:37-39',text:'Y Bernabé quería que también tomasen a Juan, el que tenía por sobrenombre Marcos; pero a Pablo no le parecía bien llevar consigo al que se había apartado desde Panfilia, y no había ido con ellos a la obra. Y hubo tal desavenencia entre ellos, que se separaron el uno del otro...'}], comment:{author:'Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)',text:'Lucas, el médico evangelista, es el último compañero del preso. Marcos, antes rechazado por Pablo (Hch 15:38), ahora es "útil para el ministerio". La reconciliación apostólica es signo de madurez: el Pablo del final repara el Pablo del medio. El ministerio no se sostiene en solitario: la cadena de colaboradores es la red de la predicación.'} },
  { id:'k67', x:1230, y:1300, cat:'iglesia', title:'El capote y los pergaminos', ref:'2 Ti 4:13', verses:[{ref:'2 Ti 4:13',text:'Trae, cuando vengas, el capote que dejé en Troas en casa de Carpo, y los libros, mayormente los pergaminos.'},{ref:'Pr 18:15',text:'Corazón entendido adquiere sabiduría, y el oído de los sabios busca la ciencia.'},{ref:'Col 4:16',text:'Cuando esta carta haya sido leída entre vosotros, haced que también se lea en la iglesia de los laodicenses, y que la de Laodicea la leáis también vosotros.'}], comment:{author:'Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction',text:'El preso pide tres cosas: capote (phailonēs) para el frío romano, libros (biblia) y pergaminos (membranas). Pablo no abandona la lectura al borde del martirio. Los pergaminos probablemente contienen las Escrituras hebreas. El pastor que muere sigue estudiando. El intelecto devoto no se jubila: el ministerio es aprendizaje hasta el último aliento.'} },
  { id:'k68', x:1460, y:1300, cat:'iglesia', title:'Alejandro el calderero', ref:'2 Ti 4:14-15', verses:[{ref:'2 Ti 4:14',text:'Alejandro el calderero me ha causado muchos males; el Señor le pague conforme a sus hechos.'},{ref:'Sal 109:4-5',text:'En pago de mi amor me han sido adversarios; mas yo oraba. Me devuelven mal por bien, y odio por mi amor.'},{ref:'Hch 19:33',text:'Entonces sacaron de entre la multitud a Alejandro, empujándole los judíos. Alejandro, pedido silencio con la mano, quería hacer su defensa ante el pueblo.'}], comment:{author:'Síntesis basada en Craig Keener · IVP Bible Background Commentary',text:'Alejandro el calderero (chalkews) probablemente denunció a Pablo en su primer juicio. El "el Señor le pague" no es venganza sino entrega al Juez justo (v.8). El Salmo 109 ya había modelado la oración del perseguido. La advertencia "guárdate tú también de él" muestra pastoralidad: Pablo protege a Timoteo del adversario común.'} },
  { id:'k69', x:1000, y:1420, cat:'cristo', title:'El Señor estuvo a mi lado', ref:'2 Ti 4:16-17', verses:[{ref:'2 Ti 4:17',text:'Pero el Señor estuvo a mi lado, y me dio fuerzas, para que por mí fuese cumplida la predicación, y que todos los gentiles la oyesen. Y fui librado de la boca del león.'},{ref:'Sal 22:1',text:'Dios mío, Dios mío, ¿por qué me has desamparado? ¿Por qué estás tan lejos de mi salvación y de las palabras de mi clamor?'},{ref:'Hch 23:11',text:'A la noche siguiente se le apareció el Señor y le dijo: Ten ánimo, Pablo, pues como has testificado de mí en Jerusalén, así es necesario que testifiques también en Roma.'}], comment:{author:'Síntesis basada en Dietrich Bonhoeffer · Discipulado',text:'El abandono humano ("todos me desampararon") replica el grito del Salmo 22. Pero "el Señor estuvo a mi lado" (parēgeneto): la presencia pascual de Cristo resucitado sostiene al preso. La predicación se cumple "por mí": el testigo encadenado es sujeto de la profecía. El león (Nerón o Satanás, 1 P 5:8) no devoró: el ministerio se completa antes del martirio.'} },
  { id:'k70', x:1230, y:1420, cat:'esperanza', title:'Me librará para su reino', ref:'2 Ti 4:18', verses:[{ref:'2 Ti 4:18',text:'Y el Señor me librará de toda obra mala, y me preservará para su reino celestial. A él sea gloria por los siglos de los siglos. Amén.'},{ref:'Sal 31:5',text:'En tu mano encomiendo mi espíritu; tú me has redimido, oh Jehová, Dios de verdad.'},{ref:'Ro 11:36',text:'Porque de él, y por él, y para él, son todas las cosas. A él sea la gloria por los siglos. Amén.'}], comment:{author:'Síntesis basada en Juan Crisóstomo · Homilías sobre 2 Timoteo',text:'La confianza final no es escapismo: "me librará de toda obra mala y me preservará para su reino celestial". Liberación ética y preservación escatológica en una sola frase. El Salmo 31 encomienda el espíritu; Pablo lo hace en clave de reino. La doxología cierra la carta como empezó: con la gracia y la gloria del Dios que salva.'} },
];

const CONNECTIONS = [
  ['k1','k2'],
  ['k2','k3'],
  ['k3','k4'],
  ['k4','k5'],
  ['k5','k6'],
  ['k6','k7'],
  ['k7','k8'],
  ['k8','k9'],
  ['k9','k10'],
  ['k10','k11'],
  ['k11','k12'],
  ['k12','k13'],
  ['k13','k14'],
  ['k14','k15'],
  ['k15','k16'],
  ['k16','k17'],
  ['k17','k18'],
  ['k6','k9'],
  ['k10','k16'],
  ['k18','k19'],
  ['k19','k20'],
  ['k20','k21'],
  ['k21','k22'],
  ['k22','k23'],
  ['k23','k24'],
  ['k24','k25'],
  ['k25','k26'],
  ['k26','k27'],
  ['k27','k28'],
  ['k28','k29'],
  ['k29','k30'],
  ['k30','k31'],
  ['k31','k32'],
  ['k32','k33'],
  ['k33','k34'],
  ['k34','k35'],
  ['k35','k36'],
  ['k21','k23'],
  ['k27','k33'],
  ['k36','k37'],
  ['k37','k38'],
  ['k38','k39'],
  ['k39','k40'],
  ['k40','k41'],
  ['k41','k42'],
  ['k42','k43'],
  ['k43','k44'],
  ['k44','k45'],
  ['k45','k46'],
  ['k46','k47'],
  ['k47','k48'],
  ['k48','k49'],
  ['k49','k50'],
  ['k50','k51'],
  ['k51','k52'],
  ['k52','k53'],
  ['k41','k42'],
  ['k48','k49'],
  ['k53','k54'],
  ['k54','k55'],
  ['k55','k56'],
  ['k56','k57'],
  ['k57','k58'],
  ['k58','k59'],
  ['k59','k60'],
  ['k60','k61'],
  ['k61','k62'],
  ['k62','k63'],
  ['k63','k64'],
  ['k64','k65'],
  ['k65','k66'],
  ['k66','k67'],
  ['k67','k68'],
  ['k68','k69'],
  ['k69','k70'],
  ['k60','k62'],
  ['k63','k64'],
  ['k1','k70'],
  ['k8','k20'],
  ['k9','k21'],
  ['k10','k25'],
  ['k12','k27'],
  ['k13','k28'],
  ['k14','k63'],
  ['k15','k55'],
  ['k16','k60'],
  ['k17','k49'],
  ['k18','k50'],
  ['k20','k47'],
  ['k24','k54'],
  ['k30','k55'],
  ['k33','k17'],
  ['k34','k50'],
  ['k35','k58'],
  ['k37','k56'],
  ['k39','k57'],
  ['k45','k59'],
  ['k48','k51'],
  ['k49','k55'],
  ['k50','k62'],
  ['k55','k58'],
  ['k56','k57'],
  ['k60','k70'],
  ['k63','k64'],
  ['k69','k70'],
  ['k9','k55'],
  ['k12','k70'],
];

const CLUSTERS = [
  [
    0,
    "SALUDO, GRATITUD, ENCENDIDO DEL DON · 2 Ti 1:1-18",
    "Saludo, gratitud y encendido del don",
    "2 Ti 1:1-18",
    "apóstol por voluntad de Dios, promesa de vida, limpia conciencia, fe de Loida y Eunice, aviva el don, espíritu de poder, no te avergüences, Dios salvó y llamó, Cristo abolió la muerte, retén la forma de las sanas palabras, guarda el depósito, Onesíforo"
  ],
  [
    1,
    "SUFRIMIENTO, SOLDADO, OBRERO APROBADO · 2 Ti 2:1-26",
    "Sufrimiento, soldado y obrero aprobado",
    "2 Ti 2:1-26",
    "esfuérzate en la gracia, encarga a hombres fieles, soldado, atleta, labrador, acuérdate de Jesucristo, descendencia de David, palabra no presa, por los escogidos, palabra fiel, él permanece fiel, obrero aprobado, Himeneo y Fileto, fundamento firme, vasos de honra, huye pasiones juveniles, siervo del Señor"
  ],
  [
    2,
    "APOSTASÍA DE LOS ÚLTIMOS DÍAS, ESCRITURA · 2 Ti 3:1-17",
    "Apostasía de los últimos días y Escritura",
    "2 Ti 3:1-17",
    "tiempos peligrosos, catálogo de vicios, apariencia de piedad, Jannes y Jambres, mi doctrina y padecimientos, todos los piadosos padecerán persecución, permanece en lo aprendido, Sagradas Escrituras, inspirada por Dios, hombre de Dios perfecto"
  ],
  [
    3,
    "PREDICA LA PALABRA, COMBATE TERMINADO · 2 Ti 4:1-22",
    "Predica la palabra y combate terminado",
    "2 Ti 4:1-22",
    "te encargo delante de Dios, predica la palabra, no sufrirán sana doctrina, sé sobrio, derramado en libación, he peleado la buena batalla, corona de justicia, Demas me ha desamparado, Lucas y Marcos, Alejandro el calderero, el Señor me librará, reino celestial"
  ]
];

const INTRO = {
  "title": "2 Timoteo",
  "subtitle": "El último testamento de Pablo · 4 grupos temáticos",
  "summary": "2 Timoteo es el testamento pastoral de Pablo, escrito desde una cárcel romana poco antes de su martirio (ca. 66-67 d.C.). La carta articula la sucesión apostólica (\"lo que has oído de mí ante muchos testigos, encarga a hombres fieles\", 2:2), el encendimiento del don carismático (\"aviva el fuego del don de Dios\", 1:6), la fidelidad al depósito en medio de la apostasía (\"guarda el buen depósito por el Espíritu Santo\", 1:14), la triple metáfora del ministerio como soldado, atleta y labrador (2:3-6), el fundamento firme de Dios con su doble sello (2:19), la apostasía de los postreros días (3:1-9), la inspiración divina de toda la Escritura (3:16-17), el mandato solemne a predicar la palabra (4:1-2), y la confesión final del combate terminado: \"he peleado la buena batalla, he acabado la carrera, he guardado la fe\" (4:7). La palabra clave es \"depósito\" (parathēkē): el evangelio confiado que se custodia, se transmite y se devuelve intacto. La carta no es nostalgia sino legado: el anciano preso pasa la antorcha al joven timorato, asegurándole que la cadena de la gracia no se romperá.",
  "why_order": "El orden sigue el flujo de la carta. (1) Pablo abre con saludo apostólico, promesa de vida, acción de gracias por la fe heredada de Loida y Eunice, el mandato de avivar el don, el espíritu de poder contra la cobardía, la confesión \"no me avergüenzo porque sé a quién he creído\", el encargo de retener la forma de las sanas palabras y guardar el depósito, y el contraste entre Asia que desertó y Onesíforo que lo buscó (1:1-18). (2) La exhortación a esforzarse en la gracia, encadenamiento cuádruple de transmisión (\"Pablo → Timoteo → hombres fieles → otros\"), las tres metáforas del ministerio (soldado, atleta, labrador), la memoria de Cristo davídico y resucitado, la paradoja del preso cuya palabra no está presa, el himno bautismal \"si morimos con él, reinaremos\", la fidelidad ontológica de Dios, el obrero aprobado que traza bien la palabra, la gangrena de Himeneo y Fileto, el fundamento firme con doble sello, los vasos de honra y la limpieza pastoral, huir y seguir, y el siervo del Señor que no contiende (2:1-26). (3) La apostasía de los postreros días con catálogo de vicios, la apariencia de piedad sin poder, Jannes y Jambres como tipología, la biografía apostólica como curriculum, la certeza de que todos los piadosos padecerán persecución, el mandato de permanecer en lo aprendido, las Sagradas Escrituras desde la niñez, la inspiración divina \"theopneustos\" y la utilidad cuádruple de la Escritura para hacer perfecto al hombre de Dios (3:1-17). (4) El encargo solemne delante de Dios y de Cristo juez, el mandato \"predica la palabra\" a tiempo y fuera de tiempo, la advertencia de la comezón de oír, la orden de ser sobrio y cumplir el ministerio, la confesión del libación próxima, el combate terminado en tres perfectos, la corona de justicia guardada para los que aman la venida, los nombres de los colaboradores (Demas desertor, Lucas fiel, Marcos reconciliado), el capote y los pergaminos, Alejandro el calderero, el abandono humano y la presencia divina, y la doxología final al Señor que libra y preserva para su reino celestial (4:1-22)."
};

const VERSIONS = {
  "2ti-1:7": {
    "rvr1960": "Porque no nos ha dado Dios espíritu de cobardía, sino de poder, amor y dominio propio.",
    "nvi": "Pues Dios no nos ha dado un espíritu de timidez, sino de poder, amor y dominio propio.",
    "lbla": "Because God has not given us a spirit of timidity, but of power and love and discipline.",
    "note": "La RVR 'cobardía' (deilía, hapax NT) es más fuerte que la NVI 'timidez'. La LBLA aquí traduce 'discipline' (inglés) para sōphronismos. La tríada operativa del Espíritu es la misma. La 'cobardía' que el Espíritu no da es la que rehúye el testimonio público (cf. v.8 'no te avergüences'). El 'sōphronismos' combina sobriedad y autodisciplina, virtud del soldado y del pastor."
  },
  "2ti-1:10": {
    "rvr1960": "pero que ahora ha sido manifestada por la aparición de nuestro Salvador Jesucristo, el cual quitó la muerte y sacó a la luz la vida y la inmortalidad por el evangelio.",
    "nvi": "pero que ahora ha sido revelada por la manifestación de nuestro Salvador Cristo Jesús, quien destruyó la muerte y sacó a la luz la vida y la inmortalidad por medio del evangelio.",
    "lbla": "ahora ha sido manifestada por la aparición de nuestro Salvador Cristo Jesús, quien abolió la muerte y sacó a la luz la vida y la inmortalidad por medio del evangelio.",
    "note": "RVR 'quitó' vs NVI 'destruyó' vs LBLA 'abolió': el griego 'katargēsas' significa privar de eficacia, no erradicar físicamente. La muerte sigue obrando pero perdió su aguijón. La 'epiphaneia' del Salvador cumple la promesa de Is 25:8. La vida y la inmortalidad se iluminan 'por el evangelio': la predicación es lámpara pascual."
  },
  "2ti-1:12": {
    "rvr1960": "Por lo cual asimismo padezco esto; pero no me avergüenzo, porque yo sé a quién he creído, y estoy seguro que es poderoso para guardar mi depósito para aquel día.",
    "nvi": "Por eso sufro todo esto; pero no me avergüenzo, porque yo sé en quién he creído, y estoy convencido de que él es poderoso para guardar hasta aquel día lo que he confiado a su cuidado.",
    "lbla": "Por lo cual también sufro estas cosas; pero no me avergüenzo, porque yo sé a quién he creído y estoy persuadido de que es poderoso para guardar lo que le he confiado hasta aquel día.",
    "note": "RVR 'sé a quién' vs NVI 'sé en quién': el griego 'hō' (dativo) admite ambas lecturas. RVR/LBLA 'mi depósito' vs NVI 'lo que he confiado a su cuidado': 'parathēkē' es ambiguo y la NVI desambigua en sentido subjetivo (lo que Pablo confió a Dios). Ambas lecturas teológicas son válidas: Dios guarda tanto al apóstol como al evangelio."
  },
  "2ti-2:2": {
    "rvr1960": "Lo que has oído de mí ante muchos testigos, esto encarga a hombres fieles que sean idóneos para enseñar también a otros.",
    "nvi": "Lo que me has oído decir en presencia de muchos testigos, encárgalo a hombres fieles que, a su vez, estén capacitados para enseñar a otros.",
    "lbla": "Lo que has oído de mí en presencia de muchos testigos, esto encarga a hombres fieles que sean idóneos para enseñar también a otros.",
    "note": "Las tres versiones coinciden. NVI 'me has oído decir' invierte el orden: el griego 'par' emou' (de mí / junto a mí) es correctamente traducido por RVR/LBLA. 'Idóneos' (hikanoi) es más que 'capacitados' (NVI): incluye madurez y aptitud. El eslabón cuádruple (Pablo-Timoteo-hombres fieles-otros) funda la sucesión apostólica pedagógica."
  },
  "2ti-2:15": {
    "rvr1960": "Procura con diligencia presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse, que usa bien la palabra de verdad.",
    "nvi": "Esfuérzate por presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse y que interpreta rectamente la palabra de verdad.",
    "lbla": "Esfuérzate para presentarte a Dios aprobado, como obrero que no tiene de qué avergonzarse, que maneja con precisión la palabra de verdad.",
    "note": "RVR 'usa bien' vs NVI 'interpreta rectamente' vs LBLA 'maneja con precisión': el hapax 'orthotomeō' (cortar recto) es difícil. La imagen del cantero o del sacerdote que parte recto el pan sugiere trazado cuidadoso. NVI 'interpreta' acentúa lo hermenéutico; LBLA 'precisión' lo artesanal. 'Dokimos' (aprobado) opone a 'adokimos' (réprobo) de 3:8."
  },
  "2ti-2:19": {
    "rvr1960": "Pero el fundamento de Dios está firme, teniendo este sello: Conoce el Señor a los que son suyos; y: Apártese de iniquidad todo aquel que invoca el nombre de Cristo.",
    "nvi": "A pesar de todo, el fundamento de Dios se mantiene firme y lleva el siguiente sello: «El Señor conoce a los suyos», y «Que se aparte de la maldad todo el que invoca el nombre del Señor».",
    "lbla": "Sin embargo, el fundamento firme de Dios se mantiene, teniendo este sello: El Señor conoce a los que son suyos, y: Apártese de maldad todo aquel que invoca el nombre del Señor.",
    "note": "Las tres traducciones preservan el doble sello del fundamento. RVR 'nombre de Cristo' (variante textual 'Christou') vs NVI/LBLA 'nombre del Señor' (lectura más probable 'kyriou'). La primera cita alude a Nm 16:5 (Coré); la segunda combina Nm 16 con Is 26:13 / Lm 3:55-57. Elección y santidad son los dos sellos inseparables del fundamento."
  },
  "2ti-3:16": {
    "rvr1960": "Toda la Escritura es inspirada por Dios, y útil para enseñar, para redargüir, para corregir, para instruir en justicia,",
    "nvi": "Toda la Escritura es inspirada por Dios y útil para enseñar, para reprender, para corregir y para instruir en la justicia,",
    "lbla": "Toda Escritura es inspirada por Dios y útil para enseñar, para reprender, para corregir, para instruir en justicia,",
    "note": "RVR 'Toda la Escritura' (con artículo) vs LBLA 'Toda Escritura' (sin artículo): el griego 'pasa graphē' admite ambas lecturas. La lectura RVR asume canon cerrado; la LBLA cada escritura particular. 'Theopneustos' es hapax NT que significa 'exhalada por Dios', no 'inspiradora'. Las cuatro utilidades son dos positivas (enseñar, instruir) y dos negativas (reprender, corregir)."
  },
  "2ti-4:7": {
    "rvr1960": "He peleado la buena batalla, he acabado la carrera, he guardado la fe.",
    "nvi": "He peleado la buena batalla, he terminado la carrera, he guardado la fe.",
    "lbla": "He peleado la buena batalla, he terminado la carrera, he guardado la fe.",
    "note": "Las tres traducciones son prácticamente idénticas. Tres verbos en perfecto indicativo griego: 'ēgōnismai', 'teteleka', 'tetērēka'. El perfecto describe acción pasada con resultado permanente: logro consolidado. La 'agōn' es combate del atleta, no guerra militar. Guardar la fe es devolver el depósito intacto (cf. 1:12 'parathēkē')."
  },
  "2ti-4:8": {
    "rvr1960": "Por lo demás, me está guardada la corona de justicia, la cual me dará el Señor, juez justo, en aquel día; y no sólo a mí, sino también a todos los que aman su venida.",
    "nvi": "Por lo demás, me espera la corona de justicia que el Señor, el Juez justo, me otorgará en aquel día; y no sólo a mí, sino también a todos los que con amor hayan aguardado su venida.",
    "lbla": "en el futuro me está reservada la corona de justicia que el Señor, el Juez justo, me entregará en aquel día; y no sólo a mí, sino también a todos los que aman su venida.",
    "note": "RVR 'me está guardada' vs NVI 'me espera' vs LBLA 'me está reservada': el griego 'apokeitai' combina los tres matices (estar depositado, reservado, esperando). 'Stephanos dikaiosynēs' es corona del vencedor en los juegos. La esperanza es colectiva: 'a todos los que aman su epifanía'. La corona no es premio a méritos sino recompensa a la fe que amó la parusía."
  }
};

const ORIGINAL_TEXTS = {
  "2ti-1:7": {
    "greek": "οὐ γὰρ ἔδωκεν ἡμῖν ὁ θεὸς πνεῦμα δειλίας ἀλλὰ δυνάμεως καὶ ἀγάπης καὶ σωφρονισμοῦ",
    "translit": "ou gar edōken hēmin ho theos pneuma deilias alla dynameōs kai agapēs kai sōphronismou",
    "interlinear": [
      {
        "greek": "οὐ γὰρ ἔδωκεν",
        "translit": "ou gar edōken",
        "gloss": "no (pues) dio",
        "parse": "adverbio + conjunción + aoristo indicativo (didōmi = dar)"
      },
      {
        "greek": "ὁ θεὸς",
        "translit": "ho theos",
        "gloss": "Dios",
        "parse": "artículo + nominativo"
      },
      {
        "greek": "πνεῦμα δειλίας",
        "translit": "pneuma deilias",
        "gloss": "espíritu de cobardía",
        "parse": "acusativo + genitivo (deilía = cobardía, hapax NT)"
      },
      {
        "greek": "ἀλλὰ δυνάμεως",
        "translit": "alla dynameōs",
        "gloss": "sino de poder",
        "parse": "conjunción + genitivo (dynamis = poder)"
      },
      {
        "greek": "ἀγάπης",
        "translit": "agapēs",
        "gloss": "(y de) amor",
        "parse": "genitivo (agapē)"
      },
      {
        "greek": "σωφρονισμοῦ",
        "translit": "sōphronismou",
        "gloss": "(y de) dominio propio",
        "parse": "genitivo (sōphronismos = sobriedad disciplinada, hapax NT)"
      }
    ],
    "note": "La tríada operativa del Espíritu: poder, amor, dominio propio. La 'cobardía' (deilía) es hapax neotestamentario, ligado en griego al miedo cobarde que rehúye el testimonio. El 'sōphronismos' no es mera templanza sino disciplina auto-impositiva: el ministerio requiere dominio del propio espíritu. Pablo opone a la cárcel y al martirio cercano no espíritu de huida sino Espíritu capaz de comparecer."
  },
  "2ti-1:9": {
    "greek": "τοῦ σώσαντος ἡμᾶς καὶ καλέσαντος κλήσει ἁγίᾳ, οὐ κατὰ τὰ ἔργα ἡμῶν ἀλλὰ κατὰ πρόθεσιν ἰδίαν καὶ χάριν τὴν δοθεῖσαν ἡμῖν ἐν Χριστῷ Ἰησοῦ πρὸ χρόνων αἰωνίων",
    "translit": "tou sōsantos hēmas kai kalesantos klēsei hagia, ou kata ta erga hēmōn alla kata prothesin idian kai charin tēn dotheisan hēmin en Christō Iēsou pro chronōn aiōniōn",
    "interlinear": [
      {
        "greek": "τοῦ σώσαντος ἡμᾶς",
        "translit": "tou sōsantos hēmas",
        "gloss": "del que nos salvó",
        "parse": "artículo + aoristo participio + acusativo (sōzō = salvar)"
      },
      {
        "greek": "καλέσαντος κλήσει ἁγίᾳ",
        "translit": "kalesantos klēsei hagia",
        "gloss": "y nos llamó con llamamiento santo",
        "parse": "aoristo participio + dativo + dativo (kaleō = llamar, klēsis = vocación)"
      },
      {
        "greek": "οὐ κατὰ τὰ ἔργα ἡμῶν",
        "translit": "ou kata ta erga hēmōn",
        "gloss": "no conforme a nuestras obras",
        "parse": "adverbio + preposición + acusativo + genitivo"
      },
      {
        "greek": "ἀλλὰ κατὰ πρόθεσιν ἰδίαν",
        "translit": "alla kata prothesin idian",
        "gloss": "sino según propósito suyo",
        "parse": "conjunción + preposición + acusativo + adjetivo (prothesis = propósito, idios = propio)"
      },
      {
        "greek": "χάριν τὴν δοθεῖσαν",
        "translit": "charin tēn dotheisan",
        "gloss": "gracia la dada",
        "parse": "acusativo + artículo + aoristo participio pasivo (charis, didōmi)"
      },
      {
        "greek": "πρὸ χρόνων αἰωνίων",
        "translit": "pro chronōn aiōniōn",
        "gloss": "antes de los tiempos eternos",
        "parse": "preposición + genitivo + genitivo (chronos, aiōnios)"
      }
    ],
    "note": "El pacto de redención eterno: la gracia fue 'dada en Cristo' antes de la creación. 'Próthesis' (propósito) es el designio divino anterior a toda obra humana. El 'klēsis hagia' (llamamiento santo) une salvación y vocación: la gracia que rescata es la gracia que comisiona. La elección no es fría sino 'en Cristo Jesús': el Hijo es el locus eterno del decreto."
  },
  "2ti-1:10": {
    "greek": "φανερωθείσης δὲ νῦν διὰ τῆς ἐπιφανείας τοῦ σωτῆρος ἡμῶν Χριστοῦ Ἰησοῦ, καταργήσαντος μὲν τὸν θάνατον φωτίσαντος δὲ ζωῆν καὶ ἀφθαρσίαν διὰ τοῦ εὐαγγελίου",
    "translit": "phanerōtheisēs de nyn dia tēs epiphaneias tou sōtēros hēmōn Christou Iēsou, katargēsantos men ton thanaton phōtisantos de zōēn kai aphtharsian dia tou euangeliou",
    "interlinear": [
      {
        "greek": "φανερωθείσης δὲ νῦν",
        "translit": "phanerōtheisēs de nyn",
        "gloss": "manifestada pero ahora",
        "parse": "aoristo participio pasivo + conjunción + adverbio (phaneroō = manifestar)"
      },
      {
        "greek": "διὰ τῆς ἐπιφανείας",
        "translit": "dia tēs epiphaneias",
        "gloss": "por la aparición",
        "parse": "preposición + genitivo (epiphaneia = manifestación visible)"
      },
      {
        "greek": "τοῦ σωτῆρος ἡμῶν Χριστοῦ Ἰησοῦ",
        "translit": "tou sōtēros hēmōn Christou Iēsou",
        "gloss": "de nuestro Salvador Cristo Jesús",
        "parse": "genitivos"
      },
      {
        "greek": "καταργήσαντος μὲν τὸν θάνατον",
        "translit": "katargēsantos men ton thanaton",
        "gloss": "que anuló por un lado la muerte",
        "parse": "aoristo participio + partícula + acusativo (katargeō = anular)"
      },
      {
        "greek": "φωτίσαντος δὲ ζωῆν καὶ ἀφθαρσίαν",
        "translit": "phōtisantos de zōēn kai aphtharsian",
        "gloss": "y por otro iluminó vida e inmortalidad",
        "parse": "aoristo participio + partícula + acusativo + acusativo (phōtizō, zōē, aphtharsia)"
      },
      {
        "greek": "διὰ τοῦ εὐαγγελίου",
        "translit": "dia tou euangeliou",
        "gloss": "por el evangelio",
        "parse": "preposición + genitivo"
      }
    ],
    "note": "La epifanía del Salvador cumple dos actos: 'katargeō' (anular, privar de eficacia) la muerte y 'phōtizō' (iluminar) vida e inmortalidad. La muerte no fue erradicada físicamente pero fue despojada de su aguijón. La salvación se ilumina 'por el evangelio': la predicación es la lámpara que revela la vida ya disponible. Pablo en el umbral del martirio cita esta cristología pascual como coraza."
  },
  "2ti-1:12": {
    "greek": "δι’ αὐτὸ καὶ ταῦτα πάσχω· ἀλλ’ οὐκ ἐπαισχύνομαι, οἶδα γὰρ ᾧ πεπίστευκα, καὶ πέπεισμαι ὅτι δυνατός ἐστιν τὴν παραθήκην μου φυλάξαι εἰς ἐκείνην τὴν ἡμέραν",
    "translit": "di' auto kai tauta paschō; all' ouk epaischynomai, oida gar hō pepisteuka, kai pepeismai hoti dynatos estin tēn parathēkēn mou phylaxai eis ekeinēn tēn hēmeran",
    "interlinear": [
      {
        "greek": "δι’ αὐτὸ καὶ ταῦτα πάσχω",
        "translit": "di' auto kai tauta paschō",
        "gloss": "por esto también padezco esto",
        "parse": "preposición + acusativo + adverbio + acusativo + presente indicativo (paschō = padecer)"
      },
      {
        "greek": "ἀλλ’ οὐκ ἐπαισχύνομαι",
        "translit": "all' ouk epaischynomai",
        "gloss": "pero no me avergüenzo",
        "parse": "conjunción + adverbio + presente medio indicativo (epaischynomai)"
      },
      {
        "greek": "οἶδα γὰρ ᾧ πεπίστευκα",
        "translit": "oida gar hō pepisteuka",
        "gloss": "sé pues a quién he creído",
        "parse": "perfecto indicativo + conjunción + dativo relativo + perfecto indicativo (pepisteuka = he creído)"
      },
      {
        "greek": "καὶ πέπεισμαι",
        "translit": "kai pepeismai",
        "gloss": "y estoy persuadido",
        "parse": "perfecto pasivo indicativo (peithō)"
      },
      {
        "greek": "ὅτι δυνατός ἐστιν",
        "translit": "hoti dynatos estin",
        "gloss": "que poderoso es",
        "parse": "conjunción + adjetivo + presente indicativo (dynatos)"
      },
      {
        "greek": "τὴν παραθήκην μου φυλάξαι",
        "translit": "tēn parathēkēn mou phylaxai",
        "gloss": "mi depósito guardar",
        "parse": "acusativo + genitivo + aoristo infinitivo (parathēkē = depósito, phylaxai = guardar)"
      },
      {
        "greek": "εἰς ἐκείνην τὴν ἡμέραν",
        "translit": "eis ekeinēn tēn hēmeran",
        "gloss": "para aquel día",
        "parse": "preposición + acusativo demostrativo + acusativo"
      }
    ],
    "note": "El grito de confianza del preso. 'Oida hō pepisteuka' (sé a quién he creído): la fe es relacional, no asentimiento a proposiciones. 'Parathēkē' (depósito) puede entenderse como lo que Pablo confió a Dios (su vida y ministerio) o lo que Dios confió a Pablo (el evangelio). Ambos sentidos convergen: el mismo Dios que guardó el depósito apostólico guardará al apóstol. 'Aquel día' es el tribunal de Cristo."
  },
  "2ti-2:2": {
    "greek": "ἃ ἤκουσας παρ’ ἐμοῦ διὰ πολλῶν μαρτύρων, ταῦτα παράθου πιστοῖς ἀνθρώποις, οἵτινες ἱκανοὶ ἔσονται καὶ ἑτέρους διδάξαι",
    "translit": "ha ēkousas par' emou dia pollōn martyrōn, tauta parathou pistois anthrōpois, hoitines hikanoi esontai kai heterous didaxai",
    "interlinear": [
      {
        "greek": "ἃ ἤκουσας",
        "translit": "ha ēkousas",
        "gloss": "lo que oíste",
        "parse": "acusativo relativo + aoristo indicativo (akouō)"
      },
      {
        "greek": "παρ’ ἐμοῦ",
        "translit": "par' emou",
        "gloss": "de mí / junto a mí",
        "parse": "preposición + genitivo"
      },
      {
        "greek": "διὰ πολλῶν μαρτύρων",
        "translit": "dia pollōn martyrōn",
        "gloss": "ante muchos testigos",
        "parse": "preposición + genitivo plural (martys = testigo)"
      },
      {
        "greek": "ταῦτα παράθου",
        "translit": "tauta parathou",
        "gloss": "esto confía / encarga",
        "parse": "acusativo + aoristo imperativo medio (paratithēmi = confiar)"
      },
      {
        "greek": "πιστοῖς ἀνθρώποις",
        "translit": "pistois anthrōpois",
        "gloss": "a hombres fieles",
        "parse": "dativo + dativo (pistos, anthrōpos)"
      },
      {
        "greek": "οἵτινες ἱκανοὶ ἔσονται",
        "translit": "hoitines hikanoi esontai",
        "gloss": "que idóneos serán",
        "parse": "pronombre relativo + adjetivo + futuro indicativo (hikanos = suficiente, idóneo)"
      },
      {
        "greek": "καὶ ἑτέρους διδάξαι",
        "translit": "kai heterous didaxai",
        "gloss": "también a otros enseñar",
        "parse": "adverbio + acusativo + aoristo infinitivo (didaskō)"
      }
    ],
    "note": "El eslabón cuádruple de la sucesión apostólica: Pablo → Timoteo → hombres fieles → otros. 'Paratithēmi' evoca el depósito del evangelio (cf. 1:14 'parathēkē'). La transmisión no es privada sino pública ('ante muchos testigos'), desmintiendo la gnosis secreta. El criterio de selección es doble: fidelidad y capacidad de enseñar. La cadena se rompe cuando el receptor olvida que es puente."
  },
  "2ti-2:8": {
    "greek": "μνημόνευε Ἰησοῦν Χριστὸν ἐγηγερμένον ἐκ νεκρῶν ἐκ σπέρματος Δαυεὶδ κατὰ τὸ εὐαγγέλιόν μου",
    "translit": "mnēmoneue Iēsoun Christon egēgermenon ek nekrōn ek spermatos Daueid kata to euangelion mou",
    "interlinear": [
      {
        "greek": "μνημόνευε",
        "translit": "mnēmoneue",
        "gloss": "recuerda / ten presente",
        "parse": "presente imperativo (mnēmoneuō = recordar)"
      },
      {
        "greek": "Ἰησοῦν Χριστὸν",
        "translit": "Iēsoun Christon",
        "gloss": "a Jesucristo",
        "parse": "acusativo + acusativo"
      },
      {
        "greek": "ἐγηγερμένον ἐκ νεκρῶν",
        "translit": "egēgermenon ek nekrōn",
        "gloss": "resucitado de los muertos",
        "parse": "perfecto participio pasivo + preposición + genitivo (egeirō = levantar)"
      },
      {
        "greek": "ἐκ σπέρματος Δαυεὶδ",
        "translit": "ek spermatos Daueid",
        "gloss": "del linaje de David",
        "parse": "preposición + genitivo + genitivo (sperma = descendencia)"
      },
      {
        "greek": "κατὰ τὸ εὐαγγέλιόν μου",
        "translit": "kata to euangelion mou",
        "gloss": "conforme a mi evangelio",
        "parse": "preposición + acusativo + genitivo"
      }
    ],
    "note": "El núcleo cristológico casi credo: descendencia davídica (encarnación, pacto con David) + resurrección (vindicación, exaltación). El verbo 'egeirō' en perfecto participio indica acción consumada con efecto permanente: Cristo permanece resucitado. 'Mi evangelio' no es propiedad privada sino el evangelio apostólico recibido y predicado. La memoria cristológica es antídoto contra el gnosticismo que espiritualiza la encarnación."
  },
  "2ti-2:11-13": {
    "greek": "πιστὸς ὁ λόγος· εἰ γὰρ συναπεθάνομεν, καὶ συζήσομεν· εἰ ὑπομένομεν, καὶ συμβασιλεύσομεν· εἰ ἀρνησόμεθα, κἀκεῖνος ἀρνήσεται ἡμᾶς· εἰ ἀπιστοῦμεν, ἐκεῖνος πιστὸς μένει, καὶ γὰρ ἀρνήσασθαι ἑαυτὸν οὐ δύναται",
    "translit": "pistos ho logos; ei gar synapethanomen, kai syzēsomen; ei hypomenomen, kai symbasileusomen; ei arnesometha, kakeinos arnēsetai hēmas; ei apistoumen, ekeinos pistos menei, kai gar arnēsasthai heauton ou dynatai",
    "interlinear": [
      {
        "greek": "πιστὸς ὁ λόγος",
        "translit": "pistos ho logos",
        "gloss": "fiel (es) la palabra",
        "parse": "adjetivo + artículo + nominativo (pistos, logos)"
      },
      {
        "greek": "εἰ γὰρ συναπεθάνομεν, καὶ συζήσομεν",
        "translit": "ei gar synapethanomen, kai syzēsomen",
        "gloss": "si pues co-morimos, también co-viviremos",
        "parse": "condición + conjunción + aoristo indicativo + partícula + futuro indicativo (synapothnēskō, syzaō)"
      },
      {
        "greek": "εἰ ὑπομένομεν, καὶ συμβασιλεύσομεν",
        "translit": "ei hypomenomen, kai symbasileusomen",
        "gloss": "si perseveramos, también co-reinaremos",
        "parse": "condición + presente indicativo + partícula + futuro (hypomenō, symbasileuō)"
      },
      {
        "greek": "εἰ ἀρνησόμεθα, κἀκεῖνος ἀρνήσεται ἡμᾶς",
        "translit": "ei arnesometha, kakeinos arnēsetai hēmas",
        "gloss": "si negaremos, también él nos negará",
        "parse": "condición + futuro medio + partícula + futuro medio (arneomai)"
      },
      {
        "greek": "εἰ ἀπιστοῦμεν, ἐκεῖνος πιστὸς μένει",
        "translit": "ei apistoumen, ekeinos pistos menei",
        "gloss": "si somos infieles, él fiel permanece",
        "parse": "condición + presente + nominativo + adjetivo + presente (apisteō, pistos, menō)"
      },
      {
        "greek": "καὶ γὰρ ἀρνήσασθαι ἑαυτὸν οὐ δύναται",
        "translit": "kai gar arnēsasthai heauton ou dynatai",
        "gloss": "pues negarse a sí mismo no puede",
        "parse": "partículas + aoristo infinitivo + acusativo reflexivo + adverbio + presente medio (dynatai)"
      }
    ],
    "note": "El himno bautismal de cuatro estrofas con dos pares paralelos y dos antitéticos. Co-muerte y co-vida; perseverancia y co-reino; negación y contranegación; infidelidad humana y fidelidad ontológica divina. La última cláusula es teológicamente densa: Dios no puede negarse a sí mismo porque su ser es fidelidad. La apostasía humana no anula la alianza, aunque sí acarrea juicio."
  },
  "2ti-2:15": {
    "greek": "σπούδασον σεαυτὸν δόκιμον παραστῆσαι τῷ θεῷ, ἐργάτην ἀναπαυσούμενον, ὀρθοτομοῦντα τὸν λόγον τῆς ἀληθείας",
    "translit": "spoudason seauton dokimon parastēsai tō theō, ergatēn anepaischynomēnon, orthotomounta ton logon tēs alētheias",
    "interlinear": [
      {
        "greek": "σπούδασον σεαυτὸν δόκιμον παραστῆσαι",
        "translit": "spoudason seauton dokimon parastēsai",
        "gloss": "esfuérzate a ti mismo aprobado presentar",
        "parse": "aoristo imperativo + acusativo reflexivo + acusativo + aoristo infinitivo (spoudazō, dokimos, paristēmi)"
      },
      {
        "greek": "τῷ θεῷ",
        "translit": "tō theō",
        "gloss": "a Dios",
        "parse": "artículo + dativo"
      },
      {
        "greek": "ἐργάτην ἀναπαυσούμενον",
        "translit": "ergatēn anepaischynomēnon",
        "gloss": "obrero que no se avergüenza",
        "parse": "acusativo + presente participio medio (ergatēs = obrero, anepaischynomai = no avergonzarse, hapax)"
      },
      {
        "greek": "ὀρθοτομοῦντα τὸν λόγον τῆς ἀληθείας",
        "translit": "orthotomounta ton logon tēs alētheias",
        "gloss": "que corta rectamente la palabra de la verdad",
        "parse": "presente participio + acusativo + genitivo (orthotomeō = cortar recto, hapax NT)"
      }
    ],
    "note": "El mandato paradigmático al obrero pastoral. 'Dokimos' (aprobado, probado) opone a 'adokimos' (réprobo) de 3:8. 'Orthotomeō' es hapax neotestamentario que evoca al cantero que traza surcos rectos o al sacerdote que parte recto el pan de la proposición. La ortodoxia es labor artesanal: precisa, sin desvíos. La aprobación es 'ante Dios', no ante auditorio."
  },
  "2ti-2:19": {
    "greek": "ὁ στερεὸς δὲ θεμέλιος τοῦ θεοῦ ἔστηκεν, ἔχων σφραγῖδα ταύτην· ἔγνω κύριος τοὺς ὄντας αὐτοῦ, καί· ἀποστήτω ἀπὸ ἀδικίας πᾶς ὁ ὀνομάζων τὸ ὄνομα κυρίου",
    "translit": "ho stereos de themelios tou theou estēken, echōn sphragida tautēn; egnō kyrios tous ontas autou, kai; apostētō apo adikias pas ho onomazōn to onoma kyriou",
    "interlinear": [
      {
        "greek": "ὁ στερεὸς θεμέλιος τοῦ θεοῦ ἔστηκεν",
        "translit": "ho stereos themelios tou theou estēken",
        "gloss": "el firme fundamento de Dios está firme",
        "parse": "artículo + adjetivo + nominativo + genitivo + perfecto indicativo (stereos = sólido, themelios = fundamento, histēmi)"
      },
      {
        "greek": "ἔχων σφραγῖδα ταύτην",
        "translit": "echōn sphragida tautēn",
        "gloss": "teniendo este sello",
        "parse": "presente participio + acusativo + demostrativo (sphragis = sello)"
      },
      {
        "greek": "ἔγνω κύριος τοὺς ὄντας αὐτοῦ",
        "translit": "egnō kyrios tous ontas autou",
        "gloss": "conoció el Señor a los que son suyos",
        "parse": "aoristo indicativo + nominativo + artículo + participio + genitivo (ginōskō = conocer)"
      },
      {
        "greek": "ἀποστήτω ἀπὸ ἀδικίας πᾶς ὁ ὀνομάζων τὸ ὄνομα κυρίου",
        "translit": "apostētō apo adikias pas ho onomazōn to onoma kyriou",
        "gloss": "apártese de iniquidad todo el que invoca el nombre del Señor",
        "parse": "aoristo imperativo + preposición + genitivo + nominativo + artículo + participio + acusativo (aphistēmi, adikia, onomazō)"
      }
    ],
    "note": "El fundamento tiene doble sello, ambos citas del AT: Números 16:5 (Coré) y Números 16 / Is 26 / Lm 3. El primer sello es eleccionario: Dios conoce a los suyos. El segundo es ético: el elegido se aparta de iniquidad. La herejía de Himeneo y Fileto no conmueve el fundamento; sólo revela quiénes están sobre él. Elección y santidad son inseparables."
  },
  "2ti-2:22": {
    "greek": "τὰς δὲ νεωτερικὰς ἐπιθυμίας φεύγε, δίωξε δὲ δικαιοσύνην πίστιν ἀγάπην εἰρήνην μετὰ τῶν ἐπικαλουμένων τὸν κύριον ἐκ καθαρῆς καρδίας",
    "translit": "tas de neōterikas epithymias pheuge, diōxe de dikaiosynēn pistin agapēn eirēnēn meta tōn epikaloumenōn ton kyrion ek katharēs kardias",
    "interlinear": [
      {
        "greek": "τὰς δὲ νεωτερικὰς ἐπιθυμίας φεύγε",
        "translit": "tas de neōterikas epithymias pheuge",
        "gloss": "las pasiones juveniles huye",
        "parse": "artículo + conjunción + adjetivo + acusativo + presente imperativo (neōterikos = juvenil, hapax NT; epithymia; pheugō)"
      },
      {
        "greek": "δίωξε δὲ δικαιοσύνην πίστιν ἀγάπην εἰρήνην",
        "translit": "diōxe de dikaiosynēn pistin agapēn eirēnēn",
        "gloss": "persigue justicia fe amor paz",
        "parse": "presente imperativo + partícula + cuatro acusativos (diōkō, dikaiosynē, pistis, agapē, eirēnē)"
      },
      {
        "greek": "μετὰ τῶν ἐπικαλουμένων τὸν κύριον",
        "translit": "meta tōn epikaloumenōn ton kyrion",
        "gloss": "con los que invocan al Señor",
        "parse": "preposición + genitivo artículo + participio + acusativo (epikaleō = invocar)"
      },
      {
        "greek": "ἐκ καθαρῆς καρδίας",
        "translit": "ek katharēs kardias",
        "gloss": "de corazón limpio",
        "parse": "preposición + genitivo + genitivo"
      }
    ],
    "note": "Ascesis pastoral en dos verbos antitéticos: huir (pheuge) y perseguir (diōxe). Las 'epithymias neōterikas' no son solo sexuales: incluyen impulsos de orgullo, ambición y disputa del joven ministro. La persecución de las cuatro virtudes se hace en comunidad: 'con los que invocan al Señor de corazón limpio'. La santidad no es solitaria sino eclesial."
  },
  "2ti-3:12": {
    "greek": "καὶ πάντες δὲ οἱ θέλοντες εὐσεβῶς ζῆν ἐν Χριστῷ Ἰησοῦ διωχθήσονται",
    "translit": "kai pantes de oi thelontes eusebōs zēn en Christō Iēsou diōchthēsontai",
    "interlinear": [
      {
        "greek": "καὶ πάντες δὲ οἱ θέλοντες",
        "translit": "kai pantes de hoi thelontes",
        "gloss": "y todos pues los que quieren",
        "parse": "conjunción + nominativo + partícula + artículo + participio (pas, thelō)"
      },
      {
        "greek": "εὐσεβῶς ζῆν",
        "translit": "eusebōs zēn",
        "gloss": "piadosamente vivir",
        "parse": "adverbio + presente infinitivo (eusebōs = piadosamente, hapax NT; zaō)"
      },
      {
        "greek": "ἐν Χριστῷ Ἰησοῦ",
        "translit": "en Christō Iēsou",
        "gloss": "en Cristo Jesús",
        "parse": "preposición + dativo + dativo"
      },
      {
        "greek": "διωχθήσονται",
        "translit": "diōchthēsontai",
        "gloss": "serán perseguidos",
        "parse": "futuro pasivo indicativo (diōkō = perseguir)"
      }
    ],
    "note": "La afirmación universal sin excepción: 'todos los que quieren vivir piadosamente... serán perseguidos'. El futuro pasivo es divino-permitivo: la persecución no es accidental sino consecuencia de la piedad cristológica. La ausencia de persecución puede ser signo de asimilación al mundo. 'Eusebōs' es el adverbio de eusebeia, palabra clave de las Pastorales."
  },
  "2ti-3:14-15": {
    "greek": "σὺ δὲ μένε ἐν οἷς ἔμαθες καὶ ἐπιστώθης, εἰδὼς παρὰ τίνος ἔμαθες, καὶ ὅτι ἀπὸ βρέφους τὰ ἱερὰ γράμματα οἶδας, τὰ δυνάμενά σε σοφίσαι εἰς σωτηρίαν διὰ πίστεως τῆς ἐν Χριστῷ Ἰησοῦ",
    "translit": "sy de mene en hois emathes kai epistōthēs, eidōs para tinos emathes, kai hoti apo brephous ta hiera grammata oidas, ta dynamena se sophisai eis sōtērian dia pisteōs tēs en Christō Iēsou",
    "interlinear": [
      {
        "greek": "σὺ δὲ μένε",
        "translit": "sy de mene",
        "gloss": "tú pues permanece",
        "parse": "pronombre + partícula + presente imperativo (menō)"
      },
      {
        "greek": "ἐν οἷς ἔμαθες καὶ ἐπιστώθης",
        "translit": "en hois emathes kai epistōthēs",
        "gloss": "en lo que aprendiste y te persuadiste",
        "parse": "preposición + dativo relativo + aoristo + aoristo pasivo (manthanō, peithō)"
      },
      {
        "greek": "εἰδὼς παρὰ τίνος ἔμαθες",
        "translit": "eidōs para tinos emathes",
        "gloss": "sabiendo de quién aprendiste",
        "parse": "participio perfecto + preposición + genitivo interrogativo-relativo + aoristo"
      },
      {
        "greek": "ἀπὸ βρέφους τὰ ἱερὰ γράμματα",
        "translit": "apo brephous ta hiera grammata",
        "gloss": "desde la niñez las sagradas letras",
        "parse": "preposición + genitivo + artículo + adjetivo + acusativo (brephos = infante, hapax en Pastorales; hieros = sagrado; gramma = letra/escritura)"
      },
      {
        "greek": "τὰ δυνάμενά σε σοφίσαι",
        "translit": "ta dynamena se sophisai",
        "gloss": "las que pueden hacerte sabio",
        "parse": "artículo + participio + acusativo + aoristo infinitivo (dynamai, sophizō = hacer sabio, hapax NT)"
      },
      {
        "greek": "εἰς σωτηρίαν",
        "translit": "eis sōtērian",
        "gloss": "para salvación",
        "parse": "preposición + acusativo (sōtēria)"
      },
      {
        "greek": "διὰ πίστεως τῆς ἐν Χριστῷ Ἰησοῦ",
        "translit": "dia pisteōs tēs en Christō Iēsou",
        "gloss": "por la fe que es en Cristo Jesús",
        "parse": "preposición + genitivo + artículo + preposición + dativo + dativo"
      }
    ],
    "note": "'Hiera grammata' (sagradas letras) es expresión única en el NT para el AT, con resonancia del judaísmo helenístico. Timoteo las conoce 'desde la niñez' (brephos), fruto de la pedagogía materna de Loida y Eunice. La Escritura hace sabio 'para salvación por la fe en Cristo Jesús': el AT no se cumple en sí mismo sino en Cristo. La pedagogía doméstica es cuna del pastorado."
  },
  "2ti-3:16": {
    "greek": "πᾶσα γραφὴ θεόπνευστος καὶ ὠφέλιμος πρὸς διδασκαλίαν, πρὸς ἐλεγμόν, πρὸς ἐπανόρθωσιν, πρὸς παιδείαν τὴν ἐν δικαιοσύνῃ",
    "translit": "pasa graphē theopneustos kai ōphelimos pros didaskalian, pros elengmon, pros epanorthōsin, pros paideian tēn en dikaiosynē",
    "interlinear": [
      {
        "greek": "πᾶσα γραφὴ",
        "translit": "pasa graphē",
        "gloss": "toda escritura",
        "parse": "adjetivo + nominativo (pas, graphē = escritura)"
      },
      {
        "greek": "θεόπνευστος",
        "translit": "theopneustos",
        "gloss": "inspirada por Dios (exhalada por Dios)",
        "parse": "adjetivo predicativo (theopneustos = hapax NT, de theos + pneō = exhalar)"
      },
      {
        "greek": "καὶ ὠφέλιμος",
        "translit": "kai ōphelimos",
        "gloss": "y útil",
        "parse": "conjunción + adjetivo (ōphelimos = útil)"
      },
      {
        "greek": "πρὸς διδασκαλίαν",
        "translit": "pros didaskalian",
        "gloss": "para enseñanza",
        "parse": "preposición + acusativo (didaskalia)"
      },
      {
        "greek": "πρὸς ἐλεγμόν",
        "translit": "pros elengmon",
        "gloss": "para refutación",
        "parse": "preposición + acusativo (elenchos = reprensión, hapax NT)"
      },
      {
        "greek": "πρὸς ἐπανόρθωσιν",
        "translit": "pros epanorthōsin",
        "gloss": "para corrección",
        "parse": "preposición + acusativo (epanorthōsis = restauración, hapax NT)"
      },
      {
        "greek": "πρὸς παιδείαν τὴν ἐν δικαιοσύνῃ",
        "translit": "pros paideian tēn en dikaiosynē",
        "gloss": "para instrucción en justicia",
        "parse": "preposición + acusativo + artículo + preposición + dativo (paideia = formación, dikaiosynē)"
      }
    ],
    "note": "El versículo capital de la doctrina de la inspiración. 'Theopneustos' no significa 'inspiradora' sino 'exhalada por Dios': la Escritura tiene origen divino. Las cuatro utilidades son dos positivas (enseñar, instruir) y dos negativas (refutar, corregir). La inspiración no es teoría abstracta sino garantía operativa del pastorado: porque Dios exhaló la Escritura, ella es competente para formar al hombre de Dios."
  },
  "2ti-3:17": {
    "greek": "ἵνα ἄρτιος ᾖ ὁ τοῦ θεοῦ ἄνθρωπος, πρὸς πᾶν ἔργον ἀγαθὸν ἐξηρτισμένος",
    "translit": "hina artios ē ho tou theou anthrōpos, pros pan ergon agathon exērtismenos",
    "interlinear": [
      {
        "greek": "ἵνα ἄρτιος ᾖ",
        "translit": "hina artios ē",
        "gloss": "para que apto sea",
        "parse": "conjunción final + adjetivo + presente subjuntivo (artios = completo, apto)"
      },
      {
        "greek": "ὁ τοῦ θεοῦ ἄνθρωπος",
        "translit": "ho tou theou anthrōpos",
        "gloss": "el hombre de Dios",
        "parse": "artículo + genitivo + nominativo (theos, anthrōpos)"
      },
      {
        "greek": "πρὸς πᾶν ἔργον ἀγαθὸν",
        "translit": "pros pan ergon agathon",
        "gloss": "para toda obra buena",
        "parse": "preposición + acusativo + acusativo + adjetivo"
      },
      {
        "greek": "ἐξηρτισμένος",
        "translit": "exērtismenos",
        "gloss": "completamente equipado",
        "parse": "perfecto participio pasivo (exartizō = equipar completamente)"
      }
    ],
    "note": "Dos adjetivos casi sinónimos: 'artios' (completo, apto) y 'exērtismenos' (completamente equipado). El 'hombre de Dios' evoca a Moisés (Dt 33:1), David y Elías (1 R 17:24). La Escritura no produce misticismo sino competencia para toda buena obra. La perfección pastoral no es ascética sino bíblico-práctica: el que es formado por la Escritura está equipado para servir."
  },
  "2ti-4:2": {
    "greek": "κήρυξον τὸν λόγον, ἐπίστηθι εὐκαίρως ἀκαίρως, ἔλεγξον, ἐπιτίμησον, παρακάλεσον, ἐν πάσῃ μακροθυμίᾳ καὶ διδασκαλίᾳ",
    "translit": "kēryxon ton logon, epistēthi eukairōs akairōs, elengxon, epitimēson, parakaleson, en pasē makrothymia kai didaskalia",
    "interlinear": [
      {
        "greek": "κήρυξον τὸν λόγον",
        "translit": "kēryxon ton logon",
        "gloss": "predica la palabra",
        "parse": "aoristo imperativo + artículo + acusativo (kēryssō = proclamar como heraldo)"
      },
      {
        "greek": "ἐπίστηθι εὐκαίρως ἀκαίρως",
        "translit": "epistēthi eukairōs akairōs",
        "gloss": "insta a tiempo y fuera de tiempo",
        "parse": "aoristo imperativo + dos adverbios antitéticos (ephistēmi = asistir con urgencia; eukairōs / akairōs, hapax)"
      },
      {
        "greek": "ἔλεγξον",
        "translit": "elengxon",
        "gloss": "redarguye / convence",
        "parse": "aoristo imperativo (elenchō = exponer, convencer)"
      },
      {
        "greek": "ἐπιτίμησον",
        "translit": "epitimēson",
        "gloss": "reprende",
        "parse": "aoristo imperativo (epitimaō = reprender con autoridad)"
      },
      {
        "greek": "παρακάλεσον",
        "translit": "parakaleson",
        "gloss": "exhorta",
        "parse": "aoristo imperativo (parakaleō = llamar junto a, consolar/exhortar)"
      },
      {
        "greek": "ἐν πάσῃ μακροθυμίᾳ καὶ διδασκαλίᾳ",
        "translit": "en pasē makrothymia kai didaskalia",
        "gloss": "con toda paciencia y doctrina",
        "parse": "preposición + dativo + dativo + conjunción + dativo (makrothymia, didaskalia)"
      }
    ],
    "note": "El mandato central del testamento paulino. 'Kēryssō' evoca al heraldo real que proclama lo recibido del Rey. 'Eukairōs akairōs' rompe la comodidad del calendario pastoral: predicar cuando conviene y cuando no. Tres aoristos imperativos (redarguye, reprende, exhorta) despliegan la palabra en sus dimensiones judicial, profética y pastoral, sostenidas por paciencia y doctrina."
  },
  "2ti-4:7": {
    "greek": "τὸν καλὸν ἀγῶνα ἠγώνισμαι, τὸν δρόμον τετέλεκα, τὴν πίστιν τετήρηκα",
    "translit": "ton kalon agōna ēgōnismai, ton dromon teteleka, tēn pistin tetērēka",
    "interlinear": [
      {
        "greek": "τὸν καλὸν ἀγῶνα ἠγώνισμαι",
        "translit": "ton kalon agōna ēgōnismai",
        "gloss": "el buen combate he combatido",
        "parse": "artículo + adjetivo + acusativo + perfecto indicativo (agōn = lucha del atleta; agōnizomai)"
      },
      {
        "greek": "τὸν δρόμον τετέλεκα",
        "translit": "ton dromon teteleka",
        "gloss": "la carrera he terminado",
        "parse": "artículo + acusativo + perfecto indicativo (dromos = carrera; teleō = completar)"
      },
      {
        "greek": "τὴν πίστιν τετήρηκα",
        "translit": "tēn pistin tetērēka",
        "gloss": "la fe he guardado",
        "parse": "artículo + acusativo + perfecto indicativo (pistis; tēreō = custodiar)"
      }
    ],
    "note": "Tres verbos en perfecto indicativo: logros consolidados. El perfecto griego describe acción pasada con resultado permanente. El 'agōn' es combate del atleta, no guerra militar. El 'dromos' evoca el estadio. 'Pistis' puede ser subjetiva (mi fidelidad) u objetiva (el depósito de la fe). La carrera del ministerio se corre para terminar; guardar la fe es devolver el depósito intacto."
  },
  "2ti-4:8": {
    "greek": "λοίπον ἀπόκειταί μοι ὁ τῆς δικαιοσύνης στέφανος, ὃν ἀποδώσει μοι ὁ κύριος ἐν ἐκείνῃ τῇ ἡμέρᾳ, ὁ δίκαιος κριτής· οὐ μόνον δὲ ἐμοί, ἀλλὰ καὶ πᾶσιν τοῖς ἠγαπηκόσι τὴν ἐπιφάνειαν αὐτοῦ",
    "translit": "loipon apokeitai moi ho tēs dikaiosynēs stephanos, hon apodōsei moi ho kyrios en ekeinē tē hēmera, ho dikaios kritēs; ou monon de emoi, alla kai pasin tois ēgapēkosin tēn epiphaneian autou",
    "interlinear": [
      {
        "greek": "λοίπον ἀπόκειταί μοι",
        "translit": "loipon apokeitai moi",
        "gloss": "restante está guardado para mí",
        "parse": "adverbio + presente medio indicativo + dativo (loipon = por lo demás; apokeimai = estar reservado)"
      },
      {
        "greek": "ὁ τῆς δικαιοσύνης στέφανος",
        "translit": "ho tēs dikaiosynēs stephanos",
        "gloss": "la corona de justicia",
        "parse": "artículo + genitivo + nominativo (dikaiosynē; stephanos = corona del vencedor)"
      },
      {
        "greek": "ὃν ἀποδώσει μοι ὁ κύριος",
        "translit": "hon apodōsei moi ho kyrios",
        "gloss": "que dará al Señor",
        "parse": "acusativo relativo + futuro indicativo + dativo + artículo + nominativo (apodidōmi)"
      },
      {
        "greek": "ἐν ἐκείνῃ τῇ ἡμέρᾳ",
        "translit": "en ekeinē tē hēmera",
        "gloss": "en aquel día",
        "parse": "preposición + dativo demostrativo + dativo"
      },
      {
        "greek": "ὁ δίκαιος κριτής",
        "translit": "ho dikaios kritēs",
        "gloss": "el justo juez",
        "parse": "artículo + adjetivo + nominativo (dikaios, kritēs)"
      },
      {
        "greek": "οὐ μόνον δὲ ἐμοί, ἀλλὰ καὶ πᾶσιν τοῖς ἠγαπηκόσι",
        "translit": "ou monon de emoi, alla kai pasin tois ēgapēkosin",
        "gloss": "no sólo a mí, sino también a todos los que han amado",
        "parse": "adverbio + adverbio + partícula + dativo + conjunción + adverbio + dativo + artículo + perfecto participio (agapaō)"
      },
      {
        "greek": "τὴν ἐπιφάνειαν αὐτοῦ",
        "translit": "tēn epiphaneian autou",
        "gloss": "su manifestación",
        "parse": "acusativo + genitivo (epiphaneia = aparición visible, parusía)"
      }
    ],
    "note": "La corona está 'reservada' (apokeitai): ya guardada, esperando entrega. El 'stephanos' es corona del vencedor en los juegos, no diadema real. El 'dikaios kritēs' es título que Abraham reconoció (Gn 18:25). La esperanza es colectiva: 'a todos los que aman su epifanía'. La corona no es premio a méritos sino recompensa a la fe que peleó, amando la venida del Juez."
  },
  "2ti-4:18": {
    "greek": "ῥύσεταί με ὁ κύριος ἀπὸ παντὸς ἔργου πονηροῦ καὶ σώσει εἰς τὴν βασιλείαν αὐτοῦ τὴν ἐπουράνιον· ᾧ ἡ δόξα εἰς τοὺς αἰῶνας τῶν αἰώνων, ἀμήν",
    "translit": "hysetai me ho kyrios apo pantos ergou ponērou kai sōsei eis tēn basileian autou tēn epouranion; hō hē doxa eis tous aiōnas tōn aiōnōn, amēn",
    "interlinear": [
      {
        "greek": "ῥύσεταί με ὁ κύριος",
        "translit": "hysetai me ho kyrios",
        "gloss": "rescatará el Señor",
        "parse": "futuro medio indicativo + acusativo + artículo + nominativo (hyomai = rescatar)"
      },
      {
        "greek": "ἀπὸ παντὸς ἔργου πονηροῦ",
        "translit": "apo pantos ergou ponērou",
        "gloss": "de toda obra mala",
        "parse": "preposición + genitivo + genitivo + genitivo (pas, ergon, ponēros)"
      },
      {
        "greek": "καὶ σώσει εἰς τὴν βασιλείαν αὐτοῦ τὴν ἐπουράνιον",
        "translit": "kai sōsei eis tēn basileian autou tēn epouranion",
        "gloss": "y salvará para su reino celestial",
        "parse": "conjunción + futuro indicativo + preposición + acusativo + genitivo + artículo + adjetivo (sōzō, basileia, epouranios)"
      },
      {
        "greek": "ᾳ ἡ δόξα εἰς τοὺς αἰῶνας τῶν αἰώνων, ἀμήν",
        "translit": "hō hē doxa eis tous aiōnas tōn aiōnōn, amēn",
        "gloss": "a él la gloria por los siglos de los siglos, amén",
        "parse": "dativo relativo + artículo + nominativo + preposición + acusativo + genitivo + genitivo (doxa, aiōn)"
      }
    ],
    "note": "Doble confianza escatológica en dos futuros: rescate del mal (ético y maligno) y preservación para el reino celestial. El verbo 'hyomai' evoca el rescate del Padre nuestro ('rescátanos del maligno', Mt 6:13). La doxología final resuena con Romanos 11:36: a él la gloria por los siglos. La carta termina como empezó, con la gracia y la gloria del Dios que salva."
  }
};

const ADDITIONAL_COMMENTS = {
  "k1": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "El último saludo paulino repite la fórmula de 1 Timoteo pero intensifica el fundamento: 'según la promesa de la vida'. En prisión y cercano al martirio, Pablo no apela a su autoridad sino al designio eterno. La triada 'gracia, misericordia y paz' une el saludo helenístico con la bendición sacerdotal de Números 6. La paternidad espiritual se vuelve más tierna en el testamento."
    },
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 2 Timoteo",
      "text": "Crisóstomo subraya que el saludo desde la cárcel muestra a Pablo más libre que nunca. La 'promesa de vida' es el ancla del preso que no teme la muerte. El apóstol no se despide con nostalgia sino con encargo: la carta es testamento y vocación. La gracia que bendice a Timoteo es la misma que sostiene al apóstol encadenado."
    }
  ],
  "k2": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee la 'promesa de vida' como clave teológica del testamento paulino. La vida prometida en Cristo no es evasiva platónica sino resurrección corporal. Deuteronomio 30 ofreció 'vida y bien'; en Cristo la promesa se cumple escatológicamente. El apóstol preso proclama vida en el umbral de su muerte."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck ve en la 'promesa de vida' el pacto de gracia eterno. La vida prometida precede a la ley y la supera. El apóstol vive de la promesa, no del éxito ministerial. La cárcel romana no puede revocar lo prometido antes de los siglos. La promesa es el fundamento de la perseverancia final."
    }
  ],
  "k3": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott nota el cambio de 'verdadero hijo' (1 Ti 1:2) a 'amado hijo' (2 Ti 1:2). La paternidad apostólica madura hacia el afecto desnudo del despedirse. Pablo no acumula títulos al final: sólo importa la comunión familiar en Cristo. El testamento es carta de padre a hijo espiritual."
    },
    {
      "author": "Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)",
      "text": "Barclay observa que 'amado hijo' (agapētos) es el mismo título del Padre al Hijo en el bautismo (Mt 3:17). Timoteo recibe el título cristológico de la filiación. La paternidad apostólica reproduce en lo pastoral la dinámica trinitaria. La gracia, misericordia y paz son el abrazo final del padre al hijo."
    }
  ],
  "k4": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight subraya la continuidad: Pablo sirve a Dios 'desde mis mayores' (apo progonōn). La herencia farisea no se repudia sino se purifica. La 'limpia conciencia' del Salmo 24 es condición de acceso a Dios. La oración noche y día evoca el rezo monástico judío ahora centrado en Cristo."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · De Doctrina Christiana",
      "text": "Agustín ve en la limpia conciencia la base de la teología pastoral. Sin santidad interior, la doctrina se vuelve retórica hueca. La acción de gracias constante es signo de la caridad que no se enfría. La memoria agradecida del otro es oración vicaria: amar es recordar ante Dios."
    }
  ],
  "k5": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner conecta las 'lágrimas' de Timoteo con la última despedida de Mileto (Hch 20:37). La memoria pastoral conserva el afecto del encuentro. La oración nocturna del preso romano sostiene al joven pastor de Éfeso. La distancia geográfica se acorta en la comunión intercesora."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee la oración nocturna como disciplina de la memoria activa. Pablo no reza genéricamente: recuerda a Timoteo 'noche y día'. La oración pastoral es específica y constante. Las lágrimas del discípulo son tesoro del maestro que las recuerda ante Dios. La oración es continuidad del cuidado."
    }
  ],
  "k6": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener observa que la 'fe no fingida' (anypokritos pistis) es término técnico del judaísmo devoto. Loida y Eunice cumplieron el Shema (Dt 6) transmitiendo la Torá al niño. La fe de Timoteo tiene raíz matriarcal antes que apostólica. Pablo honra la genealogía femenina como cuna del pastor."
    },
    {
      "author": "Síntesis basada en Tom Schreiner · New Testament Theology",
      "text": "Schreiner nota que la 'fe no fingida' aparece también en 1 Ti 1:5 como fin del mandamiento. La fe auténtica es interior, no ritual. La transmisión doméstica no reemplaza el apostolado pero lo prepara. La sucesión apostólica comienza en la mesa familiar donde la Escritura germina."
    }
  ],
  "k7": [
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen subraya que Loida y Eunice forman una cadena matriarcal en un hogar mixto (Hch 16:1). El padre griego de Timoteo no aparece como creyente. La fe se transmite por vía materna en ausencia de cabeza masculina creyente. El judaismo devoto de Listra cumple aquí el mandato del Shema."
    },
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer lee la herencia espiritual como cumplimiento del pacto generacional. Dios promete ser Dios de nosotros y de nuestros hijos (Gn 17:7; Hch 2:39). Loida y Eunice son prototipo de la maternidad piadosa. La fe del hijo es fruto del trabajo oculto de madres y abuelas que enseñan la Escritura."
    }
  ],
  "k8": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce analiza el verbo 'anazōpyreō' (volver a encender el fuego). El don carismático recibido por imposición no es estático: requiere soplo continuo. La imagen evoca el fuego del altar del holocausto (Lv 6) que no debía apagarse. La ordenación es comienzo, no coronamiento; el ministerio es brasa que se aviva."
    },
    {
      "author": "Síntesis basada en Martyn Lloyd-Jones · Exposiciones sobre las Pastorales",
      "text": "Lloyd-Jones ve en el mandato de avivar el don la dinámica del avivamiento personal. El Espíritu Santo no se recibe una vez sino que se reaviva continuamente. La imposición de manos no es magia sino comunidad que transmite y sopla. El ministro sin fuego es carbón apagado sobre el altar."
    }
  ],
  "k9": [
    {
      "author": "Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)",
      "text": "Fee subraya que 'no nos ha dado Dios espíritu de cobardía' no introduce otro Espíritu sino el Espíritu recibido en tres manifestaciones. La cobardía (deilía, hapax NT) es lo opuesto al poder para testimoniar. La tríada 'poder, amor, dominio propio' articula las tres virtudes operativas del ministerio."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth lee el espíritu de cobardía como pecado contra el Espíritu Santo. El Espíritu es testigo (Hch 1:8); la cobardía lo contradice. La cárcel de Pablo no produce miedo sino testimonio: el Espíritu del Resucitado es Espíritu de comparecencia. El dominio propio (sōphronismos) es la virtud del soldado pastoral."
    }
  ],
  "k10": [
    {
      "author": "Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)",
      "text": "Guthrie nota que 'no te avergüences' usa el verbo 'epaischynomai' que reaparece en 1:16 y 2:12. La vergüenza era virtud social grecorromana; Pablo la invierte. Avergonzarse del evangelio es traicionarlo; avergonzarse del preso es romper la comunión. El testimonio cristiano es público y solidario."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Discipulado",
      "text": "Bonhoeffer lee la vergüenza como tentación permanente del discipulado. Cristo fue escandaloso para su tiempo; seguirlo implica compartir el escándalo. La vergüenza del evangelio es la cruz interior que el discípulo carga. Participar de las aflicciones (v.8) no es masoquismo sino comunión con el Cristo encadenado."
    }
  ],
  "k11": [
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)",
      "text": "Johnson observa que 'desmios' (encadenado) es título que Pablo asume con orgullo en las cartas de prisión (Ef 6:20; Flp 1:13). La cadena es marca de pertenencia, no de derrota. José en Egipto prefigura al preso injusto que Dios exalta. La comunión con el apóstol encadenado es exigencia del evangelio."
    },
    {
      "author": "Síntesis basada en Charles Spurgeon · Sermones sobre el ministerio",
      "text": "Spurgeon leía la cadena de Pablo como sello de autenticidad del ministerio. El predicador que nunca sufre por el evangelio puede sospechar de su mensaje. La cadena del apóstol es la corona anticipada del testigo fiel. El pastor cómodo del siglo XIX (o del XXI) ha olvidado que la iglesia es militante."
    }
  ],
  "k12": [
    {
      "author": "Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)",
      "text": "Oden subraya que salvación y llamamiento son dos caras del mismo acto divino. La gracia que rescata es la gracia que comisiona. El 'llamamiento santo' no es genérico sino ministerial: Timoteo es llamado al pastorado. La elección eterna ('antes de los tiempos de los siglos') fundamenta la vocación presente."
    },
    {
      "author": "Síntesis basada en Michael Horton · The Christian Faith",
      "text": "Horton ve aquí el pacto de redención intra-trinitario: el Padre elige, el Hijo redime, el Espíritu aplica. La gracia fue dada 'en Cristo Jesús' antes de los siglos. La vocación de Timoteo se ancla en un decreto eterno de amor, no en mérito temporal. La salvación es por gracia soberana contra toda opinión pelagiana."
    }
  ],
  "k13": [
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck lee 'gracia dada antes de los siglos' como el pacto de redención eterno. La elección no es fría: es gracia en Cristo. Jeremías 1:5 ('antes que te formase te conocí') prefigura la vocación de Pablo y Timoteo. La gracia precede al mérito y a la fe misma, evitando tanto el pelagianismo como el arminianismo."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · De Dono Perseverantiae",
      "text": "Agustín fundamenta la perseverancia en la gracia previa. Si la gracia fue dada 'antes de los siglos', ninguna circunstancia temporal puede revocarla. La elección eterna es el fundamento de la fidelidad final de Pablo. El que comienza bien termina bien porque Aquel que comenzó la obra la perfecciona (Flp 1:6)."
    }
  ],
  "k14": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce conecta 'katargēsas' (anuló) con Is 25:8 y 1 Co 15:54. La muerte fue despojada de su aguijón aunque no erradicada físicamente. La epifanía del Salvador cumple la profecía escatológica. Vida e inmortalidad se iluminan 'por el evangelio': la predicación es lámpara pascual."
    },
    {
      "author": "Síntesis basada en N.T. Wright · The Resurrection of the Son of God",
      "text": "Wright lee 2 Ti 1:10 como cristología pascual densa. La resurrección de Cristo no es prueba de existencia de Dios sino derrota ontológica de la muerte. La vida (zōē) e inmortalidad (aphtharsia) se hacen visibles en el evangelio. Pablo en el umbral del martirio cita este himno como coraza contra el miedo a la muerte."
    }
  ],
  "k15": [
    {
      "author": "Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)",
      "text": "Barclay ve en la triple designación 'predicador, apóstol, maestro' la fusión de tres oficios. El heraldo proclama lo recibido; el apóstol representa al que lo envía; el maestro instruye para que el mensaje fructifique. La cárcel no abroga la triple comisión: la carta del preso sigue siendo acto apostólico."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · Jesus and the Eyewitnesses",
      "text": "Bauckham subraya el encargo apostólico como testimonio público. Pablo es heraldo de lo que ha visto al Cristo resucitado. La predicación (kērygma) no es opinión sino anuncio de evento testificado. El apóstol de los gentiles cumple la profecía de Is 52:7: hermosos son los pies del que trae alegres nuevas."
    }
  ],
  "k16": [
    {
      "author": "Síntesis basada en Martyn Lloyd-Jones · Exposiciones sobre las Pastorales",
      "text": "Lloyd-Jones predicó este texto como el corazón de la seguridad cristiana. 'Sé a quién he creído' no es opinión sobre doctrinas sino relación personal con Cristo. La fe es fiducia: confianza en una Persona. El depósito se guarda no por esfuerzo humano sino por el poder del Dios que se conoce íntimamente."
    },
    {
      "author": "Síntesis basada en John Newton · Cardios (cartas)",
      "text": "Newton, antiguo traficante de esclavos, se reconocía en el grito paulino. La confianza 'sé a quién' nace del encuentro personal con la gracia. El ministerio sostenido requiere esta certeza existencial: no basta saber doctrina, hay que conocer al Dios de la doctrina. Job 19:25 es su paralelo veterotestamentario."
    }
  ],
  "k17": [
    {
      "author": "Síntesis basada en Tom Schreiner · New Testament Theology",
      "text": "Schreiner nota que 'hypotypōsis' (forma, molde) aparece también en 1 Ti 1:16 ('prototipo'). La doctrina apostólica es molde que se retiene en dos virtudes: fe y amor. La ortodoxia sin amor se vuelve escolástica; el amor sin doctrina, sentimental. Pablo ata ambas como condición de la retención."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall subraya el paralelo con 2 Ts 2:15 ('retened la doctrina que habéis aprendido'). La 'forma de las sanas palabras' no es creatividad sino transmisión. La sana doctrina tiene estructura: no es mera devoción. El pastor que la retiene en fe y amor transmite el evangelio intacto a la siguiente generación."
    }
  ],
  "k18": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 2 Timoteo",
      "text": "Crisóstomo comenta que Onesíforo es honrado por Pablo porque 'me buscó diligentemente y me halló'. En la Roma de Nerón, buscar al preso cristiano era arriesgar la vida. La fidelidad al apóstol encadenado es fidelidad a Cristo. La oración por la misericordia de Onesíforo 'en aquel día' evoca el tribunal de Cristo."
    },
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight observa el contraste: Asia desertó (1:15), Onesíforo buscó. La apostasía geográfica (Asia) no impide la fidelidad individual. El depósito se guarda en comunidad: el Espíritu mora en 'nosotros' (1:14). Custodiar el depósito incluye custodiar al hermano preso. La fidelidad al evangelio y al preso son inseparables."
    }
  ],
  "k19": [
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee 'esfuérzate en la gracia' como síntesis del discipulado. La fuerza no se fabrica sino que se recibe (pasivo 'endynamou'). La gracia en Cristo Jesús es su fuente. Josué recibió el mismo mandato antes de la conquista (Jos 1:9); Timoteo, antes de la sucesión. La fortaleza pastoral es dependencia activa."
    },
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce nota el cambio de segunda a primera persona: 'Tú, pues, hijo mío'. La gracia es personal y relacional. El imperativo pasivo 'endynamou' indica que la fuerza viene de fuera. Efesios 6:10 usa el mismo verbo. La gracia no es idea abstracta sino poder que se experimenta en la debilidad."
    }
  ],
  "k20": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall subraya el encadenamiento cuádruple: Pablo → Timoteo → hombres fieles → otros. La sucesión apostólica no es jerarquía mágica sino transmisión pedagógica. 'Idóneos para enseñar' es criterio: el depósito no se confía a cualquiera. La cadena se rompe cuando el eslabón olvida que es puente, no meta."
    },
    {
      "author": "Síntesis basada en Tertuliano · De Praescriptione Haereticorum",
      "text": "Tertuliano fundamenta la ortodoxia en la sucesión apostólica: las iglesias fundadas por apóstoles conservan el depósito. 2 Ti 2:2 es el texto base. La transmisión 'ante muchos testigos' desmiente la gnosis secreta. La verdad es pública y transmisiva; la herejía es privada e inventiva."
    }
  ],
  "k21": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce analiza las tres metáforas (soldado, atleta, labrador) como unidad retórica. El soldado sufre penalidades (kakopatheō) y no se enreda. La entrega singular agrada al que lo alistó. El pastor dividido entre mil tareas pierde la guerra que importa. La primera metáfora fija la disciplina del ministerio."
    },
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer lee el soldado como vocación total. El cristiano no es civil ocasional sino enlistado del Rey. La no-combatividad no es pacifismo cristiano sino distracción civil. El soldado pastoral pelea con armas espirituales (Ef 6): verdad, justicia, evangelio, fe, salvación, palabra. La guerra es real aunque las armas no lo sean."
    }
  ],
  "k22": [
    {
      "author": "Síntesis basada en Gordon Fee · 1 and 2 Timothy, Titus (NIBC)",
      "text": "Fee subraya que 'agonizomenos' (el que lucha) requiere competir 'nomimōs' (legítimamente). El atajo descalifica: la ortodoxia y la ética son las reglas del ministerio. La corona no es para el astuto sino para el fiel. Pablo ya usó la imagen en 1 Co 9:24-25; aquí la radicaliza."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que los juegos ístmicos eran conocidos en el mundo grecorromano. La corona (stephanos) era de hojas secas, símbolo de gloria efímera. Pablo contrasta con la corona de justicia (4:8) que es eterna. Competir según reglas significa aceptar la disciplina del evangelio: no atajos, no componendas."
    }
  ],
  "k23": [
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen lee la metáfora del labrador como pedagogía de la paciencia. No hay fruto sin arado previo. El ministerio es agricultura de almas: tiempo, sudor, espera. La impaciencia carismática busca cosecha sin siembra. El fruto compartido es el salario del que siembra (1 Co 9:7)."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson ve en el labrador la imagen del ministerio a largo plazo. La agricultura no admite atajos: la semilla crece 'mientras duerme el que duerme' (Mc 4:27). El pastor impaciente abandona el surco. La fertilidad pastoral es obra de Dios, pero el labrador debe trabajar primero. La obediencia es previa al fruto."
    }
  ],
  "k24": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul and the Faithfulness of God",
      "text": "Wright lee 'linaje de David, resucitado de los muertos' como credo cristológico condensado. El pacto davídico (2 S 7) se cumple en la resurrección. Cristo es Rey mesiánico ya enthronizado. La memoria cristológica es antídoto contra el gnosticismo que espiritualiza la encarnación y la resurrección."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham conecta 2 Ti 2:8 con Ap 5:5 ('León de la tribu de Judá, raíz de David'). El título davídico identifica al Cristo crucificado y resucitado como heredero de las promesas. La cristología pastoral no es abstracta sino narrativa: historia de Israel culminando en Jesús. Recordar es anclar la teología en la historia."
    }
  ],
  "k25": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya la paradoja: el apóstol encadenado, la palabra libre. Las cadenas detienen al cuerpo pero no al logos. Isaías 55 había prometido que la palabra correría; el preso lo verifica. La prisión de Pablo multiplicó el testimonio (Flp 1:14). El ministerio no se mide por libertad de movimiento sino por fecundidad de la palabra."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth ve en esta paradoja la libertad de la palabra de Dios. La palabra es sujeto, no objeto; va y viene donde quiere (Jn 3:8). Las cadenas del testigo no limitan al testificado. La iglesia perseguida de los siglos verifica esta verdad: la palabra crece en proporción al sufrimiento de sus testigos."
    }
  ],
  "k26": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight nota que 'soporto todo por los escogidos' evoca el Siervo de Is 49:6. El sufrimiento apostólico es vicario-instrumental, no expiatorio. Colosenses 1:24 usa la misma lógica: Pablo completa en su carne lo que falta de las aflicciones de Cristo. La salvación 'con gloria eterna' tiene dos tiempos: ya y todavía."
    },
    {
      "author": "Síntesis basada en Michael Horton · The Christian Faith",
      "text": "Horton ve aquí la union entre cristología y eclesiología. Cristo sufre en su cuerpo la iglesia (Hch 9:4). Pablo, miembro del cuerpo, completa el sufrimiento del Cabeza. Los escogidos aún no salvados son destinatarios del sufrimiento misionero. La expansión del evangelio pasa por la cruz de los testigos."
    }
  ],
  "k27": [
    {
      "author": "Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)",
      "text": "Guthrie analiza los cuatro condicionales del himno bautismal. Morir con Cristo garantiza vivir; sufrir garantiza reinar. Negar produce negación (Mt 10:33). La palabra fiel es sello del bautismo: el discipulado es co-muerte y co-reino. Daniel 7 había prometido el reino a los santos; Pablo lo aplica a los co-crucificados."
    },
    {
      "author": "Síntesis basada en Tom Schreiner · New Testament Theology",
      "text": "Schreiner lee el himno como resumen del evangelio paulino. La co-muerte (Ro 6:8) fundamenta la co-vida; la co-perseverancia (Mt 10:22) garantiza el co-reinado. La negación de Cristo produce la negación escatológica: el Padre honra al que honra al Hijo (1 S 2:30). El himno es himno bautismal y escatológico."
    }
  ],
  "k28": [
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth lee la fidelidad divina como ontología trinitaria. Dios no puede negarse a sí mismo porque su ser es fidelidad. La apostasía humana no anula la alianza, aunque sí acarrea juicio. La seguridad del creyente descansa en el carácter de Dios, no en su constancia. La fidelidad de Dios es el fundamento de la perseverancia."
    },
    {
      "author": "Síntesis basada en Herman Bavinck · Reformed Dogmatics",
      "text": "Bavinck fundamenta el pacto de gracia en el carácter inmutable de Dios. Números 23:19 ('Dios no es hombre para que mienta') es el texto base. La fidelidad divina no es debilidad ante el pecado sino constancia en la alianza. El apóstata pierde los beneficios del pacto pero no anula el pacto mismo."
    }
  ],
  "k29": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner subraya que 'logomacheō' (contender sobre palabras) es el deporte del falso maestro. La teología que no edifica destruye. La presencia del Señor ('delante del Señor') solemniza la amonestación: no es debate académico sino disciplina eclesial. La palabra es para salvación, no para trofeos dialécticos."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales",
      "text": "Calvino comenta que las disputas vanas son 'comida para los demonios'. La ortodoxia que se vuelve polémica estéril traiciona su fin. El pastor debe recordar al Señor ante sus ojos: toda controversia es ante su tribunal. La contención verbal es perdición de los oyentes; el silencio sabio puede ser obediencia."
    }
  ],
  "k30": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce analiza 'orthotomeō' (cortar recto, hapax NT). El verbo evoca al cantero que traza surcos derechos o al sacerdote que parte recto el pan de la proposición. La ortodoxia es labor artesanal: precisa, sin desvíos. La aprobación es 'ante Dios', no ante auditorio. Sin vergüenza es la marca del obrero fiel."
    },
    {
      "author": "Síntesis basada en Matthew Henry · Comentario bíblico completo",
      "text": "Henry lee el obrero aprobado como modelo del ministro fiel. 'Dokimos' (probado) opone a 'adokimos' (réprobo). El obrero se prueba por su trabajo: no por sus títulos sino por su obra. La palabra de verdad es el material del artesano. Trazar recto es no mezclar oro con paja, ni perla con vidrio."
    }
  ],
  "k31": [
    {
      "author": "Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)",
      "text": "Oden nota que las 'palabrerías profanas' (bebēlos kenophōnia) no son neutras: conducen a la impiedad. El verbo 'prokoptō' indica progreso, pero en dirección equivocada. Evitar no es cobarde sino pastoral: el silencio frente al necio es obediencia. La impiedad es destino del verbo profano."
    },
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer ve en el verbo 'prokoptō' la pedagogía del mal. La impiedad no es estática: progresa. Las palabrerías profanas son puerta de entrada a la apostasía. El pastor que las tolera se vuelve cómplice del progreso del mal. Evitar es disciplina necesaria para no ser arrastrado por la corriente de la impiedad."
    }
  ],
  "k32": [
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)",
      "text": "Johnson lee la gangrena como imagen médica: doctrina que pudre al cuerpo. Himeneo y Fileto enseñan que la resurrección 'ya se efectuó': probablemente una lectura espiritualizada que negaba la resurrección corporal futura. Toda herejía que espiritualiza la carne trastorna la fe. El error escatológico gangrena el testimonio."
    },
    {
      "author": "Síntesis basada en D.A. Carson · From the Resurrection to the Return",
      "text": "Carson nota que el error de Himeneo y Fileto es proto-gnóstico: la resurrección 'espiritual' del bautismo sustituye la esperanza corporal. Pablo combate esta lectura en 1 Co 15. La herejía no es inocente: trastorna la fe de algunos (v.18). La sana doctrina sobre la resurrección es brújula del discipulado."
    }
  ],
  "k33": [
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales",
      "text": "Calvino subraya el doble sello del fundamento: eleccionario ('conoce el Señor a los suyos', Nm 16) y ético ('apártese de iniquidad'). El sello une predestinación y santidad. La herejía no conmueve el fundamento; sólo revela quiénes están sobre él. La perseverancia en santidad es marca del elegido."
    },
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays lee el 'conoce el Señor a los suyos' como cita de Nm 16:5, contexto de la rebelión de Coré. Pablo tipologiza: Himeneo y Fileto son nuevos Coré. El fundamento es Cristo (1 Co 3:11); los vasos están sobre él. La apostasía de los maestros no destruye la iglesia: revela sus límites."
    }
  ],
  "k34": [
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen lee la casa grande como la iglesia visible, mezcla de vasos nobles y viles. La distinción no es de origen sino de uso y pureza. 'Si alguno se limpiare': la utilidad pastoral depende de la santidad personal. El vaso limpio es instrumento para honra, santificado, útil, dispuesto. Cuatro adjetivos del ministerio fiel."
    },
    {
      "author": "Síntesis basada en Charles Spurgeon · Sermones sobre el ministerio",
      "text": "Spurgeon predicó este texto a sus estudiantes del Pastor's College. La limpieza del vaso es condición de la utilidad pastoral. El ministro impuro puede ser usado por Dios, pero a costa de su propia santidad. La santificación no es ornamento sino condición de uso. El vaso de barro puede ser de honra si se limpia."
    }
  ],
  "k35": [
    {
      "author": "Síntesis basada en Charles Spurgeon · Sermones sobre el ministerio",
      "text": "Spurgeon ve en 'huye y sigue' la ascesis pastoral en movimiento doble. Huir de pasiones juveniles no es pasividad sino huida activa. Perseguir cuatro virtudes (justicia, fe, amor, paz) requiere energía de atleta. La juventud no es solo edad: es inclinación inconstante. La santidad se persigue en comunidad de corazones limpios."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Discipulado",
      "text": "Bonhoeffer lee la huida y persecución como gracia costosa. El discipulado no es estático: es movimiento de rechazo y búsqueda. Huir de las pasiones no es odio al cuerpo sino ordenación del deseo. La comunidad de los que invocan al Señor es el contexto donde se persigue la santidad. La ascesis solitaria se vuelve orgullo."
    }
  ],
  "k36": [
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer lee el 'siervo del Señor' como título del ministro. Cuádruple en virtudes: amable, apto para enseñar, sufrido, manso. La corrección no busca victoria dialéctica sino arrepentimiento del opositor. El verbo 'metanoeō' es don de Dios: el ministro sólo abre la puerta. El lazo del diablo se rompe con mansedumbre pastoral."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson ve en el siervo no contencioso modelo del pastor. La amabilidad no es debilidad sino virtud del fuerte. La enseñanza paciente supera la polémica veloz. El ministro que busca ganar discusiones pierde almas. La mansedumbre es la estrategia del pastor que confía en Dios para el arrepentimiento del opositor."
    }
  ],
  "k37": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall subraya que los 'postreros días' ya comenzaron con Pentecostés. 'Tiempos peligrosos' (chalepoi kairoi) describe un clima moral, no una fecha calendárica. Daniel 12 anunció el 'tiempo del fin' como carrera y aumento de ciencia; Pablo lo intensifica con el peligro moral. La iglesia vive escatológicamente toda su historia."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que 'chalepos' se usaba para bestias salvajes y para vientos peligrosos. El término evoca peligro amenzante. Los postreros días no son futuro lejano sino era presente desde la encarnación. El pastor debe saber que la apostasía es clima normal del tiempo final. La vigilancia es actitud permanente."
    }
  ],
  "k38": [
    {
      "author": "Síntesis basada en Richard Hays · The Moral Vision of the New Testament",
      "text": "Hays analiza los diecinueve vicios encabezados por 'amantes de sí mismos' (philautoi). El catálogo invierte el orden creacional: el amor propio reemplaza el amor a Dios y al prójimo. Romanos 1 ya mostraba este descenso; aquí se universaliza como signo del fin. La apostasía es reorganización del amor."
    },
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce nota el cierre demoledor: 'amadores de los deleites más que de Dios'. La apostasía no es ateísmo crudo sino desorden del amor. Los hombres religiosos pueden apostatar si aman los deleites más que a Dios. La blasfemia, la ingratitud y la soberbia son síntomas de un amor torcido desde su raíz."
    }
  ],
  "k39": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce analiza 'morphōsis eusebeias' (forma de piedad sin fuerza). Jesús ya había denunciado este culto hueco (Is 29:13; Mt 15:8). El verbo 'negar' (ērnēmenoi) es el mismo de 2:13. La fe sin poder es peor que el ateísmo: disfraza la apostasía con ropaje devoto. Evitar (apotrepou) es higiene pastoral."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales",
      "text": "Calvino comenta que la apariencia de piedad sin poder es la peor forma de apostasía. El hipócrita conoce la forma pero niega la virtud. Tito 1:16 paralela: 'profesan conocer a Dios, pero con los hechos lo niegan'. La religión sin fruto es sepulcro blanqueado. Evitar al falso devoto es obedecer a Cristo."
    }
  ],
  "k40": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que los falsos maestros 'capturan' (aichmalōtizontes) mujeres vulnerables. No es misógina: denuncia la manipulación. Las 'mujercillas' son probablemente viudas ociosas de 1 Ti 5:13. El aprendizaje perpetuo sin verdad es síntoma gnóstico: acumular enseñanzas sin arribar al conocimiento. El pastor protege al débil."
    },
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya que la herejía siempre encuentra audiencia entre los vulnerables. Las 'mujercillas cargadas de pecados' son presa fácil del falso maestro. El aprendizaje sin llegada es patología: el conocimiento se vuelve adicción. La verdad tiene un destinatario: la conciencia renovada. Sin arrepentimiento, no hay epignosis."
    }
  ],
  "k41": [
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce explica que Jannes y Jambres son nombres de la tradición judía (Targum, Talmud, literatura apocalíptica) para los magos de Faraón. Pablo cita una tradición no bíblica pero conocida. El paralelo tipológico: los falsos maestros repiten la resistencia maga a la verdad. Su intelecto corrupto produce fe réproba."
    },
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner ve en Jannes y Jambres un caso de tradición oral autorizada citada en el NT. La inspiración no se limita al canon AT. El paralelo tipológico entre magos egipcios y falsos maestros es denso: oposición al enviado de Dios, resistencia a la verdad, desenlace manifiesto. La herejía repite patrones antiguos."
    }
  ],
  "k42": [
    {
      "author": "Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)",
      "text": "Guthrie lee la 'insensatez manifiesta' (anoia) como garantía pastoral. Los magos egipcios confesaron 'el dedo de Dios' (Ex 8:19). La herejía tiene fecha de caducidad: el tiempo la expone. La promesa sostiene al pastor tentado a desesperar: la verdad no necesita defensa triunfal, sólo paciencia."
    },
    {
      "author": "Síntesis basada en Agustín de Hipona · De Civitate Dei",
      "text": "Agustín ve en la caída de los herejes prueba providencial. La verdad se purifica por contraste: la herejía obliga a la iglesia a precisar el dogma. La insensatez de los magos se hizo manifiesta cuando las pulgas cubrieron a Egipto. Así los falsos maestros caen por su propia incoherencia. El tiempo es juez de la doctrina."
    }
  ],
  "k43": [
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)",
      "text": "Johnson analiza los nueve rasgos del apóstol (doctrina, conducta, propósito, fe, longanimidad, amor, paciencia, persecuciones, padecimientos). La doctrina no se separa de la conducta: el maestro es enseñanza encarnada. Timoteo 'ha seguido' (parēkolouthēsas) no ideas sino una vida. El discipulado es imitación de trayectoria."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee la lista como pedagogía del discipulado personal. El pastor no se forma solo en aulas: aprende siguiendo a un maestro. Pablo ofrece su vida como curriculum. La longanimidad y la paciencia son virtudes que se contagian, no se enseñan. El discipulado es contagio personal antes que transmisión de contenidos."
    }
  ],
  "k44": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener ubica las tres ciudades de la primera misión (Hch 13-14) como topografía del sufrimiento apostólico. En Listra, donde Timoteo vio apedrear a Pablo, ahora Timoteo pastorea. La geografía del dolor es pedagogía: el discípulo aprende lo que el maestro padeció. La liberación no evita la persecución, la atraviesa."
    },
    {
      "author": "Síntesis basada en Tom Schreiner · New Testament Theology",
      "text": "Schreiner nota que la mención de Antioquía, Iconio y Listra enlaza 2 Ti con Hch 13-14. La biografía apostólica es verificación histórica del evangelio. Pablo no predica teoría: predica lo que vivió. El Salmo 34:19 ('muchas son las aflicciones del justo, pero de todas ellas le librará Jehová') es su paradigma."
    }
  ],
  "k45": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya el 'todos' sin excepción. La persecución no es accidente sino consecuencia de la piedad cristológica. Los tres amigos de Daniel 3 prefiguran esta certeza. La ausencia de persecución puede ser signo de asimilación, no de bendición. La piedad 'en Cristo Jesús' choca con el espíritu del mundo; el choque es inevitable."
    },
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Discipulado",
      "text": "Bonhoeffer lee la persecución como sello del discipulado auténtico. La gracia barata evita la cruz; la gracia costosa la abraza. Pablo promete: todos los piadosos padecerán persecución. La iglesia perseguida de los Hechos vivió esta norma; la iglesia cómoda moderna ha olvidado que el discipulado es militante."
    }
  ],
  "k46": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner analiza el 'progreso' descendente de los malos: de mal en peor (prokopsei epi cheiron). El verbo 'planō' (engañar) es recíproco: engañan y son engañados. La apostasía es espiral: el falso maestro se vuelve víctima de su propio engaño. Eclesiastés 8:11 diagnosticaba la impunidad como acelerador del mal."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth ve en el progreso del mal la parábola del nein humano. El pecado no es estático: se intensifica. El engañador termina engañado porque la mentira se vuelve su prisión. La apostasía esMovement hacia la nada. El pastor lo sabe y no se sorprende: la verdad no pierde porque la mentira progrese; al contrario, se revela."
    }
  ],
  "k47": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce lee 'mene' (permanece) como mandato del discipulado. La doctrina recibida tiene autor apostólica ('de quién has aprendido'). El antídoto contra la apostasía es la fidelidad a la tradición. Colosenses 2:6-7 usa la misma imagen de arraigo. La novedad teológica suele ser herejía disfrazada de profundización."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall subraya la importancia de la memoria pastoral. Timoteo sabe 'de quién' aprendió: Pablo, y antes, Loida y Eunice. La doctrina se transmite en cadena de personas, no sólo de ideas. Permanecer es lealtad a las personas que nos formaron. La tradición apostólica es relacional antes que documental."
    }
  ],
  "k48": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall analiza 'hiera grammata' (sagradas letras, hapax en Pastorales). Es el AT que Loida y Eunice enseñaron a Timoteo. 'Desde la niñez' (brephos) evoca la pedagogía del Shema (Dt 6). La Escritura hace sabio 'para salvación por la fe en Cristo Jesús'. Juan 5:39: las Escrituras testifican de Cristo."
    },
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer ve en 2 Ti 3:15 el fundamento de la pedagogía reformada. El niño puede y debe aprender la Escritura desde temprano. La Escritura no es oscuro manual de teología sino palabra accesible. Loida y Eunice son modelo de catequesis doméstica. El niño Timoteo aprendió las sagradas letras antes de conocer al Cristo a quien testifican."
    }
  ],
  "k49": [
    {
      "author": "Síntesis basada en B.B. Warfield · The Inspiration and Authority of the Bible",
      "text": "Warfield fundamenta en 'theopneustos' la doctrina reformada de la inspiración verbal plenaria. El término significa 'exhalada por Dios', no 'inspiradora'. La Escritura tiene origen divino y por eso cuatro funciones operativas. La inspiración no es teoría sino garantía del pastorado. Sin ella, la utilidad queda en suspenso."
    },
    {
      "author": "Síntesis basada en Kevin Vanhoozer · Is There a Meaning in This Text?",
      "text": "Vanhoozer lee la inspiración como acto comunicativo divino. Dios habla en las Escrituras con autor. La inspiración garantiza que el texto es medio competente de la comunicación divina. Las cuatro utilidades (enseñar, refutar, corregir, instruir) son dimensiones del acto comunicativo. El pastor predica lo que Dios ha dicho."
    }
  ],
  "k50": [
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer ve en 'hombre de Dios' (anthrōpos theou) título del profeta. La Escritura lo hace 'artios' (enteramente apto) y 'exērtismenos' (completamente equipado). La perfección pastoral no es misticismo sino competencia bíblica. La Escritura no es ornamento sino herramienta del oficio. Sin ella el pastor pastorea a ciegas."
    },
    {
      "author": "Síntesis basada en Charles Spurgeon · Sermones sobre la Escritura",
      "text": "Spurgeon llamaba a los ministros 'hombres del Libro'. El hombre de Dios es hombre de la Escritura. La perfección (artios) no es moralismo sino capacitación. El equipo (exērtismenos) es para toda buena obra. La Escritura es espada (Ef 6), lámpara (Sal 119), semilla (Lc 8), leche (1 P 2), carne sólida (He 5)."
    }
  ],
  "k51": [
    {
      "author": "Síntesis basada en Charles Spurgeon · Sermones sobre la Escritura",
      "text": "Spurgeon predicó que la Escritura es brújula y bisturí: orienta y opera. Las cuatro utilidades son dos positivas (enseñar, instruir) y dos negativas (refutar, corregir). Hebreos 4:12 amplifica: la palabra discierne pensamientos e intenciones. El pastor que no la usa pastorea a ciegas y opera con guante."
    },
    {
      "author": "Síntesis basada en F.F. Bruce · The Message of the New Testament",
      "text": "Bruce ve en las cuatro utilidades la pedagogía pastoral completa. Enseñar es construir; refutar es demoler lo falso; corregir es restaurar lo caído; instruir es cultivar lo justo. La Escritura es competente para estas cuatro operaciones porque es exhalada por Dios. La inspiración garantía la utilidad práctica."
    }
  ],
  "k52": [
    {
      "author": "Síntesis basada en Tom Schreiner · New Testament Theology",
      "text": "Schreiner subraya que la Escritura hace sabio 'para salvación'. Su fin no es información sino rescate. Romanos 1:16-17 articula el mismo binomio: evangelio, poder, salvación, fe. La Escritura sin Cristo es letra que mata (2 Co 3:6); con Cristo, es camino de salvación. Timoteo aprendió el AT pero llegó a Cristo."
    },
    {
      "author": "Síntesis basada en N.T. Wright · Scripture and the Authority of God",
      "text": "Wright lee la autoridad de la Escritura como autoridad para salvación, no para ciencia. La Biblia no es enciclopedia sino narrativa de salvación. La sabiduría bíblica culmina en Cristo. La Escritura se interpreta a sí misma cristocéntricamente. El pastor que la usa para otra cosa que salvar traiciona su fin."
    }
  ],
  "k53": [
    {
      "author": "Síntesis basada en Agustín de Hipona · De Doctrina Christiana",
      "text": "Agustín distingue 'uti' (usar) de 'frui' (gozar): la Escritura se usa para gozar de Dios. Los réprobos invierten el orden: usan a Dios para gozarse en sí mismos. La verdad no es posesión intelectual sino Persona a quien se obedece. La inteligencia bíblica nace del temor del Señor (Job 28:28)."
    },
    {
      "author": "Síntesis basada en Kevin Vanhoozer · The Drama of Doctrine",
      "text": "Vanhoozer lee la resistencia a la verdad como resistencia dramática. Los falsos maestros hacen mal su papel en el drama de la redención. La Escritura es guión; el teólogo, actor. La ortodoxia es fidelidad al guión; la herejía, improvisación. El 'temor del Señor' (Job 28:28) es la sabiduría que ubica al actor en el drama correcto."
    }
  ],
  "k54": [
    {
      "author": "Síntesis basada en William Mounce · Pastoral Epistles (PNTC)",
      "text": "Mounce analiza la solemnidad del encargo: apela a la venida del Juez. La predicación no es preferencia pastoral sino mandato escatológico. 'En su manifestación y en su reino' une epifanía (parusía) y reinado. La urgencia de predicar nace de la certeza del juicio. Sin predicación, desobediencia al Rey que viene."
    },
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham conecta 2 Ti 4:1 con Ap 19: la parusía es aparición del Juez. La predicación pastoral vive ante este horizonte. El mandato no es opcional porque el juicio es cierto. Hechos 10:42 identifica al Juez: Cristo resucitado. La esperanza escatológica sostiene la urgencia pastoral."
    }
  ],
  "k55": [
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya que 'predica la palabra' es el testamento central. 'A tiempo y fuera de tiempo' rompe la comodidad del calendario pastoral. Cuatro verbos despliegan el ministerio: redarguye, reprende, exhorta, enseña. La paciencia y la doctrina son las dos alas que sostienen el vuelo de la predicación."
    },
    {
      "author": "Síntesis basada en Hughes Oliphant Old · The Reading and Preaching of the Scriptures",
      "text": "Old lee este mandato como carta magna de la predicación cristiana. El 'kēryxon' evoca al heraldo real. La predicación no es conferencia ni terapia sino anuncio del Rey. Los cuatro verbos cubren el espectro: convencer al confundido, reprender al rebelde, exhortar al cansado, enseñar al dócil. La paciencia evita la prisa del desesperado."
    }
  ],
  "k56": [
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall lee la 'comezón de oír' (kēthēn akoēs) como patología auditiva. El oyente busca lo que halaga, no lo que sana. La apostasía produce mercado de maestros a la carta. Isaías 30 lo había anunciado: 'decidnos cosas suaves'. La sana doctrina duele; el falso maestro anestesia. Predicar en el tiempo de la comezón es la prueba."
    },
    {
      "author": "Síntesis basada en D.A. Carson · The Gagging of God",
      "text": "Carson ve en la comezón de oír el síndrome de la posmodernidad religiosa. El oyente consumidor elige maestros como elige marcas. La apostasía es democratización del error. La sana doctrina se vuelve impopular porque no complace. El pastor fiel predica contra la corriente del consumo religioso."
    }
  ],
  "k57": [
    {
      "author": "Síntesis basada en Donald Guthrie · The Pastoral Epistles (TNTC)",
      "text": "Guthrie analiza los verbos 'apotrepō' (apartar) y 'ektrepō' (volverse). La apostasía es postural: el cuerpo se orienta hacia la fábula. Jeremías 5:31 vincula el falso profeta con el pueblo que 'así lo quiere'. La herejía es co-producción entre maestro cómplice y oyente exigente. La verdad requiere oído recto."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth ve en el apartarse del oído la dinámica de la apostasía. La verdad requiere disponibilidad auditiva. La fábula es lo que el oído torcido produce. La iglesia que se vuelve a fábulas pierde la palabra. El pastor predica no para retener al oyente sino para mantenerse fiel al que lo envió."
    }
  ],
  "k58": [
    {
      "author": "Síntesis basada en Philip Towner · The Letters to Timothy and Titus (NICNT)",
      "text": "Towner nota los cuatro imperativos: sé sobrio, soporta, haz obra de evangelista, cumple tu ministerio. La sobriedad no es frialdad sino lucidez; el evangelista no reemplaza al pastor sino que lo complementa. El ministerio se cumple, no se abandona. La fidelidad final es el sello del siervo."
    },
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen subraya que 'nēphe' (sé sobrio) es virtud vigilante (1 P 5:8). El ministro embriagado por novedades o contiendas pierde la lucidez. La sobriedad es condición del que vela en la noche escatológica. El evangelista anuncia la buena nueva; el pastor la profundiza. Ambos oficios se complementan en el ministerio total."
    }
  ],
  "k59": [
    {
      "author": "Síntesis basada en William Hendriksen · Exposition of the Pastoral Epistles",
      "text": "Hendriksen lee 'ēdē spendomai' (ya estoy siendo derramado) como lenguaje de la libación sacrificial. La muerte de Pablo es ofrenda, no derrota. El Salmo 116 estima la muerte de los santos. La 'partida' (analysis) es vocablo náutico: soltar amarras. Pablo no muere, zarpa. El testamento pastoral nace de la lucidez del puerto."
    },
    {
      "author": "Síntesis basada en Michael Horton · The Christian Faith",
      "text": "Horton ve en la libación de Pablo la teología del martirio. La muerte del testigo se une al sacrificio de Cristo (Flp 2:17). No es propiciatoria sino doxológica. La ofrenda del mártir es perfume ante Dios. El preso romano se vuelve sacerdote de su propia muerte, ofreciéndola al Dios que la recibe."
    }
  ],
  "k60": [
    {
      "author": "Síntesis basada en Martyn Lloyd-Jones · Exposiciones sobre las Pastorales",
      "text": "Lloyd-Jones predicó este versículo como el testamento del ministerio cristiano. Tres verbos en perfecto: he peleado, he acabado, he guardado. El perfecto es logro consolidado. 1 Timoteo 6:12 mandaba 'pelea'; ahora el mandato es memoria cumplida. La carrera no se corre para iniciar sino para terminar."
    },
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott lee los tres perfectos como confesión del ministerio terminado. Pablo no se jacta: confiesa haber terminado lo que empezó. La perseverancia final es don tan gratuito como el arrepentimiento inicial. La carrera terminada es evidencia de la gracia que sostuvo cada paso. Guardar la fe es devolver el depósito intacto."
    }
  ],
  "k61": [
    {
      "author": "Síntesis basada en N.T. Wright · Paul for Everyone: The Pastoral Letters",
      "text": "Wright lee la 'carrera' (dromos) como vocablo del estadio. Hebreos 12 corre 'con paciencia' mirando a Jesús. Pablo no se jacta: confiesa haber terminado lo que empezó. La perseverancia final es don tan gratuito como el arrepentimiento inicial. La carrera terminada es evidencia de la gracia que sostuvo cada paso."
    },
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson ve en 'he acabado la carrera' la virtud de la constancia. La carrera no se gana al inicio sino al final. El ministerio no se mide por comienzos brillantes sino por finales fieles. Pablo termina porque empezó en gracia y permaneció en gracia. La longanimidad del corredor es evidencia de la gracia que no lo soltó."
    }
  ],
  "k62": [
    {
      "author": "Síntesis basada en George Knight · The Pastoral Epistles (NIGTC)",
      "text": "Knight analiza 'tetērēka tēn pistin' (he guardado la fe). Puede significar la fe subjetiva (mi fidelidad) u objetiva (el depósito doctrinal). Ambas se implican: guardar la doctrina requiere fidelidad personal. Apocalipsis 3:11 manda 'retén lo que tienes'. El depósito se devuelve sin mella."
    },
    {
      "author": "Síntesis basada en Tom Schreiner · New Testament Theology",
      "text": "Schreiner nota que 'pistis' en Pastorales oscila entre fidelidad y doctrina. Aquí ambas se funden: el que es fiel a la doctrina demuestra fidelidad personal. Elías creía haber quedado solo (1 R 19); Pablo confiesa que la fe permaneció intacta. La guarda de la fe es obra de Dios en el creyente que se deja guardar."
    }
  ],
  "k63": [
    {
      "author": "Síntesis basada en Thomas Oden · First and Second Timothy and Titus (Interpretation)",
      "text": "Oden lee la 'corona de justicia' como premio escatológico. No es mérito sino recompensa a la fe que peleó. Santiago 1:12 promete corona de vida a los que aman a Dios. La corona es 'guardada' (apokeitai): ya está reservada. 'Aquel día' es el tribunal de Cristo. La esperanza escatológica es colectiva."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que el 'stephanos' era corona del vencedor en los juegos ístmicos, no diadema real. La corona de hojas secas era gloria efímera; la corona de justicia, eterna. La imagen recontextualiza el honor civil grecorromano en clave escatológica. El atleta fiel recibe del Juez justo la corona reservada."
    }
  ],
  "k64": [
    {
      "author": "Síntesis basada en Richard Bauckham · The Theology of the Book of Revelation",
      "text": "Bauckham conecta el 'juez justo' con Gn 18:25. Pablo apela al mismo carácter divino en el umbral del martirio. Hechos 17:31 identifica al Juez: Cristo resucitado. La corona se entrega 'en aquel día' del juicio. La esperanza cristiana no es evasiva: atraviesa el tribunal confiando en el Juez justificado en el Espíritu (1 Ti 3:16)."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth ve en el 'juez justo' la garantía de la esperanza cristiana. El juicio no es amenaza sino vindicación del siervo fiel. Cristo es juez y salvador a la vez. La corona se entrega en el día del juicio porque el juicio vindica al creyente en Cristo. La justicia del Juez es la justicia imputada al justificado."
    }
  ],
  "k65": [
    {
      "author": "Síntesis basada en Luke Timothy Johnson · The First and Second Letters to Timothy (AB)",
      "text": "Johnson lee la apostasía de Demas como tragedia íntima. 'Agapēsas ton nyn aiōna' (amó este siglo) es el mismo verbo del amor a la venida de Cristo (v.8). El amor se ordena o al mundo o a la parusía. Colosenses 4:14 lo nombraba colaborador; ahora desertó. Ahitofel prefigura al colaborador que traiciona."
    },
    {
      "author": "Síntesis basada en John Stott · Guard the Truth (BST)",
      "text": "Stott subraya que la apostasía no es solo de falsos maestros externos; puede tocar al colaborador cercano. Demas no fue hereje sino cobarde: amó el mundo presente. La advertencia es para todo ministro: el amor al mundo puede corroer la vocación. La apostasía íntima duele más que la oposición externa."
    }
  ],
  "k66": [
    {
      "author": "Síntesis basada en William Barclay · The Letters to Timothy, Titus and Philemon (DSB)",
      "text": "Barclay lee los nombres de los colaboradores como historia de reconciliación. Lucas, el médico evangelista, es el último compañero del preso. Marcos, antes rechazado por Pablo (Hch 15:38), ahora es 'útil para el ministerio'. La reconciliación apostólica es signo de madurez: el Pablo del final repara el Pablo del medio."
    },
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener nota que Lucas está con Pablo en Roma (cf. 'nosotros' de Hch 27-28). Marcos es primo de Bernabé (Col 4:10) y ahora reconciliado con Pablo. El capote de Marcos (¿evangelio?) y los pergaminos son tesoros del preso. El ministerio se sostiene en red de colaboradores fieles que el apóstol reconoce al final."
    }
  ],
  "k67": [
    {
      "author": "Síntesis basada en Eugene Peterson · A Long Obedience in the Same Direction",
      "text": "Peterson lee la petición del capote y los pergaminos como símbolo del pastor que nunca deja de estudiar. Pablo en el umbral del martirio sigue leyendo. Los pergaminos probablemente contienen las Escrituras hebreas. El pastor que muere sigue aprendiendo. El intelecto devoto no se jubila: el ministerio es aprendizaje hasta el último aliento."
    },
    {
      "author": "Síntesis basada en J.I. Packer · Knowing God",
      "text": "Packer ve en los pergaminos la devoción intelectual del apóstol. El ministro que no lee no pastorea. Pablo pide tres cosas: abrigo físico (capote), libros (probablemente comentarios) y pergaminos (Escrituras). La jerarquía 'mayormente los pergaminos' muestra prioridades: primero la Palabra, luego lo demás. La piedad no es anti-intelectual."
    }
  ],
  "k68": [
    {
      "author": "Síntesis basada en Craig Keener · IVP Bible Background Commentary",
      "text": "Keener ubica a Alejandro el calderero (chalkeus) probablemente como el judío de Hch 19:33 que denunció a Pablo en el motín de Éfeso. El 'el Señor le pague' no es venganza sino entrega al Juez justo (v.8). El Salmo 109 modela la oración del perseguido. La advertencia pastoral protege a Timoteo del adversario común."
    },
    {
      "author": "Síntesis basada en Juan Calvino · Comentario a las epístolas Pastorales",
      "text": "Calvino comenta que la imprecación 'el Señor le pague' es fórmula de entrega, no de venganza personal. Pablo no toma justicia en sus manos: confía al Juez justo. El Salmo 109 es modelo de oración del perseguido. La advertencia 'guárdate tú también' muestra preocupación pastoral: Pablo protege al sucesor del adversario común."
    }
  ],
  "k69": [
    {
      "author": "Síntesis basada en Dietrich Bonhoeffer · Discipulado",
      "text": "Bonhoeffer lee el abandono humano como réplica del grito del Salmo 22. Cristo fue abandonado; su apóstol también. Pero 'el Señor estuvo a mi lado' (parēgeneto): la presencia pascual sostiene al preso. La predicación se cumple 'por mí': el testigo encadenado es sujeto de la profecía. El león no devoró: el ministerio se completa."
    },
    {
      "author": "Síntesis basada en Karl Barth · Dogmática eclesial",
      "text": "Barth ve en este pasaje la christología del testimonio. Cristo resucitado está al lado del testigo encadenado. La presencia de Cristo no es mística sino histórica: el Resucitado acompaña al preso. La predicación 'se cumple por mí' es vocación: el mártir completa en su carne lo que falta de las aflicciones de Cristo (Col 1:24)."
    }
  ],
  "k70": [
    {
      "author": "Síntesis basada en Juan Crisóstomo · Homilías sobre 2 Timoteo",
      "text": "Crisóstomo comenta que la confianza final no es escapismo: 'me librará de toda obra mala y me preservará para su reino celestial'. Liberación ética y preservación escatológica en una frase. El Salmo 31 encomienda el espíritu; Pablo lo hace en clave de reino. La doxología cierra la carta como empezó: con la gracia y la gloria del Dios que salva."
    },
    {
      "author": "Síntesis basada en I. Howard Marshall · The Pastoral Epistles (ICC)",
      "text": "Marshall lee la doble confianza escatológica: rescate del mal y preservación para el reino. El verbo 'hyomai' evoca el rescate del Padre nuestro (Mt 6:13). La doxología final resuena con Romanos 11:36: a él la gloria por los siglos. La carta termina como empezó: con la gracia y la gloria del Dios que salva y guarda hasta el fin."
    }
  ]
};

const GLOSSARY = {
  "Inspiración": "Del griego 'theopneustos' (exhalada por Dios, hapax NT). En 2 Ti 3:16, toda la Escritura es 'theopneustos': tiene origen divino. No significa 'inspiradora' sino que Dios exhaló su contenido por los autores humanos. La inspiración garantiza la utilidad pastoral: enseñar, refutar, corregir, instruir en justicia.",
  "Escritura": "Del griego 'graphē'. En 2 Ti 3:15-16, las 'hiera grammata' (sagradas letras) son el AT que Timoteo aprendió desde la niñez. La Escritura hace sabio para salvación por la fe en Cristo Jesús. La Escritura no se cumple en sí misma sino en Cristo (Jn 5:39). Es lámpara (Sal 119:105) y espada (He 4:12).",
  "Depósito": "Del griego 'parathēkē' (lo confiado en custodia). En 2 Ti 1:12, 1:14, el depósito es el evangelio confiado a Timoteo; en 1:12 también puede ser lo que Pablo confió a Dios. Custodiar el depósito es obra trinitaria: por el Espíritu Santo que mora en nosotros. No es conservadurismo estático sino fidelidad transmisiva.",
  "Soldado": "Del griego 'stratiōtēs'. En 2 Ti 2:3-4, el pastor es soldado de Jesucristo que sufre penalidades (kakopatheō) y no se enreda en negocios civiles. La imagen evoca la disciplina militar: entrega singular, obediencia al que lo alistó, foco en la guerra que importa. El soldado pastoral pelea con armas espirituales (Ef 6).",
  "Atleta": "Del griego 'athleō' (luchar según reglas). En 2 Ti 2:5, el atleta no es coronado si no compite 'nomimōs' (legítimamente). La imagen evoca los juegos ístmicos. La ortodoxia y la ética son las reglas del ministerio: el atajo descalifica. La corona es para el fiel, no para el astuto.",
  "Labrador": "Del griego 'geōrgos'. En 2 Ti 2:6, el labrador trabaja primero antes de participar del fruto. La metáfora desmonta la impaciencia carismática que busca cosecha sin siembra. El ministerio es agricultura de almas: tiempo, sudor, espera. El fruto compartido es el salario del que siembra.",
  "Obrero aprobado": "Del griego 'dokimos ergatēs'. En 2 Ti 2:15, el obrero aprobado corta recto (orthotomeō) la palabra de verdad. 'Dokimos' (probado, aprobado) opone a 'adokimos' (réprobo) de 3:8. La aprobación es ante Dios, no ante auditorio. El obrero no mezcla oro con paja.",
  "Vaso de honra": "Del griego 'skeuos timēs'. En 2 Ti 2:20-21, en la casa grande hay vasos de oro y de barro, para honra y para deshonra. La distinción no es de origen sino de uso y pureza. El que se limpia será 'skeuos eis timēn', santificado, útil al Señor, dispuesto para toda buena obra.",
  "Apostasía": "Del griego 'apostasia' (abandono, defección). En 2 Ti 3:1-9, la apostasía escatológica se manifiesta en catálogos de vicios y apariencia de piedad sin poder. Los 'postreros días' comenzaron con Pentecostés y corren hasta la parusía. Apostatar es apartar el oído de la verdad y volverse a fábulas (4:4).",
  "Combate": "Del griego 'agōn' (lucha del atleta, no guerra militar). En 2 Ti 4:7, 'el buen combate' (ton kalon agōna). El combate pastoral no es contra adversarios humanos sino contra la apostasía que los engendra. El atleta se disciplina y pelea con la verdad, no con la espada.",
  "Corona de justicia": "Del griego 'stephanos dikaiosynēs'. En 2 Ti 4:8, la corona del vencedor en los juegos (no diadema real) reservada para los que aman la epifanía de Cristo. No es premio a méritos sino recompensa a la fe que peleó. La corona está 'apokeitai' (reservada, guardada) para el día final.",
  "Epifanía": "Del griego 'epiphaneia' (aparición visible, manifestación). En 2 Ti, articula la esperanza pastoral: la epifanía pasada del Salvador (1:10) y la futura de Cristo juez (4:1, 4:8). La vida piadosa vive entre las dos epifanías. El título recontextualiza el culto imperial romano bajo la manifestación del verdadero Rey.",
  "Promesa de vida": "Del griego 'epangelia zōēs'. En 2 Ti 1:1, Pablo es apóstol 'según la promesa de la vida que es en Cristo Jesús'. La promesa abraza desde Dt 30 (la vida y el bien) hasta 1 Jn 2:25 (la vida eterna). En la carta del martirio, la vida es lo que Pablo no perderá.",
  "Sana doctrina": "Del griego 'hygiainousa didaskalia' (enseñanza saludable). En 2 Ti 4:3, vendrá tiempo cuando los hombres no sufrirán la sana doctrina. La teología que produce contiendas y comezón de oír es teología enferma. La salud doctrinal se verifica por su fruto ético y pastoral.",
  "Palabra fiel": "Del griego 'pistos ho logos'. En 2 Ti 2:11, introduce el himno bautismal cuádruple (si morimos reinaremos...). Es una de cinco fórmulas en las Pastorales (1 Ti 1:15; 3:1; 4:9; 2 Ti 2:11; Tit 3:8). Cada una introduce un núcleo dogmático o ético del evangelio apostólico.",
  "Avivar el don": "Del griego 'anazōpyreō' (volver a encender el fuego, hapax NT). En 2 Ti 1:6, Timoteo debe avivar el don carismático recibido por imposición de manos. La imagen evoca el altar del holocausto cuyo fuego no debía apagarse (Lv 6). El ministerio es brasa que se atenúa sin aliento espiritual.",
  "Espíritu de poder": "Del griego 'pneuma dynamis'. En 2 Ti 1:7, no es otro Espíritu sino el Espíritu recibido en tres manifestaciones operativas: poder, amor, dominio propio. El poder es para testimoniar, el amor para sufrir, el dominio para ordenar el ministerio. Frente a la prisión, Timoteo recibe espíritu contrario al miedo.",
  "Limpia conciencia": "Del griego 'kathara syneidēsis'. En 2 Ti 1:3, Pablo sirve a Dios con limpia conciencia como sus antepasados. La conciencia limpia no es mérito sino don custodiado. El Salmo 24 condiciona el acceso a Dios a manos limpias y corazón puro. Sin conciencia, la fe naufraga (1 Ti 1:19).",
  "Predicador": "Del griego 'kēryx' (heraldo). En 2 Ti 1:11, Pablo es heraldo, apóstol y maestro. El heraldo proclama lo recibido del Rey, no sus opiniones. En 4:2, el mandato 'kēryxon ton logon' (predica la palabra) es el testamento central. El heraldo no modifica el mensaje; lo entrega intacto.",
  "Maestro": "Del griego 'didaskalos'. En 2 Ti 1:11, Pablo es también maestro. La enseñanza instruye para que el mensaje fructifique. El maestro idóneo (2:2) es criterio de la sucesión: el depósito no se confía a cualquiera. La enseñanza sana (4:3) es la medicina del alma.",
  "Sucesión apostólica": "En 2 Ti 2:2, el encadenamiento cuádruple (Pablo → Timoteo → hombres fieles → otros). No es jerarquía mágica sino transmisión pedagógica del evangelio ante testigos. La cadena se rompe cuando el eslabón olvida que es puente. La fidelidad final (4:7) presupone la transmisión fiel.",
  "Hombres fieles": "Del griego 'pistoi anthrōpoi'. En 2 Ti 2:2, criterio de selección del depósito. Fidelidad y capacidad de enseñar son los dos requisitos. La fidelidad no es temperamento sino virtud cultivada en la comunidad de los que invocan al Señor de corazón limpio (2:22).",
  "Fundamento firme": "Del griego 'stereos themelios'. En 2 Ti 2:19, el fundamento de Dios permanece firme con doble sello: eleccionario ('conoce el Señor a los suyos') y ético ('apártese de iniquidad'). La herejía no conmueve el fundamento; sólo revela quiénes están sobre él. Elección y santidad son inseparables.",
  "Pasiones juveniles": "Del griego 'neōterikai epithymiai' (hapax NT). En 2 Ti 2:22, no son solo sexuales: incluyen impulsos de orgullo, ambición y disputa del joven ministro. La juventud no es solo edad sino inclinación inconstante. Huir es verbo activo: la ascesis pastoral no es pasiva sino movimiento de rechazo.",
  "Siervo del Señor": "Del griego 'doulos kyriou'. En 2 Ti 2:24, el siervo no debe ser contencioso sino amable, apto para enseñar, sufrido, manso. El título evoca a Moisés, David y los profetas. La autoridad del siervo nace del servicio, no del dominio. La mansedumbre corrige al opositor para su arrepentimiento.",
  "Mansedumbre": "Del griego 'praïtēs'. En 2 Ti 2:25, el siervo del Señor corrige con mansedumbre a los que se oponen. No es debilidad sino fuerza bajo control. La mansedumbre pastoral abre la puerta al arrepentimiento que es don de Dios. Cristo manso (Mt 11:29) es el modelo.",
  "Lazo del diablo": "Del griego 'pagis tou diabolou'. En 2 Ti 2:26, los opositores están presos en el lazo del diablo, capturados vivos para hacer su voluntad. La mansedumbre pastoral busca que se arrepientan y escape del lazo. La guerra pastoral no es contra los herejes sino contra el engañador que los captura.",
  "Postreros días": "Del griego 'eschatēs hēmerai'. En 2 Ti 3:1, los postreros días comenzaron con Pentecostés y corren hasta la parusía. No son fecha calendárica sino era escatológica inaugurada por Cristo. La iglesia vive toda su historia en el tiempo final. Los 'tiempos peligrosos' son el clima moral de esta era.",
  "Tiempos peligrosos": "Del griego 'chalepoi kairoi'. En 2 Ti 3:1, describe el clima moral de los postreros días. 'Chalepos' significa difícil, peligroso, penoso. La apostasía no es excepción sino norma escatológica. El pastor lo sabe y no desespera: la verdad no necesita defensa triunfal sino paciencia.",
  "Apariencia de piedad": "Del griego 'morphōsis eusebeias'. En 2 Ti 3:5, la forma sin fuerza (dynamis). Jesús ya había denunciado este culto hueco (Is 29:13). La fe sin poder es peor que el ateísmo: disfraza la apostasía con ropaje devoto. Evitar no es intolerancia sino higiene pastoral.",
  "Jannes y Jambres": "Nombres de la tradición judía para los magos de Faraón que opusieron sus varas a la de Aarón (Ex 7:11). En 2 Ti 3:8, Pablo los cita como tipología de los falsos maestros que resisten la verdad. La mentira histórica prefigura la herejía presente. Su insensatez será manifiesta como la de aquéllos.",
  "Persecución": "Del griego 'diōgmos'. En 2 Ti 3:12, todos los que quieren vivir piadosamente padecerán persecución. No es accidente sino consecuencia de la piedad cristológica. La ausencia de persecución puede ser signo de asimilación. Los tres amigos de Daniel 3 prefiguran esta certeza.",
  "Sagradas Escrituras": "Del griego 'hiera grammata' (hapax en Pastorales). En 2 Ti 3:15, expresión única para el AT, con resonancia del judaísmo helenístico. Timoteo las conoce 'desde la niñez' (brephos), fruto de la pedagogía materna. La Escritura hace sabio para salvación por la fe en Cristo Jesús.",
  "Hombre de Dios": "Del griego 'anthrōpos theou'. En 2 Ti 3:17, título que evoca a Moisés (Dt 33:1), David y Elías (1 R 17:24). La Escritura lo hace 'artios' (enteramente apto) y 'exērtismenos' (completamente equipado) para toda buena obra. La perfección pastoral no es misticismo sino competencia bíblica.",
  "Predica la palabra": "Del griego 'kēryxon ton logon'. En 2 Ti 4:2, el imperativo central del testamento paulino. El heraldo proclama lo recibido del Rey. 'A tiempo y fuera de tiempo' rompe la comodidad del calendario pastoral. La predicación es mandato escatológico, no preferencia opcional.",
  "Sobrio": "Del griego 'nēphe'. En 2 Ti 4:5, el pastor debe ser sobrio en todo. La sobriedad no es frialdad sino lucidez vigilante (1 P 5:8). El ministro embriagado por novedades o contiendas pierde la lucidez del heraldo. La sobriedad es condición del que vela en la noche escatológica.",
  "Evangelista": "Del griego 'euangelistēs'. En 2 Ti 4:5, Timoteo debe 'hacer obra de evangelista'. El evangelista no reemplaza al pastor sino que lo complementa. Felipe era evangelista (Hch 21:8). El ministerio cuádruple (Ef 4:11) incluye evangelistas junto a apóstoles, profetas, pastores y maestros.",
  "Derramado en libación": "Del griego 'spendomai'. En 2 Ti 4:6, Pablo está siendo derramado como libación sacrificial. El verbo evoca la ofrenda de vino sobre el sacrificio (Nm 15). La muerte del apóstol es ofrenda, no derrota. Flp 2:17 usa el mismo verbo. La partida (analysis) es vocablo náutico: soltar amarras."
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
