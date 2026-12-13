// Mediciones eléctricas y herramientas: instrumentos, guías de medición, código de colores y quiz.

// Código de colores de resistencias: [id, nombre, dígito, multiplicador, tolerancia %, coef. temp. ppm/K, color]
export const RES_COLORS = [
  ['black', 'Negro', 0, 1, null, 250, '#1b1b1b'],
  ['brown', 'Marrón', 1, 10, 1, 100, '#7a4a21'],
  ['red', 'Rojo', 2, 100, 2, 50, '#d42a2a'],
  ['orange', 'Naranja', 3, 1e3, 0.05, 15, '#f07c12'],
  ['yellow', 'Amarillo', 4, 1e4, 0.02, 25, '#f4d21f'],
  ['green', 'Verde', 5, 1e5, 0.5, 20, '#2e9e47'],
  ['blue', 'Azul', 6, 1e6, 0.25, 10, '#2563d6'],
  ['violet', 'Violeta', 7, 1e7, 0.1, 5, '#8a3fc8'],
  ['grey', 'Gris', 8, 1e8, 0.05, 1, '#8c8c8c'],
  ['white', 'Blanco', 9, 1e9, null, null, '#f5f5f5'],
  ['gold', 'Dorado', null, 0.1, 5, null, '#c9a227'],
  ['silver', 'Plateado', null, 0.01, 10, null, '#c0c0c8'],
];

// Instrumentos: qué son, para qué sirven, cómo se usan y precauciones.
export const INSTRUMENTS = [
  {
    id: 'multimetro', icon: '🔢', name: 'Multímetro digital', en: 'Digital multimeter (DMM)',
    what: 'Mide tensión AC y DC, resistencia, continuidad, diodos y corriente pequeña. Es la herramienta básica del electricista.',
    how: ['Elige la función con el selector ANTES de tocar el circuito.', 'Punta negra siempre en COM. Punta roja en VΩ (tensión, resistencia, continuidad) o en A / mA (corriente).', 'Tensión: en paralelo, con el circuito energizado. Resistencia y continuidad: SIEMPRE sin tensión.', 'Lee el valor y la unidad (mV, V, kΩ, MΩ). "OL" significa fuera de rango o circuito abierto.'],
    care: ['Usa un multímetro con categoría adecuada: CAT III 600 V o CAT IV para tableros de barco.', 'Nunca midas tensión con la punta roja en el borne de corriente (A): es un cortocircuito.', 'Revisa puntas y cables: sin cortes ni metal expuesto.'],
  },
  {
    id: 'pinza', icon: '🧲', name: 'Pinza amperimétrica', en: 'Clamp meter',
    what: 'Mide la corriente sin abrir el circuito, abrazando el conductor. Muchas también miden tensión, resistencia y algunas potencia y factor de potencia.',
    how: ['Selecciona A~ (AC) o A⎓ (DC, solo pinzas de efecto Hall).', 'Abraza UN SOLO conductor (una fase). Si abrazas el cable completo, las corrientes se anulan y lees casi 0.', 'Centra el conductor dentro de la mordaza y cierra bien.', 'Para potencia trifásica mide las 3 fases (L1, L2, L3) y usa el promedio en la calculadora.'],
    care: ['No abraces barras o cables sin aislamiento de tensión alta.', 'Lee la corriente de arranque con la función INRUSH si la tiene: el valor normal se mide con el motor ya en marcha.', 'Aleja la pinza de otros conductores con mucha corriente: pueden afectar la lectura.'],
  },
  {
    id: 'megger', icon: '🛡️', name: 'Megóhmetro (megger)', en: 'Insulation resistance tester',
    what: 'Mide la resistencia del aislamiento (MΩ / GΩ) aplicando una tensión DC alta (250, 500, 1000 V). Detecta aislamiento húmedo, sucio o dañado en motores, cables y generadores.',
    how: ['Desenergiza, bloquea y etiqueta. Comprueba ausencia de tensión.', 'Desconecta la electrónica (variadores, AVR, sensores): la tensión de prueba los daña.', 'Tensión de prueba: 500 V DC para equipos hasta 500 V (p. ej. 440 V); 1000 V DC para equipos hasta 1000 V (p. ej. 690 V).', 'Mide cada fase contra tierra (masa) y entre fases. Mantén la prueba 1 minuto y anota.'],
    care: ['Después de la prueba DESCARGA el equipo a tierra: guarda carga como un condensador.', 'Valores orientativos en baja tensión: mínimo 1 MΩ; un equipo en buen estado suele estar por encima de 10–100 MΩ.', 'Índice de polarización (PI = lectura a 10 min ÷ lectura a 1 min): ≥ 2 es bueno, < 1 es malo.', 'Anota la temperatura: el aislamiento caliente da valores más bajos.'],
  },
  {
    id: 'detector', icon: '🚦', name: 'Detector / comprobador de tensión', en: 'Voltage tester',
    what: 'Indica si hay tensión de forma rápida y segura. Los de dos polos con indicación por LED son los recomendados para comprobar ausencia de tensión.',
    how: ['Regla PROBAR–MEDIR–PROBAR: pruébalo en una fuente conocida, mide el circuito, y vuelve a probarlo en la fuente conocida.', 'Comprueba entre todas las fases y entre cada fase y tierra.', 'Los detectores sin contacto (lápiz) solo orientan: no sirven para confirmar que no hay tensión.'],
    care: ['Nunca confíes solo en que el interruptor está abierto: comprueba siempre.', 'Un detector sin pilas o dañado puede indicar "sin tensión" falsamente.'],
  },
  {
    id: 'secuencimetro', icon: '🔄', name: 'Secuencímetro (rotación de fases)', en: 'Phase rotation meter',
    what: 'Indica el orden de las fases (L1-L2-L3 o L1-L3-L2). Es esencial al conectar alimentación de tierra (shore power) o un motor nuevo.',
    how: ['Conecta las tres pinzas a L1, L2 y L3.', 'Lee el sentido: horario (correcto, 1-2-3) o antihorario.', 'Si la secuencia es inversa, intercambia dos fases para corregir el sentido de giro.'],
    care: ['Con secuencia incorrecta, bombas y ventiladores giran al revés.', 'El sincronizador de generadores también compara la secuencia antes de cerrar el interruptor.'],
  },
  {
    id: 'termografia', icon: '🌡️', name: 'Termómetro infrarrojo / cámara térmica', en: 'IR thermometer / thermal camera',
    what: 'Mide la temperatura sin contacto. Encuentra conexiones flojas, rodamientos calientes y fases sobrecargadas en tableros.',
    how: ['Mide con el equipo en carga normal (al menos 40% de carga).', 'Compara fases iguales entre sí: una diferencia > 10 °C indica un problema.', 'Ajusta la emisividad: metales brillantes dan lecturas falsas (más bajas).'],
    care: ['No abras paneles energizados sin autorización y EPP adecuado (riesgo de arco eléctrico).'],
  },
];

