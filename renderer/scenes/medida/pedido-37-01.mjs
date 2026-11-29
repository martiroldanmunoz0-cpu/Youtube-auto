// pedido-37-01 — "G-Force: What 9 Gs Does to Your Body" — estilo PAPEL, ~2 escenas por frase
import { lerp, ease, back, ph, clamp, personaje, capa, SUELO, rotulo, texto, rr, hash, signo, impacto, nube, ciudad, pino, W, H } from '../../lib/papel.mjs';
const U = (a) => clamp(a.t / a.d);
const LN = '#2a2230';
export const PILOTO = { skin: '#f2c9a5', hair: 'corto', hairCol: '#4a2e1c', ropa: '#5f7a3a', pants: '#56703a', shoes: '#2c2433', sombrero: 'casco' };
const SINCASCO = { ...PILOTO, sombrero: undefined };
const PALIDO = { ...PILOTO, skin: '#e4d9cf' };
const MECA = { skin: '#b97a55', hair: 'corto', hairCol: '#1e1a18', ropa: '#e0a640', pants: '#3b4a6e', shoes: '#2c2433', sombrero: 'gorra' };

// ---------- utilidades de dibujo ----------
function rel(ctx, col, lw = 4) { ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = lw; ctx.stroke(); }
const mezcla = (c1, c2, k) => { const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16); const r = (x, s) => (x >> s) & 255;
  const m = (s) => Math.round(lerp(r(a, s), r(b, s), clamp(k))); return `rgb(${m(16)},${m(8)},${m(0)})`; };
function camOf(t, z = 1, fx = 540, fy = 1100, temblor = 0) { return { z, fx, fy, t, temblor }; }
// pantalla: texto grande con contorno en coordenadas de pantalla (los subtítulos van arriba, y≈300-500)
function cartel(ctx, t0, t, txt, y = 760, size = 130, col = '#ffffff') { rotulo(ctx, t0, t, txt, 540, y, size, col); }

// ---------- cielo en vuelo ----------
function cieloVuelo(ctx, t, cam, { vel = 1, roll = 0, pitch = 0, suelo = true, oscuro = 0 } = {}) {
  capa(ctx, cam, 0.25, () => { ctx.save(); ctx.translate(540, 820); ctx.rotate(roll); ctx.translate(-540, -820);
    const hz = 900 + pitch;
    const g = ctx.createLinearGradient(0, -600, 0, hz); g.addColorStop(0, mezcla('#2f66b3', '#0d1424', oscuro)); g.addColorStop(1, mezcla('#bfe3f7', '#2a3040', oscuro));
    ctx.fillStyle = g; ctx.fillRect(-900, -900, W + 1800, suelo ? hz + 900 : 4000);
    if (suelo) { const g2 = ctx.createLinearGradient(0, hz, 0, hz + 1400); g2.addColorStop(0, mezcla('#8fb37a', '#2a3020', oscuro)); g2.addColorStop(1, mezcla('#4f7a3e', '#151a10', oscuro));
      ctx.fillStyle = g2; ctx.fillRect(-900, hz, W + 1800, 2000);
      ctx.strokeStyle = 'rgba(60,80,40,0.35)'; ctx.lineWidth = 6; // campos que pasan
      for (let i = 0; i < 14; i++) { const k = ((i / 14 + t * 0.35 * vel) % 1); const y = hz + k * k * 900; ctx.beginPath(); ctx.moveTo(-900, y); ctx.lineTo(W + 900, y); ctx.stroke(); }
      for (let i = 0; i < 10; i++) { const x = ((hash(i + 7) * 2600 - t * 500 * vel) % 2600 + 2600) % 2600 - 800; ctx.beginPath(); ctx.moveTo(540 + (x - 540) * 0.2, hz); ctx.lineTo(x, hz + 1200); ctx.stroke(); } }
    ctx.restore(); });
  capa(ctx, cam, 0.45, () => { for (let i = 0; i < 6; i++) { const x = ((hash(i) * 2200 - t * 700 * vel) % 2200 + 2200) % 2200 - 500; nube(ctx, t, x, 250 + hash(i + 4) * 520 + pitch * 0.3, 0.5 + hash(i + 9) * 0.4, { col: oscuro > 0.5 ? '#6a7080' : '#f4f7fb' }); } });
}
function rayasVel(ctx, t, k = 1, col = 'rgba(255,255,255,0.6)') { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 5; ctx.globalAlpha = k;
  for (let i = 0; i < 16; i++) { const y = hash(i + 50) * H, x = W - ((hash(i + 60) * W * 2 + t * 3000) % (W * 2)); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x + 220, y); ctx.stroke(); } ctx.restore(); }

// ---------- caza (vista lateral, morro a la derecha) ----------
function caza(ctx, t, x, y, s = 1, rot = 0, { fuego = 1, vapor = 0, piloto = 'ok', luz = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  // llama de postcombustión
  if (fuego > 0) for (let i = 0; i < 3; i++) { const L = (120 + 40 * Math.sin(t * 31 + i * 2)) * fuego * (1 - i * 0.25);
    ctx.beginPath(); ctx.moveTo(-372, -26 + i * 8); ctx.quadraticCurveTo(-372 - L * 0.6, -10, -372 - L, 0); ctx.quadraticCurveTo(-372 - L * 0.6, 10, -372, 26 - i * 8); ctx.closePath();
    ctx.fillStyle = ['rgba(255,140,40,0.85)', 'rgba(255,210,90,0.9)', 'rgba(255,255,230,0.95)'][i]; ctx.fill(); }
  // ala de atrás (más oscura)
  ctx.beginPath(); ctx.moveTo(30, 6); ctx.lineTo(-170, -64); ctx.lineTo(-230, -64); ctx.lineTo(-150, 6); ctx.closePath(); rel(ctx, '#6f7a86', 3);
  // timón
  ctx.beginPath(); ctx.moveTo(-230, -30); ctx.lineTo(-320, -190); ctx.lineTo(-370, -190); ctx.lineTo(-360, -30); ctx.closePath(); rel(ctx, '#8d97a3', 4);
  rr(ctx, -352, -176, 26, 22, 4); ctx.fillStyle = '#c0392b'; ctx.fill();
  // fuselaje
  ctx.beginPath(); ctx.moveTo(400, 6); ctx.quadraticCurveTo(300, -40, 160, -44); ctx.lineTo(-370, -34); ctx.lineTo(-376, 30); ctx.lineTo(120, 42); ctx.quadraticCurveTo(300, 40, 400, 6); ctx.closePath(); rel(ctx, '#9aa4b0', 5);
  ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-300, -30, 520, 10);
  // toma de aire y tobera
  rr(ctx, -10, 26, 150, 34, 10); rel(ctx, '#5b6570', 3); rr(ctx, -392, -30, 30, 60, 8); rel(ctx, '#3e4650', 3);
  // cabina (burbuja)
  ctx.beginPath(); ctx.moveTo(240, -36); ctx.quadraticCurveTo(170, -118, 60, -104); ctx.quadraticCurveTo(20, -90, 10, -42); ctx.closePath();
  ctx.fillStyle = 'rgba(120,190,230,0.75)'; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 4; ctx.stroke();
  if (piloto) { ctx.save(); ctx.beginPath(); ctx.moveTo(240, -36); ctx.quadraticCurveTo(170, -118, 60, -104); ctx.quadraticCurveTo(20, -90, 10, -42); ctx.closePath(); ctx.clip();
    const caido = piloto === 'ko' ? 1 : 0; ctx.translate(110, -66 + caido * 18); ctx.rotate(caido * 0.9);
    ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); rel(ctx, '#e9edf2', 3); ctx.beginPath(); ctx.arc(10, 4, 14, -1.2, 1.2); ctx.fillStyle = '#2c3e5a'; ctx.fill(); ctx.restore(); }
  ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.ellipse(150, -84, 34, 8, -0.3, 0, 7); ctx.fill();
  // ala de delante
  ctx.beginPath(); ctx.moveTo(60, 14); ctx.lineTo(-170, 96); ctx.lineTo(-240, 96); ctx.lineTo(-160, 14); ctx.closePath(); rel(ctx, '#a7b0bb', 4);
  // luz de navegación
  ctx.beginPath(); ctx.arc(-225, 94, 8, 0, 7); ctx.fillStyle = (Math.floor(t * 3) % 2) ? '#ff4040' : '#7a2020'; ctx.fill();
  // nube de vapor (condensación al tirar muchas G)
  if (vapor > 0) { ctx.globalAlpha = 0.55 * vapor; for (let i = 0; i < 9; i++) { const k = (t * 1.6 + i / 9) % 1; ctx.beginPath(); ctx.ellipse(-20 - k * 260, 20 + Math.sin(i) * 30, 70 + k * 60, 26 + k * 14, -0.15, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.globalAlpha = 1; }
  if (luz) { ctx.globalAlpha = luz; ctx.beginPath(); ctx.arc(400, 6, 30, 0, 7); ctx.fillStyle = '#fff3a0'; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.restore();
}

// ---------- cabina por dentro (vista frontal del piloto) ----------
function dialG(ctx, x, y, r, g, col = '#ff3b30') { ctx.save(); ctx.translate(x, y);
  ctx.beginPath(); ctx.arc(0, 0, r + 10, 0, 7); rel(ctx, '#3a3f48', 4); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.fillStyle = '#121419'; ctx.fill();
  const ang = (v) => -Math.PI * 1.2 + (clamp((v + 1) / 11)) * Math.PI * 1.4;
  for (let v = 0; v <= 10; v++) { const a = ang(v); ctx.strokeStyle = v >= 7 ? col : '#e8e8e8'; ctx.lineWidth = v % 3 ? 3 : 6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * r * 0.78, Math.sin(a) * r * 0.78); ctx.lineTo(Math.cos(a) * r * 0.95, Math.sin(a) * r * 0.95); ctx.stroke(); }
  const a = ang(g); ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 7; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * r * 0.85, Math.sin(a) * r * 0.85); ctx.stroke();
  ctx.beginPath(); ctx.arc(0, 0, 9, 0, 7); ctx.fillStyle = '#ffd93d'; ctx.fill();
  texto(ctx, `${g.toFixed(1)}G`, 0, r * 0.45, r * 0.42, g >= 6 ? col : '#ffffff'); ctx.restore(); }
