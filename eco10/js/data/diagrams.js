// Diagramas SVG propios. Los colores siguen el nivel de tensión (ver leyenda).
// Todos son TÍPICOS, construidos con los datos de la especificación: confirma la disposición real con los planos as-built.

// ---------- Ayudas de dibujo ----------
const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
const T = (x, y, t, cls = '', anchor = 'middle') => {
  const lines = String(t).split('|');
  const lh = cls.includes('xs') ? 11 : cls.includes('s') ? 13 : 15;
  const y0 = y - ((lines.length - 1) * lh) / 2;
  return `<text x="${x}" y="${y0}" text-anchor="${anchor}" dominant-baseline="middle" class="${cls}">${lines
    .map((l, i) => `<tspan x="${x}" dy="${i ? lh : 0}">${esc(l)}</tspan>`).join('')}</text>`;
};
const B = (x, y, w, h, t = '', cls = '', tcls = 's') =>
  `<rect class="bx ${cls}" x="${x}" y="${y}" width="${w}" height="${h}" rx="7"/>` + (t ? T(x + w / 2, y + h / 2, t, tcls) : '');
const L = (pts, cls = '') => `<polyline class="ln ${cls}" points="${pts}"/>`;
const A = (pts, cls = '') => `<polyline class="ln ${cls}" points="${pts}" marker-end="url(#arr)"/>`;
const C = (cx, cy, r, t = '', cls = '', tcls = 'b') => `<circle class="bx ${cls}" cx="${cx}" cy="${cy}" r="${r}"/>` + (t ? T(cx, cy, t, tcls) : '');
const BRK = (x, y, cls = '') => `<rect class="bx ${cls}" x="${x - 7}" y="${y - 7}" width="14" height="14" rx="2"/>`;
const TX = (x, y, cls = '') => `<circle class="ln ${cls}" cx="${x}" cy="${y}" r="13"/><circle class="ln ${cls}" cx="${x}" cy="${y + 17}" r="13"/>`;
const HB = (x1, x2, y, cls) => `<line class="ln bus ${cls}" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;
const VL = (x, y1, y2, cls = '') => `<line class="ln ${cls}" x1="${x}" y1="${y1}" x2="${x}" y2="${y2}"/>`;
const HL = (x1, x2, y, cls = '') => `<line class="ln ${cls}" x1="${x1}" y1="${y}" x2="${x2}" y2="${y}"/>`;

// ---------- 1. Unifilar 690 V ----------
function sld() {
  let s = '';
  // Barras 690 V
  s += HB(40, 470, 230, 'c690') + HB(530, 960, 230, 'c690');
  s += T(45, 212, 'Barra 690 V AC – Sección A', 'b s', 'start') + T(955, 212, 'Barra 690 V AC – Sección B', 'b s', 'end');
  s += HL(470, 530, 230, 'c690') + BRK(500, 230, 'c690') + T(500, 254, 'Bus-tie', 'xs');
  // Generadores
  const gen = (x, n) => C(x, 92, 25, 'G' + n, 'c690') + T(x, 56, '1350 kW', 'xs') + VL(x, 117, 230, 'c690') + BRK(x, 170, 'c690');
  s += gen(80, 1) + gen(180, 2) + gen(620, 3) + gen(720, 4);
  // Baterías
  const ess = (x, n, extra = '') =>
    B(x - 38, 14, 76, 32, `ESS ${n}|172 kWh${extra}`, 'cdc', 'xs') + VL(x, 46, 66, 'cdc') + B(x - 32, 66, 64, 30, 'PCS|DC/AC', '', 'xs') + VL(x, 96, 230, 'c690') + BRK(x, 170, 'c690');
  s += ess(290, 1) + ess(395, 3, ' (?)') + ess(830, 2);
  // Consumidores 690 V
  const load = (x, box, lab) =>
    VL(x, 230, 280, 'c690') + BRK(x, 254, 'c690') + B(x - 30, 280, 60, 34, box, '', 'xs') + VL(x, 314, 372, 'c690') + C(x, 396, 23, 'M', 'c690') + T(x, 444, lab, 'xs');
  s += load(80, 'VFD', 'Azimutal BR|1470 kW') + load(180, 'Arranc.', 'Bow 1|700 kW') + load(280, 'Arr./VFD', 'FiFi 1|≈ 800 kW (?)');
  s += load(920, 'VFD', 'Azimutal ER|1470 kW') + load(820, 'Arranc.', 'Bow 2|700 kW') + load(720, 'Arr./VFD', 'FiFi 2|≈ 800 kW (?)');
  // Transformadores a 400 V
  const trf = (x) => VL(x, 230, 290, 'c690') + BRK(x, 254, 'c690') + TX(x, 300, 'c690') + VL(x, 330, 370, 'c400');
  s += trf(380) + trf(620);
  s += T(410, 300, '690/400', 'xs', 'start') + T(590, 300, '690/400', 'xs', 'end');
  // Barras 400 V
  s += HB(340, 470, 370, 'c400') + HB(530, 660, 370, 'c400') + HL(470, 530, 370, 'c400') + BRK(500, 370, 'c400');
  s += T(345, 356, '400/440 V – A', 'xs b', 'start') + T(655, 356, '400/440 V – B', 'xs b', 'end');
  s += A('350,370 350,410', 'c400 thin') + T(350, 425, 'Bombas|vent.', 'xs');
  s += A('650,370 650,410', 'c400 thin') + T(650, 425, 'HPU grúa|cubierta', 'xs');
  s += VL(400, 370, 392, 'c400') + TX(400, 400, 'c230') + T(420, 418, '230 V', 'xs', 'start');
  s += VL(600, 370, 392, 'c400') + TX(600, 400, 'c230') + T(580, 418, '230 V', 'xs', 'end');
  // ESB
  s += VL(455, 370, 560, 'c400') + BRK(455, 480, 'c400') + T(463, 480, 'Interconector', 'xs', 'start');
  s += HB(390, 640, 560, 'c400') + T(515, 545, 'Cuadro de EMERGENCIA (ESB)', 'xs b');
  s += C(600, 618, 22, 'EG', 'c400') + VL(600, 596, 560, 'c400') + BRK(600, 580, 'c400') + T(630, 618, '250 kW', 'xs', 'start');
  s += A('420,560 420,600', 'c400 thin') + T(420, 622, 'Alumbrado emerg.,|radio, nav, UPS', 'xs');
  s += T(518, 600, 'Enclavamiento|interconector ↔ EG', 'xs m');
  return s;
}

// ---------- 2. Niveles de tensión ----------
function voltages() {
  const row = (y, cls, fcls, title, text) =>
    `<rect class="bx" x="20" y="${y}" width="860" height="62" rx="8"/><rect class="${fcls}" x="20" y="${y}" width="10" height="62" rx="3"/>` +
    T(46, y + 20, title, 'b', 'start') + T(46, y + 44, text, 's m', 'start');
  let s = '';
  s += row(10, 'c690', 'f690', '690 V AC · 3φ · 60 Hz — barra principal', 'Gensets 4 × 1350 kW, PCS de baterías, VFD azimutales, bow thrusters, FiFi (?), transformadores');
  s += row(84, 'cdc', 'fdc', 'DC alto voltaje — ≈ 700–1000 V (baterías) · ≈ 930–1100 V (DC link de VFD)', 'Racks LFP y DC link de variadores: queda cargado después de abrir. Medir antes de tocar.');
  s += row(158, 'c400', 'f400', '400 V o 440 V AC · 3φ — servicio (confirmar)', 'Bombas, ventiladores, compresores, HPU de cubierta, cocina, HVAC, cuadro de emergencia (?)');
  s += row(232, 'c230', 'f230', '230 V AC · 1φ/3φ — alumbrado y pequeña fuerza', 'Alumbrado, enchufes, electrónica, cargadores de baterías, entradas de UPS');
  s += row(306, 'c24', 'f24', '24 V DC — control y seguridad', 'Control de interruptores y PLC, alarmas, F&G, GMDSS de reserva, arranque de motores, fuente transitoria');
  s += row(380, 'c230', 'f230', '230 V AC UPS — equipos críticos', 'DP (2 UPS, una por sección), PMS, navegación, AMS');
  s += T(450, 470, 'Corriente a 690 V: I = P / (√3 × 690 × cos φ) ≈ 1.05 A por kW con cos φ 0.8', 's');
  return s;
}

// ---------- 3. Arquitectura de baterías ----------
function ess() {
  let s = '';
  s += `<rect class="ln dash thin nofill" x="10" y="10" width="440" height="330" rx="10"/>` + T(230, 28, 'Cuarto de baterías', 's b');
  for (let i = 0; i < 3; i++) {
    const y = 50 + i * 80;
    s += B(25, y, 60, 50, 'Celdas|3.2 V', 'cdc', 'xs') + A(`85,${y + 25} 105,${y + 25}`, 'cdc') + B(105, y, 70, 50, 'Módulos|+ BMS', 'cdc', 'xs');
    s += A(`175,${y + 25} 195,${y + 25}`, 'cdc') + B(195, y, 110, 50, `Rack ${i + 1} (string)|BMS rack · 172 kWh`, 'cdc', 'xs');
    s += A(`305,${y + 25} 340,${y + 25}`, 'cdc');
  }
  s += B(340, 50, 95, 210, 'Caja DC|fusibles|contactores|precarga|seccionador', '', 'xs');
  s += B(25, 290, 95, 40, 'HVAC', '', 'xs') + B(130, 290, 95, 40, 'Off-gas / humo', '', 'xs') + B(235, 290, 95, 40, 'Extinción fija', '', 'xs') + B(340, 290, 95, 40, 'Vent. emerg.', '', 'xs');
  s += A('435,155 490,155', 'cdc') + T(462, 140, 'DC', 'xs');
  s += B(490, 120, 100, 70, 'PCS|DC ↔ AC|bidireccional', '', 'xs');
  s += A('590,155 625,155', 'c690') + TX(650, 140, 'c690') + A('665,155 700,155', 'c690');
  s += `<line class="ln bus c690" x1="710" y1="60" x2="710" y2="260"/>` + T(740, 160, 'Barra|690 V', 'xs b');
  s += B(470, 250, 140, 55, 'BMS de sistema|SOC · SOH · alarmas', 'cda', 'xs');
  s += L('540,250 540,190', 'cda dash thin') + L('470,277 440,277 440,240', 'cda dash thin');
  s += B(630, 300, 120, 45, 'PMS / EMS', 'cda', 'xs') + L('610,290 630,315', 'cda dash thin') + L('690,300 690,190 600,190', 'cda dash thin');
  return s;
}

// ---------- 4. Modos híbridos ----------
function hybrid() {
  let s = '';
  s += L('60,30 60,300 860,300', '') + T(30, 160, 'kW', 's') + T(460, 325, 'Tiempo', 's');
  s += HL(60, 860, 170, 'c690 dash') + T(865, 170, 'Generadores|(carga estable)', 'xs', 'start');
  const curve = 'M60,200 C120,190 140,90 200,100 S280,230 340,220 S420,60 480,80 S560,250 620,240 S700,120 760,130 S830,210 860,200';
  s += `<path d="${curve}" class="ln cdc" style="stroke-width:3"/>`;
  s += `<clipPath id="above"><rect x="60" y="0" width="800" height="170"/></clipPath><clipPath id="below"><rect x="60" y="170" width="800" height="130"/></clipPath>`;
  s += `<path d="${curve} L860,170 L60,170 Z" class="fdc" style="opacity:.28" clip-path="url(#above)"/>`;
  s += `<path d="${curve} L860,170 L60,170 Z" class="faccent" style="opacity:.28" clip-path="url(#below)"/>`;
  s += T(200, 75, 'Batería DESCARGA|(peak shaving)', 'xs b') + T(480, 50, 'Pico de grúa/thruster', 'xs');
  s += T(340, 255, 'Batería CARGA|(load levelling)', 'xs b');
  s += T(460, 352, 'Azul = demanda del barco · Rojo = generadores · Sombreado = lo que pone o toma la batería', 'xs m');
  return s;
}

// ---------- 5. VFD ----------
function vfd() {
  let s = '';
  s += `<line class="ln bus c690" x1="20" y1="40" x2="20" y2="160"/>` + T(20, 25, '690 V', 'xs b');
  s += A('20,100 60,100', 'c690') + B(60, 70, 100, 60, 'Transformador|12/24 pulsos|(opcional)', '', 'xs');
  s += A('160,100 200,100', 'c690') + B(200, 70, 110, 60, 'Rectificador|diodos o AFE', '', 'xs');
  s += A('310,100 350,100', 'cdc') + B(350, 60, 130, 80, 'DC link|precarga + condensadores|≈ 930–1100 V DC', 'cdc', 'xs');
  s += A('480,100 520,100', 'cdc') + B(520, 70, 110, 60, 'Inversor|IGBT (PWM)', '', 'xs');
  s += A('630,100 690,100', 'c690') + C(720, 100, 28, 'M', 'c690') + T(720, 145, 'Motor|inducción', 'xs');
  s += B(390, 165, 90, 34, 'Chopper|(si no hay AFE)', '', 'xs') + L('415,140 415,165', 'cdc thin');
  s += B(110, 225, 620, 50, 'Control del VFD: consigna DP/puente (rpm/par) · potencia permitida PMS (phase-back) · estado y alarmas → AMS/DP', 'cda', 'xs');
  s += L('255,225 255,130', 'cda dash thin') + L('575,225 575,130', 'cda dash thin');
  s += B(110, 290, 620, 34, 'Refrigeración: agua desionizada · bombas · intercambiador · conductividad · fugas', 'cwa', 'xs');
  s += T(410, 350, '⚠ Tras abrir: esperar descarga del DC link y medir DC+/DC− y cada polo a tierra', 'xs b');
  return s;
}

// ---------- 6. Azimutal ----------
function azi() {
  let s = '';
  const mand = ['Consola puente', 'cWing alerón', 'Joystick indep.', 'DP K-Pos'];
  mand.forEach((m, i) => { s += B(10, 20 + i * 52, 110, 38, m, '', 'xs') + A(`120,${39 + i * 52} 160,${39 + i * 52}`, 'cda thin'); });
  s += B(160, 30, 120, 170, 'PLC del thruster|selección de|puesto de mando|+ permisivos', 'cda', 'xs');
  s += A('280,70 330,70', 'cda') + B(330, 45, 110, 50, 'VFD propulsión|690 V', 'c690', 'xs');
  s += A('440,70 490,70', 'c690') + C(520, 70, 28, 'M', 'c690') + T(520, 113, '1470 kW', 'xs');
  s += L('548,70 600,70', '') + T(574, 58, 'eje', 'xs m');
  s += A('280,160 330,160', 'cda') + B(330, 135, 110, 50, 'Giro: VFD/motores|o bomba hidr.', '', 'xs');
  s += A('440,160 600,160', 'chy');
  s += `<rect class="bx" x="600" y="40" width="110" height="200" rx="10"/>` + T(655, 60, 'Unidad', 'xs b') + T(655, 75, 'azimutal', 'xs b');
  s += C(655, 140, 30, '360°', '', 's') + `<path class="ln" d="M640,215 l15,-20 l15,20 z"/>` + T(655, 228, 'hélice', 'xs');
  s += L('710,110 760,110 760,260 220,260 220,200', 'cda dash thin') + T(490, 272, 'Feedback de ángulo (encoder/resolver) y rpm (pick-up) → PLC y DP', 'xs');
  s += B(600, 285, 160, 45, 'Aceite: presión, nivel,|temperatura, agua', '', 'xs');
  return s;
}

// ---------- 7. Bow thruster CP ----------
function cp() {
  let s = '';
  s += B(10, 30, 120, 40, 'DP / puente', '', 'xs') + A('130,50 180,50', 'cda');
  s += B(180, 20, 140, 60, 'Controlador|del thruster', 'cda', 'xs');
  s += B(10, 110, 120, 40, 'PMS', 'cda', 'xs') + L('130,130 250,130 250,80', 'cda dash thin') + T(190, 120, 'permiso arranque', 'xs');
  s += A('320,50 380,50', 'cda') + T(350, 38, 'mA', 'xs') + B(380, 25, 120, 50, 'Servoválvula /|proporcional', 'chy', 'xs');
  s += A('500,50 560,50', 'chy') + B(560, 20, 120, 60, 'Cilindro|de paso (hub)', 'chy', 'xs');
  s += A('680,50 730,50', '') + `<g>${C(770, 50, 34, 'Palas', '', 's')}</g>`;
  s += L('620,80 620,160 250,160 250,80', 'cda dash thin') + T(435, 172, 'Feedback de paso (potenciómetro o 4–20 mA)', 'xs');
  s += B(380, 200, 120, 45, 'HPU: bomba|tanque · filtro', 'chy', 'xs') + L('440,200 440,75', 'chy');
  s += `<line class="ln bus c690" x1="40" y1="200" x2="40" y2="300"/>` + T(40, 188, '690 V', 'xs b');
  s += A('40,260 90,260', 'c690') + B(90, 238, 110, 44, 'Arrancador|(soft/Y-Δ/VFD)', '', 'xs') + A('200,260 250,260', 'c690');
  s += C(280, 260, 26, 'M', 'c690') + T(280, 300, '700 kW|velocidad fija', 'xs') + L('306,260 740,260 770,84', '') + T(560, 250, 'eje del motor', 'xs m');
  return s;
}

// ---------- 8. DP ----------
function dp() {
  let s = '';
  s += B(250, 10, 120, 44, 'K-Pos OS 1', 'cda', 'xs') + B(400, 10, 120, 44, 'K-Pos OS 2', 'cda', 'xs') + B(550, 10, 110, 44, 'cWing|(3 boxes)', 'cda', 'xs');
  s += HL(150, 760, 90, 'cda') + HL(150, 760, 110, 'cda dash') + T(770, 90, 'Net A', 'xs b', 'start') + T(770, 110, 'Net B', 'xs b', 'start');
  [310, 460, 605].forEach((x) => { s += VL(x - 6, 54, 90, 'cda thin') + VL(x + 6, 54, 110, 'cda thin dash'); });
  s += B(370, 140, 150, 60, 'K-Pos DPC-2|CPU A · CPU B', 'cda', 'xs b') + VL(440, 90, 140, 'cda thin') + VL(452, 110, 140, 'cda thin dash');
  const sens = ['DGPS 1', 'DGPS 2', 'Láser', 'Giro 1-3 (?)', 'MRU 1-3', 'Viento 1-3'];
  sens.forEach((n, i) => { s += B(10, 125 + i * 38, 110, 30, n, '', 'xs') + L(`120,${140 + i * 38} 200,${140 + i * 38} 200,170 370,170`, 'cda thin'); });
  const thr = ['Azimutal BR', 'Azimutal ER', 'Bow 1', 'Bow 2'];
  thr.forEach((n, i) => { s += B(650, 135 + i * 40, 120, 30, n, '', 'xs') + L(`520,170 600,170 600,${150 + i * 40} 650,${150 + i * 40}`, 'cda thin'); });
  s += B(300, 250, 120, 40, 'UPS 1 ← sección A', 'c230', 'xs') + B(470, 250, 120, 40, 'UPS 2 ← sección B', 'c230', 'xs');
  s += L('360,250 360,215 420,215 420,200', 'c230 thin') + L('530,250 530,215 470,215 470,200', 'c230 thin');
  s += B(300, 315, 120, 34, 'PMS (pot. disp.)', '', 'xs') + L('420,332 445,332 445,200', 'cda dash thin');
  s += B(470, 315, 120, 34, 'Joystick indep.', '', 'xs') + B(650, 315, 120, 34, 'Impresora', '', 'xs');
  return s;
}

// ---------- 9. Blackout recovery ----------
function blackout() {
  const steps = [
    ['1', 'BLACKOUT: barras principales sin tensión', 'red'],
    ['2', 'ESB sin tensión → arranca generador de emergencia (≤ 45 s)', ''],
    ['3', 'ESB alimentado: alumbrado emerg., comunicaciones, UPS siguen', ''],
    ['4', 'PMS arranca los gensets disponibles (pre-lubricación, etc.)', ''],
    ['5', 'Primer genset cierra en barra muerta (dead bus closing)', ''],
    ['6', 'Siguientes gensets sincronizan y conectan', ''],
    ['7', 'Reconexión de transformadores y cargas por prioridad', ''],
    ['8', 'Bombas auxiliares de thrusters, VFD "ready", thrusters disponibles', ''],
    ['9', 'DP disponible · ESB vuelve al principal · EG se enfría y para', 'accent'],
  ];
  let s = '';
  steps.forEach(([n, t, c], i) => {
    const y = 10 + i * 46;
    s += `<rect class="bx ${c}" x="60" y="${y}" width="560" height="34" rx="8"/>` + C(38, y + 17, 15, n, c, 'b s') + T(80, y + 17, t, 's', 'start');
    if (i < steps.length - 1) s += A(`340,${y + 34} 340,${y + 46}`, 'thin');
  });
  s += B(650, 60, 230, 120, 'Con baterías: el PCS puede|tomar carga en ms al perder|un genset y EVITAR el blackout|(según diseño y ASOG)', 'cdc', 'xs');
  s += B(650, 210, 230, 110, 'Registra en la prueba:|tiempo hasta EG en carga,|tiempo hasta 1er genset,|tiempo hasta thrusters', 'cda', 'xs');
  return s;
}

// ---------- 10. PMS: arranque/paro por carga ----------
function pms() {
  let s = '';
  s += `<rect class="bx" x="80" y="20" width="70" height="300" rx="6"/>`;
  const zone = (y1, y2, cls, op) => `<rect class="${cls}" x="80" y="${y1}" width="70" height="${y2 - y1}" style="opacity:${op}"/>`;
  s += zone(20, 50, 'fred', 0.6) + zone(50, 80, 'famber', 0.5) + zone(80, 200, 'faccent', 0.35) + zone(200, 320, 'fdc', 0.3);
  const mark = (y, p, t) => HL(70, 160, y, 'thin') + T(62, y, p, 'xs', 'end') + T(175, y, t, 's', 'start');
  s += mark(20, '105 %', 'Load shedding / phase-back inmediato');
  s += mark(50, '95 %', 'Arranque rápido del siguiente genset (pocos s)');
  s += mark(80, '85 %', 'Arranque del siguiente genset (≈ 10–20 s)');
  s += mark(200, '40 %', 'Paro del genset sobrante (≈ 5–10 min)');
  s += mark(320, '0 %', '');
  s += T(115, 140, 'Normal', 'xs b') + T(115, 260, 'Baja', 'xs b');
  s += T(115, 345, '% de carga de los gensets en línea', 'xs m');
  s += B(560, 90, 300, 150, 'Valores TÍPICOS de ejemplo.|Los reales están en el manual|del PMS y en el ASOG.|En DP se suele bloquear el paro|automático para no perder|redundancia.', 'amber', 'xs');
  return s;
}

// ---------- 11. Sincronización ----------
function sync() {
  let s = '';
  s += C(170, 170, 120, '', '') + C(170, 170, 4, '', 'faccent');
  for (let a = 0; a < 360; a += 30) {
    const r = (a * Math.PI) / 180;
    s += `<line class="ln thin" x1="${170 + 105 * Math.sin(r)}" y1="${170 - 105 * Math.cos(r)}" x2="${170 + 118 * Math.sin(r)}" y2="${170 - 118 * Math.cos(r)}"/>`;
  }
  s += `<path d="M170,170 L${170 + 120 * Math.sin(-0.17)},${170 - 120 * Math.cos(-0.17)} A120,120 0 0,1 ${170 + 120 * Math.sin(0.17)},${170 - 120 * Math.cos(0.17)} Z" class="faccent" style="opacity:.35"/>`;
  s += `<line class="ln accent" x1="170" y1="170" x2="${170 + 95 * Math.sin(-0.35)}" y2="${170 - 95 * Math.cos(-0.35)}" style="stroke-width:4" marker-end="url(#arr)"/>`;
  s += T(170, 32, '12 en punto = en fase', 'xs b') + T(170, 310, 'Gira a la derecha (FAST) = entrante más rápido', 'xs');
  s += T(330, 40, 'Condiciones para cerrar el interruptor', 'b', 'start');
  const c = ['Misma secuencia de fases (solo se comprueba en la instalación)', 'Tensión igual (± 5 % típico) — la ajusta el AVR', 'Frecuencia casi igual: el entrante un poco más rápido (≈ 0.1–0.2 Hz)', 'Ángulo de fase dentro de la ventana (≈ ± 10°)', 'Cerrar un poco ANTES de las 12 (compensa el tiempo del interruptor)', 'Al cerrar: el genset debe tomar carga, nunca potencia inversa'];
  c.forEach((t, i) => { s += T(330, 75 + i * 34, '• ' + t, 's', 'start'); });
  return s;
}

// ---------- 12. Sistema IT ----------
function it() {
  let s = '';
  s += TX(60, 90, 'c400') + T(60, 50, 'Secundario', 'xs') + T(60, 145, 'neutro NO a tierra', 'xs m');
  ['L1', 'L2', 'L3'].forEach((l, i) => { const y = 70 + i * 30; s += HL(80, 700, y, 'c400') + T(90, y - 9, l, 'xs b', 'start'); });
  s += HL(40, 760, 290, '') + T(400, 310, 'Casco / tierra (PE)', 'xs b');
  for (let x = 40; x <= 760; x += 30) s += `<line class="ln thin" x1="${x}" y1="290" x2="${x - 10}" y2="302"/>`;
  s += B(150, 170, 120, 60, 'IMD|monitor de|aislamiento', 'cda', 'xs') + L('210,170 210,130', 'cda') + L('210,230 210,290', 'cda');
  s += B(560, 150, 90, 50, 'Carga', '', 'xs') + L('580,70 580,150', 'c400 thin') + L('605,100 605,150', 'c400 thin') + L('630,130 630,150', 'c400 thin');
  s += `<g class="red"><line class="ln red" x1="420" y1="70" x2="420" y2="290" style="stroke-dasharray:4 4"/></g>` + T(420, 175, '⚡ 1ª falla|a tierra en L1', 's b');
  s += B(300, 330, 220, 26, '1ª falla: solo ALARMA, el servicio sigue', 'accent', 'xs');
  s += B(540, 330, 230, 26, '2ª falla en otra fase = CORTO → disparo', 'red', 'xs');
  return s;
}

// ---------- 13. Emergencia ----------
function emg() {
  let s = '';
  s += HB(30, 300, 60, 'c400') + T(165, 40, 'Cuadro principal (400/440 V)', 's b');
  s += VL(250, 60, 180, 'c400') + BRK(250, 120, 'c400') + T(262, 120, 'Interconector (NC)', 'xs', 'start');
  s += HB(150, 700, 180, 'c400') + T(360, 164, 'Cuadro de EMERGENCIA (ESB)', 's b');
  s += C(560, 70, 28, 'EG', 'c400') + T(605, 70, '250 kW', 'xs', 'start') + VL(560, 98, 180, 'c400') + BRK(560, 140, 'c400') + T(572, 140, 'ACB EG (NA)', 'xs', 'start');
  s += L('265,128 545,140', 'red dash thin') + T(330, 150, 'Enclavamiento', 'xs b');
  s += B(380, 30, 120, 50, 'Relé de mínima|tensión ESB', 'cda', 'xs') + L('440,80 440,175', 'cda dash thin') + L('500,55 532,62', 'cda dash thin') + T(470, 95, 'orden de arranque', 'xs');
  const loads = ['Alumbrado|emergencia', 'Nav lights|radio GMDSS', 'UPS DP / PMS', 'Bomba emerg. /|sentina', 'F&G / alarma|general'];
  loads.forEach((l, i) => { const x = 190 + i * 110; s += A(`${x},180 ${x},225`, 'c400 thin') + T(x, 250, l, 'xs'); });
  s += B(30, 280, 230, 50, 'Fuente transitoria 24 V DC|(cubre hasta que entra el EG)', 'c24', 'xs');
  s += T(290, 305, 'Back-feed ESB → principal (dead ship), si está diseñado', 'xs m', 'start');
  return s;
}

// ---------- 14. F&G causa-efecto ----------
function fg() {
  let s = '';
  const det = ['Humo (óptico)', 'Calor', 'Llama UV/IR', 'Gas / off-gas', 'Pulsador manual'];
  det.forEach((d, i) => { s += B(10, 20 + i * 54, 130, 38, d, '', 'xs') + A(`140,${39 + i * 54} 200,${39 + i * 54}`, 'cda thin'); });
  s += `<rect class="ln dash thin nofill" x="200" y="20" width="40" height="254" rx="18"/>` + T(220, 290, 'Lazo|en anillo', 'xs');
  s += A('240,147 290,147', 'cda') + B(290, 97, 150, 100, 'Panel F&G|matriz|causa-efecto', 'red', 's b');
  const out = ['Alarma general / PA / sirenas', 'Parada de ventiladores', 'Cierre de dampers', 'Cierre rápido de combustible', 'Parada bombas combustible/aceite', 'Prealarma extinción fija (liberación MANUAL)', 'Alarma a AMS / DP / puente'];
  out.forEach((o, i) => { const y = 15 + i * 42; s += L(`440,147 480,147 480,${y + 15} 510,${y + 15}`, 'cda thin') + B(510, y, 260, 30, o, '', 'xs'); });
  return s;
}

// ---------- 15. Grúa ----------
function crane() {
  let s = '';
  s += `<line class="ln bus c690" x1="20" y1="40" x2="20" y2="160"/>` + T(8, 25, '690/400 V', 'xs b', 'start');
  s += A('20,100 60,100', 'c690') + B(60, 75, 100, 50, 'Arrancadores|o VFD', '', 'xs') + A('160,100 200,100', 'c690') + C(225, 100, 24, 'M', 'c690') + A('249,100 285,100', '') + B(285, 75, 90, 50, 'Bombas|HPU', 'chy', 'xs');
  s += `<line class="ln dash" x1="400" y1="10" x2="400" y2="340"/>` + T(400, 355, 'Slip ring (parte fija / giratoria)', 'xs b');
  s += A('375,100 440,100', 'chy') + B(440, 70, 120, 60, 'Válvulas|proporcionales', 'chy', 'xs');
  const act = ['Izado principal', 'Izado auxiliar', 'Giro', 'Pluma / telescopio'];
  act.forEach((a, i) => { s += L(`560,100 590,100 590,${35 + i * 45} 620,${35 + i * 45}`, 'chy thin') + B(620, 20 + i * 45, 140, 32, a, '', 'xs'); });
  s += B(440, 200, 140, 60, 'PLC de grúa|LMI · modos Hs', 'cda', 'xs b') + L('500,200 500,130', 'cda dash thin');
  const sn = ['Celda de carga', 'Ángulo / extensión', 'Encoder de cable', 'Viento · límites'];
  sn.forEach((n, i) => { s += B(620, 210 + i * 34, 140, 28, n, '', 'xs') + L(`620,${224 + i * 34} 600,${224 + i * 34} 600,230 580,230`, 'cda thin'); });
  s += B(150, 200, 200, 40, 'E-stops: cabina, pedestal, portátil', 'red', 'xs') + B(150, 255, 200, 40, 'AOPS / MOPS · bajada de emergencia', 'amber', 'xs');
  return s;
}

// ---------- 16. HPU de cubierta ----------
function hpu() {
  let s = '';
  s += `<line class="ln bus c400" x1="20" y1="50" x2="20" y2="150"/>` + T(8, 35, '400/440 V', 'xs b', 'start');
  s += A('20,100 60,100', 'c400') + B(60, 78, 90, 44, 'Arrancador', '', 'xs') + A('150,100 190,100', 'c400') + C(215, 100, 24, 'M', 'c400');
  s += A('239,100 280,100', '') + B(280, 78, 90, 44, 'Bomba', 'chy', 'xs') + A('370,100 420,100', 'chy') + B(420, 70, 110, 60, 'Válvula de|control', 'chy', 'xs');
  s += A('530,100 580,100', 'chy') + B(580, 78, 100, 44, 'Motor hidr.', 'chy', 'xs') + A('680,100 720,100', '') + C(750, 100, 30, 'Tambor', '', 'xs');
  s += B(280, 170, 250, 40, 'Tanque · filtro · enfriador · calentador', 'chy', 'xs') + L('325,170 325,122', 'chy thin');
  s += B(580, 170, 170, 40, 'Freno (aplicado sin mando)', '', 'xs') + L('665,170 665,122', 'thin');
  s += B(60, 240, 300, 40, 'Sensores: presión · temperatura · nivel → panel/AMS', 'cda', 'xs') + B(420, 240, 330, 40, 'Mando local (joystick) + paro de emergencia', 'red', 'xs');
  return s;
}

// ---------- 17. Ósmosis inversa ----------
function ro() {
  let s = '';
  const st = [['Toma de mar', ''], ['Bomba|alimentación', 'c400'], ['Filtros|multimedia/5 µm', ''], ['Bomba|alta presión', 'c400'], ['Membranas|55–70 bar', 'cwa']];
  st.forEach(([t, c], i) => { const x = 10 + i * 140; s += B(x, 60, 115, 56, t, c, 'xs'); if (i < st.length - 1) s += A(`${x + 115},88 ${x + 140},88`, 'cwa'); });
  s += A('685,88 705,88', 'cwa') + B(705, 60, 110, 56, 'Salinómetro', 'cda', 'xs');
  s += A('760,116 760,170', 'cwa') + B(705, 170, 110, 46, 'Válvula|3 vías', '', 'xs');
  s += A('760,216 760,260', 'cwa') + T(760, 278, 'Tanque agua dulce|(UV/cloro)', 'xs');
  s += A('705,193 610,193', 'cwa') + T(560, 193, 'Rechazo (dump)|si salinidad alta', 'xs');
  s += A('627,116 627,150', 'cwa') + T(627, 165, 'Salmuera al mar', 'xs');
  return s;
}

// ---------- 18. 24 V DC y UPS ----------
function dc24() {
  let s = '';
  s += B(10, 20, 130, 40, '230 V AC (MSB)', 'c230', 'xs') + B(10, 80, 130, 40, '230 V AC (ESB)', 'c230', 'xs');
  s += A('140,40 190,60', 'c230') + A('140,100 190,80', 'c230') + B(190, 45, 120, 50, 'Cargador|rectificador', '', 'xs');
  s += A('310,70 360,70', 'c24') + B(360, 45, 100, 50, 'Baterías|24 V', 'c24', 'xs') + A('460,70 510,70', 'c24') + B(510, 40, 120, 60, 'Panel 24 V DC|(flotante + falla|a tierra)', 'c24', 'xs');
  const l = ['Control/PLC', 'Alarmas, F&G', 'GMDSS', 'Arranque'];
  l.forEach((t, i) => { s += L(`630,70 660,70 660,${25 + i * 30} 680,${25 + i * 30}`, 'c24 thin') + T(685, 25 + i * 30, t, 'xs', 'start'); });
  s += T(400, 160, 'UPS online (doble conversión)', 's b');
  s += B(10, 185, 120, 40, '230 V AC in', 'c230', 'xs') + A('130,205 170,205', 'c230') + B(170, 185, 100, 40, 'Rectificador', '', 'xs') + A('270,205 310,205', 'cdc') + B(310, 185, 90, 40, 'Batería', 'cdc', 'xs');
  s += A('400,205 440,205', 'cdc') + B(440, 185, 100, 40, 'Inversor', '', 'xs') + A('540,205 580,205', 'c230') + B(580, 185, 160, 40, '230 V AC: DP, PMS, nav', 'c230', 'xs');
  s += L('70,225 70,260 660,260 660,225', 'c230 dash thin') + T(365, 274, 'Bypass estático / manual (mantenimiento)', 'xs');
  return s;
}

// ---------- 19. Generador ----------
function gen() {
  let s = '';
  s += B(10, 70, 120, 70, 'Motor diésel|Cummins|1800 rpm', '', 'xs') + L('130,105 170,105', '');
  s += `<rect class="bx c690" x="170" y="40" width="200" height="130" rx="10"/>` + T(270, 55, 'Alternador síncrono', 'xs b');
  s += B(185, 70, 70, 34, 'Excitatriz', '', 'xs') + B(185, 115, 70, 40, 'Diodos|rotativos', '', 'xs') + B(275, 80, 80, 70, 'Estator|principal|(PT100)', 'c690', 'xs');
  s += A('370,115 420,115', 'c690') + B(420, 95, 70, 40, 'CT / VT', '', 'xs') + A('490,115 530,115', 'c690') + BRK(545, 115, 'c690') + T(545, 95, 'ACB', 'xs b');
  s += A('552,115 600,115', 'c690') + `<line class="ln bus c690" x1="610" y1="40" x2="610" y2="190"/>` + T(640, 115, 'Barra|690 V', 'xs b');
  s += B(180, 220, 110, 50, 'AVR', 'cda', 's b') + L('220,220 220,200 176,200 176,87 185,87', 'cda dash thin') + L('290,245 455,245 455,135', 'cda dash thin') + T(370, 258, 'sensado de tensión', 'xs');
  s += B(10, 220, 120, 50, 'ECU / governor|pick-up rpm', 'cda', 'xs') + L('70,220 70,140', 'cda dash thin');
  s += B(420, 290, 150, 44, 'Relé de protección|(51, 32, 27/59, 81, 40)', 'red', 'xs') + L('455,290 455,135', 'red dash thin') + L('545,290 545,122', 'red dash thin');
  s += B(180, 300, 200, 40, 'PMS: arranque, sincronización, reparto', 'cda', 'xs') + L('70,270 70,320 180,320', 'cda dash thin');
  return s;
}

// ---------- 20. LOTO ----------
function loto() {
  const st = ['Planificar: permiso de trabajo y fuentes de energía (AC, DC, hidráulica, mecánica)', 'Avisar al puente, jefe y operadores afectados', 'Parar el equipo de forma normal', 'Aislar: abrir y extraer interruptor / seccionador; cortar alimentaciones de control', 'Bloquear con candado personal y etiquetar (nombre, fecha, motivo)', 'Liberar energía almacenada: DC link, condensadores, acumuladores, muelles', 'VERIFICAR AUSENCIA DE TENSIÓN: probar detector → medir → volver a probar detector', 'Poner a tierra / cortocircuitar si aplica (alta energía, cables largos)', 'Trabajar · al terminar: retirar herramientas, quitar tierras, quitar candado, probar'];
  let s = '';
  st.forEach((t, i) => {
    const y = 8 + i * 42;
    s += C(28, y + 16, 15, String(i + 1), i === 6 ? 'red' : '', 'b s') + `<rect class="bx ${i === 6 ? 'red' : ''}" x="52" y="${y}" width="820" height="32" rx="8"/>` + T(64, y + 16, t, 's', 'start');
  });
  return s;
}

export const DIAGRAMS = [
  { id: 'sld', title: 'Unifilar típico de la planta 690 V (DP2, 2 secciones)', w: 1000, h: 660, draw: sld, legend: ['690', '400', 'dc', '230'], cap: 'Construido con los datos de la especificación: 4 gensets, 3 ESS con PCS, 2 azimutales con VFD, 2 bow thrusters, 2 FiFi. La sección exacta de cada equipo, la del ESS 3 y la alimentación de las bombas FiFi se deben CONFIRMAR con el unifilar as-built. Dibújalo de memoria cuando tengas el real.' },
  { id: 'voltages', title: 'Niveles de tensión del barco', w: 900, h: 490, draw: voltages, legend: ['690', 'dc', '400', '230', '24'], cap: 'Resumen de los niveles de tensión. 690 V y las baterías son de la especificación; 400/440 V y el resto son típicos y se deben confirmar.' },
  { id: 'ess', title: 'Arquitectura del sistema de baterías LFP', w: 800, h: 355, draw: ess, legend: ['dc', '690', 'data'], cap: 'Celdas → módulos → racks (3 × 172.2 kWh) → caja DC → PCS bidireccional → transformador → barra 690 V. BMS en tres niveles, conectado al PMS/EMS.' },
  { id: 'hybrid', title: 'Modos híbridos: peak shaving y load levelling', w: 960, h: 365, draw: hybrid, legend: ['690', 'dc'], cap: 'Los generadores trabajan estables; la batería entrega en los picos y se carga en los valles.' },
  { id: 'vfd', title: 'Variador de frecuencia (VFD) de propulsión', w: 780, h: 365, draw: vfd, legend: ['690', 'dc', 'data', 'water'], cap: 'Rectificador → DC link → inversor IGBT → motor. Control con consignas del DP y límite de potencia del PMS.' },
  { id: 'azi', title: 'Azimutal: mando, potencia y retroalimentación', w: 780, h: 340, draw: azi, legend: ['690', 'data', 'hyd'], cap: 'Cuatro puestos de mando, PLC del thruster, VFD de propulsión, sistema de giro y retroalimentación de ángulo y rpm hacia el DP.' },
  { id: 'cp', title: 'Bow thruster de paso variable (CP)', w: 820, h: 320, draw: cp, legend: ['690', 'data', 'hyd'], cap: 'Motor de velocidad fija con permiso del PMS; empuje controlado con el ángulo de palas mediante servoválvula y cilindro. Feedback de paso = falla típica en DP.' },
  { id: 'dp', title: 'Red y equipos del K-Pos DP-21', w: 800, h: 360, draw: dp, legend: ['data', '230'], cap: 'Redes A/B, DPC-2 redundante, sensores votados, 4 thrusters, 2 UPS de secciones distintas, enlace con PMS. Los girocompases no están en la especificación: confirmar.' },
  { id: 'blackout', title: 'Secuencia de recuperación de blackout', w: 900, h: 425, draw: blackout, legend: [], cap: 'Secuencia típica. Mide y registra los tiempos en la prueba de blackout con el jefe de máquinas.' },
  { id: 'pms', title: 'PMS: arranque y paro de generadores por carga', w: 900, h: 355, draw: pms, legend: [], cap: 'Umbrales de ejemplo. Confirma los reales en el PMS.' },
  { id: 'sync', title: 'Sincronización de un generador', w: 900, h: 330, draw: sync, legend: [], cap: 'Synchroscope y condiciones para cerrar el ACB del generador entrante.' },
  { id: 'it', title: 'Sistema IT (neutro aislado) y falla a tierra', w: 800, h: 365, draw: it, legend: ['400', 'data'], cap: 'Una falla a tierra no dispara pero hay que localizarla: la segunda en otra fase produce un cortocircuito.' },
  { id: 'emg', title: 'Cuadro y generador de emergencia', w: 760, h: 340, draw: emg, legend: ['400', '24', 'data'], cap: 'Interconector normalmente cerrado, ACB del EG normalmente abierto, enclavados. Arranque automático por mínima tensión en el ESB.' },
  { id: 'fg', title: 'Fuego y gas: detectores, panel y causa-efecto', w: 780, h: 310, draw: fg, legend: ['data'], cap: 'Detectores en lazo → panel F&G → acciones de la matriz causa-efecto.' },
  { id: 'crane', title: 'Grúa principal electrohidráulica', w: 780, h: 365, draw: crane, legend: ['690', 'hyd', 'data'], cap: 'HPU eléctrica, válvulas proporcionales, PLC con LMI y sensores, slip ring y seguridades.' },
  { id: 'hpu', title: 'Equipo de cubierta electrohidráulico (winch/molinete)', w: 790, h: 290, draw: hpu, legend: ['400', 'hyd', 'data'], cap: 'Motor eléctrico → bomba → válvula → motor hidráulico → tambor, con freno y paros de emergencia.' },
  { id: 'ro', title: 'Potabilizadora por ósmosis inversa', w: 830, h: 295, draw: ro, legend: ['400', 'water', 'data'], cap: '2 unidades × 15 m³/día.' },
  { id: 'dc24', title: '24 V DC y UPS', w: 760, h: 290, draw: dc24, legend: ['230', '24', 'dc'], cap: 'Cargadores alimentados desde principal y emergencia; UPS de doble conversión con bypass.' },
  { id: 'gen', title: 'Generador: alternador, AVR, governor y protecciones', w: 680, h: 350, draw: gen, legend: ['690', 'data'], cap: 'Lazos de control y protección de cada genset de 1350 kW.' },
  { id: 'loto', title: 'LOTO: aislamiento seguro paso a paso', w: 880, h: 390, draw: loto, legend: [], cap: 'Úsalo siempre en 690 V, en el DC de baterías y en el DC link de los VFD.' },
];

const LEG = { '690': ['--d-v690', '690 V AC'], '400': ['--d-v400', '400/440 V AC'], '230': ['--d-v230', '230 V AC'], dc: ['--d-dc', 'DC alto voltaje'], '24': ['--d-v24', '24 V DC'], data: ['--d-data', 'Señal / control'], hyd: ['--d-hyd', 'Hidráulica'], water: ['--d-water', 'Agua'] };

export function renderSvg(d) {
  return `<svg viewBox="0 0 ${d.w} ${d.h}" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${esc(d.title)}">
<defs><marker id="arr" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse"><path d="M0,0 L10,5 L0,10 z" fill="var(--d-line)"/></marker></defs>${d.draw()}</svg>`;
}
export function legendHtml(d) {
  if (!d.legend.length) return '';
  return `<div class="legend">${d.legend.map((k) => `<span><i style="background:var(${LEG[k][0]})"></i>${LEG[k][1]}</span>`).join('')}</div>`;
}

export { T, B, L, A, C, BRK, TX, HB, VL, HL, esc };
