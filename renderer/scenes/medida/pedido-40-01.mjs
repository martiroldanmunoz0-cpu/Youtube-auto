// pedido-40-01 — "The Kid Who Found a Door in the Desert" (ficción) — estilo PAPEL, ~2 escenas por frase
import { lerp, ease, back, ph, clamp, personaje, capa, rr, texto, hash, signo, impacto, nube, W, H } from '../../lib/papel.mjs';
import { TU, rel, cam, fondoPlano } from './pedido-38-01.mjs';
const U = (a) => clamp(a.t / a.d);
const LN = '#2a2230';
const NINO = { ...TU, ropa: '#e2683c' };
const VIEJO = { ...TU, hairCol: '#d9d9d9', bigote: true, bigoteCol: '#e6e6e6', ropa: '#7a6a5a', pants: '#4a4a52', shoes: '#5a4a3a' };

// ---------- piezas ----------
function cicatriz(ctx, x, y, s) { ctx.save(); ctx.translate(x - 62 * s, y - 360 * s); ctx.scale(s, s); ctx.strokeStyle = '#c0607a'; ctx.lineWidth = 7; ctx.lineCap = 'round';
  ctx.beginPath(); ctx.moveTo(-18, -26); ctx.lineTo(16, 22); ctx.stroke(); ctx.lineWidth = 4; for (let i = -1; i <= 1; i++) { ctx.beginPath(); ctx.moveTo(-10 + i * 12, -6 + i * 16); ctx.lineTo(6 + i * 12, -14 + i * 16); ctx.stroke(); } ctx.restore(); }
function nino(ctx, t, x, y, s, pose = {}) { personaje(ctx, t, NINO, x, y, s, pose); if (!pose.salto && !pose.sentado && !pose.anda && !pose.incl) cicatriz(ctx, x, y, s); }
function viejo(ctx, t, x, y, s, pose = {}) { personaje(ctx, t, VIEJO, x, y, s, { incl: 0.06, ...pose }); }
function sol(ctx, t, x, y, r) { ctx.save(); ctx.translate(x, y); for (let i = 0; i < 14; i++) { ctx.rotate(Math.PI / 7); ctx.fillStyle = 'rgba(255,200,60,0.5)'; ctx.beginPath(); ctx.moveTo(r * 1.1, -14); ctx.lineTo(r * 1.6 + Math.sin(t * 3 + i) * 16, 0); ctx.lineTo(r * 1.1, 14); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); rel(ctx, '#ffd23d', 5); ctx.restore(); }
function cactus(ctx, x, y, s) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -26, -260, 52, 260, 26); rel(ctx, '#5f9a4c', 5); rr(ctx, -90, -190, 40, 110, 20); rel(ctx, '#5f9a4c', 4); rr(ctx, -90, -110, 80, 36, 18); rel(ctx, '#5f9a4c', 4); rr(ctx, 50, -230, 40, 120, 20); rel(ctx, '#5f9a4c', 4); rr(ctx, 10, -140, 80, 36, 18); rel(ctx, '#5f9a4c', 4); ctx.restore(); }
function rodadora(ctx, t, x, y, s) { ctx.save(); ctx.translate(x, y - Math.abs(Math.sin(t * 5)) * 40 * s); ctx.rotate(t * 4); ctx.scale(s, s); ctx.strokeStyle = '#a07a4a'; ctx.lineWidth = 5; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(Math.cos(i) * 14, Math.sin(i * 2) * 14, 36 + (i % 3) * 8, i, i + 3.6); ctx.stroke(); } ctx.restore(); }
function lagartija(ctx, t, x, y, s, lado = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * lado, s); const w = Math.sin(t * 20); ctx.fillStyle = '#7a9a4a'; ctx.strokeStyle = LN; ctx.lineWidth = 3;
  ctx.beginPath(); ctx.ellipse(0, 0, 50, 14, 0, 0, 7); ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-46, 0); ctx.quadraticCurveTo(-90, -10 * w, -120, 6); ctx.stroke(); ctx.beginPath(); ctx.arc(52, -2, 12, 0, 7); ctx.fill(); ctx.stroke();
  for (const [a, b] of [[-20, 1], [24, -1]]) { ctx.beginPath(); ctx.moveTo(a, 8); ctx.lineTo(a + 14 * w * b, 26); ctx.stroke(); ctx.beginPath(); ctx.moveTo(a, -8); ctx.lineTo(a - 14 * w * b, -26); ctx.stroke(); } ctx.restore(); }