function botones(ctx, t, x, y, gris = 0, n = 6) { for (let i = 0; i < n; i++) { const on = (Math.floor(t * 4 + i * 1.7) % 3) !== 0;
  rr(ctx, x + i * 46, y, 34, 28, 6); rel(ctx, mezcla(on ? '#ff3b30' : '#a8241d', on ? '#9a9a9a' : '#5a5a5a', gris), 3); } }
function mfd(ctx, t, x, y, w, h, gris = 0, tipo = 0) { rr(ctx, x, y, w, h, 10); rel(ctx, '#1a1d22', 4);
  ctx.save(); rr(ctx, x + 10, y + 10, w - 20, h - 20, 6); ctx.clip(); ctx.fillStyle = mezcla('#0b2a18', '#202020', gris); ctx.fillRect(x, y, w, h);
  ctx.strokeStyle = mezcla('#43ff8a', '#9a9a9a', gris); ctx.lineWidth = 3;
  if (tipo === 0) { for (let i = 0; i < 5; i++) { const yy = y + h / 2 + ((i - 2) * 30 + (t * 40) % 30); ctx.beginPath(); ctx.moveTo(x + 30, yy); ctx.lineTo(x + w - 30, yy); ctx.stroke(); } }
  else { ctx.beginPath(); for (let i = 0; i <= 20; i++) { const xx = x + 14 + i * (w - 28) / 20; ctx.lineTo(xx, y + h / 2 + Math.sin(i * 0.9 + t * 6) * h * 0.25); } ctx.stroke(); }
  ctx.restore(); }
// opt: g, gris, tira (0..1 palanca atrás), aplasta, mood, incl, cabeza, look, brazos('ok'|'plomo'|'suelto'), oscuro, roll, pitch, vel
function cabina(ctx, t, cam, o = {}) {
  const g = o.g ?? 1, gris = o.gris || 0, tira = o.tira || 0;
  cieloVuelo(ctx, t, cam, { vel: o.vel ?? 1.4, roll: o.roll || 0, pitch: o.pitch || 0, oscuro: o.oscuro || 0 });
  capa(ctx, cam, 0.85, () => { // marco de la cúpula
    ctx.strokeStyle = '#2b2f36'; ctx.lineWidth = 46; ctx.beginPath(); ctx.moveTo(60, 1700); ctx.quadraticCurveTo(80, 120, 540, 110); ctx.quadraticCurveTo(1000, 120, 1020, 1700); ctx.stroke();
    ctx.strokeStyle = 'rgba(255,255,255,0.15)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(100, 1600); ctx.quadraticCurveTo(120, 170, 540, 160); ctx.stroke();
    // reflejo que se desliza por el cristal
    ctx.save(); ctx.globalAlpha = 0.12; ctx.fillStyle = '#ffffff'; const rx = ((t * 260) % 1400) - 300; ctx.beginPath(); ctx.moveTo(rx, 200); ctx.lineTo(rx + 90, 200); ctx.lineTo(rx - 160, 1300); ctx.lineTo(rx - 250, 1300); ctx.closePath(); ctx.fill(); ctx.restore(); });
  capa(ctx, cam, 1, () => {
    // asiento eyectable
    rr(ctx, 360, 800, 360, 640, 40); rel(ctx, '#3b3f46', 5); rr(ctx, 400, 760, 280, 120, 30); rel(ctx, '#2e3238', 4);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#ffd93d' : '#222'; ctx.fillRect(500 + i * 14, 1300, 14, 60); }
    // sacudida del asiento hacia arriba: aplasta al piloto
    const ap = o.aplasta || 0;
    const brazos = o.brazos || 'ok';
    const hx = 120, hy = -150 + (brazos === 'plomo' ? 80 : brazos === 'suelto' ? 140 : 0) - tira * 25;
    const look = o.look || PILOTO;
    personaje(ctx, t, look, 540, 1400 + ap * 30, 1.0, { sentado: 1, mood: o.mood || 'neutral', incl: o.incl || 0, cabeza: o.cabeza || 0, aplasta: ap, cierra: o.cierra, boca: o.boca,
      mira: o.mira || [0, 0.1], manoD: o.manoD || [hx, hy], manoI: o.manoI || [-hx - 20, hy + 20],
      sostieneD: o.sostieneD, sostieneI: o.sostieneI });
    // palanca: sale del suelo (tapado por el panel) hasta la mano derecha
    const mx = 540 + (o.manoD ? o.manoD[0] : hx), my = 1400 + ap * 30 + ((o.manoD ? o.manoD[1] : hy) + 40);
    if (!o.sinPalanca) { ctx.strokeStyle = LN; ctx.lineWidth = 30; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(620, 1520); ctx.lineTo(mx, my + 20); ctx.stroke(); ctx.strokeStyle = '#2c2c32'; ctx.lineWidth = 22; ctx.stroke(); }
  });
  capa(ctx, cam, 1.12, () => { // panel de instrumentos (delante, tapa las piernas)
    ctx.beginPath(); ctx.moveTo(90, 1440); ctx.quadraticCurveTo(540, 1380, 990, 1440); ctx.lineTo(990, 1720); ctx.lineTo(90, 1720); ctx.closePath(); rel(ctx, '#2f343c', 5);
    rr(ctx, 380, 1330, 320, 90, 12); rel(ctx, '#22262c', 4); // HUD
    ctx.save(); ctx.globalAlpha = 0.6; ctx.strokeStyle = mezcla('#43ff8a', '#aaaaaa', gris); ctx.lineWidth = 3; ctx.strokeRect(420, 1210, 240, 110); ctx.beginPath(); ctx.moveTo(500, 1265); ctx.lineTo(580, 1265); ctx.moveTo(540, 1240); ctx.lineTo(540, 1290); ctx.stroke(); ctx.restore();
    dialG(ctx, 250, 1530, 70, g); mfd(ctx, t, 410, 1460, 140, 120, gris, 0); mfd(ctx, t, 560, 1460, 140, 120, gris, 1);
    botones(ctx, t, 720, 1470, gris, 4); botones(ctx, t + 0.4, 720, 1520, gris, 4);
    ctx.beginPath(); ctx.arc(850, 1600, 38, 0, 7); rel(ctx, '#1a1d22', 4); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(850, 1600); ctx.lineTo(850 + Math.cos(t * 2) * 30, 1600 + Math.sin(t * 2) * 30); ctx.stroke();
    if (g >= 4) { const on = Math.floor(t * 6) % 2; rr(ctx, 160, 1610, 170, 44, 8); rel(ctx, on ? '#ff3b30' : '#5a1a16', 3); texto(ctx, 'G WARN', 245, 1633, 30, '#fff'); }
  });
}
// ---------- capas de pantalla ----------
function tunel(ctx, k) { if (k <= 0) return; const r = lerp(1300, 260, clamp(k)); const g = ctx.createRadialGradient(540, 1050, r * 0.55, 540, 1050, r);
  g.addColorStop(0, 'rgba(0,0,0,0)'); g.addColorStop(1, 'rgba(0,0,0,1)'); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  if (k > 0.6) { ctx.fillStyle = `rgba(0,0,0,${(k - 0.6) * 2.4})`; ctx.fillRect(0, 0, W, H); } }
