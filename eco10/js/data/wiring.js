// Diagramas de conexiones (motores, arrancadores, sensores, megger, curvas) y contenido de Motores y Protecciones.
import { T, B, L, A, C, VL, HL } from './diagrams.js';

// ---------- Ayudas: contactos verticales de y a y+40 ----------
const NO = (x, y, cls = '') => VL(x, y, y + 12, cls) + L(`${x},${y + 28} ${x - 10},${y + 11}`, cls) + VL(x, y + 28, y + 40, cls);
const NC = (x, y, cls = '') => VL(x, y, y + 12, cls) + HL(x, x + 12, y + 12, cls) + L(`${x},${y + 28} ${x + 13},${y + 9}`, cls) + VL(x, y + 28, y + 40, cls);
const MAIN = (x, y, cls = '') => VL(x, y, y + 10, cls) + `<path class="ln ${cls}" d="M${x - 6},${y + 14} a6,6 0 0,1 12,0"/>` + L(`${x},${y + 28} ${x - 10},${y + 12}`, cls) + VL(x, y + 28, y + 40, cls);
const BRKR = (x, y, cls = '') => VL(x, y, y + 12, cls) + L(`${x - 5},${y + 7} ${x + 5},${y + 17}`, cls) + L(`${x + 5},${y + 7} ${x - 5},${y + 17}`, cls) + L(`${x},${y + 28} ${x - 10},${y + 12}`, cls) + VL(x, y + 28, y + 40, cls);
const PB = (x, y) => `<line class="ln dash thin" x1="${x - 7}" y1="${y + 20}" x2="${x - 26}" y2="${y + 20}"/>` + L(`${x - 22},${y + 14} ${x - 26},${y + 14} ${x - 26},${y + 26} ${x - 22},${y + 26}`, 'thin');
const COIL = (x, y, lab) => `<rect class="bx" x="${x - 16}" y="${y}" width="32" height="26" rx="2"/>` + T(x, y + 13, lab, 'xs b');
const LAMP = (x, y, cls = '') => `<circle class="ln ${cls}" cx="${x}" cy="${y + 14}" r="12"/>` + L(`${x - 8},${y + 6} ${x + 8},${y + 22}`, 'thin') + L(`${x + 8},${y + 6} ${x - 8},${y + 22}`, 'thin');
const DOT = (x, y) => `<circle cx="${x}" cy="${y}" r="3.5" style="fill:var(--d-line)"/>`;
const OL3 = (xs, y) => `<rect class="ln dash thin" x="${xs[0] - 16}" y="${y}" width="${xs[2] - xs[0] + 32}" height="40" fill="none"/>` + xs.map((x) => L(`${x},${y} ${x},${y + 8} ${x + 6},${y + 8} ${x + 6},${y + 18} ${x - 6},${y + 18} ${x - 6},${y + 28} ${x},${y + 28} ${x},${y + 40}`)).join('');
const link3 = (xs, y) => `<line class="ln dash thin" x1="${xs[0] - 6}" y1="${y}" x2="${xs[2] - 4}" y2="${y}"/>`;

// ---------- Caja de bornes estrella / triángulo ----------
function stardelta() {
  let s = '';
  const box = (ox, title, star) => {
    let g = `<rect class="bx" x="${ox}" y="40" width="260" height="190" rx="10"/>` + T(ox + 130, 22, title, 'b');
    const xs = [ox + 60, ox + 130, ox + 200];
    const top = ['W2', 'U2', 'V2'], bot = ['U1', 'V1', 'W1'];
    if (star) g += `<rect class="faccent" x="${xs[0]}" y="85" width="${xs[2] - xs[0]}" height="10" rx="4" style="opacity:.9"/>`;
    else xs.forEach((x) => { g += `<rect class="faccent" x="${x - 5}" y="90" width="10" height="80" rx="4" style="opacity:.9"/>`; });
    xs.forEach((x, i) => { g += `<circle class="bx" cx="${x}" cy="90" r="14"/>` + T(x, 90, top[i], 'xs b') + `<circle class="bx" cx="${x}" cy="170" r="14"/>` + T(x, 170, bot[i], 'xs b'); });
    xs.forEach((x, i) => { g += A(`${x},280 ${x},186`, 'c690') + T(x, 292, 'L' + (i + 1), 'xs b'); });
    return g;
  };
  s += box(20, 'ESTRELLA (Y)', true) + box(330, 'TRIÁNGULO (Δ)', false);
  s += T(150, 248, 'Puente horizontal arriba (W2-U2-V2)', 'xs') + T(460, 248, '3 puentes verticales (W2-U1, U2-V1, V2-W1)', 'xs');
  s += B(620, 40, 190, 230, 'Placa: 400 Δ / 690 Y V|→ red de 690 V: ESTRELLA|→ red de 400 V: TRIÁNGULO||En estrella cada devanado|recibe V/√3.||Cambiar giro: intercambiar|DOS fases de entrada.', 'amber', 'xs');
  s += T(410, 320, 'Disposición estándar IEC de la caja de bornes: fila superior W2 U2 V2, inferior U1 V1 W1', 'xs m');
  return s;
}