function calor(ctx, t, y0, y1) { ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.28)'; ctx.lineWidth = 4; for (let i = 0; i < 10; i++) { const x = 60 + hash(i + 3) * 960, y = lerp(y0, y1, ((t * 0.3 + hash(i)) % 1)); ctx.beginPath(); for (let k = 0; k <= 6; k++) ctx.lineTo(x + k * 14, y + Math.sin(t * 6 + k + i) * 8); ctx.stroke(); } ctx.restore(); }
function estrellas(ctx, t, n = 90, y1 = 1000) { for (let i = 0; i < n; i++) { ctx.globalAlpha = 0.35 + 0.65 * Math.abs(Math.sin(t * 1.6 + i)); ctx.fillStyle = '#fff'; const r = 2 + hash(i + 9) * 3; ctx.fillRect(-200 + hash(i) * 1500, -200 + hash(i + 40) * (y1 + 200), r, r); } ctx.globalAlpha = 1; }
function huellas(ctx, x0, y0, x1, y1, n, k = 1) { ctx.fillStyle = 'rgba(120,70,30,0.6)'; for (let i = 0; i < n; i++) { if (i / n > k) break; const f = i / (n - 1), x = lerp(x0, x1, f) + (i % 2 ? 18 : -18), y = lerp(y0, y1, f), s = lerp(0.6, 1.1, f); ctx.beginPath(); ctx.ellipse(x, y, 14 * s, 26 * s * 0.5, 0.2, 0, 7); ctx.fill(); } }
// puerta suelta en la arena: abre 0-1; noche = cuánto se ve la noche por la rendija; escarcha 0-1
function puertaD(ctx, t, x, y, s, { abre = 0, escarcha = 0, mirilla = 0, ojo = 0, desaparece = 0 } = {}) {
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); if (desaparece > 0) ctx.globalAlpha = 1 - desaparece;
  ctx.fillStyle = 'rgba(120,80,40,0.25)'; ctx.beginPath(); ctx.ellipse(40, 4, 230, 26, 0, 0, 7); ctx.fill();
  rr(ctx, -150, -560, 300, 560, 6); rel(ctx, '#7a4a26', 6); // marco
  ctx.save(); ctx.beginPath(); ctx.rect(-126, -536, 252, 536); ctx.clip(); // la noche detrás
  const g = ctx.createLinearGradient(0, -536, 0, 0); g.addColorStop(0, '#0d1740'); g.addColorStop(1, '#2a3a7a'); ctx.fillStyle = g; ctx.fillRect(-126, -536, 252, 536);
  for (let i = 0; i < 18; i++) { ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 2 + i); ctx.fillStyle = '#fff'; ctx.fillRect(-120 + hash(i) * 240, -530 + hash(i + 5) * 300, 4, 4); } ctx.globalAlpha = desaparece > 0 ? 1 - desaparece : 1;
  ctx.fillStyle = '#1d2a1d'; ctx.fillRect(-126, -120, 252, 120); ctx.fillStyle = '#ffd98a'; ctx.fillRect(40, -260, 30, 30); ctx.restore();
  ctx.save(); ctx.translate(-126, 0); ctx.scale(Math.cos(abre * 1.35), 1); // hoja de la puerta (bisagra a la izquierda)
  rr(ctx, 0, -536, 252, 536, 4); rel(ctx, '#a8683a', 5); ctx.strokeStyle = 'rgba(60,30,10,0.35)'; ctx.lineWidth = 3; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(20 + i * 40, -520); ctx.bezierCurveTo(30 + i * 40, -380, 10 + i * 40, -200, 24 + i * 40, -20); ctx.stroke(); }
  rr(ctx, 30, -500, 192, 200, 6); ctx.strokeStyle = '#6b3d1e'; ctx.lineWidth = 5; ctx.stroke(); rr(ctx, 30, -260, 192, 220, 6); ctx.stroke();
  ctx.beginPath(); ctx.arc(126, -400, 14, 0, 7); rel(ctx, '#c9a227', 4); if (mirilla > 0) { ctx.fillStyle = `rgba(255,255,255,${0.6 * Math.abs(Math.sin(t * 3))})`; ctx.beginPath(); ctx.arc(122, -404, 5, 0, 7); ctx.fill(); }
  if (ojo > 0) { ctx.globalAlpha = ojo; ctx.beginPath(); ctx.arc(126, -400, 9, 0, 7); ctx.fillStyle = '#3b2a1e'; ctx.fill(); ctx.globalAlpha = 1; }
  ctx.beginPath(); ctx.arc(214, -270, 22, 0, 7); rel(ctx, '#d4a72c', 5); ctx.fillStyle = 'rgba(255,255,255,0.7)'; ctx.beginPath(); ctx.arc(206, -278, 6, 0, 7); ctx.fill();
  if (escarcha > 0) { ctx.fillStyle = `rgba(220,240,255,${0.85 * escarcha})`; ctx.beginPath(); ctx.arc(214, -270, 22 + 50 * escarcha, 0, 7); ctx.fill(); ctx.strokeStyle = `rgba(255,255,255,${escarcha})`; ctx.lineWidth = 3;
    for (let i = 0; i < 8; i++) { const an = i * 0.785, r = 30 + 60 * escarcha; ctx.beginPath(); ctx.moveTo(214, -270); ctx.lineTo(214 + Math.cos(an) * r, -270 + Math.sin(an) * r); ctx.stroke(); } }
  ctx.restore();
  if (abre > 0) { ctx.fillStyle = `rgba(120,170,255,${0.25 * abre})`; ctx.beginPath(); ctx.moveTo(-126, 0); ctx.lineTo(126, 0); ctx.lineTo(300, 160); ctx.lineTo(-60, 160); ctx.fill(); }
  ctx.restore();
  if (desaparece > 0) for (let i = 0; i < 40; i++) { const d = desaparece, px = x + (hash(i) - 0.5) * 300 * s + (hash(i + 1) - 0.5) * 300 * d, py = y - hash(i + 2) * 560 * s - d * 200 * hash(i + 3); ctx.globalAlpha = 1 - d; ctx.fillStyle = '#e8c27a'; ctx.fillRect(px, py, 8, 8); } ctx.globalAlpha = 1;
}
function desierto(ctx, t, c, o = {}) {
  capa(ctx, c, 0.2, () => { const g = ctx.createLinearGradient(0, -300, 0, 1300); if (o.alba) { g.addColorStop(0, '#5a6ab0'); g.addColorStop(0.6, '#f3a06b'); g.addColorStop(1, '#ffd9a0'); } else { g.addColorStop(0, '#f6a650'); g.addColorStop(1, '#ffe7b0'); }
    ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 2400); sol(ctx, t, o.alba ? 820 : 800, o.alba ? 1020 : 380, 110);
    for (let i = 0; i < 2; i++) nube(ctx, t, ((hash(i + 4) * 1400 + t * 12) % 1500) - 250, 260 + i * 140, 0.45, { col: '#fff4e0' }); });
  capa(ctx, c, 0.45, () => { ctx.fillStyle = '#e0a868'; ctx.beginPath(); ctx.moveTo(-600, 1250); for (let x = -600; x <= 1700; x += 60) ctx.lineTo(x, 1060 + Math.sin(x * 0.006) * 90); ctx.lineTo(1700, 1500); ctx.lineTo(-600, 1500); ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 4; ctx.stroke();
    cactus(ctx, 120, 1110, 0.5); cactus(ctx, 980, 1090, 0.4); });
  capa(ctx, c, 0.7, () => { ctx.fillStyle = '#eab977'; ctx.beginPath(); ctx.moveTo(-600, 1400); for (let x = -600; x <= 1700; x += 60) ctx.lineTo(x, 1230 + Math.sin(x * 0.004 + 2) * 70); ctx.lineTo(1700, 1700); ctx.lineTo(-600, 1700); ctx.fill(); ctx.stroke(); calor(ctx, t, 1000, 1300); if (o.medio) o.medio(); });
  capa(ctx, c, 1, () => { ctx.fillStyle = '#f2c98a'; ctx.fillRect(-600, 1380, 2300, 900); ctx.strokeStyle = 'rgba(180,120,60,0.35)'; ctx.lineWidth = 5;
    for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.moveTo(-200, 1460 + i * 70); for (let x = -200; x < 1300; x += 80) ctx.quadraticCurveTo(x + 40, 1440 + i * 70 + Math.sin(x + i) * 10, x + 80, 1460 + i * 70); ctx.stroke(); }
    if (o.rodadora !== false) rodadora(ctx, t, ((t * 160 + 200) % 1600) - 300, 1560, 0.8); if (o.frente) o.frente(); });
}
function barrio(ctx, t, c, o = {}) {
  capa(ctx, c, 0.2, () => { const g = ctx.createLinearGradient(0, -300, 0, 1300); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a3570'); ctx.fillStyle = g; ctx.fillRect(-600, -600, W + 1200, 2400); estrellas(ctx, t, 90, 900);
    ctx.beginPath(); ctx.arc(820, 380, 80, 0, 7); rel(ctx, '#f4efd8', 4); ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.beginPath(); ctx.arc(800, 360, 16, 0, 7); ctx.arc(845, 410, 11, 0, 7); ctx.fill(); });
  capa(ctx, c, 0.5, () => { for (let i = 0; i < 4; i++) { const x = -150 + i * 420; ctx.fillStyle = '#1c2348'; ctx.fillRect(x, 950, 300, 300); ctx.beginPath(); ctx.moveTo(x - 20, 950); ctx.lineTo(x + 150, 830); ctx.lineTo(x + 320, 950); ctx.fill();
      ctx.fillStyle = Math.sin(t * 0.7 + i * 2) > -0.6 ? '#ffd98a' : '#33405a'; ctx.fillRect(x + 40, 1020, 60, 60); ctx.fillRect(x + 200, 1020, 60, 60); } });
  capa(ctx, c, 1, () => { ctx.fillStyle = '#20402a'; ctx.fillRect(-600, 1300, 2300, 200); ctx.fillStyle = '#3a3a48'; ctx.fillRect(-600, 1480, 2300, 600); ctx.fillStyle = '#8a8a9a'; ctx.fillRect(-600, 1470, 2300, 20);
    for (let i = 0; i < 7; i++) { const cx = 60 + hash(i + 11) * 960, cy = 1330 + hash(i + 2) * 120, sal = Math.abs(Math.sin(t * 9 + i * 3)) > 0.9 ? 8 : 0; ctx.save(); ctx.translate(cx, cy - sal); ctx.fillStyle = '#2b3a1a'; ctx.beginPath(); ctx.ellipse(0, 0, 12, 6, 0, 0, 7); ctx.fill(); ctx.strokeStyle = '#2b3a1a'; ctx.lineWidth = 2; ctx.beginPath(); ctx.moveTo(8, -2); ctx.lineTo(18, -12); ctx.moveTo(-6, 2); ctx.lineTo(-14, 10); ctx.stroke(); ctx.restore(); }
    if (o.farola !== false) { rr(ctx, 60, 760, 16, 720, 4); rel(ctx, '#4a4a5a', 3); ctx.fillStyle = 'rgba(255,220,140,0.18)'; ctx.beginPath(); ctx.moveTo(68, 780); ctx.lineTo(-120, 1480); ctx.lineTo(260, 1480); ctx.fill(); ctx.beginPath(); ctx.arc(68, 770, 22, 0, 7); rel(ctx, '#ffe6a0', 3);
      for (let i = 0; i < 3; i++) { ctx.fillStyle = '#ddd'; ctx.beginPath(); ctx.arc(68 + Math.cos(t * 5 + i * 2) * 50, 770 + Math.sin(t * 7 + i) * 40, 4, 0, 7); ctx.fill(); } }
    if (o.frente) o.frente(); });
}
function casaNoche(ctx, t, x, y, s, abre = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -360, -440, 720, 440, 6); rel(ctx, '#7a9ac8', 6); ctx.fillStyle = 'rgba(255,255,255,0.25)'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.ellipse(-300 + hash(i) * 600, -400 + hash(i + 1) * 360, 26, 12, hash(i) * 3, 0, 7); ctx.fill(); }
  ctx.beginPath(); ctx.moveTo(-400, -440); ctx.lineTo(0, -680); ctx.lineTo(400, -440); ctx.closePath(); rel(ctx, '#5a3a4a', 6);
  for (const wx of [-280, 160]) { rr(ctx, wx, -360, 120, 110, 4); rel(ctx, '#ffd98a', 4); ctx.strokeStyle = LN; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(wx + 60, -360); ctx.lineTo(wx + 60, -250); ctx.stroke(); }
  rr(ctx, -70, -300, 140, 300, 4); ctx.fillStyle = '#ffe6a0'; ctx.fill(); ctx.save(); ctx.translate(-70, 0); ctx.scale(Math.cos(abre * 1.3), 1); rr(ctx, 0, -300, 140, 300, 4); rel(ctx, '#3f6fb5', 5); ctx.beginPath(); ctx.arc(116, -150, 10, 0, 7); rel(ctx, '#c9a227', 3); ctx.restore();
  ctx.beginPath(); ctx.arc(110, -340, 14, 0, 7); ctx.fillStyle = '#fff2b0'; ctx.fill(); ctx.fillStyle = 'rgba(255,240,170,0.15)'; ctx.beginPath(); ctx.arc(110, -340, 90 + Math.sin(t * 4) * 6, 0, 7); ctx.fill();
  rr(ctx, -120, 0, 240, 24, 4); rel(ctx, '#9a8a7a', 3); ctx.restore(); }
