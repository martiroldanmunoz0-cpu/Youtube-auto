// PAPEL ANCHO: el estilo papel (personajes con volumen y contorno fino) para escenas a medida HORIZONTALES (1920×1080).
// Cámara con capas de profundidad, cielos, nieve, prehistoria (chozas, bisontes, lanzas, cráneos, ADN) y piezas comunes.
import { personaje, rotulo, texto, rr, volumen, elipse, hash, tono, lerp, ease, back, ph, clamp, pino } from './papel.mjs';
export { personaje, rotulo, texto, rr, volumen, elipse, hash, tono, lerp, ease, back, ph, clamp, pino };
export const AW = 1920, AH = 1080, GY = 940;
const L = 'rgba(40,30,28,0.85)';
export const U = (a) => clamp(a.t / (a.d || 4));
// fase relativa a la duración del plano
export const F = (a, f0, f1) => clamp((U(a) - f0) / (f1 - f0));

// ---------- cámara: z (zoom), fx/fy (foco), temblor; prof = profundidad de la capa (paralaje) ----------
export function cam(a, z0 = 1, z1 = 1.06, fx = AW / 2, fy = AH / 2, temblor = 0) { return { z: lerp(z0, z1, ease(U(a))), fx, fy, t: a.t, temblor }; }
export function capa(ctx, c, prof, fn) {
  ctx.save();
  const z = 1 + (c.z - 1) * prof, ox = (AW / 2 - c.fx) * prof * 0.35, oy = (AH / 2 - c.fy) * prof * 0.25;
  ctx.translate(AW / 2 + ox, AH / 2 + oy); ctx.scale(z, z); ctx.translate(-AW / 2, -AH / 2);
  if (c.temblor) ctx.translate(Math.sin(c.t * 47) * c.temblor, Math.cos(c.t * 39) * c.temblor);
  fn(); ctx.restore();
}

// ---------- personajes (personaje de papel + barba, ceja marcada, pieles, casco) ----------
// sp extra: barba (color o true), cejaN (ceja de neandertal), pieles (ropa de pieles), casco ('hierro'), trenzas
export function P(ctx, t, sp, x, y, s, pose = {}) {
  const r = personaje(ctx, t, sp, x, y, s, pose);
  const fa = pose.anda, andando = fa !== undefined && fa !== null && fa !== false;
  const bote = andando ? Math.abs(Math.sin(fa)) * 12 : 0;
  // cuerpo: piezas de piel (correa cruzada + borde con flecos) tapan los cordones de la sudadera
  const ap = pose.aplasta || 0, resp = Math.sin(t * 2.6 + x * 0.01) * 0.012, lado = pose.lado || 1;
  // misma transformación que el cuerpo de personaje() (inclinación, aplastar, respirar)
  const cuerpo = () => { ctx.translate(x, y - (pose.salto || 0) - bote); ctx.scale(s * (1 + ap * 0.08), s * (1 + resp - ap * 0.08)); ctx.rotate((pose.incl || 0) + (andando ? lado * 0.04 : 0)); ctx.translate(0, 40 * (pose.sentado || 0)); };
  if (sp.pieles) { const an = pose.ancho || sp.ancho || 1;
    ctx.save(); cuerpo();
    ctx.beginPath(); ctx.moveTo(-70 * an, -268); ctx.lineTo(-30 * an, -272); ctx.lineTo(96 * an, -96); ctx.lineTo(60 * an, -84); ctx.closePath(); volumen(ctx, sp.correa || '#5a3a22', -70, -272, 170, 190, 3);
    ctx.beginPath(); ctx.moveTo(-104 * an, -84); for (let i = 0; i <= 10; i++) ctx.lineTo((-104 + i * 20.8) * an, -84 + (i % 2 ? 26 : 4)); ctx.lineTo(104 * an, -100); ctx.quadraticCurveTo(0, -116, -104 * an, -100); ctx.closePath(); volumen(ctx, tono(sp.ropa, -0.2), -104, -116, 208, 60, 3);
    ctx.beginPath(); ctx.ellipse(0, -266, 70 * an, 20, 0, 0, 7); volumen(ctx, sp.cuello || '#d8c4a0', -70, -286, 140, 40, 3);
    ctx.restore(); }
  // misma transformación que la cabeza de personaje(): inclinación, aplastar, respirar y balanceo
  // (antes la barba/casco iban fijos y se descolocaban cuando el cuerpo se inclinaba)
  ctx.save(); cuerpo(); ctx.translate(0, -262); ctx.rotate((pose.cabeza || 0) + Math.sin(t * 1.7) * 0.02); ctx.translate(0, -118);
  if (sp.cejaN) { rr(ctx, -96, -70, 192, 26, 13); ctx.fillStyle = tono(sp.skin, -0.12); ctx.fill(); ctx.strokeStyle = L; ctx.lineWidth = 3; ctx.stroke();
    ctx.beginPath(); ctx.ellipse(0, 40, 22, 18, 0, 0, 7); ctx.fillStyle = tono(sp.skin, -0.1); ctx.fill(); }
  if (sp.barba) { const col = typeof sp.barba === 'string' ? sp.barba : sp.hairCol; const lg = sp.barbaLarga ? 70 : 30;
    ctx.beginPath(); ctx.moveTo(-122, 0); ctx.quadraticCurveTo(-120, 110 + lg, 0, 130 + lg); ctx.quadraticCurveTo(120, 110 + lg, 122, 0);
    ctx.quadraticCurveTo(110, 70, 60, 84); ctx.quadraticCurveTo(0, 104, -60, 84); ctx.quadraticCurveTo(-110, 70, -122, 0); ctx.closePath(); volumen(ctx, col, -122, 0, 244, 130 + lg, 3);
    if (sp.trenzas) for (const k of [-1, 1]) { rr(ctx, k * 30 - 9, 100 + lg, 18, 50, 9); volumen(ctx, tono(col, -0.15), k * 30 - 9, 100 + lg, 18, 50, 2); }
    ctx.beginPath(); ctx.moveTo(-50, 52); ctx.quadraticCurveTo(0, 36, 50, 52); ctx.quadraticCurveTo(0, 62, -50, 52); ctx.fillStyle = tono(col, -0.1); ctx.fill(); }
  if (sp.casco) { ctx.beginPath(); ctx.moveTo(-130, -30); ctx.quadraticCurveTo(-134, -170, 0, -178); ctx.quadraticCurveTo(134, -170, 130, -30); ctx.closePath(); volumen(ctx, '#8d95a3', -134, -178, 268, 148, 4);
    rr(ctx, -132, -50, 264, 26, 8); volumen(ctx, '#6d7482', -132, -50, 264, 26, 3); rr(ctx, -12, -175, 24, 130, 6); volumen(ctx, '#6d7482', -12, -175, 24, 130, 2);
    rr(ctx, -13, -30, 26, 70, 8); volumen(ctx, '#7a8290', -13, -30, 26, 70, 3); }
  if (sp.cinta) { rr(ctx, -128, -78, 256, 22, 8); volumen(ctx, sp.cinta, -128, -78, 256, 22, 3); }
  if (sp.panuelo) { ctx.beginPath(); ctx.moveTo(-132, -30); ctx.quadraticCurveTo(-130, -160, 0, -164); ctx.quadraticCurveTo(130, -160, 132, -30); ctx.quadraticCurveTo(0, -90, -132, -30); ctx.closePath(); volumen(ctx, sp.panuelo, -132, -164, 264, 134, 3); }
  ctx.restore();
  return r;
}

