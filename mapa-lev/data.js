const BOOK_ID = 'lev';
window.BOOK_META = {
  book_id: "lev",
  book_name: "Levítico",
  book_abbr: "Lv",
  testament: "AT",
  canonical_position: 3,
  chapters: 27,
  author_traditional: "Moisés",
  date_written: "ca. 1440-1400 a.C.",
  place_written: "desierto del Sinaí",
  category: "at",
  clusters: 9,
};

// NODES se ensambla desde data-nodes-1.js + data-nodes-2.js (cargados antes).
const NODES = window.LEV_NODES_PARTS.flat();
if (NODES.length !== 70) { console.error('Levítico: se esperaban 70 nodos, hay ' + NODES.length); }

// ADDITIONAL_COMMENTS viene de data-comments.js (cargado antes).
const ADDITIONAL_COMMENTS = window.LEV_ADDITIONAL_COMMENTS;

const CONNECTIONS = [
  ["lv1","lv2"],
  ["lv2","lv3"],
  ["lv3","lv4"],
  ["lv4","lv5"],
  ["lv5","lv6"],
  ["lv6","lv7"],
  ["lv7","lv8"],
  ["lv9","lv10"],
  ["lv10","lv11"],
  ["lv11","lv12"],
  ["lv12","lv13"],
  ["lv13","lv14"],
  ["lv14","lv15"],
  ["lv15","lv16"],
  ["lv17","lv18"],
  ["lv18","lv19"],
  ["lv19","lv20"],
  ["lv20","lv21"],
  ["lv21","lv22"],
  ["lv22","lv23"],
  ["lv23","lv24"],
  ["lv25","lv26"],
  ["lv26","lv27"],
  ["lv27","lv28"],
  ["lv28","lv29"],
  ["lv29","lv30"],
  ["lv30","lv31"],
  ["lv31","lv32"],
  ["lv33","lv34"],
  ["lv34","lv35"],
  ["lv35","lv36"],
  ["lv36","lv37"],
  ["lv37","lv38"],
  ["lv38","lv39"],
  ["lv39","lv40"],
  ["lv41","lv42"],
  ["lv42","lv43"],
  ["lv43","lv44"],
  ["lv44","lv45"],
  ["lv45","lv46"],
  ["lv46","lv47"],
  ["lv47","lv48"],
  ["lv48","lv49"],
  ["lv50","lv51"],
  ["lv51","lv52"],
  ["lv52","lv53"],
  ["lv53","lv54"],
  ["lv54","lv55"],
  ["lv55","lv56"],
  ["lv56","lv57"],
  ["lv58","lv59"],
  ["lv59","lv60"],
  ["lv60","lv61"],
  ["lv61","lv62"],
  ["lv62","lv63"],
  ["lv63","lv64"],
  ["lv65","lv66"],
  ["lv66","lv67"],
  ["lv67","lv68"],
  ["lv68","lv69"],
  ["lv69","lv70"],
  ["lv1","lv8"],
  ["lv4","lv8"],
  ["lv9","lv15"],
  ["lv17","lv24"],
  ["lv20","lv22"],
  ["lv25","lv32"],
  ["lv28","lv30"],
  ["lv33","lv40"],
  ["lv34","lv37"],
  ["lv35","lv40"],
  ["lv41","lv49"],
  ["lv46","lv47"],
  ["lv50","lv55"],
  ["lv52","lv53"],
  ["lv58","lv64"],
  ["lv59","lv60"],
  ["lv65","lv70"],
  ["lv67","lv68"],
  ["lv67","lv70"],
  ["lv66","lv68"],
  ["lv8","lv40"],
  ["lv8","lv67"],
  ["lv24","lv67"],
  ["lv15","lv35"],
  ["lv22","lv24"],
  ["lv25","lv42"],
  ["lv28","lv32"],
  ["lv30","lv67"],
  ["lv42","lv41"],
  ["lv45","lv70"],
  ["lv46","lv69"],
  ["lv49","lv43"],
  ["lv59","lv70"],
  ["lv63","lv65"],
  ["lv68","lv46"],
  ["lv70","lv63"],
  ["lv51","lv52"],
  ["lv54","lv39"],
  ["lv55","lv68"],
  ["lv57","lv68"]
];