// ---------- Arranque directo (DOL): potencia + mando ----------
function dol() {
  const xs = [60, 90, 120];
  let s = '';
  xs.forEach((x, i) => { s += T(x, 14, 'L' + (i + 1), 'xs b') + VL(x, 22, 50, 'c400') + BRKR(x, 50, 'c400') + VL(x, 90, 120, 'c400') + MAIN(x, 120, 'c400') + VL(x, 160, 180, 'c400'); });
  s += link3(xs, 70) + link3(xs, 140) + OL3(xs, 180);
  xs.forEach((x) => { s += VL(x, 220, 262, 'c400'); });
  s += L('60,262 74,282', 'c400') + L('120,262 106,282', 'c400') + C(90, 300, 26, 'M|3~', 'c400', 's b');
  s += T(150, 70, 'Q1 guardamotor', 'xs', 'start') + T(150, 140, 'K1 contactor', 'xs', 'start') + T(150, 200, 'F1 relé térmico', 'xs', 'start') + T(130, 300, 'M1', 'xs b', 'start');
  // Mando
  s += HL(260, 790, 30, 'c24') + T(265, 18, 'L+ / L (mando 24 V DC o 230 V AC)', 'xs b', 'start') + HL(260, 790, 440, 'c24') + T(265, 455, '0 V / N', 'xs b', 'start');
  const x = 340;
  s += VL(x, 30, 50, 'c24') + `<rect class="ln c24" x="${x - 6}" y="50" width="12" height="26" fill="none"/>` + VL(x, 50, 76, 'c24') + T(x + 14, 63, 'F2 fusible', 'xs', 'start') + VL(x, 76, 90, 'c24');
  s += NC(x, 90, 'c24') + PB(x, 90) + T(x + 18, 110, 'S0 PARO (NC)', 'xs', 'start');
  s += VL(x, 130, 150, 'c24') + DOT(x, 150) + NO(x, 150, 'c24') + PB(x, 150) + T(x - 34, 170, 'S1 MARCHA', 'xs', 'end');
  s += L(`${x},150 ${x + 70},150 ${x + 70},160`, 'c24') + NO(x + 70, 160, 'c24') + L(`${x + 70},200 ${x + 70},205 ${x},205`, 'c24') + T(x + 84, 180, 'K1 13-14|autorretención', 'xs', 'start');
  s += VL(x, 190, 220, 'c24') + DOT(x, 205) + NC(x, 220, 'c24') + T(x + 18, 240, 'F1 95-96', 'xs', 'start');
  s += VL(x, 260, 300, 'c24') + COIL(x, 300, 'K1') + VL(x, 326, 440, 'c24') + T(x + 22, 313, 'A1-A2', 'xs', 'start');
  const x2 = 580;
  s += VL(x2, 30, 160, 'c24') + NO(x2, 160, 'c24') + T(x2 + 14, 180, 'K1 23-24', 'xs', 'start') + VL(x2, 200, 300, 'c24') + LAMP(x2, 300, 'accent') + VL(x2, 328, 440, 'c24') + T(x2, 350, 'H1 MARCHA|(verde)', 'xs');
  const x3 = 720;
  s += VL(x3, 30, 220, 'c24') + NO(x3, 220, 'c24') + T(x3 - 14, 240, 'F1 97-98', 'xs', 'end') + VL(x3, 260, 300, 'c24') + LAMP(x3, 300, 'amber') + VL(x3, 328, 440, 'c24') + T(x3, 350, 'H2 DISPARO|térmico', 'xs');
  return s;
}

