// Referencias generales: categorías, frecuencias, colores, tensiones, fórmulas, clase, inspecciones, checklists, vocabulario.

export const CATS = [
  { id: 'energia', icon: '⚡', name: 'Energía y planta eléctrica' },
  { id: 'propulsion', icon: '🌀', name: 'Propulsión' },
  { id: 'dp', icon: '🎯', name: 'Posicionamiento dinámico' },
  { id: 'seguridad', icon: '🔥', name: 'Seguridad y emergencia' },
  { id: 'cubierta', icon: '🏗️', name: 'Grúas y cubierta' },
  { id: 'auxiliares', icon: '💧', name: 'Auxiliares' },
  { id: 'puente', icon: '🧭', name: 'Puente, alarmas y comunicaciones' },
];

export const FREQ = {
  D: 'Diario', W: 'Semanal', M: 'Mensual', '3M': 'Trimestral', '6M': 'Semestral', '1A': 'Anual', '5A': '5 años', HRS: 'Por horas',
};
export const FREQ_ORDER = ['D', 'W', 'M', '3M', '6M', '1A', '5A', 'HRS'];
// Días que dura una tarea marcada como hecha antes de volver a pendiente.
export const FREQ_DAYS = { D: 1, W: 7, M: 30, '3M': 91, '6M': 182, '1A': 365, '5A': 1826, HRS: 3650 };

export const SRC = { s: ['Spec', 'tspec', 'Dato de la especificación del barco'], g: ['Guía', 'tspec', 'Calculado o de la guía de estudio'], t: ['Confirmar', 'ttyp', 'Valor típico: confirmar a bordo'] };

// ---------- Tensiones ----------
export const VOLTAGES = [
  { v: '690 V AC 3φ 60 Hz', cls: 't690', use: 'Barra principal: gensets, PCS de baterías, VFD de azimutales, bow thrusters, consumidores grandes, transformadores.', risk: 'Arco eléctrico de alta energía. EPP de arco, LOTO y verificación de ausencia de tensión obligatorios.', src: 'Especificación (690 V); 60 Hz por 1800 rpm' },
  { v: 'DC ≈ 700–1000 V (baterías)', cls: 'tdc', use: 'Racks de baterías LFP y entrada DC del PCS.', risk: 'No se puede apagar el banco: los bornes del rack siempre tienen tensión. Guantes dieléctricos y herramienta 1000 V.', src: 'Guía; confirmar valor real' },
  { v: 'DC link ≈ 930–1100 V', cls: 'tdc', use: 'Bus DC interno de los VFD.', risk: 'Condensadores cargados minutos después de abrir. Esperar el tiempo de la etiqueta y medir.', src: '1.35 × 690 V (diodos); mayor con AFE' },
  { v: '400 V o 440 V AC 3φ', cls: 't400', use: 'Servicio: bombas, ventiladores, compresores, HPU de cubierta, cocina, HVAC; posiblemente ESB.', risk: 'Igual de peligroso: LOTO siempre.', src: 'Confirmar a bordo' },
  { v: '230 V AC', cls: 't230', use: 'Alumbrado, enchufes, electrónica, cargadores, UPS.', risk: 'Sistema IT en barco: una fase a tierra no dispara.', src: 'Típico (puede ser 220 V)' },
  { v: '230 V AC UPS', cls: 't230', use: 'DP (2 UPS), PMS, navegación, AMS.', risk: 'Sigue con tensión aunque el cuadro esté abierto.', src: 'Especificación (2 UPS DP)' },
  { v: '24 V DC', cls: 't24', use: 'Control, alarmas, F&G, GMDSS, arranque de motores, fuente transitoria.', risk: 'Baja tensión pero corriente de cortocircuito de baterías muy alta.', src: 'Típico' },
  { v: '4–20 mA', cls: 't24', use: 'Señales de transmisores (presión, nivel, paso, ángulo) y consignas.', risk: '< 3.6 mA o > 21 mA = falla de lazo (NAMUR NE43).', src: 'Estándar de instrumentación' },
];

export const CURRENTS = [
  ['Genset 1350 kW', '1350', '0.8'],
  ['Azimutal 1470 kW', '1470', '0.95'],
  ['Bow thruster 700 kW', '700', '0.86'],
  ['FiFi ≈ 800 kW (estimado)', '800', '0.87'],
  ['Gen. emergencia 250 kW', '250', '0.8'],
];