// ---------- cielos, suelo, nieve, luz ----------
export function cieloG(ctx, c, c1, c2, opt = {}) {
  capa(ctx, c, 0.15, () => { const g = ctx.createLinearGradient(0, -200, 0, GY); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-600, -600, AW + 1200, AH + 1200);
    if (opt.sol) { const [sx, sy, sr, sc] = opt.sol; const sg = ctx.createRadialGradient(sx, sy, 4, sx, sy, sr * 2.4); sg.addColorStop(0, sc || '#fff6d8'); sg.addColorStop(0.35, sc ? sc : '#ffe08a'); sg.addColorStop(1, 'rgba(255,224,138,0)'); ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, sr * 2.4, 0, 7); ctx.fill(); }
    if (opt.estrellas) for (let i = 0; i < 140; i++) { ctx.globalAlpha = (0.4 + 0.6 * Math.abs(Math.sin(c.t * 1.5 + i))) * opt.estrellas; ctx.fillStyle = '#fff'; const r = hash(i + 3) > 0.9 ? 3.5 : 2; ctx.beginPath(); ctx.arc(-300 + hash(i) * (AW + 600), hash(i + 50) * 620, r, 0, 7); ctx.fill(); }
    if (opt.luna) { const [lx, ly, lr] = opt.luna; const lg = ctx.createRadialGradient(lx, ly, lr, lx, ly, lr * 3); lg.addColorStop(0, 'rgba(230,236,255,0.35)'); lg.addColorStop(1, 'rgba(230,236,255,0)'); ctx.globalAlpha = 1; ctx.fillStyle = lg; ctx.beginPath(); ctx.arc(lx, ly, lr * 3, 0, 7); ctx.fill(); ctx.beginPath(); ctx.arc(lx, ly, lr, 0, 7); volumen(ctx, '#f2f0e6', lx - lr, ly - lr, lr * 2, lr * 2, 3); }
    ctx.globalAlpha = 1; });
}
export function montes(ctx, c, col = '#c8d4e4', nieve = '#f4f8fc', y0 = 700, prof = 0.3, seed = 0) {
  capa(ctx, c, prof, () => { ctx.beginPath(); ctx.moveTo(-700, GY); let x = -700; const pk = [];
    for (let i = 0; x < AW + 700; i++) { const w = 260 + hash(i + seed) * 260, h = y0 - hash(i + 7 + seed) * 260; pk.push([x + w / 2, h, w]); ctx.lineTo(x + w / 2, h); x += w; ctx.lineTo(x, y0 + 120); }
    ctx.lineTo(AW + 700, GY); ctx.closePath(); ctx.fillStyle = col; ctx.fill();
    if (nieve) { ctx.fillStyle = nieve; for (const [px, py, w] of pk) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px - w * 0.18, py + 70); ctx.lineTo(px - w * 0.06, py + 52); ctx.lineTo(px + 0.02 * w, py + 76); ctx.lineTo(px + w * 0.18, py + 66); ctx.closePath(); ctx.fill(); } } });
}
export function bosque(ctx, c, n = 18, y = 800, prof = 0.55, oscuro = true, seed = 3, nevado = true) {
  capa(ctx, c, prof, () => { for (let i = 0; i < n; i++) { const px = -500 + i * ((AW + 1000) / n) + hash(i + seed) * 60, py = y + hash(i + seed + 2) * 50, s = 0.7 + hash(i + seed + 5) * 0.45;
    pino(ctx, px, py, s, oscuro); if (nevado) { ctx.save(); ctx.translate(px, py); ctx.scale(s, s); ctx.fillStyle = 'rgba(250,252,255,0.9)'; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(-26 + j * 6, -180 - j * 70 + 40); ctx.lineTo(0, -150 - j * 70); ctx.lineTo(26 - j * 6, -180 - j * 70 + 40); ctx.closePath(); ctx.fill(); } ctx.restore(); } } });
}
export function sueloG(ctx, c, c1 = '#f4f8fc', c2 = '#d6e0ee', y = GY - 60) {
  capa(ctx, c, 1, () => { const g = ctx.createLinearGradient(0, y, 0, AH + 200); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-600, y + 20); ctx.quadraticCurveTo(AW / 2, y - 30, AW + 600, y + 20); ctx.lineTo(AW + 600, AH + 600); ctx.lineTo(-600, AH + 600); ctx.closePath(); ctx.fill();
    ctx.strokeStyle = L; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-600, y + 20); ctx.quadraticCurveTo(AW / 2, y - 30, AW + 600, y + 20); ctx.stroke();
    ctx.fillStyle = 'rgba(150,170,200,0.25)'; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.ellipse(-200 + hash(i + 40) * (AW + 400), y + 60 + hash(i + 41) * 200, 140, 16, 0, 0, 7); ctx.fill(); } });
}
// nieve que cae (pantalla); k = intensidad, viento = desplazamiento lateral
export function nevada(ctx, t, k = 1, viento = 1) { ctx.save(); ctx.fillStyle = 'rgba(255,255,255,0.88)'; const n = Math.round(110 * k);
  for (let i = 0; i < n; i++) { const sp = 0.6 + hash(i + 2) * 0.8, kk = (t * 0.18 * sp + hash(i)) % 1; const x = ((hash(i + 7) * (AW + 400) + t * 90 * viento * sp + Math.sin(t * 1.3 + i) * 20) % (AW + 400)) - 200, y = -40 + kk * (AH + 80); ctx.beginPath(); ctx.arc(x, y, 2.5 + hash(i + 3) * 4.5, 0, 7); ctx.fill(); }
  ctx.restore(); }
