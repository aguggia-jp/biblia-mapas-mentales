const BOOK_ID = 'exo';

window.BOOK_META = {
  book_id: "exo",
  book_name: "Éxodo",
  book_abbr: "Ex",
  testament: "AT",
  canonical_position: 2,
  chapters: 40,
  author_traditional: "Moisés",
  date_written: "ca. 1440-1400 a.C.",
  place_written: "desierto del Sinaí",
  category: "at",
  clusters: 9,
};

// NODES se ensambla desde data-nodes-1.js + data-nodes-2.js (cargados antes).
const NODES = window.EXO_NODES_PARTS.flat();
if (NODES.length !== 70) { console.error('Éxodo: se esperaban 70 nodos, hay ' + NODES.length); }

// ADDITIONAL_COMMENTS viene de data-comments.js (cargado antes).
const ADDITIONAL_COMMENTS = window.EXO_ADDITIONAL_COMMENTS;

const CONNECTIONS = [
  ["ex1","ex2"],
  ["ex2","ex3"],
  ["ex3","ex4"],
  ["ex4","ex5"],
  ["ex5","ex6"],
  ["ex6","ex7"],
  ["ex7","ex8"],
  ["ex3","ex6"],
  ["ex9","ex10"],
  ["ex10","ex11"],
  ["ex11","ex12"],
  ["ex12","ex13"],
  ["ex13","ex14"],
  ["ex14","ex15"],
  ["ex15","ex16"],
  ["ex10","ex13"],
  ["ex17","ex18"],
  ["ex18","ex19"],
  ["ex19","ex20"],
  ["ex20","ex21"],
  ["ex21","ex22"],
  ["ex22","ex23"],
  ["ex23","ex24"],
  ["ex20","ex23"],
  ["ex25","ex26"],
  ["ex26","ex27"],
  ["ex27","ex28"],
  ["ex28","ex29"],
  ["ex29","ex30"],
  ["ex30","ex31"],
  ["ex31","ex32"],
  ["ex25","ex28"],
  ["ex33","ex34"],
  ["ex34","ex35"],
  ["ex35","ex36"],
  ["ex36","ex37"],
  ["ex37","ex38"],
  ["ex38","ex39"],
  ["ex39","ex40"],
  ["ex35","ex38"],
  ["ex41","ex42"],
  ["ex42","ex43"],
  ["ex43","ex44"],
  ["ex44","ex45"],
  ["ex45","ex46"],
  ["ex46","ex47"],
  ["ex47","ex48"],
  ["ex42","ex44"],
  ["ex49","ex50"],
  ["ex50","ex51"],
  ["ex51","ex52"],
  ["ex52","ex53"],
  ["ex53","ex54"],
  ["ex54","ex55"],
  ["ex55","ex56"],
  ["ex50","ex52"],
  ["ex57","ex58"],
  ["ex58","ex59"],
  ["ex59","ex60"],
  ["ex60","ex61"],
  ["ex61","ex62"],
  ["ex62","ex63"],
  ["ex58","ex61"],
  ["ex64","ex65"],
  ["ex65","ex66"],
  ["ex66","ex67"],
  ["ex67","ex68"],
  ["ex68","ex69"],
  ["ex69","ex70"],
  ["ex64","ex66"],
  ["ex1","ex70"],
  ["ex8","ex41"],
  ["ex10","ex68"],
  ["ex14","ex27"],
  ["ex17","ex2"],
  ["ex22","ex68"],
  ["ex25","ex58"],
  ["ex25","ex64"],
  ["ex28","ex70"],
  ["ex31","ex1"],
  ["ex32","ex68"],
  ["ex33","ex36"],
  ["ex34","ex45"],
  ["ex35","ex40"],
  ["ex36","ex40"],
  ["ex37","ex39"],
  ["ex42","ex59"],
  ["ex43","ex55"],
  ["ex44","ex36"],
  ["ex46","ex28"],
  ["ex48","ex62"],
  ["ex49","ex70"],
  ["ex50","ex64"],
  ["ex52","ex67"],
  ["ex56","ex68"],
  ["ex60","ex70"],
  ["ex66","ex69"],
  ["ex63","ex70"],
  ["ex70","ex1"],
];

const CLUSTERS = [
  [
    0,
    "OPRESIÓN Y NACIMIENTO · Ex 1:1-2:25",
    "Opresión, parteras y arca de Moisés",
    "Ex 1:1-2:25",
    "Israel fecunda, nuevo Faraón, Shifra y Puá, edicto de los varones, arca de papiro, hija de Faraón, matanza del egipcio, Madián y Séfora, clamor del pacto"
  ],
  [
    1,
    "ZARZA ARDIENTE: EL LLAMADO · Ex 3:1-4:31",
    "El llamado de Moisés y el nombre divino",
    "Ex 3:1-4:31",
    "zarza que arde sin consumirse, Yo Seré el que Seré, tierra que fluye leche y miel, vara y mano leprosa, no soy elocuente, Aarón, Israel primogénito, circuncisión en el camino, el pueblo creyó y adoró"
  ],
  [
    2,
    "PLAGAS: EL PODER DE DIOS · Ex 5:1-11:10",
    "Confrontación con Faraón y los dioses de Egipto",
    "Ex 5:1-11:10",
    "ladrillos sin paja, Yo Jehová os redimiré, vara devora serpientes, sangre en el Nilo, ranas y piojos y moscas, peste y úlceras, granizo, langostas y tinieblas, plata y oro"
  ],
  [
    3,
    "PASCUA: EL CORDERO SALVA · Ex 12:1-13:22",
    "Institución de la pascua y salida de Egipto",
    "Ex 12:1-13:22",
    "cordero sin defecto, sangre en las puertas, pan sin levadura, muerte de los primogénitos, éxodo nocturno, consagración del primogénito, filacteria, huesos de José, columna de nube y fuego"
  ],
  [
    4,
    "MAR ROJO: SALVACIÓN Y CANTO · Ex 14:1-15:27",
    "División del mar y cánticos de victoria",
    "Ex 14:1-15:27",
    "Faraón persigue, estad quietos y ved, el mar se divide, Faraón ahogado, canto de Moisés, no hay otro dios, María con los timpanos, Mara y Elim"
  ],
  [
    5,
    "DESIERTO: MANÁ Y AMALEC · Ex 16:1-19:8",
    "El pan del cielo, la roca y la llegada al Sinaí",
    "Ex 16:1-19:8",
    "quejas y codornices, maná pan del cielo, omér y sábado, Masá y Meribá, manos de Moisés sobre Amalec, Jetro bendice, ancianos y capataces, reino de sacerdotes"
  ],
  [
    6,
    "SINAÍ: DECÁLOGO Y PACTO · Ex 19:9-24:18",
    "Teofanía, ley y sangre del pacto",
    "Ex 19:9-24:18",
    "truenos y fuego, decálogo I, decálogo II, mediador y altar, leyes de siervos y daños, justicia para débiles, sábado y fiestas y ángel, pacto ratificado con sangre"
  ],
  [
    7,
    "TABERNÁCULO Y SACERDOCIO · Ex 25:1-31:18",
    "La morada, el propiciatorio y el sacerdote",
    "Ex 25:1-31:18",
    "ofrenda voluntaria y santuario, arca y propiciatorio, mesa y candelabro, cortinas y velo, altar de bronce y patio, vestiduras y consagración, incienso y Bezalel lleno del Espíritu"
  ],
  [
    8,
    "BECERRO DE ORO Y GLORIA · Ex 32:1-40:38",
    "Apostasía, intercesión, nombre y gloria",
    "Ex 32:1-40:38",
    "becerro de oro, intercesión de Moisés, tablas rotas y juicio, borra de tu libro, Jehová proclama su nombre, rostro resplandeciente, la gloria llena el tabernáculo"
  ],
];