function gris(ctx, k) { if (k <= 0) return; ctx.save(); ctx.globalCompositeOperation = 'saturation'; ctx.globalAlpha = clamp(k); ctx.fillStyle = '#808080'; ctx.fillRect(0, 0, W, H); ctx.restore(); }
function negro(ctx, k) { if (k <= 0) return; ctx.fillStyle = `rgba(0,0,0,${clamp(k)})`; ctx.fillRect(0, 0, W, H); }
function flechasG(ctx, t, x, y, k, n = 3, esc = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2);
  for (let i = 0; i < n; i++) { const xx = x + (i - (n - 1) / 2) * 110 * esc, yy = y + ((t * 220 + i * 60) % 90) * esc; ctx.save(); ctx.translate(xx, yy); ctx.scale(esc, esc);
    ctx.beginPath(); ctx.moveTo(-18, -90); ctx.lineTo(18, -90); ctx.lineTo(18, -10); ctx.lineTo(42, -10); ctx.lineTo(0, 40); ctx.lineTo(-42, -10); ctx.lineTo(-18, -10); ctx.closePath(); rel(ctx, '#ff3b30', 4); ctx.restore(); }
  ctx.restore(); }
const plomo = (k = 1) => (c) => { c.save(); c.translate(0, 40); c.rotate(Math.sin(k * 6) * 0.05); rr(c, -42, 0, 84, 92, 10); c.fillStyle = '#7d848c'; c.fill(); c.strokeStyle = LN; c.lineWidth = 4; c.stroke();
  c.strokeStyle = '#4a4f55'; c.lineWidth = 6; c.beginPath(); c.moveTo(0, -30); c.lineTo(0, 0); c.stroke(); texto(c, 'Pb', 0, 48, 40, '#e8e8e8'); c.restore(); };
const guante = (c) => { c.beginPath(); c.arc(0, 0, 30, 0, 7); c.fillStyle = '#4b3a2a'; c.fill(); c.strokeStyle = LN; c.lineWidth = 4; c.stroke(); };
// cabeza de bolos con peso (11 lb)
function bola(ctx, x, y, r = 70, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); rel(ctx, '#3a3f78', 5);
  ctx.fillStyle = '#1b1d3a'; for (const [a, b] of [[-0.25, -0.3], [0.05, -0.38], [-0.05, -0.08]]) { ctx.beginPath(); ctx.arc(a * r, b * r, r * 0.11, 0, 7); ctx.fill(); }
  ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.beginPath(); ctx.ellipse(-r * 0.35, -r * 0.45, r * 0.25, r * 0.12, -0.6, 0, 7); ctx.fill(); ctx.restore(); }
function basculaG(ctx, t, x, y, lb, hunde = 0) { ctx.save(); ctx.translate(x, y);
  rr(ctx, -230, 0, 460, 170, 24); rel(ctx, '#e8e3d6', 5); rr(ctx, -150, 40, 300, 90, 14); rel(ctx, '#1a1d22', 4);
  texto(ctx, `${Math.round(lb)} LB`, 0, 86, 70, lb > 25 ? '#ff5a4a' : '#43ff8a');
  ctx.strokeStyle = '#8a8a8a'; ctx.lineWidth = 8; for (let i = -1; i <= 1; i += 2) { ctx.beginPath(); ctx.moveTo(i * 120, 0); for (let k = 0; k < 6; k++) ctx.lineTo(i * 120 + (k % 2 ? 16 : -16), -k * (60 - hunde * 30) / 5); ctx.stroke(); }
  rr(ctx, -250, -70 + hunde * 30, 500, 24, 10); rel(ctx, '#b8bec8', 4); ctx.restore(); }
// silueta con la sangre (rayos X)
function cuerpoSangre(ctx, t, x, y, s, nivel, latido = 1) { // nivel 0 = sangre arriba (normal), 1 = toda en las piernas
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const silueta = () => { ctx.beginPath(); ctx.arc(0, -560, 90, 0, 7); ctx.moveTo(-40, -470); ctx.lineTo(40, -470); ctx.lineTo(40, -440); ctx.lineTo(150, -420); ctx.lineTo(170, -120); ctx.lineTo(120, -120); ctx.lineTo(110, -330); ctx.lineTo(100, -60); ctx.lineTo(110, 300); ctx.lineTo(20, 300); ctx.lineTo(0, -40); ctx.lineTo(-20, 300); ctx.lineTo(-110, 300); ctx.lineTo(-100, -60); ctx.lineTo(-110, -330); ctx.lineTo(-120, -120); ctx.lineTo(-170, -120); ctx.lineTo(-150, -420); ctx.lineTo(-40, -440); ctx.closePath(); };
  silueta(); ctx.fillStyle = 'rgba(160,220,255,0.25)'; ctx.fill(); ctx.strokeStyle = '#9fe0ff'; ctx.lineWidth = 8; ctx.stroke();
  ctx.save(); silueta(); ctx.clip();
  const top = lerp(-660, 60, clamp(nivel)); ctx.fillStyle = '#d8262e'; ctx.fillRect(-200, top + Math.sin(t * 8) * 8, 400, 1000);
  ctx.fillStyle = 'rgba(255,120,120,0.6)'; for (let i = 0; i < 12; i++) { const yy = ((hash(i) * 900 + t * 500) % 900) - 600; if (yy > top) { ctx.beginPath(); ctx.arc(-80 + hash(i + 3) * 160, yy, 10, 0, 7); ctx.fill(); } }
  ctx.restore();
  const lp = 1 + Math.max(0, Math.sin(t * 9 * latido)) * 0.25; ctx.save(); ctx.translate(-30, -350); ctx.scale(lp, lp); ctx.beginPath(); ctx.moveTo(0, 20); ctx.bezierCurveTo(-50, -10, -30, -55, 0, -30); ctx.bezierCurveTo(30, -55, 50, -10, 0, 20); rel(ctx, '#ff3b4a', 4); ctx.restore();
  ctx.restore(); }