// rachas de viento (líneas blancas)
export function rachas(ctx, t, k = 1) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.5)'; ctx.lineWidth = 4; ctx.lineCap = 'round'; for (let i = 0; i < 7 * k; i++) { const kk = (t * 0.5 + hash(i + 11)) % 1, x = -300 + kk * (AW + 600), y = 150 + hash(i + 12) * 700; ctx.globalAlpha = Math.sin(kk * Math.PI) * 0.8; ctx.beginPath(); ctx.moveTo(x, y); ctx.bezierCurveTo(x + 80, y - 20, x + 160, y + 20, x + 260, y); ctx.stroke(); } ctx.restore(); }
// luz cálida de hoguera + viñeta oscura (noche)
export function luzFuego(ctx, t, x, y, r = 700, k = 1) { ctx.save(); ctx.globalCompositeOperation = 'lighter'; const f = 0.92 + 0.08 * Math.sin(t * 13) * Math.sin(t * 7.3); const g = ctx.createRadialGradient(x, y, 10, x, y, r * f); g.addColorStop(0, `rgba(255,150,60,${0.35 * k})`); g.addColorStop(1, 'rgba(255,120,40,0)'); ctx.fillStyle = g; ctx.fillRect(x - r, y - r, r * 2, r * 2); ctx.restore(); }
export function vineta(ctx, k = 0.5, col = '0,0,0') { const v = ctx.createRadialGradient(AW / 2, AH / 2, 520, AW / 2, AH / 2, 1250); v.addColorStop(0, `rgba(${col},0)`); v.addColorStop(1, `rgba(${col},${k})`); ctx.save(); ctx.fillStyle = v; ctx.fillRect(-50, -50, AW + 100, AH + 100); ctx.restore(); }
export function tinte(ctx, col, alpha) { ctx.save(); ctx.globalAlpha = alpha; ctx.fillStyle = col; ctx.fillRect(-50, -50, AW + 100, AH + 100); ctx.restore(); }
export function fogon(ctx, k, col = '255,255,255') { if (k <= 0) return; tinte(ctx, `rgb(${col})`, k); }
// vaho al respirar
export function vaho(ctx, t, x, y, dir = 1, k = 1) { ctx.save(); for (let i = 0; i < 3; i++) { const kk = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = (1 - kk) * 0.55 * k; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x + dir * kk * 90, y - kk * 30, 10 + kk * 30, 0, 7); ctx.fill(); } ctx.restore(); }
// humo que sube
export function humo(ctx, t, x, y, s = 1, col = '#b8b4bc') { ctx.save(); for (let i = 0; i < 6; i++) { const kk = (t * 0.25 + i / 6) % 1; ctx.globalAlpha = (1 - kk) * 0.5; ctx.fillStyle = col; ctx.beginPath(); ctx.arc(x + Math.sin(t * 0.8 + i) * 30 * s + kk * 60 * s, y - kk * 420 * s, (20 + kk * 60) * s, 0, 7); ctx.fill(); } ctx.restore(); }
// chispas de hoguera
export function chispas(ctx, t, x, y, n = 12) { ctx.save(); for (let i = 0; i < n; i++) { const kk = (t * 0.6 + hash(i + 70)) % 1; ctx.globalAlpha = 1 - kk; ctx.fillStyle = i % 2 ? '#ffd27a' : '#ff8a3a'; ctx.beginPath(); ctx.arc(x + Math.sin(t * 3 + i * 2) * 40 + (hash(i) - 0.5) * 80, y - kk * 380, 4, 0, 7); ctx.fill(); } ctx.restore(); }
// estrellitas de golpe girando sobre una cabeza
export function mareo(ctx, t, x, y, r = 90) { for (let i = 0; i < 5; i++) { const a = t * 4 + i * 1.256; const px = x + Math.cos(a) * r, py = y + Math.sin(a) * r * 0.32; ctx.save(); ctx.translate(px, py); ctx.rotate(t * 3); ctx.beginPath(); for (let j = 0; j < 10; j++) { const an = j / 10 * 6.283, rr2 = j % 2 ? 9 : 22; ctx.lineTo(Math.cos(an) * rr2, Math.sin(an) * rr2); } ctx.closePath(); volumen(ctx, '#ffd93d', -22, -22, 44, 44, 3); ctx.restore(); } }

// ---------- tarjetas y paneles de dato ----------
export function papelFondo(ctx, c1 = '#f3e6c8', c2 = '#e2cfa6') { ctx.save(); const g = ctx.createLinearGradient(0, 0, AW, AH); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(-400, -400, AW + 800, AH + 800);
  ctx.globalAlpha = 0.08; ctx.fillStyle = '#5a3a1a'; for (let i = 0; i < 260; i++) { ctx.beginPath(); ctx.arc(hash(i) * AW, hash(i + 300) * AH, 1 + hash(i + 600) * 3, 0, 7); ctx.fill(); } ctx.restore(); }
export function tarjeta(ctx, x, y, w, h, col = '#fbf6ea', rot = 0, chincheta = '#e8503a') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.fillStyle = 'rgba(40,20,10,0.18)'; rr(ctx, -w / 2 + 12, -h / 2 + 14, w, h, 14); ctx.fill(); rr(ctx, -w / 2, -h / 2, w, h, 14); volumen(ctx, col, -w / 2, -h / 2, w, h, 4);
  if (chincheta) { ctx.beginPath(); ctx.arc(0, -h / 2 + 26, 14, 0, 7); volumen(ctx, chincheta, -14, -h / 2 + 12, 28, 28, 3); } ctx.restore(); }
// etiqueta con texto (cinta de papel)
export function etiqueta(ctx, t, t0, txt, x, y, size = 64, fondo = '#ffd93d', col = '#2a2230', rot = -0.03) { const k = ph(t, t0, t0 + 0.3); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = back(k); ctx.scale(s, s); ctx.font = `${size}px Anton`; const w = ctx.measureText(txt).width + size * 0.9;
  rr(ctx, -w / 2, -size * 0.75, w, size * 1.5, 14); volumen(ctx, fondo, -w / 2, -size * 0.75, w, size * 1.5, 4); texto(ctx, txt, 0, 0, size, col); ctx.restore(); }
// flecha curva dibujándose
export function flecha(ctx, x0, y0, x1, y1, k = 1, col = '#e8503a', curva = -80, lw = 12) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + curva; const N = 30, n = Math.round(N * k); ctx.beginPath(); let px = x0, py = y0, qx = x0, qy = y0;
  for (let i = 0; i <= n; i++) { const u = i / N; qx = px; qy = py; px = (1 - u) * (1 - u) * x0 + 2 * (1 - u) * u * mx + u * u * x1; py = (1 - u) * (1 - u) * y0 + 2 * (1 - u) * u * my + u * u * y1; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke();
  if (k > 0.95) { const an = Math.atan2(py - qy, px - qx); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(px + Math.cos(an) * 26, py + Math.sin(an) * 26); ctx.lineTo(px + Math.cos(an + 2.4) * 30, py + Math.sin(an + 2.4) * 30); ctx.lineTo(px + Math.cos(an - 2.4) * 30, py + Math.sin(an - 2.4) * 30); ctx.closePath(); ctx.fill(); } ctx.restore(); }
