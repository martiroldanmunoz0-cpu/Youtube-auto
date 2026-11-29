// Portada provisional del largo «What If Your CRUSH Could Feel Everything You Do?!» (se moverá al largo-N-01.mjs).
import { P, vineta, tinte, corazon, rr, volumen, hash } from '../../lib/papel_ancho.mjs';

const PT = (ctx, s, x, y, size, col, rot = -0.04) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Anton`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#0d0a14'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
const PGLOW = (ctx, fn, col = 'rgba(255,255,255,0.95)', blur = 45) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur; fn(); ctx.restore(); fn(); };

export const YOU = { skin: '#f2cfae', hair: 'punta', hairCol: '#b0552a', ropa: '#2f5fd0', pants: '#3a3f5a', shoes: '#2a2a3a' };
export const CRUSH = { skin: '#f6d8c4', hair: 'corto', mujer: true, hairCol: '#5b2a86', ropa: '#7a3cc0', pants: '#3a2a4a', shoes: '#2a1a2a' };

// melena larga por detrás (cabeza en hx,hy con radio r)
export function melena(ctx, hx, hy, r, col, lado = 1) { ctx.save(); ctx.beginPath(); ctx.moveTo(hx - r * 1.05, hy - r * 0.2);
  ctx.bezierCurveTo(hx - r * 1.35, hy + r * 1.4, hx - r * 1.1 * lado, hy + r * 2.6, hx - r * 0.5, hy + r * 2.9);
  ctx.lineTo(hx + r * 0.6, hy + r * 2.8); ctx.bezierCurveTo(hx + r * 1.3, hy + r * 2.4, hx + r * 1.35, hy + r * 1.2, hx + r * 1.05, hy - r * 0.2);
  ctx.bezierCurveTo(hx + r, hy - r * 1.3, hx - r, hy - r * 1.3, hx - r * 1.05, hy - r * 0.2); ctx.closePath();
  const g = ctx.createLinearGradient(hx, hy - r, hx, hy + r * 3); g.addColorStop(0, col); g.addColorStop(1, '#2a1048'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#1a0a24'; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,200,255,0.35)'; ctx.lineWidth = 8; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(hx - r * 0.7 + i * r * 0.45, hy + r * 0.3); ctx.quadraticCurveTo(hx - r * 0.9 + i * r * 0.5, hy + r * 1.6, hx - r * 0.6 + i * r * 0.45, hy + r * 2.5); ctx.stroke(); } ctx.restore(); }
// rubor fuerte con rayitas (estilo anime)
export function rubor(ctx, x, y, r, k = 1) { ctx.save(); ctx.globalAlpha = k; for (const sx of [-1, 1]) { const g = ctx.createRadialGradient(x + sx * r * 0.55, y + r * 0.32, 2, x + sx * r * 0.55, y + r * 0.32, r * 0.32); g.addColorStop(0, 'rgba(255,70,110,0.85)'); g.addColorStop(1, 'rgba(255,70,110,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x + sx * r * 0.55, y + r * 0.32, r * 0.34, r * 0.2, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(200,30,70,0.8)'; ctx.lineWidth = r * 0.03; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const bx = x + sx * r * 0.55 + (i - 1) * r * 0.12; ctx.beginPath(); ctx.moveTo(bx + r * 0.04, y + r * 0.24); ctx.lineTo(bx - r * 0.04, y + r * 0.4); ctx.stroke(); } } ctx.restore(); }
export const gota = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(28, 0, 0, 22); ctx.quadraticCurveTo(-28, 0, 0, -40); ctx.fillStyle = '#9fe0ff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1a3a5a'; ctx.stroke(); ctx.restore(); };

export function portada(ctx) { const t = 0.6;
  // cuarto de noche en tonos rosa/morado
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#3a1a6a'); g.addColorStop(0.6, '#8a3a9a'); g.addColorStop(1, '#ff7aa8'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  // ventana con ciudad
  rr(ctx, 1400, 60, 460, 380, 20); ctx.fillStyle = '#1a1040'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = '#f4e4ff'; ctx.stroke();
  for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(255,${200 + (i % 3) * 20},120,${0.5 + hash(i) * 0.5})`; ctx.fillRect(1420 + hash(i + 1) * 420, 270 + hash(i + 7) * 150, 10, 14); }
  ctx.beginPath(); ctx.arc(1760, 150, 46, 0, 7); ctx.fillStyle = '#fff4d0'; ctx.fill();
  ctx.fillStyle = '#f4e4ff'; ctx.fillRect(1622, 60, 14, 380); ctx.fillRect(1400, 242, 460, 14);
  // guirnalda de lucecitas
  ctx.strokeStyle = '#2a1030'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 60); ctx.quadraticCurveTo(500, 200, 1000, 70); ctx.quadraticCurveTo(1200, 130, 1340, 90); ctx.stroke();
  for (let i = 0; i < 14; i++) { const u = i / 13, x = u * 1340, y = u < 0.75 ? 60 + Math.sin(u / 0.75 * Math.PI) * 95 : 80; ctx.save(); ctx.shadowColor = '#ffd25a'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(x, y + 14, 12, 0, 7); ctx.fillStyle = i % 2 ? '#ffe27a' : '#ff9ac8'; ctx.fill(); ctx.restore(); }
  // bokeh de corazones
  for (let i = 0; i < 14; i++) { ctx.save(); ctx.globalAlpha = 0.18 + hash(i + 3) * 0.2; corazon(ctx, hash(i + 11) * 1920, 200 + hash(i + 21) * 800, 0.4 + hash(i) * 0.6, '#ffb0d8'); ctx.restore(); }
  // brillo rosa detrás de las dos caras
  const rg = ctx.createRadialGradient(960, 560, 50, 960, 560, 800); rg.addColorStop(0, 'rgba(255,180,220,0.75)'); rg.addColorStop(1, 'rgba(255,180,220,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, 1920, 1080);
  // ELLA (derecha), inclinada hacia ti, mano en la mejilla: siente lo que tú tocas
  const sE = 1.6, xE = 1260, yE = 1330; const hxE = xE + Math.sin(-0.18) * 380 * sE, hyE = yE - Math.cos(0.18) * 380 * sE;
  melena(ctx, hxE + 10, hyE, 124 * sE, CRUSH.hairCol);
  PGLOW(ctx, () => P(ctx, t, CRUSH, xE, yE, sE, { mood: 'feliz', incl: -0.2, cabeza: -0.18, mira: [-0.8, 0.1], manoI: [-150, -330], manoD: [40, -170] }), 'rgba(255,200,240,0.9)', 50);
  rubor(ctx, hxE + 20, hyE + 30, 124 * sE, 1); PGLOW(ctx, () => { ctx.save(); ctx.translate(hxE + 120, hyE - 150); ctx.rotate(0.5); rr(ctx, -50, -16, 100, 32, 14); volumen(ctx, '#ff6aa8', -50, -16, 100, 32, 3); ctx.restore(); }, 'rgba(255,255,255,0.8)', 15);
  // TÚ (izquierda), pegado a ella, rojo como un tomate y sudando, tocándote la mejilla
  const sT = 1.65, xT = 590, yT = 1350; const hxT = xT + Math.sin(0.08) * 380 * sT, hyT = yT - 380 * sT;
  PGLOW(ctx, () => P(ctx, t, YOU, xT, yT, sT, { mood: 'sorpresa', incl: 0.08, cabeza: 0.1, mira: [0.7, -0.1], manoD: [150, -230], manoI: [-150, -200] }), 'rgba(255,255,255,0.95)', 50);
  rubor(ctx, hxT, hyT, 124 * sT, 1); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.85 - i * 0.2; ctx.beginPath(); ctx.arc(hxT + sx * (124 * sT + 30 + i * 40), hyT - 40 - i * 60, 26 + i * 12, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); } gota(ctx, hxT - 250, hyT - 150, 1.6); gota(ctx, hxT - 300, hyT - 20, 1.1);
  // corazón grande entre los dos con el hilo que os une
  for (let i = 1; i < 5; i++) PGLOW(ctx, () => corazon(ctx, 935 + Math.cos(i * 1.7) * 25, 700 - i * 60, 0.3 + i * 0.06, '#ff4a8a'), 'rgba(255,60,120,0.9)', 25);
  PGLOW(ctx, () => corazon(ctx, 950, 370, 1.1, '#ff2a6a'), 'rgba(255,60,120,0.9)', 50);
  // texto
  PT(ctx, 'YOUR CRUSH', 60, 200, 170, '#ffffff'); PT(ctx, 'FEELS IT ALL', 60, 390, 170, '#ffd93d');
  vineta(ctx, 0.35, '40,0,40'); }