const INTRO = {
  "title": "Éxodo",
  "subtitle": "Estructura del mapa · 9 grupos temáticos",
  "summary": "Éxodo es el libro del rescate: Israel esclavizado en Egipto, el llamado de Moisés en la zarza ardiente, las plagas que juzgan a los dioses de Egipto, la pascua del cordero, el cruce del mar Rojo, el pan del desierto, el decálogo y la sangre del pacto en el Sinaí, el tabernáculo donde Dios promete habitar, la apostasía del becerro de oro y la misericordia que proclama su nombre. Temas clave: Dios que oye el clamor de su pueblo, el nombre \"Yo Seré el que Seré\" (3:14), el juicio sobre los ídolos, la sustitución de la pascua (12:13), el bautismo en el mar (1 Co 10:1-2), el maná del cielo (Jn 6), la roca golpeada (1 Co 10:4), el reino de sacerdotes (19:5-6), el pacto ratificado con sangre (24:8), el propiciatorio (25:22) y la gloria que llena la morada (40:34-38). Toda la trama apunta a Cristo: Moisés (mediador tipo, Heb 3), la pascua (1 Co 5:7), el maná y la roca (Jn 6; 1 Co 10), el velo de su carne (Heb 10:20), el propiciatorio (Ro 3:25) y el tabernáculo final donde Dios mora con los hombres (Ap 21:3). El texto original es hebreo (BHS); se conserva el campo \"greek\" por compatibilidad del sistema, usando el hebreo real con nota aclaratoria.",
  "why_order": "El orden sigue el flujo del libro. (1) Opresión y nacimiento: la esclavitud crece, las parteras temen a Dios y el libertador nace en un arca de papiro (1:1-2:25). (2) Zarza ardiente: Dios revela su nombre, envía a Moisés con señales y levanta a Aarón (3:1-4:31). (3) Plagas: diez juicios desmontan los dioses de Egipto y exhiben quién es Yahvé (5:1-11:10). (4) Pascua: el cordero, la sangre en las puertas, la salida nocturna y la consagración de los primogénitos (12:1-13:22). (5) Mar Rojo: la persecución se ahoga, la salvación se canta con Moisés y María, y las aguas amargas se sanan (14:1-15:27). (6) Desierto: maná, sábado, la roca golpeada, Amalec, el consejo de Jetro y la llegada al Sinaí (16:1-19:8). (7) Sinaí: la teofanía, el decálogo, las leyes del pacto y la sangre que ratifica (19:9-24:18). (8) Tabernáculo y sacerdocio: la morada, el propiciatorio, el velo, el altar, el sacerdote vestido y Bezalel lleno del Espíritu (25:1-31:18). (9) Becerro de oro y gloria: la apostasía, la intercesión, la proclamación del nombre y la gloria que llena el tabernáculo terminado (32:1-40:38)."
};

const VERSIONS = {
  "exo-3:14": {
    "rvr1960": "Y respondió Dios a Moisés: YO SOY EL QUE SOY. Y dijo: Así dirás a los hijos de Israel: YO SOY me envió a vosotros.",
    "nvi": "Dios le contestó a Moisés: «Yo soy el que soy». Y añadió: «Esto responderás a los israelitas: “Yo soy” me envió a ustedes».",
    "lbla": "Y Dios dijo a Moisés: «YO SOY EL QUE SOY»; y dijo: «Así dirás a los hijos de Israel: “YO SOY” me ha enviado a vosotros»."
  },
  "exo-12:13": {
    "rvr1960": "Y la sangre os será por señal en las casas donde vosotros estéis; y veré la sangre y pasaré de vosotros, y no habrá en vosotros plaga de mortandad cuando hiera la tierra de Egipto.",
    "nvi": "La sangre les servirá de señal para identificar las casas donde ustedes estén. Al ver la sangre, pasaré de largo y no habrá entre ustedes plaga destructora cuando yo hiera a Egipto.",
    "lbla": "Y la sangre os será por señal en las casas donde vosotros estéis; y veré la sangre y pasaré por encima de vosotros, y no habrá en vosotros plaga de mortandad cuando yo hiera la tierra de Egipto."
  },
  "exo-15:11": {
    "rvr1960": "¿Quién como tú, oh Jehová, entre los dioses? ¿Quién como tú, magnífico en santidad, Terrible en maravillosas hazañas, hacedor de prodigios?",
    "nvi": "¿Quién entre los dioses es como tú, Señor? ¿Quién como tú, magnífico en santidad, imponente en maravillas, autor de portentos?",
    "lbla": "¿Quién como tú, oh Jehová, entre los dioses? ¿Quién como tú, glorioso en santidad, formidable en glorias, hacedor de maravillas?"
  },
  "exo-19:5-6": {
    "rvr1960": "Ahora, pues, si diereis oído a mi voz, y guardareis mi pacto, vosotros seréis mi especial tesoro sobre todos los pueblos... Y vosotros me seréis un reino de sacerdotes, y gente santa. Estas son las palabras que dirás a los hijos de Israel.",
    "nvi": "Si de todo corazón me obedecen y cumplen mi pacto, serán para mí un tesoro personal entre todas las naciones... ustedes serán para mí un reino de sacerdotes y una nación santa.",
    "lbla": "Ahora pues, si de verdad oís mi voz y guardáis mi pacto, vosotros seréis mi especial tesoro entre todos los pueblos... y vosotros me seréis un reino de sacerdotes y una nación santa."
  },
  "exo-20:2-3": {
    "rvr1960": "Yo soy Jehová tu Dios, que te saqué de la tierra de Egipto, de casa de servidumbre. No tendrás dioses ajenos delante de mí.",
    "nvi": "Yo soy el Señor tu Dios, quien te sacó de Egipto, del país de esclavitud. No tendrás otros dioses aparte de mí.",
    "lbla": "Yo soy Jehová tu Dios, que te saqué de la tierra de Egipto, de la casa de la servidumbre. No tendrás dioses ajenos delante de mí."
  },
  "exo-24:8": {
    "rvr1960": "Entonces Moisés tomó la sangre y roció sobre el pueblo, y dijo: He aquí la sangre del pacto que Jehová ha hecho con vosotros sobre todas estas cosas.",
    "nvi": "Después Moisés tomó la sangre y la roció sobre el pueblo, y les dijo: «Esta es la sangre del pacto que el Señor ha hecho con ustedes en virtud de todas estas palabras».",
    "lbla": "Entonces Moisés tomó la sangre y la roció sobre el pueblo, y dijo: «He aquí la sangre del pacto que Jehová ha hecho con vosotros conforme a todas estas palabras»."
  },
  "exo-33:14": {
    "rvr1960": "Y él dijo: Mi presencia irá contigo, y te daré descanso.",
    "nvi": "El Señor respondió: «Yo mismo iré contigo, y te daré la tranquilidad que necesitas».",
    "lbla": "Y él dijo: «Mi presencia irá contigo, y yo te daré descanso»."
  },
  "exo-34:6-7": {
    "rvr1960": "Y pasando Jehová por delante de él, proclamó: ¡Jehová! ¡Jehová! fuerte, misericordioso y piadoso; tardo para la ira, y grande en misericordia y verdad; que guarda misericordia a millares, que perdona la iniquidad, la rebelión y el pecado, y que de ningún modo tendrá por inocente al malvado; que visita la iniquidad de los padres sobre los hijos y sobre los hijos de los hijos, hasta la tercera y cuarta generación.",
    "nvi": "Y pasando el Señor por delante de él, proclamó: «¡El Señor! ¡El Señor! Dios compasivo y clemente, paciente, grande en amor y en verdad».",
    "lbla": "Entonces Jehová pasó delante de él y proclamó: «¡Jehová, Jehová, Dios misericordioso y clemente, lento para la ira, y grande en misericordia y verdad!»."
  },
  "exo-40:34": {
    "rvr1960": "Entonces una nube cubrió el tabernáculo de reunión, y la gloria de Jehová llenó el tabernáculo.",
    "nvi": "Entonces la nube cubrió la Tienda del encuentro, y la gloria del Señor llenó el tabernáculo.",
    "lbla": "Entonces la nube cubrió el tabernáculo de reunión, y la gloria de Jehová llenó el tabernáculo."
  }
};

