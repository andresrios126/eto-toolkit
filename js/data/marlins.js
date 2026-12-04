// Preparación para el test Marlins (English for Seafarers).
// Sigue el temario de un curso de inglés para marinos de nivel elemental (21 unidades en 3 partes),
// pero TODO el contenido (explicaciones, vocabulario, ejercicios y textos) es original de esta app.
//
// Unidad: { n, part, title, es, goal, use (ids de tiempos verbales para enlazar), grammar: { title, points[], examples[[en, es]] },
//           vocab: [[en, es, ejemplo]], ex: [[frase con ___, correcta, [incorrectas], explicación]] }

export const MARLINS_PARTS = [
  { n: 1, title: 'Parte 1 · Lo básico a bordo', es: 'Presentarse, el trabajo, el barco, la seguridad, mapas, direcciones y tiempo libre.' },
  { n: 2, title: 'Parte 2 · El día a día', es: 'Acciones en curso, comida, emergencias, provisiones, comparar barcos, personas y el tiempo.' },
  { n: 3, title: 'Parte 3 · Contar y reportar', es: 'Viajes pasados, incidentes, lesiones, mantenimiento, mensajes y planes futuros.' },
];

export const MARLINS_UNITS = [
  // ---------------- PARTE 1 ----------------
  {
    n: 1, part: 1, title: 'The Seafarer', es: 'El marino', goal: 'Dar y pedir datos personales. Nacionalidades.', use: ['present-simple'],
    grammar: {
      title: 'To be y to have (presente)',
      points: [
        'I am · you are · he/she/it is · we/they are. Contracciones: I\'m, he\'s, they\'re.',
        'Negativo: I am not, he isn\'t, they aren\'t. Pregunta: Are you…? Is she…?',
        'Have: I/you/we/they have · he/she/it has. Pregunta: Do you have…? Does he have…?',
        'Nacionalidad sin mayúscula en español, pero CON mayúscula en inglés: Spanish, Filipino, Mexican.',
      ],
      examples: [['Where are you from? — I\'m from Mexico.', '¿De dónde eres? — Soy de México.'], ['She is Filipino. She has two children.', 'Ella es filipina. Tiene dos hijos.'], ['Is he married? — No, he isn\'t.', '¿Está casado? — No.']],
    },
    vocab: [
      ['nationality', 'nacionalidad', 'What is your nationality?'], ['surname', 'apellido', 'My surname is García.'], ['first name', 'nombre de pila', 'Write your first name here.'],
      ['date of birth', 'fecha de nacimiento', 'Date of birth: 12 May 1995.'], ['married', 'casado', 'Are you married?'], ['single', 'soltero', 'I\'m single.'],
      ['rank', 'rango, cargo', 'What is your rank on board?'], ['seaman\'s book', 'libreta de mar', 'Show me your seaman\'s book.'], ['crew list', 'lista de tripulantes', 'Your name is on the crew list.'],
      ['hometown', 'ciudad natal', 'My hometown is Veracruz.'], ['Filipino', 'filipino', 'The bosun is Filipino.'], ['Dutch', 'holandés', 'The pilot is Dutch.'],
    ],
    ex: [
      ['Where ___ you from?', 'are', ['is', 'do'], 'Con "you" el verbo to be es "are".'],
      ['He ___ from India. He is Indian.', 'is', ['are', 'am'], 'He/she/it → is.'],
      ['I ___ two brothers and a sister.', 'have', ['has', 'am'], 'I/you/we/they → have.'],
      ['The chief engineer ___ a big family.', 'has', ['have', 'is'], 'Tercera persona (he/she/it) → has.'],
      ['___ you married? — No, I\'m single.', 'Are', ['Do', 'Have'], 'Pregunta con to be: Are you…?'],
      ['A person from Poland is ___.', 'Polish', ['Polander', 'Poland'], 'Poland (país) → Polish (nacionalidad).'],
      ['What is your ___? — I\'m the third engineer.', 'rank', ['surname', 'nationality'], '"Rank" es el cargo a bordo.'],
      ['They ___ not from Spain. They are from Peru.', 'are', ['is', 'do'], 'They + are not (aren\'t).'],
    ],
  },
  {
    n: 2, part: 1, title: 'The Job', es: 'El trabajo', goal: 'Cargos a bordo, números ordinales, la hora y rutinas diarias.', use: ['present-simple'],
    grammar: {
      title: 'Present simple: rutinas, preguntas y negativos',
      points: [
        'Rutinas: I start work at 0800. En tercera persona se añade -s: He starts, she watches, it goes.',
        'Preguntas: What time do you start? When does she finish? (does + verbo SIN -s).',
        'Negativo: I don\'t work at night. He doesn\'t work on Sundays.',
        'Hora de 24 h a bordo: 0800 = "oh eight hundred", 1430 = "fourteen thirty".',
        'Ordinales: first (1st), second (2nd), third (3rd), fourth (4th)… twenty-first (21st).',
      ],
      examples: [['What time does your watch start? — At 0400.', '¿A qué hora empieza tu guardia? — A las 04:00.'], ['The second officer doesn\'t work in the engine room.', 'El segundo oficial no trabaja en la sala de máquinas.'], ['We have lunch at twelve hundred.', 'Almorzamos a las 12:00.']],
    },
    vocab: [
      ['watch', 'guardia', 'I keep the 8 to 12 watch.'], ['duty', 'tarea, servicio', 'What are your duties?'], ['bosun', 'contramaestre', 'The bosun organises the deck crew.'],
      ['second officer', 'segundo oficial', 'The second officer looks after the charts.'], ['third engineer', 'tercer maquinista', 'The third engineer checks the boilers.'], ['oiler', 'engrasador', 'The oiler helps the engineers.'],
      ['wiper', 'limpiador (máquinas)', 'The wiper cleans the engine room.'], ['steward', 'camarero', 'The steward cleans the cabins.'], ['shift', 'turno', 'My shift finishes at 1600.'],
      ['day off', 'día libre', 'Seafarers rarely have a day off.'], ['twenty-four hour clock', 'reloj de 24 horas', 'On ships we use the twenty-four hour clock.'], ['routine', 'rutina', 'My routine is the same every day.'],
    ],
    ex: [
      ['She ___ work at 0800 every day.', 'starts', ['start', 'starting'], 'He/she/it en presente simple lleva -s.'],
      ['What time ___ the cook get up?', 'does', ['do', 'is'], 'Pregunta en tercera persona: does + verbo base.'],
      ['He ___ smoke. It\'s not allowed in his cabin.', 'doesn\'t', ['don\'t', 'isn\'t'], 'Negativo en tercera persona: doesn\'t + verbo.'],
      ['1430 on the 24-hour clock is ___.', 'half past two in the afternoon', ['half past four', 'two thirty in the morning'], '14:30 = 2:30 de la tarde.'],
      ['The ___ officer is the officer after the first and before the third.', 'second', ['two', 'secondly'], 'Ordinal de 2 = second.'],
      ['When ___ you finish your watch?', 'do', ['does', 'are'], 'Con "you" se usa do.'],
      ['The ___ cleans the cabins and serves the meals.', 'steward', ['wiper', 'bosun'], 'Steward = camarero/mayordomo.'],
      ['My birthday is on the ___ of June.', 'twenty-first', ['twenty-one', 'twentieth-one'], 'Las fechas usan ordinales: the twenty-first (21st).'],
    ],
  },
  {
    n: 3, part: 1, title: 'The Vessel', es: 'El buque', goal: 'Lugares a bordo y dónde están.', use: [],
    grammar: {
      title: 'There is / there are · preposiciones de lugar · posesivos',
      points: [
        'There is + singular (There is a gym). There are + plural (There are two lifeboats).',
        'Preguntas: Is there a hospital? Are there any washing machines?',
        'Lugar: on the main deck, in the engine room, next to, opposite, between, above, below, behind, in front of.',
        'Posesivos: my, your, his, her, its, our, their. Genitivo: the captain\'s cabin.',
      ],
      examples: [['There is a ship\'s office on A deck.', 'Hay una oficina del buque en la cubierta A.'], ['The galley is next to the mess room.', 'La cocina está al lado del comedor.'], ['Their cabins are below the bridge.', 'Sus camarotes están debajo del puente.']],
    },
    vocab: [
      ['accommodation', 'habilitación, alojamiento', 'The accommodation is aft.'], ['wheelhouse', 'caseta de gobierno', 'The wheelhouse is on the bridge deck.'], ['funnel', 'chimenea', 'The funnel is behind the bridge.'],
      ['hold', 'bodega', 'The cargo is in the hold.'], ['hatch', 'escotilla', 'Close the hatch.'], ['forecastle', 'castillo de proa', 'The windlass is on the forecastle.'],
      ['poop deck', 'cubierta de popa', 'The mooring winches are on the poop deck.'], ['laundry', 'lavandería', 'The laundry is on the lower deck.'], ['ship\'s office', 'oficina del buque', 'The ship\'s office is on A deck.'],
      ['corridor', 'pasillo', 'Walk along the corridor.'], ['stairs', 'escaleras', 'Take the stairs to the bridge.'], ['aft', 'a popa', 'The engine room is aft.'],
    ],
    ex: [
      ['___ two lifeboats on this ship.', 'There are', ['There is', 'It is'], 'Plural (two lifeboats) → there are.'],
      ['___ a hospital on board? — Yes, there is.', 'Is there', ['Are there', 'There is'], 'Pregunta singular: Is there…?'],
      ['The funnel is ___ the bridge, at the back.', 'behind', ['in front', 'between of'], 'Behind = detrás.'],
      ['The galley is ___ the mess room and the store.', 'between', ['next', 'opposite of'], 'Between A and B = entre A y B.'],
      ['This is the ___ cabin. He is the master.', 'captain\'s', ['captains', 'captain'], 'Posesión: the captain\'s cabin.'],
      ['We have our meetings in the ___ office.', 'ship\'s', ['ships', 'ship of'], 'The ship\'s office.'],
      ['The cargo is in the ___.', 'hold', ['funnel', 'laundry'], 'Hold = bodega de carga.'],
      ['Is there ___ gym on board?', 'a', ['an', 'some'], 'Gym empieza con sonido consonante → a.'],
    ],
  },
  {
    n: 4, part: 1, title: 'Where Are The Life Jackets?', es: '¿Dónde están los chalecos salvavidas?', goal: 'Equipos de seguridad, órdenes de seguridad y su ubicación.', use: [],
    grammar: {
      title: 'Preposiciones de lugar y órdenes cortas',
      points: [
        'in (dentro de), on (sobre / en una superficie o cubierta), under (debajo), above (encima, sin tocar), near (cerca), by (junto a).',
        'Las órdenes de seguridad usan el imperativo: Put on your life jacket! Go to your muster station! Don\'t use the lift!',
        'Where is…? para una cosa; Where are…? para varias.',
      ],
      examples: [['The life jackets are in the cabinet under the bed.', 'Los chalecos están en el armario debajo de la cama.'], ['Where is the fire extinguisher? — It\'s by the door.', '¿Dónde está el extintor? — Junto a la puerta.'], ['Don\'t run! Close the fire doors.', '¡No corras! Cierra las puertas cortafuegos.']],
    },
    vocab: [
      ['life jacket', 'chaleco salvavidas', 'Put on your life jacket.'], ['lifebuoy', 'aro salvavidas', 'Throw the lifebuoy!'], ['life raft', 'balsa salvavidas', 'The life raft is on the side of the deck.'],
      ['immersion suit', 'traje de inmersión', 'Put on your immersion suit in cold water.'], ['fire hose', 'manguera contra incendios', 'Connect the fire hose.'], ['fire alarm', 'alarma de incendio', 'The fire alarm is ringing.'],
      ['muster list', 'cuadro de obligaciones', 'Check your duty on the muster list.'], ['muster station', 'punto de reunión', 'Go to your muster station.'], ['flare', 'bengala', 'Fire a red flare.'],
      ['first aid kit', 'botiquín', 'The first aid kit is in the hospital.'], ['escape route', 'vía de evacuación', 'Follow the escape route.'], ['EEBD', 'equipo de respiración de escape', 'The EEBD is in the engine room.'],
    ],
    ex: [
      ['The life jackets are ___ the cabinet.', 'in', ['on', 'at'], 'Dentro de un armario → in.'],
      ['Where ___ the immersion suits?', 'are', ['is', 'be'], 'Plural → Where are…?'],
      ['The fire extinguisher is ___ the door, on the left.', 'by', ['under', 'into'], 'By = junto a.'],
      ['___ the lift during a fire!', 'Don\'t use', ['Not use', 'No using'], 'Orden negativa: Don\'t + verbo.'],
      ['___ your life jacket and go to the muster station.', 'Put on', ['Put in', 'Wear on'], 'Ponerse ropa/equipo = put on.'],
      ['Your duties in an emergency are on the ___.', 'muster list', ['crew list', 'menu'], 'El cuadro de obligaciones = muster list.'],
      ['Throw the ___ to the person in the water!', 'lifebuoy', ['flare', 'hose'], 'Aro salvavidas = lifebuoy.'],
      ['The life raft is ___ the deck, next to the rail.', 'on', ['in', 'under of'], 'Sobre una cubierta → on the deck.'],
    ],
  },
  {
    n: 5, part: 1, title: 'Maps And Charts', es: 'Mapas y cartas náuticas', goal: 'Ubicación geográfica, números grandes, distancias y direcciones.', use: [],
    grammar: {
      title: 'Números grandes, distancias y ubicación geográfica',
      points: [
        '1,500 = one thousand five hundred · 25,000 = twenty-five thousand · 1,200,000 = one million two hundred thousand.',
        'En inglés británico se dice "and" antes de decenas: three hundred AND twenty.',
        'Distancia: It is about 200 miles from A to B. How far is it? It\'s approximately 3 days.',
        'Ubicación: north of, in the south of, off the coast of (frente a la costa), on the east coast, between A and B.',
      ],
      examples: [['Rotterdam is in the west of the Netherlands.', 'Róterdam está en el oeste de los Países Bajos.'], ['The island is off the coast of Africa.', 'La isla está frente a la costa de África.'], ['How far is it to Panama? — About 1,800 nautical miles.', '¿Qué tan lejos está Panamá? — Unas 1.800 millas náuticas.']],
    },
    vocab: [
      ['chart', 'carta náutica', 'The second officer corrects the charts.'], ['nautical mile', 'milla náutica', 'One nautical mile is 1,852 metres.'], ['coast', 'costa', 'We are sailing along the coast.'],
      ['strait', 'estrecho', 'The Strait of Gibraltar is busy.'], ['channel', 'canal', 'We are in the English Channel.'], ['bay', 'bahía', 'We anchored in the bay.'],
      ['cape', 'cabo', 'We passed the cape at night.'], ['latitude', 'latitud', 'Our latitude is 20 degrees north.'], ['longitude', 'longitud', 'Longitude is measured east or west.'],
      ['approximately', 'aproximadamente', 'It is approximately 300 miles.'], ['How far', 'qué tan lejos', 'How far is the next port?'], ['off the coast', 'frente a la costa', 'The rig is off the coast.'],
    ],
    ex: [
      ['3,500 is "three thousand ___ hundred".', 'five', ['fifty', 'fifteen'], '3,500 = three thousand five hundred.'],
      ['___ is it from here to Singapore? — About 900 miles.', 'How far', ['How long', 'How much'], 'Para distancia: How far…?'],
      ['The island is ___ the coast of Spain.', 'off', ['out', 'of'], 'Off the coast = frente a la costa.'],
      ['Mexico is ___ of the USA.', 'south', ['southern', 'down'], 'Ubicación: south of = al sur de.'],
      ['250 = two hundred ___ fifty.', 'and', ['with', 'of'], 'En inglés británico: two hundred and fifty.'],
      ['A ___ shows the depth of the water and the dangers for ships.', 'chart', ['map of town', 'list'], 'Carta náutica = chart.'],
      ['Gibraltar is a narrow ___ between Spain and Morocco.', 'strait', ['bay', 'cape'], 'Paso estrecho de mar = strait.'],
      ['1,000,000 is one ___.', 'million', ['billion', 'thousand thousand'], 'Un millón = one million.'],
    ],
  },
  {
    n: 6, part: 1, title: 'How Do I Get There?', es: '¿Cómo llego?', goal: 'Pedir y dar direcciones a bordo y en la ciudad. Mostrar que entiendes.', use: [],
    grammar: {
      title: 'Direcciones e imperativos',
      points: [
        'Pedir: Excuse me, how do I get to…? / Where is the nearest…? / Could you tell me the way to…?',
        'Dar: Go straight on · Turn left/right · Take the second street on the left · Go up/down the stairs · It\'s on your right.',
        'Confirmar: OK, I see. / So, I turn left at the bank? / Sorry, could you repeat that?',
      ],
      examples: [['Go along this corridor and take the stairs up to B deck.', 'Ve por este pasillo y sube por las escaleras a la cubierta B.'], ['The seamen\'s club is opposite the post office.', 'El club de marinos está frente a la oficina de correos.'], ['Sorry, could you say that again?', 'Perdón, ¿puede repetirlo?']],
    },
    vocab: [
      ['go straight on', 'sigue derecho', 'Go straight on for 200 metres.'], ['turn left', 'gira a la izquierda', 'Turn left at the traffic lights.'], ['traffic lights', 'semáforo', 'Stop at the traffic lights.'],
      ['corner', 'esquina', 'The bank is on the corner.'], ['opposite', 'enfrente de', 'The church is opposite the park.'], ['crossroads', 'cruce', 'Turn right at the crossroads.'],
      ['seamen\'s club', 'club de marinos', 'The seamen\'s club has free Wi-Fi.'], ['port gate', 'puerta del puerto', 'Show your pass at the port gate.'], ['shuttle bus', 'autobús lanzadera', 'Take the shuttle bus to the gate.'],
      ['chemist\'s', 'farmacia', 'Is there a chemist\'s near here?'], ['nearest', 'más cercano', 'Where is the nearest bank?'], ['get to', 'llegar a', 'How do I get to the station?'],
    ],
    ex: [
      ['Excuse me, how do I ___ to the port gate?', 'get', ['go', 'arrive'], 'How do I get to…? = ¿Cómo llego a…?'],
      ['___ left at the traffic lights.', 'Turn', ['Return', 'Go to'], 'Girar = turn left/right.'],
      ['The bank is ___ the post office, on the other side of the street.', 'opposite', ['next', 'between'], 'Opposite = enfrente.'],
      ['Take the ___ street on the right.', 'second', ['two', 'twice'], 'Ordinal: the second street.'],
      ['Sorry, could you ___ that, please?', 'repeat', ['return', 'replace'], 'Pedir que repitan: Could you repeat that?'],
      ['Go ___ the stairs to the bridge deck.', 'up', ['on', 'over'], 'Subir escaleras = go up the stairs.'],
      ['Where is the ___ bank? I need money.', 'nearest', ['nearer', 'most near'], 'Superlativo de near: nearest.'],
      ['"So I turn right at the corner?" This phrase is used to ___.', 'check understanding', ['say goodbye', 'complain'], 'Repetir la instrucción sirve para confirmar que entendiste.'],
    ],
  },
  {
    n: 7, part: 1, title: 'Free Time', es: 'Tiempo libre', goal: 'Gustos y disgustos, actividades de ocio y con qué frecuencia las haces.', use: ['present-simple'],
    grammar: {
      title: 'Gerundio (-ing) y adverbios de frecuencia',
      points: [
        'Después de like, love, enjoy, hate, don\'t mind se usa verbo + -ing: I enjoy reading. He hates waiting.',
        'Frecuencia: always (100%) · usually · often · sometimes · rarely · never (0%). Van ANTES del verbo principal: I often play cards.',
        'Con to be van DESPUÉS: He is always late.',
        'Grado: very, quite, really, not very: It\'s quite interesting.',
      ],
      examples: [['I really enjoy watching films in the evening.', 'Disfruto mucho viendo películas por la noche.'], ['We sometimes play basketball in port.', 'A veces jugamos baloncesto en puerto.'], ['She is never bored on board.', 'Ella nunca se aburre a bordo.']],
    },
    vocab: [
      ['hobby', 'pasatiempo', 'My hobby is fishing.'], ['enjoy', 'disfrutar', 'I enjoy playing chess.'], ['don\'t mind', 'no me importa', 'I don\'t mind working at night.'],
      ['hate', 'odiar', 'He hates getting up early.'], ['gym', 'gimnasio', 'I go to the gym after my watch.'], ['karaoke', 'karaoke', 'We have karaoke on Saturdays.'],
      ['table tennis', 'tenis de mesa', 'Let\'s play table tennis.'], ['barbecue', 'parrillada', 'There\'s a barbecue on deck tonight.'], ['rarely', 'rara vez', 'I rarely go ashore.'],
      ['usually', 'normalmente', 'I usually call home on Sundays.'], ['boring', 'aburrido', 'The film was boring.'], ['relax', 'relajarse', 'I relax in my cabin.'],
    ],
    ex: [
      ['I enjoy ___ cards with my friends.', 'playing', ['play', 'to playing'], 'Enjoy + verbo-ing.'],
      ['He ___ goes ashore. He prefers to stay on board.', 'rarely', ['always', 'is rarely'], 'Rarely = rara vez; encaja con "prefiere quedarse".'],
      ['I ___ late for my watch. Never!', 'am never', ['never am', 'never'], 'Con to be el adverbio va después: am never.'],
      ['We ___ have a barbecue on Saturdays.', 'usually', ['usual', 'are usually'], 'Usually va antes del verbo principal.'],
      ['She hates ___ in the rain.', 'working', ['work', 'works'], 'Hate + -ing.'],
      ['"Do you like karaoke?" — "Yes, I ___ it."', 'love', ['loving', 'am love'], 'Respuesta: I love it.'],
      ['The film was ___ boring. I slept.', 'very', ['much', 'too much'], 'Very + adjetivo.'],
      ['I don\'t mind ___ at night.', 'working', ['to work', 'work'], 'Don\'t mind + -ing.'],
    ],
  },
  // ---------------- PARTE 2 ----------------
  {
    n: 8, part: 2, title: 'What\'s Happening On Board?', es: '¿Qué pasa a bordo?', goal: 'Describir acciones en curso y distinguirlas de las rutinas.', use: ['present-continuous', 'present-simple'],
    grammar: {
      title: 'Present continuous vs present simple',
      points: [
        'Present continuous (am/is/are + -ing) = ahora mismo: The bosun is painting the rail.',
        'Present simple = rutina o hecho general: The bosun paints the rail every month.',
        'Palabras clave: now, at the moment, right now, look! → continuo. Every day, usually, often → simple.',
        'Ortografía: make → making, run → running, tie → tying.',
      ],
      examples: [['Look! The crane is lifting a container.', '¡Mira! La grúa está levantando un contenedor.'], ['The cook usually prepares lunch at eleven.', 'El cocinero normalmente prepara el almuerzo a las once.'], ['What are you doing? — I\'m checking the pressure.', '¿Qué haces? — Estoy revisando la presión.']],
    },
    vocab: [
      ['paint', 'pintar', 'They are painting the deck.'], ['chip', 'picar (óxido)', 'The ABs are chipping rust.'], ['grease', 'engrasar', 'He is greasing the winch.'],
      ['load', 'cargar', 'The crane is loading containers.'], ['unload', 'descargar', 'We unload in the morning.'], ['repair', 'reparar', 'The engineer is repairing a pump.'],
      ['clean', 'limpiar', 'The wiper cleans the floor plates.'], ['tighten', 'apretar', 'Tighten the bolts.'], ['take soundings', 'sondar (tanques)', 'The AB is taking soundings.'],
      ['rust', 'óxido', 'There is rust on the rail.'], ['at the moment', 'en este momento', 'He is on watch at the moment.'], ['spanner', 'llave inglesa', 'Pass me the spanner.'],
    ],
    ex: [
      ['Look! The crane ___ a container.', 'is lifting', ['lifts', 'lifting'], '"Look!" indica que ocurre ahora → present continuous.'],
      ['The bosun ___ the lifeboats every week.', 'checks', ['is checking', 'check'], '"Every week" = rutina → present simple.'],
      ['What ___? — I\'m tightening the bolts.', 'are you doing', ['do you do', 'you are doing'], 'Pregunta en continuo: What are you doing?'],
      ['At the moment they ___ the hold.', 'are cleaning', ['clean', 'cleaning'], '"At the moment" → are + -ing.'],
      ['Running → ___ (run + ing)', 'running', ['runing', 'runnig'], 'Consonante-vocal-consonante: se duplica la última: running.'],
      ['He usually ___ in the engine room.', 'works', ['is working', 'working'], '"Usually" → present simple.'],
      ['The ABs are ___ rust with hammers.', 'chipping', ['chiping', 'chip'], 'Chip → chipping (se duplica la p).'],
      ['Listen! Somebody ___ for help.', 'is shouting', ['shouts', 'shout'], '"Listen!" → acción en curso.'],
    ],
  },
  {
    n: 9, part: 2, title: 'In The Messroom', es: 'En el comedor', goal: 'Elegir comida y bebida, expresar preferencias y pedir cosas.', use: [],
    grammar: {
      title: 'Some / any · would like · pedir cosas con cortesía',
      points: [
        'Some en frases afirmativas y ofrecimientos: There is some rice. Would you like some coffee?',
        'Any en preguntas y negativas: Is there any milk? There isn\'t any bread.',
        'I\'d like (= I would like) es más cortés que I want.',
        'Pedir: Can I have…, please? / Could you pass the salt, please?',
        'Preferencias: I prefer tea to coffee. I\'d rather have fish.',
      ],
      examples: [['Would you like some more soup? — No, thanks. I\'m full.', '¿Quieres más sopa? — No, gracias. Estoy lleno.'], ['Is there any fruit left?', '¿Queda algo de fruta?'], ['Could you pass the pepper, please?', '¿Me pasas la pimienta, por favor?']],
    },
    vocab: [
      ['menu', 'menú', 'What\'s on the menu today?'], ['starter', 'entrante', 'Soup is the starter.'], ['main course', 'plato principal', 'The main course is chicken.'],
      ['dessert', 'postre', 'Ice cream for dessert.'], ['fried', 'frito', 'I like fried fish.'], ['boiled', 'hervido', 'Boiled eggs, please.'],
      ['grilled', 'a la parrilla', 'Grilled steak is my favourite.'], ['spicy', 'picante', 'This curry is too spicy.'], ['vegetarian', 'vegetariano', 'Is there a vegetarian dish?'],
      ['salt', 'sal', 'Pass the salt, please.'], ['full', 'lleno (satisfecho)', 'No more, thanks. I\'m full.'], ['prefer', 'preferir', 'I prefer rice to potatoes.'],
    ],
    ex: [
      ['Is there ___ milk in the fridge?', 'any', ['some', 'a'], 'Pregunta → any.'],
      ['Would you like ___ more coffee?', 'some', ['any', 'a'], 'Ofrecimiento → some (aunque sea pregunta).'],
      ['There isn\'t ___ bread left.', 'any', ['some', 'no'], 'Negativo → any.'],
      ['I ___ like the chicken, please.', '\'d', ['will', 'am'], 'I\'d like = I would like (cortés).'],
      ['___ you pass the salt, please?', 'Could', ['Do', 'Are'], 'Petición cortés: Could you…?'],
      ['I prefer fish ___ meat.', 'to', ['than', 'that'], 'Prefer A to B.'],
      ['The curry is too ___ for me. My mouth is on fire!', 'spicy', ['sweet', 'boiled'], 'Spicy = picante.'],
      ['No more, thank you. I\'m ___.', 'full', ['hungry', 'empty'], 'Full = satisfecho.'],
    ],
  },
  {
    n: 10, part: 2, title: 'Emergency!', es: '¡Emergencia!', goal: 'Reconocer emergencias y procedimientos. Dar órdenes claras.', use: ['modals'],
    grammar: {
      title: 'Imperativos, must / must not y demostrativos',
      points: [
        'Las órdenes de emergencia son cortas y en imperativo: Raise the alarm! Close the door! Stop the engine!',
        'Must = obligación: You must wear a life jacket. Must not (mustn\'t) = prohibición: You mustn\'t use the lift.',
        'This / these (cerca), that / those (lejos): This hose is damaged. Those doors must be closed.',
        'Secuencia: First…, then…, after that…, finally…',
      ],
      examples: [['Fire in the galley! Raise the alarm and close the fire doors.', '¡Fuego en la cocina! Da la alarma y cierra las puertas cortafuegos.'], ['You mustn\'t open that door.', 'No debes abrir esa puerta.'], ['First stop the ventilation, then use the extinguisher.', 'Primero para la ventilación, luego usa el extintor.']],
    },
    vocab: [
      ['raise the alarm', 'dar la alarma', 'Raise the alarm immediately!'], ['fire', 'incendio', 'Fire in the engine room!'], ['flooding', 'inundación', 'There is flooding in hold 2.'],
      ['collision', 'abordaje, colisión', 'A collision with a fishing boat.'], ['grounding', 'varada', 'Grounding near the reef.'], ['abandon ship', 'abandonar el buque', 'The master orders abandon ship.'],
      ['man overboard', 'hombre al agua', 'Man overboard, port side!'], ['fire doors', 'puertas cortafuegos', 'Close all fire doors.'], ['ventilation', 'ventilación', 'Stop the ventilation.'],
      ['casualty', 'víctima, herido', 'One casualty in the galley.'], ['stretcher', 'camilla', 'Bring the stretcher.'], ['injured', 'herido', 'Is anybody injured?'],
    ],
    ex: [
      ['You ___ smoke near the fuel tanks. It is forbidden.', 'mustn\'t', ['must', 'don\'t must'], 'Prohibición → must not.'],
      ['All crew ___ go to their muster stations when the alarm sounds.', 'must', ['mustn\'t', 'musts'], 'Obligación → must (sin -s).'],
      ['___ doors over there must be closed.', 'Those', ['These', 'This'], 'Lejos y plural → those.'],
      ['___ hose here is damaged. Take another one.', 'This', ['Those', 'These'], 'Cerca y singular → this.'],
      ['Fire in the galley! ___ the alarm!', 'Raise', ['Rise', 'Up'], 'Dar la alarma = raise the alarm.'],
      ['Water is coming into the hold. This is ___.', 'flooding', ['grounding', 'collision'], 'Entrada de agua = flooding.'],
      ['___ stop the ventilation, then fight the fire.', 'First', ['Finally', 'After'], 'Primer paso de una secuencia: First.'],
      ['Someone fell into the sea! Shout: "___!"', 'Man overboard', ['Abandon ship', 'Fire'], 'Persona al agua = man overboard.'],
    ],
  },
  {
    n: 11, part: 2, title: 'Supplies', es: 'Provisiones', goal: 'Revisar provisiones, cantidades, pesos y precios.', use: [],
    grammar: {
      title: 'Contables / incontables · how much / how many',
      points: [
        'Contables (se cuentan): an egg, two boxes, ten bolts → How many…? many, a few.',
        'Incontables: water, rice, oil, paint, information → How much…? much, a little. No llevan -s ni "a".',
        'Para contar incontables: a bottle of water, a bag of rice, a drum of oil, a litre of paint.',
        'Precio: How much is it? It\'s $25. How much are they? They\'re $3 each.',
      ],
      examples: [['How many eggs do we need? — About 300.', '¿Cuántos huevos necesitamos? — Unos 300.'], ['How much lube oil is left? — Only two drums.', '¿Cuánto aceite queda? — Solo dos bidones.'], ['We have a few potatoes but very little rice.', 'Tenemos unas pocas papas pero muy poco arroz.']],
    },
    vocab: [
      ['provisions', 'provisiones (víveres)', 'The provisions arrive tomorrow.'], ['stores', 'pertrechos, almacén', 'Check the engine stores.'], ['spare parts', 'repuestos', 'We need spare parts for the pump.'],
      ['drum', 'bidón', 'Two drums of lube oil.'], ['crate', 'caja (de madera)', 'A crate of apples.'], ['kilo', 'kilo', 'Fifty kilos of rice.'],
      ['litre', 'litro', 'Twenty litres of paint.'], ['order', 'pedido / pedir', 'Send the order to the agent.'], ['container', 'contenedor', 'The containers are on deck.'],
      ['bulk', 'a granel', 'The ship carries grain in bulk.'], ['each', 'cada uno', 'They cost $5 each.'], ['quantity', 'cantidad', 'Check the quantity on the list.'],
    ],
    ex: [
      ['How ___ eggs do we have?', 'many', ['much', 'lot'], 'Eggs se cuentan → how many.'],
      ['How ___ water is in the tank?', 'much', ['many', 'lots'], 'Water es incontable → how much.'],
      ['We need two ___ of lube oil.', 'drums', ['oils', 'drum'], 'Oil es incontable; se cuenta por drums.'],
      ['There is ___ rice left. Only one bag.', 'a little', ['a few', 'many'], 'Incontable y poco → a little.'],
      ['There are ___ apples left. Only five.', 'a few', ['a little', 'much'], 'Contable y pocos → a few.'],
      ['"How much are the gloves?" — "They are $3 ___."', 'each', ['every', 'all'], 'Precio por unidad: each.'],
      ['Can you give me some ___ about the delivery?', 'information', ['informations', 'an information'], 'Information es incontable: sin -s ni "an".'],
      ['The ship carries coal in ___.', 'bulk', ['boxes', 'crates'], 'Carga suelta = in bulk.'],
    ],
  },
  {
    n: 12, part: 2, title: 'A New Vessel', es: 'Un buque nuevo', goal: 'Comparar tamaño, velocidad y edad. Equipos de comunicación y trabajo.', use: [],
    grammar: {
      title: 'Comparativos y superlativos',
      points: [
        'Corto: big → bigger → the biggest · fast → faster → the fastest · new → newer → the newest.',
        'Largo: modern → more modern → the most modern · expensive → more expensive.',
        'Irregulares: good → better → the best · bad → worse → the worst · far → further → the furthest.',
        'Comparar: This ship is longer THAN that one. It is as fast AS the old one. It isn\'t as big as…',
      ],
      examples: [['The new vessel is faster than the old one.', 'El buque nuevo es más rápido que el viejo.'], ['This is the biggest container ship in the company.', 'Este es el portacontenedores más grande de la empresa.'], ['The radar is more modern, but the GPS isn\'t as good as before.', 'El radar es más moderno, pero el GPS no es tan bueno como antes.']],
    },
    vocab: [
      ['length', 'eslora (longitud)', 'Length overall: 300 metres.'], ['breadth / beam', 'manga', 'The breadth is 40 metres.'], ['draught', 'calado', 'Our draught is 12 metres.'],
      ['speed', 'velocidad', 'Service speed: 20 knots.'], ['knot', 'nudo', 'We are making 15 knots.'], ['tonnage', 'tonelaje', 'Gross tonnage: 50,000.'],
      ['built', 'construido', 'The ship was built in 2020.'], ['radar', 'radar', 'Check the radar.'], ['VHF radio', 'radio VHF', 'Call the pilot on the VHF radio.'],
      ['satellite phone', 'teléfono satelital', 'Use the satellite phone in emergencies.'], ['equipped with', 'equipado con', 'The bridge is equipped with ECDIS.'], ['capacity', 'capacidad', 'Capacity: 8,000 containers.'],
    ],
    ex: [
      ['The new ship is ___ than the old one.', 'faster', ['more fast', 'fastest'], 'Adjetivo corto: fast → faster than.'],
      ['This is the ___ modern bridge I have seen.', 'most', ['more', 'much'], 'Superlativo largo: the most modern.'],
      ['Our radar is ___ than the old radar.', 'better', ['gooder', 'best'], 'Good → better (irregular).'],
      ['This vessel is as big ___ her sister ship.', 'as', ['than', 'like'], 'Igualdad: as … as.'],
      ['The ___ of a ship is the depth of the hull under the water.', 'draught', ['breadth', 'length'], 'Calado = draught.'],
      ['The weather today is ___ than yesterday. Very bad!', 'worse', ['badder', 'worst'], 'Bad → worse.'],
      ['Speed at sea is measured in ___.', 'knots', ['kilometres', 'miles per hour'], 'Nudos = knots.'],
      ['It is the ___ ship in the fleet: 400 metres long.', 'longest', ['longer', 'most long'], 'Superlativo corto: the longest.'],
    ],
  },
  {
    n: 13, part: 2, title: 'Visitors', es: 'Visitas', goal: 'Describir personas: aspecto físico, ropa y carácter.', use: [],
    grammar: {
      title: 'What does he look like? vs What is he like?',
      points: [
        'What does she look like? = aspecto físico → She\'s tall, with short dark hair.',
        'What is she like? = carácter → She\'s friendly and very patient.',
        'Orden de adjetivos: opinión, tamaño, edad, color: a nice tall young man; long black hair.',
        'Ropa: He is wearing a blue uniform and a white helmet.',
      ],
      examples: [['The superintendent is tall and he has a grey beard.', 'El superintendente es alto y tiene barba gris.'], ['What is the new captain like? — He\'s strict but fair.', '¿Cómo es el nuevo capitán? — Estricto pero justo.'], ['The agent is wearing a dark suit.', 'El agente lleva un traje oscuro.']],
    },
    vocab: [
      ['tall', 'alto', 'The inspector is very tall.'], ['short', 'bajo / corto', 'He has short hair.'], ['slim', 'delgado', 'She is slim.'],
      ['beard', 'barba', 'He has a grey beard.'], ['moustache', 'bigote', 'The agent has a moustache.'], ['bald', 'calvo', 'The chief is bald.'],
      ['friendly', 'amable', 'The pilot is very friendly.'], ['strict', 'estricto', 'The master is strict.'], ['patient', 'paciente', 'A good teacher is patient.'],
      ['superintendent', 'superintendente', 'The superintendent visits the ship in port.'], ['inspector', 'inspector', 'The inspector checks the certificates.'], ['wearing', 'llevando (ropa)', 'He is wearing a uniform.'],
    ],
    ex: [
      ['What does the inspector ___ like? — He\'s tall and bald.', 'look', ['be', 'is'], 'Aspecto físico: What does he look like?'],
      ['What ___ the new cook like? — He\'s very friendly.', 'is', ['does', 'looks'], 'Carácter: What is he like?'],
      ['She has ___ hair.', 'long black', ['black long', 'long blacks'], 'Tamaño antes que color: long black hair.'],
      ['He is ___ a blue boiler suit today.', 'wearing', ['carrying on', 'dressing'], 'Llevar ropa puesta = wear.'],
      ['He never gets angry. He is very ___.', 'patient', ['strict', 'bald'], 'Paciente = patient.'],
      ['He has no hair. He is ___.', 'bald', ['blond', 'short'], 'Sin pelo = bald.'],
      ['The agent ___ a moustache.', 'has', ['is', 'wears on'], 'Have a beard/moustache.'],
      ['The ___ from the company checks the ship\'s condition.', 'superintendent', ['steward', 'wiper'], 'Superintendent = representante técnico de la naviera.'],
    ],
  },
  {
    n: 14, part: 2, title: 'Weather', es: 'El tiempo', goal: 'Describir el tiempo actual y el pronóstico. Puntos cardinales y vientos.', use: ['going-to'],
    grammar: {
      title: 'Going to para predicciones · el tiempo y la rosa de los vientos',
      points: [
        'Going to con evidencia: Look at those clouds. It\'s going to rain.',
        'El viento se nombra por DE DÓNDE viene: a north wind / northerly wind viene del norte.',
        'Puntos: N, NE (north-east), E, SE, S, SW, W, NW. Increasing / decreasing = aumentando / disminuyendo.',
        'Escala Beaufort: force 0 calma… force 8 gale (temporal)… force 12 hurricane.',
      ],
      examples: [['Wind north-westerly, force 6, increasing 7 later.', 'Viento del noroeste, fuerza 6, aumentando a 7 más tarde.'], ['Visibility is going to be poor tonight.', 'La visibilidad va a ser mala esta noche.'], ['It\'s foggy and the sea is rough.', 'Hay niebla y el mar está agitado.']],
    },
    vocab: [
      ['forecast', 'pronóstico', 'Check the weather forecast.'], ['gale', 'temporal', 'A gale is coming.'], ['fog', 'niebla', 'Thick fog in the channel.'],
      ['visibility', 'visibilidad', 'Visibility is poor.'], ['swell', 'mar de fondo', 'Heavy swell from the west.'], ['rough', 'agitado', 'The sea is rough.'],
      ['calm', 'en calma', 'A calm sea today.'], ['increasing', 'aumentando', 'Wind increasing to force 8.'], ['decreasing', 'disminuyendo', 'Wind decreasing later.'],
      ['north-easterly', 'del noreste', 'A north-easterly wind.'], ['showers', 'chubascos', 'Showers in the afternoon.'], ['season', 'estación', 'The rainy season starts in June.'],
    ],
    ex: [
      ['Look at those black clouds! It ___ rain.', 'is going to', ['goes to', 'will going to'], 'Predicción con evidencia → going to.'],
      ['A westerly wind comes ___ the west.', 'from', ['to', 'towards'], 'El nombre del viento indica de dónde viene.'],
      ['Force 8 on the Beaufort scale is a ___.', 'gale', ['calm', 'breeze'], 'Fuerza 8 = gale (temporal).'],
      ['We can\'t see far because of the ___.', 'fog', ['swell', 'gale'], 'Niebla = fog.'],
      ['The wind is getting stronger. It is ___.', 'increasing', ['decreasing', 'calm'], 'Más fuerte = increasing.'],
      ['NE means ___.', 'north-east', ['north-west', 'near east'], 'NE = north-east.'],
      ['The ___ says rain tomorrow.', 'forecast', ['season', 'swell'], 'Pronóstico = forecast.'],
      ['We ___ arrive late because of the storm.', 'are going to', ['go to', 'going'], 'Predicción: are going to + verbo.'],
    ],
  },
  // ---------------- PARTE 3 ----------------
  {
    n: 15, part: 3, title: 'Past Voyages', es: 'Viajes pasados', goal: 'Contar hechos pasados y entradas del cuaderno de bitácora.', use: ['past-simple'],
    grammar: {
      title: 'Past simple afirmativo (regulares e irregulares)',
      points: [
        'Regulares + -ed: sail → sailed, arrive → arrived, stop → stopped, carry → carried.',
        'Irregulares hay que memorizarlos: go → went, leave → left, take → took, see → saw, have → had.',
        'Pronunciación de -ed: /t/ (worked), /d/ (sailed), /ɪd/ (loaded, waited).',
        'Marcadores: yesterday, last week, in 2019, two days ago.',
      ],
      examples: [['We left Santos on 3 May and arrived in Lagos ten days later.', 'Salimos de Santos el 3 de mayo y llegamos a Lagos diez días después.'], ['We loaded 2,000 tonnes of steel.', 'Cargamos 2.000 toneladas de acero.'], ['The pilot boarded at 0600.', 'El práctico embarcó a las 06:00.']],
    },
    vocab: [
      ['voyage', 'viaje (por mar)', 'The voyage took 20 days.'], ['sail', 'navegar, zarpar', 'We sailed at midnight.'], ['depart', 'salir', 'We departed from Houston.'],
      ['arrive', 'llegar', 'We arrived in port at dawn.'], ['call at', 'hacer escala en', 'We called at Panama.'], ['logbook', 'cuaderno de bitácora', 'Write it in the logbook.'],
      ['anchored', 'fondeado', 'We anchored outside the port.'], ['berthed', 'atracado', 'The ship berthed at 1400.'], ['discharged', 'descargado', 'We discharged the cargo in two days.'],
      ['ago', 'hace (tiempo)', 'We left port three days ago.'], ['passage', 'travesía', 'A rough passage across the Atlantic.'], ['crossed', 'cruzó', 'We crossed the equator.'],
    ],
    ex: [
      ['We ___ Rotterdam last Monday.', 'left', ['leaved', 'leave'], 'Leave es irregular: left.'],
      ['The ship ___ in Durban two days ago.', 'arrived', ['arrive', 'arrives'], '"Two days ago" → pasado: arrived.'],
      ['We ___ 3,000 containers in Singapore.', 'loaded', ['load', 'loading'], 'Regular: load → loaded.'],
      ['The pilot ___ the ship to the berth.', 'took', ['taked', 'take'], 'Take → took (irregular).'],
      ['The engine ___ for two hours.', 'stopped', ['stoped', 'stop'], 'Stop → stopped (se duplica la p).'],
      ['We ___ the equator on 5 June.', 'crossed', ['cross', 'crossing'], 'Regular: cross → crossed.'],
      ['In "waited" the -ed sounds like ___.', '/ɪd/', ['/t/', '/d/'], 'Tras t o d, -ed se pronuncia /ɪd/.'],
      ['We ___ a whale near the coast!', 'saw', ['seed', 'seen'], 'See → saw (pasado); seen es participio.'],
    ],
  },
  {
    n: 16, part: 3, title: 'Incidents At Sea', es: 'Incidentes en el mar', goal: 'Preguntar y dar detalles de hechos pasados. Datos y estadísticas.', use: ['past-simple'],
    grammar: {
      title: 'Past simple: preguntas y negativos',
      points: [
        'Pregunta: Did + sujeto + verbo base: Did the alarm sound? When did it happen? What did you see?',
        'Negativo: didn\'t + verbo base: The pump didn\'t start. (NO "didn\'t started").',
        'Respuestas cortas: Yes, it did. / No, it didn\'t.',
        'Was/were para estados: Was anybody injured? There were three ships.',
      ],
      examples: [['When did the collision happen? — At 0315.', '¿Cuándo ocurrió el abordaje? — A las 03:15.'], ['The lookout didn\'t see the other vessel.', 'El vigía no vio el otro buque.'], ['Was the visibility good? — No, it wasn\'t.', '¿Era buena la visibilidad? — No.']],
    },
    vocab: [
      ['incident', 'incidente', 'Report the incident to the master.'], ['accident', 'accidente', 'The accident happened at night.'], ['happen', 'ocurrir', 'What happened?'],
      ['sink', 'hundirse', 'The fishing boat sank.'], ['run aground', 'encallar', 'The tanker ran aground.'], ['capsize', 'zozobrar', 'The small boat capsized.'],
      ['damage', 'daño', 'There was damage to the bow.'], ['rescue', 'rescatar', 'The crew was rescued.'], ['survivor', 'sobreviviente', 'There were two survivors.'],
      ['cause', 'causa', 'The cause was human error.'], ['percentage', 'porcentaje', 'A high percentage of accidents.'], ['statistics', 'estadísticas', 'The statistics show fewer accidents.'],
    ],
    ex: [
      ['___ the alarm sound? — Yes, it did.', 'Did', ['Was', 'Does'], 'Pregunta en pasado: Did + verbo base.'],
      ['When ___ the fire start?', 'did', ['was', 'does'], 'When did… + verbo base.'],
      ['The generator ___ start this morning.', 'didn\'t', ['wasn\'t', 'don\'t'], 'Negativo pasado: didn\'t + verbo.'],
      ['Did you see the other ship? — No, I didn\'t ___ it.', 'see', ['saw', 'seen'], 'Después de didn\'t → verbo base.'],
      ['___ anybody injured? — No, nobody.', 'Was', ['Did', 'Were'], 'Anybody es singular → was.'],
      ['The tanker ___ aground near the reef.', 'ran', ['runned', 'run'], 'Run → ran.'],
      ['The fishing boat ___ in ten minutes.', 'sank', ['sinked', 'sunk'], 'Sink → sank → sunk.'],
      ['Helicopters ___ all the crew.', 'rescued', ['rescue', 'rescuing'], 'Regular: rescue → rescued.'],
    ],
  },
  {
    n: 17, part: 3, title: 'Personal Injuries', es: 'Lesiones personales', goal: 'Partes del cuerpo, lesiones, causas y prevención.', use: ['past-simple'],
    grammar: {
      title: 'Conectores básicos: and, but, because, so',
      points: [
        'and = suma: He cut his hand and went to the hospital.',
        'but = contraste: He was wearing gloves but he burnt his finger.',
        'because = causa: He slipped because the floor was oily.',
        'so = resultado: The floor was oily, so he slipped.',
      ],
      examples: [['She hurt her back because she lifted a heavy box.', 'Se lastimó la espalda porque levantó una caja pesada.'], ['He wasn\'t wearing goggles, so he injured his eye.', 'No llevaba gafas, así que se lesionó el ojo.'], ['I twisted my ankle but I finished my watch.', 'Me torcí el tobillo pero terminé mi guardia.']],
    },
    vocab: [
      ['injury', 'lesión', 'Report every injury.'], ['cut', 'cortar / corte', 'He cut his finger.'], ['burn', 'quemar / quemadura', 'A burn from hot oil.'],
      ['slip', 'resbalar', 'Be careful, you can slip.'], ['trip', 'tropezar', 'He tripped over a hose.'], ['sprain / twist', 'torcer (esguince)', 'I twisted my ankle.'],
      ['bleed', 'sangrar', 'His hand is bleeding.'], ['goggles', 'gafas protectoras', 'Wear goggles when you grind.'], ['ankle', 'tobillo', 'My ankle is swollen.'],
      ['wrist', 'muñeca', 'He broke his wrist.'], ['back', 'espalda', 'Lift with your legs, not your back.'], ['bandage', 'venda', 'Put a bandage on the cut.'],
    ],
    ex: [
      ['He slipped ___ the floor was wet.', 'because', ['so', 'but'], 'Causa → because.'],
      ['The floor was wet, ___ he slipped.', 'so', ['because', 'and so that'], 'Resultado → so.'],
      ['He was wearing gloves ___ he burnt his hand.', 'but', ['so', 'because'], 'Contraste → but.'],
      ['Wear ___ when you use the grinder to protect your eyes.', 'goggles', ['gloves', 'ear muffs'], 'Ojos → goggles.'],
      ['He fell over a hose. He ___.', 'tripped', ['slipped', 'cut'], 'Tropezar con algo = trip.'],
      ['The joint between your foot and leg is your ___.', 'ankle', ['wrist', 'elbow'], 'Tobillo = ankle.'],
      ['His finger is ___. Get a bandage!', 'bleeding', ['burning', 'twisting'], 'Sangrar = bleed.'],
      ['She ___ her back when she lifted the box.', 'hurt', ['hurted', 'hurts'], 'Hurt es irregular: hurt-hurt-hurt.'],
    ],
  },
  {
    n: 18, part: 3, title: 'Have You Checked The Machines?', es: '¿Has revisado las máquinas?', goal: 'Confirmar tareas terminadas y procedimientos de mantenimiento.', use: ['present-perfect'],
    grammar: {
      title: 'Present perfect (have/has + participio)',
      points: [
        'Para tareas terminadas sin decir cuándo: I have checked the oil. Have you cleaned the filter?',
        'already (ya, afirmativo), yet (ya/todavía, preguntas y negativos), just (acabar de): I\'ve just finished. Have you finished yet? I haven\'t started yet.',
        'Participios: checked, cleaned, changed (regulares); done, taken, written, seen, put (irregulares).',
        'Si dices CUÁNDO (yesterday, at 10), usa past simple: I checked it yesterday.',
      ],
      examples: [['Have you tested the emergency generator? — Yes, I\'ve already tested it.', '¿Has probado el generador de emergencia? — Sí, ya lo probé.'], ['We haven\'t changed the filters yet.', 'Todavía no hemos cambiado los filtros.'], ['The chief has just signed the permit.', 'El jefe acaba de firmar el permiso.']],
    },
    vocab: [
      ['check', 'revisar', 'Have you checked the levels?'], ['test', 'probar', 'Test the alarm weekly.'], ['replace', 'reemplazar', 'We have replaced the gasket.'],
      ['filter', 'filtro', 'Clean the fuel filter.'], ['gasket', 'junta', 'The gasket is leaking.'], ['valve', 'válvula', 'Open the valve slowly.'],
      ['pressure', 'presión', 'The pressure is normal.'], ['temperature', 'temperatura', 'The temperature is too high.'], ['checklist', 'lista de comprobación', 'Complete the checklist.'],
      ['overhaul', 'revisión general', 'The pump needs an overhaul.'], ['already', 'ya', 'I have already done it.'], ['yet', 'todavía / ya (pregunta)', 'Have you finished yet?'],
    ],
    ex: [
      ['___ you checked the oil level?', 'Have', ['Did have', 'Has'], 'Present perfect con you: Have you + participio.'],
      ['I have ___ the filter. It\'s clean now.', 'cleaned', ['clean', 'cleaning'], 'Have + participio (cleaned).'],
      ['He ___ already tested the alarm.', 'has', ['have', 'is'], 'He/she → has.'],
      ['We haven\'t replaced the gasket ___.', 'yet', ['already', 'just'], 'Negativo → yet al final.'],
      ['I\'ve ___ finished. Two minutes ago!', 'just', ['yet', 'ever'], 'Acabar de = just.'],
      ['Have you ___ the report? (write)', 'written', ['wrote', 'writed'], 'Write → wrote → written.'],
      ['I ___ the valve yesterday.', 'checked', ['have checked', 'has checked'], '"Yesterday" (cuándo) → past simple.'],
      ['Has the chief ___ the permit? (sign)', 'signed', ['sign', 'signing'], 'Has + participio: signed.'],
    ],
  },
  {
    n: 19, part: 3, title: 'Send A Telex', es: 'Envía un télex', goal: 'Leer y escribir mensajes abreviados (télex, correo corto) y pedir/dar consejo.', use: ['modals'],
    grammar: {
      title: 'Mensajes abreviados: palabras de contenido vs palabras de estructura',
      points: [
        'En un mensaje corto se quitan las palabras de estructura (the, a, is, are, will, of) y se dejan las de contenido: SHIP ARRIVING 1400 TOMORROW.',
        'Abreviaturas comunes: ETA (hora estimada de llegada), ETD (de salida), ASAP (lo antes posible), PLS (please), TKS (thanks), RGDS (regards), ABT (about), INFO, REF, ATTN.',
        'Consejo: You should… / You\'d better… / Why don\'t you…? · Pedir consejo: What should I do?',
      ],
      examples: [['ETA SINGAPORE 0600 LT 14 MAY. PLS ARRANGE PILOT. RGDS MASTER', 'Llegada estimada a Singapur 06:00 hora local 14 de mayo. Por favor coordine práctico. Saludos, Capitán.'], ['You should inform the agent as soon as possible.', 'Deberías informar al agente lo antes posible.'], ['Why don\'t you send an email?', '¿Por qué no envías un correo?']],
    },
    vocab: [
      ['ETA', 'hora estimada de llegada', 'Our ETA is 1800 LT.'], ['ETD', 'hora estimada de salida', 'ETD Monday 0900.'], ['ASAP', 'lo antes posible', 'Send spare parts ASAP.'],
      ['PLS', 'por favor', 'PLS confirm.'], ['RGDS', 'saludos', 'RGDS, Chief Engineer.'], ['ATTN', 'a la atención de', 'ATTN: Technical Department.'],
      ['LT', 'hora local', 'ETA 1400 LT.'], ['REF', 'referencia', 'REF your message of 3 May.'], ['agent', 'agente (consignatario)', 'The agent arranges the pilot.'],
      ['confirm', 'confirmar', 'Please confirm receipt.'], ['advise', 'aconsejar / informar', 'Please advise your ETA.'], ['should', 'debería', 'You should call the agent.'],
    ],
    ex: [
      ['"ETA" means ___.', 'estimated time of arrival', ['exact time of arrival', 'end of transmission'], 'ETA = Estimated Time of Arrival.'],
      ['"Send parts ASAP" means send them ___.', 'as soon as possible', ['after six p.m.', 'at the same price'], 'ASAP = as soon as possible.'],
      ['Short message for "The ship will arrive at 1400 tomorrow": ___', 'SHIP ARRIVING 1400 TOMORROW', ['THE SHIP WILL', 'ARRIVE THE 1400'], 'Se quitan las palabras de estructura (the, will) y se dejan las de contenido.'],
      ['You ___ tell the master about the problem.', 'should', ['should to', 'shoulds'], 'Should + verbo base (sin "to").'],
      ['"RGDS" at the end of a message means ___.', 'regards', ['regulations', 'records'], 'RGDS = regards (saludos).'],
      ['"ATTN Chief Engineer" means the message is ___.', 'for the attention of the chief engineer', ['from the chief engineer', 'about the chief engineer\'s holiday'], 'ATTN = a la atención de.'],
      ['"___ don\'t you call the agent?" (consejo)', 'Why', ['What', 'How'], 'Why don\'t you…? = ¿Por qué no…?'],
      ['"LT" in "ETA 0800 LT" means ___.', 'local time', ['last time', 'light'], 'LT = local time (hora local).'],
    ],
  },
  {
    n: 20, part: 3, title: 'The Right Message', es: 'El mensaje correcto', goal: 'Acciones en curso en el pasado y transmitir lo que otro dijo.', use: ['past-continuous', 'past-simple'],
    grammar: {
      title: 'Past continuous vs past simple · estilo indirecto',
      points: [
        'Past continuous (was/were + -ing) = acción en curso: At 2 a.m. I was keeping watch.',
        'Acción larga interrumpida por una corta: I was checking the pump WHEN the alarm sounded.',
        'While + acción larga: While we were mooring, a line broke.',
        'Estilo indirecto: "I am tired" → He said (that) he WAS tired. "We will arrive at 6" → She said they WOULD arrive at 6.',
      ],
      examples: [['I was sleeping when the general alarm rang.', 'Estaba durmiendo cuando sonó la alarma general.'], ['While the crew were loading, it started to rain.', 'Mientras la tripulación cargaba, empezó a llover.'], ['The pilot said that the tugs were late.', 'El práctico dijo que los remolcadores llegaban tarde.']],
    },
    vocab: [
      ['message', 'mensaje', 'Did you get the message?'], ['pass on', 'transmitir', 'Please pass on the message to the chief.'], ['say', 'decir', 'He said he was busy.'],
      ['tell', 'decirle (a alguien)', 'She told me the ETA.'], ['report', 'informar', 'Report to the bridge.'], ['misunderstanding', 'malentendido', 'There was a misunderstanding.'],
      ['while', 'mientras', 'While I was working, the phone rang.'], ['when', 'cuando', 'When the alarm rang, I ran.'], ['note down', 'anotar', 'Note down the time.'],
      ['handover', 'relevo (de guardia)', 'Explain everything at handover.'], ['instruction', 'instrucción', 'Follow the instructions.'], ['repeat back', 'repetir para confirmar', 'Repeat back the order.'],
    ],
    ex: [
      ['I ___ the pump when the alarm sounded.', 'was checking', ['checked', 'am checking'], 'Acción larga interrumpida → past continuous.'],
      ['While we ___ , a mooring line broke.', 'were mooring', ['moored', 'are mooring'], 'While + past continuous.'],
      ['They were loading cargo when it ___ to rain.', 'started', ['was starting', 'starts'], 'La acción corta que interrumpe → past simple.'],
      ['"I am tired." → He said he ___ tired.', 'was', ['is', 'were'], 'En estilo indirecto am/is → was.'],
      ['"We will arrive at six." → She said they ___ arrive at six.', 'would', ['will', 'are'], 'Will → would.'],
      ['He ___ me that the ship was late.', 'told', ['said', 'say'], 'Tell + persona (told me); say sin persona.'],
      ['At 0300 the second officer ___ on the bridge.', 'was working', ['were working', 'is working'], 'He/she → was + -ing.'],
      ['Please ___ the message to the chief engineer.', 'pass on', ['pass by', 'pass over'], 'Transmitir un mensaje = pass on.'],
    ],
  },
  {
    n: 21, part: 3, title: 'My Next Voyage', es: 'Mi próximo viaje', goal: 'Planes y horarios futuros, predicciones.', use: ['going-to', 'future-will'],
    grammar: {
      title: 'Going to vs will · expresiones de tiempo',
      points: [
        'Going to = plan ya decidido: I\'m going to sign off in June.',
        'Will = decisión en el momento, promesa o predicción sin evidencia: I\'ll help you. I think it will be a long voyage.',
        'Horarios oficiales con present simple: The ship sails at 2200.',
        'Tiempo: tomorrow, next week, in two days, the day after tomorrow, soon, by Friday.',
      ],
      examples: [['After this contract I\'m going to study for my licence.', 'Después de este contrato voy a estudiar para mi título.'], ['The phone is ringing. — I\'ll answer it.', 'Está sonando el teléfono. — Yo contesto.'], ['We sail the day after tomorrow at 0600.', 'Zarpamos pasado mañana a las 06:00.']],
    },
    vocab: [
      ['sign on', 'embarcar (enrolarse)', 'I sign on in Manila.'], ['sign off', 'desembarcar (terminar contrato)', 'He signs off next week.'], ['contract', 'contrato', 'My contract is six months.'],
      ['relief', 'relevo', 'My relief arrives tomorrow.'], ['schedule', 'horario, itinerario', 'Check the port schedule.'], ['next port', 'próximo puerto', 'Our next port is Callao.'],
      ['the day after tomorrow', 'pasado mañana', 'We sail the day after tomorrow.'], ['by Friday', 'para el viernes', 'Finish the report by Friday.'], ['plan', 'plan, planear', 'What are your plans?'],
      ['predict', 'predecir', 'Nobody can predict the weather exactly.'], ['soon', 'pronto', 'We will arrive soon.'], ['leave', 'permiso, vacaciones', 'I\'m going home on leave.'],
    ],
    ex: [
      ['I have decided: I ___ study for my licence after this contract.', 'am going to', ['will', 'go to'], 'Plan ya decidido → going to.'],
      ['"The phone is ringing!" — "I ___ answer it."', '\'ll', ['am going to', 'go'], 'Decisión en el momento → will.'],
      ['I think the voyage ___ be long.', 'will', ['is going', 'goes'], 'Opinión/predicción con "I think" → will.'],
      ['The ship ___ at 2200 tonight according to the schedule.', 'sails', ['is sail', 'sailing'], 'Horario oficial → present simple.'],
      ['My ___ arrives tomorrow, so I can go home.', 'relief', ['contract', 'schedule'], 'La persona que te reemplaza = relief.'],
      ['He ___ off next week in Hamburg.', 'is going to sign', ['will to sign', 'signs to'], 'Plan: is going to sign off.'],
      ['Finish the checklist ___ Friday, please.', 'by', ['until', 'in'], 'Fecha límite = by.'],
      ['Two days from today is ___.', 'the day after tomorrow', ['the day before yesterday', 'next tomorrow'], 'Pasado mañana = the day after tomorrow.'],
    ],
  },
];