// Modos del multímetro interactivo.
// dial: posición en el selector (índice de DIAL), red: borne de la punta roja, read: lectura de ejemplo, circuit: dibujo.
export const DIAL = ['OFF', 'V~', 'V⎓', 'mV', 'Ω', '•)))', '▷|', 'mA', 'A'];
export const METER_MODES = [
  {
    id: 'vac', label: 'Tensión AC', dial: 1, red: 'V', read: '230.4', unit: 'V~', circuit: 'parallel',
    steps: ['Selector en V~ (si es manual, elige un rango mayor que la tensión esperada).', 'Negra en COM, roja en VΩ.', 'Coloca las puntas EN PARALELO: entre fase y neutro, o entre dos fases.', 'A bordo: 440 V entre fases (fuerza), 230 V o 110 V en alumbrado, 690 V en algunos buques grandes.'],
    tip: 'Si la lectura salta mucho o marca pocos voltios en un circuito abierto, puede ser tensión inducida (fantasma). Algunos multímetros tienen modo LoZ para eliminarla.',
  },
  {
    id: 'vdc', label: 'Tensión DC', dial: 2, red: 'V', read: '24.12', unit: 'V⎓', circuit: 'parallel',
    steps: ['Selector en V⎓.', 'Negra en COM, roja en VΩ.', 'Roja en el positivo (+), negra en el negativo (−). Si las inviertes, el valor sale negativo (no se daña).', 'A bordo: 24 V DC en baterías de emergencia, alarmas y automatización.'],
    tip: 'Una batería de 24 V cargada da unos 25,5–27 V en carga flotante; menos de 23 V indica descarga.',
  },
  {
    id: 'ohm', label: 'Resistencia', dial: 4, red: 'V', read: '4.70', unit: 'kΩ', circuit: 'isolated',
    steps: ['SIN TENSIÓN: desconecta y descarga condensadores.', 'Selector en Ω. Negra en COM, roja en VΩ.', 'Mide el componente, de preferencia desconectado del circuito (otros componentes en paralelo alteran la lectura).', 'Junta las puntas: debe dar casi 0 Ω (resistencia de las puntas).'],
    tip: 'Devanados de motor: compara U1-U2, V1-V2 y W1-W2. Deben ser casi iguales (diferencia menor al 5%).',
  },
  {
    id: 'cont', label: 'Continuidad', dial: 5, red: 'V', read: '0.3', unit: 'Ω 🔊', circuit: 'isolated',
    steps: ['SIN TENSIÓN.', 'Selector en •))) (continuidad). Negra en COM, roja en VΩ.', 'Si hay continuidad (pocos ohmios), el multímetro pita.', 'Úsalo para fusibles, cables, contactos de relés y pulsadores.'],
    tip: 'Fusible bueno: pita. Fusible quemado: OL y sin sonido.',
  },
  {
    id: 'diode', label: 'Diodo', dial: 6, red: 'V', read: '0.62', unit: 'V', circuit: 'isolated',
    steps: ['SIN TENSIÓN.', 'Selector en ▷|. Roja en el ánodo, negra en el cátodo (la franja).', 'Directo: 0,5–0,7 V (silicio). Inverso (puntas al revés): OL.', 'En ambos sentidos 0 V = diodo en corto. En ambos OL = diodo abierto.'],
    tip: 'Sirve para probar los diodos del puente rectificador de un cargador o de la excitatriz de un generador.',
  },
  {
    id: 'amp', label: 'Corriente', dial: 8, red: 'A', read: '3.45', unit: 'A', circuit: 'series',
    steps: ['Desenergiza, ABRE el circuito y coloca el multímetro EN SERIE (la corriente debe pasar por el medidor).', 'Negra en COM, roja en el borne 10A (o mA para corrientes pequeñas).', 'Energiza, lee y vuelve a desenergizar antes de retirar las puntas.', 'Para corrientes de motores y cargas grandes usa la PINZA: es más seguro y no hay que abrir el circuito.'],
    tip: '¡Peligro! Con la punta roja en A, el multímetro es casi un cortocircuito. Si mides tensión así, se funde el fusible interno o hay arco eléctrico.',
  },
];