const ORIGINAL_TEXTS = {
  "exo-3:14": {
    "greek": "וַיֹּאמֶר אֱלֹהִים אֶל־מֹשֶׁה אֶהְיֶה אֲשֶׁר אֶהְיֶה וַיֹּאמֶר כֹּה תֹאמַר לִבְנֵי יִשְׂרָאֵל אֶהְיֶה שְׁלָחַנִי אֲלֵיכֶם",
    "translit": "vayomer elohim el-moshe ehyeh asher ehyeh vayomer koh tomar livnei yisrael ehyeh shlachani aleichem",
    "interlinear": [
      {
        "greek": "אֶהְיֶה",
        "translit": "ehyeh",
        "gloss": "Yo seré",
        "parse": "verbo qal imperfecto 1cs de hayah (ser), forma absoluta"
      },
      {
        "greek": "אֲשֶׁר",
        "translit": "asher",
        "gloss": "el que / como",
        "parse": "partícula relativa"
      },
      {
        "greek": "אֶהְיֶה",
        "translit": "ehyeh",
        "gloss": "yo seré",
        "parse": "repetición enfática: fidelidad permanente"
      },
      {
        "greek": "שְׁלָחַנִי",
        "translit": "shelachani",
        "gloss": "me ha enviado",
        "parse": "verbo qal perfecto 3ms + sufijo 1cs (shalaj = enviar)"
      },
      {
        "greek": "אֲלֵיכֶם",
        "translit": "aleichem",
        "gloss": "a vosotros",
        "parse": "preposición + sufijo 2cp"
      }
    ],
    "note": "Texto hebreo (BHS). 'Ehyeh asher ehyeh' no es definición filosófica sino promesa de presencia: Yo Seré el que Seré, siempre fiel al pacto. La identificación previa 'Dios de Abraham, Isaac y Jacob' (3:6) ancla el nombre al pacto con los patriarcas: no un dios nuevo sino el que prometió; Moisés 'escondió su rostro' porque la santidad exige reverencia, y Jesús cita esa fórmula ante los saduceos (Mt 22:32) para confirmar la resurrección. De la misma raíz deriva el nombre YHWH, que Israel no pronunciaba y leía como Adonai. Juan 8:58 recoge el 'Yo soy' sin predicado: Jesús se identifica con el Nombre que Moisés oyó en la zarza."
  },
  "exo-6:6-7": {
    "greek": "וְהוֹצֵאתִי אֶתְכֶם מִתַּחַת סִבְלוֹת מִצְרַיִם וְהִצַּלְתִּי אֶתְכֶם וְגָאַלְתִּי אֶתְכֶם בִּזְרוֹעַ נְטוּיָה וּבִשְׁפָטִים גְּדֹלִים וְלָקַחְתִּי אֶתְכֶם לִי לְעָם",
    "translit": "ve-hotzeti etchem mitachat sivlot mitsrayim ve-hitstalti etchem ve-ga'alti etchem bizroa netuyah uvi-shfatim gedolim ve-lakachti etchem li le-am",
    "interlinear": [
      {
        "greek": "וְהוֹצֵאתִי",
        "translit": "ve-hotzeti",
        "gloss": "y os sacaré",
        "parse": "hifil perfecto 1cs con vav consecutivo (yatsa = sacar)"
      },
      {
        "greek": "וְהִצַּלְתִּי",
        "translit": "ve-hitstalti",
        "gloss": "y os libraré",
        "parse": "hifil perfecto 1cs (hitsil = librar, rescatar)"
      },
      {
        "greek": "וְגָאַלְתִּי",
        "translit": "ve-ga'alti",
        "gloss": "y os redimiré",
        "parse": "qal perfecto 1cs de ga'al, verbo técnico del pariente rescatador"
      },
      {
        "greek": "בִּזְרוֹעַ נְטוּיָה",
        "translit": "bizroa netuyah",
        "gloss": "con brazo extendido",
        "parse": "sustantivo + participio pasivo (natah = extender)"
      },
      {
        "greek": "וְלָקַחְתִּי אֶתְכֶם לִי לְעָם",
        "translit": "ve-lakachti etchem li le-am",
        "gloss": "y os tomaré para mí por pueblo",
        "parse": "qal perfecto 1cs + preposición de posesión"
      }
    ],
    "note": "Texto hebreo (BHS). Los cuatro verbos (sacaré, libraré, redimiré, tomaré) estructuran toda la teología del Éxodo: la redención es progresiva y termina en posesión mutua. 'Ga'al' evoca al goel, el pariente que rescata pagando el precio: Booz lo encarna y Cristo lo cumple. La pascua hebrea celebra estos verbos cada año en el Séder."
  },
  "exo-12:13": {
    "greek": "וְהָיָה הַדָּם לָכֶם לְאוֹת עַל הַבָּתִּים אֲשֶׁר אַתֶּם שָׁם וְרָאִיתִי אֶת־הַדָּם וּפָסַחְתִּי עֲלֵיכֶם וְלֹא־יִהְיֶה בָכֶם נֶגֶף לְמַשְׁחִית",
    "translit": "ve-hayah ha-dam lakhem le-ot al ha-batim asher atem sham ve-ra'iti et-ha-dam u-fasachti aleichem ve-lo-yihyeh vachem nefeg le-mashchit",
    "interlinear": [
      {
        "greek": "וְהָיָה הַדָּם",
        "translit": "ve-hayah ha-dam",
        "gloss": "y será la sangre",
        "parse": "sustantivo dam (sangre) + hifil imperfecto de hayah"
      },
      {
        "greek": "לְאוֹת",
        "translit": "le-ot",
        "gloss": "por señal",
        "parse": "preposición l + sustantivo (ot = señal, como la del arcoíris Gn 9)"
      },
      {
        "greek": "וְרָאִיתִי",
        "translit": "ve-ra'iti",
        "gloss": "y veré",
        "parse": "qal perfecto 1cs con vav (ra'ah = ver)"
      },
      {
        "greek": "וּפָסַחְתִּי",
        "translit": "u-fasachti",
        "gloss": "y pasaré por encima",
        "parse": "qal perfecto 1cs de pasaj, raíz de Pésaj: saltar, librar"
      },
      {
        "greek": "לְמַשְׁחִית",
        "translit": "le-mashchit",
        "gloss": "al destructor",
        "parse": "participio hifil de shajat = destruir"
      }
    ],
    "note": "Texto hebreo (BHS). 'Fasachti' (pasar por encima / librar) da nombre a la fiesta: Pésaj. La sangre no salva por su cantidad sino por su aplicación: en las puertas, donde el pecador vive. 1 Corintios 5:7 llama a Cristo 'nuestra pascua sacrificada'; Juan 19:36 cita el cordero sin hueso roto. La pascua es la primera imagen completa de la sustitución."
  },
  "exo-15:1": {
    "greek": "אָז יָשִׁיר־מֹשֶׁה וּבְנֵי יִשְׂרָאֵל אֶת־הַשִּׁירָה הַזֹּאת לַיהוָה וַיֹּאמְרוּ אָשִׁירָה לַיהוָה כִּי גָאֹה גָּאָה סוּס וְרֹכְבוֹ רָמָה בַיָּם",
    "translit": "az yashir-moshe u-venei yisrael et-ha-shirah ha-zot la-Adonai vayomru ashira la-Adonai ki ga'oh ga'ah sus ve-rochevo ramah ba-yam",
    "interlinear": [
      {
        "greek": "אָז",
        "translit": "az",
        "gloss": "Entonces",
        "parse": "adverbio temporal"
      },
      {
        "greek": "יָשִׁיר",
        "translit": "yashir",
        "gloss": "cantará / cantó",
        "parse": "qal imperfecto con vav consecutivo 3ms (shir = cantar)"
      },
      {
        "greek": "אָשִׁירָה",
        "translit": "ashira",
        "gloss": "cantaré",
        "parse": "qal imperfecto 1cs cohortativo: decisión de alabar"
      },
      {
        "greek": "כִּי גָאֹה גָּאָה",
        "translit": "ki ga'oh ga'ah",
        "gloss": "porque se ha glorificado grandemente",
        "parse": "infinitivo absoluto + perfecto: énfasis intensivo"
      },
      {
        "greek": "רָמָה בַיָּם",
        "translit": "ramah ba-yam",
        "gloss": "echó en el mar",
        "parse": "qal perfecto 3ms + preposición + artículo"
      }
    ],
    "note": "Texto hebreo (BHS). 'Az yashir' es el primer cántico del canon: la adoración nace del libramiento. El infinitivo absoluto 'ga'oh ga'ah' subraya la magnitud de la gloria revelada. Apocalipsis 15:3 une este cántico al 'cántico del Cordero': los redimidos del final cantan la victoria del principio. La liturgia cristiana hereda la estructura: salvación, alabanza, memoria."
  },
  "exo-15:11": {
    "greek": "מִי־כָמֹכָה בָּאֵלִם יְהוָה מִי כָּמֹכָה נֶאְדָּר בַּקֹּדֶשׁ נוֹרָא תְהִלֹּת עֹשֵׂה פֶלֶא",
    "translit": "mi-kamocha ba-elim Adonai mi kamocha ne'edar ba-kodesh nora tehilot oseh fele",
    "interlinear": [
      {
        "greek": "מִי־כָמֹכָה",
        "translit": "mi-kamocha",
        "gloss": "¿Quién como tú?",
        "parse": "interrogativo + preposición + sufijo 2ms: pregunta retórica"
      },
      {
        "greek": "בָּאֵלִם",
        "translit": "ba-elim",
        "gloss": "entre los dioses",
        "parse": "plural de el (dioses, poderes): comparación con todos los pretendientes"
      },
      {
        "greek": "נֶאְדָּר",
        "translit": "ne'edar",
        "gloss": "magnífico / temible en majestad",
        "parse": "participio niphal de adar = glorioso"
      },
      {
        "greek": "נוֹרָא תְהִלֹּת",
        "translit": "nora tehilot",
        "gloss": "terrible en loores",
        "parse": "participio niphal + sustantivo plural: asombro que alaba"
      },
      {
        "greek": "עֹשֵׂה פֶלֶא",
        "translit": "oseh fele",
        "gloss": "hacedor de maravillas",
        "parse": "participio + sustantivo (pele = milagro inescrutable)"
      }
    ],
    "note": "Texto hebreo (BHS). La pregunta 'mi kamocha' se convirtió en el estribillo de la oración judía diaria. El cántico compara a Yahvé con 'elim', los dioses de Egipto derrotados: la monoteísta victoria no ignora los ídolos, los desmonta. 'Oseh fele' anticipa los nombres divinos de Isaías 9:5: el Mesías será 'Dios fuerte, Padre eterno, príncipe de paz'."
  },
  "exo-15:26": {
    "greek": "וַיֹּאמֶר אִם־שָׁמוֹעַ תִּשְׁמַע לְקוֹל יְהוָה אֱלֹהֶיךָ וְהַיָּשָׁר בְּעֵינָיו תַּעֲשֶׂה וְהַאֲזַנְתָּ לְמִצְוֺתָיו וְשָׁמַרְתָּ כָּל־חֻקָּיו לֹא־שִׂים עָלֶיךָ אֶת־כָּל־הַמַּחֲלָה אֲשֶׁר־שַׂמְתִּי בְּמִצְרַיִם כִּי אֲנִי יְהוָה רֹפְאֶךָ",
    "translit": "vayomer im-shamoa tishma lekol Adonai Elohecha ve-hayashar be-einav ta'aseh ve-ha'azanta le-mitsvotav ve-shamarta kol-chukav lo-sim alecha et-kol-hamachalah asher-samti be-mitsrayim ki ani Adonai rofecha",
    "interlinear": [
      {
        "greek": "אִם־שָׁמוֹעַ תִּשְׁמַע",
        "translit": "im-shamoa tishma",
        "gloss": "si oyendo oyes",
        "parse": "infinitivo absoluto + imperfecto: énfasis de atención"
      },
      {
        "greek": "לְקוֹל יְהוָה",
        "translit": "lekol Adonai",
        "gloss": "a la voz de Jehová",
        "parse": "preposición + sustantivo + nombre divino"
      },
      {
        "greek": "לֹא־שִׂים",
        "translit": "lo-sim",
        "gloss": "no pondré",
        "parse": "negación + qal perfecto 1cs (sim = poner)"
      },
      {
        "greek": "הַמַּחֲלָה",
        "translit": "hamachalah",
        "gloss": "la enfermedad",
        "parse": "sustantivo de jalá = enfermar"
      },
      {
        "greek": "רֹפְאֶךָ",
        "translit": "rofecha",
        "gloss": "que te sana",
        "parse": "participio qal de rafá + sufijo 2ms: el Sanador que sigue sanando"
      }
    ],
    "note": "Texto hebreo (BHS). 'Ani Adonai rofecha' es el primer nombre terapéutico de Dios: el que libra también sana. La conexión obediencia-salud refleja la constitución del pueblo del pacto, no una fórmula automática. Cristo, 'tomó nuestras enfermedades' (Mt 8:17 citando Is 53:4): el Sanador definitivo asume el cuerpo que enfermó."
  },
  "exo-17:6": {
    "greek": "הִנְנִי עֹמֵד לְפָנֶיךָ שָׁם עַל־הַצּוּר בְּחֹרֵב וְהִכִּיתָ בַצּוּר וְיָצְאוּ מִמֶּנּוּ מַיִם וְשָׁתָה הָעָם וַיַּעַשׂ כֵּן מֹשֶׁה לְעֵינֵי זִקְנֵי יִשְׂרָאֵל",
    "translit": "hinnei omed lefanekha sham al-hatsur ve-choreb ve-hikita ba-tsur ve-yats'u mimenu mayim ve-shata ha-am",
    "interlinear": [
      {
        "greek": "הִנְנִי",
        "translit": "hinnei",
        "gloss": "He aquí yo",
        "parse": "partícula + pronombre 1cs: auto-presentación de Dios"
      },
      {
        "greek": "עֹמֵד לְפָנֶיךָ",
        "translit": "omed lefanekha",
        "gloss": "estando delante de ti",
        "parse": "participio + preposición + sufijo: Dios en posición de quien es interpelado"
      },
      {
        "greek": "עַל־הַצּוּר",
        "translit": "al-hatsur",
        "gloss": "sobre la peña",
        "parse": "sustantivo tsur (roca, abrigo) con artículo"
      },
      {
        "greek": "וְהִכִּיתָ",
        "translit": "ve-hikita",
        "gloss": "y golpearás",
        "parse": "hifil perfecto 2ms de naká = golpear"
      },
      {
        "greek": "וְיָצְאוּ מִמֶּנּוּ מַיִם",
        "translit": "ve-yats'u mimenu mayim",
        "gloss": "y saldrán de ella aguas",
        "parse": "qal imperfecto 3mp + sustantivo"
      }
    ],
    "note": "Texto hebreo (BHS). Dios 'está delante' de Moisés sobre la roca: el golpe que abre el agua golpea al que está encima. 1 Corintios 10:4 declara: 'la roca era Cristo'. La roca golpeada en Horeb y apenas hablada en Números 20 (que Moisés golpeó dos veces y fue excluido) anticipa al Salvador golpeado una vez para dar agua eterna (Jn 7:38)."
  },
  "exo-19:5-6": {
    "greek": "וְעַתָּה אִם־שָׁמוֹעַ תִּשְׁמְעוּ בְּקֹלִי וּשְׁמַרְתֶּם בְּרִיתִי וִהְיִתֶם לִי סְגֻלָּה מִכָּל־הָעַמִּים כִּי־לִי כָּל־הָאָרֶץ וַאֲתֶם תִּהְיוּ־לִי מַמְלֶכֶת כֹּהֲנִים וְגוֹי קָדוֹשׁ",
    "translit": "ve-atah im-shamoa tishme'u bekoli u-shemartem beriti vi-yitem li segulah mikol-ha-amim ki li kol-ha'arets va-atem tihyu li mamlechet kohanim ve-goy kadosh",
    "interlinear": [
      {
        "greek": "סְגֻלָּה",
        "translit": "segulah",
        "gloss": "especial tesoro / propiedad personal",
        "parse": "sustantivo (segulah = joya privada, en Mal 3:17)"
      },
      {
        "greek": "מִכָּל־הָעַמִּים",
        "translit": "mikol-ha-amim",
        "gloss": "entre todos los pueblos",
        "parse": "preposición min + sustantivo plural"
      },
      {
        "greek": "מַמְלֶכֶת כֹּהֲנִים",
        "translit": "mamlechet kohanim",
        "gloss": "reino de sacerdotes",
        "parse": "sustantivo + plural de kohen (sacerdote)"
      },
      {
        "greek": "וְגוֹי קָדוֹשׁ",
        "translit": "ve-goy kadosh",
        "gloss": "y nación santa",
        "parse": "sustantivo + adjetivo kadosh (separado para Dios)"
      }
    ],
    "note": "Texto hebreo (BHS). 'Mamlechet kohanim ve-goy kadosh' es la identidad del pueblo del pacto: no una elite religiosa sino un cuerpo entero sacerdotal ante las naciones. 1 Pedro 2:9 recita la fórmula entera para la iglesia: linaje escogido, real sacerdocio, nación santa, pueblo adquirido. Apocalipsis 1:6 la concreta en Cristo: 'un reino y sacerdotes para Dios'."
  },
  "exo-20:2-3": {
    "greek": "אָנֹכִי יְהוָה אֱלֹהֶיךָ אֲשֶׁר הוֹצֵאתִיךָ מֵאֶרֶץ מִצְרַיִם מִבֵּית עֲבָדִים לֹא־יִהְיֶה לְךָ אֱלֹהִים אֲחֵרִים עַל־פָּנָי",
    "translit": "onokhi Adonai Elohecha asher hotsetikha me'erets mitsrayim mibeit avadim lo-yihye lekha elohim acherim al-panai",
    "interlinear": [
      {
        "greek": "אָנֹכִי",
        "translit": "onokhi",
        "gloss": "Yo (yo mismo)",
        "parse": "pronombre enfático: la auto-identificación antes de la ley"
      },
      {
        "greek": "אֲשֶׁר הוֹצֵאתִיךָ",
        "translit": "asher hotsetikha",
        "gloss": "que te sacó",
        "parse": "partícula relativa + hifil perfecto 1cs + sufijo 2ms"
      },
      {
        "greek": "מִבֵּית עֲבָדִים",
        "translit": "mibeit avadim",
        "gloss": "de casa de siervos",
        "parse": "preposición + sustantivo + plural de eved (siervo)"
      },
      {
        "greek": "לֹא־יִהְיֶה לְךָ",
        "translit": "lo-yihye lekha",
        "gloss": "no tendrás",
        "parse": "negación + qal imperfecto 3ms + sufijo 2ms"
      },
      {
        "greek": "אֱלֹהִים אֲחֵרִים",
        "translit": "elohim acherim",
        "gloss": "otros dioses",
        "parse": "sustantivo + adjetivo"
      }
    ],
    "note": "Texto hebreo (BHS). La ley comienza con la identidad de Dios: 'Yo soy Jehová tu Dios que te sacó'. La ética brota de la redención: el pueblo libre no fabrica dioses. 'Al panai' (delante de mi faz) hace la exclusividad personal: no una rivalidad de ídolos sino un rostro celoso. Jesús responde al tentador con Dt 6:13: solo a Dios se adora."
  },
  "exo-24:8": {
    "greek": "וַיִּקַּח מֹשֶׁה אֶת־הַדָּם וַיִּזְרֹק עַל־הָעָם וַיֹּאמֶר הִנֵּה־דַם הַבְּרִית אֲשֶׁר כָּרַת יְהוָה עִמָּכֶם עַל כָּל־הַדְּבָרִים הָאֵלֶּה",
    "translit": "vayikach moshe et-ha-dam vayizrok al-ha-am vayomer hinnei dam ha-berit asher karat Adonai immachem al kol-ha-devarim ha-ele",
    "interlinear": [
      {
        "greek": "וַיִּזְרֹק",
        "translit": "vayizrok",
        "gloss": "y esparció",
        "parse": "qal imperfecto con vav consecutivo 3ms de zaraq = rociar"
      },
      {
        "greek": "הִנֵּה־דַם הַבְּרִית",
        "translit": "hinnei dam ha-berit",
        "gloss": "He aquí la sangre del pacto",
        "parse": "partícula demostrativa + sustantivo constructo"
      },
      {
        "greek": "כָּרַת",
        "translit": "karat",
        "gloss": "ha cortado / ha hecho",
        "parse": "qal perfecto 3ms de karat: la fórmula del pacto"
      },
      {
        "greek": "עִמָּכֶם",
        "translit": "immachem",
        "gloss": "con vosotros",
        "parse": "preposición + sufijo 2mp"
      },
      {
        "greek": "עַל כָּל־הַדְּבָרִים",
        "translit": "al kol-ha-devarim",
        "gloss": "sobre todas estas palabras",
        "parse": "preposición + sustantivo plural: el pacto abraza todo"
      }
    ],
    "note": "Texto hebreo (BHS). 'Dam ha-berit' (sangre del pacto) es el lema de todo el sistema sacrificial. Moisés esparce la mitad sobre el altar y la mitad sobre el pueblo: Dios y pueblo unidos por la misma sangre. Jesús cita exactamente estas palabras en la última cena (Mt 26:28): el nuevo pacto hereda la liturgia del Sinaí con su propia sangre."
  },
  "exo-25:8": {
    "greek": "וְעָשׂוּ־לִי מִקְדָּשׁ וְשָׁכַנְתִּי בְּתוֹכָם",
    "translit": "ve-asu li mikdash ve-shachanti betocham",
    "interlinear": [
      {
        "greek": "וְעָשׂוּ־לִי",
        "translit": "ve-asu li",
        "gloss": "y me harán",
        "parse": "qal perfecto 3mp con vav + preposición de posesión"
      },
      {
        "greek": "מִקְדָּשׁ",
        "translit": "mikdash",
        "gloss": "santuario",
        "parse": "sustantivo de kadosh: lugar separado para lo santo"
      },
      {
        "greek": "וְשָׁכַנְתִּי",
        "translit": "ve-shachanti",
        "gloss": "y habitaré",
        "parse": "qal perfecto 1cs de shaján, raíz de mishkán (tabernáculo) y shekiná (gloria que habita)"
      },
      {
        "greek": "בְּתוֹכָם",
        "translit": "betocham",
        "gloss": "entre ellos / en medio de ellos",
        "parse": "preposición + sufijo 3mp"
      }
    ],
    "note": "Texto hebreo (BHS). Solo dos palabras hebreas sostienen todo el propósito del tabernáculo: 'harán santuario, habitaré en medio'. El verbo shaján genera 'mishkán' y 'shekiná': la gloria que acampa con el pueblo. Juan 1:14 dice que el Verbo 'tabernacle entre nosotros'; Apocalipsis 21:3 cierra el arco: 'el tabernáculo de Dios con los hombres'."
  },
  "exo-33:14": {
    "greek": "וַיֹּאמֶר פָּנַי יֵלֵכוּ וַהֲנִחֹתִי לָךְ",
    "translit": "vayomer panai yelechu ve-hanichoti lakh",
    "interlinear": [
      {
        "greek": "פָּנַי",
        "translit": "panai",
        "gloss": "mi rostro / mi presencia",
        "parse": "sustantivo panim (rostro) + sufijo 1cs"
      },
      {
        "greek": "יֵלֵכוּ",
        "translit": "yelechu",
        "gloss": "irá",
        "parse": "qal imperfecto 3ms de yatsa... de halaj: caminar acompañando"
      },
      {
        "greek": "וַהֲנִחֹתִי",
        "translit": "ve-hanichoti",
        "gloss": "y os daré descanso",
        "parse": "hifil perfecto 1cs con vav de nuaj: reposar, aplacar"
      },
      {
        "greek": "לָךְ",
        "translit": "lakh",
        "gloss": "para ti / a ti",
        "parse": "preposición + sufijo 2ms"
      }
    ],
    "note": "Texto hebreo (BHS). La promesa decisiva tras el becerro: no 'mi ángel' sino 'mi rostro irá'. La presencia personal, no un mensajero, hace la diferencia entre pueblo y pueblo. Ésta es la base de la intercesión de Moisés y del 'muéstrame tu gloria'. La iglesia vive la misma promesa: 'Estoy con vosotros todos los días' (Mt 28:20)."
  },
  "exo-34:6-7": {
    "greek": "וַיַּעֲבֹר יְהוָה עַל־פָּנָיו וַיִּקְרָא יְהוָה יְהוָה אֵל רַחוּם וְחַנּוּן אֶרֶךְ אַפַּיִם וְרַב־חֶסֶד וֶאֱמֶת נֹצֵר חֶסֶד לָאֲלָפִים נֹשֵׂא עָוֺן וָפֶשַׁע וְחַטָּאָה וְנַקֵּה לֹא יְנַקֶּה",
    "translit": "vaya'avor Adonai al-panav vayikra Adonai Adonai El rachum ve-chanun erekh apayim ve-rav-chésed ve-emet notser chésed la'alafim nose avon va-fesha ve-chata'ah ve-nake lo yenake",
    "interlinear": [
      {
        "greek": "אֵל רַחוּם",
        "translit": "El rachum",
        "gloss": "Dios misericordioso",
        "parse": "sustantivo + adjetivo de rajam (entraña, compasión)"
      },
      {
        "greek": "וְחַנּוּן",
        "translit": "ve-chanun",
        "gloss": "y clemente",
        "parse": "adjetivo de janán: gracia gratuita"
      },
      {
        "greek": "אֶרֶךְ אַפַּיִם",
        "translit": "erekh apayim",
        "gloss": "lento para la ira",
        "parse": "literalmente 'largo de narices' (af = la que se enciende)"
      },
      {
        "greek": "וְרַב־חֶסֶד וֶאֱמֶת",
        "translit": "ve-rav-chésed ve-emet",
        "gloss": "y grande en misericordia y verdad",
        "parse": "jésed = amor leal del pacto; emet = firmeza, verdad"
      },
      {
        "greek": "נֹצֵר חֶסֶד לָאֲלָפִים",
        "translit": "notser chésed la'alafim",
        "gloss": "que guarda misericordia a millares",
        "parse": "participio qal + preposición: generosidad generacional"
      }
    ],
    "note": "Texto hebreo (BHS). Es la autodeclaración de Dios, 'el evangelio según el pentateuco': misericordia entera con justicia que no limpia al culpable de una vez. Salmo 103 y Jonás 4 citan estas palabras; Juan 1:14 las traduce: 'lleno de gracia y de verdad'. La tensión entre perdón y justicia se resuelve en la cruz: la misericordia paga la verdad."
  },
  "exo-40:34": {
    "greek": "אָז יְכַסֶּה הֶעָנָן אֶת־אֹהֶל מוֹעֵד וּכְבוֹד יְהוָה מָלֵא אֶת־הַמִּשְׁכָּן",
    "translit": "az yechasse he-anan et-ohel mo'ed u-chevod Adonai male et-hamishkan",
    "interlinear": [
      {
        "greek": "אָז",
        "translit": "az",
        "gloss": "Entonces",
        "parse": "adverbio temporal: tras la obediencia completa"
      },
      {
        "greek": "יְכַסֶּה",
        "translit": "yechasse",
        "gloss": "cubrió",
        "parse": "verbo pifel imperfecto 3ms de kasa = cubrir"
      },
      {
        "greek": "אֶת־אֹהֶל מוֹעֵד",
        "translit": "et-ohel mo'ed",
        "gloss": "el tabernáculo de reunión",
        "parse": "ohel (tienda) + mo'ed (cita, encuentro): el lugar de la cita divina"
      },
      {
        "greek": "וּכְבוֹד יְהוָה",
        "translit": "u-chevod Adonai",
        "gloss": "y la gloria de Jehová",
        "parse": "kavod = peso, honor, presencia radiante"
      },
      {
        "greek": "מָלֵא אֶת־הַמִּשְׁכָּן",
        "translit": "male et-hamishkan",
        "gloss": "llenó el tabernáculo",
        "parse": "qal perfecto 3ms de malé = llenar"
      }
    ],
    "note": "Texto hebreo (BHS). 'Male' (llenar) es el mismo verbo del aliento de Dios sobre el tabernáculo de Moisés en Éxodo 31:3 y del Espíritu sobre la iglesia en Hechos 2. El libro termina con Dios habitando, no con Israel entrando: la meta es la presencia. 1 Reyes 8:11 repite la escena en el templo; Apocalipsis 21 la hace eterna."
  },
  "exo-13:21": {
    "greek": "וַיהוָה הֹלֵךְ לִפְנֵיהֶם יוֹמָם בְּעַמּוּד עָנָן לַנְחֹתָם הַדֶּרֶךְ וְלַיְלָה בְּעַמּוּד אֵשׁ לְהָאִיר לָהֶם לָלֶכֶת יוֹמָם וָלָיְלָה",
    "translit": "ve-Adonai holech lifneihem yomam be-amud anan lanchotam ha-derech ve-laila be-amud esh leha'ir lahem lalechet yomam va-laila",
    "interlinear": [
      {
        "greek": "וַיהוָה הֹלֵךְ",
        "translit": "ve-Adonai holech",
        "gloss": "y Jehová iba",
        "parse": "participio qal de halaj: caminar continuo de Dios delante del pueblo"
      },
      {
        "greek": "לִפְנֵיהֶם",
        "translit": "lifneihem",
        "gloss": "delante de ellos",
        "parse": "preposición + sufijo 3mp"
      },
      {
        "greek": "בְּעַמּוּד עָנָן",
        "translit": "be-amud anan",
        "gloss": "en una columna de nube",
        "parse": "amud (columna) + anan (nube): la presencia visible"
      },
      {
        "greek": "לַנְחֹתָם הַדֶּרֶךְ",
        "translit": "lanchotam ha-derech",
        "gloss": "para guiarlos en el camino",
        "parse": "infinitivo hifil + sustantivo: función de guía"
      },
      {
        "greek": "לְהָאִיר",
        "translit": "leha'ir",
        "gloss": "para alumbrar",
        "parse": "infinitivo hifil de or: el fuego como luz de vida"
      }
    ],
    "note": "Texto hebreo (BHS). El participio 'holech' muestra una presencia en marcha: Dios no visita, camina. La nube de día y el fuego de noche cubren el ciclo completo: la guía divina no descansa. 1 Corintios 10:1-2 llama 'bautismo' a este acompañamiento; Juan 8:12 completa: el que sigue a la Luz del mundo no andará en tinieblas."
  },
  "exo-16:15": {
    "greek": "וַיִּרְאוּ בְנֵי־יִשְׂרָאֵל וַיֹּאמְרוּ אִישׁ אֶל־אָחִיו מָן הוּא כִּי לֹא יָדְעוּ מַה־הוּא וַיֹּאמֶר מֹשֶׁה אֲלֵיכֶם הוּא הַלֶּחֶם אֲשֶׁר נָתַן יְהוָה לָכֶם לְאָכְלָה",
    "translit": "vayir'u benei-yisrael vayomru ish el-achiv man hu ki lo yadu mah-hu vayomer moshe aleichem hu ha-lechem asher natan Adonai lakhem le-ochlah",
    "interlinear": [
      {
        "greek": "וַיִּרְאוּ",
        "translit": "vayir'u",
        "gloss": "y vieron",
        "parse": "qal imperfecto con vav consecutivo 3mp de ra'ah"
      },
      {
        "greek": "מָן הוּא",
        "translit": "man hu",
        "gloss": "¿qué es esto?",
        "parse": "interrogativo man + pronombre hu: el nombre se volvió enigma"
      },
      {
        "greek": "כִּי לֹא יָדְעוּ",
        "translit": "ki lo yadu",
        "gloss": "porque no sabían",
        "parse": "qal perfecto 3mp de yada' con negación"
      },
      {
        "greek": "הַלֶּחֶם",
        "translit": "ha-lechem",
        "gloss": "el pan",
        "parse": "sustantivo lechem con artículo: el alimento básico"
      },
      {
        "greek": "אֲשֶׁר נָתַן",
        "translit": "asher natan",
        "gloss": "que dio",
        "parse": "partícula relativa + qal perfecto 3ms de natan"
      }
    ],
    "note": "Texto hebreo (BHS). 'Man hu' (¿qué es?) se convirtió en el nombre del alimento: el pan sin explicación. Juan 6:31 cita el maná y Jesús responde: el verdadero pan del cielo es una persona. La iglesia celebra cada semana el pan que no se fabrica: la vida viene dada, no ganada. El maná enseña dependencia diaria: solo el día de hoy."
  },
  "exo-14:31": {
    "greek": "וַיַּרְא יִשְׂרָאֵל אֶת־הַיָּד הַגְּדֹלָה אֲשֶׁר עָשָׂה יְהוָה בְּמִצְרַיִם וַיִּירְאוּ הָעָם אֶת־יְהוָה וַיַּאֲמִינוּ בַּיהוָה וּבְמֹשֶׁה עַבְדּוֹ",
    "translit": "vayar yisrael et-ha-yad ha-gedolah asher asah Adonai be-mitsrayim vayir'u ha-am et-Adonai va-ya'aminu ba-Adonai u-ve-moshe avdo",
    "interlinear": [
      {
        "greek": "וַיַּרְא",
        "translit": "vayar",
        "gloss": "y vio",
        "parse": "qal imperfecto con vav 3ms: el pueblo como testigo"
      },
      {
        "greek": "אֶת־הַיָּד הַגְּדֹלָה",
        "translit": "et-ha-yad ha-gedolah",
        "gloss": "la mano grande",
        "parse": "yad (mano) + adjetivo: el poder personal de Dios"
      },
      {
        "greek": "וַיִּירְאוּ",
        "translit": "vayir'u",
        "gloss": "y temieron",
        "parse": "qal imperfecto con vav 3mp de yare: asombro reverente"
      },
      {
        "greek": "וַיַּאֲמִינוּ",
        "translit": "va-ya'aminu",
        "gloss": "y creyeron",
        "parse": "hifil imperfecto con vav 3mp de amán: la primera 'fe' del Éxodo"
      },
      {
        "greek": "בַּיהוָה וּבְמֹשֶׁה עַבְדּוֹ",
        "translit": "ba-Adonai u-ve-moshe avdo",
        "gloss": "en Jehová y en Moisés su siervo",
        "parse": "preposición b + sufijos: la fe en Dios y en su mediador"
      }
    ],
    "note": "Texto hebreo (BHS). La fe aparece aquí por primera vez en el libro: el pueblo creyó 'en Jehová y en Moisés'. La estructura doble anticipa la del evangelio: fe en Dios que actúa y en el mediador que conduce. Hebreos 11:29 declara esa fe salvadora: atravesaron como por tierra en seco. La fe se alimenta de lo que se ha visto y se sostiene en lo que no se ve."
  },
  "exo-19:18": {
    "greek": "וְהַר סִינַי עָשַׁן כֻּלּוֹ מֵאֹחָשֶׁה הַיִּרְדּוֹ עָלָיו יְהוָה בָּאֵשׁ וַיַּעַל עֲשָׁנוֹ כְּעֶשֶׁן הַכִּבְשָׁן וַיִּתְגַּרָשׁ כָּל־הָהָר מְאֹד",
    "translit": "ve-har sinai ashan kulo me-ochash Adonai yarad alav ba-esh vayaa al ashano ke-eshen ha-kivshan vayitgarash kol-ha-har me'od",
    "interlinear": [
      {
        "greek": "וְהַר סִינַי עָשַׁן",
        "translit": "ve-har sinai ashan",
        "gloss": "y el monte Sinaí humeaba",
        "parse": "sustantivo + qal perfecto 3ms de ashan = echar humo"
      },
      {
        "greek": "כֻּלּוֹ",
        "translit": "kulo",
        "gloss": "todo él",
        "parse": "sufijo 3ms: el humo envuelve el monte entero"
      },
      {
        "greek": "יָרַד עָלָיו יְהוָה בָּאֵשׁ",
        "translit": "yarad alav ba-esh",
        "gloss": "porque Jehová había descendido sobre él en fuego",
        "parse": "qal perfecto 3ms + preposición + sustantivo: el descenso de la presencia"
      },
      {
        "greek": "וַיִּתְגַּרָשׁ",
        "translit": "vayitgarash",
        "gloss": "y tembló",
        "parse": "hitpael imperfecto 3ms de garash: sacudida cósmica"
      },
      {
        "greek": "כָּל־הָהָר",
        "translit": "kol-ha-har",
        "gloss": "todo el monte",
        "parse": "sustantivo singular colectivo"
      }
    ],
    "note": "Texto hebreo (BHS). La teofanía combina fuego, humo y temblor: la santidad es material antes que doctrinal. Hebreos 12 contrasta este monte con el Sion: no os habéis acercado al que arde... sino a la sangre que habla mejor. La santidad no se ablanda en el NT: se aprende la gracia que permite el acercamiento."
  },
  "exo-25:21-22": {
    "greek": "וְנָתַתָּ אֶת־הַכַּפֹּרֶת עַל־אֲרוֹן הָעֵדֻת מִלְמָעְלָה וְאֶל־הַכַּפֹּרֶת מִמַּעַל לָאָרֹן וְשָׁמָּה אֵת שְׁנֵי הַלֻּחֹת אֲשֶׁר אֶתֵּן אֵלֶיךָ",
    "translit": "ve-natata et-ha-kapporet al-aron ha-edut milma'alah ve-el-ha-kapporet mimma'al la-aron ve-shamma et-shnei ha-luchot asher eten elekha",
    "interlinear": [
      {
        "greek": "הַכַּפֹּרֶת",
        "translit": "ha-kapporet",
        "gloss": "el propiciatorio",
        "parse": "sustantivo de kipper: cubrir, expiar"
      },
      {
        "greek": "עַל־אֲרוֹן הָעֵדֻת",
        "translit": "al-aron ha-edut",
        "gloss": "sobre el arca del testimonio",
        "parse": "aron (cofre) + edut (testimonio): la ley como testigo"
      },
      {
        "greek": "מִלְמָעְלָה",
        "translit": "milma'alah",
        "gloss": "por encima",
        "parse": "adverbio de lugar"
      },
      {
        "greek": "וְשָׁמָּה",
        "translit": "ve-shamma",
        "gloss": "y allí",
        "parse": "adverbio: la ubicación del encuentro"
      },
      {
        "greek": "שְׁנֵי הַלֻּחֹת",
        "translit": "shnei ha-luchot",
        "gloss": "las dos tablas",
        "parse": "doble numeral + sustantivo"
      }
    ],
    "note": "Texto hebreo (BHS). El 'kapporet' cubre las tablas de la ley rota por el pecado: la misericordia física sobre el tribunal. Romanos 3:25 usa el mismo sustantivo (hilasterion) para Cristo: el propiciatorio hecho carne. Hebreos 9:5 lo traduce: 'el lugar de la propiciación'. El juicio queda debajo de la misericordia."
  }
};