// ---------- Estrella-triángulo: potencia ----------
function ystart() {
  const xs = [80, 110, 140];
  let s = '';
  xs.forEach((x, i) => { s += T(x, 14, 'L' + (i + 1), 'xs b') + VL(x, 22, 40, 'c400') + BRKR(x, 40, 'c400') + VL(x, 80, 90, 'c400') + MAIN(x, 90, 'c400') + VL(x, 130, 140, 'c400'); });
  s += link3(xs, 60) + link3(xs, 110) + OL3(xs, 140) + T(40, 60, 'Q1', 'xs b') + T(40, 110, 'KM', 'xs b') + T(40, 160, 'F1', 'xs b');
  xs.forEach((x) => { s += VL(x, 180, 250, 'c400'); });
  s += `<rect class="bx c400" x="60" y="250" width="100" height="80" rx="8"/>` + T(110, 290, 'M 3~', 's b');
  ['U1', 'V1', 'W1'].forEach((n, i) => { s += T(xs[i], 262, n, 'xs'); });
  ['U2', 'V2', 'W2'].forEach((n, i) => { s += T(xs[i], 318, n, 'xs'); });
  // Taps hacia KΔ (después de F1)
  const kd = [300, 330, 360];
  [[80, 200], [110, 212], [140, 224]].forEach(([x, y], i) => { s += DOT(x, y) + L(`${x},${y} ${kd[i]},${y} ${kd[i]},236`, 'c400'); });
  kd.forEach((x) => { s += MAIN(x, 236, 'c400'); });
  s += link3(kd, 256) + T(395, 256, 'KΔ', 'xs b', 'start');
  // Bornes de abajo a horizontales
  const hy = { U2: 360, V2: 372, W2: 384 };
  s += L('80,330 80,360 560,360', 'c400') + L('110,330 110,372 590,372', 'c400') + L('140,330 140,384 620,384', 'c400');
  // KΔ: L1→W2, L2→U2, L3→V2
  s += L(`300,276 300,${hy.W2}`, 'c400') + DOT(300, hy.W2) + L(`330,276 330,${hy.U2}`, 'c400') + DOT(330, hy.U2) + L(`360,276 360,${hy.V2}`, 'c400') + DOT(360, hy.V2);
  // KY
  const ky = [560, 590, 620];
  s += DOT(560, 360) + DOT(590, 372) + DOT(620, 384);
  ky.forEach((x) => { s += VL(x, x === 560 ? 360 : x === 590 ? 372 : 384, 396, 'c400') + MAIN(x, 396, 'c400'); });
  s += link3(ky, 416) + HL(560, 620, 436, 'c400') + T(650, 416, 'KY', 'xs b', 'start') + T(590, 452, 'punto de estrella', 'xs');
  s += B(430, 40, 380, 170, 'Secuencia:|1) Marcha: cierran KM + KY → ESTRELLA (≈ 1/3 de corriente y par)|2) Temporizador KT (≈ 5–15 s): abre KY|3) Breve pausa (≈ 50 ms) y cierra KΔ → TRIÁNGULO||Enclavamiento eléctrico y mecánico KY ↔ KΔ: nunca juntos (cortocircuito).|El motor debe ser Δ a la tensión de la red (ej. 690 Δ en red 690 V).', 'amber', 'xs');
  return s;
}

// ---------- Inversor de giro ----------
function rev() {
  const xs = [70, 100, 130];
  let s = '';
  xs.forEach((x, i) => { s += T(x, 14, 'L' + (i + 1), 'xs b') + VL(x, 22, 40, 'c400') + BRKR(x, 40, 'c400') + VL(x, 80, 110, 'c400') + MAIN(x, 110, 'c400') + VL(x, 150, 200, 'c400'); });
  s += link3(xs, 60) + link3(xs, 130) + T(30, 130, 'K1|adelante', 'xs b');
  const k2 = [200, 230, 260];
  // Taps: L1→260, L2→230, L3→200 (intercambio L1/L3)
  s += DOT(70, 90) + L('70,90 260,90 260,110', 'c400') + DOT(100, 98) + L('100,98 230,98 230,110', 'c400') + DOT(130, 104) + L('130,104 200,104 200,110', 'c400');
  k2.forEach((x) => { s += MAIN(x, 110, 'c400'); });
  s += link3(k2, 130) + T(295, 130, 'K2|atrás', 'xs b');
  s += L('200,150 200,170 70,170', 'c400') + DOT(70, 170) + L('230,150 230,180 100,180', 'c400') + DOT(100, 180) + L('260,150 260,190 130,190', 'c400') + DOT(130, 190);
  s += OL3(xs, 200);
  xs.forEach((x) => { s += VL(x, 240, 270, 'c400'); });
  s += L('70,270 84,288', 'c400') + L('130,270 116,288', 'c400') + C(100, 305, 24, 'M|3~', 'c400', 's b');
  s += T(160, 220, 'F1', 'xs b', 'start') + T(140, 340, 'K2 cruza L1 y L3', 'xs');
  s += `<line class="ln dash red" x1="140" y1="130" x2="196" y2="130"/>` + T(168, 145, 'encl. mec.', 'xs');
  // Mando
  s += HL(360, 800, 30, 'c24') + HL(360, 800, 430, 'c24') + T(365, 18, 'L+ / L', 'xs b', 'start') + T(365, 445, '0 V / N', 'xs b', 'start');
  s += VL(420, 30, 50, 'c24') + NC(420, 50, 'c24') + PB(420, 50) + T(440, 70, 'S0 PARO', 'xs', 'start') + VL(420, 90, 120, 'c24') + HL(420, 640, 120, 'c24') + DOT(420, 120);
  const br = (x, sl, kl, il, coil) => VL(x, 120, 140, 'c24') + DOT(x, 140) + NO(x, 140, 'c24') + PB(x, 140) + T(x - 30, 160, sl, 'xs', 'end') +
    L(`${x},140 ${x + 60},140 ${x + 60},150`, 'c24') + NO(x + 60, 150, 'c24') + L(`${x + 60},190 ${x + 60},195 ${x},195`, 'c24') + T(x + 74, 170, kl, 'xs', 'start') +
    VL(x, 180, 220, 'c24') + DOT(x, 195) + NC(x, 220, 'c24') + T(x + 18, 240, il, 'xs b', 'start') + VL(x, 260, 290, 'c24') + COIL(x, 290, coil) + VL(x, 316, 430, 'c24');
  s += br(470, 'S1 ADEL.', 'K1 13-14', 'K2 21-22 (encl.)', 'K1') + br(640, 'S2 ATRÁS', 'K2 13-14', 'K1 21-22 (encl.)', 'K2');
  s += T(600, 462, 'El NC del otro contactor impide que ambos cierren (cortocircuito L1–L3)', 'xs m');
  return s;
}