const CLUSTERS = [
  [0, "LAS OFRENDAS · Lv 1:1-3:17", "Las cinco ofrendas: caminos de acceso", "Lv 1:1-3:17", "Jehová llama, holocausto de res, aves del pobre, ofrenda de grano, sin levadura con sal, ofrendas de paz, grasa y sangre, sombra y realidad"],
  [1, "OFRENDAS POR PECADO Y CULPA · Lv 4:1-7:38", "Expiación y reparación según el daño", "Lv 4:1-7:38", "pecado del sacerdote, congregación y gobernante, confesión sobre la víctima, restitución más un quinto, fuego continuo, sangre en el lugar santo, porciones del altar"],
  [2, "CONSAGRACIÓN DEL SACERDOCIO · Lv 8:1-10:20", "Sacerdotes al servicio de la gloria", "Lv 8:1-10:20", "lavado y vestiduras, sangre y óleo en oreja pulgar pie, la gloria aparece, fuego que cae, fuego extraño de Nadab y Abiú, me seré santificado, Cristo sumo sacerdote"],
  [3, "PUREZA E IMPUREZA · Lv 11:1-15:33", "Lo limpio y lo inmundo: el cuerpo como escuela", "Lv 11:1-15:33", "animales limpios e inmundos, lavamientos, purificación de la madre, diagnóstico de la lepra, dos aves y sangre del pasar, lepra en la casa, flujos corporales"],
  [4, "EL DÍA DE LA EXPIACIÓN · Lv 16:1-34", "Yom Kippur: el centro del libro", "Lv 16:1-34", "entrar una vez al año, dos cabras, incienso y sangre del toro, sangre por el pueblo, cabra de Azazel, fuera del campamento, afligir las almas, Cristo entró una vez"],
  [5, "SANTIDAD DE VIDA · Lv 17:1-22:33", "El código de santidad", "Lv 17:1-22:33", "un solo altar, la vida en la sangre, no como las naciones, descubrir la desnudez, la tierra vomita, sed santos, amor al prójimo, estatuas justas, moléque y médium"],
  [6, "FIESTAS Y TIEMPOS SANTOS · Lv 23:1-24:23", "El calendario de la presencia", "Lv 23:1-24:23", "sábado, pascua y ázimos, primicias y omer, fiesta de las semanas, trompetas y expiación, tabernáculos, aceite y pan de la proposición, el blasfemo y el talión"],
  [7, "JUBILEO Y BENDICIONES · Lv 25:1-26:46", "Libertad proclamada y pacto que permanece", "Lv 25:1-26:46", "año sabático, jubileo, redención de la tierra, el hermano pobre sin usura, siervos y heredad, bendiciones de la obediencia, maldiciones, confesión y memoria del pacto"],
  [8, "VOTOS Y SÍNTESIS · Lv 27:1-34", "Lo prometido y el camino santo", "Lv 27:1-34", "votos y valoraciones, casa campo y primogénito, diezmo y primogénitos, Cristo en Levítico, el camino del santo, la iglesia pueblo santo, la ciudad donde Dios habita"]
];

const INTRO = {
  "title": "Levítico",
  "subtitle": "Estructura del mapa · 9 grupos temáticos",
  "summary": "Levítico es el manual del pacto: cómo un pueblo pecador puede vivir en medio de un Dios santo. Atribuido tradicionalmente a Moisés (ca. 1440-1400 a.C.) en el desierto del Sinaí, el libro contiene más discursos directos de Dios que cualquier otro de la Torá. Temas clave: las cinco ofrendas como caminos de acceso (1-7), la consagración del sacerdocio (8-10), lo limpio y lo inmundo como pedagogía del cuerpo (11-15), el Día de la Expiación como centro del libro (16), el código de santidad que imita el carácter divino (17-26) y los votos que administran lo prometido (27). Toda la trama apunta a Cristo: las ofrendas se cumplen en el Cordero sin mancha, el sacerdocio en el Sumo Sacerdote eterno (Heb 7), la sangre del Yom Kippur en la entrada única al Lugar Santísimo (Heb 9), el código de santidad en la iglesia llamada nación santa (1 Pe 2) y el andar de Dios entre su pueblo en la ciudad sin templo (Ap 21). El texto original es hebreo (BHS); se conserva el campo \"greek\" por compatibilidad del sistema, usando el hebreo real con nota aclaratoria.",
  "why_order": "El orden sigue el flujo del libro. (1) Las ofrendas: cinco caminos de acceso — dedicación total, gratitud, comunión, purificación y reparación (1:1-3:17). (2) Ofrendas por pecado y culpa: la graduación del daño según el cargo y la lógica de la restitución (4:1-7:38). (3) Consagración del sacerdocio: lavado, vestiduras, unción, la gloria que acepta y el fuego extraño que juzga (8:1-10:20). (4) Pureza e impureza: alimentos, maternidad, lepra y flujos — el cuerpo como escuela de distinción (11:1-15:33). (5) El Día de la Expiación: el centro del libro, dos cabras, sangre en el trono y culpa desterrada (16:1-34). (6) Santidad de vida: sangre prohibida, límites sexuales, amor al prójimo y exclusividad de Jehová (17:1-22:33). (7) Fiestas y tiempos santos: sábado, pascua, primicias, Pentecostés, trompetas, tabernáculos y el talión (23:1-24:23). (8) Jubileo y bendiciones: la tierra que descansa, el goel que redime, la obediencia que trae la presencia (25:1-26:46). (9) Votos y síntesis: lo prometido se cumple, y el mapa entero apunta al Cordero, al sacerdote y al altar cumplidos en Cristo (27:1-34)."
};