// ---------- Colores ----------
export const COLORS = {
  cablesAC: [
    { name: 'IEC 60445 (actual)', items: [['L1', '#7b4a2a', 'Marrón'], ['L2', '#111111', 'Negro'], ['L3', '#8a8f98', 'Gris'], ['N', '#3b7ddd', 'Azul'], ['PE', 'gy', 'Verde-amarillo']] },
    { name: 'China GB (barras de cuadros chinos)', items: [['A / L1', '#f2c200', 'Amarillo'], ['B / L2', '#2b9a3e', 'Verde'], ['C / L3', '#d63031', 'Rojo'], ['N', '#74b9ff', 'Azul claro'], ['PE', 'gy', 'Verde-amarillo']] },
    { name: 'Antiguo europeo / UK (antes de 2004)', items: [['L1', '#d63031', 'Rojo'], ['L2', '#f2c200', 'Amarillo'], ['L3', '#3b7ddd', 'Azul'], ['N', '#111111', 'Negro'], ['PE', 'gy', 'Verde-amarillo']] },
    { name: 'EE. UU. (NEC, costumbre)', items: [['L1', '#111111', 'Negro (208/120)'], ['L2', '#d63031', 'Rojo'], ['L3', '#3b7ddd', 'Azul'], ['L1', '#7b4a2a', 'Marrón (480)'], ['L2', '#e67e22', 'Naranja'], ['L3', '#f2c200', 'Amarillo']] },
  ],
  cablesNote: 'El barco es de astillero chino (2026): es muy probable que las barras del cuadro estén en amarillo/verde/rojo (GB) y que los cables multipolares marinos tengan núcleos negros NUMERADOS (1, 2, 3) en vez de colores. Confirma siempre con el plano y marca las fases antes de desconectar.',
  cablesDC: [
    ['+', '#d63031', 'Rojo (más común) o marrón'],
    ['−', '#111111', 'Negro, azul o gris'],
    ['IS', '#74b9ff', 'Funda azul claro = circuito intrínsecamente seguro (Ex i)'],
    ['FR', '#e67e22', 'Funda naranja/roja: a menudo cable resistente al fuego (ver marcado IEC 60331)'],
  ],
  lamps: [
    ['#e03131', 'Rojo', 'Peligro, alarma, falla, parada. En cuadros marinos a veces = interruptor CERRADO (confirmar).'],
    ['#f59f00', 'Amarillo / ámbar', 'Advertencia, condición anormal.'],
    ['#2f9e44', 'Verde', 'Normal, en marcha, seguro. En cuadros marinos a veces = interruptor ABIERTO (confirmar).'],
    ['#1c7ed6', 'Azul', 'Acción obligatoria del operador.'],
    ['#f1f3f5', 'Blanco', 'Información, tensión presente.'],
  ],
  buttons: [
    ['#e03131', 'Rojo', 'Parada. Seta roja sobre fondo amarillo = parada de emergencia.'],
    ['#2f9e44', 'Verde', 'Marcha / arranque.'],
    ['#f59f00', 'Amarillo', 'Intervención en condición anormal, reset.'],
    ['#1c7ed6', 'Azul', 'Reset obligatorio.'],
    ['#495057', 'Negro / gris / blanco', 'Funciones generales.'],
  ],
  pipes: [
    ['#2b9a3e', 'Verde', 'Agua (mar, dulce, lastre, sentina; la banda indica cuál)'],
    ['#8b5a2b', 'Marrón', 'Combustible'],
    ['#f2c200', 'Amarillo', 'Aceite lubricante (y aceites en general, ver banda)'],
    ['#74c0fc', 'Azul claro', 'Aire y aire comprimido'],
    ['#e03131', 'Rojo', 'Contraincendio'],
    ['#adb5bd', 'Gris plata', 'Vapor'],
    ['#111111', 'Negro', 'Aguas negras / grises'],
    ['#c9a227', 'Ocre', 'Gases (excepto aire)'],
    ['#845ef7', 'Violeta', 'Ácidos y álcalis'],
  ],
  pipesNote: 'Colores básicos de ISO 14726. Las bandas secundarias identifican el fluido exacto: revisa la leyenda de tuberías del barco.',
  cylinders: [
    ['#f8f9fa', 'Blanco', 'Oxígeno'],
    ['#7a1f2b', 'Granate', 'Acetileno'],
    ['#111111', 'Negro', 'Nitrógeno'],
    ['#868e96', 'Gris', 'CO₂'],
    ['#1b5e20', 'Verde oscuro', 'Argón'],
    ['#7b4a2a', 'Marrón', 'Helio'],
  ],
  cylindersNote: 'Color de la ojiva según ISO 32 / EN 1089-3. Lee siempre la etiqueta.',
  extinguishers: [
    ['#e03131', 'Rojo', 'Agua'],
    ['#f3e5ab', 'Crema', 'Espuma'],
    ['#1c7ed6', 'Azul', 'Polvo seco'],
    ['#111111', 'Negro', 'CO₂ (el indicado para tableros eléctricos)'],
    ['#f2c200', 'Amarillo', 'Químico húmedo (cocina)'],
  ],
  extNote: 'Cuerpo rojo con banda o etiqueta de color (EN 3). En equipos eléctricos con tensión: CO₂ o polvo. Nunca agua o espuma.',
  signs: [
    ['#e03131', 'Rojo', 'Prohibición y equipo contraincendio'],
    ['#f2c200', 'Amarillo', 'Advertencia (peligro eléctrico ⚡)'],
    ['#1c7ed6', 'Azul', 'Obligación (usar EPP)'],
    ['#2b9a3e', 'Verde', 'Salvamento, salida, primeros auxilios'],
  ],
  alarms: [
    ['Alarma general', '7 pitidos cortos + 1 largo (campana/sirena). Ir al punto de reunión según el cuadro de obligaciones.'],
    ['Alarma de liberación de gas (CO₂/otro)', 'Sirena/alarma distinta y luz destellante en el cuarto protegido: EVACUAR de inmediato.'],
    ['Alarma de máquinas', 'Sirena y luz giratoria (normalmente ámbar) en máquinas y extensión a camarotes.'],
    ['Alarma de incendio', 'Señal propia del panel F&G (confirmar sonido en simulacro).'],
  ],
  alarmsNote: 'Los sonidos y colores exactos están en el cuadro de obligaciones (muster list) del barco: confírmalos en el primer simulacro.',
};