// ---------- Lazo 4–20 mA ----------
function loop420() {
  let s = '';
  s += B(30, 60, 140, 110, 'Fuente|24 V DC|(tarjeta AMS)', 'c24', 's');
  s += T(180, 75, '+', 'b') + T(180, 155, '−', 'b');
  s += L('170,80 300,80', 'c24') + B(300, 50, 150, 70, 'Transmisor|2 hilos (+ / −)', 'cda', 's') + L('450,100 520,100', 'cda');
  s += B(520, 70, 120, 60, 'Multímetro mA|(en serie)', '', 'xs') + L('640,100 700,100 700,160', 'cda');
  s += B(640, 160, 120, 60, 'Entrada AI|R ≈ 250 Ω|(1–5 V)', 'cda', 'xs') + L('640,190 600,190 600,150 170,150', 'cda');
  s += T(400, 230, '4 mA = 0 % · 12 mA = 50 % · 20 mA = 100 %   |   < 3.6 mA o > 21 mA = FALLA (NAMUR NE43)', 'xs b');
  s += T(400, 255, 'La misma corriente recorre todo el lazo: se puede medir en cualquier punto, abriendo el lazo o con pinza de mA.', 'xs m');
  return s;
}

// ---------- PNP / NPN ----------
function pnpnpn() {
  const panel = (ox, title, pnp) => {
    let g = T(ox + 170, 16, title, 'b');
    g += HL(ox + 10, ox + 330, 40, 'c24') + T(ox + 340, 40, '+24 V', 'xs b', 'start') + HL(ox + 10, ox + 330, 230, 'c24') + T(ox + 340, 230, '0 V', 'xs b', 'start');
    g += B(ox + 40, 100, 110, 70, `Sensor ${pnp ? 'PNP' : 'NPN'}|3 hilos`, 'cda', 's');
    g += L(`${ox + 60},100 ${ox + 60},40`, 'c400') + T(ox + 48, 70, 'BN', 'xs b', 'end');
    g += L(`${ox + 130},170 ${ox + 130},230`, 'cdc') + T(ox + 142, 200, 'BU', 'xs b', 'start');
    g += L(`${ox + 150},135 ${ox + 240},135`, 'cda') + T(ox + 195, 125, 'BK salida', 'xs');
    g += `<rect class="bx" x="${ox + 225}" y="${pnp ? 150 : 60}" width="30" height="50" rx="3"/>` + T(ox + 240, pnp ? 175 : 85, 'PLC', 'xs b');
    g += pnp ? L(`${ox + 240},135 ${ox + 240},150`, 'cda') + L(`${ox + 240},200 ${ox + 240},230`, 'cda') : L(`${ox + 240},135 ${ox + 240},110`, 'cda') + L(`${ox + 240},60 ${ox + 240},40`, 'cda');
    g += T(ox + 170, 262, pnp ? 'Activo: la salida da +24 V → la carga va a 0 V' : 'Activo: la salida se une a 0 V → la carga va a +24 V', 'xs');
    return g;
  };
  return panel(10, 'PNP ("source")', true) + panel(420, 'NPN ("sink")', false) + T(410, 290, 'Colores IEC 60947-5-2: BN marrón = +, BU azul = 0 V, BK negro = salida (WH blanco = 2ª salida)', 'xs m');
}