const VERSIONS = {
  "lev-10:3": {
    "rvr1960": "Entonces dijo Moisés a Aarón: Esto es lo que habló Jehová, diciendo: En los que a mí se acercan me santificaré, y en presencia de todo el pueblo seré glorificado. Y Aarón calló.",
    "nvi": "Luego Moisés dijo a Aarón: Esto es lo que el Señor quiso decir cuando afirmó: A los que se me acercan los trataré con la santidad que me corresponde, y ante todo el pueblo manifestaré mi gloria.",
    "lbla": "Entonces Moisés dijo a Aarón: Esto es lo que Jehová habló, diciendo: Mostraré mi santidad en los que se acercan a mí, y ante todo el pueblo me glorificaré.",
    "note": "La RVR conserva el orden hebreo ('en los que a mí se acercan me santificaré'); NVI convierte la santidad en tratamiento ('los trataré con la santidad que me corresponde') y LBLA explicita el verbo ('mostraré mi santidad'). Las tres leen la misma tesis: la santidad de Dios se administra en quienes tienen acceso cercano — el juicio de Nadab y Abiú es pedagogía de la cercanía."
  },
  "lev-11:44-45": {
    "rvr1960": "Porque yo soy Jehová vuestro Dios; vosotros por tanto os santificaréis, y seréis santos, porque yo soy santo... Porque yo soy Jehová, que os hago subir de la tierra de Egipto para ser vuestro Dios: seréis, pues, santos, porque yo soy santo.",
    "nvi": "Yo soy el Señor su Dios; por tanto, conságrense y sean santos, porque yo soy santo... Yo soy el Señor, el que los sacó de Egipto para ser su Dios; conságrense, pues, y sean santos, porque yo soy santo.",
    "lbla": "Porque yo soy Jehová vuestro Dios; por tanto, os santificaréis y seréis santos, porque yo soy santo... porque yo soy Jehová, vuestro Dios, que os he hecho subir de la tierra de Egipto para ser vuestro Dios.",
    "note": "Las diferencias son de léxico y no de sentido: 'santificaréis' (RVR, LBLA) frente a 'conságrense' (NVI). La estructura es idéntica en las tres: la imitación del carácter divino como fundamento de la ley. Es el versículo que Pedro cita dos veces en su primera carta (1 Pe 1:16)."
  },
  "lev-16:21-22": {
    "rvr1960": "y pondrá Aarón sus dos manos sobre la cabeza del macho cabrío vivo, y confesará sobre él todas las iniquidades de los hijos de Israel, todas sus rebeliones y todos sus pecados, poniéndolos así sobre la cabeza del macho cabrío, y lo enviará al desierto por mano de un hombre destinado para esto. Y aquel macho cabrío llevará sobre sí todas las iniquidades de ellos a tierra inhabitada; y dejará ir al macho cabrío por el desierto.",
    "nvi": "Aarón pondrá las dos manos sobre la cabeza del macho cabrío vivo y confesará sobre él toda la maldad, la rebelión y los pecados de los israelitas, y los cargará a la cabeza del animal; después lo enviará al desierto, a cargo de un hombre designado.",
    "lbla": "Entonces Aarón pondrá sus dos manos sobre la cabeza del macho cabrío vivo, y confesará sobre él todas las iniquidades de los hijos de Israel y todas sus transgresiones, incluso todos sus pecados; y las pondrá sobre la cabeza del macho cabrío, y lo enviará al desierto por medio de un hombre dispuesto.",
    "note": "La lista triple de la culpa — iniquidades, rebeliones, pecados (RVR) — se conserva en las tres versiones: el texto hebreo acumula tres términos de transgresión. NVI simplifica a 'maldad, rebelión y pecados'. El debate interpretativo no está en la traducción sino en el destinatario: Azazel como demonio del desierto (Milgrom) o como 'el que quita' (etimología tradicional)."
  },
  "lev-17:11": {
    "rvr1960": "Porque la vida de la carne en la sangre está, y yo os la he dado para hacer expiación sobre el altar por vuestras almas; y la misma sangre hará expiación de la persona.",
    "nvi": "Porque la vida de todo ser vive en la sangre. Yo se la di a ustedes para que sobre el altar hagan expiación por su propia vida; por eso su sangre, que es su vida, hace expiación.",
    "lbla": "Porque la vida de la carne está en la sangre, y yo os la he dado sobre el altar para hacer expiación por vuestras almas; porque es la sangre la que por la vida hace expiación.",
    "note": "Las tres versiones consagran el mismo triple movimiento: la vida está en la sangre, Dios la da en el altar, la sangre expía la vida. RVR y LBLA traducen nefesh por 'almas', que es la vida entera del ser. Es el versículo que funda toda la teología de la sangre de Hebreos 9."
  },
  "lev-19:2": {
    "rvr1960": "Habla a toda la congregación de los hijos de Israel, y diles: Santos seréis, porque santo soy yo Jehová vuestro Dios.",
    "nvi": "Conságrense, y sean santos, porque yo soy santo; yo, el Señor su Dios.",
    "lbla": "Sed santos, porque yo soy santo; yo Jehová vuestro Dios.",
    "note": "El versículo más citado de Levítico RVR1960 dice 'Santos seréis, porque santo soy yo Jehová vuestro Dios'; NVI sustituye el imperativo por 'conságrense' en el primer hemistiquio. La estructura causal — santidad humana porque santidad divina — se mantiene intacta en las tres. Es la orden que resume el libro entero."
  },
  "lev-19:18": {
    "rvr1960": "No te vengarás, ni guardarás rencor a los hijos de tu pueblo, sino amarás a tu prójimo como a ti mismo. Yo Jehová.",
    "nvi": "No busques venganza ni guardes rencor a tus compatriotas, sino ama a tu prójimo como a ti mismo. Yo soy el Señor.",
    "lbla": "No tomarás venganza, ni guardarás resentimiento contra los hijos de tu pueblo, sino amarás a tu prójimo como a ti mismo. Yo soy Jehová.",
    "note": "Las tres versiones guardan la doble prohibición (venganza y rencor) antes del mandato positivo. Jesús cita la segunda mitad como el segundo mandamiento mayor (Mt 22:39) y Pablo la llama la plenitud de la ley (Ro 13:9). La firma final 'Yo Jehová' aparece en las tres: el amor al prójimo lleva la marca de su Autor."
  },
  "lev-25:10": {
    "rvr1960": "Y santificaréis el año cincuenta, y pregonaréis libertad en la tierra a todos sus moradores; ese año os será de jubileo, y volveréis cada uno a vuestra posesión, y cada cual volverá a su familia.",
    "nvi": "Consagren el año cincuenta y proclamen libertad en toda la tierra, para todos sus habitantes. Ese año les será sagrado; en él volverá cada uno a su propiedad y a su clan.",
    "lbla": "Y santificaréis el año cincuenta, y proclamaréis libertad por toda la tierra a todos sus moradores; será para vosotros jubileo, y cada uno de vosotros volverá a su posesión, y volveréis cada uno a vuestra familia.",
    "note": "La palabra clave es deror — 'libertad' en las tres versiones, tomada de la proclamación real antigua. NVI traduce 'sagrado' donde RVR y LBLA dicen 'santificaréis' — mismo verbo hebreo (qadash). El jubileo es la única fiesta que se proclama con trompeta y no con calendario: la libertad se anuncia, no se calcula."
  },
  "lev-26:12": {
    "rvr1960": "y andaré entre vosotros, y yo seré vuestro Dios, y vosotros seréis mi pueblo.",
    "nvi": "Yo caminaré entre ustedes, y seré su Dios, y ustedes serán mi pueblo.",
    "lbla": "Y andaré entre vosotros, y yo os seré por Dios, y vosotros me seréis por pueblo.",
    "note": "De traducción prácticamente unánime. El verbo 'andar' (hitallajti) es el del Edén — Dios caminaba en el jardín (Gn 3:8) — y es la promesa máxima del apéndice del pacto. Pablo la cita íntegramente en 2 Co 6:16 aplicándola a la iglesia como templo del Dios viviente: la cláusula del Levítico describe a la comunidad cristiana."
  }
};

