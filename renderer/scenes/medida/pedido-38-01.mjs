// pedido-38-01 — "No Oxygen for 5 Seconds" — estilo PAPEL, ~2 escenas por frase
import { lerp, ease, back, ph, clamp, personaje, capa, rr, texto, hash, signo, impacto, nube, ciudad, corteTierra, salpica, W, H } from '../../lib/papel.mjs';
const U = (a) => clamp(a.t / a.d);
const LN = '#2a2230';
export const TU = { skin: '#f2c9a5', hair: 'corto', hairCol: '#3b2a1e', ropa: '#2f9e8f', pants: '#3b4a6e', shoes: '#f1ece4' };
export const VEC1 = { skin: '#b9825a', hair: 'punta', hairCol: '#1d1512', ropa: '#e2683c', pants: '#4a5a6e', shoes: '#2c2433' };
export const VEC2 = { skin: '#f4d0b0', hair: 'mono', hairCol: '#a0522d', ropa: '#9b59b6', pants: '#3b3550', shoes: '#2c2433', mujer: true };
const ROJO = { ...TU, skin: '#f08a78' };

export function rel(ctx, col, lw = 4) { ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = lw; ctx.stroke(); }
export const mezcla = (c1, c2, k) => { const a = parseInt(c1.slice(1), 16), b = parseInt(c2.slice(1), 16); const r = (x, s) => (x >> s) & 255;
  const m = (s) => Math.round(lerp(r(a, s), r(b, s), clamp(k))); return `rgb(${m(16)},${m(8)},${m(0)})`; };
export const cam = (t, z = 1, fx = 540, fy = 1100, temblor = 0) => ({ z, fx, fy, t, temblor });
export const taza = (ctx) => { rr(ctx, -26, -60, 52, 66, 8); rel(ctx, '#f4efe2', 4); rr(ctx, -30, -70, 60, 14, 5); rel(ctx, '#7a4a2a', 3); };
export function fondoPlano(ctx, c1, c2) { const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, c1); g.addColorStop(1, c2); ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
  ctx.save(); ctx.globalAlpha = 0.07; for (let i = 0; i < 60; i++) { ctx.fillStyle = '#000'; ctx.fillRect(hash(i) * W, hash(i + 3) * H, 5, 5); } ctx.restore(); }

// ---------- piezas ----------
export function edificio(ctx, t, x, base, w, h, col, crumble = 0, seed = 0) {
  const hh = h * (1 - crumble * 0.8);
  rr(ctx, x - w / 2, base - hh, w, hh, 6); rel(ctx, col, 5);
  const filas = Math.floor(hh / 70);
  for (let r = 0; r < filas; r++) for (let c = 0; c < 3; c++) { const on = hash(seed * 31 + r * 7 + c) > 0.45;
    rr(ctx, x - w / 2 + 18 + c * (w - 36) / 3, base - hh + 24 + r * 70, (w - 36) / 3 - 14, 40, 4); rel(ctx, on ? '#ffe9a8' : '#8fb8d8', 3); }
  if (crumble > 0) { for (let i = 0; i < 16; i++) { const kk = (crumble * 1.4 + hash(seed + i * 3)) % 1; const s = 14 + hash(seed + i) * 24;
      ctx.save(); ctx.globalAlpha = 1 - kk; ctx.translate(x - w / 2 + hash(seed + i * 5) * w, base - hh + kk * kk * hh); ctx.rotate(kk * 6 + i);
      rr(ctx, -s / 2, -s / 2, s, s, 3); rel(ctx, col, 3); ctx.restore(); }
    ctx.save(); ctx.globalAlpha = 0.5 * clamp(crumble * 2); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(x - w / 2 + i * w / 5, base - 20 - Math.sin(t * 2 + i) * 10, 70 + crumble * 40, 40, 0, 0, 7); ctx.fillStyle = '#cbbfa8'; ctx.fill(); } ctx.restore(); }
}
export function grieta(ctx, x, y, k, len, seed = 1, ang = 0, lw = 10) {
  if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  const pts = []; const n = 12; for (let i = 0; i <= n * k; i++) pts.push([i * len / n, (hash(seed + i) - 0.5) * 40]);
  for (const [w, c] of [[lw + 6, '#1a1418'], [lw, '#3b2c2a']]) { ctx.strokeStyle = c; ctx.lineWidth = w; ctx.beginPath(); pts.forEach(([px, py], i) => (i ? ctx.lineTo(px, py) : ctx.moveTo(px, py))); ctx.stroke(); }
  ctx.strokeStyle = '#1a1418'; ctx.lineWidth = lw * 0.5; pts.forEach(([px, py], i) => { if (i % 3 === 2) { ctx.beginPath(); ctx.moveTo(px, py); ctx.lineTo(px + 40, py + (hash(seed + i * 9) - 0.5) * 120); ctx.stroke(); } });
  ctx.restore();
}
export function coche(ctx, t, x, y, s, col, { vel = 0, humo = 0, cara = 'neutral' } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (humo > 0) for (let i = 0; i < 5; i++) { const k = (t * 1.5 + i / 5) % 1; ctx.globalAlpha = (1 - k) * 0.6 * humo; ctx.beginPath(); ctx.arc(-200 - k * 120, -40 - k * 40, 16 + k * 30, 0, 7); ctx.fillStyle = '#9a9a9a'; ctx.fill(); }
  ctx.globalAlpha = 1;
  ctx.beginPath(); ctx.moveTo(-190, -30); ctx.lineTo(-190, -90); ctx.lineTo(-110, -100); ctx.lineTo(-60, -170); ctx.lineTo(80, -170); ctx.lineTo(130, -100); ctx.lineTo(190, -90); ctx.lineTo(190, -30); ctx.closePath(); rel(ctx, col, 5);
  ctx.beginPath(); ctx.moveTo(-90, -100); ctx.lineTo(-50, -155); ctx.lineTo(10, -155); ctx.lineTo(10, -100); ctx.closePath(); rel(ctx, '#bfe3f7', 3);
  ctx.beginPath(); ctx.moveTo(25, -100); ctx.lineTo(25, -155); ctx.lineTo(70, -155); ctx.lineTo(110, -100); ctx.closePath(); rel(ctx, '#bfe3f7', 3);
  // conductor
  ctx.beginPath(); ctx.arc(-20, -122, 20, 0, 7); rel(ctx, '#e8b48c', 3); ctx.fillStyle = LN; ctx.beginPath(); ctx.arc(-14, -126, 3, 0, 7); ctx.fill();
  if (cara === 'enfado') { ctx.strokeStyle = LN; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(-22, -136); ctx.lineTo(-6, -132); ctx.stroke(); }
  for (const wx of [-110, 110]) { ctx.save(); ctx.translate(wx, -28); ctx.rotate(t * vel * 8); ctx.beginPath(); ctx.arc(0, 0, 36, 0, 7); rel(ctx, '#2c2433', 4); ctx.beginPath(); ctx.arc(0, 0, 14, 0, 7); rel(ctx, '#b0b0b0', 3); ctx.fillStyle = '#777'; ctx.fillRect(-3, -30, 6, 18); ctx.restore(); }
  ctx.beginPath(); ctx.arc(182, -70, 10, 0, 7); rel(ctx, '#fff3a0', 2); ctx.restore();
}
export function farola(ctx, x, y, s = 1, luz = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -10, -420, 20, 420, 5); rel(ctx, '#3e4650', 4); rr(ctx, -10, -430, 90, 18, 6); rel(ctx, '#3e4650', 3);
  ctx.beginPath(); ctx.arc(80, -404, 22, 0, 7); rel(ctx, luz > 0.5 ? '#fff3a0' : '#777', 3); ctx.restore(); }