// ---------- PT100 2/3/4 hilos ----------
function pt100w() {
  const p = (ox, n, txt) => {
    let g = T(ox + 115, 16, `${n} hilos`, 'b') + `<rect class="bx" x="${ox + 20}" y="60" width="40" height="110" rx="4"/>` + T(ox + 40, 115, 'PT100', 'xs b');
    g += `<rect class="bx cda" x="${ox + 150}" y="50" width="80" height="130" rx="6"/>` + T(ox + 190, 115, 'Transmisor|o tarjeta', 'xs');
    const ys = n === 2 ? [80, 150] : n === 3 ? [75, 140, 160] : [70, 90, 140, 160];
    ys.forEach((y, i) => { const top = y < 115; g += L(`${ox + 60},${top ? 75 : 155} ${ox + 100},${y} ${ox + 150},${y}`, i === 0 || (n === 4 && i === 1) || (n === 2) ? 'c690' : 'thin'); });
    g += T(ox + 115, 205, txt, 'xs');
    return g;
  };
  return p(0, 2, 'La resistencia del cable|suma error (≈ 2.6 °C/Ω)') + p(260, 3, '1 rojo + 2 blancos: compensa|el cable (lo más usado)') + p(520, 4, 'Compensación total|(laboratorio / precisión)') + T(390, 250, 'Medir: rojo–blanco ≈ R del sensor · blanco–blanco ≈ resistencia del cable (pocos Ω)', 'xs m');
}

// ---------- Megger a motor ----------
function megger() {
  let s = '';
  s += `<rect class="bx" x="30" y="40" width="260" height="190" rx="10"/>` + T(160, 25, 'Caja de bornes del motor', 's b');
  const xs = [90, 160, 230];
  ['W2', 'U2', 'V2'].forEach((n, i) => { s += `<circle class="bx" cx="${xs[i]}" cy="90" r="13"/>` + T(xs[i], 90, n, 'xs b'); });
  ['U1', 'V1', 'W1'].forEach((n, i) => { s += `<circle class="bx" cx="${xs[i]}" cy="170" r="13"/>` + T(xs[i], 170, n, 'xs b'); });
  s += xs.map((x) => L(`${x},186 ${x},260`, 'c400 dash')).join('') + T(160, 280, '✂ Cables del arrancador / VFD DESCONECTADOS', 'xs b');
  s += `<rect class="bx" x="440" y="70" width="170" height="120" rx="10"/>` + T(525, 95, 'MEGGER', 'b') + T(525, 120, '500 / 1000 V DC', 'xs');
  s += `<circle class="bx red" cx="480" cy="160" r="10"/>` + T(480, 160, 'L', 'xs b') + `<circle class="bx" cx="570" cy="160" r="10"/>` + T(570, 160, 'E', 'xs b');
  s += L('480,170 480,210 320,210 320,120 90,120 90,157', 'red') + T(400, 225, 'L → fase a probar (U1)', 'xs');
  s += L('570,170 570,300 20,300 20,230 30,230', '') + T(640, 300, 'E → carcasa (metal limpio)', 'xs', 'start');
  s += B(640, 60, 160, 130, 'Probar U-E, V-E, W-E|1 min cada una.|Si hay 6 bornes sin|puentes: también U-V,|V-W, W-U.|Descargar al final.', 'amber', 'xs');
  return s;
}

// ---------- Curva tiempo-corriente y selectividad ----------
function tcc() {
  let s = '';
  s += L('70,20 70,300 760,300', '') + T(30, 160, 'Tiempo|(s, log)', 'xs') + T(415, 325, 'Corriente (múltiplos de In, log)', 'xs');
  ['1000', '100', '10', '1', '0.1', '0.01'].forEach((v, i) => { const y = 30 + i * 50; s += HL(66, 760, y, 'thin dash') + T(60, y, v, 'xs', 'end'); });
  // Interruptor aguas abajo (MCCB)
  s += `<path class="ln cdc" style="stroke-width:3" d="M110,30 C140,120 170,180 200,215 L210,215 L210,270 L590,270"/>` + T(130, 70, 'MCCB|aguas abajo', 'xs b') + T(560, 282, 'fin: poder de corte del MCCB', 'xs m');
  // ACB generador
  s += `<path class="ln c690" style="stroke-width:3" d="M260,30 C300,110 340,160 380,190 L380,230 L520,230 L520,255 L620,255 L620,285 L760,285"/>` + T(330, 70, 'ACB del|generador', 'xs b');
  s += T(320, 150, 'L: largo retardo|(sobrecarga)', 'xs', 'start') + T(430, 220, 'S: corto retardo', 'xs') + T(570, 245, 'S (escalón)', 'xs') + T(690, 295, 'I: instantáneo', 'xs');
  s += B(470, 40, 280, 110, 'SELECTIVIDAD: ante una falla en|una salida debe disparar SOLO el|interruptor de esa salida. Las curvas|no deben cruzarse: la de aguas abajo|queda a la izquierda y por debajo.', 'amber', 'xs');
  return s;
}

