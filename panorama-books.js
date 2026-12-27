// Datos de libros para el panorama bíblico
// 66 libros con posición, categoría, metadata y estado

const PANORAMA_BOOKS = [
  // === ANTIGUO TESTAMENTO ===
  // Pentateuco (x: 80-280)
  {id:'gen', name:'Génesis', abbr:'Gn', testament:'AT', section:'Pentateuco', cat:'at', x:80, y:80, chapters:50, author:'Moisés', date:'ca. 1440-1400 a.C.', summary:'Principios: creación, pecado, promesa, patriarcas', available:true, url:'mapa-gen/index.html'},
  {id:'exo', name:'Éxodo', abbr:'Ex', testament:'AT', section:'Pentateuco', cat:'at', x:80, y:165, chapters:40, author:'Moisés', date:'ca. 1440-1400 a.C.', summary:'Liberación de Egipto, entrega de la Ley, tabernáculo', available:true, url:'mapa-exo/index.html'},
  {id:'lev', name:'Levítico', abbr:'Lv', testament:'AT', section:'Pentateuco', cat:'at', x:80, y:250, chapters:27, author:'Moisés', date:'ca. 1440-1400 a.C.', summary:'Santidad, sacerdocio, sacrificios, pureza', available:false},
  {id:'num', name:'Números', abbr:'Nm', testament:'AT', section:'Pentateuco', cat:'at', x:80, y:335, chapters:36, author:'Moisés', date:'ca. 1440-1400 a.C.', summary:'Censo y peregrinación por el desierto', available:false},
  {id:'deu', name:'Deuteronomio', abbr:'Dt', testament:'AT', section:'Pentateuco', cat:'pacto', x:80, y:420, chapters:34, author:'Moisés', date:'ca. 1400 a.C.', summary:'Segunda ley: sermones de Moisés antes de Canaán', available:false},

  // Históricos (x: 280-480)
  {id:'jos', name:'Josué', abbr:'Jos', testament:'AT', section:'Históricos', cat:'at', x:280, y:80, chapters:24, author:'Josué', date:'ca. 1370 a.C.', summary:'Conquista y reparto de la tierra prometida', available:false},
  {id:'jue', name:'Jueces', abbr:'Jue', testament:'AT', section:'Históricos', cat:'at', x:280, y:165, chapters:21, author:'Samuel (?)', date:'ca. 1050 a.C.', summary:'Ciclos de apostasía y liberación', available:false},
  {id:'rut', name:'Rut', abbr:'Rt', testament:'AT', section:'Históricos', cat:'at', x:280, y:250, chapters:4, author:'Samuel (?)', date:'ca. 1050 a.C.', summary:'Lealtad, redención, línea davídica', available:false},
  {id:'1sa', name:'1 Samuel', abbr:'1 Sa', testament:'AT', section:'Históricos', cat:'at', x:280, y:335, chapters:31, author:'Samuel (?)', date:'ca. 1000 a.C.', summary:'Saúl y David: el primer rey y el ungido', available:false},
  {id:'2sa', name:'2 Samuel', abbr:'2 Sa', testament:'AT', section:'Históricos', cat:'at', x:280, y:420, chapters:24, author:'Natán (?)', date:'ca. 950 a.C.', summary:'Reinado de David: triunfos y caídas', available:false},
  {id:'1re', name:'1 Reyes', abbr:'1 Re', testament:'AT', section:'Históricos', cat:'at', x:280, y:505, chapters:22, author:'Jeremías (?)', date:'ca. 550 a.C.', summary:'Salomón, templo, división del reino', available:false},
  {id:'2re', name:'2 Reyes', abbr:'2 Re', testament:'AT', section:'Históricos', cat:'at', x:280, y:590, chapters:25, author:'Jeremías (?)', date:'ca. 550 a.C.', summary:'Exilio: caída de Israel y Judá', available:false},
  {id:'1cr', name:'1 Crónicas', abbr:'1 Cr', testament:'AT', section:'Históricos', cat:'at', x:280, y:675, chapters:29, author:'Esdras (?)', date:'ca. 450 a.C.', summary:'Genealogías y reinado de David', available:false},
  {id:'2cr', name:'2 Crónicas', abbr:'2 Cr', testament:'AT', section:'Históricos', cat:'at', x:280, y:760, chapters:36, author:'Esdras (?)', date:'ca. 450 a.C.', summary:'Templo y reyes de Judá', available:false},
  {id:'esd', name:'Esdras', abbr:'Esd', testament:'AT', section:'Históricos', cat:'at', x:280, y:845, chapters:10, author:'Esdras', date:'ca. 440 a.C.', summary:'Retorno del exilio y reforma', available:false},
  {id:'neh', name:'Nehemías', abbr:'Neh', testament:'AT', section:'Históricos', cat:'at', x:280, y:930, chapters:13, author:'Nehemías', date:'ca. 430 a.C.', summary:'Reconstrucción de muros y comunidad', available:false},
  {id:'est', name:'Ester', abbr:'Est', testament:'AT', section:'Históricos', cat:'at', x:280, y:1015, chapters:10, author:'Mardoqueo (?)', date:'ca. 460 a.C.', summary:'Providencia en el exilio persa', available:false},

  // Poéticos (x: 480-680)
  {id:'job', name:'Job', abbr:'Job', testament:'AT', section:'Poéticos', cat:'at', x:480, y:80, chapters:42, author:'Desconocido', date:'ca. 2000-1000 a.C.', summary:'Sufrimiento del justo y soberanía de Dios', available:false},
  {id:'sal', name:'Salmos', abbr:'Sal', testament:'AT', section:'Poéticos', cat:'pacto', x:480, y:200, chapters:150, author:'David y otros', date:'ca. 1000-400 a.C.', summary:'Culto, alabanza, lamentación, reino', available:false},
  {id:'pro', name:'Proverbios', abbr:'Pr', testament:'AT', section:'Poéticos', cat:'pacto', x:480, y:320, chapters:31, author:'Salomón y otros', date:'ca. 950 a.C.', summary:'Sabiduría para la vida cotidiana', available:false},
  {id:'ecc', name:'Eclesiastés', abbr:'Ec', testament:'AT', section:'Poéticos', cat:'pacto', x:480, y:405, chapters:12, author:'Salomón (?)', date:'ca. 935 a.C.', summary:'Vanidad y sentido bajo el sol', available:false},
  {id:'cnt', name:'Cantares', abbr:'Cnt', testament:'AT', section:'Poéticos', cat:'pacto', x:480, y:490, chapters:8, author:'Salomón', date:'ca. 965 a.C.', summary:'Amor esponsal y comunión', available:false},

  // Profetas Mayores (x: 680-880)
  {id:'isa', name:'Isaías', abbr:'Is', testament:'AT', section:'Profetas', cat:'esperanza', x:680, y:80, chapters:66, author:'Isaías', date:'ca. 740-680 a.C.', summary:'Santo de Israel, Siervo sufriente, restauración', available:false},
  {id:'jer', name:'Jeremías', abbr:'Jer', testament:'AT', section:'Profetas', cat:'at', x:680, y:220, chapters:52, author:'Jeremías', date:'ca. 627-580 a.C.', summary:'Juicio y nuevo pacto', available:false},
  {id:'lam', name:'Lamentaciones', abbr:'Lam', testament:'AT', section:'Profetas', cat:'at', x:680, y:330, chapters:5, author:'Jeremías', date:'ca. 586 a.C.', summary:'Lamento por la caída de Jerusalén', available:false},
  {id:'eze', name:'Ezequiel', abbr:'Ez', testament:'AT', section:'Profetas', cat:'at', x:680, y:440, chapters:48, author:'Ezequiel', date:'ca. 593-570 a.C.', summary:'Gloria, juicio, restauración, huesos secos', available:false},
  {id:'dan', name:'Daniel', abbr:'Dn', testament:'AT', section:'Profetas', cat:'esperanza', x:680, y:560, chapters:12, author:'Daniel', date:'ca. 605-535 a.C.', summary:'Reinos, Hijo del Hombre, consumación', available:false},

  // Profetas Menores (x: 880-1080)
  {id:'oso', name:'Oseas', abbr:'Os', testament:'AT', section:'Profetas', cat:'pacto', x:880, y:80, chapters:14, author:'Oseas', date:'ca. 750 a.C.', summary:'Amor fiel de Dios ante la infidelidad', available:false},
  {id:'joe', name:'Joel', abbr:'Jl', testament:'AT', section:'Profetas', cat:'esperanza', x:880, y:165, chapters:3, author:'Joel', date:'ca. 835 a.C.', summary:'Día del Señor y derramamiento del Espíritu', available:false},
  {id:'amo', name:'Amós', abbr:'Am', testament:'AT', section:'Profetas', cat:'at', x:880, y:250, chapters:9, author:'Amós', date:'ca. 760 a.C.', summary:'Justicia social y juicio a las naciones', available:false},
  {id:'abd', name:'Abdías', abbr:'Abd', testament:'AT', section:'Profetas', cat:'at', x:880, y:335, chapters:1, author:'Abdías', date:'ca. 580 a.C.', summary:'Juicio sobre Edom', available:false},
  {id:'jon', name:'Jonás', abbr:'Jon', testament:'AT', section:'Profetas', cat:'at', x:880, y:420, chapters:4, author:'Jonás', date:'ca. 780 a.C.', summary:'Misericordia hacia Nínive', available:false},
  {id:'mic', name:'Miqueas', abbr:'Mi', testament:'AT', section:'Profetas', cat:'at', x:880, y:505, chapters:7, author:'Miqueas', date:'ca. 735 a.C.', summary:'Belén, justicia, misericordia', available:false},
  {id:'nah', name:'Nahúm', abbr:'Nah', testament:'AT', section:'Profetas', cat:'at', x:880, y:590, chapters:3, author:'Nahúm', date:'ca. 650 a.C.', summary:'Caída de Nínive', available:false},
  {id:'hab', name:'Habacuc', abbr:'Hab', testament:'AT', section:'Profetas', cat:'pacto', x:880, y:675, chapters:3, author:'Habacuc', date:'ca. 620 a.C.', summary:'El justo vivirá por fe', available:false},
  {id:'sof', name:'Sofonías', abbr:'Sof', testament:'AT', section:'Profetas', cat:'at', x:880, y:760, chapters:3, author:'Sofonías', date:'ca. 630 a.C.', summary:'Día del Señor y remanente fiel', available:false},
  {id:'hag', name:'Hageo', abbr:'Hag', testament:'AT', section:'Profetas', cat:'at', x:880, y:845, chapters:2, author:'Hageo', date:'ca. 520 a.C.', summary:'Reconstrucción del templo', available:false},
  {id:'zac', name:'Zacarías', abbr:'Zac', testament:'AT', section:'Profetas', cat:'esperanza', x:880, y:930, chapters:14, author:'Zacarías', date:'ca. 520-480 a.C.', summary:'Visiones, Rey-Sacerdote, restauración', available:false},
  {id:'mal', name:'Malaquías', abbr:'Mal', testament:'AT', section:'Profetas', cat:'esperanza', x:880, y:1015, chapters:4, author:'Malaquías', date:'ca. 430 a.C.', summary:'Elías precursor, día del Señor', available:false},

  // === NUEVO TESTAMENTO ===
  // Evangelios (x: 1100-1300)
  {id:'mat', name:'Mateo', abbr:'Mt', testament:'NT', section:'Evangelios', cat:'cristo', x:1150, y:80, chapters:28, author:'Mateo', date:'ca. 50-70 d.C.', summary:'Jesús, el Mesías prometido a Israel', available:true, url:'mapa-mat/index.html'},
  {id:'mar', name:'Marcos', abbr:'Mr', testament:'NT', section:'Evangelios', cat:'cristo', x:1150, y:200, chapters:16, author:'Marcos', date:'ca. 55-65 d.C.', summary:'Jesús, el Siervo obediente', available:true, url:'mapa-mar/index.html'},
  {id:'luc', name:'Lucas', abbr:'Lc', testament:'NT', section:'Evangelios', cat:'cristo', x:1150, y:320, chapters:24, author:'Lucas', date:'ca. 60-62 d.C.', summary:'Jesús, el Salvador universal', available:true, url:'mapa-luc/index.html'},
  {id:'jua', name:'Juan', abbr:'Jn', testament:'NT', section:'Evangelios', cat:'cristo', x:1150, y:440, chapters:21, author:'Juan', date:'ca. 85-95 d.C.', summary:'Jesús, el Verbo encarnado, vida eterna', available:true, url:'mapa-jua/index.html'},

  // Historia (x: 1100-1300)
  {id:'hec', name:'Hechos', abbr:'Hch', testament:'NT', section:'Historia', cat:'iglesia', x:1150, y:560, chapters:28, author:'Lucas', date:'ca. 62 d.C.', summary:'La expansión del Espíritu: de Jerusalén a Roma', available:true, url:'mapa-hec/index.html'},

  // Cartas Paulinas (x: 1300-1500)
  {id:'rom', name:'Romanos', abbr:'Ro', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:80, chapters:16, author:'Pablo', date:'ca. 57 d.C.', summary:'Justificación por la fe, vida en el Espíritu', available:true, url:'mapa-rom/index.html'},
  {id:'1co', name:'1 Corintios', abbr:'1 Co', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:165, chapters:16, author:'Pablo', date:'ca. 55 d.C.', summary:'Divisiones, dones, amor, resurrección', available:true, url:'mapa-1co/index.html'},
  {id:'2co', name:'2 Corintios', abbr:'2 Co', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:250, chapters:13, author:'Pablo', date:'ca. 55-56 d.C.', summary:'Ministerio, debilidad, generosidad', available:true, url:'mapa-2co/index.html'},
  {id:'gal', name:'Gálatas', abbr:'Gá', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:335, chapters:6, author:'Pablo', date:'ca. 48-55 d.C.', summary:'Libertad en Cristo, no a la ley', available:true, url:'mapa-gal/index.html'},
  {id:'efe', name:'Efesios', abbr:'Ef', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:420, chapters:6, author:'Pablo', date:'ca. 60-62 d.C.', summary:'Iglesia como cuerpo de Cristo, unidad', available:true, url:'mapa-efe/index.html'},
  {id:'fil', name:'Filipenses', abbr:'Fil', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:505, chapters:4, author:'Pablo', date:'ca. 60-62 d.C.', summary:'Gozo en el sufrimiento, humildad de Cristo', available:true, url:'mapa-fil/index.html'},
  {id:'col', name:'Colosenses', abbr:'Col', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:590, chapters:4, author:'Pablo', date:'ca. 60-62 d.C.', summary:'Supremacía de Cristo sobre todo', available:true, url:'mapa-col/index.html'},
  {id:'1te', name:'1 Tesalonicenses', abbr:'1 Ts', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:675, chapters:5, author:'Pablo', date:'ca. 50-51 d.C.', summary:'Santificación, segunda venida', available:true, url:'mapa-1te/index.html'},
  {id:'2te', name:'2 Tesalonicenses', abbr:'2 Ts', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:760, chapters:3, author:'Pablo', date:'ca. 51-52 d.C.', summary:'Apostasía, el Día del Señor', available:true, url:'mapa-2te/index.html'},
  {id:'1ti', name:'1 Timoteo', abbr:'1 Ti', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:845, chapters:6, author:'Pablo', date:'ca. 62-64 d.C.', summary:'Liderazgo eclesial, piedad, orden', available:true, url:'mapa-1ti/index.html'},
  {id:'2ti', name:'2 Timoteo', abbr:'2 Ti', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:930, chapters:4, author:'Pablo', date:'ca. 66-67 d.C.', summary:'El depósito y la fidelidad', available:true, url:'mapa-2ti/index.html'},
  {id:'tit', name:'Tito', abbr:'Tit', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:1015, chapters:3, author:'Pablo', date:'ca. 62-64 d.C.', summary:'Gracia y buenas obras', available:true, url:'mapa-tito/index.html'},
  {id:'flm', name:'Filemón', abbr:'Flm', testament:'NT', section:'Cartas Pablo', cat:'iglesia', x:1360, y:1100, chapters:1, author:'Pablo', date:'ca. 60-62 d.C.', summary:'Reconciliación y perdón', available:true, url:'mapa-flm/index.html'},

  // Cartas Generales (x: 1500-1700)
  {id:'heb', name:'Hebreos', abbr:'He', testament:'NT', section:'Cartas generales', cat:'cristo', x:1570, y:80, chapters:13, author:'Desconocido', date:'ca. 65-70 d.C.', summary:'Cristo superior: sacerdote, pacto, sacrificio', available:true, url:'mapa-heb/index.html'},
  {id:'sant', name:'Santiago', abbr:'Stg', testament:'NT', section:'Cartas generales', cat:'iglesia', x:1570, y:200, chapters:5, author:'Santiago', date:'ca. 45-50 d.C.', summary:'Sabiduría práctica y fe que obra', available:true, url:'mapa-sant/index.html'},
  {id:'1pe', name:'1 Pedro', abbr:'1 Pe', testament:'NT', section:'Cartas generales', cat:'iglesia', x:1570, y:320, chapters:5, author:'Pedro', date:'ca. 62-64 d.C.', summary:'Esperanza en el sufrimiento, santidad', available:true, url:'mapa-1pe/index.html'},
  {id:'2pe', name:'2 Pedro', abbr:'2 Pe', testament:'NT', section:'Cartas generales', cat:'iglesia', x:1570, y:405, chapters:3, author:'Pedro', date:'ca. 64-68 d.C.', summary:'Falsos maestros y esperanza', available:true, url:'mapa-2pe/index.html'},
  {id:'1jn', name:'1 Juan', abbr:'1 Jn', testament:'NT', section:'Cartas generales', cat:'iglesia', x:1570, y:490, chapters:5, author:'Juan', date:'ca. 85-95 d.C.', summary:'Luz y amor en Cristo, seguridad', available:true, url:'mapa-1jn/index.html'},
  {id:'2jn', name:'2 Juan', abbr:'2 Jn', testament:'NT', section:'Cartas generales', cat:'iglesia', x:1570, y:575, chapters:1, author:'Juan', date:'ca. 85-95 d.C.', summary:'Verdad y amor', available:true, url:'mapa-2jn/index.html'},
  {id:'3jn', name:'3 Juan', abbr:'3 Jn', testament:'NT', section:'Cartas generales', cat:'iglesia', x:1570, y:660, chapters:1, author:'Juan', date:'ca. 85-95 d.C.', summary:'Hospitalidad y fidelidad', available:true, url:'mapa-3jn/index.html'},
  {id:'jud', name:'Judas', abbr:'Jud', testament:'NT', section:'Cartas generales', cat:'iglesia', x:1570, y:745, chapters:1, author:'Judas', date:'ca. 65-80 d.C.', summary:'Contender por la fe', available:true, url:'mapa-jud/index.html'},
  {id:'apo', name:'Apocalipsis', abbr:'Apoc', testament:'NT', section:'Apocalíptico', cat:'esperanza', x:1570, y:870, chapters:22, author:'Juan', date:'ca. 90-95 d.C.', summary:'La revelación de Jesucristo, cielos nuevos', available:true, url:'mapa-apo/index.html'},
];
