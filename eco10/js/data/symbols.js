// Simbología eléctrica (estilo IEC 60617) dibujada en SVG, códigos de designación y cómo leer planos.
const S = (body) => `<svg viewBox="0 0 80 64" xmlns="http://www.w3.org/2000/svg">${body}</svg>`;
const l = (x1, y1, x2, y2, c = '') => `<line class="ln ${c}" x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}"/>`;
const r = (x, y, w, h, c = '') => `<rect class="ln ${c}" x="${x}" y="${y}" width="${w}" height="${h}" fill="none"/>`;
const c = (x, y, rr, cls = '') => `<circle class="ln ${cls}" cx="${x}" cy="${y}" r="${rr}" fill="none"/>`;
const t = (x, y, s, sz = 11) => `<text x="${x}" y="${y}" text-anchor="middle" dominant-baseline="middle" style="font-size:${sz}px;font-weight:700">${s}</text>`;
const dot = (x, y) => `<circle cx="${x}" cy="${y}" r="3" style="fill:var(--d-line)"/>`;
// Contactos verticales (x, de y=10 a y=54)
const NO = (x = 40) => l(x, 6, x, 22) + l(x, 42, x, 58) + l(x, 42, x - 11, 23);
const NC = (x = 40) => l(x, 6, x, 22) + l(x, 22, x + 12, 22) + l(x, 42, x, 58) + l(x, 42, x + 13, 19);
const actuator = (y = 32, x2 = 34) => `<line class="ln dash thin" x1="12" y1="${y}" x2="${x2}" y2="${y}"/>`;