// círculo que se dibuja alrededor de algo
export function rodea(ctx, x, y, rx, ry, k, col = '#e8503a') { if (k <= 0) return; ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; ctx.beginPath(); ctx.ellipse(x, y, rx, ry, -0.08, -1.2, -1.2 + k * 6.6); ctx.stroke(); ctx.restore(); }
// tachón en rojo (mito roto)
export function tachon(ctx, x, y, w, k) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = '#d62f2f'; ctx.lineWidth = 22; ctx.lineCap = 'round'; const a = clamp(k * 2), b = clamp(k * 2 - 1); ctx.beginPath(); ctx.moveTo(x - w / 2, y - w * 0.3); ctx.lineTo(x - w / 2 + w * a, y - w * 0.3 + w * 0.6 * a); ctx.stroke(); if (b > 0) { ctx.beginPath(); ctx.moveTo(x + w / 2, y - w * 0.3); ctx.lineTo(x + w / 2 - w * b, y - w * 0.3 + w * 0.6 * b); ctx.stroke(); } ctx.restore(); }
// sello «MYTH» / «BUSTED»
export function sello(ctx, t, t0, txt, x, y, size = 120, col = '#d62f2f', rot = -0.18) { const k = ph(t, t0, t0 + 0.22); if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(rot); const s = lerp(2.2, 1, ease(k)); ctx.scale(s, s); ctx.globalAlpha = Math.min(1, k * 1.5) * 0.92; ctx.font = `${size}px Anton`; const w = ctx.measureText(txt).width + 70;
  ctx.strokeStyle = col; ctx.lineWidth = 12; rr(ctx, -w / 2, -size * 0.72, w, size * 1.44, 18); ctx.stroke(); ctx.fillStyle = col; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.fillText(txt, 0, 4); ctx.restore(); }

// ---------- prehistoria ----------
// lanza: devuelve fn para sostieneI/D (ang en radianes; 0 = horizontal hacia la derecha)
export const lanza = (ang = -1.2, len = 520, punta = true) => (c) => { c.save(); c.rotate(ang); rr(c, -len * 0.35, -9, len, 18, 9); volumen(c, '#8a5a32', -len * 0.35, -9, len, 18, 3);
  if (punta) { c.beginPath(); c.moveTo(len * 0.65 - 4, -20); c.lineTo(len * 0.65 + 70, 0); c.lineTo(len * 0.65 - 4, 20); c.closePath(); volumen(c, '#8f8a84', len * 0.65, -20, 70, 40, 3); rr(c, len * 0.65 - 26, -13, 30, 26, 6); volumen(c, '#2a2020', len * 0.65 - 26, -13, 30, 26, 2); } c.restore(); };
// piel (fardo de pieles)
export function fardo(ctx, x, y, s = 1, col = '#9a6a3e') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 3; i++) { rr(ctx, -110 + i * 6, -60 - i * 38, 220 - i * 12, 46, 20); volumen(ctx, tono(col, i * 0.08 - 0.05), -110, -60 - i * 38, 220, 46, 3); } rr(ctx, -12, -170, 24, 120, 6); ctx.fillStyle = '#5a3a22'; ctx.fill(); ctx.restore(); }
export const fardoF = (s = 0.8) => (c) => fardo(c, 0, 60, s);
// choza de pieles con arcos de hueso (x,y = base centro)
export function choza(ctx, t, x, y, s = 1, col = '#a07448', puerta = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-260, 0); ctx.quadraticCurveTo(-250, -300, 0, -320); ctx.quadraticCurveTo(250, -300, 260, 0); ctx.closePath(); volumen(ctx, col, -260, -320, 520, 320, 5);
  ctx.strokeStyle = 'rgba(70,40,20,0.35)'; ctx.lineWidth = 4; for (let i = -2; i <= 2; i++) { ctx.beginPath(); ctx.moveTo(i * 100, 0); ctx.quadraticCurveTo(i * 70, -200, i * 20, -310); ctx.stroke(); }
  for (const k of [-1, 1]) { ctx.save(); ctx.scale(k, 1); ctx.beginPath(); ctx.moveTo(-200, 0); ctx.quadraticCurveTo(-240, -260, -40, -350); ctx.lineWidth = 22; ctx.strokeStyle = L; ctx.lineCap = 'round'; ctx.stroke(); ctx.lineWidth = 15; ctx.strokeStyle = '#f2ead6'; ctx.stroke(); ctx.restore(); }
  ctx.fillStyle = '#efe6cc'; ctx.beginPath(); ctx.ellipse(-60, -330, 30, 14, 0, 0, 7); ctx.ellipse(60, -330, 30, 14, 0, 0, 7); ctx.fill();
  if (puerta) { ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-70, -170, 0, -175); ctx.quadraticCurveTo(70, -170, 70, 0); ctx.closePath(); ctx.fillStyle = '#2a1a12'; ctx.fill(); ctx.strokeStyle = L; ctx.lineWidth = 4; ctx.stroke(); }
  ctx.fillStyle = 'rgba(255,255,255,0.9)'; ctx.beginPath(); ctx.moveTo(-200, -230); ctx.quadraticCurveTo(-120, -310, 0, -320); ctx.quadraticCurveTo(120, -310, 200, -230); ctx.quadraticCurveTo(100, -280, 0, -285); ctx.quadraticCurveTo(-100, -280, -200, -230); ctx.fill();
  ctx.restore(); }
// niño asomando por la puerta de la choza (cara pequeña)
export function asoma(ctx, t, x, y, s, sp, k = 1, mira = [0.4, 0]) { if (k <= 0) return; ctx.save(); ctx.beginPath(); ctx.rect(x - 70 * s * 2, y - 400 * s, 140 * s * 2, 400 * s); ctx.clip(); P(ctx, t, sp, x, y + lerp(260, 0, k) * s, s, { mira, mood: 'sorpresa', manoI: [-90, -260], manoD: [90, -250] }); ctx.restore(); }
// hoguera horizontal grande (troncos, llamas, brasas)
export function fuego(ctx, t, x, y, s = 1, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; ctx.beginPath(); ctx.ellipse(Math.cos(a) * 110, Math.sin(a) * 26 + 6, 34, 24, 0, 0, 7); volumen(ctx, '#8d8a86', -34, -24, 68, 48, 3); }
  for (const r of [-0.35, 0.35, 0]) { ctx.save(); ctx.rotate(r); rr(ctx, -100, -18, 200, 36, 14); volumen(ctx, '#6b4a2e', -100, -18, 200, 36, 3); ctx.restore(); }
  if (k > 0) { ctx.save(); ctx.scale(k, k); for (let i = 0; i < 4; i++) { const fh = 190 + Math.sin(t * 9 + i * 2) * 26 - i * 38; ctx.beginPath(); ctx.moveTo(-70 + i * 18, -6); ctx.quadraticCurveTo(-60 + i * 12, -fh * 0.6, Math.sin(t * 6 + i) * 12, -fh); ctx.quadraticCurveTo(60 - i * 12, -fh * 0.6, 70 - i * 18, -6); ctx.closePath(); ctx.fillStyle = ['#d8402a', '#ff7a2a', '#ffb43a', '#ffe68a'][i]; ctx.fill(); } ctx.restore(); }
  ctx.restore(); }