const GLOSSARY = {
  "Yo Seré / Ehyeh": "Del hebreo 'ehyeh asher ehyeh' (Ex 3:14). La respuesta de Dios a Moisés: no una definición abstracta sino una promesa de presencia y fidelidad. De la raíz deriva el nombre YHWH, que Israel no pronunciaba y leía como Adonai. Jesús aplica el 'Yo soy' a sí mismo (Jn 8:58).",
  "Yahvé": "El nombre propio de Dios (YHWH), llamado tetragrámaton. Su raíz 'ser' subraya el Dios que es fiel al pacto. Aparece más de 6.800 veces en el AT. Los judíos lo sustituyen por Adonai (Señor) en la lectura; las traducciones lo imprimen como SEÑOR o Jehová.",
  "Teofanía": "Del griego 'theos' (Dios) + 'phaneia' (manifestación). Aparición visible de Dios: la zarza ardiente (Ex 3), la columna de nube y fuego (13:21), el monte Sinaí en fuego y humo (19:18). Las teofanías son mediadas: nadie ve el rostro de Dios y vive (33:20). El Cristo encarnado es la teofanía definitiva (Jn 1:14).",
  "Gloria / Kavod": "Del hebreo 'kavod' (peso, honor). La presencia radiante de Dios: la nube sobre el Sinaí y el tabernáculo (Ex 40:34-35). La 'shekiná' rabínica denomina la gloria que habita. Juan recoge la misma idea: 'vimos su gloria' al encarnarse el Verbo (Jn 1:14).",
  "Éxodo": "Del griego 'exodos' (salida). Nombre del segundo libro y de su evento central: la liberación de la esclavitud egipcia. Lucas llama 'su éxodo' al sacrificio de Cristo en la transfiguración (Lc 9:31): el nuevo Israel parte por el camino nuevo.",
  "Pascua / Pésaj": "Del hebreo 'pesaj' (pasar por encima, librar). Fiesta que conmemora la noche en que la sangre del cordero evitó el juicio (Ex 12). La iglesia la celebra en Cristo: 'Cristo, nuestra pascua, fue sacrificada' (1 Co 5:7). La última cena es una pascua cumplida.",
  "Primogénito": "Del hebreo 'bejor'. El primer hijo varón, perteneciente a Dios desde la pascua (Ex 13:2). Israel es 'hijo, mi primogénito' (4:22); Jesús es 'el primogénito de toda criatura' (Col 1:15) y el 'primogénito de entre los muertos' (Col 1:18). La consagración perpetúa la memoria de la sustitución.",
  "Redención / Geulá": "Del hebreo 'ga'al'. El rescate pagando un precio, en manos del 'goel' (pariente rescatador). Dios redime a Israel 'con brazo extendido' (Ex 6:6). La raíz define a Cristo como Redentor: el pariente que paga nuestro rescate (Ef 1:7).",
  "Cordero pascual": "Del hebreo 'seh'. El animal sin defecto sacrificado por cada casa en la pascua (Ex 12:5). Juan Bautista lo aplica a Jesús: 'el Cordero de Dios' (Jn 1:29). El cordero sin hueso roto se cumple en la cruz (Jn 19:36).",
  "Sangre": "Del hebreo 'dam'. Símbolo de vida consagrada (Lv 17:11): la sangre del cordero en las puertas salvó del ángel destructor (Ex 12:13). El pacto se ratifica con sangre (24:8); el nuevo pacto también (Mt 26:28). 'Sin derramamiento de sangre no hay remisión' (Heb 9:22).",
  "Propiciatorio / Kapporet": "Del hebreo 'kapporet', de la raíz 'kipper' (cubrir, expiar). La cubierta de oro sobre el arca donde se rociaba la sangre una vez al año (Ex 25:21-22; Lv 16). Romanos 3:25 llama a Cristo 'propiciación' (hilasterion): el lugar donde la justicia queda cubierta por la sangre.",
  "Arca del testimonio": "Del hebreo 'aron ha-edut'. El cofre de acacia cubierto de oro que guardaba las tablas de la ley (Ex 25:10-22). Su tapa es el propiciatorio; entre los querubines Dios habla. El arca representó la presencia hasta que Cristo se hizo 'arca' viviente: la Palabra en carne.",
  "Tabernáculo / Mishkán": "Del hebreo 'mishkán' (morada), de 'shaján' (habitar). La tienda de reunión construida por Moisés según el plan del cielo (Ex 25:9). Dios promete 'habitaré entre ellos' (25:8). Juan 1:14 dice que el Verbo 'tabernacle' entre nosotros; la iglesia es morada del Espíritu (Ef 2:22).",
  "Menorá": "Del hebreo 'menorá' (candelabro). El candelabro de siete brazos con flores de almendro en el lado santo (Ex 25:31-40). Representa la luz del mundo en manos del sacerdote. Juan aplica el título a Cristo: 'Yo soy la luz del mundo' (Jn 8:12); Apocalipsis ve siete candeleros como iglesias (Ap 1:20).",
  "Pan de la propuesta": "Del hebreo 'lejem ha-panim'. Los doce panes dispuestos cada sabbat sobre la mesa de oro en el santuario (Ex 25:30). Representan a las doce tribus ante Dios. Jesús, 'el pan de vida' (Jn 6:35), cumple el símbolo: la comunión alimentada por el pan presente.",
  "Velo / Paroket": "Del hebreo 'paroket'. El velo de telas y querubines que separaba el lugar santo del santísimo (Ex 26:33). Solo el sumo sacerdote lo cruzaba una vez al año. Al morir Cristo se rasgó de arriba abajo (Mt 27:51): el 'velo, es decir, su carne' (Heb 10:20) abre el camino a todos los santos.",
  "Efod": "Del hebreo 'efod'. Vestidura exterior del sumo sacerdote con el pectoral de las doce piedras y los nombres de las tribus (Ex 28:6-30). El sacerdote lleva al pueblo sobre el corazón y en la frente. Hebreos describe al Pontífice perfecto que representa a los suyos 'siempre para interceder' (Heb 7:25).",
  "Urim y Tumim": "Del hebreo 'urim ve-tumim' (luces y perfecciones). Los objetos colocados en el pectoral del sumo sacerdote para consultar a Dios (Ex 28:30). Su función exacta es debatida; el principio es claro: la decisión de Dios se consulta, no se inventa. En el NT la voluntad de Dios se revela por el Espíritu (Ro 8:14).",
  "Sacerdote / Kohen": "Del hebreo 'kohen'. El mediador del culto: representa al pueblo ante Dios y a Dios ante el pueblo. La casa de Aarón consagrada con sangre y aceite (Ex 29). La iglesia entera es 'real sacerdocio' (1 P 2:9); Cristo es el sacerdote según el orden de Melquisedec (Heb 7).",
  "Decálogo": "Del griego 'deká logos' (diez palabras). Las diez palabras del Sinaí (Ex 20:1-17; Dt 5:6-21), entregadas por Dios mismo. Estructuran el amor a Dios (1-4) y al prójimo (5-10). Jesús resume la ley en el doble mandamiento (Mt 22:37-40) sin anular la tabla.",
  "Torá": "Del hebreo 'torá' (instrucción, enseñanza). El cuerpo de la ley dada por Moisés y los cinco primeros libros. No es una cadena jurídica sino la constitución del pueblo redimido. Jesús declara no venir a abolirla sino a cumplirla (Mt 5:17).",
  "Pacto / Berit": "Del hebreo 'berit'. Acuerdo solemne 'cortado' (karat) con sangre. En Éxodo: el pacto del Sinaí (24:8), ratificado con la mitad de la sangre sobre el pueblo. Jesús llama a su sangre 'del nuevo pacto' (Mt 26:28): el mismo ritual, nuevo contenido.",
  "Libro del pacto": "Del hebreo 'sefer ha-berit'. El registro de las leyes leído ante el pueblo (Ex 24:7). El pueblo responde 'todo lo que Jehová ha dicho haremos': la obediencia se compromete antes de entender. La sangre sella la promesa que los labios ya aceptaron.",
  "Maná": "Del hebreo 'man', de la pregunta 'man hu' (¿qué es esto?, Ex 16:15). El pan del cielo que alimentó a Israel cuarenta años. Se guardó un omér como memorial (16:33). Jesús se llama 'el pan verdadero del cielo' (Jn 6:32-35): la vida eterna es una persona, no un producto.",
  "Sabbat": "Del hebreo 'shabbat' (reposar, cesar). El séptimo día: reposo consagrado que ya se practicó con el maná (Ex 16:22-30) antes del decálogo (20:8-11). Fundado en la creación (Gn 2:2-3) y en la redención (Dt 5:15). El descanso definitivo es Cristo (Heb 4:9-10).",
  "Masá y Meribá": "Del hebreo 'massá' (prueba) y 'meribá' (riña). El lugar donde el pueblo tentó a Dios por falta de agua (Ex 17:1-7). Salmo 95 y Hebreos 3 lo citan como advertencia contra el corazón endurecido. La roca golpeada allí es Cristo (1 Co 10:4).",
  "Amalec": "Del hebreo 'Amalek'. El primer enemigo que atacó a Israel en el desierto (Ex 17:8-16). La batalla se gana por las manos levantadas de Moisés y por Josué abajo. Dios promete borrar su memoria: el enemigo que ataca a los débiles se elimina por la intercesión persistente.",
  "Jetro": "Del hebreo 'Ietor'. El suegro de Moisés, sacerdote de Madián, que confiesa 'bendito sea Jehová' (Ex 18:10) y estructura la administración con ancianos por escalas. El gentil sabio bendice al pueblo redimido: el pacto genera testigos fuera de Israel.",
  "Becerro de oro": "Del hebreo 'egel ha-zahav'. El ídolo fundido por Aarón mientras Moisés estaba en el monte (Ex 32:1-6). La apostasía se viste de 'fiesta para Jehová': la tentación de controlar lo santo con imagen. Pablo lo cita como advertencia a la iglesia (1 Co 10:7).",
  "Intercesión / Mediador": "Del hebreo 'pallal' (orar, interceder) y griego 'mesites'. Moisés se pone 'a la brecha' (Sal 106:23) y ofrece su nombre por el pueblo (Ex 32:32). Cristo es 'un solo mediador' (1 Ti 2:5) que 'vive siempre para interceder' (Heb 7:25).",
  "Misericordia / Jésed": "Del hebreo 'jésed'. Amor leal del pacto: la fidelidad que no se retira. El corazón de la autodeclaración de Dios (Ex 34:6: 'grande en misericordia y verdad'). Juan lo traduce 'gracia y verdad' (Jn 1:14): la misma doble firmeza encarnada en Cristo.",
  "Justicia / Tzedaqá": "Del hebreo 'tsédaqá' y 'mishpat'. La conducta correcta según el estándar de Dios: el Éxodo enseña que el pueblo redimido debe juzgar al débil con la misma misericordia recibida (Ex 22:21-27). La justicia divina se proclama junto a la misericordia en 34:7: 'no dejará al culpable impune'.",
  "Faraón": "Título de los reyes egipcios. El Faraón de la opresión niega el nombre de Yahvé (Ex 5:2); el corazón endurecido se vuelve teatro de la gloria divina (9:16). El tirano con 'imperio de la muerte' es privado de poder por Cristo (Heb 2:14-15).",
  "BHS": "Biblia Hebraica Stuttgartensia. Edición crítica del texto masorético del AT, base para la exégesis moderna. Sigue el Códice de Leningrado (B19a, año 1008 d.C.). Las notas críticas registran variantes en los Rollos del Mar Muerto, la Septuaginta y las versiones antiguas.",
  "Masoreta": "Del hebreo 'masorah' (tradición). Eruditos judíos (siglos VI-X d.C.) que fijaron la pronunciación y el texto consonántico del AT mediante signos vocálicos y notas. El texto masorético es la base de las traducciones modernas del AT.",
  "Septuaginta": "Versión griega del AT realizada en Alejandría (siglos III-II a.C.), abreviada LXX. Fue la Biblia de los apóstoles. En Éxodo 3:14 la LXX traduce 'ehyeh asher ehyeh' por 'ego eimi ho on': el 'Yo soy el que es' que resuena en Juan 8:58.",
  "Hebreo bíblico": "Lengua semítica del antiguo Israel, emparentada con el ugarítico y el arameo. El Éxodo está escrito en prosa narrativa sobria, con diálogos y listas legales. Juegos de palabras (man hu, tevá, pasaj) sostienen la teología en la lengua misma.",
  "Mishkán y Shekiná": "De la raíz 'shaján' (habitar). 'Mishkán' es la tienda del tabernáculo; 'shekiná' el término rabínico para la gloria que habita. Ex 25:8 une ambos: 'me harán santuario y habitaré entre ellos'. Juan 1:14 aplica el verbo al Verbo encarnado; Ap 21:3 cierra: 'el tabernáculo de Dios con los hombres'.",
  "Año sabático": "Del hebreo 'shemittá'. Cada séptimo año la tierra descansaba y se liberaban las deudas (Ex 23:10-11). La economía del pacto respira con ritmo de gracia: el redimido administra la propiedad como arrendatario de Dios. Jesús anuncia la libertad de los oprimidos con la misma lógica (Lc 4:18-19).",
  "Cristo en el Éxodo": "Tipología que lee el libro a la luz de Cristo: Moisés mediador (Heb 3:1-6), la pascua del cordero (1 Co 5:7), el maná (Jn 6:35), la roca golpeada (1 Co 10:4), el mar como bautismo (1 Co 10:1-2), el velo de su carne (Heb 10:20), el propiciatorio (Ro 3:25) y el tabernáculo final (Ap 21:3). La tipología no anula el sentido literal: lo cumple."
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