export const SYMBOL_GROUPS = [
  {
    t: 'Conductores y conexiones',
    items: [
      ['Conductor', S(l(8, 32, 72, 32)), 'Cable o conexión eléctrica. Una barra gruesa representa una barra del cuadro.'],
      ['Unión (con punto)', S(l(8, 32, 72, 32) + l(40, 6, 40, 32) + dot(40, 32)), 'El punto indica que los conductores SÍ están conectados.'],
      ['Cruce sin conexión', S(l(8, 32, 72, 32) + l(40, 6, 40, 58)), 'Se cruzan en el dibujo pero NO están unidos.'],
      ['Borne / terminal', S(l(8, 32, 32, 32) + c(40, 32, 7) + l(48, 32, 72, 32)), 'Punto de conexión en una regleta (ej. X1:12).'],
      ['Tierra', S(l(40, 6, 40, 32) + l(24, 32, 56, 32) + l(29, 40, 51, 40) + l(34, 48, 46, 48)), 'Conexión a tierra.'],
      ['Tierra de protección (PE)', S(l(40, 4, 40, 26) + l(28, 26, 52, 26) + l(32, 33, 48, 33) + l(36, 40, 44, 40) + c(40, 32, 18)), 'Conductor de protección verde-amarillo.'],
      ['Masa / chasis (casco)', S(l(40, 6, 40, 32) + l(22, 32, 58, 32) + l(26, 32, 20, 42) + l(36, 32, 30, 42) + l(46, 32, 40, 42) + l(56, 32, 50, 42)), 'Conexión a la estructura del equipo o al casco.'],
      ['Enchufe y toma', S(l(8, 32, 30, 32) + `<path class="ln" d="M30,22 a10,10 0 0,1 0,20" fill="none"/>` + l(40, 32, 72, 32) + l(36, 26, 44, 26) + l(36, 38, 44, 38)), 'Conexión desenchufable.'],
      ['Pantalla de cable', S(l(8, 26, 72, 26) + l(8, 38, 72, 38) + `<ellipse class="ln dash" cx="40" cy="32" rx="16" ry="14" fill="none"/>` + l(40, 46, 40, 58)), 'Malla del cable apantallado; normalmente a tierra en un solo extremo (señales).'],
    ],
  },
  {
    t: 'Maniobra y protección de potencia',
    items: [
      ['Fusible', S(l(40, 4, 40, 18) + r(33, 18, 14, 28) + l(40, 18, 40, 46) + l(40, 46, 40, 60)), 'Se funde con sobrecorriente. gG = uso general; aM = acompañamiento de motor (solo cortocircuito).'],
      ['Interruptor automático', S(l(40, 4, 40, 22) + l(34, 16, 46, 28) + l(46, 16, 34, 28) + l(40, 42, 40, 60) + l(40, 42, 29, 23)), 'Breaker (MCB/MCCB/ACB): la X indica que abre solo por protección.'],
      ['Seccionador', S(l(40, 4, 40, 22) + l(33, 22, 47, 22) + l(40, 42, 40, 60) + l(40, 42, 29, 23)), 'Aísla, pero NO debe abrirse con carga.'],
      ['Interruptor-seccionador', S(l(40, 4, 40, 22) + l(33, 22, 47, 22) + c(40, 22, 3) + l(40, 42, 40, 60) + l(40, 42, 29, 23)), 'Puede abrir con carga y además aísla.'],
      ['Contacto principal de contactor', S(l(40, 4, 40, 18) + `<path class="ln" d="M34,22 a6,6 0 0,1 12,0" fill="none"/>` + l(40, 42, 40, 60) + l(40, 42, 29, 23)), 'Contactos de potencia (1-2, 3-4, 5-6) que acciona la bobina.'],
      ['Relé térmico (elemento)', S(l(40, 4, 40, 18) + r(30, 18, 20, 28) + `<polyline class="ln" points="40,18 40,24 46,24 46,30 34,30 34,36 40,36 40,46" fill="none"/>` + l(40, 46, 40, 60)), 'Protección de sobrecarga del motor; su contacto 95-96 (NC) abre el mando.'],
      ['Guardamotor', S(l(40, 4, 40, 22) + l(34, 16, 46, 28) + l(46, 16, 34, 28) + l(40, 42, 40, 60) + l(40, 42, 29, 23) + r(54, 22, 18, 20) + t(63, 32, 'I>', 9)), 'Interruptor con protección térmica y magnética para motores.'],
    ],
  },
  {
    t: 'Contactos y mandos',
    items: [
      ['Contacto NA (normalmente abierto)', S(NO()), 'Se cierra al actuar. Numeración x3-x4 (13-14, 23-24).'],
      ['Contacto NC (normalmente cerrado)', S(NC()), 'Se abre al actuar. Numeración x1-x2 (11-12, 21-22).'],
      ['Contacto conmutado', S(l(40, 42, 40, 58) + l(40, 42, 52, 22) + l(52, 6, 52, 22) + l(28, 6, 28, 22) + l(28, 22, 36, 22)), 'Un común y dos salidas (NA y NC).'],
      ['Pulsador NA (marcha)', S(NO() + actuator(32, 33) + l(12, 26, 12, 38) + l(12, 26, 16, 26) + l(12, 38, 16, 38)), 'Cierra mientras se presiona. Verde = marcha.'],
      ['Pulsador NC (paro)', S(NC() + actuator(30, 44) + l(12, 24, 12, 36) + l(12, 24, 16, 24) + l(12, 36, 16, 36)), 'Abre mientras se presiona. Rojo = paro.'],
      ['Paro de emergencia', S(NC() + actuator(30, 44) + `<path class="ln red" d="M14,20 a10,10 0 0,0 0,20 z" fill="none"/>`), 'Seta roja con enclavamiento: se gira o tira para rearmar.'],
      ['Selector (manual)', S(NO() + actuator(32, 33) + `<polyline class="ln" points="8,26 14,26 14,38 20,38" fill="none"/>`), 'Contacto que se mantiene en la posición elegida (LOCAL/REMOTO, MAN/AUTO).'],
      ['Fin de carrera', S(NO() + actuator(32, 33) + `<polygon class="ln" points="6,32 16,24 16,40" fill="none"/>`), 'Accionado mecánicamente por la posición de una parte móvil.'],
      ['Presostato', S(NO() + actuator(32, 33) + r(2, 24, 14, 16) + t(9, 32, 'P', 10)), 'Actúa por presión.'],
      ['Termostato', S(NO() + actuator(32, 33) + r(2, 24, 14, 16) + t(9, 32, 'θ', 11)), 'Actúa por temperatura.'],
      ['Interruptor de nivel (flotador)', S(NO() + actuator(32, 33) + c(8, 46, 6) + l(8, 40, 12, 32)), 'Actúa por nivel de líquido.'],
      ['Sensor de proximidad', S(NO() + actuator(32, 33) + `<polygon class="ln" points="9,22 17,32 9,42 1,32" fill="none"/>`), 'Detección sin contacto (inductivo/capacitivo).'],
      ['Contacto temporizado a la conexión', S(NO() + `<path class="ln" d="M14,26 a8,8 0 0,0 0,12" fill="none"/>` + l(14, 32, 33, 32, 'thin')), 'Cierra un tiempo DESPUÉS de energizar la bobina (on-delay).'],
    ],
  },
  {
    t: 'Bobinas y aparatos',
    items: [
      ['Bobina de relé/contactor', S(l(40, 4, 40, 20) + r(26, 20, 28, 24) + l(40, 44, 40, 60) + t(62, 14, 'A1', 9) + t(62, 52, 'A2', 9)), 'Al energizarla (A1-A2) cambian todos sus contactos.'],
      ['Bobina temporizada', S(l(40, 4, 40, 20) + r(26, 20, 28, 24) + r(26, 20, 8, 24) + l(26, 20, 34, 44) + l(40, 44, 40, 60)), 'Temporizador (on-delay / off-delay).'],
      ['Válvula solenoide', S(l(20, 4, 20, 20) + r(10, 20, 20, 24) + l(10, 44, 30, 20) + l(20, 44, 20, 60) + r(40, 22, 30, 20) + l(30, 32, 40, 32, 'dash thin')), 'Bobina que mueve una válvula hidráulica o neumática.'],
      ['Motor trifásico', S(l(40, 2, 40, 12) + c(40, 34, 20) + t(40, 29, 'M', 13) + t(40, 43, '3~', 9)), 'Motor de inducción. Bornes U1 V1 W1 (U2 V2 W2).'],
      ['Generador', S(l(40, 2, 40, 12) + c(40, 34, 20) + t(40, 29, 'G', 13) + t(40, 43, '3~', 9)), 'Alternador síncrono.'],
      ['Transformador', S(l(40, 2, 40, 12) + c(40, 24, 12) + c(40, 40, 12) + l(40, 52, 40, 62)), 'Dos devanados acoplados magnéticamente.'],
      ['Transformador de corriente (CT)', S(l(40, 2, 40, 62) + c(40, 32, 10) + l(50, 32, 70, 32) + t(64, 22, 'S1/S2', 8)), 'Mide corriente; secundario 1 A o 5 A. NUNCA abrir con carga.'],
      ['Lámpara de señalización', S(l(40, 2, 40, 18) + c(40, 32, 14) + l(30, 22, 50, 42) + l(50, 22, 30, 42) + l(40, 46, 40, 62)), 'Indicación. Colores según IEC 60073.'],
      ['Bocina / sirena', S(l(40, 2, 40, 18) + `<path class="ln" d="M28,18 L52,18 L46,42 L34,42 Z" fill="none"/>` + l(40, 42, 40, 62)), 'Alarma acústica.'],
      ['Calentador / resistencia calefactora', S(l(40, 2, 40, 16) + r(30, 16, 20, 32) + `<path class="ln thin" d="M34,24 q3,4 0,8 q-3,4 0,8 M40,24 q3,4 0,8 q-3,4 0,8 M46,24 q3,4 0,8 q-3,4 0,8" fill="none"/>` + l(40, 48, 40, 62)), 'Calentador anticondensación de motores y cuadros.'],
      ['Batería', S(l(40, 2, 40, 24) + l(26, 24, 54, 24) + l(32, 32, 48, 32) + l(26, 40, 54, 40) + l(32, 48, 48, 48) + l(40, 48, 40, 62) + t(62, 20, '+', 12)), 'Línea larga = positivo.'],
      ['Arrancador suave', S(l(40, 2, 40, 14) + r(22, 14, 36, 36) + `<polygon class="ln" points="30,38 38,26 38,38" fill="none"/>` + t(48, 30, '⇗', 10) + l(40, 50, 40, 62)), 'Rampa de tensión con tiristores para arrancar motores.'],
      ['Variador (VFD)', S(l(40, 2, 40, 14) + r(22, 14, 36, 36) + l(22, 50, 58, 14) + t(31, 24, '~', 12) + t(50, 42, '~', 12) + l(40, 50, 40, 62)), 'Convierte frecuencia fija en variable.'],
      ['Rectificador', S(l(40, 2, 40, 14) + r(22, 14, 36, 36) + l(22, 50, 58, 14) + t(31, 24, '~', 12) + t(50, 42, '=', 12) + l(40, 50, 40, 62)), 'AC → DC (cargadores, entrada de VFD).'],
      ['Inversor', S(l(40, 2, 40, 14) + r(22, 14, 36, 36) + l(22, 50, 58, 14) + t(31, 24, '=', 12) + t(50, 42, '~', 12) + l(40, 50, 40, 62)), 'DC → AC (UPS, PCS, salida de VFD).'],
    ],
  },
  {
    t: 'Componentes electrónicos',
    items: [
      ['Resistencia', S(l(4, 32, 22, 32) + r(22, 24, 36, 16) + l(58, 32, 76, 32)), 'Limita corriente (ohmios).'],
      ['Potenciómetro', S(l(4, 32, 22, 32) + r(22, 24, 36, 16) + l(58, 32, 76, 32) + l(40, 6, 40, 24) + `<polygon points="36,18 44,18 40,24" style="fill:var(--d-line)"/>`), 'Resistencia variable con cursor (feedback de paso, palancas).'],
      ['PT100 / termistor', S(l(4, 32, 22, 32) + r(22, 24, 36, 16) + l(58, 32, 76, 32) + l(18, 52, 62, 12) + t(66, 52, 'θ', 11)), 'Resistencia que varía con la temperatura. PTC en motores = protección por termistor.'],
      ['Condensador', S(l(4, 32, 34, 32) + l(34, 18, 34, 46) + l(46, 18, 46, 46) + l(46, 32, 76, 32)), 'Almacena carga (DC link, filtros, corrección de cos φ).'],
      ['Inductancia / reactancia', S(l(4, 32, 16, 32) + `<path class="ln" d="M16,32 a6,6 0 0,1 12,0 a6,6 0 0,1 12,0 a6,6 0 0,1 12,0 a6,6 0 0,1 12,0" fill="none"/>` + l(64, 32, 76, 32)), 'Bobina. Reactancias de línea en VFD para reducir armónicos.'],
      ['Diodo', S(l(4, 32, 28, 32) + `<polygon class="ln" points="28,20 28,44 48,32" fill="none"/>` + l(48, 20, 48, 44) + l(48, 32, 76, 32)), 'Conduce de ánodo a cátodo (en el sentido de la flecha).'],
      ['LED', S(l(4, 32, 28, 32) + `<polygon class="ln" points="28,20 28,44 48,32" fill="none"/>` + l(48, 20, 48, 44) + l(48, 32, 76, 32) + l(42, 14, 52, 4, 'thin') + l(50, 18, 60, 8, 'thin')), 'Diodo que emite luz.'],
      ['Tiristor (SCR)', S(l(4, 32, 28, 32) + `<polygon class="ln" points="28,20 28,44 48,32" fill="none"/>` + l(48, 20, 48, 44) + l(48, 32, 76, 32) + l(44, 36, 56, 52)), 'Diodo controlado por la compuerta (arrancadores suaves, rectificadores controlados).'],
      ['IGBT', S(l(30, 16, 30, 48) + l(22, 32, 30, 32) + l(34, 18, 34, 46) + l(34, 24, 50, 12) + l(34, 40, 50, 52) + l(50, 12, 50, 4) + l(50, 52, 50, 60) + `<polygon points="44,47 50,52 42,52" style="fill:var(--d-line)"/>`), 'Transistor de potencia de los inversores de VFD, PCS y UPS.'],
    ],
  },
  {
    t: 'Medición',
    items: [
      ['Amperímetro', S(l(40, 2, 40, 18) + c(40, 32, 14) + t(40, 32, 'A', 13) + l(40, 46, 40, 62)), 'Mide corriente (en serie, normalmente con CT).'],
      ['Voltímetro', S(l(40, 2, 40, 18) + c(40, 32, 14) + t(40, 32, 'V', 13) + l(40, 46, 40, 62)), 'Mide tensión.'],
      ['Vatímetro', S(l(40, 2, 40, 18) + c(40, 32, 14) + t(40, 32, 'W', 12) + l(40, 46, 40, 62)), 'Mide potencia activa (kW).'],
      ['Frecuencímetro', S(l(40, 2, 40, 18) + c(40, 32, 14) + t(40, 32, 'Hz', 10) + l(40, 46, 40, 62)), 'Mide frecuencia.'],
      ['Sincronoscopio', S(l(40, 2, 40, 18) + c(40, 32, 14) + l(40, 32, 47, 22) + `<path class="ln thin" d="M30,40 a12,12 0 0,0 20,0" fill="none"/>` + l(40, 46, 40, 62)), 'Muestra la diferencia de fase entre generador y barra.'],
      ['Contador de energía', S(l(40, 2, 40, 18) + r(20, 18, 40, 28) + t(40, 32, 'kWh', 10) + l(40, 46, 40, 62)), 'Energía acumulada.'],
    ],
  },
];