// bisonte (x,y = pies; dir 1 mira derecha; corre = fase o null; embiste 0..1 baja la cabeza)
export function bisonte(ctx, t, x, y, s = 1, o = {}) { const dir = o.dir || 1, fa = o.corre; const corre = fa !== undefined && fa !== null; const pz = o.pasta || 0;
  ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s); ctx.fillStyle = 'rgba(30,20,40,0.2)'; ctx.beginPath(); ctx.ellipse(0, 4, 260, 26, 0, 0, 7); ctx.fill();
  const bote = corre ? Math.abs(Math.sin(fa)) * 18 : 0; ctx.translate(0, -bote);
  const pata = (px, fase, del) => { const sw = corre ? Math.sin(fa + fase) * 0.5 : 0; ctx.save(); ctx.translate(px, -150); ctx.rotate(sw); rr(ctx, -20, 0, 40, 150, 16); volumen(ctx, del ? '#4a3020' : '#3e2818', -20, 0, 40, 150, 3); rr(ctx, -22, 130, 44, 24, 8); ctx.fillStyle = '#2a1a10'; ctx.fill(); ctx.restore(); };
  pata(-150, Math.PI, false); pata(110, 0, false);
  ctx.beginPath(); ctx.moveTo(-230, -170); ctx.quadraticCurveTo(-250, -300, -120, -300); ctx.quadraticCurveTo(20, -400, 150, -340); ctx.quadraticCurveTo(230, -300, 220, -170); ctx.quadraticCurveTo(0, -120, -230, -170); ctx.closePath(); volumen(ctx, '#6b4428', -250, -400, 480, 280, 5);
  ctx.beginPath(); ctx.moveTo(-20, -360); ctx.quadraticCurveTo(140, -420, 230, -300); ctx.quadraticCurveTo(250, -200, 200, -150); ctx.quadraticCurveTo(80, -170, -20, -360); ctx.closePath(); volumen(ctx, '#4a2c18', -20, -420, 270, 270, 4);
  ctx.strokeStyle = '#4a2c18'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-240, -250); ctx.quadraticCurveTo(-290, -220 + Math.sin(t * 5) * 20, -280, -170); ctx.stroke();
  pata(-110, 0, true); pata(150, Math.PI, true);
  ctx.save(); ctx.translate(220, -240 + (o.embiste || 0) * 70); ctx.rotate((o.embiste || 0) * 0.5);
  ctx.beginPath(); ctx.ellipse(40, 10, 80, 66, 0.4, 0, 7); volumen(ctx, '#3e2414', -40, -56, 160, 132, 4);
  ctx.beginPath(); ctx.ellipse(70, 60, 44, 40, 0, 0, 7); volumen(ctx, '#3a2010', 26, 20, 88, 80, 3);
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(20 + k * 6, -40); ctx.quadraticCurveTo(k > 0 ? 80 : -30, -90, k > 0 ? 60 : -10, -110); ctx.lineWidth = 16; ctx.strokeStyle = L; ctx.stroke(); ctx.lineWidth = 11; ctx.strokeStyle = '#efe6cc'; ctx.stroke(); }
  ctx.beginPath(); ctx.arc(70, -4, 10, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.beginPath(); ctx.arc(72 + (o.ira ? 0 : 2), -2, 6, 0, 7); ctx.fillStyle = '#1b1620'; ctx.fill();
  if (o.ira) { ctx.strokeStyle = '#1b1620'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(52, -24); ctx.lineTo(88, -12); ctx.stroke(); }
  ctx.restore();
  if (pz) { ctx.save(); ctx.translate(250, -60); for (let i = 0; i < 4; i++) { rr(ctx, -10 + i * 14, -40, 6, 40, 3); ctx.fillStyle = '#8aa04a'; ctx.fill(); } ctx.restore(); }
  ctx.restore(); }
// ciervo rojo
export function ciervo(ctx, t, x, y, s = 1, o = {}) { const dir = o.dir || 1, fa = o.corre; const corre = fa !== undefined && fa !== null; ctx.save(); ctx.translate(x, y); ctx.scale(dir * s, s);
  const bote = corre ? Math.abs(Math.sin(fa)) * 30 : 0; ctx.translate(0, -bote);
  const pata = (px, fase) => { const sw = corre ? Math.sin(fa + fase) * 0.7 : 0; ctx.save(); ctx.translate(px, -170); ctx.rotate(sw); rr(ctx, -10, 0, 20, 170, 9); volumen(ctx, '#7a3e22', -10, 0, 20, 170, 3); ctx.restore(); };
  pata(-90, Math.PI); pata(90, 0);
  ctx.beginPath(); ctx.ellipse(0, -230, 140, 70, 0, 0, 7); volumen(ctx, '#a6532e', -140, -300, 280, 140, 4);
  ctx.beginPath(); ctx.moveTo(90, -260); ctx.lineTo(150, -380); ctx.lineTo(190, -370); ctx.lineTo(150, -230); ctx.closePath(); volumen(ctx, '#a6532e', 90, -380, 100, 150, 4);
  ctx.beginPath(); ctx.ellipse(190, -390, 46, 26, 0.3, 0, 7); volumen(ctx, '#9a4a28', 144, -416, 92, 52, 4);
  ctx.strokeStyle = '#d8c4a0'; ctx.lineWidth = 9; ctx.lineCap = 'round'; for (const k of [0, 1]) { ctx.beginPath(); ctx.moveTo(170 - k * 20, -410); ctx.lineTo(150 - k * 40, -500); ctx.moveTo(158 - k * 30, -450); ctx.lineTo(120 - k * 40, -470); ctx.moveTo(152 - k * 36, -480); ctx.lineTo(180 - k * 30, -520); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(196, -398, 6, 0, 7); ctx.fillStyle = '#1b1620'; ctx.fill(); pata(-60, 0); pata(110, Math.PI); ctx.restore(); }
// cráneo de perfil (tipo 'neandertal' alargado con ceja / 'moderno' redondo)
export function craneo(ctx, x, y, s = 1, tipo = 'neandertal', col = '#efe6cc') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath();
  if (tipo === 'neandertal') { ctx.moveTo(-170, 10); ctx.quadraticCurveTo(-200, -120, -60, -150); ctx.quadraticCurveTo(80, -160, 140, -90); ctx.quadraticCurveTo(175, -70, 175, -50); ctx.lineTo(150, -40); ctx.quadraticCurveTo(160, 20, 150, 60); ctx.lineTo(110, 80); ctx.quadraticCurveTo(40, 90, 20, 50); ctx.quadraticCurveTo(-60, 70, -170, 10); }
  else { ctx.moveTo(-130, 30); ctx.quadraticCurveTo(-170, -170, 10, -180); ctx.quadraticCurveTo(140, -170, 140, -70); ctx.lineTo(130, -40); ctx.quadraticCurveTo(150, 20, 140, 60); ctx.lineTo(100, 80); ctx.quadraticCurveTo(40, 90, 20, 50); ctx.quadraticCurveTo(-40, 70, -130, 30); }
  ctx.closePath(); volumen(ctx, col, -200, -180, 380, 270, 5);
  ctx.beginPath(); ctx.ellipse(tipo === 'neandertal' ? 90 : 70, -40, 34, 30, 0, 0, 7); ctx.fillStyle = '#3a2a22'; ctx.fill();
  ctx.beginPath(); ctx.ellipse(130, 20, 12, 16, 0, 0, 7); ctx.fill();
  if (tipo === 'neandertal') { rr(ctx, 40, -96, 140, 26, 13); volumen(ctx, tono('#efe6cc', -0.08), 40, -96, 140, 26, 3); }
  ctx.fillStyle = '#fff'; for (let i = 0; i < 4; i++) { rr(ctx, 70 + i * 16, 58, 12, 22, 4); ctx.fill(); ctx.strokeStyle = L; ctx.lineWidth = 2; ctx.stroke(); }
  ctx.restore(); }