// ---------- fondos de suelo ----------
function hangar(ctx, t, cam) { capa(ctx, cam, 0.3, () => { const g = ctx.createLinearGradient(0, 0, 0, SUELO); g.addColorStop(0, '#5a6270'); g.addColorStop(1, '#8a919c'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, SUELO + 700);
    ctx.strokeStyle = '#4a515c'; ctx.lineWidth = 10; for (let i = -6; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 120, 0); ctx.lineTo(i * 120, SUELO); ctx.stroke(); }
    for (const lx of [300, 780]) { ctx.fillStyle = 'rgba(255,240,190,0.18)'; ctx.beginPath(); ctx.moveTo(lx - 30, 300); ctx.lineTo(lx + 30, 300); ctx.lineTo(lx + 200, SUELO); ctx.lineTo(lx - 200, SUELO); ctx.closePath(); ctx.fill(); rr(ctx, lx - 40, 280, 80, 30, 8); rel(ctx, '#3a3f48', 3); } });
  capa(ctx, cam, 0.6, () => { ctx.fillStyle = '#6b7280'; ctx.fillRect(-600, SUELO, W + 1200, 600); ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 12; ctx.setLineDash([60, 40]); ctx.beginPath(); ctx.moveTo(-600, SUELO + 120); ctx.lineTo(W + 600, SUELO + 120); ctx.stroke(); ctx.setLineDash([]); }); }
function taquilla(ctx, x, y, abre = 0) { rr(ctx, x, y, 170, 460, 8); rel(ctx, '#6f8aa6', 4); for (let i = 0; i < 5; i++) { ctx.fillStyle = '#2a3340'; ctx.fillRect(x + 40, y + 30 + i * 14, 90, 6); }
  ctx.save(); ctx.translate(x, y); ctx.scale(1 - abre * 0.8, 1); rr(ctx, 0, 0, 170, 460, 8); rel(ctx, '#86a3c0', 4); ctx.restore(); }
// pantalones anti-G sobre las piernas del piloto (en coordenadas del personaje)
function trajeG(ctx, t, x, y, s, infla = 0, subida = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  const h = 260 * subida; for (const k of [-1, 1]) { const w = 64 + infla * 22; rr(ctx, k * 46 - w / 2, -h, w, h - 8, 22); rel(ctx, '#8a8f5a', 4);
    ctx.strokeStyle = 'rgba(40,40,20,0.45)'; ctx.lineWidth = 4; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(k * 46 - w / 2 + 6, -h * i / 4); ctx.lineTo(k * 46 + w / 2 - 6, -h * i / 4); ctx.stroke(); } }
  if (subida > 0.9) { rr(ctx, -110 - infla * 16, -330, 220 + infla * 32, 90 + infla * 10, 30); rel(ctx, '#8a8f5a', 4); ctx.strokeStyle = '#3a3a44'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-100, -300); ctx.lineTo(100, -300); ctx.stroke(); }
  ctx.strokeStyle = '#2c2c32'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(110, -300); ctx.quadraticCurveTo(190, -330, 200, -420); ctx.stroke();
  ctx.restore(); }
// ---------- montaña rusa ----------
function feria(ctx, t, cam) { cieloVuelo(ctx, t, cam, { vel: 0.2, suelo: false });
  capa(ctx, cam, 0.4, () => { ciudad(ctx, t, 540, 1180, 1400, 1.2); });
  capa(ctx, cam, 0.7, () => { ctx.fillStyle = '#7fae5a'; ctx.fillRect(-600, 1180, W + 1200, 800); for (let i = 0; i < 6; i++) pino(ctx, 80 + i * 190, 1240, 0.5); }); }
const LOOP = { cx: 540, cy: 820, r: 330 };
function viaLoop(ctx) { ctx.save(); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 26; ctx.beginPath(); ctx.arc(LOOP.cx, LOOP.cy, LOOP.r, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#f4efe2'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(LOOP.cx, LOOP.cy, LOOP.r - 14, 0, 7); ctx.stroke();
  ctx.strokeStyle = '#6b5a4a'; ctx.lineWidth = 14; for (const x of [300, 420, 660, 780]) { ctx.beginPath(); ctx.moveTo(x, LOOP.cy + 200); ctx.lineTo(x + (x < 540 ? -40 : 40), 1300); ctx.stroke(); }
  ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 26; ctx.beginPath(); ctx.moveTo(-200, LOOP.cy + LOOP.r); ctx.lineTo(1300, LOOP.cy + LOOP.r); ctx.stroke(); ctx.restore(); }
function vagon(ctx, t, x, y, rot, { gente = true, pelo = 0 } = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot);
  if (gente) for (const px of [-40, 40]) { ctx.save(); ctx.translate(px, -70); ctx.beginPath(); ctx.arc(0, -20, 34, 0, 7); rel(ctx, px < 0 ? '#f2c9a5' : '#b97a55', 3);
    ctx.fillStyle = px < 0 ? '#4a2e1c' : '#1e1a18'; ctx.beginPath(); ctx.ellipse(-6 - pelo * 10, -46, 34, 14, -0.3 - pelo * 0.4, 0, 7); ctx.fill();
    ctx.strokeStyle = px < 0 ? '#5f7a3a' : '#e0a640'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, 10); ctx.lineTo(-36, -70 + Math.sin(t * 10 + px) * 8); ctx.moveTo(20, 10); ctx.lineTo(36, -70 + Math.cos(t * 10 + px) * 8); ctx.stroke(); ctx.restore(); }
  rr(ctx, -110, -60, 220, 70, 20); rel(ctx, '#ffd93d', 5); ctx.beginPath(); ctx.arc(-70, 16, 16, 0, 7); rel(ctx, '#333', 3); ctx.beginPath(); ctx.arc(70, 16, 16, 0, 7); rel(ctx, '#333', 3); ctx.restore(); }
// ---------- gancho / bucle: cabina con cuenta atrás ----------
function escenaGancho(ctx, t, k, cuenta) { // k 0..1 dentro del tramo
  const g = lerp(6.5, 8.6, k); const cam = camOf(t, lerp(1.0, 1.08, k), 540, 1050, 3 + k * 4);
  cabina(ctx, t, cam, { g, tira: 0.6 + k * 0.4, mood: 'miedo', aplasta: 0.2 + Math.sin(t * 20) * 0.05, roll: -0.25 - k * 0.1, pitch: 200 + k * 200, vel: 2.2, mira: [0, -0.2] });
  capa(ctx, cam, 1, () => flechasG(ctx, t, 540, 620, 1, 3, 0.9));
  if (cuenta) { const n = cuenta; ctx.save(); const pul = 1 + 0.12 * (1 - ((t * 1.6) % 1)); ctx.translate(540, 760); ctx.scale(pul, pul); texto(ctx, String(n), 0, 0, 230, '#ff3b30'); ctx.restore(); }
}