// Letras de designación de equipos (IEC 81346-2 / práctica habitual en planos)
export const DESIGNATIONS = [
  ['A', 'Conjunto, tarjeta, PLC, módulo'],
  ['B', 'Sensor, transmisor (presión, temperatura, nivel)'],
  ['C', 'Condensador'],
  ['E', 'Calentador, lámpara de alumbrado'],
  ['F', 'Protección: fusible, relé térmico, relé de protección'],
  ['G', 'Generador, fuente, batería, UPS'],
  ['H', 'Lámpara de señalización, bocina'],
  ['K', 'Relé, contactor auxiliar, temporizador'],
  ['M', 'Motor'],
  ['P', 'Instrumento de medida'],
  ['Q', 'Interruptor de potencia, contactor de potencia, seccionador'],
  ['R', 'Resistencia, potenciómetro'],
  ['S', 'Pulsador, selector, interruptor de mando'],
  ['T', 'Transformador, CT, VT'],
  ['U', 'Convertidor (VFD, rectificador, inversor)'],
  ['W', 'Cable, conductor, barra'],
  ['X', 'Borne, regleta, conector'],
  ['Y', 'Válvula solenoide, freno electromagnético'],
];

// Numeración de contactos y bornes
export const NUMBERING = [
  ['A1 – A2', 'Bobina de relé/contactor'],
  ['1-2, 3-4, 5-6', 'Contactos principales de potencia (L1→T1, L2→T2, L3→T3)'],
  ['13-14, 23-24, 33-34…', 'Contactos auxiliares NA (segundo dígito 3-4)'],
  ['11-12, 21-22, 31-32…', 'Contactos auxiliares NC (segundo dígito 1-2)'],
  ['15-16 / 17-18', 'Contactos temporizados NC / NA'],
  ['95-96', 'Contacto NC del relé térmico (en serie con la bobina)'],
  ['97-98', 'Contacto NA del relé térmico (señal de disparo)'],
  ['U1 V1 W1 / U2 V2 W2', 'Bornes de motor (principio / final de cada devanado). Antiguo: U V W / X Y Z'],
  ['L1 L2 L3 N PE', 'Alimentación trifásica, neutro y tierra'],
  ['L+ / L− (o + / M)', 'Alimentación DC (24 V / 0 V)'],
  ['X1:12', 'Regleta X1, borne 12'],
  ['-K1:13', 'Contacto 13 del relé K1'],
];