// ---------- Lecturas del examen (originales) ----------
export const MARLINS_READINGS = [
  {
    id: 'mk-r1', title: 'Logbook entry',
    text: '0600 Pilot on board. 0618 Tugs fast fore and aft. 0645 First line ashore. 0712 All fast, berth 7. Engine finished with. 0730 Agent and port officials on board. Weather: wind SW force 3, visibility good. Remarks: slight damage to port side rail during berthing, reported to master.',
    questions: [
      ['What time was the ship all fast?', '0712', ['0645', '0618'], '"0712 All fast, berth 7".'],
      ['Where was the damage?', 'On the port side rail', ['On the starboard bow', 'On the funnel'], '"slight damage to port side rail".'],
      ['How was the visibility?', 'Good', ['Poor', 'Moderate'], '"visibility good".'],
    ],
  },
  {
    id: 'mk-r2', title: 'Notice on the mess room door',
    text: 'ATTENTION ALL CREW. A boat drill and a fire drill will take place on Saturday at 1000. All crew must attend except the watchkeepers on the bridge and in the engine control room. Bring your life jacket and immersion suit. Smoking is not permitted on the open deck during cargo operations. Any questions: contact the chief officer.',
    questions: [
      ['Who does NOT have to attend the drills?', 'The watchkeepers on duty', ['The cooks', 'The officers'], '"except the watchkeepers on the bridge and in the engine control room".'],
      ['What must crew bring?', 'Life jacket and immersion suit', ['Helmet and gloves', 'Their seaman\'s book'], '"Bring your life jacket and immersion suit."'],
      ['When is smoking forbidden on the open deck?', 'During cargo operations', ['After 2200', 'On Saturdays'], '"not permitted on the open deck during cargo operations".'],
    ],
  },
  {
    id: 'mk-r3', title: 'Message from the agent',
    text: 'ATTN MASTER. REF YR MSG 12 MAY. BERTH NOT AVAILABLE UNTIL 15 MAY DUE TO CONGESTION. PLS PROCEED TO ANCHORAGE B AND ADVISE ETA. FRESH WATER AND PROVISIONS CAN BE DELIVERED AT ANCHOR. CREW CHANGE CONFIRMED FOR 16 MAY. RGDS PORT AGENT',
    questions: [
      ['Why is the berth not available?', 'Because the port is congested', ['Because of bad weather', 'Because of a strike'], '"DUE TO CONGESTION" = por congestión.'],
      ['What must the master do?', 'Go to anchorage B and send the ETA', ['Wait for the pilot', 'Return to the last port'], '"PROCEED TO ANCHORAGE B AND ADVISE ETA".'],
      ['When is the crew change?', '16 May', ['12 May', '15 May'], '"CREW CHANGE CONFIRMED FOR 16 MAY".'],
    ],
  },
];

