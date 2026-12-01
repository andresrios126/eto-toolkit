// Curso de canto avanzado: unidades, lecciones y preguntas.
// practice.ex = id de una vocalización de js/data/exercises.js.

export const UNITS = [
  {
    id: 'u1', icon: '🌬️', title: 'Respiración y apoyo',
    lessons: [
      {
        id: 'apoyo', title: 'Appoggio: el equilibrio de fuerzas',
        body: [
          'En el canto avanzado "apoyar" no es empujar. El appoggio de la escuela italiana es un equilibrio entre los músculos que inspiran (diafragma, intercostales externos) y los que espiran (abdominales, intercostales internos). Al cantar, la musculatura inspiratoria sigue activa y frena la salida del aire, así la presión bajo las cuerdas vocales (presión subglótica) se mantiene estable y justa.',
          'Las costillas se quedan abiertas durante la frase, el esternón queda alto sin rigidez y la pared abdominal entra de forma lenta y gradual. Si las costillas se desploman al empezar, el aire sale de golpe y la laringe tiene que compensar apretando.',
          'Más presión no es mejor: la presión subglótica sube de forma natural con el tono y con la intensidad. El objetivo es dar exactamente la necesaria para cada nota, sin exceso que obligue a la glotis a resistir.',
        ],
        keys: [
          'Apoyo = lucha equilibrada entre inspiración y espiración (lutta vocale).',
          'Costillas abiertas y estables; abdomen que entra poco a poco.',
          'La presión subglótica debe ajustarse al tono y la dinámica, no maximizarse.',
          'Señal de mal apoyo: laringe que sube y cuello tenso para "sostener" la nota.',
        ],
        practice: { ex: 'messa', text: 'Nota larga en messa di voce: mantén las costillas abiertas mientras haces el crescendo y el decrescendo.' },
        quiz: [
          { q: '¿Qué describe mejor el appoggio?', o: ['Empujar el abdomen hacia afuera con fuerza', 'Un equilibrio entre la musculatura inspiratoria y la espiratoria', 'Llenar los pulmones al máximo antes de cada frase', 'Cerrar la glotis con fuerza para no perder aire'], a: 1 },
          { q: 'Durante una frase larga, las costillas deberían…', o: ['Cerrarse al empezar', 'Mantenerse abiertas el mayor tiempo posible', 'Moverse con cada nota', 'Subir junto con los hombros'], a: 1 },
          { q: 'La presión subglótica ideal…', o: ['Es siempre la máxima posible', 'Es siempre igual', 'Se ajusta al tono y a la intensidad', 'No influye en la voz'], a: 2 },
          { q: '¿Qué indica con frecuencia un apoyo deficiente?', o: ['La laringe sube y el cuello se tensa', 'El vibrato es de 6 Hz', 'Las vocales son claras', 'La frase termina con aire'], a: 0 },
        ],
      },
      {
        id: 'ataque', title: 'El ataque (onset) del sonido',
        body: [
          'El ataque es cómo empieza la vibración de las cuerdas vocales. Hay tres tipos: el ataque glótico (duro), en el que las cuerdas se cierran antes de que llegue el aire y se abren con un pequeño golpe; el ataque aspirado (soplado), en el que el aire pasa antes de que se cierren, con una "h" previa; y el ataque coordinado (equilibrado), en el que el cierre y el flujo de aire llegan a la vez.',
          'El ataque coordinado es la base del canto sano: produce un sonido limpio desde el primer instante sin golpear la mucosa. El glótico repetido y fuerte puede irritar las cuerdas; el aspirado constante desperdicia aire y debilita el cierre.',
          'Los tres son recursos estilísticos válidos usados con intención: el glótico suave para dar énfasis en pop o en palabras que empiezan con vocal en alemán; el aspirado para un color íntimo o como herramienta de rehabilitación de voces apretadas.',
        ],
        keys: [
          'Glótico: cierre antes del aire. Aspirado: aire antes del cierre. Coordinado: a la vez.',
          'El ataque coordinado es el punto de partida sano.',
          'Ejercicio clásico: alternar "ha" aspirado y "a" glótico hasta encontrar el punto medio.',
          'Usa los ataques extremos como color, no como hábito.',
        ],
        practice: { ex: 'octavas', text: 'Octavas en staccato: cada nota empieza con un ataque coordinado, limpio y sin "h".' },
        quiz: [
          { q: 'En el ataque aspirado…', o: ['Las cuerdas se cierran antes de que llegue el aire', 'El aire pasa antes de que las cuerdas se cierren', 'Cierre y aire llegan a la vez', 'No hay vibración'], a: 1 },
          { q: '¿Qué ataque es la base del canto sano?', o: ['Glótico fuerte', 'Aspirado', 'Coordinado', 'Fry'], a: 2 },
          { q: 'El ataque glótico fuerte y repetido…', o: ['Puede irritar la mucosa de las cuerdas', 'Mejora la resonancia', 'Ahorra aire sin riesgos', 'Es imposible en vocales'], a: 0 },
          { q: 'Un ejercicio para encontrar el ataque coordinado es…', o: ['Gritar la vocal', 'Alternar "ha" y "a" glótico y buscar el punto medio', 'Cantar con la boca cerrada siempre', 'Inspirar por la boca muy rápido'], a: 1 },
        ],
      },
      {
        id: 'sovt', title: 'Ejercicios de tracto vocal semiocluido (SOVT)',
        body: [
          'Los ejercicios SOVT (Semi-Occluded Vocal Tract) estrechan la salida del sonido: pajita (fonación en tubo), labios vibrantes (lip trill), lengua vibrante, consonantes nasales (m, n, ng), "v" o "z" sostenidas.',
          'Al estrechar la boca sube la presión de aire sobre las cuerdas (presión supraglótica). Eso reduce la diferencia de presión que las cuerdas deben resistir, baja el choque entre ellas y facilita que vibren con menos esfuerzo. Además, el tracto vocal interactúa con la fuente (inertancia) y ayuda a mantener una vibración eficiente.',
          'Son ideales para calentar, para unir registros (pasar el passaggio sin cortes) y para recuperar la voz cansada. Un buen ejercicio: sirenas con pajita de la nota más grave a la más aguda y vuelta, sin que cambie el esfuerzo.',
        ],
        keys: [
          'SOVT = salida del sonido parcialmente cerrada (pajita, labios, nasales, v, z).',
          'Sube la presión supraglótica y reduce la carga sobre las cuerdas.',
          'Excelentes para calentar, unir registros y recuperar la voz.',
          'Cuanto más estrecha la pajita, mayor el efecto (y más resistencia).',
        ],
        practice: { ex: 'sirena', text: 'Sirena de octava con labios vibrantes o pajita: busca un esfuerzo parejo de abajo arriba.' },
        quiz: [
          { q: '¿Cuál de estos NO es un ejercicio SOVT?', o: ['Fonación en pajita', 'Labios vibrantes', 'Vocal "a" con la boca muy abierta', '"Ng" sostenida'], a: 2 },
          { q: 'Los ejercicios SOVT funcionan principalmente porque…', o: ['Bajan la laringe a la fuerza', 'Suben la presión supraglótica y reducen el choque de las cuerdas', 'Aumentan el volumen', 'Eliminan el vibrato'], a: 1 },
          { q: 'Son especialmente útiles para…', o: ['Unir registros y calentar', 'Cantar más fuerte en el escenario', 'Mejorar la dicción del texto', 'Leer partituras'], a: 0 },
          { q: 'Una pajita más estrecha…', o: ['No cambia nada', 'Da más resistencia y más efecto SOVT', 'Elimina el efecto', 'Solo sirve para voces graves'], a: 1 },
        ],
      },
    ],
  },
  {
    id: 'u2', icon: '🎚️', title: 'Registros y passaggio',
    lessons: [
      {
        id: 'mecanismos', title: 'Mecanismos laríngeos y voz mixta',
        body: [
          'La laringe tiene dos mecanismos principales de vibración. En M1 (mecanismo 1, "voz de pecho" o modal) domina el músculo tiroaritenoideo (TA): las cuerdas son gruesas, vibran con mucha masa y están cerradas buena parte de cada ciclo. En M2 ("voz de cabeza" o falsete) domina el cricotiroideo (CT): las cuerdas se alargan y adelgazan y vibran sobre todo en el borde.',
          'La "voz mixta" no es un tercer mecanismo: es una coordinación en la que se equilibran TA y CT, se ajustan el cierre glótico y la resonancia para que el paso de uno a otro no se oiga. Se puede cantar una mixta con predominio de M1 (más brillante y "hablada") o de M2 (más ligera y redonda).',
          'Ningún registro es "malo". Cantar avanzado significa poder elegir: pecho puro en el grave, M2 ligero para pianissimos agudos, y todas las mezclas intermedias sin quiebre involuntario.',
        ],
        keys: [
          'M1: predominio TA, cuerdas gruesas. M2: predominio CT, cuerdas finas y largas.',
          'La voz mixta es una coordinación, no un mecanismo distinto.',
          'El objetivo es transitar sin quiebres involuntarios y elegir el color.',
          'El falsete masculino y la voz de cabeza femenina son ambos M2.',
        ],
        practice: { ex: 'sirena', text: 'Sirena lenta en "u": déjate pasar de M1 a M2 sin romper; luego intenta el mismo paso sin que se note.' },
        quiz: [
          { q: 'En el mecanismo M1 domina el músculo…', o: ['Cricotiroideo', 'Tiroaritenoideo', 'Diafragma', 'Esternocleidomastoideo'], a: 1 },
          { q: 'La voz mixta es…', o: ['Un tercer mecanismo laríngeo', 'Una coordinación entre TA, CT, cierre y resonancia', 'Falsete con más volumen', 'Solo para mujeres'], a: 1 },
          { q: 'En M2 las cuerdas vocales están…', o: ['Cortas y gruesas', 'Largas y finas', 'Totalmente abiertas', 'Sin tensión'], a: 1 },
          { q: 'El objetivo con los registros es…', o: ['Usar solo voz de pecho', 'Eliminar el falsete', 'Poder elegir el color y transitar sin quiebres involuntarios', 'No pasar nunca del passaggio'], a: 2 },
        ],
      },
      {
        id: 'passaggio', title: 'Las zonas de passaggio',
        body: [
          'El passaggio es la zona en la que la voz necesita reajustar el equilibrio muscular y la resonancia. La tradición italiana (y autores como Richard Miller) describe dos puntos: el primo passaggio, donde empieza la zona de transición, y el secondo passaggio, donde la voz entra en el registro agudo propiamente dicho. Entre ambos está la zona di passaggio.',
          'Valores aproximados (cambian según la voz, la persona y la vocal): tenor lírico Re4 → Sol4; barítono lírico Si3 → Mi4; bajo La3 → Re4; soprano lírica Mi♭4 → Fa♯5; mezzosoprano Mi4 → Mi5; contralto Sol4 → Re5. En las voces femeninas el primo passaggio corresponde al paso de pecho a medio, y el secondo al registro de cabeza.',
          'Conocer tus passaggi ayuda a clasificar la voz mejor que la extensión: dos voces con el mismo agudo pueden tener passaggi distintos y por tanto otro Fach.',
        ],
        keys: [
          'Primo passaggio: empieza la transición. Secondo passaggio: entrada al agudo.',
          'Tenor ≈ Re4/Sol4 · Barítono ≈ Si3/Mi4 · Soprano ≈ Mi♭4/Fa♯5 (aprox.).',
          'Los passaggi dicen más sobre el tipo de voz que la extensión.',
          'La vocal cambia el punto exacto de transición.',
        ],
        practice: { ex: 'escala9', text: 'Escala de novena que cruza tu secondo passaggio: escucha dónde la voz pide reajuste.' },
        quiz: [
          { q: 'El secondo passaggio marca…', o: ['La nota más grave', 'La entrada al registro agudo', 'El final de la respiración', 'El inicio del vibrato'], a: 1 },
          { q: 'Valores típicos para un tenor lírico son aproximadamente…', o: ['Re4 y Sol4', 'La2 y Re3', 'Mi5 y La5', 'Do3 y Do4'], a: 0 },
          { q: 'Para clasificar una voz, los passaggi son…', o: ['Irrelevantes', 'Más informativos que la extensión', 'Iguales en todas las voces', 'Solo útiles en coros'], a: 1 },
          { q: 'El punto exacto del passaggio puede variar con…', o: ['La vocal', 'El color de la ropa', 'La sala', 'El micrófono'], a: 0 },
        ],
      },
      {
        id: 'cobertura', title: 'Cobertura, giro y aggiustamento',
        body: [
          'Al subir hacia el secondo passaggio, si mantienes una vocal muy abierta y la misma "masa" de pecho, la voz se abre, se estrecha la garganta y acaba gritando o quebrando. La solución clásica es el aggiustamento: modificar ligeramente la vocal hacia una más cerrada o neutra (a → ɔ, e → ɛ/œ, i → y) para que la resonancia acompañe al cambio de registro.',
          'A esta sensación se la llama "cubrir" o "girar" la voz (girare la voce). Bien hecha, el oyente sigue entendiendo la vocal original; mal hecha ("sobrecubrir") la voz se oscurece, se engola y pierde brillo y afinación.',
          'En teatro musical y pop se usa otra estrategia: mantener vocales más abiertas y habladas (más M1, más twang) hasta cierto punto, a menudo con vocales ligeramente más estrechas ("ae" → "eh") para no forzar.',
        ],
        keys: [
          'Aggiustamento = modificación gradual de la vocal en el passaggio.',
          'Ejemplos: a → ɔ, e → ɛ, i → y (hacia vocales más neutras).',
          'Sobrecubrir oscurece, engola y baja la afinación.',
          'Estilos contemporáneos usan otras estrategias (vocales habladas con twang).',
        ],
        practice: { ex: 'arpegio', text: 'Arpegio 1-3-5-8 en "a": a partir del passaggio deja que la vocal vaya hacia "o" abierta sin oscurecer.' },
        quiz: [
          { q: 'El aggiustamento consiste en…', o: ['Subir el volumen en el agudo', 'Modificar la vocal gradualmente en el passaggio', 'Cambiar de tonalidad', 'Bajar la mandíbula al máximo'], a: 1 },
          { q: 'Una modificación típica de la "a" en el passaggio es hacia…', o: ['"i"', '"ɔ" (o abierta)', '"e" cerrada', '"u" muy oscura siempre'], a: 1 },
          { q: 'Sobrecubrir la voz produce…', o: ['Brillo extra', 'Sonido engolado y afinación baja', 'Más agilidad', 'Mejor dicción'], a: 1 },
          { q: 'En teatro musical, en lugar de cubrir se suele…', o: ['Cantar en falsete siempre', 'Mantener vocales habladas con twang', 'Cerrar la boca', 'Eliminar el vibrato y bajar la laringe'], a: 1 },
        ],
      },
    ],
  },
  {
    id: 'u3', icon: '🔔', title: 'Resonancia y vocales',
    lessons: [
      {
        id: 'formantes', title: 'Formantes y el formante del cantante',
        body: [
          'Las cuerdas vocales producen un sonido con muchos armónicos. El tracto vocal (faringe, boca, labios) actúa como filtro que refuerza ciertas zonas de frecuencia: los formantes. Los dos primeros definen la vocal: F1 depende sobre todo de la apertura (mandíbula abierta → F1 alto, como en "a"); F2 depende de la posición de la lengua (adelante → F2 alto, como en "i"; atrás → F2 bajo, como en "u").',
          'En las voces clásicas, sobre todo masculinas, F3, F4 y F5 se agrupan alrededor de 2,5–3,5 kHz formando el "formante del cantante" (singer\'s formant). Esa zona coincide con la sensibilidad máxima del oído y es donde la orquesta tiene poca energía: por eso el cantante "corta" sin micrófono. Se asocia a una laringe estable y algo baja y a una faringe amplia frente a una salida de la laringe (epilaringe) estrecha.',
          'En lenguaje de estudio esto se oye como el "squillo", "ring" o "anillo" de la voz.',
        ],
        keys: [
          'F1 ↔ apertura de la boca. F2 ↔ posición de la lengua (adelante/atrás).',
          'Formante del cantante: agrupación de F3–F5 cerca de 3 kHz.',
          'Permite proyectar sobre una orquesta sin micrófono ("squillo").',
          'Se favorece con epilaringe estrecha y faringe amplia.',
        ],
        practice: { ex: 'escala5', text: 'Escala de 5 notas alternando "i" y "a": intenta que la "a" conserve el brillo (anillo) de la "i".' },
        quiz: [
          { q: 'F1 está relacionado sobre todo con…', o: ['La apertura de la boca/mandíbula', 'La velocidad del vibrato', 'El volumen del aire', 'La nasalidad'], a: 0 },
          { q: 'Una vocal "i" tiene…', o: ['F2 alto', 'F2 bajo', 'F1 muy alto', 'No tiene formantes'], a: 0 },
          { q: 'El formante del cantante está alrededor de…', o: ['100–200 Hz', '500 Hz', '2,5–3,5 kHz', '10 kHz'], a: 2 },
          { q: 'Su ventaja principal es…', o: ['Cantar más grave', 'Proyectar sobre la orquesta sin micrófono', 'Eliminar el passaggio', 'Respirar menos'], a: 1 },
        ],
      },
      {
        id: 'formant-tuning', title: 'Afinación de formantes en el agudo',
        body: [
          'Cuando la nota fundamental (f0) sube por encima del primer formante de la vocal, el refuerzo de F1 se pierde y la voz suena débil o "fina". Las sopranos resuelven esto abriendo la boca en el agudo: así suben F1 y lo mantienen cerca de la fundamental (F1 ≈ f0). Por eso en el agudo extremo las vocales se parecen todas a una "a" abierta: la inteligibilidad se sacrifica por la potencia.',
          'En el belting ocurre otra estrategia: se ajusta F1 cerca del segundo armónico (F1 ≈ 2·f0). Esto da el sonido brillante, hablado y potente típico del teatro musical, con vocales más horizontales ("eh", "ae").',
          'Las voces masculinas clásicas suelen evitar que el segundo armónico supere a F1 de golpe; el "giro" del passaggio es, en parte, bajar F1 (vocal más cerrada) para que no se cruce bruscamente.',
        ],
        keys: [
          'Si f0 supera a F1, la voz pierde refuerzo.',
          'Sopranos: F1 ≈ f0 (abrir la boca en el agudo).',
          'Belting: F1 ≈ 2·f0 (sonido brillante y hablado).',
          'En el agudo extremo la inteligibilidad de la vocal disminuye: es física, no un defecto.',
        ],
        practice: { ex: 'arpegio', text: 'Arpegio amplio: en las notas altas abre la mandíbula progresivamente y escucha cómo crece el sonido.' },
        quiz: [
          { q: 'Las sopranos en el agudo extremo suelen…', o: ['Cerrar la boca', 'Abrir la boca para subir F1 hacia f0', 'Bajar el volumen', 'Cantar en M1 puro'], a: 1 },
          { q: 'En el belting, F1 se acerca a…', o: ['El segundo armónico (2·f0)', 'La fundamental', '3 kHz', '0 Hz'], a: 0 },
          { q: '¿Por qué las vocales se parecen en el agudo extremo?', o: ['Por mala dicción', 'Por la afinación de formantes que prioriza la potencia', 'Por el micrófono', 'Por falta de aire'], a: 1 },
          { q: 'Cerrar la vocal en el passaggio masculino ayuda a…', o: ['Bajar F1 para que el armónico no lo cruce bruscamente', 'Subir F1', 'Eliminar el vibrato', 'Cantar más grave'], a: 0 },
        ],
      },
      {
        id: 'twang', title: 'Twang, laringe y velo del paladar',
        body: [
          'El twang se produce al estrechar el esfínter ariepiglótico (la salida de la laringe, encima de las cuerdas). Aumenta mucho la energía alrededor de 2–4 kHz y da un sonido brillante y penetrante con poco esfuerzo. En cantidad moderada es la base del "ring" en estilos contemporáneos y también contribuye al formante del cantante clásico.',
          'La altura de la laringe cambia el color: más baja alarga el tracto vocal y oscurece (sonido clásico, "cubierto"); más alta lo acorta y aclara (sonido hablado, pop). Ninguna es incorrecta, pero forzarla a cualquiera de los extremos (empujar con la raíz de la lengua para bajarla o apretar para subirla) crea tensión.',
          'El velo del paladar controla la nasalidad: alto cierra el paso a la nariz; bajo deja salir sonido nasal. Un velo elevado con faringe amplia da espacio; la nasalidad leve es un recurso en estilos como country o pop.',
        ],
        keys: [
          'Twang = estrechar el esfínter ariepiglótico → mucha energía en 2–4 kHz.',
          'Laringe baja: color oscuro. Laringe alta: color claro y hablado.',
          'No fuerces la laringe con la lengua; deja que se estabilice.',
          'Velo alto = sin nasalidad; velo bajo = sonido nasal.',
        ],
        practice: { ex: 'escala5', text: 'Escala de 5 notas con "ñe-ñe-ñe" (twang): luego repite en "e" conservando el brillo.' },
        quiz: [
          { q: 'El twang se produce al estrechar…', o: ['Los labios', 'El esfínter ariepiglótico', 'El diafragma', 'La nariz'], a: 1 },
          { q: 'Una laringe más baja produce un color…', o: ['Más oscuro', 'Más claro', 'Más nasal', 'Sin cambios'], a: 0 },
          { q: 'Forzar la laringe hacia abajo con la raíz de la lengua…', o: ['Es la técnica clásica correcta', 'Crea tensión y un sonido engolado', 'Mejora la dicción', 'Aumenta el twang'], a: 1 },
          { q: 'El velo del paladar elevado…', o: ['Aumenta la nasalidad', 'Reduce la nasalidad', 'Baja la laringe', 'Produce vibrato'], a: 1 },
        ],
      },
    ],
  },
  {
    id: 'u4', icon: '⚡', title: 'Agilidad y ornamentación',
    lessons: [
      {
        id: 'coloratura', title: 'Coloratura y melismas',
        body: [
          'La agilidad es cantar muchas notas por sílaba con afinación precisa. Requiere una voz flexible, sin exceso de peso (masa de pecho) y con un flujo de aire constante: si el aire se detiene entre notas, la línea se rompe.',
          'Hay dos enfoques: la agilidad legato (las notas fluyen unidas, propia del bel canto) y la agilidad aspirada (cada nota con una pequeña "h"), que ayuda al principio pero debe evitarse en concierto porque suena entrecortada.',
          'Estrategia de estudio: agrupa las notas de 3 en 3 o de 4 en 4 con un ligero acento en la primera de cada grupo; empieza lento y con metrónomo, sube el tempo solo cuando la afinación sea perfecta. Practica también "en bloques" (cantar el grupo rápido y detenerse en la primera nota del siguiente).',
        ],
        keys: [
          'Agilidad = poca masa, flujo de aire constante, afinación precisa.',
          'Legato en el escenario; aspirado solo como herramienta de estudio.',
          'Agrupa notas y acentúa ligeramente la primera de cada grupo.',
          'Sube el tempo solo cuando la afinación esté limpia.',
        ],
        practice: { ex: 'rossini', text: 'Escala rossiniana de novena: empieza a 70 BPM y sube 5 BPM cuando aciertes más del 80 %.' },
        quiz: [
          { q: 'La agilidad requiere sobre todo…', o: ['Mucha masa de pecho', 'Flujo de aire constante y poca masa', 'Cerrar la glotis entre notas', 'Cantar fuerte'], a: 1 },
          { q: 'La agilidad aspirada…', o: ['Es la ideal en concierto', 'Ayuda al estudio pero suena entrecortada en escena', 'Es imposible', 'Solo existe en pop'], a: 1 },
          { q: 'Agrupar las notas de 3 o 4 con acento ayuda a…', o: ['Organizar el pasaje y mantener el pulso', 'Respirar más', 'Cambiar de vocal', 'Subir la laringe'], a: 0 },
          { q: '¿Cuándo subir el tempo?', o: ['Desde el primer día', 'Cuando la afinación sea limpia', 'Nunca', 'Solo con micrófono'], a: 1 },
        ],
      },
      {
        id: 'trino', title: 'El trino',
        body: [
          'El trino es la alternancia rápida y regular entre una nota y la superior (un tono o un semitono según la tonalidad). A diferencia del vibrato (que oscila menos de un semitono, de forma natural), el trino alcanza claramente las dos notas.',
          'Se construye poco a poco: primero alterna las dos notas lentamente en legato perfecto, después en tresillos, después en semicorcheas, siempre con la laringe libre. Muchas personas sienten que el trino "aparece" cuando la laringe se suelta y deja de controlar cada nota por separado.',
          'Un error común es confundir un vibrato muy ancho con un trino: si no se oyen claramente las dos alturas, no es un trino. Otro error es "golpear" cada nota con la garganta, lo que produce un balido.',
        ],
        keys: [
          'Trino: alternancia clara entre dos notas (tono o semitono).',
          'Vibrato ≠ trino: el vibrato oscila menos de un semitono.',
          'Construcción gradual: lento → tresillos → semicorcheas.',
          'Requiere laringe libre, no golpes de garganta.',
        ],
        practice: { ex: 'trino', text: 'Preparación de trino: alternancia de tono con tempo creciente; mantén cada nota afinada.' },
        quiz: [
          { q: 'La diferencia entre trino y vibrato es que el trino…', o: ['Es más lento', 'Alcanza claramente las dos notas', 'No tiene altura', 'Es solo para hombres'], a: 1 },
          { q: 'El intervalo del trino es…', o: ['Una octava', 'Un tono o semitono', 'Una quinta', 'Una tercera'], a: 1 },
          { q: 'La forma de estudiarlo es…', o: ['Muy rápido desde el inicio', 'Gradualmente de lento a rápido', 'Solo en staccato', 'Sin escuchar la afinación'], a: 1 },
          { q: 'Golpear cada nota con la garganta produce…', o: ['Un trino perfecto', 'Un balido', 'Mejor resonancia', 'Más agudo'], a: 1 },
        ],
      },
      {
        id: 'staccato', title: 'Staccato y martellato',
        body: [
          'El staccato vocal son notas cortas y separadas. Bien hecho, no se detiene el apoyo entre notas: el aire está listo y cada ataque es coordinado. Se trabaja con la sensación de "rebote" ligero del abdomen, no con golpes de glotis.',
          'El martellato ("martillado") es una agilidad con cada nota ligeramente marcada pero unida, a medio camino entre legato y staccato. Aparece en Händel y en el bel canto.',
          'El staccato en el agudo (típico de sopranos ligeras, como en el aria de la Reina de la Noche) exige una voz muy ligera y un ataque limpio en M2; con exceso de presión las notas se abren y desafinan.',
        ],
        keys: [
          'Staccato: notas cortas con apoyo continuo y ataque coordinado.',
          'El rebote viene del abdomen, no de golpes de glotis.',
          'Martellato: agilidad marcada pero unida.',
          'Staccato agudo: muy ligero, poca presión.',
        ],
        practice: { ex: 'octavas', text: 'Octavas en staccato: cada nota corta, afinada y con el cuerpo listo entre ataques.' },
        quiz: [
          { q: 'En el staccato el apoyo…', o: ['Se detiene entre notas', 'Se mantiene activo entre notas', 'No importa', 'Se reemplaza por la garganta'], a: 1 },
          { q: 'El martellato es…', o: ['Legato perfecto', 'Agilidad marcada pero unida', 'Un tipo de vibrato', 'Un glissando'], a: 1 },
          { q: 'El staccato agudo con demasiada presión…', o: ['Suena mejor', 'Se abre y desafina', 'Baja de octava', 'Se vuelve trino'], a: 1 },
          { q: 'El rebote del staccato viene de…', o: ['Golpes de glotis', 'El abdomen/apoyo', 'La mandíbula', 'Los hombros'], a: 1 },
        ],
      },
    ],
  },
  {
    id: 'u5', icon: '🌊', title: 'Dinámica y expresión',
    lessons: [
      {
        id: 'messa', title: 'Messa di voce',
        body: [
          'La messa di voce es una nota larga que crece de pianissimo a forte y vuelve a pianissimo, sin cambiar la afinación, la vocal ni el color. Es el ejercicio clásico de dominio del instrumento porque obliga a coordinar presión de aire, cierre glótico y equilibrio de registros a la vez.',
          'Al crecer, la voz tiende a subir de tono y a "engordar" con masa de pecho; al disminuir, tiende a bajar o a soplarse. El reto es que el oyente perciba solo el cambio de intensidad.',
          'Empieza con notas cómodas del registro medio y luego acércate al passaggio, que es donde más cuesta. Analiza con el monitor de afinación: la línea debe quedarse plana.',
        ],
        keys: [
          'pp → ff → pp en una nota, sin cambiar afinación ni vocal.',
          'Al crecer se tiende a subir; al decrecer, a bajar o soplar.',
          'Empieza en el medio, luego cerca del passaggio.',
          'Mide la estabilidad con el monitor: línea plana.',
        ],
        practice: { ex: 'messa', text: 'Messa di voce de 8 tiempos: la app medirá tu estabilidad y tu vibrato.' },
        quiz: [
          { q: 'La messa di voce consiste en…', o: ['Cantar una escala rápida', 'Crecer y decrecer en una nota sin cambiar afinación ni color', 'Cambiar de vocal en una nota', 'Hacer un glissando'], a: 1 },
          { q: 'Al hacer crescendo la voz tiende a…', o: ['Bajar de tono', 'Subir de tono', 'Hacer trino', 'Quedar igual siempre'], a: 1 },
          { q: '¿Dónde suele costar más?', o: ['En el registro medio', 'Cerca del passaggio', 'En el grave extremo', 'En silencio'], a: 1 },
          { q: 'Coordina a la vez…', o: ['Presión de aire, cierre glótico y registros', 'Solo la mandíbula', 'Solo la respiración', 'Solo la dicción'], a: 0 },
        ],
      },
      {
        id: 'vibrato', title: 'El vibrato',
        body: [
          'El vibrato es una oscilación periódica de la altura (y en parte de la intensidad) que aparece cuando la voz está libre y bien apoyada. En el canto clásico su velocidad suele estar entre 5 y 7 oscilaciones por segundo (Hz) y su extensión entre ±30 y ±100 cents (un cent es la centésima parte de un semitono).',
          'Un vibrato lento y ancho (menos de ~4,5 Hz, "wobble") suele indicar exceso de peso o falta de energía; uno muy rápido y estrecho (más de ~7,5 Hz, "trémolo" o "balido") suele venir de tensión laríngea o de mandíbula. El oído percibe la altura como el centro de la oscilación.',
          'No se "fabrica" moviendo la mandíbula ni el abdomen: aparece cuando hay equilibrio. En música antigua, pop o coros se usa a menudo un tono recto con vibrato solo al final de la nota; dominar ambos es parte del canto avanzado.',
        ],
        keys: [
          'Velocidad sana: ~5–7 Hz. Extensión típica: ±30–100 cents.',
          'Wobble: lento y ancho. Trémolo/balido: rápido y apretado.',
          'La altura percibida es el centro de la oscilación.',
          'Saber cantar recto y con vibrato es una habilidad avanzada.',
        ],
        practice: { ex: 'messa', text: 'Nota larga: empieza recta y deja que aparezca el vibrato a mitad de la nota. Revisa velocidad y extensión.' },
        quiz: [
          { q: 'La velocidad típica de un vibrato sano es…', o: ['1–2 Hz', '5–7 Hz', '12–15 Hz', '50 Hz'], a: 1 },
          { q: 'Un vibrato lento y ancho se llama…', o: ['Trémolo', 'Wobble', 'Trino', 'Fry'], a: 1 },
          { q: 'La altura percibida de una nota con vibrato es…', o: ['El punto más alto', 'El punto más bajo', 'El centro de la oscilación', 'Imposible de saber'], a: 2 },
          { q: 'El vibrato debe producirse…', o: ['Moviendo la mandíbula', 'Moviendo el abdomen', 'Como resultado de una voz libre y equilibrada', 'Con la lengua'], a: 2 },
        ],
      },
      {
        id: 'legato', title: 'Legato, portamento y glissando',
        body: [
          'Legato es unir las notas sin interrupción del sonido, con un flujo de aire continuo y las vocales lo más largas posible; las consonantes se articulan rápido y "dentro" de la línea. Es el fundamento del bel canto.',
          'El portamento es un deslizamiento expresivo y breve hacia la nota siguiente, normalmente anticipando la nueva nota en la vocal anterior. Usado con gusto es elegante; en exceso suena anticuado o desafinado. El glissando es un deslizamiento continuo en el que se recorren todas las alturas intermedias, más marcado que el portamento.',
          'Truco de legato: canta la frase solo con vocales (quitando las consonantes) y luego reintroduce las consonantes sin perder la continuidad.',
        ],
        keys: [
          'Legato: aire continuo, vocales largas, consonantes rápidas.',
          'Portamento: deslizamiento breve y expresivo.',
          'Glissando: recorrido continuo de todas las alturas.',
          'Practica la frase solo con vocales y luego añade consonantes.',
        ],
        practice: { ex: 'intervalos', text: 'Saltos de intervalos en legato: une cada salto sin cortar el sonido ni deslizarte de más.' },
        quiz: [
          { q: 'En el legato las consonantes deben…', o: ['Alargarse', 'Articularse rápido dentro de la línea', 'Eliminarse siempre', 'Cantarse más fuerte'], a: 1 },
          { q: 'El portamento es…', o: ['Un deslizamiento breve y expresivo hacia la siguiente nota', 'Una nota corta', 'Un tipo de respiración', 'Un trino'], a: 0 },
          { q: 'El glissando se distingue porque…', o: ['Recorre todas las alturas intermedias', 'Es más corto que el portamento', 'No tiene altura', 'Es staccato'], a: 0 },
          { q: 'Un buen ejercicio de legato es…', o: ['Cantar solo con consonantes', 'Cantar solo con vocales y luego añadir consonantes', 'Cantar en staccato', 'Susurrar'], a: 1 },
        ],
      },
    ],
  },
  {
    id: 'u6', icon: '🎭', title: 'Estilos',
    lessons: [
      {
        id: 'clasico', title: 'Canto clásico y bel canto',
        body: [
          'El ideal del bel canto es el chiaroscuro: un sonido a la vez brillante (squillo, formante del cantante) y oscuro (espacio, profundidad). Se busca legato, homogeneidad en toda la extensión, vibrato regular y proyección sin amplificación.',
          'Técnicamente implica laringe estable (sin forzarla abajo), faringe amplia, aggiustamento en el passaggio y vocales puras en el registro medio. La dicción importa: el italiano tiene vocales limpias y consonantes dobles que deben respetarse.',
          'El repertorio pide además conocer la ornamentación del estilo (cadenzas, appoggiaturas, da capo variados en el Barroco) y adaptar el peso vocal a cada época: Mozart pide más ligereza que Verdi.',
        ],
        keys: [
          'Chiaroscuro: brillo + profundidad a la vez.',
          'Legato, homogeneidad y proyección sin micrófono.',
          'Laringe estable, faringe amplia, vocales puras.',
          'Adapta peso y ornamentación a la época.',
        ],
        practice: { ex: 'escala9', text: 'Escala de novena en legato con vocal "a" en chiaroscuro.' },
        quiz: [
          { q: 'El chiaroscuro es…', o: ['Un sonido solo oscuro', 'Un equilibrio de brillo y profundidad', 'Una técnica de respiración', 'Un ornamento barroco'], a: 1 },
          { q: 'El canto clásico busca proyectar…', o: ['Con micrófono', 'Sin amplificación', 'Solo en estudio', 'Con twang extremo'], a: 1 },
          { q: 'En el Barroco es habitual…', o: ['Variar el da capo con ornamentos', 'Cantar sin ritmo', 'Usar fry vocal', 'Cantar en belting'], a: 0 },
          { q: 'Mozart, comparado con Verdi, suele pedir…', o: ['Más peso', 'Más ligereza', 'Más volumen', 'Menos afinación'], a: 1 },
        ],
      },
      {
        id: 'belting', title: 'Belting y teatro musical',
        body: [
          'El belting es una voz potente y brillante con calidad "hablada" llevada al registro medio-agudo. Fisiológicamente predomina el M1 (o una mezcla con mucho M1), con un cierre glótico alto (las cuerdas pasan más tiempo cerradas en cada ciclo), laringe algo más alta, twang y vocales horizontales. Acústicamente, F1 se ajusta cerca del segundo armónico.',
          'Bien hecho, el belting no es gritar: el aire es moderado (no más presión que en el canto clásico fuerte), el cuello está libre y la vocal se estrecha un poco en el agudo ("a" → "ae/eh"). Es habitual usar mezcla (mix belt) para llegar más arriba con menos carga.',
          'Por su alta carga vocal hay que dosificarlo: calentamiento específico, hidratación y descanso. Si hay ronquera tras cantar, la técnica o la dosis no son adecuadas.',
        ],
        keys: [
          'Belt: predominio M1, cierre glótico alto, twang, vocales horizontales.',
          'No es gritar: presión moderada y cuello libre.',
          'Mix belt para extender el agudo con menos carga.',
          'Ronquera después de cantar = revisar técnica y dosis.',
        ],
        practice: { ex: 'arpegio', text: 'Arpegio 1-3-5-8 en "hey" con twang y vocal estrecha en el agudo (sin pasar de un nivel cómodo).' },
        quiz: [
          { q: 'En el belting predomina…', o: ['M2 puro', 'M1 o una mezcla con mucho M1', 'Falsete', 'Voz susurrada'], a: 1 },
          { q: 'Bien hecho, el belting usa…', o: ['Presión de aire extrema', 'Presión moderada y cuello libre', 'Laringe forzada abajo', 'Vocales muy oscuras'], a: 1 },
          { q: 'En el agudo, la vocal del belt suele…', o: ['Estrecharse (a → ae/eh)', 'Abrirse al máximo', 'Convertirse en u', 'Desaparecer'], a: 0 },
          { q: 'Ronquera después de cantar belting indica…', o: ['Que fue perfecto', 'Revisar técnica y dosis', 'Que falta más aire', 'Nada importante'], a: 1 },
        ],
      },
      {
        id: 'contemporaneo', title: 'Pop, R&B y jazz',
        body: [
          'Los estilos contemporáneos se cantan con micrófono, así que el volumen no es la prioridad: importan el color, la intimidad y la expresión. Se usan recursos como el aire en la voz (breathy), el vocal fry al inicio de frases, ataques glóticos suaves, quiebres intencionales (flip, yodel) y tono recto con vibrato al final.',
          'Los riffs y runs del R&B se construyen sobre escalas pentatónicas (menor: 1–♭3–4–5–♭7) y la escala de blues (pentatónica menor + ♭5). Se estudian como la coloratura: lento, por grupos, con metrónomo.',
          'Técnica de micrófono: el efecto de proximidad refuerza los graves al acercarse; aléjate en los pasajes fuertes y agudos, acércate en los íntimos. En jazz, el scat improvisa con sílabas sobre la armonía, y el fraseo "detrás del pulso" (laid-back) es una marca de estilo.',
        ],
        keys: [
          'Con micrófono prima el color y la expresión, no el volumen.',
          'Recursos: aire, fry, flip, tono recto + vibrato final.',
          'Riffs sobre pentatónica menor (1 ♭3 4 5 ♭7) y escala de blues.',
          'Efecto de proximidad: lejos en lo fuerte, cerca en lo íntimo.',
        ],
        practice: { ex: 'pentatonica', text: 'Run de pentatónica menor: lento, afinado, y sube el tempo poco a poco.' },
        quiz: [
          { q: 'La pentatónica menor tiene los grados…', o: ['1–2–3–5–6', '1–♭3–4–5–♭7', '1–3–5–7', '1–2–♭3–4–5–♭6–♭7'], a: 1 },
          { q: 'La escala de blues añade a la pentatónica menor…', o: ['La ♭5', 'La 2', 'La 7 mayor', 'La 6'], a: 0 },
          { q: 'El efecto de proximidad…', o: ['Refuerza los graves al acercarse al micrófono', 'Refuerza los agudos al alejarse', 'Elimina el vibrato', 'Solo existe en directo'], a: 0 },
          { q: 'Cantar "laid-back" en jazz significa…', o: ['Cantar delante del pulso', 'Frasear ligeramente detrás del pulso', 'Cantar sin ritmo', 'Cantar en falsete'], a: 1 },
        ],
      },
    ],
  },
  {
    id: 'u7', icon: '🩺', title: 'Salud vocal',
    lessons: [
      {
        id: 'higiene', title: 'Higiene y carga vocal',
        body: [
          'Las cuerdas vocales vibran cientos de veces por segundo (un La4 son 440 ciclos por segundo). La mucosa necesita estar bien lubricada: la hidratación sistémica (beber agua a lo largo del día) tarda horas en llegar; la superficial (inhalar vapor o nebulizar suero fisiológico) actúa directamente sobre la mucosa.',
          'Enemigos habituales: el reflujo (laringofaríngeo, a menudo sin acidez), el alcohol y la cafeína en exceso, el tabaco y el vapeo, el aire seco, dormir poco y hablar mucho en ambientes ruidosos. La carga vocal total incluye hablar: un día de clases o de ensayos puede ser más agotador que una función.',
          'Señales de fatiga: voz ronca o "aérea", pérdida del agudo o del pianissimo, necesidad de más esfuerzo, sensación de cuerpo extraño, carraspeo constante. Ante ellas: descanso vocal relativo e hidratación.',
        ],
        keys: [
          'Hidratación sistémica (agua) y superficial (vapor/nebulizar).',
          'Cuidado con el reflujo, el tabaco, el aire seco y el poco sueño.',
          'La carga vocal incluye hablar, no solo cantar.',
          'Fatiga: ronquera, pérdida del pianissimo o del agudo, más esfuerzo.',
        ],
        practice: { ex: 'sirena', text: 'Enfriamiento: sirenas suaves con pajita o labios vibrantes durante 2–3 minutos.' },
        quiz: [
          { q: 'La hidratación superficial de las cuerdas se logra con…', o: ['Beber café', 'Inhalar vapor o nebulizar suero', 'Hacer gárgaras de alcohol', 'Comer chocolate'], a: 1 },
          { q: 'Una señal temprana de fatiga vocal es…', o: ['Perder el pianissimo agudo', 'Tener mejor vibrato', 'Más brillo', 'Más extensión'], a: 0 },
          { q: 'La carga vocal total incluye…', o: ['Solo cantar', 'Cantar y hablar', 'Solo los conciertos', 'Solo los agudos'], a: 1 },
          { q: 'El reflujo laringofaríngeo…', o: ['Siempre causa acidez notoria', 'Puede afectar la voz sin acidez notoria', 'Beneficia a la voz', 'Solo afecta a niños'], a: 1 },
        ],
      },
      {
        id: 'lesiones', title: 'Lesiones y cuándo consultar',
        body: [
          'Las lesiones más frecuentes en cantantes son los nódulos (engrosamientos en ambas cuerdas por fonotrauma repetido), los pólipos (normalmente en una cuerda, a veces tras un esfuerzo puntual), los quistes y la hemorragia de cuerda vocal (rotura de un vaso por esfuerzo extremo, que provoca pérdida súbita de la voz).',
          'Regla práctica: una ronquera que dura más de dos semanas, una pérdida súbita de voz tras un esfuerzo, dolor al cantar o cambios persistentes en la extensión justifican una consulta con otorrinolaringología o foniatría, idealmente con videolaringoestroboscopia.',
          'Ante una pérdida súbita de voz no se canta "para ver si vuelve": se descansa y se consulta. Muchas lesiones benignas se resuelven con terapia vocal con logopeda; la cirugía se reserva para casos concretos. Este curso no reemplaza el diagnóstico de un profesional de la salud.',
        ],
        keys: [
          'Nódulos: bilaterales, por fonotrauma repetido. Pólipo: suele ser unilateral.',
          'Hemorragia: pérdida súbita de voz tras un esfuerzo → descanso y consulta.',
          'Ronquera de más de 2 semanas = consulta con especialista.',
          'La terapia vocal con logopeda resuelve muchos casos.',
        ],
        practice: null,
        quiz: [
          { q: 'Los nódulos vocales suelen ser…', o: ['Unilaterales y súbitos', 'Bilaterales y por fonotrauma repetido', 'Contagiosos', 'Siempre quirúrgicos'], a: 1 },
          { q: 'Una ronquera persistente justifica consulta si dura más de…', o: ['Dos horas', 'Dos días', 'Dos semanas', 'Dos años'], a: 2 },
          { q: 'Ante una pérdida súbita de voz tras gritar o cantar fuerte…', o: ['Seguir cantando para calentarla', 'Descansar y consultar a un especialista', 'Susurrar todo el día', 'Tomar alcohol'], a: 1 },
          { q: 'El primer tratamiento de muchas lesiones benignas es…', o: ['Cirugía inmediata', 'Terapia vocal con logopeda', 'Ignorarlas', 'Cantar más grave'], a: 1 },
        ],
      },
      {
        id: 'practica', title: 'Calentamiento y práctica deliberada',
        body: [
          'Un buen calentamiento va de lo general a lo específico: cuerpo y respiración (2–3 min), SOVT y sirenas (3–5 min), vocalizaciones en el registro medio, luego extensión y agilidad, y por último pasajes del repertorio. Unos 15–20 minutos suelen bastar.',
          'La práctica deliberada es más eficaz que repetir mucho: sesiones cortas (20–40 min) con un objetivo concreto, retroalimentación inmediata (grabarte, usar un monitor de afinación, un profesor) y descansos. Varias sesiones cortas al día cansan menos que una larga.',
          'Termina con un enfriamiento: SOVT suaves y habla en tono relajado. Lleva un diario breve: qué trabajaste, qué funcionó, qué repetir mañana.',
        ],
        keys: [
          'Calentamiento: cuerpo → SOVT → medio → extensión y agilidad → repertorio.',
          'Sesiones cortas con objetivo y retroalimentación.',
          'Grábate y usa el monitor de afinación.',
          'Enfriamiento con SOVT suaves y diario de práctica.',
        ],
        practice: { ex: 'escala5', text: 'Rutina corta: escala de 5 notas en todo tu rango cómodo como calentamiento.' },
        quiz: [
          { q: '¿Qué orden de calentamiento es más adecuado?', o: ['Repertorio agudo → respiración', 'Cuerpo y respiración → SOVT → medio → extensión → repertorio', 'Solo agudos', 'Solo agilidad'], a: 1 },
          { q: 'La práctica deliberada se caracteriza por…', o: ['Muchas horas sin objetivo', 'Sesiones con objetivo concreto y retroalimentación', 'Cantar solo canciones completas', 'Evitar grabarse'], a: 1 },
          { q: 'Varias sesiones cortas al día…', o: ['Cansan menos que una larga', 'Son peores siempre', 'Están prohibidas', 'No sirven'], a: 0 },
          { q: 'Un enfriamiento vocal típico incluye…', o: ['Gritar', 'SOVT suaves y habla relajada', 'Agudos extremos', 'Silencio absoluto inmediato con tos'], a: 1 },
        ],
      },
    ],
  },
  {
    id: 'u8', icon: '🎼', title: 'Oído y musicalidad',
    lessons: [
      {
        id: 'afinacion', title: 'Afinación, cents y temperamento',
        body: [
          'Un semitono temperado se divide en 100 cents. El oído entrenado nota diferencias de unos 5–10 cents en notas sostenidas; un cantante avanzado debería mantenerse dentro de ±15–20 cents en las notas largas.',
          'El piano usa temperamento igual: todas las quintas y terceras están ligeramente "desafinadas" respecto a los intervalos puros (justos). Al cantar a cappella o en conjunto, los cantantes tienden de forma natural a la afinación justa: la tercera mayor de un acorde se canta unos 14 cents más baja que en el piano y la quinta unos 2 cents más alta. Por eso un coro puede "bajar" de tono sin desafinar entre sí.',
          'Tendencias comunes: desafinar bajo en notas descendentes y en el final de frase (falta de energía) y alto en notas agudas forzadas. El monitor de afinación de la app muestra tu desviación media para que detectes tu tendencia.',
        ],
        keys: [
          '1 semitono = 100 cents. Meta en notas largas: ±15–20 cents.',
          'Afinación justa: tercera mayor ≈ 14 cents más baja que en el piano.',
          'Tendencia a bajar en descensos y finales de frase.',
          'Conoce tu tendencia media (aguda o grave) y corrígela.',
        ],
        practice: { ex: 'intervalos', text: 'Saltos de intervalos: fíjate en tu desviación media al final de cada serie.' },
        quiz: [
          { q: '¿Cuántos cents tiene un semitono temperado?', o: ['10', '50', '100', '1200'], a: 2 },
          { q: 'En afinación justa, la tercera mayor comparada con el piano es…', o: ['≈14 cents más baja', '≈14 cents más alta', 'Igual', 'Un semitono más baja'], a: 0 },
          { q: 'Es común desafinar bajo en…', o: ['Notas descendentes y finales de frase', 'El primer ataque siempre', 'Notas con twang', 'Escalas rápidas ascendentes'], a: 0 },
          { q: 'Una octava tiene…', o: ['100 cents', '700 cents', '1200 cents', '440 cents'], a: 2 },
        ],
      },
      {
        id: 'lectura', title: 'Lectura a primera vista',
        body: [
          'Leer a primera vista es oír la música antes de cantarla. Dos sistemas: el Do fijo (Do siempre es C, habitual en países de habla hispana) y el Do móvil (Do es la tónica de la tonalidad, habitual en el mundo anglosajón y Kodály), que facilita oír las funciones: la sensible (7º grado) tiende a subir a la tónica, el 4º grado tiende a bajar al 3º.',
          'Estrategia: antes de cantar, mira la armadura y el compás, busca la tónica, identifica patrones (arpegios, escalas, saltos repetidos), marca las respiraciones y canta mentalmente el primer compás. Toma la nota inicial relacionándola con la tónica.',
          'Practica diariamente intervalos y patrones de grados (1-3-5, 5-1, 7-1, 4-3) en todas las tonalidades: son los ladrillos de cualquier melodía.',
        ],
        keys: [
          'Do fijo (Do = C) y Do móvil (Do = tónica).',
          'Sensible → tónica; 4º grado → 3º: tendencias tonales.',
          'Antes de cantar: armadura, compás, tónica, patrones, respiraciones.',
          'Practica patrones de grados en todas las tonalidades.',
        ],
        practice: { ex: 'intervalos', text: 'Entrena también en 👂 Oído → Cantar intervalos.' },
        quiz: [
          { q: 'En el sistema de Do móvil, "Do" es…', o: ['Siempre C', 'La tónica de la tonalidad', 'La nota más grave', 'La dominante'], a: 1 },
          { q: 'La sensible tiende a resolver…', o: ['Hacia la tónica, subiendo', 'Hacia la dominante', 'Hacia el 4º grado', 'No tiene tendencia'], a: 0 },
          { q: 'Antes de leer una pieza conviene revisar…', o: ['Solo la letra', 'Armadura, compás, tónica y patrones', 'Solo el tempo', 'Nada'], a: 1 },
          { q: 'El 4º grado tiende a resolver…', o: ['Al 3º grado', 'Al 7º grado', 'Al 6º grado', 'A la octava'], a: 0 },
        ],
      },
      {
        id: 'interpretacion', title: 'Interpretación y fraseo',
        body: [
          'Una técnica impecable sin intención es solo un ejercicio. El trabajo interpretativo empieza por el texto: tradúcelo palabra por palabra, recítalo como un monólogo, decide qué quiere el personaje (objetivo), qué se lo impide (obstáculo) y qué piensa en cada silencio (subtexto).',
          'El fraseo da forma a la línea: toda frase tiene una dirección y un punto culminante (a menudo la palabra más importante o la nota más alta, no siempre coinciden). Evita acentuar sílabas débiles en notas largas y respeta el ritmo natural del idioma.',
          'Planifica y marca las respiraciones en la partitura según el sentido del texto, no según dónde se acaba el aire. Grábate en video: la cara y el cuerpo también cantan.',
        ],
        keys: [
          'Texto primero: traducción, recitado, objetivo, obstáculo, subtexto.',
          'Cada frase tiene dirección y punto culminante.',
          'Respeta el acento natural del idioma.',
          'Respiraciones planificadas según el sentido, no la urgencia.',
        ],
        practice: null,
        quiz: [
          { q: 'El trabajo interpretativo empieza por…', o: ['Los agudos', 'El texto', 'El vestuario', 'El vibrato'], a: 1 },
          { q: 'El subtexto es…', o: ['La letra traducida', 'Lo que el personaje piensa y no dice', 'La línea del bajo', 'Un ornamento'], a: 1 },
          { q: 'Las respiraciones deben marcarse según…', o: ['Dónde se acaba el aire', 'El sentido del texto', 'Cada compás', 'Al azar'], a: 1 },
          { q: 'Toda frase musical tiene…', o: ['Dirección y punto culminante', 'Siempre su clímax en la primera nota', 'Volumen constante', 'Ninguna forma'], a: 0 },
        ],
      },
    ],
  },
];

export const ALL_LESSONS = UNITS.flatMap((u) => u.lessons.map((l) => ({ ...l, unit: u })));
export const findLesson = (id) => ALL_LESSONS.find((l) => l.id === id);