// Guías "cómo medir".
export const GUIDES = [
  { id: 'tension', icon: '⚡', title: 'Medir tensión', instrument: 'Multímetro o pinza (función V)',
    steps: ['Revisa el instrumento en una fuente conocida.', 'Selector en V~ o V⎓ según el circuito.', 'Puntas en paralelo con la carga o entre los puntos a comparar.', 'En trifásico mide L1-L2, L2-L3, L1-L3. Deben ser iguales (±2%).', 'Mide cada fase contra tierra: en un sistema aislado (IT) típico de barco, una fase a 0 V contra tierra indica falla a tierra en esa fase.'],
    values: [['Fuerza (trifásico)', '440 V / 60 Hz o 400 V / 50 Hz'], ['Alumbrado', '230 V o 110 V'], ['Emergencia y control', '24 V DC']] },
  { id: 'corriente', icon: '🧲', title: 'Medir corriente con pinza', instrument: 'Pinza amperimétrica',
    steps: ['Selector en A~ (o A⎓).', 'Abraza un solo conductor de fase, centrado.', 'Mide las tres fases con el equipo a carga normal.', 'Compara con la corriente nominal de la placa del motor (FLA / In).', 'Desequilibrio entre fases mayor al 10% indica problema (contacto flojo, devanado, alimentación).'],
    values: [['Motor en vacío', '30–50% de In'], ['Arranque directo', '5–7 × In (dura segundos)'], ['Sobrecarga', '> In de placa sostenida']] },
  { id: 'resistencia', icon: 'Ω', title: 'Medir resistencia y continuidad', instrument: 'Multímetro (Ω y •)))',
    steps: ['Desenergiza y comprueba ausencia de tensión.', 'Descarga condensadores.', 'Aísla el componente del circuito si es posible.', 'Mide y compara con el valor esperado (código de colores, manual, fases iguales).'],
    values: [['Cable o contacto bueno', '< 1 Ω'], ['Bobina de contactor 24 V', 'decenas a cientos de Ω'], ['Abierto', 'OL']] },
  { id: 'aislamiento', icon: '🛡️', title: 'Medir aislamiento (megger)', instrument: 'Megóhmetro',
    steps: ['Desenergiza, bloquea, etiqueta y comprueba ausencia de tensión.', 'Desconecta electrónica y equipos sensibles.', 'Elige 500 V DC (equipos ≤ 500 V) o 1000 V DC (equipos ≤ 1000 V).', 'Mide fase-tierra y fase-fase durante 1 minuto.', 'Descarga a tierra al terminar y registra valor y temperatura.'],
    values: [['Mínimo orientativo (BT)', '1 MΩ'], ['Bueno', '> 10–100 MΩ'], ['Índice de polarización bueno', '≥ 2']] },
  { id: 'tierra', icon: '🌍', title: 'Falla a tierra a bordo', instrument: 'Monitor de aislamiento / multímetro / megger',
    steps: ['Los sistemas de 440 V a bordo suelen ser aislados (IT): una primera falla a tierra no dispara, pero se alarma.', 'Observa las lámparas de tierra o el monitor de aislamiento del cuadro principal: la fase con falla se ve apagada o con valor bajo.', 'Localiza la falla abriendo circuitos uno por uno (con permiso) hasta que la alarma desaparezca.', 'Confirma con el megger en el circuito sospechoso, ya desenergizado.'],
    values: [['Alarma típica', 'aislamiento < 0,5–1 MΩ (según ajuste)']] },
];