// ---------- Grados IP y zonas Ex ----------
export const IP = [
  ['IP2X / IP23', 'Cuadros en cuartos eléctricos secos'],
  ['IP44', 'Cuarto de máquinas (zonas sin chorros)'],
  ['IP55', 'Zonas con salpicaduras, cocina, lavandería'],
  ['IP56', 'Cubierta abierta (mares que embarcan)'],
  ['IP67 / IP68', 'Inmersión temporal / permanente'],
];
export const IP_NOTE = '1ª cifra: polvo/sólidos (0–6). 2ª cifra: agua (0–8). Al cerrar una caja en cubierta: junta en buen estado, todos los tornillos y prensaestopas apretados.';

// ---------- Fórmulas ----------
export const FORMULAS = [
  ['Potencia activa trifásica', 'P = √3 × V × I × cos φ', 'P en W, V entre fases'],
  ['Corriente trifásica', 'I = P / (√3 × V × cos φ)', 'A 690 V y cos φ 0.8: ≈ 1.05 A por kW'],
  ['Potencia aparente', 'S = √3 × V × I  ·  S = P / cos φ', 'kVA'],
  ['Potencia reactiva', 'Q = √(S² − P²)', 'kVAr'],
  ['Velocidad síncrona', 'n = 120 × f / p', '60 Hz, 4 polos → 1800 rpm'],
  ['Frecuencia del generador', 'f = n × p / 120', '1800 rpm, 4 polos → 60 Hz'],
  ['Deslizamiento', 's = (ns − n) / ns', 'Motores de inducción: 1–5 %'],
  ['Tensión DC link (diodos)', 'Vdc ≈ 1.35 × V línea', '690 V → ≈ 930 V DC'],
  ['Ley de Ohm', 'V = I × R  ·  P = V × I = I² × R', ''],
  ['Energía de batería', 'Autonomía (h) = kWh útiles / kW', '500 kWh a 1 MW ≈ 0.5 h'],
  ['Energía útil por SOC', 'kWh útiles = kWh × (SOC actual − SOC mínimo)', ''],
  ['Potencia de bomba', 'P (kW) = Q (m³/s) × H (m) × 9.81 × ρ / η', 'ρ ≈ 1.025 (agua de mar)'],
  ['Aislamiento mínimo (práctico)', 'R ≥ (kV + 1) MΩ a 40 °C', '690 V → ≈ 1.7 MΩ'],
  ['Corrección de aislamiento', 'R40 = Rt × 0.5^((40 − t)/10)', 'Se duplica por cada 10 °C menos'],
  ['Índice de polarización', 'PI = R10min / R1min', '> 2 bueno · < 1 malo'],
  ['PT100', 'R ≈ 100 × (1 + 0.00385 × t)', '0 °C = 100 Ω · 100 °C ≈ 138.5 Ω'],
  ['4–20 mA a valor', 'Valor = mín + (mA − 4)/16 × (máx − mín)', '12 mA = 50 %'],
  ['Caída de tensión 3φ', 'ΔV = √3 × I × L × (R cos φ + X sen φ)', 'Límite típico 6 %'],
];