export const WIRING_DIAGRAMS = [
  { id: 'stardelta', title: 'Caja de bornes: conexión estrella y triángulo', w: 820, h: 335, draw: stardelta, legend: ['690'], cap: 'Puentes en la caja de bornes de un motor de 6 bornes. La placa indica a qué tensión va cada conexión.' },
  { id: 'dol', title: 'Arranque directo (DOL): potencia y mando con autorretención', w: 800, h: 465, draw: dol, legend: ['400', '24'], cap: 'S1 energiza K1; el contacto K1 13-14 lo mantiene (autorretención). S0 o el térmico F1 (95-96) cortan la bobina. Lámparas de marcha y de disparo.' },
  { id: 'ystart', title: 'Arrancador estrella-triángulo (circuito de potencia)', w: 820, h: 465, draw: ystart, legend: ['400'], cap: 'KM alimenta U1-V1-W1; KY une U2-V2-W2 (estrella); luego KΔ conecta W2-L1, U2-L2, V2-L3 (triángulo).' },
  { id: 'rev', title: 'Inversor de giro con enclavamientos', w: 810, h: 475, draw: rev, legend: ['400', '24'], cap: 'K1 adelante, K2 atrás (intercambia L1 y L3). Enclavamiento eléctrico (NC cruzados) y mecánico.' },
  { id: 'loop420', title: 'Lazo 4–20 mA de 2 hilos', w: 800, h: 270, draw: loop420, legend: ['24', 'data'], cap: 'Fuente → transmisor → entrada analógica → retorno. La corriente del lazo representa el valor medido.' },
  { id: 'pnpnpn', title: 'Sensores de 3 hilos PNP y NPN', w: 820, h: 300, draw: pnpnpn, legend: ['24', 'data'], cap: 'Al cambiar un sensor, respeta el tipo (PNP o NPN) y la función (NA/NC).' },
  { id: 'pt100w', title: 'Conexión de PT100 a 2, 3 y 4 hilos', w: 780, h: 265, draw: pt100w, legend: [], cap: 'En barco lo habitual es 3 hilos (rojo-blanco-blanco).' },
  { id: 'megger', title: 'Cómo conectar el megger a un motor', w: 810, h: 320, draw: megger, legend: ['400'], cap: 'Motor aislado, desconectado del arrancador o VFD; L del megger a la fase y E a la carcasa.' },
  { id: 'tcc', title: 'Curva tiempo-corriente (L-S-I) y selectividad', w: 780, h: 335, draw: tcc, legend: ['690', 'dc'], cap: 'Unidad de disparo de un ACB: L (sobrecarga), S (cortocircuito con retardo), I (instantáneo), G (tierra, si existe).' },
];