function buzon(ctx, t, x, y, s, pela = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -10, -200, 20, 200, 4); rel(ctx, '#6b4a2e', 3);
  ctx.beginPath(); ctx.moveTo(-70, -200); ctx.lineTo(-70, -270); ctx.arc(0, -270, 70, Math.PI, 0); ctx.lineTo(70, -200); ctx.closePath(); rel(ctx, '#2f66b3', 5);
  ctx.fillStyle = '#c9c0b0'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.ellipse(-50 + hash(i) * 100, -300 + hash(i + 3) * 90, 12 + hash(i + 1) * 10, 7, hash(i) * 3, 0, 7); ctx.fill(); }
  rr(ctx, 70, -310, 12, 70, 3); rel(ctx, '#e74c3c', 2); texto(ctx, '14', 0, -230, 34, '#fff');
  for (let i = 0; i < 5; i++) { const d = ((t * 0.5 + i / 5) % 1) * pela; if (d <= 0) continue; ctx.save(); ctx.globalAlpha = 1 - d; ctx.translate(-40 + i * 22 + Math.sin(t * 3 + i) * 20 * d, -280 + d * 300); ctx.rotate(t * 3 + i); ctx.fillStyle = '#2f66b3'; ctx.fillRect(-8, -5, 16, 10); ctx.restore(); }
  ctx.restore(); }