export function arbolito(ctx, t, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -12, -160, 24, 160, 5); rel(ctx, '#6b4a2e', 3);
  ctx.rotate(Math.sin(t * 1.5 + x) * 0.03); for (const [dx, dy, r] of [[0, -220, 80], [-60, -180, 60], [60, -180, 60]]) { ctx.beginPath(); ctx.arc(dx, dy, r, 0, 7); rel(ctx, '#5f9a4c', 4); } ctx.restore(); }
export function pajaro(ctx, t, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const f = Math.sin(t * 14) * 14; ctx.strokeStyle = LN; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(-26, f); ctx.quadraticCurveTo(-12, -10, 0, 0); ctx.quadraticCurveTo(12, -10, 26, f); ctx.stroke(); ctx.restore(); }
function moleculaO2(ctx, x, y, s = 1, a = 1) { if (a <= 0) return; ctx.save(); ctx.globalAlpha = a; ctx.translate(x, y); ctx.scale(s, s);
  for (const dx of [-16, 16]) { ctx.beginPath(); ctx.arc(dx, 0, 20, 0, 7); rel(ctx, '#ff5a5a', 3); } texto(ctx, 'O₂', 0, 42, 22, '#ffffff'); ctx.restore(); }

// calle de ciudad: crumble (edificios), grieta (asfalto), sol (quemadura), noAire (O2 desaparecen)
export function calle(ctx, t, c, o = {}) {
  const sol = o.sol || 0, crumble = o.crumble || 0;
  capa(ctx, c, 0.3, () => { const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, mezcla('#6fb6ea', '#e8553a', sol)); g.addColorStop(1, mezcla('#d9f0fa', '#ffcf8a', sol));
    ctx.fillStyle = g; ctx.fillRect(-500, -400, W + 1000, 1800);
    const sx = 800, sy = 300, R = 90 + sol * 40; const sg = ctx.createRadialGradient(sx, sy, 10, sx, sy, R * 2.2); sg.addColorStop(0, '#fffbe0'); sg.addColorStop(0.4, sol > 0.3 ? '#ff9a3d' : '#ffe27a'); sg.addColorStop(1, 'rgba(255,200,100,0)');
    ctx.fillStyle = sg; ctx.beginPath(); ctx.arc(sx, sy, R * 2.2, 0, 7); ctx.fill();
    if (sol > 0) { ctx.strokeStyle = `rgba(255,90,40,${0.5 * sol})`; ctx.lineWidth = 10; for (let i = 0; i < 10; i++) { const an = i / 10 * 6.28 + t * 0.4; ctx.beginPath(); ctx.moveTo(sx + Math.cos(an) * R * 1.3, sy + Math.sin(an) * R * 1.3); ctx.lineTo(sx + Math.cos(an) * R * 2.6, sy + Math.sin(an) * R * 2.6); ctx.stroke(); } }
    for (let i = 0; i < 3; i++) nube(ctx, t, ((hash(i) * 1400 + t * 25) % 1400) - 200, 260 + i * 110, 0.5, { col: sol > 0.5 ? '#ffd8c0' : '#ffffff' });
    ciudad(ctx, t, 540, 1150, 1500, 1.1); });
  capa(ctx, c, 0.7, () => { const cols = ['#d98b5f', '#8fa3c0', '#c9b27c', '#a7716b', '#7fa58a'];
    [[150, 300, 620], [400, 220, 760], [640, 260, 560], [900, 280, 700]].forEach(([x, w, h], i) => edificio(ctx, t, x, 1330, w, h, cols[i], crumble * (0.7 + hash(i) * 0.6), i + 1));
    if (o.medio) o.medio(); });
  capa(ctx, c, 1, () => { ctx.fillStyle = '#c9c1b2'; ctx.fillRect(-400, 1320, W + 800, 100); ctx.strokeStyle = 'rgba(60,50,40,0.3)'; ctx.lineWidth = 4;
    for (let i = -4; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 120, 1320); ctx.lineTo(i * 120 - 20, 1420); ctx.stroke(); }
    ctx.fillStyle = '#4a4a52'; ctx.fillRect(-400, 1420, W + 800, 400); ctx.fillStyle = '#f2d24a'; for (let i = -4; i < 14; i++) ctx.fillRect(i * 160 + ((t * 0) % 160), 1540, 80, 14);
    farola(ctx, 230, 1330, 0.9, o.luz ?? 1); arbolito(ctx, t, 860, 1330, 0.9);
    if (o.grieta) { grieta(ctx, 120, 1460, o.grieta, 900, 7, -0.03, 14); grieta(ctx, 540, 1380, o.grieta * 0.8, 400, 3, 1.2, 9); }
    if (o.frente) o.frente(); });
  if (o.noAire !== undefined) capa(ctx, c, 0.9, () => { for (let i = 0; i < 18; i++) { const x = 150 + hash(i) * 780, y = 500 + hash(i + 40) * 700 + Math.sin(t * 2 + i) * 20;
    const k = clamp(o.noAire * 1.6 - hash(i + 9) * 0.6); moleculaO2(ctx, x, y, 0.9 * (1 + k * 0.6), 1 - k); if (k > 0 && k < 1) impacto(ctx, t, x, y, k, 50, '#ff8a8a'); } });
}
export function playa(ctx, t, c, o = {}) {
  const baja = o.baja || 0, hierve = o.hierve || 0;
  capa(ctx, c, 0.3, () => { const g = ctx.createLinearGradient(0, 0, 0, 1100); g.addColorStop(0, '#6fb6ea'); g.addColorStop(1, '#e6f4fb'); ctx.fillStyle = g; ctx.fillRect(-500, -400, W + 1000, 1700);
    for (let i = 0; i < 3; i++) nube(ctx, t, ((hash(i + 4) * 1400 + t * 20) % 1400) - 200, 300 + i * 120, 0.6, { col: '#ffffff' }); });
  capa(ctx, c, 0.6, () => { const nivel = 1050 + baja * 380; // fondo marino que aparece
    ctx.fillStyle = '#b89a6a'; ctx.beginPath(); ctx.moveTo(-500, 1450); ctx.quadraticCurveTo(540, 1350, 1600, 1450); ctx.lineTo(1600, 1700); ctx.lineTo(-500, 1700); ctx.fill();
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(100 + i * 220, 1400 + hash(i) * 30); ctx.fillStyle = '#5f9a4c'; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.ellipse(j * 14 - 14, -40, 8, 40 + Math.sin(t * 2 + i + j) * 8, Math.sin(t + j) * 0.2, 0, 7); ctx.fill(); } ctx.restore(); }
    const g = ctx.createLinearGradient(0, nivel, 0, 1500); g.addColorStop(0, '#3fa3d6'); g.addColorStop(1, '#1f5f9a'); ctx.fillStyle = g;
    ctx.beginPath(); ctx.moveTo(-500, nivel); for (let x = -500; x <= 1600; x += 40) ctx.lineTo(x, nivel + Math.sin(x * 0.02 + t * 3) * 12); ctx.lineTo(1600, 1500); ctx.lineTo(-500, 1500); ctx.closePath(); ctx.fill();
    if (hierve > 0) { for (let i = 0; i < 40; i++) { const k = (t * 1.3 + hash(i)) % 1; const x = -200 + hash(i + 7) * 1500; ctx.globalAlpha = hierve * (1 - k);
        ctx.beginPath(); ctx.arc(x, nivel + 300 - k * 320, 6 + hash(i) * 14, 0, 7); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 3; ctx.stroke(); }
      for (let i = 0; i < 8; i++) { const k = (t * 0.6 + hash(i + 20)) % 1; ctx.globalAlpha = hierve * 0.5 * (1 - k); ctx.beginPath(); ctx.ellipse(-100 + i * 180, nivel - k * 500, 60 + k * 80, 40 + k * 40, 0, 0, 7); ctx.fillStyle = '#f2f6fa'; ctx.fill(); }
      ctx.globalAlpha = 1; }
    if (o.medio) o.medio(nivel); });
  capa(ctx, c, 1, () => { ctx.fillStyle = '#ecd59a'; ctx.beginPath(); ctx.moveTo(-500, 1320); ctx.quadraticCurveTo(540, 1290, 1600, 1330); ctx.lineTo(1600, 1800); ctx.lineTo(-500, 1800); ctx.fill();
    ctx.fillStyle = 'rgba(160,120,60,0.3)'; for (let i = 0; i < 30; i++) ctx.fillRect(hash(i) * 1080, 1340 + hash(i + 2) * 260, 6, 4);
    ctx.save(); ctx.translate(880, 1420); rr(ctx, -6, -330, 12, 330, 4); rel(ctx, '#8a6a4a', 3); ctx.beginPath(); ctx.moveTo(-200, -300); ctx.quadraticCurveTo(0, -420, 200, -300); ctx.closePath(); rel(ctx, '#e74c3c', 4); ctx.restore();
    if (o.frente) o.frente(); });
}
function rayosX(ctx, t, x, y, s, { aire = 1, pulso = 1 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.strokeStyle = 'rgba(180,230,255,0.85)'; ctx.lineWidth = 8; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.arc(0, -560, 80, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, -480); ctx.lineTo(0, -80); ctx.stroke();
  for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(0, -400 + i * 40, 120 - i * 4, 18, 0, Math.PI * 0.05, Math.PI * 0.95); ctx.stroke(); }
  const resp = 1 + Math.sin(t * 2.5) * 0.08 * aire;
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 60, -320); ctx.scale(resp, resp); ctx.beginPath(); ctx.ellipse(0, 0, 55, 110, sx * 0.1, 0, 7); ctx.fillStyle = 'rgba(255,140,160,0.75)'; ctx.fill(); ctx.strokeStyle = '#ffd0da'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  const b = 1 + Math.max(0, Math.sin(t * 7)) * 0.15 * pulso; ctx.save(); ctx.translate(18, -290); ctx.scale(b, b); ctx.beginPath(); ctx.moveTo(0, 30); ctx.bezierCurveTo(-50, -10, -30, -50, 0, -25); ctx.bezierCurveTo(30, -50, 50, -10, 0, 30); ctx.fillStyle = '#ff3b4a'; ctx.fill(); ctx.restore();
  ctx.restore();
}
function vozPop(ctx, t, x, y, k) { if (k <= 0 || k >= 1) return; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 8; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(x, y, 30 + k * 160 + i * 30, -0.8, 0.8); ctx.stroke(); } ctx.restore(); }
function caida(ctx, t, look, x, y, s, mood = 'miedo', fase = 0) {
  personaje(ctx, t, look, x, y, s, { mood, incl: Math.sin(t * 3 + fase) * 0.4, manoI: [-200, -420 + Math.sin(t * 9 + fase) * 60], manoD: [200, -420 - Math.sin(t * 9 + fase) * 60], piernas: 'abiertas' });
}