const PLANOS = {
  // 0 — "Five seconds until 9 Gs knock you out."
  0: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.55) { const k = u / 0.55; escenaGancho(ctx, t, k, 5 - Math.min(2, Math.floor(k * 3))); }
    else { const k = (u - 0.55) / 0.45; const cam = camOf(t, lerp(1.0, 1.12, k), 540, 1000, 6);
      cieloVuelo(ctx, t, cam, { vel: 2.5, roll: 0.35, pitch: -100 + k * 300 });
      capa(ctx, cam, 1, () => caza(ctx, t, 560 + Math.sin(t * 3) * 10, 1000 - k * 120, 0.95, -0.55 - k * 0.25, { vapor: 1, fuego: 1 }));
      rayasVel(ctx, t, 0.8);
      ctx.save(); ctx.translate(540, 800); const s = back(ph(k, 0, 0.3)); ctx.scale(s, s); texto(ctx, '9G', 0, 0, 300, '#ff3b30'); ctx.restore();
      texto(ctx, String(2 - Math.min(1, Math.floor(k * 2))), 900, 1700, 150, '#ffd93d'); } },
  // 1 — "You yank the stick. Your seat slams up."
  1: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, tir = ease(ph(k, 0.2, 0.55)); // detalle: el guante tira de la palanca
      ctx.fillStyle = '#2f343c'; ctx.fillRect(0, 0, W, H);
      ctx.save(); ctx.translate(0, Math.sin(t * 40) * tir * 4);
      for (let i = 0; i < 4; i++) mfd(ctx, t, 90 + i * 240, 260, 200, 170, 0, i % 2);
      for (let r = 0; r < 3; r++) botones(ctx, t + r, 140 + r * 40, 520 + r * 60, 0, 8);
      ctx.save(); ctx.translate(560, 1750); ctx.rotate(lerp(0.15, -0.5, tir)); // palanca lateral
      rr(ctx, -40, -760, 80, 760, 30); rel(ctx, '#2c2c32', 6); rr(ctx, -80, -900, 160, 220, 50); rel(ctx, '#1f1f24', 6);
      ctx.beginPath(); ctx.arc(0, -880, 26, 0, 7); rel(ctx, '#c0392b', 4);
      // guante con dedos alrededor
      ctx.save(); ctx.translate(0, -780); rr(ctx, -130, -90, 260, 200, 70); rel(ctx, '#4b3a2a', 6); for (let i = 0; i < 4; i++) { rr(ctx, -110 + i * 58, -110, 52, 120, 24); rel(ctx, '#5a4632', 4); }
      rr(ctx, -150, 80, 300, 280, 40); rel(ctx, '#5f7a3a', 6); ctx.restore(); ctx.restore();
      ctx.restore(); impacto(ctx, t, 560, 900, ph(k, 0.5, 0.9), 220, '#ffd93d');
      if (k > 0.5) texto(ctx, 'PULL!', 540, 1550, 120, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5, golpe = Math.max(0, 1 - Math.abs(k - 0.25) * 6); const cam = camOf(t, lerp(1.05, 1.0, k), 540, 1100, 4 + golpe * 18);
      cabina(ctx, t, cam, { g: lerp(1.5, 3, k), tira: 1, aplasta: golpe * 0.9 + 0.15, mood: 'sorpresa', pitch: -k * 400, vel: 2 });
      capa(ctx, cam, 1, () => { impacto(ctx, t, 540, 1380, ph(k, 0.2, 0.6), 220, '#ffffff'); signo(ctx, t, a.t - k * a.d * 0.5 + 0.2, 700, 860, '!', '#ffd93d'); flechasG(ctx, t, 540, 700, ph(k, 0.3, 0.6), 2, 0.8); }); } },
  // 2 — "3 Gs. Your arms turn to lead."
  2: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, cae = ease(ph(k, 0.35, 0.9)); const cam = camOf(t, 1.02 + k * 0.05, 540, 1050, 3);
      // intenta levantar los brazos para darle a un interruptor... y caen con bloques de plomo
      cabina(ctx, t, cam, { g: 3, mood: 'esfuerzo', manoD: [150, lerp(-330, -90, cae)], manoI: [-150, lerp(-330, -90, cae)], sinPalanca: true,
        sostieneD: k > 0.3 ? plomo(t) : null, sostieneI: k > 0.3 ? plomo(t + 1) : null });
      if (k > 0.3) cartel(ctx, a.t - (k - 0.3) * a.d * 0.5, t, '3G', 780, 160, '#ff9a3d'); }
    else { const k = (u - 0.5) / 0.5; ctx.fillStyle = '#3a3f48'; ctx.fillRect(0, 0, W, H); // detalle: la mano no llega al interruptor del lateral
      for (let i = 0; i < 5; i++) { rr(ctx, 160, 320 + i * 190, 260, 140, 16); rel(ctx, '#2a2e35', 4); ctx.save(); ctx.translate(290, 390 + i * 190); ctx.rotate(i === 1 ? -0.5 : 0.5); rr(ctx, -12, -60, 24, 60, 8); rel(ctx, i === 1 ? '#ff3b30' : '#b8bec8', 3); ctx.restore(); }
      const intento = Math.sin(k * Math.PI * 3) * 0.5 + 0.5, baja = ease(k); const hx = 560 - intento * 120, hy = 600 + baja * 700;
      ctx.strokeStyle = LN; ctx.lineWidth = 150; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(1100, 1500); ctx.lineTo(hx + 60, hy + 60); ctx.stroke(); ctx.strokeStyle = '#5f7a3a'; ctx.lineWidth = 136; ctx.stroke();
      ctx.save(); ctx.translate(hx, hy); ctx.rotate(-0.4); rr(ctx, -80, -60, 160, 130, 50); rel(ctx, '#4b3a2a', 5); for (let i = 0; i < 4; i++) { rr(ctx, -84 + i * 42, -120 + Math.sin(t * 20 + i) * 6, 36, 80, 16); rel(ctx, '#5a4632', 4); } ctx.restore();
      ctx.save(); ctx.translate(hx + 40, hy + 90); plomo(t)(ctx); ctx.restore();
      flechasG(ctx, t, 760, 400, 1, 2, 1); texto(ctx, 'LIKE LEAD', 640, 1720, 110, '#e8e8e8'); } },
  // 3 — "Your 11-pound head now weighs 33."
  3: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.55) { const k = u / 0.55; const cam = camOf(t, 1.0, 540, 1100, 0); hangar(ctx, t, cam);
      // tres bolas caen una a una sobre la báscula: 11, 22, 33
      const nB = 1 + Math.floor(clamp(k * 3.2, 0, 2.99)), kB = (k * 3.2) % 1;
      capa(ctx, cam, 1, () => { const hunde = (nB - 1) / 2 + (kB < 0.2 ? (1 - kB / 0.2) * 0.1 : 0);
        basculaG(ctx, t, 540, 1260, nB * 11 * clamp(kB * 4 + 0.4), hunde);
        for (let i = 0; i < nB; i++) { const caeK = i === nB - 1 ? ease(clamp(kB * 3)) : 1; bola(ctx, 540 + (i - 1) * 150, lerp(300, 1120 + hunde * 30, caeK), 70, t * 0.2 + i); }
        if (kB < 0.3) impacto(ctx, t, 540 + (nB - 2) * 150, 1180, kB / 0.3, 140, '#ffd93d');
        personaje(ctx, t, SINCASCO, 860, 1420, 0.8, { mood: 'sorpresa', mira: [-0.6, 0.2], manoI: [-140, -260], manoD: [120, -140] }); });
      texto(ctx, nB === 1 ? '11 LB HEAD' : `x${nB}`, 540, 760, 120, '#ffffff'); }
    else { const k = (u - 0.55) / 0.45; const cam = camOf(t, lerp(1.25, 1.4, k), 540, 1020, 4);
      cabina(ctx, t, cam, { g: 3.2, mood: 'esfuerzo', cabeza: 0.18 + Math.sin(t * 9) * 0.03, incl: 0.06, boca: 'apretada' });
      capa(ctx, cam, 1, () => { const y0 = lerp(560, 760, ease(ph(k, 0, 0.4))); rr(ctx, 420, y0 - 110, 240, 130, 16); rel(ctx, '#7d848c', 5); texto(ctx, '33 LB', 540, y0 - 45, 64, '#ffffff');
        ctx.strokeStyle = '#d8262e'; ctx.lineWidth = 6; for (const s of [-1, 1]) { ctx.beginPath(); ctx.moveTo(540 + s * 70, 1110); ctx.quadraticCurveTo(540 + s * 90, 1160, 540 + s * 70, 1200); ctx.stroke(); } }); } },
  // 4 — "4 Gs. Warning one: red buttons turn grey."
  4: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, gr = ease(ph(k, 0.25, 1)); ctx.fillStyle = '#2f343c'; ctx.fillRect(0, 0, W, H); // detalle del panel con el dedo
      for (let r = 0; r < 5; r++) for (let i = 0; i < 4; i++) { const on = (Math.floor(t * 3 + i + r) % 4) !== 0; rr(ctx, 150 + i * 200, 620 + r * 170, 150, 110, 18); rel(ctx, mezcla(on ? '#ff3b30' : '#b02a22', on ? '#a0a0a0' : '#707070', gr), 5);
        ctx.fillStyle = `rgba(255,255,255,${0.35 * (1 - gr)})`; ctx.fillRect(170 + i * 200, 632 + r * 170, 60, 14); }
      ctx.save(); ctx.translate(lerp(900, 560, ease(ph(k, 0, 0.4))), lerp(1700, 1080, ease(ph(k, 0, 0.4)))); ctx.rotate(-0.5); rr(ctx, -40, -200, 80, 260, 36); rel(ctx, '#4b3a2a', 5); rr(ctx, -90, 40, 180, 500, 50); rel(ctx, '#5f7a3a', 5); ctx.restore();
      texto(ctx, 'WARNING 1', 540, 1640, 120, '#ffd93d'); dialG(ctx, 880, 400, 90, 4); }
    else { const k = (u - 0.5) / 0.5; const cam = camOf(t, 1.05, 540, 1050, 3);
      cabina(ctx, t, cam, { g: 4.2, gris: 0.5 + k * 0.5, mood: 'esfuerzo', mira: [0.4, 0.4], cabeza: 0.1 });
      gris(ctx, 0.4 + ease(k) * 0.5); texto(ctx, 'COLOR FADES', 540, 780, 110, '#d0d0d0'); } },
  // 5 — "Warning two: tunnel vision."
  5: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; const cam = camOf(t, lerp(1.0, 1.1, k), 540, 900, 3); // vista del piloto: sale el cielo, el túnel se cierra
      cieloVuelo(ctx, t, cam, { vel: 2, roll: -0.3 + Math.sin(t) * 0.05, pitch: 150 });
      capa(ctx, cam, 0.9, () => { ctx.strokeStyle = '#2b2f36'; ctx.lineWidth = 60; ctx.beginPath(); ctx.moveTo(0, 1800); ctx.quadraticCurveTo(540, 160, 1080, 1800); ctx.stroke(); caza(ctx, t, 760, 640, 0.35, -0.3, { fuego: 1 }); });
      ctx.save(); ctx.strokeStyle = 'rgba(67,255,138,0.8)'; ctx.lineWidth = 4; ctx.strokeRect(390, 900, 300, 220); ctx.beginPath(); ctx.moveTo(480, 1010); ctx.lineTo(600, 1010); ctx.stroke(); ctx.restore();
      gris(ctx, 0.8); tunel(ctx, 0.15 + k * 0.45); texto(ctx, 'WARNING 2', 540, 1640, 120, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5; const cam = camOf(t, lerp(1.6, 1.75, k), 540, 1000, 3); // cara de cerca, se frota la visera
      cabina(ctx, t, cam, { g: 5, gris: 1, mood: 'miedo', cierra: Math.floor(t * 3) % 2 === 0 && k > 0.5, manoI: [-60 + Math.sin(t * 8) * 30, -380], mira: [Math.sin(t * 4) * 0.4, 0] });
      gris(ctx, 0.9); tunel(ctx, 0.45 + k * 0.3); texto(ctx, 'TUNNEL VISION', 540, 1640, 100, '#ffffff'); } },
  // 6 — "6 Gs. Your blood sinks into your legs."
  6: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; const cam = camOf(t, 1.02, 540, 1050, 3); // rayos X: la sangre baja
      cabina(ctx, t, cam, { g: 6, gris: 0.7, mood: 'esfuerzo', oscuro: 0.3 });
      ctx.fillStyle = 'rgba(10,20,40,0.7)'; ctx.fillRect(0, 0, W, H);
      cuerpoSangre(ctx, t, 540, 1350, 1.0, ease(k) * 0.75, 1.6); flechasG(ctx, t, 820, 700, 1, 1, 1.1); texto(ctx, '6G', 540, 1700, 150, '#ff3b30'); }
    else { const k = (u - 0.5) / 0.5; const cam = camOf(t, lerp(1.0, 1.08, k), 540, 1100, 4); // cara pálida, piernas hinchadas
      cabina(ctx, t, cam, { g: 6.4, gris: 0.8, mood: 'triste', look: { ...PILOTO, skin: mezcla('#f2c9a5', '#ded7d0', k).replace(/rgb\((\d+),(\d+),(\d+)\)/, (m, r, g, b) => '#' + [r, g, b].map((v) => (+v).toString(16).padStart(2, '0')).join('')) }, cabeza: 0.12 });
      capa(ctx, cam, 1, () => { for (const s of [-1, 1]) { ctx.fillStyle = `rgba(216,38,46,${0.25 + k * 0.3})`; ctx.beginPath(); ctx.ellipse(540 + s * 90, 1560, 90 + Math.sin(t * 9) * 6 + k * 20, 80, 0, 0, 7); ctx.fill(); } });
      cuerpoSangre(ctx, t, 900, 1000, 0.35, 0.8 + k * 0.15, 2); gris(ctx, 0.5); } },
  // 7 — "Lights out. The jet keeps flying. You don't."
  7: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.45) { const k = u / 0.45; const cam = camOf(t, 1.05, 540, 1050, 2 * (1 - k)); // se apaga: G-LOC
      const sl = ease(ph(k, 0.3, 0.8));
      cabina(ctx, t, cam, { g: lerp(7.5, 8.8, k), gris: 1, mood: sl > 0.5 ? 'neutral' : 'miedo', cierra: sl > 0.4, cabeza: sl * 0.55, incl: sl * 0.12, brazos: sl > 0.3 ? 'suelto' : 'ok', sinPalanca: sl > 0.3, oscuro: 0.4 });
      gris(ctx, 1); tunel(ctx, 0.6 + k * 0.4); if (k > 0.75) texto(ctx, 'G-LOC', 540, 960, 170, '#ff3b30'); }
    else { const k = (u - 0.45) / 0.55; const cam = camOf(t, lerp(1.0, 1.15, k), 540, 950, 0); // fuera: el avión sigue, solo
      cieloVuelo(ctx, t, cam, { vel: 1.2, roll: lerp(0, 0.25, k), pitch: -200 });
      capa(ctx, cam, 1, () => { caza(ctx, t, lerp(300, 720, k), lerp(880, 1000, k), 0.8, lerp(-0.1, 0.25, k), { fuego: 0.6, piloto: 'ko' });
        ctx.save(); ctx.globalAlpha = 0.6 * ph(k, 0.4, 0.7); texto(ctx, 'Zz', lerp(400, 820, k), 820 - Math.sin(t * 3) * 20, 60, '#ffffff'); ctx.restore(); });
      negro(ctx, 1 - ph(k, 0, 0.25)); texto(ctx, "YOU DON'T", 540, 1640, 120, '#ffffff'); } },
  // 8 — "Pilots wear a suit that crushes legs and belly." (interior)
  8: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, sube = ease(ph(k, 0.1, 0.8)); const cam = camOf(t, 1.0, 540, 1100, 0); hangar(ctx, t, cam);
      capa(ctx, cam, 1, () => { taquilla(ctx, 140, 940, ease(ph(k, 0, 0.3))); taquilla(ctx, 820, 940, 0);
        personaje(ctx, t, SINCASCO, 500, 1420, 0.95, { mood: 'neutral', mira: [0.3, 0.3], manoI: [-90, lerp(-60, -260, sube)], manoD: [90, lerp(-60, -260, sube)] });
        trajeG(ctx, t, 500, 1420, 0.95, 0, Math.max(0.2, sube));
        personaje(ctx, t, MECA, 780, 1420, 0.85, { mood: 'feliz', mira: [-0.6, 0.2], manoI: [-200, -230 + Math.sin(t * 12) * 30], anda: k < 0.3 ? t * 9 : null, lado: -1 }); });
      texto(ctx, 'G-SUIT', 540, 760, 140, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5, inf = 0.5 + 0.5 * Math.sin(k * Math.PI * 2 - 1.2); const cam = camOf(t, 1.12, 540, 1150, 2); hangar(ctx, t, cam);
      capa(ctx, cam, 1, () => { personaje(ctx, t, SINCASCO, 540, 1420, 1.0, { mood: 'esfuerzo', aplasta: inf * 0.4, ancho: 1 + inf * 0.1, manoI: [-150, -120], manoD: [150, -120] });
        trajeG(ctx, t, 540, 1420, 1.0, inf, 1);
        for (const s of [-1, 1]) { ctx.save(); ctx.translate(540 + s * (230 + (1 - inf) * 30), 1250); ctx.scale(-s, 1); ctx.beginPath(); ctx.moveTo(0, -20); ctx.lineTo(60, -20); ctx.lineTo(60, -45); ctx.lineTo(110, 0); ctx.lineTo(60, 45); ctx.lineTo(60, 20); ctx.lineTo(0, 20); ctx.closePath(); rel(ctx, '#ff3b30', 4); ctx.restore(); }
        ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 5; i++) { const kk = (t * 2 + i / 5) % 1; ctx.beginPath(); ctx.arc(660 + kk * 80, 1150 - kk * 60, 8 + kk * 10, 0, 7); ctx.fill(); } });
      texto(ctx, 'SQUEEZE!', 540, 760, 140, '#ffffff'); } },
  // 9 — "Then you strain, every muscle locked."
  9: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; const cam = camOf(t, lerp(1.1, 1.25, k), 540, 1050, 5); const vib = Math.sin(t * 30) * 0.02;
      cabina(ctx, t, cam, { g: 8, gris: 0.2, mood: 'esfuerzo', boca: 'apretada', incl: vib, look: { ...PILOTO, ancho: 1.12 }, tira: 1 });
      capa(ctx, cam, 1, () => { ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283 + t; const r1 = 330 + Math.sin(t * 10 + i) * 20; ctx.beginPath(); ctx.moveTo(540 + Math.cos(an) * r1, 1100 + Math.sin(an) * r1 * 0.9); ctx.lineTo(540 + Math.cos(an) * (r1 + 60), 1100 + Math.sin(an) * (r1 + 60) * 0.9); ctx.stroke(); } });
      texto(ctx, 'STRAIN!', 540, 760, 150, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5; ctx.fillStyle = '#2f343c'; ctx.fillRect(0, 0, W, H); // detalle: puño apretado + sangre que se queda arriba
      ctx.save(); ctx.translate(420 + Math.sin(t * 40) * 4, 1150); rr(ctx, -40, -40, 80, 900, 30); rel(ctx, '#2c2c32', 6);
      rr(ctx, -170, -160, 340, 260, 80); rel(ctx, '#4b3a2a', 6); for (let i = 0; i < 4; i++) { rr(ctx, -150 + i * 78, -190, 70, 150, 30); rel(ctx, '#5a4632', 4); }
      ctx.strokeStyle = 'rgba(30,20,10,0.6)'; ctx.lineWidth = 5; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(-120 + i * 70, 40); ctx.lineTo(-100 + i * 70, 90); ctx.stroke(); }
      ctx.restore(); for (let i = 0; i < 4; i++) { const kk = (t * 0.9 + i / 4) % 1; ctx.fillStyle = 'rgba(160,220,255,0.8)'; ctx.beginPath(); ctx.ellipse(300 + i * 90, 900 + kk * 500, 10, 16, 0, 0, 7); ctx.fill(); }
      cuerpoSangre(ctx, t, 820, 1000, 0.55, 0.25 - k * 0.15, 2.2); dialG(ctx, 820, 1520, 110, 8.6 + Math.sin(t * 6) * 0.2);
      texto(ctx, 'BLOOD STAYS UP', 540, 760, 90, '#ffffff'); } },
  // 10 — "Newer F-16s grab the controls and pull up."
  10: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; const cam = camOf(t, lerp(1.0, 1.15, k), 540, 1000, 4); // picado hacia el suelo, alarma
      cieloVuelo(ctx, t, cam, { vel: 3, roll: 0.1, pitch: -500 - k * 300 });
      capa(ctx, cam, 1, () => { caza(ctx, t, 540, lerp(700, 1000, k), 0.7, 0.75, { fuego: 0.4, piloto: 'ko' }); for (let i = 0; i < 6; i++) pino(ctx, 160 + i * 150, 1500 + Math.sin(i) * 30, lerp(0.4, 0.9, k)); });
      rayasVel(ctx, t, 0.6); if (Math.floor(t * 5) % 2) { ctx.fillStyle = 'rgba(255,0,0,0.15)'; ctx.fillRect(0, 0, W, H); texto(ctx, 'PULL UP', 540, 760, 150, '#ff3b30'); } }
    else { const k = (u - 0.5) / 0.5, sube = ease(ph(k, 0, 0.7)); const cam = camOf(t, 1.05, 540, 1050, 3); // el avión tira solo de la palanca
      cieloVuelo(ctx, t, cam, { vel: 3, roll: 0, pitch: lerp(-700, 300, sube) });
      capa(ctx, cam, 1, () => { caza(ctx, t, lerp(300, 700, k), lerp(1100, 820, sube), 0.75, lerp(0.5, -0.5, sube), { fuego: 1, vapor: sube, piloto: 'ko' });
        for (let i = 0; i < 7; i++) { ctx.save(); ctx.translate(140 + i * 130, 1420); ctx.rotate(Math.sin(t * 12 + i) * 0.15 * (1 - k)); pino(ctx, 0, 0, 0.6); ctx.restore(); } });
      ctx.save(); ctx.translate(820, 1650); rr(ctx, -150, -60, 300, 120, 20); rel(ctx, '#1a1d22', 4); texto(ctx, 'AUTO', 0, 0, 70, '#43ff8a'); ctx.restore();
      ctx.save(); ctx.translate(160, 1650); ctx.rotate(t * 3); for (let i = 0; i < 8; i++) { ctx.rotate(Math.PI / 4); ctx.fillStyle = '#43ff8a'; ctx.fillRect(-12, -70, 24, 30); } ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); rel(ctx, '#43ff8a', 4); ctx.restore();
      texto(ctx, 'SAVED', 540, 760, 150, '#43ff8a'); } },
  // 11 — "Roller coasters peak near 5 Gs, for one second."
  11: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; const cam = camOf(t, 1.0, 540, 1000, 0); feria(ctx, t, cam); // el vagón entra en el rizo
      const ang = lerp(Math.PI * 0.5 + 1.2, Math.PI * 0.5 - 1.6, ease(k)); // sube por la derecha
      capa(ctx, cam, 1, () => { viaLoop(ctx); const x = LOOP.cx + Math.cos(ang) * (LOOP.r - 40), y = LOOP.cy + Math.sin(ang) * (LOOP.r - 40);
        vagon(ctx, t, x, y, ang - Math.PI * 0.5, { pelo: 1 }); personaje(ctx, t, MECA, 200, 1420, 0.6, { mood: 'sorpresa', mira: [0.6, -0.6], manoI: [-80, -380], manoD: [120, -300] }); });
      texto(ctx, 'ROLLER COASTER', 540, 1660, 100, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5; const cam = camOf(t, 1.0, 540, 1000, k > 0.2 && k < 0.5 ? 6 : 0); feria(ctx, t, cam);
      const ang = lerp(Math.PI * 0.5 - 1.6, -Math.PI * 1.5, ease(k));
      capa(ctx, cam, 1, () => { viaLoop(ctx); const x = LOOP.cx + Math.cos(ang) * (LOOP.r - 40), y = LOOP.cy + Math.sin(ang) * (LOOP.r - 40); vagon(ctx, t, x, y, ang - Math.PI * 0.5, { pelo: 1 }); });
      const pico = k > 0.2 && k < 0.5; dialG(ctx, 830, 1580, 120, pico ? 5 : lerp(2, 1, k)); texto(ctx, pico ? '5G' : '1 SEC', 540, 760, 160, pico ? '#ff3b30' : '#ffffff');
      ctx.save(); ctx.translate(230, 1580); ctx.beginPath(); ctx.arc(0, 0, 100, 0, 7); rel(ctx, '#f4efe2', 6); ctx.strokeStyle = LN; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(-1.57 + k * 6.283) * 80, Math.sin(-1.57 + k * 6.283) * 80); ctx.stroke(); rr(ctx, -20, -130, 40, 30, 6); rel(ctx, '#c0392b', 4); ctx.restore(); } },
  // 12 — "Human Body series. Fighter jet or roller coaster?"
  12: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.4) { const k = u / 0.4; ctx.fillStyle = '#f3ead8'; ctx.fillRect(0, 0, W, H); // tarjeta de la serie
      ctx.save(); ctx.globalAlpha = 0.08; for (let i = 0; i < 40; i++) { ctx.fillStyle = '#6b5a4a'; ctx.fillRect(hash(i) * W, hash(i + 1) * H, 4, 4); } ctx.restore();
      cuerpoSangre(ctx, t, 540, 1450, 0.75, 0, 1); ctx.save(); ctx.translate(540, 760); ctx.rotate(-0.04); const s = back(ph(k, 0, 0.4)); ctx.scale(s, s);
      rr(ctx, -420, -110, 840, 220, 20); rel(ctx, '#c0392b', 6); texto(ctx, 'HUMAN BODY', 0, -10, 130, '#ffffff'); ctx.restore(); texto(ctx, 'SERIES', 540, 940, 80, '#2a2230'); }
    else { const k = (u - 0.4) / 0.6; // pantalla partida: caza contra montaña rusa
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); const c1 = camOf(t, 1, 300, 1000); cieloVuelo(ctx, t, c1, { vel: 2, pitch: 200 }); capa(ctx, c1, 1, () => caza(ctx, t, 340, 900, 0.55, -0.4, { vapor: 1 })); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); const c2 = camOf(t, 1, 800, 1000); feria(ctx, t, c2);
      capa(ctx, c2, 1, () => { viaLoop(ctx); const an = t * 2.2; vagon(ctx, t, LOOP.cx + Math.cos(an) * (LOOP.r - 40), LOOP.cy + Math.sin(an) * (LOOP.r - 40), an + Math.PI * 0.5, { pelo: 1 }); }); ctx.restore();
      ctx.fillStyle = LN; ctx.fillRect(W / 2 - 8, 0, 16, H);
      ctx.save(); ctx.translate(540, 1200); const s = back(ph(k, 0.1, 0.4)); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); rel(ctx, '#ffd93d', 6); texto(ctx, '?', 0, 6, 150, '#2a2230'); ctx.restore();
      texto(ctx, 'JET', 270, 1650, 120, '#ffffff'); texto(ctx, 'COASTER', 810, 1650, 100, '#ffffff');
      personaje(ctx, t, SINCASCO, 540, 1920, 0.7, { mood: 'feliz', mira: [Math.sin(t * 3), -0.2], manoI: [-260, -260 + Math.sin(t * 6) * 20], manoD: [260, -260 - Math.sin(t * 6) * 20] }); } },
  // 13 — bucle: "Pull hard enough, and you get…" → termina igual que empieza el plano 0
  13: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.45) { const k = u / 0.45; const cam = camOf(t, lerp(1.2, 1.05, k), 540, 1000, 2); // le pone la mano a la palanca
      cabina(ctx, t, cam, { g: lerp(1, 3, k), mood: 'enfado', mira: [0.3, 0.4], manoD: [lerp(40, 120, k), lerp(-60, -150, k)], tira: k * 0.3, vel: 1.5 });
      capa(ctx, cam, 1, () => signo(ctx, t, a.t - k * a.d * 0.45 + 0.1, 720, 860, '!', '#ff3b30')); }
    else { const k = (u - 0.45) / 0.55; escenaGancho(ctx, t, k * 0.0 + 0, k > 0.7 ? 5 : 0);
      const pre = 1 - ease(ph(k, 0, 0.6)); if (pre > 0) { ctx.fillStyle = `rgba(255,255,255,${pre * 0.5})`; ctx.fillRect(0, 0, W, H); } } },
};
// el plano del bucle (params.bucle) reutiliza el plano 0: debe acabar igual que empieza el plano 0
const _p0 = PLANOS[0];
PLANOS[0] = (ctx, a, K) => (a.params && a.params.bucle ? PLANOS[13](ctx, a, K) : _p0(ctx, a, K));
export default PLANOS;