// ---------- Motores y conexiones ----------
export const MOTOR_SECTIONS = [
  { t: 'Leer la placa del motor', icon: '🏷️', table: [
    ['kW', 'Potencia mecánica en el eje (no la eléctrica)'],
    ['V (Δ/Y)', 'Ej. 400 Δ / 690 Y: en triángulo a 400 V, en estrella a 690 V'],
    ['A', 'Corriente nominal para cada tensión (ajusta el térmico a este valor)'],
    ['cos φ', 'Factor de potencia a plena carga (0.8–0.9)'],
    ['rpm', 'Velocidad a plena carga (algo menor que la síncrona: deslizamiento)'],
    ['Hz', '50 o 60 Hz. Un motor de 50 Hz a 60 Hz gira 20 % más rápido'],
    ['IP', 'Protección (IP55 máquinas, IP56 cubierta)'],
    ['Clase de aislamiento', 'F (155 °C) normalmente; elevación B'],
    ['Servicio S1', 'Continuo. S2/S3 = tiempo limitado o intermitente (winches)'],
    ['Ambiente', 'Marino: diseñado para 45 °C (o 50 °C)'],
    ['IE2/IE3', 'Clase de eficiencia'],
    ['Rodamientos', 'Tipo (ej. 6309-2Z/C3), grasa y cantidad/intervalo'],
  ] },
  { t: 'Estrella y triángulo', icon: '⭐', dia: 'stardelta', txt: [
    'Un motor trifásico tiene 3 devanados con 6 extremos: U1-U2, V1-V2, W1-W2.',
    'Estrella (Y): se unen U2-V2-W2; cada devanado recibe V/√3. Triángulo (Δ): cada devanado entre dos fases.',
    'La conexión correcta depende de la tensión de la red y de la placa. Un motor 400 Δ/690 Y en red de 690 V va en estrella.',
    'Si un motor que debe ir en Δ se conecta en Y: da 1/3 del par y se calienta con carga. Al revés (Y conectado en Δ con tensión alta): se quema.',
  ] },
  { t: 'Arranque directo (DOL) y autorretención', icon: '▶️', dia: 'dol', txt: [
    'El motor se conecta directo a la red: corriente de arranque 6–8 × In. Para motores pequeños y medianos.',
    'Circuito de mando: paro NC en serie, marcha NA con el contacto de autorretención del contactor en paralelo, térmico NC y bobina.',
    'Al soltar el pulsador de marcha, el contacto auxiliar del contactor mantiene la bobina energizada.',
    'Si falla la tensión, el contactor cae y NO vuelve a arrancar solo (seguridad). Bombas esenciales pueden tener rearranque automático secuencial tras blackout.',
  ] },
  { t: 'Arranque estrella-triángulo', icon: '🔀', dia: 'ystart', txt: [
    'Reduce la corriente y el par de arranque a 1/3. Se usa en bombas y ventiladores medianos.',
    'Requiere un motor que trabaje en triángulo a la tensión de la red y los 6 bornes accesibles.',
    'Falla típica: temporizador mal ajustado (cambia antes de alcanzar velocidad → pico de corriente) o enclavamiento KY/KΔ dañado.',
  ] },
  { t: 'Inversión de giro', icon: '🔁', dia: 'rev', txt: [
    'Se invierte el sentido intercambiando dos fases.',
    'Dos contactores con enclavamiento eléctrico (contacto NC del otro en serie con la bobina) y mecánico.',
    'Uso a bordo: winches, cabrestantes, puertas, compuertas, ventiladores reversibles.',
  ] },
  { t: 'Arrancador suave (soft starter)', icon: '📈', txt: [
    'Tiristores en antiparalelo suben la tensión en rampa: arranque suave con menos corriente y menos golpe mecánico.',
    'Suele tener contactor de bypass que cierra al terminar la rampa (menos calor).',
    'Ajustes: tensión inicial, tiempo de rampa, límite de corriente, rampa de parada (evita golpe de ariete en bombas).',
    'Probable en los bow thrusters y bombas grandes: confirmar a bordo.',
  ] },
  { t: 'Motor con variador (VFD)', icon: '〰️', txt: [
    'Cable de motor apantallado y simétrico; pantalla conectada 360° en ambos extremos (prensaestopas EMC).',
    'Los pulsos del VFD (dV/dt) estresan el aislamiento y producen corrientes en los rodamientos: motores grandes usan rodamiento aislado (lado no accionamiento) y escobilla de puesta a tierra del eje.',
    'Filtros dV/dt o senoidales con cables largos.',
    'Nunca poner contactores o condensadores entre VFD y motor sin que el fabricante lo prevea.',
    'Para meggear: desconectar el motor del VFD.',
  ] },
  { t: 'Bombas duplicadas y standby', icon: '🔄', txt: [
    'Dos bombas (No. 1 y No. 2): una en servicio y otra en standby.',
    'La standby arranca automáticamente por baja presión (presostato) o por disparo de la de servicio.',
    'Rearranque secuencial tras blackout: las bombas esenciales arrancan escalonadas para no sobrecargar el generador.',
    'Prueba periódica: simular baja presión o parar la de servicio y comprobar el arranque de la standby.',
  ] },
  { t: 'Protecciones del motor', icon: '🛡️', txt: [
    'Relé térmico: ajustar a la In de placa (o a la corriente real si el factor de servicio lo indica). Clase 10 (normal), 20 o 30 (arranques largos).',
    'Guardamotor: térmico + magnético en un aparato.',
    'Termistores PTC en devanados: relé que dispara a la temperatura nominal de respuesta (resistencia sube bruscamente > ~3 kΩ).',
    'Relé electrónico de motor: sobrecarga, desequilibrio, falta de fase, rotor bloqueado, falla a tierra.',
    'Calentador anticondensación: energizado por un NC del contactor cuando el motor está parado.',
  ] },
  { t: 'Reconectar un motor correctamente', icon: '🔧', txt: [
    'Fotografiar y marcar los cables ANTES de desconectar.',
    'Terminales de tamaño correcto, prensados con la herramienta adecuada.',
    'Arandelas y tuercas en el orden original; par de apriete del fabricante (bornes M6 ≈ 3–4 Nm, M8 ≈ 6–8 Nm, M10 ≈ 10–14 Nm, orientativo).',
    'Conectar la tierra del motor.',
    'Junta de la tapa en buen estado y todos los tornillos (mantener el IP).',
    'Comprobar el sentido de giro al arrancar.',
  ] },
];