// ---------- gancho (plano 1): calle tranquila → el oxígeno se esfuma → el suelo se abre ----------
function gancho(ctx, t, k) {
  const sinO = ease(ph(k, 0.1, 0.45)), abre = ease(ph(k, 0.4, 0.9)); const c = cam(t, lerp(1, 1.12, abre), 540, 1200, abre * 10);
  const anda = abre < 0.1; const x = lerp(380, 470, ph(k, 0, 0.45));
  calle(ctx, t, c, { noAire: sinO, grieta: abre, frente: () => {
    personaje(ctx, t, VEC2, 760, 1400, 0.72, { mood: abre > 0.2 ? 'miedo' : 'feliz', mira: [-0.6, 0.1], anda: anda ? t * 8 : null, lado: -1, manoI: abre > 0.2 ? [-120, -440] : undefined, manoD: abre > 0.2 ? [120, -440] : undefined });
    personaje(ctx, t, TU, x, 1410 + abre * 30, 0.82, { mood: abre > 0.2 ? 'miedo' : sinO > 0.3 ? 'sorpresa' : 'feliz', anda: anda ? t * 8 : null, lado: 1, incl: abre * 0.25 * Math.sin(t * 9), sostieneD: taza, manoD: [120, lerp(-260, -380, abre)], manoI: abre > 0.2 ? [-180, -420] : undefined, mira: [0.2, abre > 0.2 ? 0.6 : 0] });
    if (abre > 0.3) for (let i = 0; i < 6; i++) { const kk = (t * 1.6 + i / 6) % 1; ctx.fillStyle = '#6a5a50'; ctx.fillRect(300 + i * 90, 1460 - kk * 200 + kk * kk * 250, 14, 14); } } });
  if (sinO > 0.2 && abre < 0.5) texto(ctx, 'O₂: 0%', 540, 760, 130, '#ff5a5a');
  if (abre > 0.45) texto(ctx, '5 SECONDS', 540, 760, 140, '#ffd93d');
}