// cerebro (rosa, con circunvoluciones) — escala por volumen
export function cerebro(ctx, t, x, y, s = 1, col = '#f3a6b8') { ctx.save(); ctx.translate(x, y); ctx.scale(s * (1 + Math.sin(t * 2) * 0.01), s); ctx.beginPath(); ctx.ellipse(0, 0, 150, 110, 0, 0, 7); volumen(ctx, col, -150, -110, 300, 220, 5);
  ctx.strokeStyle = tono(col, -0.25); ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { ctx.beginPath(); const yy = -70 + i * 22; ctx.moveTo(-120 + Math.abs(yy) * 0.3, yy); for (let j = 0; j < 6; j++) ctx.quadraticCurveTo(-90 + j * 40 + 10, yy + (j % 2 ? -16 : 16), -80 + j * 40 + 20, yy); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(0, -105); ctx.lineTo(0, 100); ctx.strokeStyle = tono(col, -0.35); ctx.lineWidth = 6; ctx.stroke(); ctx.restore(); }
// hioides (hueso en U)
export function hioides(ctx, x, y, s = 1, col = '#efe6cc') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-160, -80); ctx.quadraticCurveTo(-170, 60, 0, 70); ctx.quadraticCurveTo(170, 60, 160, -80); ctx.lineTo(120, -90); ctx.quadraticCurveTo(120, 20, 0, 26); ctx.quadraticCurveTo(-120, 20, -120, -90); ctx.closePath(); volumen(ctx, col, -170, -90, 340, 160, 5);
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 140, -90, 26, 18, k * 0.4, 0, 7); volumen(ctx, col, k * 140 - 26, -108, 52, 36, 4); } ctx.restore(); }
// ADN horizontal; resalta = [i0,i1] tramo de peldaños marcado
export function adn(ctx, t, x, y, w, h, o = {}) { const n = o.n || 22; ctx.save(); ctx.translate(x - w / 2, y); ctx.lineCap = 'round';
  for (let i = 0; i < n; i++) { const u = i / (n - 1), px = u * w, ph1 = u * 9 + t * 1.6, y1 = Math.sin(ph1) * h / 2, y2 = -y1; const on = o.resalta && i >= o.resalta[0] && i <= o.resalta[1];
    ctx.strokeStyle = on ? (o.colR || '#ffd93d') : o.col || ['#e8503a', '#3aa0e8', '#5ec46a', '#f2b33a'][i % 4]; ctx.lineWidth = on ? 14 : 10; ctx.globalAlpha = o.alpha || 1; ctx.beginPath(); ctx.moveTo(px, y1); ctx.lineTo(px, y2); ctx.stroke(); }
  for (const sg of [1, -1]) { ctx.beginPath(); for (let i = 0; i <= 80; i++) { const u = i / 80, px = u * w, yy = sg * Math.sin(u * 9 + t * 1.6) * h / 2; i ? ctx.lineTo(px, yy) : ctx.moveTo(px, yy); } ctx.strokeStyle = L; ctx.lineWidth = 20; ctx.stroke(); ctx.strokeStyle = sg > 0 ? '#5a6fd6' : '#9a5ad6'; ctx.lineWidth = 13; ctx.stroke(); }
  ctx.restore(); }
// árboles: abedul (corteza blanca) y álamo (alto y estrecho)
export function abedul(ctx, t, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -26, -520, 52, 520, 20); volumen(ctx, '#f4f1ea', -26, -520, 52, 520, 4); ctx.fillStyle = '#2a2420'; for (let i = 0; i < 9; i++) { rr(ctx, -26 + hash(i) * 20, -480 + i * 52, 18 + hash(i + 1) * 14, 7, 3); ctx.fill(); }
  for (const [dx, dy, r] of [[0, -560, 120], [-90, -500, 90], [90, -490, 90]]) { ctx.beginPath(); ctx.arc(dx + Math.sin(t + dx) * 4, dy, r, 0, 7); volumen(ctx, '#e8c84a', dx - r, dy - r, r * 2, r * 2, 4); } ctx.restore(); }
