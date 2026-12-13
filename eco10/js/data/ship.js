// Datos del buque tomados de la especificación HEA ECO 10, Revisión 01 (20/01/2026)
// y de la guía de estudio ETO. Lo marcado como "a confirmar" se debe verificar a bordo.

export const SHIP = {
  name: 'HEA ECO 10',
  type: 'Offshore Construction Vessel (OCV)',
  kpis: [
    ['69.8 m', 'Eslora total'],
    ['690 V AC', 'Barra principal'],
    ['4 × 1350 kW', 'Gensets Cummins'],
    ['≈ 500 kWh', 'Baterías LFP'],
    ['DPS-2', 'K-Pos DP-21'],
    ['100 POB', 'Personas'],
  ],
  groups: [
    {
      title: 'Clasificación y registro',
      rows: [
        ['Tipo', 'Offshore Construction Vessel'],
        ['Año', '2026'],
        ['Astillero', 'Fujian Mawei Shipbuilding, China'],
        ['Armador', 'HEA (Abu Dhabi, EAU)'],
        ['Bandera', 'Panamá'],
        ['IMO', '1096939'],
        ['Clase', 'ABS ✠ A1 (E) Offshore Support Vessel, SPS, ✠ AMS, FFV1, HYBRID IEPS [LEE, PMT], ESS-LIBATTERY ✠ DPS-2, UWILD, BWT, MLC-ACCOM, CRC, RW'],
      ],
    },
    {
      title: 'Dimensiones principales',
      rows: [
        ['Eslora total (LOA)', '69.8 m'],
        ['Eslora en flotación', '69.33 m'],
        ['Manga', '17.6 m'],
        ['Puntal', '6.0 m'],
        ['Calado de diseño', '3.5 m'],
        ['Calado de escantillón', '4.5 m'],
        ['Peso muerto', '2,000 t'],
        ['Cubierta de trabajo', '520 m²'],
        ['Carga en cubierta', '7.5 t/m²'],
        ['GRT / NRT', '3,173 / 951 t'],
      ],
    },
    {
      title: 'Capacidades',
      rows: [
        ['Combustible (fuel oil)', '648 m³'],
        ['Agua dulce', '958 m³'],
        ['Lastre / agua de perforación', '1500 m³'],
      ],
    },
    {
      title: 'Generación de energía',
      rows: [
        ['Generadores principales', '4 × Cummins CCFJ1350-Z-W-MTCM, 1350 kW @ 1800 rpm (5400 kW total)'],
        ['Generador de emergencia', '1 × Cummins CCFJ250-Y-W-MTCM, 250 kW @ 1800 rpm'],
        ['Baterías', '3 × 172.2 kWh (≈ 500 kWh), LFP con BMS, 690 V'],
        ['Frecuencia', '60 Hz (1800 rpm con alternador de 4 polos) — confirmar en placa'],
      ],
    },
    {
      title: 'Propulsión',
      rows: [
        ['Azimutales (popa)', '2 × TLAT2000WM, 1470 kW @ 1020 rpm'],
        ['Túneles de proa', '2 × TLTT165-CP (paso variable), 700 kW @ 1180 rpm, 110 kN'],
        ['Carga total de propulsión', '≈ 4340 kW (2 × 1470 + 2 × 700)'],
        ['Velocidad', '12 nudos @ 4.5 m de calado'],
      ],
    },
    {
      title: 'Posicionamiento dinámico',
      rows: [
        ['Sistema', 'Kongsberg K-Pos DP-21 (DPS-2)'],
        ['Estaciones de operador', '2 × K-Pos OS'],
        ['Controlador', '1 × K-Pos DPC-2 (doble redundante)'],
        ['Alerones', '1 × cWing terminal, 3 × cWing connection box'],
        ['UPS', '2'],
        ['Sensores', '2 × DGPS, 3 × MRU, 3 × anemómetro ultrasónico, 1 × referencia láser'],
        ['Otros', 'Joystick portátil (1), impresora (1)'],
      ],
    },
    {
      title: 'Grúas',
      rows: [
        ['Grúa principal', 'Pluma telescópica de 36 m'],
        ['Gancho principal Hs=1.5 m', '70 t @ 6.5–8.5 m · 20 t @ 20 m'],
        ['Gancho principal Hs=2.0 m', '50 t @ 6.5–8.5 m · 15 t @ 20 m'],
        ['Principal submarino 55 m (Hs=2 m)', '70 t @ 6.5–8.5 m · 20 t @ 20 m'],
        ['Auxiliar Hs=1.5 m', '10 t @ 7–30 m · 6 t @ 7–36 m'],
        ['Auxiliar Hs=2.0 m', '8 t @ 7–30 m · 5 t @ 7–36 m'],
        ['Auxiliar submarino 55 m (Hs=2 m)', '4 t @ 7–30 m · 2 t @ 7–36 m'],
        ['Personal (Hs=2 m)', '2 t @ 7–36 m'],
        ['Grúa auxiliar', '1 × de pedestal, 3 t @ 3.3–13.5 m'],
      ],
    },
    {
      title: 'Equipo de cubierta',
      rows: [
        ['Cabrestantes (capstan)', '2 × electrohidráulicos, verticales, 50 kN'],
        ['Tugger winch', '2 × electrohidráulicos, 1 tambor, 100 kN'],
        ['Molinete de ancla', '1 × electrohidráulico, 100 kN, cadena 44 mm'],
      ],
    },
    {
      title: 'Seguridad y contraincendio',
      rows: [
        ['Detección', 'Fuego y gas en todo el buque, requisitos MODU'],
        ['Botes salvavidas', '2 × 50 personas'],
        ['Balsas', '4 × 25 personas, inflables'],
        ['Monitores FiFi', '2 × 1200 m³/h (1 con espuma)'],
        ['Bombas FiFi', '2 × 1830 m³/h @ 117 m'],
      ],
    },
    {
      title: 'Auxiliares y habilitación',
      rows: [
        ['Planta de aguas negras', '1 × 100 personas/día'],
        ['Potabilizadora', '2 × 15 m³/día, ósmosis inversa (RO)'],
        ['Camarotes', '12 × 1, 20 × 2, 12 × 4 personas (100 POB)'],
        ['Instalaciones', 'Cocina, comedor, oficinas de cliente, sala de juntas, recreo, gimnasio, enfermería, lavandería, pañoles y talleres'],
      ],
    },
  ],
  keyFacts: [
    'La carga máxima de propulsión (≈ 4.3 MW) usa casi el 80 % de los 5.4 MW de generación.',
    'En DP2 con un generador fuera quedan 4.05 MW: el reparto de carga y la batería como reserva giratoria son críticos.',
    'Corriente nominal de cada genset a 690 V y cos φ 0.8 ≈ 1410 A (S ≈ 1690 kVA).',
    'Las bombas FiFi (2 × 1830 m³/h @ 117 m) necesitan ~ 750–800 kW cada una: averigua cómo se alimentan.',
  ],
};