const PLANOS = {
  // 0 — "Oxygen vanishes for five seconds. The ground cracks open."
  0: (ctx, a) => { gancho(ctx, a.t, U(a)); },
  // 1 — "First, your ears pop. The air just lost a fifth of its weight."
  1: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#f6e7c8', '#e8cfa0'); // primer plano de la oreja con el tímpano
      const c = cam(t, 1.9, 540, 1000, ph(k, 0.4, 0.5) > 0 && k < 0.6 ? 8 : 0);
      capa(ctx, c, 1, () => { personaje(ctx, t, TU, 540, 1500, 1, { mood: k > 0.45 ? 'sorpresa' : 'neutral', mira: [-0.4, 0], manoD: k > 0.45 ? [90, -500] : [120, -200], cierra: k > 0.45 && k < 0.6 }); });
      vozPop(ctx, t, 640, 900, ph(k, 0.42, 0.75)); vozPop(ctx, t, 440, 900, ph(k, 0.45, 0.8));
      if (k > 0.45) texto(ctx, 'POP!', 540, 1550, 150, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5, baja = ease(ph(k, 0.05, 0.7)); // calle: barómetro baja, sombreros salen volando
      calle(ctx, t, cam(t, 1.02), { frente: () => {
        ctx.save(); ctx.translate(560, 1000); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); rel(ctx, '#f4efe2', 6); ctx.strokeStyle = LN; ctx.lineWidth = 4;
        for (let i = 0; i <= 10; i++) { const an = Math.PI * (0.8 + i * 0.14); ctx.beginPath(); ctx.moveTo(Math.cos(an) * 100, Math.sin(an) * 100); ctx.lineTo(Math.cos(an) * 118, Math.sin(an) * 118); ctx.stroke(); }
        const an = Math.PI * lerp(1.95, 1.55, baja) + Math.sin(t * 20) * 0.02; ctx.strokeStyle = '#e74c3c'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 100, Math.sin(an) * 100); ctx.stroke();
        texto(ctx, lerp(1, 0.79, baja).toFixed(2), 0, 60, 46, LN); ctx.restore();
        personaje(ctx, t, VEC1, 300, 1410, 0.75, { mood: 'sorpresa', mira: [0.4, -0.6], manoI: [-90, -470], manoD: [90, -470] });
        personaje(ctx, t, TU, 790, 1410, 0.78, { mood: 'sorpresa', mira: [-0.4, -0.3], manoI: [-100, -480], manoD: [100, -480] });
        const vk = (t * 0.9) % 1; ctx.save(); ctx.translate(300 + vk * 300, 1020 - vk * 300); ctx.rotate(vk * 8); rr(ctx, -50, -20, 100, 30, 8); rel(ctx, '#2f4470', 4); ctx.restore(); } });
      texto(ctx, '-21% AIR', 540, 760, 130, '#ffffff'); } },
  // 2 — "Then your skin burns. The ozone shielding you was made of oxygen."
  2: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, rompe = ease(ph(k, 0.15, 0.85)); // vista desde el espacio: la capa de ozono se deshace
      ctx.fillStyle = '#070a1e'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 70; i++) { ctx.globalAlpha = 0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i)); ctx.fillStyle = '#fff'; ctx.fillRect(hash(i) * W, hash(i + 9) * H, 3, 3); } ctx.globalAlpha = 1;
      ctx.save(); ctx.translate(540, 2100); ctx.beginPath(); ctx.arc(0, 0, 1000, 0, 7); ctx.fillStyle = '#3f8fd0'; ctx.fill(); ctx.fillStyle = '#5aa64e'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(-600 + i * 300 + Math.sin(t * 0.2) * 20, -900 + hash(i) * 60, 120, 50, 0.3, 0, 7); ctx.fill(); }
      for (let i = 0; i < 40; i++) { const an = -Math.PI + i / 40 * Math.PI; const sale = clamp(rompe * 1.6 - hash(i) * 0.6); ctx.save(); ctx.globalAlpha = 1 - sale; ctx.translate(Math.cos(an) * (1080 + sale * 260), Math.sin(an) * (1080 + sale * 260)); ctx.rotate(an + 1.57 + sale * 3);
        rr(ctx, -40, -14, 80, 28, 10); ctx.fillStyle = 'rgba(120,200,255,0.8)'; ctx.fill(); ctx.restore(); } ctx.restore();
      for (let i = 0; i < 7; i++) { const x = 140 + i * 130, k2 = (t * 1.4 + i / 7) % 1; ctx.strokeStyle = `rgba(255,${180 - rompe * 120},60,${0.4 + rompe * 0.5})`; ctx.lineWidth = 6 + rompe * 8; ctx.beginPath(); ctx.moveTo(x - 100, 200 + k2 * 300); ctx.lineTo(x, 600 + k2 * 500); ctx.stroke(); }
      texto(ctx, 'OZONE = O₃', 540, 760, 120, '#9fd8ff'); if (rompe > 0.5) texto(ctx, 'GONE', 540, 900, 120, '#ff5a5a'); }
    else { const k = (u - 0.5) / 0.5, quema = ease(ph(k, 0, 0.6)); // en la calle: la piel se pone roja, humea
      calle(ctx, t, cam(t, lerp(1.05, 1.2, k), 540, 1150), { sol: 0.4 + quema * 0.6, frente: () => {
        personaje(ctx, t, { ...TU, skin: mezcla('#f2c9a5', '#f07a68', quema).replace(/rgb\((\d+),(\d+),(\d+)\)/, (m, r, g, b) => '#' + [r, g, b].map((v) => (+v).toString(16).padStart(2, '0')).join('')) }, 540, 1410, 0.95,
          { mood: 'esfuerzo', mira: [0.3, -0.5], manoD: [80, -560], manoI: [-140, -300 + Math.sin(t * 10) * 40] });
        for (let i = 0; i < 8; i++) { const kk = (t * 1.2 + i / 8) % 1; ctx.globalAlpha = quema * (1 - kk) * 0.7; ctx.beginPath(); ctx.arc(460 + hash(i) * 160, 1100 - kk * 260, 12 + kk * 20, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.globalAlpha = 1;
        personaje(ctx, t, VEC2, 220, 1400, 0.7, { mood: 'miedo', manoI: [-60, -520], manoD: [60, -520], anda: t * 12, lado: -1 }); } });
      texto(ctx, 'SUNBURN', 540, 760, 140, '#ff6a3d'); } },
  // 3 — "Every engine dies. Every flame goes out."
  3: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, para = ease(ph(k, 0.2, 0.9)); // tráfico: los coches se paran, sin humo
      calle(ctx, t, cam(t, 1.0, 540, 1200), { frente: () => {
        const x1 = lerp(-100, 380, 1 - Math.pow(1 - clamp(k * 1.3), 2)), x2 = lerp(1200, 790, 1 - Math.pow(1 - clamp(k * 1.2), 2));
        coche(ctx, t, x1, 1560, 0.7, '#e74c3c', { vel: 1 - para, humo: 1 - para, cara: para > 0.8 ? 'enfado' : 'neutral' });
        ctx.save(); ctx.translate(x2, 1500); ctx.scale(-1, 1); coche(ctx, t, 0, 0, 0.62, '#3f6fb5', { vel: 1 - para, humo: 1 - para }); ctx.restore();
        if (para > 0.8) { signo(ctx, t, a.t - (k - 0.8) * a.d * 0.5, x1 - 20, 1400, '?', '#ffd93d'); }
        personaje(ctx, t, TU, 640, 1400, 0.7, { mood: 'sorpresa', mira: [-0.5, 0.3], sostieneD: taza, manoD: [110, -280] }); } });
      texto(ctx, 'ENGINES: OFF', 540, 760, 120, '#ffffff'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#f3e2c4', '#d9b98a'); // cocina: fogón, vela y mechero se apagan uno tras otro
      const c = cam(t, 1.05, 540, 1150); capa(ctx, c, 1, () => {
        rr(ctx, 120, 1180, 840, 240, 10); rel(ctx, '#b0473a', 5); rr(ctx, 100, 1150, 880, 40, 8); rel(ctx, '#e9e4da', 4);
        const llama = (x, y, s, k0) => { const v = 1 - ease(ph(k, k0, k0 + 0.18)); if (v <= 0.02) { for (let i = 0; i < 3; i++) { const kk = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = 0.5 * (1 - kk); ctx.beginPath(); ctx.arc(x + Math.sin(kk * 6) * 14, y - kk * 160, 10 + kk * 18, 0, 7); ctx.fillStyle = '#9a9a9a'; ctx.fill(); } ctx.globalAlpha = 1; return; }
          ctx.save(); ctx.translate(x, y); ctx.scale(s * v, s * v * (1 + Math.sin(t * 20 + x) * 0.1)); ctx.beginPath(); ctx.moveTo(0, -80); ctx.quadraticCurveTo(36, -20, 0, 0); ctx.quadraticCurveTo(-36, -20, 0, -80); ctx.fillStyle = '#ff9a3d'; ctx.fill(); ctx.beginPath(); ctx.moveTo(0, -46); ctx.quadraticCurveTo(16, -10, 0, 0); ctx.quadraticCurveTo(-16, -10, 0, -46); ctx.fillStyle = '#fff3a0'; ctx.fill(); ctx.restore(); };
        rr(ctx, 180, 1130, 260, 24, 6); rel(ctx, '#3e4650', 3); for (let i = 0; i < 5; i++) llama(210 + i * 50, 1130, 0.5, 0.1);
        rr(ctx, 230, 1030, 160, 100, 10); rel(ctx, '#9aa4b0', 4);
        rr(ctx, 560, 1040, 40, 110, 6); rel(ctx, '#f4efe2', 3); llama(580, 1040, 0.7, 0.35);
        personaje(ctx, t, VEC1, 820, 1420, 0.9, { mood: k > 0.6 ? 'sorpresa' : 'neutral', mira: [-0.6, 0.2], manoI: [-180, -330], sostieneI: (cx) => { rr(cx, -14, -50, 28, 50, 5); rel(cx, '#e74c3c', 3); llama(0, 0, 0, 0); } });
        llama(820 - 180 * 0.9, 1420 - 380 * 0.9, 0.5, 0.6); });
      texto(ctx, 'NO FIRE', 540, 760, 140, '#ff9a3d'); } },
  // 4 — "The sidewalk under your feet starts to crumble."
  4: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, gr = ease(ph(k, 0.1, 0.9)); fondoPlano(ctx, '#d6cec0', '#b9b0a0'); // detalle: zapatillas y baldosas que se rompen
      ctx.strokeStyle = 'rgba(80,70,60,0.5)'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 300 + i * 300); ctx.lineTo(W, 260 + i * 300); ctx.stroke(); ctx.beginPath(); ctx.moveTo(i * 220, 0); ctx.lineTo(i * 220 + 40, H); ctx.stroke(); }
      grieta(ctx, 0, 1300, gr, 1100, 11, -0.2, 18); grieta(ctx, 540, 1250, gr, 600, 5, 1.4, 12); grieta(ctx, 540, 1250, gr, 500, 8, -2.2, 12);
      for (let i = 0; i < 12; i++) { const kk = (t * 2 + i / 12) % 1; ctx.save(); ctx.globalAlpha = gr * (1 - kk); ctx.translate(200 + hash(i) * 700, 1300 - Math.sin(kk * Math.PI) * 160); ctx.rotate(kk * 8); ctx.fillStyle = '#7a6e60'; ctx.fillRect(-10, -10, 20, 20); ctx.restore(); }
      for (const [x, s] of [[420, 1], [660, -1]]) { ctx.save(); ctx.translate(x, 1100 - Math.abs(Math.sin(t * 6 + x)) * 30 * gr); ctx.scale(s, 1); rr(ctx, -80, -200, 120, 200, 30); rel(ctx, '#3b4a6e', 5); rr(ctx, -100, -20, 220, 90, 40); rel(ctx, '#f1ece4', 5); ctx.fillStyle = '#e74c3c'; ctx.fillRect(-60, 20, 120, 14); ctx.restore(); }
      texto(ctx, 'CRACK', 540, 760, 140, '#ffffff'); }
    else { const k = (u - 0.5) / 0.5, cr = ease(ph(k, 0, 0.8)); // la acera se vuelve arena; saltas hacia atrás, un perro huye
      calle(ctx, t, cam(t, 1.02, 540, 1200), { grieta: 0.6 + cr * 0.4, frente: () => {
        ctx.save(); ctx.beginPath(); ctx.rect(-400, 1320, 2000, 100); ctx.clip(); for (let i = 0; i < 60; i++) { const kk = clamp(cr * 1.5 - hash(i) * 0.5); ctx.fillStyle = mezcla('#c9c1b2', '#b49a6a', kk); const x = -100 + (i % 20) * 70, y = 1330 + Math.floor(i / 20) * 30 + kk * 60; ctx.fillRect(x, y, 66, 26); } ctx.restore();
        const salto = Math.sin(ph(k, 0.15, 0.55) * Math.PI) * 120;
        personaje(ctx, t, TU, lerp(540, 380, ease(ph(k, 0.15, 0.55))), 1400, 0.85, { mood: 'miedo', salto, mira: [0.3, 0.7], manoI: [-200, -380], manoD: [200, -380] });
        const dx = lerp(700, 1150, k); ctx.save(); ctx.translate(dx, 1400 - Math.abs(Math.sin(t * 14)) * 20); rr(ctx, -70, -70, 140, 60, 26); rel(ctx, '#c08a4a', 4); ctx.beginPath(); ctx.arc(80, -90, 36, 0, 7); rel(ctx, '#c08a4a', 4);
        ctx.fillStyle = LN; ctx.beginPath(); ctx.arc(92, -96, 5, 0, 7); ctx.fill(); for (const lx of [-50, 40]) { ctx.save(); ctx.translate(lx, -14); ctx.rotate(Math.sin(t * 20 + lx) * 0.6); rr(ctx, -8, 0, 16, 40, 6); rel(ctx, '#a0703a', 3); ctx.restore(); } ctx.restore(); } });
      texto(ctx, 'TURNS TO SAND', 540, 760, 110, '#ffd93d'); } },
  // 5 — "Oxygen is the glue in concrete. Buildings turn to dust."
  5: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, suelta = ease(ph(k, 0.35, 0.95)); fondoPlano(ctx, '#2c3e50', '#1b2836'); // diagrama: granos unidos por oxígeno
      const P = []; for (let r = 0; r < 4; r++) for (let c2 = 0; c2 < 4; c2++) P.push([300 + c2 * 160 + (r % 2) * 40, 900 + r * 150]);
      P.forEach(([x, y], i) => { const dx = (x - 560) * suelta * 0.9 + Math.sin(t * 3 + i) * suelta * 20, dy = (y - 1125) * suelta * 0.6 + suelta * suelta * 300; P[i] = [x + dx, y + dy]; });
      ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 10; P.forEach(([x, y], i) => { if (i % 4 < 3) { const [x2, y2] = P[i + 1]; const m = [(x + x2) / 2, (y + y2) / 2]; ctx.globalAlpha = 1 - suelta; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x2, y2); ctx.stroke(); ctx.beginPath(); ctx.arc(m[0], m[1], 18, 0, 7); rel(ctx, '#ff5a5a', 3); } }); ctx.globalAlpha = 1;
      P.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(x, y, 46, 0, 7); rel(ctx, i % 2 ? '#c9b27c' : '#a8a8a0', 5); texto(ctx, i % 2 ? 'Si' : 'Ca', x, y, 34, LN); });
      texto(ctx, 'O = GLUE', 540, 640, 130, '#ff5a5a'); if (suelta > 0.3) texto(ctx, 'NO GLUE', 540, 1600, 120, '#ffffff'); }
    else { const k = (u - 0.5) / 0.5, cr = ease(ph(k, 0, 0.9)); // los edificios se deshacen en polvo, la gente corre
      calle(ctx, t, cam(t, lerp(1, 0.95, k), 540, 1100, 4 + cr * 6), { crumble: cr, luz: 0, frente: () => {
        personaje(ctx, t, TU, lerp(500, 260, k), 1410, 0.8, { mood: 'miedo', anda: t * 13, lado: -1, mira: [0.6, -0.5], manoI: [-80, -480], manoD: [80, -480] });
        personaje(ctx, t, VEC1, lerp(820, 600, k), 1410, 0.72, { mood: 'miedo', anda: t * 14, lado: -1, mira: [0.6, -0.5] });
        ctx.save(); ctx.globalAlpha = 0.6 * cr; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.ellipse(100 + i * 130, 1300 - Math.sin(t + i) * 30, 120 * cr + 40, 80, 0, 0, 7); ctx.fillStyle = '#d8ccb4'; ctx.fill(); } ctx.restore(); } });
      texto(ctx, 'DUST', 540, 760, 160, '#ffffff'); } },
  // 6 — "At the beach, the ocean hisses."
  6: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; // playa: estás en la arena, el mar empieza a burbujear
      playa(ctx, t, cam(t, 1.0, 540, 1150), { hierve: ease(ph(k, 0.3, 1)) * 0.6, frente: () => {
        personaje(ctx, t, TU, 420, 1420, 0.85, { mood: k > 0.4 ? 'sorpresa' : 'feliz', mira: [0.6, -0.1], manoD: [180, -300], manoI: k > 0.4 ? [-90, -470] : undefined });
        personaje(ctx, t, VEC2, 700, 1440, 0.62, { mood: 'sorpresa', mira: [0.4, -0.3], sentado: 1 }); } });
      texto(ctx, 'THE OCEAN…', 540, 760, 120, '#ffffff'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#1f5f9a', '#0e2f55'); // detalle: la superficie hierve y silba
      for (let i = 0; i < 60; i++) { const kk = (t * 1.5 + hash(i)) % 1; const x = hash(i + 3) * W; ctx.globalAlpha = 1 - kk; ctx.beginPath(); ctx.arc(x + Math.sin(t * 3 + i) * 20, 1900 - kk * 1100, 10 + hash(i) * 26, 0, 7); ctx.strokeStyle = '#d8f0ff'; ctx.lineWidth = 4; ctx.stroke(); }
      ctx.globalAlpha = 1; ctx.fillStyle = '#3fa3d6'; ctx.beginPath(); ctx.moveTo(0, 820); for (let x = 0; x <= W; x += 30) ctx.lineTo(x, 820 + Math.sin(x * 0.03 + t * 9) * 26 * (0.5 + k)); ctx.lineTo(W, 0); ctx.lineTo(0, 0); ctx.closePath(); ctx.fillStyle = '#c9e8f7'; ctx.fill();
      for (let i = 0; i < 10; i++) { const kk = (t * 0.8 + i / 10) % 1; ctx.globalAlpha = 0.6 * (1 - kk); ctx.beginPath(); ctx.ellipse(hash(i) * W, 800 - kk * 500, 60 + kk * 100, 40 + kk * 50, 0, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.globalAlpha = 1;
      texto(ctx, 'HISSSS', 540, 1300, 150, '#ffffff'); } },
  // 7 — "Water without oxygen is just hydrogen. It bursts into gas."
  7: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, sale = ease(ph(k, 0.25, 0.75)), vuela = ph(k, 0.6, 1); fondoPlano(ctx, '#0e2f55', '#1f5f9a'); // molécula H2O pierde la O
      ctx.save(); ctx.translate(540, 1100); ctx.globalAlpha = 1 - sale; ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); rel(ctx, '#ff5a5a', 6); texto(ctx, 'O', 0, 6, 100, '#fff'); ctx.globalAlpha = 1; ctx.restore();
      if (sale > 0 && sale < 1) impacto(ctx, t, 540, 1100, sale, 200, '#ff8a8a');
      for (const s of [-1, 1]) { const x = 540 + s * (150 + vuela * 160) + Math.sin(t * 5 + s) * 10 * vuela, y = 1200 - vuela * 600; ctx.strokeStyle = LN; ctx.lineWidth = 10; ctx.globalAlpha = 1 - sale;
        ctx.beginPath(); ctx.moveTo(540, 1100); ctx.lineTo(x, y); ctx.stroke(); ctx.globalAlpha = 1; ctx.beginPath(); ctx.arc(x, y, 70, 0, 7); rel(ctx, '#f4f7fb', 5); texto(ctx, 'H', x, y + 4, 70, LN); }
      texto(ctx, 'H₂O', 540, 640, 140, '#ffffff'); if (vuela > 0.2) texto(ctx, 'GAS!', 540, 1600, 140, '#9fd8ff'); }
    else { const k = (u - 0.5) / 0.5, baja = ease(ph(k, 0, 0.9)); // el mar baja: barcos encallan, peces saltan
      playa(ctx, t, cam(t, 0.98, 540, 1100), { hierve: 1, baja, medio: (nivel) => {
        ctx.save(); ctx.translate(560, Math.min(nivel, 1380) - 10); ctx.rotate(baja > 0.85 ? 0.25 : Math.sin(t * 2) * 0.06); ctx.beginPath(); ctx.moveTo(-160, -40); ctx.lineTo(160, -40); ctx.lineTo(110, 30); ctx.lineTo(-110, 30); ctx.closePath(); rel(ctx, '#f4efe2', 5);
        rr(ctx, -6, -220, 12, 180, 3); rel(ctx, '#8a6a4a', 3); ctx.beginPath(); ctx.moveTo(10, -210); ctx.lineTo(120, -60); ctx.lineTo(10, -60); ctx.closePath(); rel(ctx, '#ffffff', 4); ctx.restore();
        if (baja > 0.6) for (let i = 0; i < 3; i++) { const j = Math.abs(Math.sin(t * 6 + i * 2)) * 60; ctx.save(); ctx.translate(250 + i * 280, 1420 - j); ctx.rotate(Math.sin(t * 8 + i)); ctx.beginPath(); ctx.ellipse(0, 0, 40, 18, 0, 0, 7); rel(ctx, '#f39c12', 3); ctx.restore(); } },
        frente: () => personaje(ctx, t, TU, 230, 1440, 0.8, { mood: 'miedo', mira: [0.6, 0], manoI: [-90, -470], manoD: [90, -470] }) });
      texto(ctx, 'SEAS VANISH', 540, 760, 120, '#ffffff'); } },
  // 8 — "Then the ground gives way. Everyone drops."
  8: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, ab = ease(ph(k, 0.1, 0.7)); // la calle se parte y la gente cae dentro
      calle(ctx, t, cam(t, 1.05, 540, 1250, 10), { crumble: 0.5, luz: 0, frente: () => {
        ctx.fillStyle = '#120c10'; ctx.beginPath(); ctx.moveTo(100, 1440); for (let i = 0; i <= 10; i++) ctx.lineTo(100 + i * 88, 1440 - ab * (40 + hash(i) * 50)); for (let i = 10; i >= 0; i--) ctx.lineTo(100 + i * 88, 1440 + ab * (200 + hash(i + 5) * 60)); ctx.closePath(); ctx.fill();
        const caeY = Math.max(0, k - 0.45) * 2; caida(ctx, t, TU, 420, 1410 + caeY * caeY * 500, 0.8, 'miedo', 0); caida(ctx, t, VEC1, 700, 1410 + caeY * caeY * 600, 0.7, 'miedo', 2); } });
      texto(ctx, 'THE GROUND GIVES WAY', 540, 760, 90, '#ffffff'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#3b2c2a', '#120c10'); // desde abajo: caes con escombros, la grieta de luz arriba
      ctx.fillStyle = '#9fd8ff'; ctx.beginPath(); ctx.moveTo(380, 0); ctx.lineTo(700, 0); ctx.lineTo(620, 260 + k * 40); ctx.lineTo(460, 260 + k * 40); ctx.closePath(); ctx.fill();
      for (let i = 0; i < 18; i++) { const kk = (t * 0.9 + hash(i)) % 1; ctx.save(); ctx.translate(hash(i + 1) * W, kk * H); ctx.rotate(t * 3 + i); rr(ctx, -20, -20, 40, 30, 5); rel(ctx, '#7a6e60', 3); ctx.restore(); }
      ctx.save(); ctx.translate(540, 1200); ctx.scale(lerp(0.9, 1.2, k), lerp(0.9, 1.2, k)); caida(ctx, t, TU, 0, 300, 1, 'miedo', 0); ctx.restore();
      caida(ctx, t, VEC2, 220, 900 + Math.sin(t * 2) * 30, 0.45, 'miedo', 1); caida(ctx, t, VEC1, 870, 700 + Math.sin(t * 2.4) * 30, 0.4, 'miedo', 3);
      texto(ctx, 'EVERYONE DROPS', 540, 1700, 110, '#ffd93d'); } },
  // 9 — "Here's the twist: your lungs are fine."
  9: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#0f1d33', '#08101e'); // rayos X mientras caes: pulmones respiran normal
      ctx.save(); ctx.translate(540, 1500); ctx.rotate(Math.sin(t * 2) * 0.1); rayosX(ctx, t, 0, 0, 1.6, { aire: 1, pulso: 1 }); ctx.restore();
      ctx.save(); ctx.globalAlpha = ph(k, 0.4, 0.6); ctx.translate(820, 1500); const s = back(ph(k, 0.4, 0.7)); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); rel(ctx, '#43c97a', 6); ctx.strokeStyle = '#fff'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-34, 0); ctx.lineTo(-8, 28); ctx.lineTo(38, -26); ctx.stroke(); ctx.restore();
      texto(ctx, 'THE TWIST', 540, 760, 130, '#43c97a'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#3b2c2a', '#1a1214'); // tú, cayendo, respiras hondo y te miras el pecho
      for (let i = 0; i < 12; i++) { const kk = (t * 0.7 + hash(i)) % 1; ctx.save(); ctx.translate(hash(i + 1) * W, H - kk * H); ctx.rotate(t + i); rr(ctx, -16, -16, 32, 24, 5); rel(ctx, '#6a5e50', 3); ctx.restore(); }
      const c = cam(t, 1.5, 540, 1000); capa(ctx, c, 1, () => { const resp = Math.sin(t * 2.5);
        personaje(ctx, t, { ...TU, ancho: 1 + Math.max(0, resp) * 0.06 }, 540, 1500, 1, { mood: k > 0.5 ? 'sorpresa' : 'neutral', mira: [0, 0.6], manoI: [-60, -300], manoD: [60, -300], incl: Math.sin(t * 2) * 0.1 });
        for (let i = 0; i < 3; i++) { const kk = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = 1 - kk; ctx.beginPath(); ctx.arc(560 + kk * 80, 960 - kk * 120, 12 + kk * 14, 0, 7); ctx.fillStyle = '#d8f0ff'; ctx.fill(); } ctx.globalAlpha = 1; });
      texto(ctx, 'LUNGS: FINE', 540, 1650, 120, '#43c97a'); } },
  // 10 — "Your blood stores minutes of oxygen. Five seconds is nothing."
  10: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#7a1424', '#4a0a16'); // dentro de una vena: glóbulos rojos con O2
      ctx.fillStyle = '#a0182c'; ctx.fillRect(0, 700, W, 900); ctx.strokeStyle = '#ff8a9a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 700); ctx.lineTo(W, 700); ctx.moveTo(0, 1600); ctx.lineTo(W, 1600); ctx.stroke();
      for (let i = 0; i < 9; i++) { const x = ((hash(i) * 1400 + t * 260) % 1400) - 160, y = 800 + hash(i + 5) * 700; ctx.save(); ctx.translate(x, y); ctx.rotate(t + i); ctx.beginPath(); ctx.ellipse(0, 0, 80, 56, 0, 0, 7); rel(ctx, '#e8384a', 5); ctx.beginPath(); ctx.ellipse(0, 0, 40, 24, 0, 0, 7); ctx.fillStyle = '#c42a3a'; ctx.fill(); ctx.restore(); moleculaO2(ctx, x + 50, y - 60, 0.8, 1); }
      texto(ctx, 'O₂ IN YOUR BLOOD', 540, 600, 100, '#ffffff'); texto(ctx, '≈ 4 MIN', 540, 1720, 130, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#f3ead8', '#e2d4b8'); // cronómetro: 5 s → 0; la barra de oxígeno apenas baja
      const seg = Math.max(0, 5 - k * 6); ctx.save(); ctx.translate(540, 1000); ctx.beginPath(); ctx.arc(0, 0, 230, 0, 7); rel(ctx, '#ffffff', 8);
      ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 210, -Math.PI / 2, -Math.PI / 2 + (seg / 5) * Math.PI * 2); ctx.closePath(); ctx.fillStyle = 'rgba(231,76,60,0.35)'; ctx.fill(); texto(ctx, seg.toFixed(1) + 's', 0, 10, 110, LN); rr(ctx, -30, -280, 60, 50, 8); rel(ctx, '#e74c3c', 4); ctx.restore();
      rr(ctx, 190, 1400, 700, 80, 30); rel(ctx, '#ffffff', 6); rr(ctx, 200, 1410, 680 * (1 - k * 0.03), 60, 26); ctx.fillStyle = '#43c97a'; ctx.fill(); texto(ctx, 'BLOOD O₂ 98%', 540, 1550, 70, LN);
      personaje(ctx, t, TU, 900, 1920, 0.6, { mood: 'feliz', manoI: [-160, -360 + Math.sin(t * 6) * 20] });
      texto(ctx, 'NOTHING', 540, 640, 130, '#43c97a'); } },
  // 11 — "The planet under you is the problem. Its crust is 46% oxygen."
  11: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; ctx.fillStyle = '#070a1e'; ctx.fillRect(0, 0, W, H); for (let i = 0; i < 70; i++) { ctx.fillStyle = '#fff'; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.fillRect(hash(i) * W, hash(i + 5) * H, 3, 3); } ctx.globalAlpha = 1;
      corteTierra(ctx, t, 540, 1150, 360, 0); // corte de la Tierra + tarta 46 %
      ctx.save(); ctx.translate(540, 1150); ctx.rotate(t * 0.1); ctx.strokeStyle = '#ff5a5a'; ctx.lineWidth = 22; ctx.beginPath(); ctx.arc(0, 0, 364, 0, Math.PI * 2 * 0.46 * ease(ph(k, 0.1, 0.8))); ctx.stroke(); ctx.restore();
      texto(ctx, 'CRUST', 540, 700, 120, '#ffffff'); texto(ctx, Math.round(46 * ease(ph(k, 0.1, 0.8))) + '% OXYGEN', 540, 1640, 110, '#ff5a5a'); }
    else { const k = (u - 0.5) / 0.5, rompe = ease(ph(k, 0, 0.9)); ctx.fillStyle = '#070a1e'; ctx.fillRect(0, 0, W, H); // la corteza se rompe en trozos
      for (let i = 0; i < 60; i++) { ctx.fillStyle = '#fff'; ctx.fillRect(hash(i) * W, hash(i + 5) * H, 3, 3); }
      ctx.save(); ctx.translate(540, 1100); ctx.beginPath(); ctx.arc(0, 0, 330, 0, 7); ctx.fillStyle = '#ff8a3d'; ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, 180, 0, 7); ctx.fillStyle = '#ffd23d'; ctx.fill();
      for (let i = 0; i < 16; i++) { const an = i / 16 * 6.283; const d = 330 + rompe * (120 + hash(i) * 200); ctx.save(); ctx.rotate(an + t * 0.05); ctx.translate(d, 0); ctx.rotate(rompe * (hash(i) - 0.5) * 2);
        ctx.beginPath(); ctx.moveTo(-30, -70); ctx.lineTo(30, -60); ctx.lineTo(40, 70); ctx.lineTo(-36, 60); ctx.closePath(); rel(ctx, i % 3 ? '#5aa64e' : '#3f8fd0', 4); ctx.restore(); }
      ctx.restore(); ctx.save(); ctx.translate(540 + 330 + rompe * 180, 1100 - 40); ctx.rotate(1.57 + rompe); personaje(ctx, t, TU, 0, 0, 0.18, { mood: 'miedo', manoI: [-200, -440], manoD: [200, -440] }); ctx.restore();
      texto(ctx, 'THE REAL PROBLEM', 540, 680, 100, '#ffd93d'); } },
  // 12 — "Oxygen or gravity: which would you rather lose?"
  12: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; // pantalla partida: el O2 que se va / la manzana que flota
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); fondoPlano(ctx, '#ffd9cc', '#ffb3a0'); for (let i = 0; i < 6; i++) moleculaO2(ctx, 100 + hash(i) * 340, 600 + ((hash(i + 3) * 900 - t * 120) % 900 + 900) % 900, 1.4, 1); ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); fondoPlano(ctx, '#d8ecff', '#a8d0f5'); const fy = 1000 - Math.sin(t * 1.5) * 200; ctx.beginPath(); ctx.arc(810, fy, 70, 0, 7); rel(ctx, '#e74c3c', 5); rr(ctx, 804, fy - 100, 12, 40, 4); rel(ctx, '#6b4a2e', 3); ctx.restore();
      ctx.fillStyle = LN; ctx.fillRect(W / 2 - 8, 0, 16, H); texto(ctx, 'OXYGEN', 270, 1600, 100, '#c0392b'); texto(ctx, 'GRAVITY', 810, 1600, 100, '#2f66b3');
      ctx.save(); ctx.translate(540, 1150); const s = back(ph(k, 0.2, 0.5)); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 100, 0, 7); rel(ctx, '#ffd93d', 6); texto(ctx, 'VS', 0, 6, 80, LN); ctx.restore(); }
    else { const k = (u - 0.5) / 0.5; // tú entre dos botones, dudando
      fondoPlano(ctx, '#f3ead8', '#e2d4b8'); const c = cam(t, 1.05, 540, 1150); capa(ctx, c, 1, () => {
        for (const [x, col, txt] of [[250, '#e74c3c', 'O₂'], [830, '#2f66b3', 'G']]) { rr(ctx, x - 90, 1200, 180, 220, 16); rel(ctx, '#9aa4b0', 5); const pr = Math.sin(t * 4 + x) > 0.6 ? 10 : 0; ctx.beginPath(); ctx.ellipse(x, 1200 + pr, 80, 30, 0, 0, 7); rel(ctx, col, 5); texto(ctx, txt, x, 1300, 60, '#fff'); }
        const lado = Math.sin(t * 2.2); personaje(ctx, t, TU, 540, 1420, 0.9, { mood: 'esfuerzo', mira: [lado, 0.3], manoI: [-260 - Math.max(0, -lado) * 60, -260], manoD: [260 + Math.max(0, lado) * 60, -260] }); });
      signo(ctx, t, a.d * 0.55, 700, 860, '?', '#ffd93d'); texto(ctx, 'WHICH ONE?', 540, 760, 120, '#2a2230'); } },
  // 13 — bucle: "And every bit of this happens because…" → acaba como empieza el plano 0
  13: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; // vuelta atrás: escombros que suben, todo se recompone
      calle(ctx, t, cam(t, lerp(1.1, 1, k), 540, 1200), { crumble: 1 - ease(k), grieta: 1 - ease(k), frente: () => personaje(ctx, t, TU, 380, 1410, 0.82, { mood: 'sorpresa', sostieneD: taza, manoD: [120, -260], mira: [0.4, -0.3] }) });
      ctx.fillStyle = `rgba(255,255,255,${0.15 + Math.sin(t * 10) * 0.05})`; ctx.fillRect(0, 0, W, H); texto(ctx, '◀◀', 540, 760, 120, '#ffffff'); }
    else gancho(ctx, a.t, 0); },
};
const _p0 = PLANOS[0];
PLANOS[0] = (ctx, a, K) => (a.params && a.params.bucle ? PLANOS[13](ctx, a, K) : _p0(ctx, a, K));
export default PLANOS;