export function alamo(ctx, t, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -20, -360, 40, 360, 14); volumen(ctx, '#8a7a66', -20, -360, 40, 360, 4); ctx.beginPath(); ctx.ellipse(Math.sin(t * 1.2) * 6, -560, 110, 300, 0, 0, 7); volumen(ctx, '#7aa84a', -110, -860, 220, 600, 4); ctx.restore(); }
// tira de corteza en la mano
export const corteza = (col = '#f4f1ea', rot = -0.4) => (c) => { c.save(); c.rotate(rot); rr(c, -60, -20, 120, 40, 12); volumen(c, col, -60, -20, 120, 40, 3); c.fillStyle = '#2a2420'; for (let i = 0; i < 3; i++) { c.fillRect(-40 + i * 34, -8, 18, 5); } c.restore(); };
// aguja de hueso con ojo
export function aguja(ctx, x, y, s = 1, rot = 0, brillo = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); if (brillo) { const g = ctx.createRadialGradient(0, 0, 10, 0, 0, 200); g.addColorStop(0, `rgba(255,240,180,${0.6 * brillo})`); g.addColorStop(1, 'rgba(255,240,180,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, 0, 200, 0, 7); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-160, -9); ctx.lineTo(130, -5); ctx.lineTo(170, 0); ctx.lineTo(130, 5); ctx.lineTo(-160, 9); ctx.quadraticCurveTo(-176, 0, -160, -9); ctx.closePath(); volumen(ctx, '#efe2c0', -176, -9, 346, 18, 3);
  ctx.beginPath(); ctx.ellipse(-140, 0, 10, 4, 0, 0, 7); ctx.fillStyle = '#3a2a22'; ctx.fill(); ctx.restore(); }
// carne asada en tira
export const carne = (rot = 0) => (c) => { c.save(); c.rotate(rot); c.beginPath(); c.ellipse(0, 0, 60, 26, 0, 0, 7); volumen(c, '#a8452e', -60, -26, 120, 52, 3); c.strokeStyle = '#6a2416'; c.lineWidth = 4; for (let i = -1; i <= 1; i++) { c.beginPath(); c.moveTo(-30 + i * 22, -14); c.lineTo(-10 + i * 22, 14); c.stroke(); } c.restore(); };
// rayos X de un cuerpo con fracturas (k = aparición de grietas)
export function rayosX(ctx, t, x, y, s = 1, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -360, 520, 720, 24); volumen(ctx, '#142236', -260, -360, 520, 720, 6);
  ctx.strokeStyle = 'rgba(220,240,255,0.9)'; ctx.fillStyle = 'rgba(220,240,255,0.9)'; ctx.lineWidth = 14; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.ellipse(0, -250, 70, 80, 0, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -170); ctx.lineTo(0, 120); ctx.stroke();
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, -120 + i * 30); ctx.quadraticCurveTo(-120, -130 + i * 30, -110, -80 + i * 30); ctx.moveTo(0, -120 + i * 30); ctx.quadraticCurveTo(120, -130 + i * 30, 110, -80 + i * 30); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-130, -150); ctx.lineTo(-200, 0); ctx.lineTo(-210, 140); ctx.moveTo(130, -150); ctx.lineTo(200, 0); ctx.lineTo(210, 140); ctx.moveTo(-60, 130); ctx.lineTo(-70, 340); ctx.moveTo(60, 130); ctx.lineTo(70, 340); ctx.stroke();
  ctx.strokeStyle = '#ff4a4a'; ctx.lineWidth = 7; const cr = [[-40, -290], [-110, -60], [205, 60], [100, -40]]; cr.forEach(([cx, cy], i) => { const kk = clamp(k * 4 - i); if (kk <= 0) return; ctx.globalAlpha = 0.6 + 0.4 * Math.sin(t * 8 + i); ctx.beginPath(); ctx.moveTo(cx - 24 * kk, cy - 20 * kk); ctx.lineTo(cx - 4, cy - 4); ctx.lineTo(cx + 6, cy + 8); ctx.lineTo(cx + 24 * kk, cy + 18 * kk); ctx.stroke(); ctx.beginPath(); ctx.arc(cx, cy, 34 * kk, 0, 7); ctx.stroke(); });
  ctx.restore(); }
// cueva (boca) en una ladera; dentro oscuro
export function cueva(ctx, t, x, y, s = 1, roca = '#b49a7a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-700, 0); ctx.quadraticCurveTo(-600, -520, -100, -620); ctx.quadraticCurveTo(400, -660, 700, -300); ctx.lineTo(760, 0); ctx.closePath(); volumen(ctx, roca, -700, -660, 1460, 660, 5);
  ctx.beginPath(); ctx.moveTo(-260, 0); ctx.quadraticCurveTo(-250, -330, 0, -350); ctx.quadraticCurveTo(250, -330, 260, 0); ctx.closePath(); ctx.fillStyle = '#1e140e'; ctx.fill(); ctx.strokeStyle = L; ctx.lineWidth = 5; ctx.stroke();
  ctx.fillStyle = tono(roca, -0.15); for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(-600 + hash(i + 90) * 1200, -100 - hash(i + 91) * 400, 40 + hash(i) * 30, 16, 0.2, 0, 7); ctx.fill(); } ctx.restore(); }
// lupa
export function lupa(ctx, x, y, s = 1, rot = 0.6) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -14, 90, 28, 140, 10); volumen(ctx, '#6b4a2e', -14, 90, 28, 140, 3); ctx.beginPath(); ctx.arc(0, 0, 100, 0, 7); ctx.fillStyle = 'rgba(200,235,255,0.25)'; ctx.fill(); ctx.lineWidth = 22; ctx.strokeStyle = L; ctx.stroke(); ctx.lineWidth = 16; ctx.strokeStyle = '#c9a24a'; ctx.stroke(); ctx.restore(); }
// microscopio
export function microscopio(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -120, -30, 240, 30, 10); volumen(ctx, '#3a3f53', -120, -30, 240, 30, 4); ctx.beginPath(); ctx.moveTo(40, -30); ctx.quadraticCurveTo(110, -150, 40, -300); ctx.lineWidth = 36; ctx.strokeStyle = L; ctx.stroke(); ctx.lineWidth = 28; ctx.strokeStyle = '#e8e8f0'; ctx.stroke();
  rr(ctx, -60, -140, 140, 20, 6); volumen(ctx, '#3a3f53', -60, -140, 140, 20, 3); ctx.save(); ctx.translate(-10, -260); ctx.rotate(-0.35); rr(ctx, -26, -110, 52, 170, 14); volumen(ctx, '#e8e8f0', -26, -110, 52, 170, 4); rr(ctx, -20, 56, 40, 40, 6); volumen(ctx, '#3a3f53', -20, 56, 40, 40, 3); ctx.restore(); ctx.restore(); }
// diente (molar) con caries / absceso
export function diente(ctx, t, x, y, s = 1, dolor = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, -80); ctx.quadraticCurveTo(-110, -150, -50, -150); ctx.quadraticCurveTo(0, -120, 50, -150); ctx.quadraticCurveTo(110, -150, 90, -80); ctx.quadraticCurveTo(80, 0, 60, 60); ctx.quadraticCurveTo(40, 120, 20, 30); ctx.quadraticCurveTo(0, 10, -20, 30); ctx.quadraticCurveTo(-40, 120, -60, 60); ctx.quadraticCurveTo(-80, 0, -90, -80); ctx.closePath(); volumen(ctx, '#fbf6e8', -110, -150, 220, 270, 5);
  if (dolor > 0) { ctx.beginPath(); ctx.ellipse(-20, -90, 30, 22, 0, 0, 7); ctx.fillStyle = '#6a4a2a'; ctx.fill(); ctx.strokeStyle = `rgba(230,40,40,${0.5 + 0.5 * Math.sin(t * 10)})`; ctx.lineWidth = 8; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(0, -40, 150 + i * 40 + Math.sin(t * 10) * 8, -2.6, -0.5); ctx.stroke(); } } ctx.restore(); }