// ---------- Notaciones de clase ----------
export const CLASS_NOTATIONS = [
  ['✠ A1 (E) Offshore Support Vessel', 'Casco y equipo bajo clase ABS como buque de apoyo offshore', 'General'],
  ['SPS', 'Código de buques para propósitos especiales (más de 12 personas especiales)', 'Media'],
  ['✠ AMS', 'Maquinaria bajo clase ABS', 'Alta'],
  ['FFV1', 'Buque contraincendio clase 1 (bombas, monitores, autoprotección)', 'Media'],
  ['HYBRID IEPS [LEE, PMT]', 'Sistema eléctrico híbrido integrado con almacenamiento; los corchetes son modos reconocidos', 'Muy alta'],
  ['ESS-LIBATTERY', 'Sistema de almacenamiento con baterías de litio', 'Muy alta'],
  ['✠ DPS-2', 'Posicionamiento dinámico con redundancia clase 2', 'Muy alta'],
  ['UWILD', 'Inspección submarina en lugar de dique seco', 'Baja'],
  ['BWT', 'Sistema de tratamiento de agua de lastre', 'Media'],
  ['MLC-ACCOM', 'Habilitación según Convenio de Trabajo Marítimo', 'Baja'],
  ['CRC', 'Cumplimiento con el Convenio de Hong Kong (reciclaje)', 'Baja'],
  ['RW', 'Notación adicional (confirmar significado en el certificado de clase)', '—'],
];

// ---------- Inspecciones ----------
export const SURVEYS = [
  { t: 'Visita anual de clase (ABS)', w: 'Cada año (± 3 meses)', eto: ['Generador de emergencia: arranque automático y carga', 'Alumbrado de emergencia, luces de navegación', 'Prueba de alarmas de máquinas (AMS) y paros de seguridad', 'Aislamiento general y registros', 'Paradas remotas de ventilación y combustible', 'Estado de cuadros, cables y cajas de conexión'] },
  { t: 'Renovación de clase', w: 'Cada 5 años', eto: ['Pruebas de protecciones de generadores (inyección)', 'Prueba de carga de grúas', 'Revisión completa de maquinaria eléctrica según plan', 'Pruebas de todos los sistemas bajo notaciones adicionales'] },
  { t: 'DP annual trials', w: 'Cada año (IMCA M190 / clase)', eto: ['FMEA proving: falla de cada sensor, referencia, red, UPS, thruster', 'Pérdida de una sección de barra (worst-case failure)', 'Blackout y recuperación', 'Phase-back y load shedding', 'Cerrar hallazgos de años anteriores'] },
  { t: 'ESS / sistema híbrido', w: 'Anual (clase) + fabricante', eto: ['Registros de SOH y capacidad', 'Prueba de BMS, alarmas y paradas de emergencia', 'Detección de off-gas, extinción y ventilación del cuarto', 'Modos híbridos con pérdida de generador'] },
  { t: 'Seguridad del buque (SOLAS) – bandera/clase', w: 'Anual', eto: ['Detección de incendios: prueba de detectores', 'Alarma general y PA', 'Alumbrado de emergencia y de embarque', 'Pescantes de botes (parte eléctrica)'] },
  { t: 'Inspección de radio', w: 'Anual', eto: ['GMDSS y baterías de reserva', 'EPIRB, SART, VHF portátiles', 'Registro de radio', 'VDR APT (prueba anual)'] },
  { t: 'Grúas', w: 'Anual + prueba de carga cada 5 años', eto: ['LMI, AOPS/MOPS, límites, paradas de emergencia', 'Bajada de emergencia', 'Registros de mantenimiento'] },
  { t: 'Port State Control (PSC)', w: 'En cualquier puerto, sin aviso', eto: ['Ver checklist PSC eléctrico'] },
  { t: 'Auditoría ISM / del armador', w: 'Anual / según SMS', eto: ['PMS (mantenimiento planificado) al día', 'Registros de pruebas y permisos de trabajo', 'Procedimientos LOTO aplicados'] },
];