// Códigos de protección ANSI/IEEE C37.2 (aparecen en relés de generadores y planos)
export const ANSI = [
  ['25', 'Comprobación de sincronismo'],
  ['27', 'Mínima tensión'],
  ['32', 'Potencia inversa (direccional de potencia)'],
  ['40', 'Pérdida de excitación (de campo)'],
  ['46', 'Desequilibrio de corriente / secuencia negativa'],
  ['47', 'Secuencia de fases de tensión'],
  ['49', 'Térmica (sobrecarga)'],
  ['50', 'Sobrecorriente instantánea'],
  ['51', 'Sobrecorriente temporizada'],
  ['50N / 51N / 51G', 'Sobrecorriente a tierra'],
  ['59', 'Sobretensión'],
  ['64', 'Falla a tierra (detección)'],
  ['67', 'Sobrecorriente direccional'],
  ['81O / 81U', 'Sobre / subfrecuencia'],
  ['86', 'Relé de bloqueo (lockout): requiere rearme manual'],
  ['87', 'Diferencial (generador, transformador)'],
];

// Cómo leer un plano eléctrico del barco
export const READING = [
  ['Portada e índice', 'Lista de hojas, revisión (Rev. A, B… o as-built) y leyenda de símbolos del fabricante. Revisa que trabajas con la última revisión.'],
  ['Hojas y columnas', 'Cada hoja tiene columnas numeradas (1–8) y a veces filas (A–F). Una referencia "12.4" = hoja 12, columna 4.'],
  ['Referencias cruzadas', 'Debajo de cada bobina hay una tabla con dónde están sus contactos (ej. 13-14 → 15.2). Junto a cada contacto se indica dónde está su bobina.'],
  ['Potencial / numeración de hilos', 'Cada hilo tiene un número que se mantiene igual a lo largo del circuito; búscalo en las marcas de los cables.'],
  ['Flechas de continuación', 'Una línea que termina con flecha y referencia (→ 7.3) continúa en esa hoja/columna.'],
  ['Regletas (X)', 'Planos de bornes: cada borne con su número, cable y destino. Esenciales para buscar señales en campo.'],
  ['Cables (W)', 'Lista de cables: número, tipo (ej. 3×2.5 mm², apantallado), origen y destino.'],
  ['Estado dibujado', 'Los contactos se dibujan en estado de reposo: sin tensión y sin accionar. Un "NA" dibujado abierto puede estar cerrado en servicio.'],
  ['Designación completa', '=Instalación +Ubicación -Equipo (ej. =PMS +ECR -K12). Te dice qué es y dónde está.'],
];