// ---------- Protecciones y seguridades ----------
export const PROTECTIONS = [
  { t: 'Fusibles', icon: '🔥', txt: ['gG: uso general (sobrecarga y cortocircuito). aM: motores (solo cortocircuito; el térmico protege la sobrecarga).', 'Sustituir siempre por el mismo calibre, tipo y poder de corte.', 'Un fusible fundido indica una falla: búscala antes de reponerlo.'] },
  { t: 'Interruptores magnetotérmicos (MCB) y curvas', icon: '🔌', table: [['Curva B', 'Disparo magnético 3–5 × In: resistivo, alumbrado, cables largos'], ['Curva C', '5–10 × In: uso general, pequeños motores'], ['Curva D', '10–20 × In: transformadores, motores con arranque fuerte'], ['Térmico', 'Disparo lento por sobrecarga (curva inversa)']] },
  { t: 'MCCB y ACB: unidad de disparo L-S-I-G', icon: '⚙️', dia: 'tcc', table: [['L (long time)', 'Sobrecarga: Ir (× In) y tiempo tr'], ['S (short time)', 'Cortocircuito con retardo: Isd y tsd (permite selectividad)'], ['I (instantaneous)', 'Cortocircuito fuerte: disparo sin retardo'], ['G (ground)', 'Falla a tierra (en sistemas puestos a tierra; en IT suele no usarse)'], ['Bobina UV (mínima tensión)', 'Abre el interruptor si cae la tensión de control/barra'], ['Bobina de disparo (shunt)', 'Abre por orden remota (relé de protección, ESD, preferential trip)'], ['Muelle de cierre', 'Debe estar cargado para poder cerrar (motor de carga o manual)']] },
  { t: 'Protecciones de generador', icon: '🔋', table: [['Sobrecorriente (51)', 'Sobrecarga sostenida'], ['Cortocircuito (50)', 'Disparo rápido'], ['Potencia inversa (32)', 'El generador actúa como motor (falla del diésel) → disparo en segundos'], ['Mínima / máxima tensión (27/59)', 'Falla de AVR'], ['Frecuencia (81)', 'Falla de governor o sobrecarga'], ['Pérdida de excitación (40)', 'El generador absorbe reactiva de los demás'], ['Diferencial (87G)', 'Falla interna del estator (máquinas grandes)'], ['Disparos preferenciales', 'Desconectan cargas no esenciales antes de disparar el generador']] },
  { t: 'Selectividad', icon: '🎯', txt: ['Ante una falla, debe abrir solo el interruptor más cercano a ella.', 'Se logra por corriente (ajustes distintos), por tiempo (retardos S) o por lógica (enclavamiento de zona).', 'Por eso nunca se cambian ajustes de protección "para que no dispare": se rompe la selectividad y puede caer todo el barco.'] },
  { t: 'Enclavamientos', icon: '🔒', txt: ['Eléctricos: contactos NC que impiden maniobras incompatibles (KY/KΔ, adelante/atrás, interconector/generador de emergencia, shore/generadores).', 'Mecánicos: barras o llaves que impiden cerrar dos aparatos a la vez.', 'Llaves cautivas (Castell): solo se libera la llave con el equipo aislado.', 'Permisivos: condiciones que deben cumplirse para arrancar (paso cero en CP, presión de aceite, puertas cerradas).'] },
  { t: 'Paros de emergencia y relés de seguridad', icon: '🛑', txt: ['Seta roja sobre fondo amarillo, contacto NC de apertura positiva, con enclavamiento.', 'Categoría 0: corte inmediato de energía. Categoría 1: parada controlada y luego corte.', 'Relés de seguridad: doble canal y autovigilancia; detectan contactos soldados y cortocircuitos entre canales.', 'Nunca puentear un paro de emergencia.'] },
  { t: 'Protección contra fallas a tierra en barco', icon: '⏚', txt: ['Redes IT: el IMD vigila el aislamiento y da alarma; no dispara en la primera falla.', 'En redes con neutro a tierra (raras a bordo, a veces 230 V de habilitación): diferenciales (RCD 30 mA para personas).', 'Sistemas DC flotantes: detección de falla a tierra por polo.'] },
  { t: 'Arco eléctrico (arc flash)', icon: '⚡', txt: ['La energía incidente (cal/cm²) depende de la corriente de cortocircuito y del tiempo de disparo.', 'Etiqueta del panel: energía, distancia de seguridad y EPP requerido.', 'Reducir el riesgo: trabajar sin tensión, maniobrar a distancia, modo de mantenimiento (ajuste instantáneo temporal) si el interruptor lo tiene.'] },
];