// ---------- Checklists interactivos ----------
export const CHECKLISTS = [
  { id: 'llegada', icon: '🧳', t: 'Primera semana a bordo', items: [
    'Recorrido completo: cuarto de máquinas, cuarto de cuadros, cuarto de baterías, cuartos de VFD, puente, sala de DP',
    'Conseguir el unifilar, los planos eléctricos as-built y los manuales de cada fabricante',
    'Dibujar el unifilar de memoria',
    'Verificar repuestos eléctricos entregados contra la lista del astillero',
    'Revisar el punch list pendiente del astillero y de la clase',
    'Contactos de ingenieros de servicio (Kongsberg, PMS, baterías, VFD, grúa)',
    'Revisar garantías: qué no se debe abrir sin el fabricante',
    'Llenar la sección "Datos a confirmar" de esta app',
    'Ubicar paneles: F&G, ESD, luces de navegación, IMD, UPS',
    'Conocer el procedimiento de emergencia del cuarto de baterías',
  ] },
  { id: 'traslado', icon: '🚢', t: 'Antes y durante el traslado (China → India)', items: [
    'Prueba de blackout y recuperación con el jefe',
    'Prueba del generador de emergencia con carga',
    'Revisar alarmas activas y suprimidas en el AMS',
    'Medir aislamiento de motores grandes y anotar valores base',
    'Termografía de tableros con carga (si hay cámara)',
    'Registrar SOC, SOH y temperaturas de batería a diario (línea base)',
    'Fotos de tableros y etiquetas antes de cualquier cambio',
    'Lista de defectos de garantía con fecha',
  ] },
  { id: 'predp', icon: '🎯', t: 'Checklist pre-DP / llegada a campo (parte ETO)', items: [
    'Generadores necesarios en línea según ASOG; bus-tie en la posición del ASOG',
    'SOC de batería por encima del mínimo para DP; sin alarmas BMS/PCS',
    'UPS 1 y 2 en normal (no bypass), alimentadas de secciones distintas',
    'Redes A y B sin alarmas; DPC-2 online/standby OK',
    'Sensores: 3 giros, 3 MRU, 3 vientos sin alarmas',
    'Referencias: 2 DGPS con buena calidad, láser con reflectores',
    'Prueba de thrusters: rpm/paso y ángulo, comparando local, puente y DP',
    'Joystick independiente y cWing probados',
    'Comunicaciones DP (teléfonos, radios) probadas',
    'Sin trabajos de mantenimiento que afecten la redundancia',
  ] },
  { id: 'eg', icon: '🚨', t: 'Prueba del generador de emergencia', items: [
    'Avisar al puente y al jefe; anotar hora',
    'Comprobar nivel de combustible, aceite, refrigerante y calentador',
    'Simular falta de tensión en ESB (abrir interconector) según procedimiento',
    'Medir tiempo hasta tensión y hasta cierre en barra (≤ 45 s)',
    'Verificar alumbrado de emergencia y consumidores esenciales',
    'Revisar tensión, frecuencia, presión de aceite y temperaturas con carga',
    'Volver a alimentación principal; dejar enfriar el motor',
    'Dejar el selector en AUTO',
    'Registrar en el logbook y en el PMS',
  ] },
  { id: 'blackout', icon: '⚫', t: 'Prueba de blackout', items: [
    'Plan aprobado por capitán y jefe; barco en zona segura, fuera de DP',
    'Avisar a toda la tripulación (ascensor, cocina, grúa)',
    'Cronómetro listo; personas en ECR, ESB, cuarto del EG y puente',
    'Provocar blackout según procedimiento',
    'Registrar: tiempo EG en barra, primer genset en barra, cargas, thrusters disponibles',
    'Revisar alarmas y eventos del PMS',
    'Verificar que todos los consumidores críticos se recuperaron',
    'Informe con tiempos y anomalías',
  ] },
  { id: 'psc', icon: '🧾', t: 'PSC: deficiencias eléctricas más comunes', items: [
    'Generador de emergencia arranca y toma carga en ≤ 45 s',
    'Alumbrado de emergencia y de baja ubicación funcionando',
    'Luces de navegación y panel de alarma OK',
    'Ninguna falla a tierra sin investigar (IMD normal)',
    'Cajas de conexión cerradas, sin tapas faltantes, prensaestopas completos',
    'Bandejas de cables sin daños, cables sujetos, pasos de mamparo sellados',
    'Alfombras aislantes en cuadros; señales de peligro visibles',
    'Cuarto de baterías ventilado y señalizado',
    'Detección de incendios sin fallas ni zonas desconectadas',
    'Alarmas de máquinas probadas; ninguna inhibida sin justificación',
    'GMDSS, EPIRB, SART, VDR con pruebas al día',
    'Paradas remotas de ventilación y combustible funcionan',
    'Registros de mantenimiento y de pruebas al día',
  ] },
  { id: 'docs', icon: '📚', t: 'Documentos que debes pedir', items: [
    'Unifilar (single line diagram) as-built',
    'Planos eléctricos y de cableado as-built',
    'Estudio de cortocircuito y de selectividad de protecciones',
    'Manuales: PMS, cuadros, VFD, thrusters, baterías/PCS/BMS, generadores',
    'DP FMEA y proving trials',
    'DP annual trials y programa de pruebas de entrega',
    'ASOG / CAMO',
    'Manual de K-Pos y lista de alarmas',
    'DP capability plots',
    'Matriz causa-efecto de F&G',
    'Lista de load shedding y prioridades',
    'Certificados de clase (para LEE y PMT)',
    'Plan de emergencia del cuarto de baterías',
  ] },
  { id: 'antes', icon: '🦺', t: 'Antes de trabajar en 690 V o en DC', items: [
    'Permiso de trabajo aprobado',
    'Identificar TODAS las fuentes (otra sección, ESB, batería, UPS, retroalimentación de motor)',
    'Avisar al puente y al jefe (y al DPO si afecta DP)',
    'EPP de arco según etiqueta, guantes dieléctricos, careta',
    'Detector de tensión probado (antes y después)',
    'LOTO aplicado con candado personal y etiqueta',
    'DC link / condensadores descargados y medidos',
    'Puesta a tierra si aplica',
    'Herramienta aislada 1000 V',
    'Segunda persona presente',
  ] },
];