// ---------- Ensayos con tema y número de palabras (usan el corrector de Ensayos) ----------
export const MARLINS_ESSAYS = [
  { id: 'mk-e1', track: 'marlins', level: 'A1', part: 1, title: 'Personal information form', es: 'Preséntate como si llenaras tu ficha para una naviera: nombre, nacionalidad, rango, familia y qué haces en tu tiempo libre.',
    ideas: ['My name is… I am (nationality).', 'I am a/an (rank). I have … years of experience.', 'In my free time I enjoy + -ing.'], use: ['present-simple'], vocab: ['nationality', 'rank', 'married', 'vessel', 'enjoy', 'experience', 'family', 'usually'] },
  { id: 'mk-e2', track: 'marlins', level: 'A2', part: 1, title: 'My vessel and my day', es: 'Describe tu barco (lugares y dónde están) y un día normal de trabajo con horas en formato de 24 horas.',
    ideas: ['There is / there are… on board.', 'The engine room is below…, the bridge is above…', 'I start my watch at 0800 and…'], use: ['present-simple'], vocab: ['there are', 'deck', 'next to', 'watch', 'muster station', 'life jacket', 'galley', 'usually'] },
  { id: 'mk-e3', track: 'marlins', level: 'A2', part: 2, title: 'A fire drill', es: 'Explica paso a paso qué hace la tripulación en un simulacro de incendio: órdenes, obligaciones y prohibiciones.',
    ideas: ['First…, then…, after that…, finally…', 'Everyone must… / You mustn\'t…', 'Órdenes en imperativo: Close the fire doors!'], use: ['present-simple', 'modals'], vocab: ['alarm', 'must', 'mustn\'t', 'first', 'then', 'fire doors', 'extinguisher', 'finally'] },
  { id: 'mk-e4', track: 'marlins', level: 'B1', part: 2, title: 'Comparing two ships', es: 'Compara dos barcos en los que trabajaste o conoces: tamaño, velocidad, equipos, cabinas y comida. ¿Cuál prefieres y por qué?',
    ideas: ['The … is bigger / more modern than…', 'The best thing about… was…', 'I prefer… because…'], use: ['present-simple', 'past-simple'], vocab: ['bigger', 'faster', 'more modern', 'the best', 'equipment', 'than', 'prefer', 'however'] },
  { id: 'mk-e5', track: 'marlins', level: 'B1', part: 3, title: 'Incident report', es: 'Escribe un informe de un incidente o lesión a bordo: qué pasaba, qué ocurrió, la causa, qué hicieron y cómo evitarlo.',
    ideas: ['At 0300 I was… when…', 'The cause was… because…', 'In future we should…'], use: ['past-simple', 'past-continuous'], vocab: ['was working', 'when', 'because', 'so', 'injured', 'reported', 'should', 'cause'] },
  { id: 'mk-e6', track: 'marlins', level: 'B1', part: 3, title: 'Maintenance and next voyage', es: 'Cuenta qué tareas de mantenimiento ya has hecho esta semana y cuáles no, y describe tus planes para el próximo viaje o contrato.',
    ideas: ['I have already… / I haven\'t… yet.', 'Next month I am going to…', 'I think it will…'], use: ['present-perfect', 'going-to', 'future-will'], vocab: ['already', 'yet', 'have checked', 'replaced', 'going to', 'contract', 'sign off', 'will'] },
];

// Examen final: cuántas preguntas por sección y tiempo.
export const MARLINS_FINAL = { grammar: 20, vocab: 15, listening: 10, numbers: 10, readingTexts: 3, minutes: 60, pass: 70 };