const llave = (ctx) => { ctx.save(); ctx.rotate(-0.5); ctx.beginPath(); ctx.arc(0, -30, 18, 0, 7); ctx.lineWidth = 8; ctx.strokeStyle = '#d4a72c'; ctx.stroke(); ctx.fillStyle = '#d4a72c'; ctx.fillRect(-4, -12, 8, 50); ctx.fillRect(4, 22, 14, 6); ctx.fillRect(4, 32, 10, 6); ctx.restore(); };
function mirillaVista(ctx, t, k, ojo = 0) { // lo que se ve por la mirilla: ojo de pez
  ctx.fillStyle = '#000'; ctx.fillRect(0, 0, W, H); ctx.save(); ctx.beginPath(); ctx.arc(540, 1100, 430, 0, 7); ctx.clip();
  const g = ctx.createLinearGradient(0, 670, 0, 1530); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a3570'); ctx.fillStyle = g; ctx.fillRect(0, 600, W, 1000);
  ctx.save(); ctx.translate(540, 1100); ctx.scale(1 + k * 0.05, 1 + k * 0.05); estrellas(ctx, t, 40, 200);
  ctx.fillStyle = '#1c2348'; for (let i = 0; i < 3; i++) { ctx.fillRect(-420 + i * 300, 20, 220, 260); ctx.fillStyle = '#ffd98a'; ctx.fillRect(-380 + i * 300, 80, 50, 50); ctx.fillStyle = '#1c2348'; }
  ctx.fillStyle = '#20402a'; ctx.fillRect(-500, 260, 1000, 200); ctx.beginPath(); ctx.arc(260, -260, 50, 0, 7); ctx.fillStyle = '#f4efd8'; ctx.fill(); ctx.restore();
  if (ojo > 0) { ctx.save(); ctx.translate(540, 1100); ctx.globalAlpha = ojo; ctx.scale(1, Math.max(0.08, Math.abs(Math.cos(clamp((t % 2.5) - 2) * Math.PI)))); ctx.beginPath(); ctx.ellipse(0, 0, 400, 230, 0, 0, 7); ctx.fillStyle = '#f4efe2'; ctx.fill();
    ctx.beginPath(); ctx.arc(Math.sin(t * 2) * 30, 0, 150, 0, 7); ctx.fillStyle = '#5a3a1e'; ctx.fill(); ctx.beginPath(); ctx.arc(Math.sin(t * 2) * 30, 0, 70, 0, 7); ctx.fillStyle = '#111'; ctx.fill(); ctx.beginPath(); ctx.arc(40, -50, 26, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
  const v = ctx.createRadialGradient(540, 1100, 200, 540, 1100, 440); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.85)'); ctx.fillStyle = v; ctx.fillRect(0, 600, W, 1000); ctx.restore();
  ctx.strokeStyle = '#c9a227'; ctx.lineWidth = 30; ctx.beginPath(); ctx.arc(540, 1100, 445, 0, 7); ctx.stroke(); }

// ---------- gancho ----------
function gancho(ctx, t, k) {
  if (k < 0.55) { const kk = k / 0.55; desierto(ctx, t, cam(t, lerp(1, 1.12, kk), 540, 1250), { frente: () => {
      huellas(ctx, 100, 1700, 460, 1420, 8); puertaD(ctx, t, 600, 1440, 0.95, { abre: 0.05 + 0.05 * Math.sin(t * 2) });
      nino(ctx, t, 330, 1460, 0.8, { mood: 'sorpresa', mira: [0.8, -0.3], manoD: [lerp(140, 230, ease(kk)), -330] }); } });
    texto(ctx, 'UNLOCKED', 540, 760, 150, '#ffffff'); }
  else { const kk = (k - 0.55) / 0.45, ab = ease(ph(kk, 0.15, 0.9)); fondoPlano(ctx, '#f6a650', '#ffe7b0'); calor(ctx, t, 400, 1500); // primer plano: la mano gira el pomo, sale luz azul
    puertaD(ctx, t, 470, 1880, 2.6, { abre: ab * 0.35 });
    ctx.save(); ctx.translate(470 - 126 * 2.6 + 214 * 2.6 * Math.cos(ab * 0.35 * 1.35), 1880 - 270 * 2.6); ctx.rotate(-ab * 0.8); rr(ctx, -60, -40, 150, 90, 40); rel(ctx, '#f2c9a5', 5); rr(ctx, 60, -50, 200, 110, 20); rel(ctx, '#e2683c', 5); ctx.restore();
    for (let i = 0; i < 12; i++) { const d = ((t * 0.8 + hash(i)) % 1); ctx.fillStyle = `rgba(180,210,255,${(1 - d) * ab})`; ctx.fillRect(300 + hash(i + 2) * 500 + d * 200, 700 + hash(i + 5) * 900, 10, 4); }
    texto(ctx, 'NO HOUSE. NO WALLS.', 540, 380, 96, '#ffffff'); }
}

const PLANOS = {
  // 0 — "There's a door in the desert. It's unlocked."
  0: (ctx, a) => gancho(ctx, a.t, U(a)),
  // 1 — "Your sneakers sink in hot sand."
  1: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#f6a650', '#ffe7b0'); sol(ctx, t, 820, 380, 120); calor(ctx, t, 300, 1200); // zapatillas hundiéndose, arena que resbala
      const hunde = ease(k) * 120; ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W, 1300); ctx.clip();
      for (const [x, f] of [[360, 0], [700, 1]]) { const y = 1150 + hunde + Math.sin(t * 4 + f * 3) * 10; rr(ctx, x - 120, y - 120, 240, 120, 50); rel(ctx, '#f1ece4', 6); rr(ctx, x - 130, y - 20, 260, 30, 10); rel(ctx, '#e74c3c', 4); rr(ctx, x - 40, y - 340, 90, 240, 20); rel(ctx, '#3b4a6e', 5);
        ctx.strokeStyle = LN; ctx.lineWidth = 4; for (let j = 0; j < 3; j++) { ctx.beginPath(); ctx.moveTo(x - 40 + j * 24, y - 100); ctx.lineTo(x - 20 + j * 24, y - 80); ctx.stroke(); } } ctx.restore();
      ctx.fillStyle = '#f2c98a'; ctx.beginPath(); ctx.moveTo(0, 1300); for (let x = 0; x <= W; x += 40) ctx.lineTo(x, 1260 + Math.sin(x * 0.02 + t) * 10); ctx.lineTo(W, H); ctx.lineTo(0, H); ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 5; ctx.stroke();
      for (let i = 0; i < 30; i++) { const d = (t * 0.9 + hash(i)) % 1, x = 260 + hash(i + 1) * 560; ctx.fillStyle = '#d9a05a'; ctx.fillRect(x + Math.sin(i) * 40 * d, 1220 + d * 80, 7, 7); }
      texto(ctx, 'HOT SAND', 540, 1640, 140, '#c0392b'); }
    else { const k = (u - 0.5) / 0.5; desierto(ctx, t, cam(t, 1.05, 540, 1250), { frente: () => { // subes la duna secándote el sudor
        huellas(ctx, 60, 1780, 520, 1450, 10, k + 0.3); const x = lerp(380, 560, k);
        personaje(ctx, t, NINO, x, 1460, 0.82, { mood: 'esfuerzo', anda: t * 5, lado: 1, incl: 0.12, manoI: [-60, -540 + Math.sin(t * 5) * 20], manoD: [150, -280] });
        for (let i = 0; i < 3; i++) { const d = (t * 1.2 + i / 3) % 1; ctx.fillStyle = `rgba(120,190,255,${1 - d})`; ctx.beginPath(); ctx.ellipse(x - 60 + i * 50, 1460 - 0.82 * 420 + d * 160, 7, 11, 0, 0, 7); ctx.fill(); } } });
      texto(ctx, '110°F', 540, 760, 150, '#c0392b'); } },
  // 2 — "Wooden door. Brass knob. No walls. No house."
  2: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#f6a650', '#ffe7b0'); calor(ctx, t, 300, 1600); // detalle de la puerta con etiquetas
      puertaD(ctx, t, 540, 1700, 1.9, { mirilla: 1 });
      const e1 = back(ph(k, 0.1, 0.35)), e2 = back(ph(k, 0.45, 0.7)); ctx.save(); ctx.translate(260, 900); ctx.scale(e1, e1); rr(ctx, -130, -50, 260, 90, 20); rel(ctx, '#fff', 5); texto(ctx, 'WOOD', 0, 4, 54, '#7a4a26'); ctx.restore();
      ctx.save(); ctx.translate(840, 1300); ctx.scale(e2, e2); rr(ctx, -140, -50, 280, 90, 20); rel(ctx, '#fff', 5); texto(ctx, 'BRASS', 0, 4, 54, '#c9a227'); ctx.restore(); }
    else { const k = (u - 0.5) / 0.5; desierto(ctx, t, cam(t, 1.0, 540, 1250), { frente: () => { // rodeas la puerta: detrás, solo arena
        const an = k * Math.PI * 2, px = 560 + Math.cos(an) * 330, py = 1480 + Math.sin(an) * 50; const delante = Math.sin(an) > 0;
        if (!delante) nino(ctx, t, px, py, 0.72, { mood: 'sorpresa', anda: t * 6, lado: Math.cos(an) > 0 ? -1 : 1, mira: [0, -0.2], manoI: [-180, -300] });
        puertaD(ctx, t, 560, 1460, 0.9, {});
        if (delante) nino(ctx, t, px, py, 0.72, { mood: 'sorpresa', anda: t * 6, lado: Math.cos(an) > 0 ? -1 : 1, mira: [0, -0.2], manoI: [-180, -300] }); } });
      texto(ctx, 'NO WALLS. NO HOUSE.', 540, 760, 96, '#2a2230'); } },
  // 3 — "No footprints around it. Only yours."
  3: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#f2c98a', '#e8b878'); // vista desde arriba: arena lisa, solo tus huellas
      ctx.strokeStyle = 'rgba(180,120,60,0.35)'; ctx.lineWidth = 5; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(0, 200 + i * 110); for (let x = 0; x <= W; x += 60) ctx.quadraticCurveTo(x + 30, 180 + i * 110 + Math.sin(x + i) * 14, x + 60, 200 + i * 110); ctx.stroke(); }
      rr(ctx, 380, 860, 320, 60, 6); rel(ctx, '#7a4a26', 5); rr(ctx, 400, 872, 280, 36, 4); rel(ctx, '#a8683a', 3); ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(380, 920, 320, 30);
      huellas(ctx, 540, 1700, 540, 980, 12, ease(k)); ctx.save(); ctx.strokeStyle = '#c0392b'; ctx.lineWidth = 8; ctx.setLineDash([20, 16]); ctx.beginPath(); ctx.arc(540, 890, 300 * ease(ph(k, 0.3, 0.7)), 0, 7); ctx.stroke(); ctx.restore();
      lagartija(ctx, t, lerp(1100, 200, (t * 0.25) % 1), 600, 0.9, -1); texto(ctx, 'ONLY YOURS', 540, 1640, 130, '#c0392b'); }
    else { const k = (u - 0.5) / 0.5; desierto(ctx, t, cam(t, 1.15, 560, 1400), { rodadora: false, frente: () => { // te agachas y barres la arena: nada debajo
        puertaD(ctx, t, 700, 1450, 0.9, {}); const barre = Math.sin(t * 8) * 60;
        personaje(ctx, t, NINO, 380, 1520, 0.8, { mood: 'neutral', sentado: 1, mira: [0.3, 0.7], manoD: [160 + barre, -120], manoI: [-60, -260] });
        for (let i = 0; i < 10; i++) { const d = (t * 1.5 + hash(i)) % 1; ctx.fillStyle = '#d9a05a'; ctx.fillRect(520 + barre + d * 120 * (hash(i + 3) - 0.3), 1500 - Math.sin(d * 3) * 60, 7, 7); }
        lagartija(ctx, t, lerp(820, 1200, (t * 0.4) % 1), 1520, 0.7, 1); } });
      texto(ctx, 'NO TRACKS', 540, 760, 140, '#2a2230'); } },
  // 4 — "The knob is ice cold."
  4: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, toca = ease(ph(k, 0.1, 0.4)), es = ph(k, 0.35, 1); fondoPlano(ctx, '#a8683a', '#8a5430'); // el dedo toca y la escarcha se extiende
      ctx.save(); ctx.translate(12, 2720); ctx.scale(6, 6); puertaD(ctx, t, 0, 0, 1, { escarcha: es }); ctx.restore();
      ctx.save(); ctx.translate(lerp(1150, 690, toca), 1100); rr(ctx, -40, -40, 260, 90, 40); rel(ctx, '#f2c9a5', 5); rr(ctx, 200, -60, 300, 130, 20); rel(ctx, '#e2683c', 5); ctx.restore();
      for (let i = 0; i < 6; i++) { const d = (t * 0.5 + i / 6) % 1; ctx.globalAlpha = (1 - d) * es; ctx.beginPath(); ctx.arc(520 + Math.sin(i + t) * 60, 1260 + d * 250, 30 + d * 40, 0, 7); ctx.fillStyle = '#eaf6ff'; ctx.fill(); } ctx.globalAlpha = 1;
      texto(ctx, 'ICE COLD', 540, 1700, 150, '#bfe6ff'); }
    else { const k = (u - 0.5) / 0.5; desierto(ctx, t, cam(t, 1.1, 540, 1300), { frente: () => { // retiras la mano y te la sacudes; el pomo humea frío
        puertaD(ctx, t, 640, 1460, 0.95, { escarcha: 1 });
        nino(ctx, t, 340, 1470, 0.82, { mood: 'miedo', mira: [0.7, -0.2], manoD: [140 + Math.sin(t * 18) * 40, -420 + Math.cos(t * 18) * 30], manoI: [-140, -300] });
        for (let i = 0; i < 5; i++) { const d = (t * 0.6 + i / 5) % 1; ctx.globalAlpha = 1 - d; ctx.beginPath(); ctx.arc(640 - 0.95 * 126 + 0.95 * 214 + Math.sin(t + i) * 20, 1460 - 0.95 * 270 + d * 200, 14 + d * 30, 0, 7); ctx.fillStyle = '#eaf6ff'; ctx.fill(); } ctx.globalAlpha = 1; } });
      texto(ctx, 'FROZEN', 540, 760, 150, '#bfe6ff'); } },
  // 5 — "In a hundred-ten-degree desert."
  5: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, sube = ease(ph(k, 0, 0.7)); fondoPlano(ctx, '#f6a650', '#ffd9a0'); sol(ctx, t, 820, 420, 140); calor(ctx, t, 400, 1700); // termómetro a reventar
      ctx.save(); ctx.translate(420, 1150); rr(ctx, -60, -620, 120, 680, 60); rel(ctx, '#f4efe2', 6); ctx.beginPath(); ctx.arc(0, 90, 100, 0, 7); rel(ctx, '#e74c3c', 6); rr(ctx, -26, lerp(-60, -560, sube), 52, lerp(60, 560, sube) + 60, 26); ctx.fillStyle = '#e74c3c'; ctx.fill();
      for (let i = 0; i < 8; i++) { ctx.fillStyle = LN; ctx.fillRect(60, -560 + i * 70, 30, 6); } if (k > 0.7) for (let i = 0; i < 6; i++) { const d = ((t * 2 + i / 6) % 1); ctx.fillStyle = '#e74c3c'; ctx.beginPath(); ctx.arc(Math.cos(i) * 80 * d, -600 - d * 120, 10, 0, 7); ctx.fill(); } ctx.restore();
      texto(ctx, Math.round(lerp(70, 110, sube)) + '°F', 760, 1150, 150, '#c0392b'); }
    else { const k = (u - 0.5) / 0.5; desierto(ctx, t, cam(t, 1.08, 560, 1300), { frente: () => { // la puerta gotea carámbanos que se evaporan; tú sudando
        puertaD(ctx, t, 600, 1460, 0.95, { escarcha: 1 });
        for (let i = 0; i < 6; i++) { const x = 600 - 120 + i * 48; ctx.fillStyle = '#d8f0ff'; ctx.beginPath(); ctx.moveTo(x - 12, 1460 - 0.95 * 536); ctx.lineTo(x + 12, 1460 - 0.95 * 536); ctx.lineTo(x, 1460 - 0.95 * 536 + 40 + hash(i) * 40); ctx.fill();
          const d = (t * 0.8 + hash(i)) % 1; ctx.beginPath(); ctx.ellipse(x, 1460 - 0.95 * 500 + d * 500, 6, 9, 0, 0, 7); ctx.fill(); if (d > 0.9) { ctx.fillStyle = 'rgba(255,255,255,0.6)'; ctx.beginPath(); ctx.arc(x, 1460, 20, 0, 7); ctx.fill(); } }
        personaje(ctx, t, NINO, 280, 1480, 0.8, { mood: 'sorpresa', mira: [0.8, -0.3], manoI: [-60, -540 + Math.sin(t * 6) * 20], manoD: [180, -260], incl: -0.05 }); } });
      texto(ctx, 'IN THE DESERT', 540, 760, 120, '#c0392b'); } },
  // 6 — "There's a peephole."
  6: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#a8683a', '#8a5430'); // zoom a la mirilla brillando
      const z = lerp(4, 9, ease(k)); ctx.save(); ctx.translate(540 - 0 * z, 1100 + 400 * z - 0); ctx.scale(z, z); ctx.translate(0, 0); puertaD(ctx, t, 0, 0, 1, { mirilla: 1 }); ctx.restore();
      const gl = Math.abs(Math.sin(t * 3)); ctx.strokeStyle = `rgba(255,255,255,${gl})`; ctx.lineWidth = 6; for (let i = 0; i < 4; i++) { const an = i * Math.PI / 2 + t; ctx.beginPath(); ctx.moveTo(540 + Math.cos(an) * 90, 1100 + Math.sin(an) * 90); ctx.lineTo(540 + Math.cos(an) * 150, 1100 + Math.sin(an) * 150); ctx.stroke(); }
      texto(ctx, 'PEEPHOLE', 540, 760, 150, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5; desierto(ctx, t, cam(t, lerp(1.1, 1.3, k), 560, 1150), { frente: () => { // de puntillas, acercas el ojo
        puertaD(ctx, t, 640, 1460, 0.95, { mirilla: 1 });
        personaje(ctx, t, NINO, lerp(420, 500, ease(k)), 1470, 0.82, { mood: 'neutral', salto: 20 + Math.sin(t * 3) * 6, incl: 0.15, mira: [0.9, -0.4], manoD: [160, -420], manoI: [120, -520] }); } });
      texto(ctx, 'LOOK…', 540, 760, 140, '#2a2230'); } },
  // 7 — "You look. It's night on the other side."
  7: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; mirillaVista(ctx, t, k, 0); texto(ctx, 'NIGHT', 540, 480, 160, '#bfd8ff'); texto(ctx, 'ON THE OTHER SIDE', 540, 1680, 84, '#bfd8ff'); }
    else { const k = (u - 0.5) / 0.5; desierto(ctx, t, cam(t, 1.05, 560, 1300), { frente: () => { // retrocedes: bajo la puerta asoma luz de luna y fresco
        puertaD(ctx, t, 640, 1460, 0.95, {}); ctx.fillStyle = `rgba(140,180,255,${0.4 + 0.2 * Math.sin(t * 3)})`; ctx.beginPath(); ctx.moveTo(520, 1460); ctx.lineTo(760, 1460); ctx.lineTo(820, 1520); ctx.lineTo(470, 1520); ctx.fill();
        personaje(ctx, t, NINO, lerp(470, 330, ease(ph(k, 0, 0.4))), 1480, 0.82, { mood: 'miedo', mira: [0.8, -0.2], manoI: [-60, -480], manoD: [80, -480], incl: -0.15 }); } });
      texto(ctx, 'NOON HERE. NIGHT THERE.', 540, 760, 86, '#2a2230'); } },
  // 8 — "Someone is looking back."
  8: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; mirillaVista(ctx, t, 0.5, ease(ph(k, 0.15, 0.5))); texto(ctx, 'SOMEONE', 540, 480, 160, '#ff4a5a'); }
    else { const k = (u - 0.5) / 0.5, cae = ease(ph(k, 0.05, 0.35)); desierto(ctx, t, cam(t, 1.05, 560, 1300, k < 0.3 ? 6 : 0), { frente: () => { // caes de culo en la arena
        puertaD(ctx, t, 660, 1460, 0.95, { ojo: 1 });
        personaje(ctx, t, NINO, lerp(440, 320, cae), 1500, 0.8, { mood: 'miedo', sentado: cae, mira: [0.8, -0.4], manoI: [-180, -120], manoD: [160, -440], incl: -0.2 * cae });
        if (cae > 0.5) for (let i = 0; i < 12; i++) { const d = clamp((k - 0.2) * 3); ctx.fillStyle = '#d9a05a'; ctx.fillRect(320 + Math.cos(i) * 140 * d, 1500 - Math.sin(i * 0.5 + 0.2) * 100 * d + d * d * 80, 8, 8); } } });
      texto(ctx, 'LOOKING BACK', 540, 760, 120, '#ff4a5a'); } },
  // 9 — "You should run. You turn the knob."
  9: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, para = ph(k, 0.55, 0.8); desierto(ctx, t, cam(t, 1.0, 540, 1250), { frente: () => { // echas a correr… y te paras
        puertaD(ctx, t, 760, 1450, 0.85, {}); const x = lerp(560, 260, ease(ph(k, 0, 0.6)));
        personaje(ctx, t, NINO, x, 1480, 0.8, { mood: para > 0.5 ? 'neutral' : 'miedo', anda: para < 1 ? t * 12 : null, lado: para > 0.5 ? 1 : -1, mira: [para > 0.5 ? 0.8 : -0.6, -0.2], manoI: [-160, -300], manoD: [160, -300] });
        for (let i = 0; i < 6; i++) { const d = (t * 2 + i / 6) % 1; ctx.globalAlpha = (1 - d) * (1 - para); ctx.beginPath(); ctx.arc(x + 80 + d * 120, 1470 - d * 40, 18 + d * 20, 0, 7); ctx.fillStyle = '#e8c27a'; ctx.fill(); } ctx.globalAlpha = 1; } });
      texto(ctx, 'RUN.', 540, 760, 160, '#c0392b'); }
    else { const k = (u - 0.5) / 0.5, ab = ease(ph(k, 0.25, 0.9)); desierto(ctx, t, cam(t, lerp(1.05, 1.2, k), 580, 1250), { frente: () => { // giras el pomo: se abre a la noche, el viento frío arrastra arena
        puertaD(ctx, t, 640, 1460, 0.95, { abre: ab });
        personaje(ctx, t, NINO, 380, 1480, 0.82, { mood: 'esfuerzo', mira: [0.8, -0.2], manoD: [220, -300 - ab * 20], manoI: [-140, -300], incl: 0.08 });
        for (let i = 0; i < 20; i++) { const d = (t * 1.3 + hash(i)) % 1; ctx.fillStyle = `rgba(200,220,255,${ab * (1 - d)})`; ctx.fillRect(560 - d * 500, 1000 + hash(i + 7) * 450, 30, 4); } } });
      texto(ctx, 'YOU OPEN IT', 540, 760, 120, '#2a2230'); } },
  // 10 — "Cold air. Crickets. Behind you, the door is gone."
  10: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; barrio(ctx, t, cam(t, 1.02, 540, 1250), { frente: () => { // cruzas: aliento de vaho, grillos en la hierba
        puertaD(ctx, t, 760, 1470, 0.85, { abre: 1 }); const x = lerp(720, 480, ease(ph(k, 0, 0.6)));
        personaje(ctx, t, NINO, x, 1480, 0.82, { mood: 'sorpresa', anda: k < 0.6 ? t * 6 : null, lado: -1, mira: [-0.3, -0.5], manoI: [-80, -300], manoD: [80, -300] });
        for (let i = 0; i < 3; i++) { const d = (t * 0.8 + i / 3) % 1; ctx.globalAlpha = 1 - d; ctx.beginPath(); ctx.arc(x - 100 - d * 80, 1480 - 0.82 * 400 - d * 40, 16 + d * 24, 0, 7); ctx.fillStyle = '#eaf2ff'; ctx.fill(); } ctx.globalAlpha = 1; } });
      texto(ctx, 'COLD AIR', 540, 760, 140, '#bfd8ff'); }
    else { const k = (u - 0.5) / 0.5, va = ease(ph(k, 0.15, 0.75)); barrio(ctx, t, cam(t, 1.05, 540, 1250), { frente: () => { // te giras: la puerta se deshace en arena
        puertaD(ctx, t, 760, 1470, 0.85, { desaparece: va });
        personaje(ctx, t, NINO, 420, 1480, 0.82, { mood: 'miedo', lado: 1, mira: [0.8, -0.3], manoD: [200, -380], manoI: [-140, -300] }); } });
      texto(ctx, va > 0.6 ? 'GONE' : 'BEHIND YOU…', 540, 760, 140, '#ff4a5a'); } },
  // 11 — "Your house. Same blue mailbox. Peeling paint."
  11: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; barrio(ctx, t, cam(t, lerp(1, 1.1, k), 540, 1250), { farola: false, frente: () => { // tu casa, de noche
        casaNoche(ctx, t, 560, 1310, 0.9); buzon(ctx, t, 220, 1480, 0.9, 0.3);
        personaje(ctx, t, NINO, lerp(1000, 760, ease(ph(k, 0, 0.7))), 1490, 0.75, { mood: 'sorpresa', anda: k < 0.7 ? t * 6 : null, lado: -1, mira: [-0.6, -0.4], manoI: [-80, -300] }); } });
      texto(ctx, 'YOUR HOUSE', 540, 760, 140, '#ffd98a'); }
    else { const k = (u - 0.5) / 0.5; barrio(ctx, t, cam(t, 1.3, 400, 1250), { farola: false, frente: () => { // tocas el buzón: la pintura se cae a escamas
        buzon(ctx, t, 360, 1480, 1.3, 1);
        personaje(ctx, t, NINO, 680, 1500, 0.85, { mood: 'triste', mira: [-0.7, 0], manoI: [-200 + Math.sin(t * 2) * 20, -330] }); cicatriz(ctx, 680, 1500, 0.85); } });
      texto(ctx, 'SAME MAILBOX', 540, 760, 120, '#bfd8ff'); } },
  // 12 — "An old man opens it. Your eyes. Your scar."
  12: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, ab = ease(ph(k, 0.1, 0.6)); barrio(ctx, t, cam(t, lerp(1.25, 1.4, k), 560, 1150), { farola: false, frente: () => { // la puerta se abre: un anciano a contraluz
        casaNoche(ctx, t, 560, 1310, 0.9, ab); if (ab > 0.3) viejo(ctx, t, 560, 1300, 0.55, { mood: 'neutral', mira: [0, 0.2], manoD: [140, -300] });
        personaje(ctx, t, NINO, 820, 1490, 0.75, { mood: 'miedo', mira: [-0.7, -0.4], manoI: [-80, -320], incl: -0.05 }); } });
      texto(ctx, 'AN OLD MAN', 540, 760, 140, '#ffd98a'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#1c2348', '#0a1030'); // cara a cara: mismos ojos, misma cicatriz
      ctx.fillStyle = 'rgba(255,230,160,0.25)'; ctx.fillRect(540, 0, 540, H);
      viejo(ctx, t, 780, 1900, 1.55, { mood: 'neutral', mira: [-0.6, 0.1], incl: 0 }); cicatriz(ctx, 780, 1900, 1.55);
      nino(ctx, t, 300, 1900, 1.45, { mood: 'miedo', mira: [0.6, -0.1] });
      const p = ease(ph(k, 0.2, 0.6)); ctx.strokeStyle = '#ff4a5a'; ctx.lineWidth = 8; ctx.setLineDash([18, 14]); ctx.beginPath(); ctx.arc(300 - 62 * 1.45, 1900 - 360 * 1.45, 60 * p, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(780 - 62 * 1.55, 1900 - 360 * 1.55, 60 * p, 0, 7); ctx.stroke(); ctx.setLineDash([]);
      texto(ctx, k < 0.4 ? 'YOUR EYES' : 'YOUR SCAR', 540, 760, 140, '#ff4a5a'); } },
  // 13 — "\"Took you long enough.\" He drops a key in your hand."
  13: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; barrio(ctx, t, cam(t, 1.2, 560, 1250), { farola: false, frente: () => { // sonríe y te tiende algo
        casaNoche(ctx, t, 560, 1310, 0.9, 1); viejo(ctx, t, 480, 1490, 0.8, { mood: 'feliz', mira: [0.6, 0.1], sostieneD: llave, manoD: [lerp(80, 220, ease(k)), -320] });
        nino(ctx, t, 820, 1490, 0.75, { mood: 'sorpresa', mira: [-0.7, -0.2], manoI: [-140, -280] }); } });
      texto(ctx, '“TOOK YOU LONG ENOUGH”', 540, 760, 80, '#ffd98a'); }
    else { const k = (u - 0.5) / 0.5, cae = ease(ph(k, 0.1, 0.55)); fondoPlano(ctx, '#1c2348', '#0a1030'); // la llave cae en tu palma, a cámara lenta
      ctx.save(); ctx.translate(560, 1400); rr(ctx, -200, -40, 400, 160, 70); rel(ctx, '#f2c9a5', 6); for (let i = 0; i < 4; i++) { rr(ctx, -170 + i * 90, -110, 70, 110, 30); rel(ctx, '#f2c9a5', 5); } rr(ctx, 160, 20, 300, 140, 20); rel(ctx, '#e2683c', 6); ctx.restore();
      ctx.save(); ctx.translate(lerp(520, 560, cae), lerp(500, 1300, cae) + (cae >= 1 ? Math.abs(Math.sin(t * 10)) * 8 * (1 - ph(k, 0.55, 0.8)) : 0)); ctx.rotate(lerp(-2, 0.2, cae)); ctx.scale(3, 3); llave(ctx); ctx.restore();
      if (cae >= 1) { const gl = Math.abs(Math.sin(t * 4)); ctx.strokeStyle = `rgba(255,240,170,${gl})`; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { const an = i * 1.05; ctx.beginPath(); ctx.moveTo(560 + Math.cos(an) * 120, 1260 + Math.sin(an) * 120); ctx.lineTo(560 + Math.cos(an) * 170, 1260 + Math.sin(an) * 170); ctx.stroke(); } }
      texto(ctx, 'THE KEY', 540, 760, 150, '#ffd93d'); } },
  // 14 — bucle: "And somewhere, waiting for the next kid,…" → plano 0 (k=0)
  14: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, sube = ease(ph(k, 0.1, 0.8)); desierto(ctx, t, cam(t, lerp(1.15, 1.0, k), 560, 1300), { alba: true, frente: () => { // al alba, la puerta sale de la arena
        ctx.save(); ctx.beginPath(); ctx.rect(-600, -600, 2300, 2060); ctx.clip(); puertaD(ctx, t, 600, 1460 + (1 - sube) * 560, 0.95, {}); ctx.restore();
        for (let i = 0; i < 16; i++) { const d = (t * 1.5 + hash(i)) % 1; ctx.globalAlpha = (1 - d) * (1 - sube * 0.7); ctx.fillStyle = '#e8c27a'; ctx.fillRect(460 + hash(i + 2) * 280, 1460 - d * 140, 8, 8); } ctx.globalAlpha = 1;
        lagartija(ctx, t, 300, 1560, 0.8, 1); } });
      texto(ctx, 'THE NEXT KID…', 540, 760, 130, '#ffffff'); }
    else gancho(ctx, a.t, 0); },
};
const _p0 = PLANOS[0];
PLANOS[0] = (ctx, a, K) => (a.params && a.params.bucle ? PLANOS[14](ctx, a, K) : _p0(ctx, a, K));
export default PLANOS;