// medalla
export function medalla(ctx, t, x, y, s = 1, txt = '') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-60, -260); ctx.lineTo(-10, -90); ctx.lineTo(10, -90); ctx.lineTo(60, -260); ctx.lineTo(20, -260); ctx.lineTo(0, -150); ctx.lineTo(-20, -260); ctx.closePath(); volumen(ctx, '#3a6fd6', -60, -260, 120, 170, 3);
  ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); volumen(ctx, '#e8c04a', -110, -110, 220, 220, 6); ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); ctx.strokeStyle = 'rgba(120,80,10,0.5)'; ctx.lineWidth = 5; ctx.stroke(); if (txt) texto(ctx, txt, 0, 6, 54, '#7a5010');
  ctx.globalCompositeOperation = 'lighter'; ctx.fillStyle = `rgba(255,255,220,${0.3 + 0.3 * Math.sin(t * 4)})`; ctx.beginPath(); ctx.ellipse(-40, -40, 30, 14, -0.7, 0, 7); ctx.fill(); ctx.restore(); }
// barra de porcentaje (dos colores)
export function barra(ctx, x, y, w, h, k, c1 = '#5a6fd6', c2 = '#e8a040') { ctx.save(); rr(ctx, x, y, w, h, h / 2); volumen(ctx, c1, x, y, w, h, 5); ctx.save(); rr(ctx, x, y, w, h, h / 2); ctx.clip(); ctx.fillStyle = c2; ctx.fillRect(x + w - w * k, y, w * k + 2, h); ctx.restore(); rr(ctx, x, y, w, h, h / 2); ctx.strokeStyle = L; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
// mapa de papel con un pin (forma libre: lista de manchas [x,y,rx,ry])
export function mapa(ctx, t, x, y, w, h, manchas, pin, k = 1, hielo = null) { ctx.save(); tarjeta(ctx, x, y, w, h, '#e9dcb8', 0, null); ctx.beginPath(); rr(ctx, x - w / 2 + 20, y - h / 2 + 20, w - 40, h - 40, 10); ctx.save(); ctx.clip(); ctx.fillStyle = '#9cc6d8'; ctx.fillRect(x - w / 2, y - h / 2, w, h);
  ctx.fillStyle = '#c9b98a'; for (const [mx, my, rx, ry, rot] of manchas) { ctx.beginPath(); ctx.ellipse(x + mx, y + my, rx, ry, rot || 0, 0, 7); ctx.fill(); }
  if (hielo) { ctx.fillStyle = 'rgba(250,252,255,0.92)'; for (const [mx, my, rx, ry] of hielo) { ctx.beginPath(); ctx.ellipse(x + mx, y + my, rx, ry, 0, 0, 7); ctx.fill(); } }
  ctx.restore(); if (pin && k > 0) { const [px, py] = pin; const yy = y + py - lerp(200, 0, ease(k)); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#e8503a'; ctx.beginPath(); ctx.arc(x + px, y + py, 30 + Math.sin(t * 4) * 8 + 20, 0, 7); ctx.fill(); ctx.restore(); ctx.beginPath(); ctx.moveTo(x + px, yy); ctx.quadraticCurveTo(x + px - 50, yy - 60, x + px - 40, yy - 90); ctx.arc(x + px, yy - 90, 40, Math.PI, 0); ctx.quadraticCurveTo(x + px + 50, yy - 60, x + px, yy); ctx.closePath(); volumen(ctx, '#e8503a', x + px - 40, yy - 130, 80, 130, 4); ctx.beginPath(); ctx.arc(x + px, yy - 92, 14, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); }
  ctx.restore(); }
// bombilla de idea
export function bombilla(ctx, t, x, y, s = 1, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const sc = back(k) * s; ctx.scale(sc, sc); const g = ctx.createRadialGradient(0, -20, 10, 0, -20, 200); g.addColorStop(0, 'rgba(255,240,150,0.7)'); g.addColorStop(1, 'rgba(255,240,150,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(0, -20, 200, 0, 7); ctx.fill();
  ctx.beginPath(); ctx.arc(0, -40, 70, 0.75, Math.PI - 0.75, true); ctx.lineTo(-30, 50); ctx.lineTo(30, 50); ctx.closePath(); volumen(ctx, '#ffe86a', -70, -110, 140, 160, 5); rr(ctx, -32, 50, 64, 40, 8); volumen(ctx, '#a8acb8', -32, 50, 64, 40, 4);
  ctx.strokeStyle = '#ffe86a'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 7; i++) { const a = -Math.PI + i * Math.PI / 6; ctx.beginPath(); ctx.moveTo(Math.cos(a) * 100, -40 + Math.sin(a) * 100); ctx.lineTo(Math.cos(a) * (130 + Math.sin(t * 6 + i) * 8), -40 + Math.sin(a) * (130 + Math.sin(t * 6 + i) * 8)); ctx.stroke(); } ctx.restore(); }
// corazón
export function corazon(ctx, x, y, s = 1, col = '#e8503a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 40); ctx.bezierCurveTo(-90, -20, -60, -100, 0, -60); ctx.bezierCurveTo(60, -100, 90, -20, 0, 40); ctx.closePath(); volumen(ctx, col, -80, -100, 160, 140, 4); ctx.restore(); }
// reloj de arena
export function relojArena(ctx, t, x, y, s = 1, k = 0.5) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -90, -170, 180, 24, 8); volumen(ctx, '#8a5a32', -90, -170, 180, 24, 3); rr(ctx, -90, 146, 180, 24, 8); volumen(ctx, '#8a5a32', -90, 146, 180, 24, 3);
  ctx.beginPath(); ctx.moveTo(-70, -146); ctx.quadraticCurveTo(-70, -30, -8, 0); ctx.quadraticCurveTo(-70, 30, -70, 146); ctx.lineTo(70, 146); ctx.quadraticCurveTo(70, 30, 8, 0); ctx.quadraticCurveTo(70, -30, 70, -146); ctx.closePath(); ctx.fillStyle = 'rgba(220,240,255,0.5)'; ctx.fill(); ctx.save(); ctx.clip();
  ctx.fillStyle = '#e8c070'; ctx.fillRect(-80, -146 + 140 * k, 160, 146 - 140 * k); ctx.beginPath(); ctx.moveTo(-70, 146); ctx.lineTo(0, 146 - 130 * k); ctx.lineTo(70, 146); ctx.fill(); ctx.fillRect(-3, 0, 6, 146); ctx.restore(); ctx.strokeStyle = L; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