const GLOSSARY = {
  "Expiación (kaphar)": "Del verbo hebreo kaphar — cubrir, limpiar, restaurar una relación dañada por el pecado. En Levítico, la expiación se hace con sangre dada por Dios sobre el altar (17:11): la vida entregada restaura la vida perdida. No significa 'encubrir el pecado' sino neutralizar su daño delante de Dios. El Día de la Expiación (Yom Kippur) es su aplicación anual al pueblo y al santuario, y Hebreos 9 la aplica a la cruz: sin derramamiento de sangre no hay expiación.",
  "Holocausto (olah)": "De la raíz 'ascender': el sacrificio que se quema entero en el altar, nada se comparte. Es el sacrificio de la dedicación total — el oferente identifica su vida con la víctima por la imposición de manos. Sube de mañana y de tarde ('el holocausto continuo'). En el nuevo pacto, Pablo lo aplica al creyente: presentar el cuerpo como sacrificio vivo (Ro 12:1).",
  "Ofrenda de grano (minja)": "Del hebreo minja, también 'tributo': harina fina con aceite e incienso, sin sangre. Es el don del agricultor y del pobre — lo cotidiano consagrado. Se ofrece sin levadura (corrupción) y con sal (pacto que no se pudre). Un puñado se quema como 'memorial' y el resto alimenta a los sacerdotes: el altar sostiene a quienes sirven.",
  "Ofrendas de paz (shelamim)": "De shalom, bienestar completo: el único sacrificio que termina en comida compartida. Dios recibe la grasa, el sacerdote el pecho y la pierna, y la familia come delante de Él. La comunión con Dios se celebra en mesa, no solo en humo. Pablo ve en la copa del altar la 'comunión' que anticipa la Cena del Señor (1 Co 10).",
  "Ofrenda por culpa (asham)": "El sacrificio de la restitución: cuando algo santo fue tocado o defraudado, se devuelve lo dañado más un quinto. El arrepentimiento que no repare es confesión a medias. Zaqueo aplica la lógica del asham en el Evangelio: 'si en algo he defraudado a alguno, se lo devuelvo cuadruplicado' (Lc 19:8).",
  "Santidad (qodesh)": "De la raíz qadash — separado para, consagrado. La santidad bíblica no es mística: es el carácter divino replicado en detalles (esquinas de campo, balanzas honestas, oreja que no jura falso). La frase 'sed santos porque yo soy santo' (19:2) es la única vez que la Torá da la razón moral completa: imitación. Pedro la cita a la iglesia entera (1 Pe 1:16).",
  "Impureza (tumah)": "Estado de contaminación que se transmite por contacto y se lava con agua y tiempo. No es pecado: es la pedagogía del diagnóstico — el cuerpo aprende la distinción entre vida y muerte antes que la conciencia. La meta declarada es 'hacer diferencia entre lo inmundo y lo limpio' (11:47). El nuevo pacto interioriza la tabla: lo inmundo se nombra en la intención (Mc 7).",
  "Lepra (tsaraat)": "No la enfermedad de Hansen: un deterioro visible en piel, tela o piedra que el sacerdote diagnostica con pausas de siete días. Es 'la muerte en miniatura' (Milgrom) invadiendo el espacio de los vivos, y su dramatización — el leproso rasgado, fuera del campamento — enseña visualmente la exclusión que el pecado produce. Su curación se celebra con dos aves: muerte y liberación en un solo par.",
  "Azazel": "El destinatario de la cabra del destierro del Yom Kippur (16:8-10). Lecturas principales: un demonio del desierto que recibe la culpa devuelta a su origen (Milgrom), o 'el que quita', la remoción misma. La imagen es radical: el pecado no se administra — se destierra fuera de la vista. Isaías funde ambas caras del rito en el Siervo que carga la iniquidad de muchos (Is 53:6).",
  "Jubileo (yovel / deror)": "Cada cincuenta años, el shofar proclama deror — libertad: herencias vuelven, esclavos salen, siembras cesan. No se negocia: se proclama. Isaías convierte el año en era mesiánica (61:1-2) y Jesús lo lee en Nazaret: 'hoy se ha cumplido esta Escritura' (Lc 4:21). El jubileo enseña que la libertad no se compra — se recibe proclamada.",
  "Goel (pariente redentor)": "El pariente más cercano que recompra la heredad perdida del hermano empobrecido (25:25) y puede redimir al propio hermano vendido por deudas. La institución presupone familia como red — nadie se pierde solo si la familia actúa. Booz es el goel de Rut; Cristo es el Goel del nuevo pacto: recompra con sangre propia lo que nadie más podía pagar.",
  "Sábado de sábados": "El nombre del Yom Kippur (16:31): el clímax del reposo — si el sábado semanal cesaba el trabajo, este cesa también el orgullo. El gesto requerido es interior: 'afligiréis vuestras almas'. La expiación es obra de Dios; la humildad es respuesta del hombre. El mismo título aplicará la tradición al Señor del sábado."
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