// ---------- Plan de estudio ----------
export const STUDY = [
  ['Semana 1', 'Planta eléctrica 690 V, PMS, protecciones y blackout recovery', 'Explicar en inglés cómo recupera el barco un blackout', ['msb', 'pms', 'gen', 'emg']],
  ['Semana 2', 'Baterías LFP, BMS, PCS y modos híbridos', 'Dibujar la arquitectura de batería y nombrar 5 alarmas del BMS', ['ess', 'hybrid']],
  ['Semana 3', 'VFD, azimutales y bow thrusters CP', 'Diagnosticar 4 fallas típicas de thruster', ['vfd', 'azi', 'bow']],
  ['Semana 4', 'DP2: FMEA, ASOG, trials, integración con batería + repaso', 'Explicar qué pasa en DP si cae una barra completa', ['dp', 'dpsens']],
];

// ---------- Frases útiles ----------
export const PHRASES = [
  ['Can I get a copy of the single line diagram and the as-built drawings?', '¿Me pueden dar copia del unifilar y de los planos as-built?'],
  ['Which switchboard section is this thruster fed from?', '¿De qué sección del cuadro se alimenta este thruster?'],
  ['What is the minimum battery SOC for DP operations?', '¿Cuál es el SOC mínimo de batería para operar en DP?'],
  ['Is the bus tie open or closed during DP?', '¿El bus-tie está abierto o cerrado en DP?'],
  ['Who is the service contact for the battery system?', '¿Quién es el contacto de servicio del sistema de baterías?'],
  ["I'd like to be present during the blackout test.", 'Me gustaría estar presente en la prueba de blackout.'],
  ['This item is still open on the punch list.', 'Este punto sigue abierto en la lista de pendientes.'],
  ['The equipment is isolated, locked and tagged out.', 'El equipo está aislado, bloqueado y etiquetado.'],
  ['I have verified zero energy.', 'He verificado ausencia de energía.'],
  ['We have an earth fault on the 690 V switchboard.', 'Tenemos una falla a tierra en el cuadro de 690 V.'],
  ['The insulation resistance is below the limit.', 'La resistencia de aislamiento está por debajo del límite.'],
  ['Please put the thruster in local and block it from DP.', 'Por favor pongan el thruster en local y bloqueado para el DP.'],
  ['The pitch feedback is out of calibration.', 'El feedback de paso está descalibrado.'],
  ['Requesting permission to start the bow thruster.', 'Solicito permiso para arrancar el bow thruster.'],
];