// Quiz final.
export const METER_QUIZ = [
  ['¿Cómo se conecta el multímetro para medir tensión?', 'En paralelo', ['En serie', 'Con un solo cable'], 'La tensión es una diferencia de potencial entre dos puntos: se mide en paralelo.'],
  ['¿Cómo se conecta el multímetro para medir corriente?', 'En serie', ['En paralelo', 'Contra tierra'], 'La corriente debe pasar por el medidor: en serie (o usar pinza).'],
  ['La pinza marca casi 0 A en un motor que funciona. ¿Por qué?', 'Abrazaste el cable completo con todas las fases', ['El motor está sobrecargado', 'Falta una tierra'], 'Las corrientes de las fases se anulan: abraza un solo conductor.'],
  ['¿Qué significa "OL" en el multímetro?', 'Fuera de rango o circuito abierto', ['Sin batería', 'Valor correcto'], 'OL = overload / open loop: la medida supera el rango.'],
  ['La resistencia se mide…', 'Sin tensión en el circuito', ['Con el circuito energizado', 'Solo en AC'], 'Con tensión puedes dañar el multímetro y la lectura es falsa.'],
  ['Colores marrón, negro, rojo, dorado =', '1 kΩ ±5%', ['10 kΩ ±5%', '100 Ω ±10%'], '1, 0, ×100 = 1000 Ω = 1 kΩ; dorado = ±5%.'],
  ['En estrella (Y), la tensión de línea es…', '√3 × la tensión de fase', ['Igual a la de fase', 'La mitad de la de fase'], 'Y: VL = √3·Vf. En triángulo VL = Vf.'],
  ['Potencia de un motor trifásico de 440 V, 20 A y cos φ 0,85:', '≈ 13 kW', ['≈ 7,5 kW', '≈ 22 kW'], 'P = √3 × 440 × 20 × 0,85 ≈ 12.956 W ≈ 13 kW.'],
  ['¿Qué tensión de prueba de megger para un motor de 440 V?', '500 V DC', ['5000 V DC', '24 V AC'], '500 V DC para equipos hasta 500 V.'],
  ['Después de una prueba de aislamiento debes…', 'Descargar el equipo a tierra', ['Energizarlo de inmediato', 'Medir corriente'], 'El equipo queda cargado como un condensador.'],
  ['Regla para comprobar ausencia de tensión:', 'Probar – medir – probar', ['Medir una vez', 'Tocar con el dorso de la mano'], 'Compruebas el detector antes y después en una fuente conocida.'],
  ['Ley de Ohm: con 24 V y 8 Ω, la corriente es…', '3 A', ['192 A', '0,33 A'], 'I = V / R = 24 / 8 = 3 A.'],
  ['Dos resistencias de 100 Ω en paralelo dan…', '50 Ω', ['200 Ω', '100 Ω'], 'Iguales en paralelo: R / n = 100 / 2 = 50 Ω.'],
  ['Desequilibrio de corriente entre fases que indica problema:', 'Más del 10%', ['Más del 0,1%', 'Cualquier diferencia'], 'Hasta ~5% es normal; > 10% hay que investigar.'],
  ['¿Para qué sirve el secuencímetro?', 'Ver el orden de las fases', ['Medir aislamiento', 'Medir temperatura'], 'Indica la rotación L1-L2-L3: clave en shore power y motores nuevos.'],
];
