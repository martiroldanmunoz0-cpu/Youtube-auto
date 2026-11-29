// largo-41-01 — "What If Your CRUSH Could Feel Everything You Do?!"
// 171 planos horizontales (export «ancho») en estilo papel. Universidad (college), personajes genéricos.
// Reparto fijo de la portada aprobada: TÚ (pelo naranja en punta, sudadera azul) y MAYA (melena morada, sudadera morada).
import {
  AW, AH, P, cam, capa, U, F, vineta, tinte, humo, papelFondo, tarjeta, etiqueta, flecha, rodea, tachon, sello, barra, corazon, relojArena,
  cerebro, bombilla, lupa, fuego, rr, volumen, texto, lerp, ease, back, ph, clamp, hash, tono,
} from '../../lib/papel_ancho.mjs';
import { bocadillo } from '../../lib/papel2.mjs';
import { signo, impacto, salpica, rayo } from '../../lib/papel.mjs';
import { SET } from '../../lib/sets.mjs';
import '../../lib/sets_mundo.mjs';

// ---------- reparto ----------
export const YOU = { skin: '#f2cfae', hair: 'punta', hairCol: '#b0552a', ropa: '#2f5fd0', pants: '#3a3f5a', shoes: '#2a2a3a' };
export const CRUSH = { skin: '#f6d8c4', hair: 'corto', mujer: true, hairCol: '#5b2a86', ropa: '#7a3cc0', pants: '#3a2a4a', shoes: '#2a1a2a' };
const JAKE = { skin: '#c8946a', hair: 'corto', hairCol: '#2a1e18', ropa: '#3f9a5a', pants: '#3a3a4a', shoes: '#2a2a2a' };
const PRIYA = { skin: '#d8a880', hair: 'mono', mujer: true, hairCol: '#1a1414', ropa: '#e8a040', pants: '#3a3a5a', shoes: '#2a2a3a' };
const PROFE = { skin: '#eec6a2', hair: 'corto', hairCol: '#9a9690', ropa: '#6a5a4a', traje: true, corbata: '#7a2a2a', camisa: '#f4f0e6', gafas: true, pants: '#4a4038', shoes: '#2a2018', bigote: true, bigoteCol: '#9a9690' };
const COACH = { skin: '#8a5a3a', hair: 'corto', hairCol: '#1a1414', ropa: '#2f7a4a', pants: '#2a3a2a', shoes: '#1a1a1a', barba: '#1a1414', sombrero: 'gorra' };
const MAMA = { skin: '#f2d2b4', hair: 'mono', mujer: true, hairCol: '#8a4a2a', ropa: '#c85a5a', pants: '#4a3a4a', shoes: '#2a1a1a' };
const ALUMNOS = [
  { skin: '#f0c8a4', hair: 'corto', hairCol: '#3a2a1a', ropa: '#c84a4a', pants: '#3a3a4a', shoes: '#2a2a2a' },
  { skin: '#8a5a3a', hair: 'mono', mujer: true, hairCol: '#1a1414', ropa: '#4aa0a0', pants: '#2a3a4a', shoes: '#2a2a2a' },
  { skin: '#e8bc96', hair: 'punta', hairCol: '#e0c070', ropa: '#e8b040', pants: '#4a4a5a', shoes: '#2a2a2a' },
  { skin: '#f6d8c4', hair: 'corto', mujer: true, hairCol: '#c87a3a', ropa: '#5a7ad0', pants: '#3a3a4a', shoes: '#2a2a2a' },
  { skin: '#c8946a', hair: 'corto', hairCol: '#2a1e18', ropa: '#8a5ab0', pants: '#3a3a3a', shoes: '#2a2a2a', gafas: true },
  { skin: '#f2cfae', hair: 'mono', mujer: true, hairCol: '#e8d080', ropa: '#e87aa0', pants: '#4a3a4a', shoes: '#2a2a2a' },
  { skin: '#a8724a', hair: 'corto', hairCol: '#1a1414', ropa: '#6a8a4a', pants: '#3a3a4a', shoes: '#2a2a2a', barba: '#1a1414' },
];

// ---------- piezas de la portada ----------
const PT = (ctx, s, x, y, size, col, rot = -0.04) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Anton`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#0d0a14'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
const PGLOW = (ctx, fn, col = 'rgba(255,255,255,0.95)', blur = 45) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur; fn(); ctx.restore(); fn(); };
export function melena(ctx, hx, hy, r, col, lado = 1) { ctx.save(); ctx.beginPath(); ctx.moveTo(hx - r * 1.05, hy - r * 0.2);
  ctx.bezierCurveTo(hx - r * 1.35, hy + r * 1.4, hx - r * 1.1 * lado, hy + r * 2.6, hx - r * 0.5, hy + r * 2.9);
  ctx.lineTo(hx + r * 0.6, hy + r * 2.8); ctx.bezierCurveTo(hx + r * 1.3, hy + r * 2.4, hx + r * 1.35, hy + r * 1.2, hx + r * 1.05, hy - r * 0.2);
  ctx.bezierCurveTo(hx + r, hy - r * 1.3, hx - r, hy - r * 1.3, hx - r * 1.05, hy - r * 0.2); ctx.closePath();
  const g = ctx.createLinearGradient(hx, hy - r, hx, hy + r * 3); g.addColorStop(0, col); g.addColorStop(1, '#2a1048'); ctx.fillStyle = g; ctx.fill(); ctx.lineWidth = 6; ctx.strokeStyle = '#1a0a24'; ctx.stroke();
  ctx.strokeStyle = 'rgba(255,200,255,0.35)'; ctx.lineWidth = 8; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(hx - r * 0.7 + i * r * 0.45, hy + r * 0.3); ctx.quadraticCurveTo(hx - r * 0.9 + i * r * 0.5, hy + r * 1.6, hx - r * 0.6 + i * r * 0.45, hy + r * 2.5); ctx.stroke(); } ctx.restore(); }
export function rubor(ctx, x, y, r, k = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); for (const sx of [-1, 1]) { const g = ctx.createRadialGradient(x + sx * r * 0.55, y + r * 0.32, 2, x + sx * r * 0.55, y + r * 0.32, r * 0.32); g.addColorStop(0, 'rgba(255,70,110,0.85)'); g.addColorStop(1, 'rgba(255,70,110,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x + sx * r * 0.55, y + r * 0.32, r * 0.34, r * 0.2, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(200,30,70,0.8)'; ctx.lineWidth = r * 0.03; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const bx = x + sx * r * 0.55 + (i - 1) * r * 0.12; ctx.beginPath(); ctx.moveTo(bx + r * 0.04, y + r * 0.24); ctx.lineTo(bx - r * 0.04, y + r * 0.4); ctx.stroke(); } } ctx.restore(); }
export const gota = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(28, 0, 0, 22); ctx.quadraticCurveTo(-28, 0, 0, -40); ctx.fillStyle = '#9fe0ff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1a3a5a'; ctx.stroke(); ctx.restore(); };

// ---------- personajes con extras ----------
// posición de la cabeza de un personaje (centro) según la pose, para colocar melena, rubor, lágrimas...
function cabeza(x, y, s, pose = {}, t = 0) { const fa = pose.anda, andando = fa !== undefined && fa !== null && fa !== false; const bote = andando ? Math.abs(Math.sin(fa)) * 12 : 0;
  const inc = (pose.incl || 0) + (andando ? (pose.lado || 1) * 0.04 : 0), cb = inc + (pose.cabeza || 0); const ny = -262 + 40 * (pose.sentado || 0);
  const nx0 = -Math.sin(inc) * ny * -1, ny0 = Math.cos(inc) * ny; const hx = x + (Math.sin(inc) * -ny + Math.sin(cb) * 118) * s, hy = y - (pose.salto || 0) - bote + (Math.cos(inc) * ny - Math.cos(cb) * 118) * s; void nx0; void ny0; return { hx, hy, r: 124 * s }; }
// Maya: melena larga por detrás + personaje
function MAYA(ctx, t, x, y, s, pose = {}) { const fa = pose.anda, andando = fa !== undefined && fa !== null && fa !== false; const bote = andando ? Math.abs(Math.sin(fa)) * 12 : 0;
  ctx.save(); ctx.translate(x, y - (pose.salto || 0) - bote); ctx.scale(s, s); ctx.rotate((pose.incl || 0) + (andando ? (pose.lado || 1) * 0.04 : 0)); ctx.translate(0, 40 * (pose.sentado || 0) - 262); ctx.rotate((pose.cabeza || 0) + Math.sin(t * 1.7) * 0.02); ctx.translate(0, -118);
  ctx.scale(1, 0.64); melena(ctx, 4, 0, 124, CRUSH.hairCol); ctx.restore(); P(ctx, t, CRUSH, x, y, s, pose); }
const TU = (ctx, t, x, y, s, pose = {}) => P(ctx, t, YOU, x, y, s, pose);
// rubor y sudor sobre la cara de cualquiera
const sonrojo = (ctx, x, y, s, pose, k = 1) => { const h = cabeza(x, y, s, pose); rubor(ctx, h.hx, h.hy, h.r, k); };
const sudor = (ctx, t, x, y, s, pose, n = 2) => { const h = cabeza(x, y, s, pose); for (let i = 0; i < n; i++) { const k = (t * 0.9 + i / n) % 1; ctx.save(); ctx.globalAlpha = 1 - k * 0.5; gota(ctx, h.hx + (i % 2 ? 1 : -1) * h.r * 1.1, h.hy - h.r * 0.4 + k * h.r * 1.2, s * 0.9); ctx.restore(); } };
const lagrimas = (ctx, t, x, y, s, pose) => { const h = cabeza(x, y, s, pose); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const k = (t * 1.3 + i / 3 + (sx > 0 ? 0.5 : 0)) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.ellipse(h.hx + sx * h.r * 0.42, h.hy + h.r * 0.2 + k * h.r * 1.3, 7 * s * 1.5, 11 * s * 1.5, 0, 0, 7); ctx.fillStyle = '#8ad4ff'; ctx.fill(); ctx.restore(); } };
const tiritar = (t, k = 1) => Math.sin(t * 60) * 4 * k;
// estudiante sentado en fila, visto de frente detrás del pupitre
function alumno(ctx, t, i, x, y, s, pose = {}) { P(ctx, t, ALUMNOS[i % ALUMNOS.length], x, y, s, { mood: 'neutral', sentado: 1, manoD: [70, -160], manoI: [-70, -160], ...pose }); }

// ---------- utilidades ----------
const plano = (ctx, txt, x, y, size, col = '#2a2230', align = 'center', font = 'Anton') => { ctx.save(); ctx.font = `${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore(); };
const pop = (ctx, k, x, y, fn) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = back(clamp(k, 0, 1)); ctx.scale(s, s); fn(); ctx.restore(); };
const brillos = (ctx, t, x, y, r = 140, col = '#ffe9a0') => { for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + t; const k = 0.5 + 0.5 * Math.sin(t * 5 + i); ctx.save(); ctx.translate(x + Math.cos(an) * r, y + Math.sin(an) * r * 0.6); ctx.scale(k, k); ctx.fillStyle = col; ctx.beginPath(); for (let j = 0; j < 8; j++) { const a2 = j / 8 * 6.283, r2 = j % 2 ? 6 : 22; ctx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2); } ctx.fill(); ctx.restore(); } };
const corazones = (ctx, t, x, y, n = 5, col = '#ff4a8a', alto = 260) => { for (let i = 0; i < n; i++) { const k = (t * 0.5 + i / n) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); corazon(ctx, x + Math.sin(k * 7 + i) * 50 + (i - n / 2) * 30, y - k * alto, 0.3 + hash(i) * 0.25, col); ctx.restore(); } };
const ondas = (ctx, t, x, y, col = '#ff4a8a', r0 = 40, r1 = 260, n = 3, lw = 8) => { for (let i = 0; i < n; i++) { const k = (t * 0.8 + i / n) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.beginPath(); ctx.arc(x, y, lerp(r0, r1, k), 0, 7); ctx.stroke(); ctx.restore(); } };
const zzz = (ctx, t, x, y) => { for (let i = 0; i < 3; i++) { const k = (t * 0.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); texto(ctx, 'Z', x + k * 90 + i * 10, y - k * 200, 50 + k * 40, '#dfe6ff'); ctx.restore(); } };
const temblor = (ctx, t, k, fn) => { ctx.save(); ctx.translate(Math.sin(t * 53) * 6 * k, Math.cos(t * 47) * 5 * k); fn(); ctx.restore(); };
// hilo rosa brillante que une a los dos (con pulsos que viajan)
function hilo(ctx, t, x0, y0, x1, y1, k = 1, curva = -120, pulsos = 3, col = '#ff4a8a') { if (k <= 0) return; const mx = (x0 + x1) / 2, my = (y0 + y1) / 2 + curva; const pt = (u) => [lerp(lerp(x0, mx, u), lerp(mx, x1, u), u), lerp(lerp(y0, my, u), lerp(my, y1, u), u)];
  ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.strokeStyle = col; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.beginPath(); for (let i = 0; i <= 40 * k; i++) { const [x, y] = pt(i / 40); const w = Math.sin(i * 0.7 + t * 6) * 4; i ? ctx.lineTo(x, y + w) : ctx.moveTo(x, y + w); } ctx.stroke(); ctx.restore();
  for (let i = 0; i < pulsos; i++) { const u = (t * 0.6 + i / pulsos) % 1; if (u > k) continue; const [x, y] = pt(u); ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 25; ctx.beginPath(); ctx.arc(x, y, 14, 0, 7); ctx.fillStyle = '#fff0f8'; ctx.fill(); ctx.restore(); } }

// ---------- objetos ----------
function pie(ctx, x, y, s = 1, rot = 0, col = YOU.skin) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  ctx.beginPath(); ctx.moveTo(-60, -260); ctx.lineTo(-50, -60); ctx.quadraticCurveTo(-90, 0, -40, 20); ctx.lineTo(180, 24); ctx.quadraticCurveTo(230, 10, 200, -30); ctx.quadraticCurveTo(120, -60, 40, -80); ctx.lineTo(40, -260); ctx.closePath(); volumen(ctx, col, -90, -260, 320, 284, 5);
  for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(150 + i * 14, -22 + i * 9 - 18, 18 - i * 2, 15 - i, 0.3, 0, 7); volumen(ctx, tono(col, 0.04), 130 + i * 14, -55 + i * 9, 40, 30, 3); }
  rr(ctx, -70, -300, 120, 60, 16); volumen(ctx, YOU.pants, -70, -300, 120, 60, 4); ctx.restore(); }
function lego(ctx, x, y, s = 1, col = '#e83a3a', rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -80, -50, 160, 50, 6); volumen(ctx, col, -80, -50, 160, 50, 4);
  for (let i = 0; i < 4; i++) { rr(ctx, -70 + i * 38, -70, 28, 22, 5); volumen(ctx, tono(col, 0.1), -70 + i * 38, -70, 28, 22, 3); } ctx.restore(); }
function tostadora(ctx, t, x, y, s = 1, quema = 0, salta = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const ty = -150 - salta * 120;
  for (const dx of [-50, 50]) { ctx.save(); ctx.translate(dx, ty); ctx.rotate(salta * (dx > 0 ? 0.4 : -0.3)); rr(ctx, -40, -70, 80, 110, 20); volumen(ctx, tono('#d8a860', -quema * 0.75), -40, -70, 80, 110, 4); ctx.restore(); }
  rr(ctx, -150, -170, 300, 170, 40); volumen(ctx, '#c8ccd4', -150, -170, 300, 170, 6); ctx.fillStyle = '#2a2230'; rr(ctx, -100, -172, 80, 14, 6); ctx.fill(); rr(ctx, 20, -172, 80, 14, 6); ctx.fill();
  rr(ctx, 150, -120, 24, 60, 8); volumen(ctx, '#2a2230', 150, -120, 24, 60, 2); ctx.beginPath(); ctx.arc(-110, -40, 14, 0, 7); ctx.fillStyle = quema > 0.4 ? '#ff4a3a' : '#5aff8a'; ctx.fill(); ctx.restore();
  if (quema > 0.2) humo(ctx, t, x, y - 300 * s, s * (0.5 + quema), '#4a4448'); }
function toalla(ctx, t, x, y, s = 1, ang = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 0); for (let i = 0; i <= 8; i++) ctx.lineTo(i * 30, -60 + Math.sin(i * 0.9 + t * 14) * 18); for (let i = 8; i >= 0; i--) ctx.lineTo(i * 30, 60 + Math.sin(i * 0.9 + t * 14) * 18); ctx.closePath(); volumen(ctx, '#f4f0e0', 0, -80, 260, 160, 4);
  ctx.strokeStyle = '#e8503a'; ctx.lineWidth = 8; ctx.beginPath(); for (let i = 0; i <= 8; i++) ctx.lineTo(i * 30, 30 + Math.sin(i * 0.9 + t * 14) * 18); ctx.stroke(); ctx.restore(); }
function alarmaHumo(ctx, t, x, y, s = 1, on = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 90, 30, 0, 0, 7); volumen(ctx, '#f4f4f0', -90, -30, 180, 60, 4); const b = on && Math.sin(t * 18) > 0; ctx.save(); if (b) { ctx.shadowColor = '#ff2a2a'; ctx.shadowBlur = 40; } ctx.beginPath(); ctx.arc(0, 18, 12, 0, 7); ctx.fillStyle = b ? '#ff2a2a' : '#7a2a2a'; ctx.fill(); ctx.restore();
  if (on) for (const k of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.strokeStyle = '#ff4a4a'; ctx.lineWidth = 6; ctx.globalAlpha = b ? 1 : 0.3; ctx.beginPath(); ctx.arc(0, 10, 120 + i * 40, k > 0 ? -0.5 : Math.PI - 0.5 + 1, k > 0 ? 0.5 : Math.PI + 0.5); ctx.stroke(); } ctx.restore(); }
function movil(ctx, x, y, s = 1, rot = 0, dibuja = null, col = '#1a1a24') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -90, -170, 180, 340, 26); volumen(ctx, col, -90, -170, 180, 340, 5); rr(ctx, -78, -150, 156, 300, 14); ctx.fillStyle = '#f4f6fb'; ctx.fill(); if (dibuja) { ctx.save(); rr(ctx, -78, -150, 156, 300, 14); ctx.clip(); dibuja(); ctx.restore(); } ctx.restore(); }
function cajaChip(ctx, t, x, y, s = 1, abre = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-110, 0); ctx.lineTo(-130, -70); ctx.lineTo(-60, -130); ctx.lineTo(60, -130); ctx.lineTo(130, -70); ctx.lineTo(110, 0); ctx.closePath(); volumen(ctx, '#1a1418', -130, -130, 260, 130, 5);
  plano(ctx, 'DANGER', 0, -66, 40, '#ff3a2a'); ctx.save(); ctx.translate(0, -130); ctx.rotate(-abre * 1.2); ctx.translate(0, 0); ctx.beginPath(); ctx.moveTo(-60, 0); ctx.lineTo(60, 0); ctx.lineTo(130, 60); ctx.lineTo(-130, 60); ctx.closePath(); ctx.restore(); ctx.restore(); }
const chip = (s = 1, rot = 0) => (c) => { c.save(); c.rotate(rot); c.scale(s, s); c.beginPath(); c.moveTo(-40, 30); c.quadraticCurveTo(-50, -20, 0, -46); c.quadraticCurveTo(50, -20, 40, 30); c.quadraticCurveTo(0, 46, -40, 30); c.closePath(); volumen(c, '#6a1a1a', -50, -46, 100, 92, 3); c.fillStyle = '#c83a1a'; for (let i = 0; i < 7; i++) { c.beginPath(); c.arc(-26 + hash(i) * 52, -24 + hash(i + 5) * 48, 4, 0, 7); c.fill(); } c.restore(); };
const bandeja = (comida = 1) => (c) => { c.save(); rr(c, -120, -20, 240, 30, 8); volumen(c, '#4a8ac0', -120, -20, 240, 30, 3); if (comida) { c.beginPath(); c.ellipse(-50, -26, 46, 16, 0, 0, 7); volumen(c, '#f4f0e8', -96, -42, 92, 32, 2); c.beginPath(); c.ellipse(-50, -34, 30, 12, 0, 0, 7); c.fillStyle = '#e8a040'; c.fill(); rr(c, 30, -80, 40, 60, 8); volumen(c, '#d8e8f8', 30, -80, 40, 60, 2); } c.restore(); };
const libros = (n = 3) => (c) => { c.save(); for (let i = 0; i < n; i++) { rr(c, -70 + i * 4, -30 - i * 26, 140, 24, 4); volumen(c, ['#c84a4a', '#4a7ac8', '#e8b040', '#4a9a6a'][i % 4], -70, -30 - i * 26, 140, 24, 2); } c.restore(); };
const taza = (humea = 0) => (c) => { c.save(); rr(c, -30, -50, 60, 60, 10); volumen(c, '#f4f0e8', -30, -50, 60, 60, 3); c.beginPath(); c.arc(32, -22, 16, -1.4, 1.4); c.lineWidth = 7; c.strokeStyle = '#2a2230'; c.stroke(); c.restore(); };
function calendario(ctx, t, x, y, s, txt, sub = '', flip = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -120, -150, 240, 280, 16); volumen(ctx, '#fbf6ea', -120, -150, 240, 280, 5); rr(ctx, -120, -150, 240, 70, 16); volumen(ctx, '#e8503a', -120, -150, 240, 70, 3); plano(ctx, sub, 0, -115, 40, '#fff');
  plano(ctx, txt, 0, 20, txt.length > 3 ? 64 : 120, '#2a2230'); if (flip > 0 && flip < 1) { ctx.save(); ctx.translate(0, -80); ctx.scale(1, Math.cos(flip * Math.PI)); rr(ctx, -120, 0, 240, 200, 10); volumen(ctx, '#f4ecd8', -120, 0, 240, 200, 3); ctx.restore(); } ctx.restore(); }
function cuentaAtras(ctx, t, x, y, s, n) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); volumen(ctx, '#1a1a24', -130, -130, 260, 260, 6); ctx.strokeStyle = '#ff3a4a'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 110, -1.57, -1.57 + 6.283 * ((t % 1))); ctx.stroke(); plano(ctx, String(n), 0, 8, 140, '#ffffff'); ctx.restore(); }

// ---------- decorados a medida ----------
// aula universitaria en anfiteatro: paneles de madera, pantalla de proyector, pizarra larga y gradas
function salaClase(ctx, t, o = {}) { ctx.fillStyle = '#b8875a'; ctx.fillRect(-300, -300, AW + 600, AH + 600);
  for (let i = 0; i < 22; i++) { rr(ctx, -300 + i * 120, -100, 116, 820, 4); volumen(ctx, i % 2 ? '#c89566' : '#c08e60', -300 + i * 120, -100, 116, 820, 2); }
  rr(ctx, 160, 60, 1600, 30, 6); volumen(ctx, '#6a4a30', 160, 60, 1600, 30, 3);
  rr(ctx, 520, 100, 880, 470, 10); volumen(ctx, '#f8f8f4', 520, 100, 880, 470, 6); ctx.save(); rr(ctx, 540, 120, 840, 430, 6); ctx.clip(); ctx.fillStyle = o.slideCol || '#eef2fb'; ctx.fillRect(540, 120, 840, 430);
  if (o.slide !== false) { plano(ctx, o.slide || 'PSYCH 101', 960, 190, 64, '#2a3a6a'); plano(ctx, o.slide2 || 'The Nervous System', 960, 270, 44, '#4a5a8a', 'center', 'Poppins');
    ctx.strokeStyle = '#7a8ad0'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(700, 470); for (let i = 0; i < 9; i++) ctx.lineTo(700 + i * 65, 470 - (i % 2 ? 70 : 10) - i * 8); ctx.stroke(); cerebro(ctx, t, 1240, 430, 0.5); }
  ctx.restore(); ctx.fillStyle = 'rgba(255,255,255,0.12)'; ctx.beginPath(); ctx.moveTo(540, 120); ctx.lineTo(700, 120); ctx.lineTo(560, 550); ctx.lineTo(540, 550); ctx.fill();
  for (const x of [120, 1800]) { rr(ctx, x - 70, 160, 140, 220, 8); volumen(ctx, '#2a4a3a', x - 70, 160, 140, 220, 4); }
  const hora = ((t * 0.2) % 1) * 6.283; ctx.save(); ctx.translate(1600, 160); ctx.beginPath(); ctx.arc(0, 0, 46, 0, 7); volumen(ctx, '#fbf6ea', -46, -46, 92, 92, 4); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(hora) * 34, -Math.cos(hora) * 34); ctx.moveTo(0, 0); ctx.lineTo(18, -8); ctx.stroke(); ctx.restore();
  ctx.fillStyle = '#7a5a40'; ctx.fillRect(-300, 600, AW + 600, 700); return { gy: 1000 }; }
// banco corrido de una grada (pupitre largo curvo) a la altura y
function grada(ctx, y, col = '#8a5a3a') { ctx.beginPath(); ctx.moveTo(-300, y); ctx.quadraticCurveTo(960, y - 50, AW + 300, y); ctx.lineTo(AW + 300, y + 70); ctx.quadraticCurveTo(960, y + 20, -300, y + 70); ctx.closePath(); volumen(ctx, col, -300, y - 50, AW + 600, 120, 5);
  ctx.fillStyle = tono(col, -0.25); ctx.beginPath(); ctx.moveTo(-300, y + 70); ctx.quadraticCurveTo(960, y + 20, AW + 300, y + 70); ctx.lineTo(AW + 300, y + 200); ctx.lineTo(-300, y + 200); ctx.fill(); }
// fila de alumnos sentados tras una grada; salta los índices de 'hueco'
function filaAlumnos(ctx, t, y, s, n, seed = 0, x0 = 120, x1 = 1800, pose = () => ({}), hueco = []) { for (let i = 0; i < n; i++) { if (hueco.includes(i)) continue; const x = lerp(x0, x1, n === 1 ? 0.5 : i / (n - 1)) + (hash(i + seed) - 0.5) * 40; alumno(ctx, t, i + seed, x, y, s, { mira: [Math.sin(t + i) * 0.2, -0.2], ...pose(i, x) }); } }
// pasillo de campus: ventanales con árboles, tablón de anuncios, puertas de aula con número
function pasilloU(ctx, t, o = {}) { ctx.fillStyle = '#ece4d4'; ctx.fillRect(-300, -300, AW + 600, AH + 600);
  rr(ctx, -300, 60, AW + 600, 40, 0); volumen(ctx, '#d8ccb4', -300, 60, AW + 600, 40, 3);
  for (let i = 0; i < 4; i++) { const x = -160 + i * 640; rr(ctx, x, 140, 380, 520, 8); const g = ctx.createLinearGradient(0, 140, 0, 660); g.addColorStop(0, '#9ad0f0'); g.addColorStop(1, '#d8f0fa'); ctx.fillStyle = g; ctx.fill();
    ctx.save(); rr(ctx, x, 140, 380, 520, 8); ctx.clip(); for (let j = 0; j < 3; j++) { const tx = x + 60 + j * 130, sw = Math.sin(t * 1.3 + j + i) * 8; ctx.fillStyle = '#7a5a3a'; ctx.fillRect(tx - 8, 480, 16, 200); ctx.beginPath(); ctx.arc(tx + sw, 440, 90, 0, 7); ctx.fillStyle = ['#6aae5a', '#5a9a4a', '#7abf6a'][j]; ctx.fill(); } ctx.fillStyle = '#8fbf6a'; ctx.fillRect(x, 600, 380, 80); ctx.restore();
    ctx.lineWidth = 14; ctx.strokeStyle = '#f8f4ec'; rr(ctx, x, 140, 380, 520, 8); ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + 190, 140); ctx.lineTo(x + 190, 660); ctx.moveTo(x, 400); ctx.lineTo(x + 380, 400); ctx.stroke();
    const dx = x + 450; rr(ctx, dx, 230, 150, 430, 6); volumen(ctx, '#9a6a3e', dx, 230, 150, 430, 4); rr(ctx, dx + 30, 260, 90, 120, 4); ctx.fillStyle = '#cfe6f2'; ctx.fill(); ctx.beginPath(); ctx.arc(dx + 125, 460, 9, 0, 7); ctx.fillStyle = '#e8c04a'; ctx.fill(); rr(ctx, dx + 25, 190, 100, 32, 6); volumen(ctx, '#2a3a5a', dx + 25, 190, 100, 32, 2); plano(ctx, 'B' + (201 + i), dx + 75, 207, 24, '#fff'); }
  if (o.tablon !== false) { const bx = o.tablon || 1180; rr(ctx, bx, 250, 0, 0, 0); }
  ctx.fillStyle = '#c8b89a'; ctx.fillRect(-300, 700, AW + 600, 700); ctx.strokeStyle = 'rgba(120,100,70,0.35)'; ctx.lineWidth = 4; for (let i = -6; i < 16; i++) { ctx.beginPath(); ctx.moveTo(960 + i * 160, 700); ctx.lineTo(960 + i * 420, 1300); ctx.stroke(); } for (const y of [760, 840, 950, 1100]) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(AW + 300, y); ctx.stroke(); }
  rr(ctx, -300, 680, AW + 600, 24, 0); volumen(ctx, '#a89070', -300, 680, AW + 600, 24, 2); return { gy: 1000 }; }
// cartelito del tablón de corcho con papelitos que se mueven
function tablon(ctx, t, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -200, -130, 400, 260, 10); volumen(ctx, '#c8945a', -200, -130, 400, 260, 6);
  [['#fff7a8', -140, -70, 'PARTY'], ['#bfe4ff', -10, -80, 'CLUBS'], ['#ffc8d8', 110, -60, 'DANCE'], ['#d8ffc8', -120, 50, 'TUTOR'], ['#ffffff', 60, 50, 'LOST CAT']].forEach(([c, px, py, tx], i) => { ctx.save(); ctx.translate(px, py); ctx.rotate(Math.sin(t * 2 + i) * 0.05 + (i % 2 ? 0.08 : -0.06)); rr(ctx, -56, -40, 112, 80, 4); volumen(ctx, c, -56, -40, 112, 80, 2); plano(ctx, tx, 0, 4, 22, '#2a2230'); ctx.beginPath(); ctx.arc(0, -34, 7, 0, 7); ctx.fillStyle = '#e8503a'; ctx.fill(); ctx.restore(); }); ctx.restore(); }
// estudiantes que cruzan el fondo andando
function transeuntes(ctx, t, y, s, n = 3, seed = 0, vel = 120) { for (let i = 0; i < n; i++) { const dir = i % 2 ? -1 : 1; const span = AW + 600; const x = ((hash(i + seed) * span + dir * t * vel) % span + span) % span - 300; const sp = ALUMNOS[(i + seed) % ALUMNOS.length];
  P(ctx, t, sp, x, y, s, { mood: 'neutral', anda: t * 7 + i, lado: dir, mira: [dir * 0.6, 0], ...(i % 3 === 0 ? { manoI: [-60, -200], sostieneI: libros(2) } : {}) }); } }

// ---------- envoltorios de plano ----------
// lugar: fondo base + decorado (SET o propio) + acción, todo con la misma cámara; o.post dibuja encima sin cámara
function lugar(ctx, a, set, o, fn) { const c = cam(a, o.z0 ?? 1.03, o.z1 ?? 1.1, o.fx ?? AW / 2, o.fy ?? AH / 2, o.temblor || 0); const t = a.t;
  ctx.fillStyle = o.base || '#e9dcc6'; ctx.fillRect(0, 0, AW, AH); let gy = 1000;
  capa(ctx, c, 1, () => { const r = typeof set === 'function' ? set(ctx, t, o) : SET[set](ctx, t, o.so || {}); gy = (r && r.gy) || 1000; if (o.ajusteSuelo) gy += o.ajusteSuelo; });
  capa(ctx, c, 1, () => { if (o.sube) { ctx.translate(0, -o.sube); } fn(gy, c, t); });
  if (o.tinte) tinte(ctx, o.tinte[0], o.tinte[1]); if (o.post) o.post(t); vineta(ctx, o.vin ?? 0.3, o.vinCol); }
function dato(ctx, a, fn, c1 = '#f6ead2', c2 = '#e6d2b0') { const c = cam(a, 1, 1.05); capa(ctx, c, 0.3, () => papelFondo(ctx, c1, c2)); capa(ctx, c, 1, () => fn(a.t)); vineta(ctx, 0.25, '60,30,10'); }
// pantalla partida en diagonal: izquierda TÚ, derecha MAYA. Cada lado se dibuja como un plano completo encuadrado a su mitad.
function partida(ctx, a, izq, der, o = {}) { const t = a.t; const k = ease(F(a, 0, 0.18)); const inc = o.inc ?? 60;
  ctx.save(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(960 + inc, 0); ctx.lineTo(960 - inc, AH); ctx.lineTo(0, AH); ctx.closePath(); ctx.clip(); ctx.translate(-480 + (1 - k) * -300, 0); izq(t); ctx.restore();
  ctx.save(); ctx.beginPath(); ctx.moveTo(960 + inc, 0); ctx.lineTo(AW, 0); ctx.lineTo(AW, AH); ctx.lineTo(960 - inc, AH); ctx.closePath(); ctx.clip(); ctx.translate(480 + (1 - k) * 300, 0); der(t); ctx.restore();
  ctx.save(); ctx.shadowColor = o.col || '#ff4a8a'; ctx.shadowBlur = 40; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(960 + inc, -10); ctx.lineTo(960 - inc, AH + 10); ctx.stroke(); ctx.restore();
  if (o.etq) { etiqueta(ctx, t, 0.3, o.etq[0], 330, 90, 52, '#ffffff'); etiqueta(ctx, t, 0.5, o.etq[1], 1590, 90, 52, '#e8c8ff'); } vineta(ctx, 0.3); }
// mitad de pantalla: cámara propia para que cada lado se mueva
function mitad(ctx, t, set, o, fn) { const a = { t, d: o.d || 5 }; const c = cam(a, o.z0 ?? 1.05, o.z1 ?? 1.12, o.fx ?? AW / 2, o.fy ?? AH / 2, o.temblor || 0); ctx.fillStyle = o.base || '#e9dcc6'; ctx.fillRect(-200, -200, AW + 400, AH + 400); let gy = 1000;
  capa(ctx, c, 1, () => { const r = typeof set === 'function' ? set(ctx, t, o) : SET[set](ctx, t, o.so || {}); gy = (r && r.gy) || 1000; }); capa(ctx, c, 1, () => fn(gy)); if (o.tinte) tinte(ctx, o.tinte[0], o.tinte[1]); }

const A = {};
export const ancho = A;

// ===================== CAPÍTULO 1 · THE LINK (0-26) =====================
Object.assign(A, {
  // Everything you feel, your crush feels too.
  0: (ctx, a) => partida(ctx, a, (t) => mitad(ctx, t, 'cocina', { z0: 1.1, z1: 1.2, fx: 960, fy: 640, so: { hora: 'dia' } }, (gy) => { const pell = Math.sin(t * 3) > 0.3;
      TU(ctx, t, 960, gy + 40, 1.05, { mood: pell ? 'miedo' : 'sorpresa', manoD: [40, -170], manoI: [-90, -200], cabeza: 0.06, mira: [0.3, 0.2] }); if (pell) impacto(ctx, t, 940, gy - 200, 0.6, 50, '#ff4a8a'); }),
    (t) => mitad(ctx, t, salaClase, { z0: 1.12, z1: 1.2, fx: 960, fy: 640, slide: 'PSYCH 101' }, () => { const pell = Math.sin(t * 3 - 0.4) > 0.3; grada(ctx, 900); MAYA(ctx, t, 960, 1040, 1.05, { mood: pell ? 'miedo' : 'neutral', sentado: 1, incl: pell ? -0.06 : 0, manoD: [-60, -170], manoI: [-120, -230], mira: [-0.3, 0] }); grada(ctx, 1000, '#7a4e32'); if (pell) { impacto(ctx, t, 900, 760, 0.6, 50, '#ff4a8a'); signo(ctx, t, 0, 1120, 380, '!', '#ff4a8a'); } }),
    { etq: ['YOU', 'YOUR CRUSH'] }),
  // You step barefoot on a Lego, and across town,
  1: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.35, z1: 1.55, fx: 900, fy: 900, base: '#e8d8c0' }, (gy, c, t) => { const u = ease(F(a, 0.1, 0.62)); const pis = F(a, 0.6, 0.66);
      lego(ctx, 900, gy + 20, 1.1, '#e83a3a', 0.05); lego(ctx, 1240, gy + 30, 0.8, '#3a7ae8', -0.3); lego(ctx, 640, gy + 26, 0.7, '#f0c030', 0.4);
      pie(ctx, 780, lerp(gy - 420, gy - 30, u), 1.25, lerp(-0.15, 0, u)); if (pis > 0) { impacto(ctx, t, 940, gy - 20, clamp((a.t / a.d - 0.6) * 4, 0, 1), 140, '#ff3a3a'); rayo(ctx, t, 940, gy - 40, 1100, gy - 340, 1, 3); } etiqueta(ctx, t, a.d * 0.68, 'CRUNCH', 1350, 560, 90, '#ff4a4a', '#ffffff'); }),
  // a girl screams in the middle of class.
  2: (ctx, a) => lugar(ctx, a, salaClase, { z0: 1.04, z1: 1.14, fx: 960, fy: 560, temblor: F(a, 0.2, 0.3) > 0 ? 0.6 : 0, slide: 'PSYCH 101', slide2: 'Pain & The Brain' }, (gy, c, t) => { const g = F(a, 0.18, 0.3);
      P(ctx, t, PROFE, 380, 760, 0.62, { mood: g > 0 ? 'sorpresa' : 'neutral', manoD: [160, -330], mira: [0.6, 0] }); rr(ctx, 260, 640, 220, 140, 10); volumen(ctx, '#6a4a30', 260, 640, 220, 140, 4);
      grada(ctx, 700); filaAlumnos(ctx, t, 760, 0.5, 9, 0, 140, 1780, (i) => ({ mira: [g > 0 ? (i < 4 ? 0.6 : -0.6) : 0, -0.1], mood: g > 0 ? 'sorpresa' : 'neutral' }), [4]);
      MAYA(ctx, t, 965, 820 - g * 60, 0.62, { mood: g > 0 ? 'miedo' : 'neutral', sentado: 1 - g, salto: g * 30 + Math.abs(Math.sin(t * 9)) * 18 * g, manoD: g > 0 ? [-60, -100] : [60, -170], manoI: g > 0 ? [-150, -380] : [-60, -170] });
      grada(ctx, 860, '#7e5234'); filaAlumnos(ctx, t, 930, 0.62, 7, 3, 120, 1800, (i) => ({ mira: [g > 0 ? (i < 3 ? 0.6 : -0.6) : 0, -0.3], mood: g > 0 ? 'sorpresa' : 'neutral' }), [3]); grada(ctx, 1010, '#74482c');
      if (g > 0) { bocadillo(ctx, t, a.d * 0.22, 1240, 300, 'AAAAH!', 70); ondas(ctx, t, 965, 520, '#ffffff', 60, 380, 3, 10); } }),
  // Her name is Maya.
  3: (ctx, a) => lugar(ctx, a, pasilloU, { z0: 1.25, z1: 1.38, fx: 1000, fy: 520 }, (gy, c, t) => { const u = U(a);
      transeuntes(ctx, t, 760, 0.55, 3, 2, 90); tablon(ctx, t, 1500, 420, 0.8);
      MAYA(ctx, t, 1000, gy + 120, 1.15, { mood: 'feliz', mira: [0.2 - u * 0.4, -0.05], manoI: [-60, -180], sostieneI: libros(3), manoD: [70, -440 + Math.sin(t * 2) * 10], cabeza: -0.05 });
      corazones(ctx, t, 760, 640, 5, '#ff7ab0', 300); brillos(ctx, t, 1000, 300, 260, '#ffd0ec');
      pop(ctx, F(a, 0.2, 0.4), 560, 330, () => { tarjeta(ctx, 0, 0, 380, 170, '#fff0f8', -0.05, '#ff4a8a'); plano(ctx, 'MAYA', 0, 10, 110, '#7a3cc0'); }); }),
  // She's the girl you've been too nervous to talk to for eight months.
  4: (ctx, a) => lugar(ctx, a, pasilloU, { z0: 1.05, z1: 1.12, fx: 900, fy: 600 }, (gy, c, t) => { const u = U(a); const xm = lerp(1500, 700, u);
      
      MAYA(ctx, t, xm, gy - 20, 0.78, { mood: 'feliz', anda: t * 6, lado: -1, mira: [-0.5, 0], manoD: [60, -200], sostieneD: libros(2) });
      const asoma = Math.sin(t * 2.5) * 0.5 + 0.5; TU(ctx, t, 470 + asoma * 70, gy - 10, 0.8, { mood: 'miedo', incl: 0.12 + asoma * 0.08, manoD: [150, -300], manoI: [140, -200], sostieneI: taza(), mira: [0.8, 0] }); sudor(ctx, t, 470 + asoma * 70, gy - 10, 0.8, { incl: 0.2 });
      rr(ctx, 560, 100, 110, 940, 6); volumen(ctx, '#e8dfcf', 560, 100, 110, 940, 5);
      const n = Math.min(8, Math.floor(F(a, 0.1, 0.8) * 8) + 1); calendario(ctx, t, 1640, 300, 0.9, n + ' MO', 'MONTHS', (t * 2) % 1); sonrojo(ctx, 470 + asoma * 70, gy - 10, 0.8, { incl: 0.12 + asoma * 0.08 }, 0.9); }),
  // She jumps up, grabs her foot,
  5: (ctx, a) => lugar(ctx, a, salaClase, { z0: 1.3, z1: 1.42, fx: 960, fy: 620, slide: 'PSYCH 101', slide2: 'Pain & The Brain' }, (gy, c, t) => { const hop = Math.abs(Math.sin(t * 6)) * 60;
      grada(ctx, 780); filaAlumnos(ctx, t, 850, 0.62, 6, 1, 200, 1720, (i) => ({ mood: 'sorpresa', mira: [i < 3 ? 0.6 : -0.6, -0.2] }), [2, 3]);
      MAYA(ctx, t, 960, 1060, 0.95, { mood: 'miedo', salto: hop, incl: Math.sin(t * 6) * 0.1, piernas: [0, -0.9], manoD: [120, -150], manoI: [-140, -300] });
      for (let i = 0; i < 4; i++) { const k = (t * 0.7 + i / 4) % 1; ctx.save(); ctx.translate(780 + i * 120 + k * 200, 500 - k * 300 + k * k * 500); ctx.rotate(k * 5 + i); rr(ctx, -50, -60, 100, 130, 4); volumen(ctx, '#fbf6ea', -50, -60, 100, 130, 2); ctx.restore(); }
      grada(ctx, 1000, '#74482c'); bocadillo(ctx, t, 0.3, 1320, 300, 'OW! OW! OW!', 56); }),
  // and the whole classroom turns to stare at her.
  6: (ctx, a) => lugar(ctx, a, salaClase, { z0: 1.0, z1: 1.08, fx: 960, fy: 600, slide: false, slideCol: '#dfe6f4' }, (gy, c, t) => { const g = ease(F(a, 0.1, 0.4));
      const tiza = F(a, 0.25, 0.7); P(ctx, t, PROFE, 1600, 760, 0.6, { mood: 'sorpresa', mira: [-0.7, 0], manoD: [-140, -330] }); ctx.save(); ctx.translate(1520, lerp(560, 760, ease(tiza))); ctx.rotate(tiza * 6); rr(ctx, -20, -6, 40, 12, 4); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore();
      grada(ctx, 640); filaAlumnos(ctx, t, 700, 0.42, 11, 4, 120, 1800, (i, x) => ({ mira: [lerp(0, x < 960 ? 0.7 : -0.7, g), lerp(-0.3, 0.2, g)], cabeza: lerp(0, x < 960 ? 0.25 : -0.25, g), mood: 'sorpresa' }));
      grada(ctx, 780, '#7e5234'); filaAlumnos(ctx, t, 850, 0.55, 9, 1, 100, 1820, (i, x) => ({ mira: [lerp(0, x < 960 ? 0.8 : -0.8, g), 0.2], cabeza: lerp(0, x < 960 ? 0.3 : -0.3, g), mood: 'sorpresa' }));
      grada(ctx, 940, '#74482c'); filaAlumnos(ctx, t, 1030, 0.7, 6, 5, 160, 1760, (i, x) => ({ mira: [lerp(0, x < 960 ? 0.8 : -0.8, g), 0.3], cabeza: lerp(0, x < 960 ? 0.35 : -0.35, g), mood: 'sorpresa' }), [2, 3]);
      MAYA(ctx, t, 960, 1110, 0.85, { mood: 'miedo', piernas: [0, -0.8], salto: 10, manoD: [110, -140], mira: [Math.sin(t * 3) * 0.6, 0.1] }); sonrojo(ctx, 960, 1110, 0.85, { salto: 10 }, F(a, 0.4, 0.7)); }),
  // Nothing touched her. No Lego, no floor.
  7: (ctx, a) => dato(ctx, a, (t) => {
      ctx.save(); ctx.translate(700, 620); ctx.rotate(-0.1); rr(ctx, -260, -120, 460, 200, 70); volumen(ctx, '#ffffff', -260, -120, 460, 200, 6); rr(ctx, -270, 60, 500, 60, 24); volumen(ctx, '#7a3cc0', -270, 60, 500, 60, 5); ctx.strokeStyle = '#7a3cc0'; ctx.lineWidth = 8; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(-60 + i * 50, -90); ctx.lineTo(-30 + i * 50, -40); ctx.stroke(); } ctx.restore();
      const lx = lerp(1250, 820, ease(F(a, 0.05, 0.45))), ly = 560 + Math.sin(t * 3) * 30; lupa(ctx, lx, ly, 1.4, 0.5);
      pop(ctx, F(a, 0.3, 0.45), 1450, 330, () => { tarjeta(ctx, 0, 0, 420, 140, '#fbf6ea', 0.03); lego(ctx, -110, 30, 0.6); plano(ctx, 'LEGO', 70, 0, 60); });
      pop(ctx, F(a, 0.55, 0.7), 1450, 560, () => { tarjeta(ctx, 0, 0, 420, 140, '#fbf6ea', -0.03); ctx.fillStyle = '#b8875a'; ctx.fillRect(-170, -10, 110, 40); plano(ctx, 'FLOOR', 70, 0, 60); });
      tachon(ctx, 1450, 330, 380, F(a, 0.45, 0.55)); tachon(ctx, 1450, 560, 380, F(a, 0.7, 0.8)); signo(ctx, t, a.d * 0.8, 700, 330, '?', '#7a3cc0'); }),
  // Just a stabbing pain shooting up her heel from nowhere.
  8: (ctx, a) => dato(ctx, a, (t) => { const u = (t * 0.7) % 1;
      ctx.save(); ctx.translate(820, 980); ctx.strokeStyle = '#7a3cc0'; ctx.lineWidth = 14; ctx.lineJoin = 'round'; ctx.beginPath(); ctx.moveTo(-60, -900); ctx.lineTo(-60, -140); ctx.quadraticCurveTo(-90, -20, -40, 0); ctx.lineTo(260, 0); ctx.quadraticCurveTo(300, -30, 220, -70); ctx.lineTo(60, -120); ctx.lineTo(60, -900); ctx.stroke();
      ctx.strokeStyle = '#d8c8e8'; ctx.lineWidth = 8; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 8, -860 + i * 20); ctx.lineTo(-10 + i * 6, -200); ctx.stroke(); }
      const py = lerp(-40, -880, u); ctx.save(); ctx.shadowColor = '#ff2a4a'; ctx.shadowBlur = 40; ctx.strokeStyle = '#ff2a4a'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(-20, -30); for (let y = -30; y > py; y -= 40) ctx.lineTo((y / 40) % 2 ? 30 : -30, y); ctx.stroke(); ctx.restore(); impacto(ctx, t, 0, -40, 0.5 + Math.sin(t * 10) * 0.2, 90, '#ff2a4a'); ctx.restore();
      pop(ctx, F(a, 0.2, 0.35), 1380, 380, () => { tarjeta(ctx, 0, 0, 520, 180, '#fff0f0', 0.04); plano(ctx, 'STABBING PAIN', 0, -20, 64, '#d62f2f'); plano(ctx, 'from nowhere', 0, 45, 40, '#6a4a4a', 'center', 'Poppins'); });
      etiqueta(ctx, t, a.d * 0.6, 'HEEL', 1160, 880, 70, '#ff4a4a', '#ffffff'); flecha(ctx, 1080, 880, 900, 950, F(a, 0.6, 0.8)); }),
  // Meanwhile, you're hopping around your kitchen,
  9: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.03, z1: 1.08, fx: 900, fy: 640, so: { hora: 'dia', nevera: true } }, (gy, c, t) => { const x = 960 + Math.sin(t * 1.6) * 520; const hop = Math.abs(Math.sin(t * 7)) * 90; const dir = Math.cos(t * 1.6) > 0 ? 1 : -1;
      lego(ctx, 1300, gy + 10, 0.7); lego(ctx, 600, gy + 14, 0.55, '#3a7ae8', 0.2);
      const choca = Math.abs(x - 1500) < 100; ctx.save(); ctx.translate(1500, gy); ctx.rotate(choca ? Math.sin(t * 30) * 0.08 : 0); rr(ctx, -60, -260, 120, 20, 6); volumen(ctx, '#a06a3a', -60, -260, 120, 20, 3); rr(ctx, -50, -240, 14, 240, 4); ctx.fill(); rr(ctx, 36, -240, 14, 240, 4); ctx.fill(); ctx.restore();
      TU(ctx, t, x, gy + 20, 0.92, { mood: 'miedo', salto: hop, lado: dir, mira: [dir * 0.5, 0], piernas: [0, -1.0], manoD: [110, -150], manoI: [-170, -330], incl: Math.sin(t * 7) * 0.08 });
      for (let i = 0; i < 3; i++) { const k = (t * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; texto(ctx, 'OW', x + (i - 1) * 120, gy - 560 - k * 160, 60, '#ff4a4a'); ctx.restore(); }
      ctx.save(); ctx.translate(760, 300); ctx.rotate(Math.sin(t * 14) * 0.06); taza()(ctx); ctx.restore(); }),
  // thinking it's just a normal, painful Monday morning.
  10: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.2, z1: 1.3, fx: 820, fy: 600 }, (gy, c, t) => { calendario(ctx, t, 1260, 330, 0.85, 'MON', 'MONDAY');
      ctx.save(); ctx.translate(560, 430); rr(ctx, -70, -130, 140, 170, 12); volumen(ctx, '#3a3a44', -70, -130, 140, 170, 4); rr(ctx, -40, -20, 80, 60, 8); volumen(ctx, '#d8e8f8', -40, -20, 80, 60, 2); const lv = (t * 0.3) % 1; ctx.fillStyle = '#6a3a1a'; ctx.fillRect(-36, 36 - lv * 50, 72, lv * 50); for (let i = 0; i < 2; i++) { const k = (t * 2 + i / 2) % 1; ctx.beginPath(); ctx.arc(0, -20 + k * 40, 6, 0, 7); ctx.fill(); } ctx.restore();
      TU(ctx, t, 860, gy + 60, 1.05, { mood: 'aburrido', sentado: 0, incl: 0.08, manoD: [-60, -60 + Math.sin(t * 5) * 20], manoI: [-140, -330], cabeza: 0.12, mira: [0.3, 0.3] }); sudor(ctx, t, 860, gy + 60, 1.05, { incl: 0.08, cabeza: 0.12 }, 1);
      pop(ctx, F(a, 0.3, 0.45), 1250, 680, () => { tarjeta(ctx, 0, 0, 440, 150, '#fff7d8', 0.05); plano(ctx, '"JUST MONDAY..."', 0, 0, 52); }); }),
  // Every feeling in your body,
  11: (ctx, a) => dato(ctx, a, (t) => { TU(ctx, t, 960, 1060, 1.35, { mood: 'neutral', manoD: [200, -260], manoI: [-200, -260], mira: [0, 0] });
      const ic = [['PAIN', '#ff4a4a', -1, -0.65], ['HEAT', '#ff9a3a', 1, -0.6], ['COLD', '#5ab0ff', -1, -0.25], ['TICKLE', '#ffd93d', 1, -0.2], ['HEARTBEAT', '#ff4a8a', -1, 0.15], ['BUTTERFLIES', '#b07ae8', 1, 0.2]];
      ic.forEach(([n, col, sx, yy], i) => { const k = F(a, 0.08 + i * 0.1, 0.22 + i * 0.1); const x = 960 + sx * 560, y = 560 + yy * 520; pop(ctx, k, x, y, () => { tarjeta(ctx, 0, 0, 380, 120, '#fbf6ea', sx * 0.03, col); plano(ctx, n, 0, 6, 54, col); }); if (k > 0.5) flecha(ctx, x - sx * 200, y, 960 + sx * 120, 560 + yy * 260, ease((k - 0.5) * 2), col, sx * 40, 8); }); }),
  // shared live with the person you most want to impress.
  12: (ctx, a) => dato(ctx, a, (t) => { TU(ctx, t, 420, 1000, 1.0, { mood: 'sorpresa', manoD: [160, -330], mira: [0.6, 0] }); MAYA(ctx, t, 1500, 1000, 1.0, { mood: 'sorpresa', manoI: [-160, -330], mira: [-0.6, 0] });
      hilo(ctx, t, 560, 560, 1360, 560, ease(F(a, 0.05, 0.4)), -160, 4); for (let i = 0; i < 3; i++) ondas(ctx, t + i * 0.3, 960, 400, '#ff4a8a', 30, 160, 1, 6);
      const b = Math.sin(t * 6) > 0; pop(ctx, F(a, 0.25, 0.4), 960, 180, () => { rr(ctx, -150, -50, 300, 100, 50); volumen(ctx, b ? '#ff2a3a' : '#c81a2a', -150, -50, 300, 100, 5); ctx.beginPath(); ctx.arc(-90, 0, 18, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); plano(ctx, 'LIVE', 30, 4, 64, '#ffffff'); });
      pop(ctx, F(a, 0.5, 0.65), 960, 820, () => { tarjeta(ctx, 0, 0, 520, 120, '#fff0f8', -0.03, '#ff4a8a'); plano(ctx, 'VIEWERS: 1 (HER)', 0, 4, 50, '#7a3cc0'); }); sonrojo(ctx, 420, 1000, 1.0, {}, F(a, 0.5, 0.8)); }),
  // Stay with me, because this goes from funny to dangerous fast,
  13: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.1, 0.85)); ctx.save(); ctx.translate(960, 760);
      for (let i = 0; i < 30; i++) { const a0 = Math.PI + i / 30 * Math.PI, a1 = Math.PI + (i + 1) / 30 * Math.PI; ctx.beginPath(); ctx.arc(0, 0, 520, a0, a1 + 0.01); ctx.arc(0, 0, 380, a1 + 0.01, a0, true); ctx.closePath(); ctx.fillStyle = `hsl(${120 - i * 4},75%,55%)`; ctx.fill(); }
      ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 8; ctx.beginPath(); ctx.arc(0, 0, 520, Math.PI, 0); ctx.stroke(); plano(ctx, 'FUNNY', -450, 70, 60, '#2a8a3a'); plano(ctx, 'DANGEROUS', 430, 70, 60, '#d62f2f');
      ctx.rotate(lerp(-1.3, 1.35, k) + Math.sin(t * 20) * 0.03 * k); rr(ctx, -12, -480, 24, 480, 12); volumen(ctx, '#2a2230', -12, -480, 24, 480, 3); ctx.restore(); ctx.beginPath(); ctx.arc(960, 760, 50, 0, 7); volumen(ctx, '#2a2230', 910, 710, 100, 100, 3);
      TU(ctx, t, 1640, 1060, 0.7, { mood: k > 0.6 ? 'miedo' : 'feliz', mira: [-0.6, -0.2], manoI: [-150, -300] }); if (k > 0.6) sudor(ctx, t, 1640, 1060, 0.7, {}, 2); if (k > 0.8) signo(ctx, t, 0, 1640, 560, '!', '#d62f2f'); }),
  // and the last ten seconds will make you check your pulse.
  14: (ctx, a) => dato(ctx, a, (t) => { const n = 10 - Math.floor(clamp(a.t / a.d, 0, 0.99) * 4);
      ctx.save(); ctx.translate(760, 640); ctx.rotate(-0.15); rr(ctx, -500, -110, 760, 220, 100); volumen(ctx, YOU.skin, -500, -110, 760, 220, 6); rr(ctx, -560, -130, 200, 260, 40); volumen(ctx, YOU.ropa, -560, -130, 200, 260, 5);
      for (let i = 0; i < 2; i++) { ctx.save(); ctx.translate(-60 + i * 70, -150 + Math.sin(t * 8) * 6); ctx.rotate(0.5); rr(ctx, -30, -150, 60, 200, 30); volumen(ctx, tono(YOU.skin, -0.04), -30, -150, 60, 200, 4); ctx.restore(); } ctx.restore();
      const bt = (t * 1.6) % 1; ondas(ctx, t * 1.6, 720, 600, '#ff4a6a', 40, 200, 2, 8);
      ctx.save(); ctx.strokeStyle = '#ff2a4a'; ctx.lineWidth = 10; ctx.lineJoin = 'round'; ctx.shadowColor = '#ff2a4a'; ctx.shadowBlur = 20; ctx.beginPath(); for (let x = 0; x <= 900; x += 10) { const p = ((x / 900) + t * 0.6) % 1; const y = Math.abs(p - 0.5) < 0.03 ? -150 * Math.sin((p - 0.47) / 0.06 * Math.PI * 2) : 0; x ? ctx.lineTo(500 + x, 260 + y) : ctx.moveTo(500 + x, 260 + y); } ctx.stroke(); ctx.restore(); void bt;
      cuentaAtras(ctx, t, 1560, 640, 1.2, n); etiqueta(ctx, t, a.d * 0.3, 'THE LAST 10 SECONDS', 1500, 860, 54, '#ffffff'); }),
  // First, the basics. You didn't sign up for this.
  15: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.08, z1: 1.16, fx: 760, fy: 640, so: { hora: 'noche' } }, (gy, c, t) => {
      ctx.save(); ctx.translate(560, 880); ctx.rotate(-Math.PI / 2 + 0.02); P(ctx, t, YOU, 0, 0, 0.72, { mood: 'neutral', cierra: true, manoD: [100, -220], manoI: [-90, -200] }); ctx.restore(); zzz(ctx, t, 520, 620);
      const u = ease(F(a, 0.1, 0.5)); ctx.save(); ctx.translate(lerp(1600, 1150, u), 520 + Math.sin(t * 2) * 20); ctx.rotate(Math.sin(t * 1.5) * 0.06); rr(ctx, -170, -230, 340, 460, 10); volumen(ctx, '#fbf6ea', -170, -230, 340, 460, 5); plano(ctx, 'CONTRACT', 0, -170, 50, '#2a2230');
      ctx.strokeStyle = '#b8b0a0'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-120, -110 + i * 40); ctx.lineTo(120 - (i % 2) * 40, -110 + i * 40); ctx.stroke(); } plano(ctx, 'SIGN HERE: ____', 0, 170, 32, '#6a5a4a', 'center', 'Poppins'); ctx.restore();
      sello(ctx, t, a.d * 0.65, 'NOT SIGNED', 1150, 600, 90); }),
  // You just woke up connected to her, somehow.
  16: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.1, z1: 1.2, fx: 760, fy: 600, so: { hora: 'dia' } }, (gy, c, t) => { const s = ease(F(a, 0, 0.35));
      P(ctx, t, YOU, 600, 960, 0.85, { mood: s > 0.8 ? 'sorpresa' : 'aburrido', sentado: 1, incl: lerp(-0.6, 0, s), manoD: [160, -420 + s * 40], manoI: [-160, -420], mira: [0.6, -0.1] });
      const hx = 600 + 160 * 0.85, hy = 960 - 380 * 0.85; hilo(ctx, t, hx, hy, 1600, 300, ease(F(a, 0.3, 0.75)), 80, 3); brillos(ctx, t, 1600, 300, 80, '#ffb0d8');
      pop(ctx, F(a, 0.7, 0.85), 1450, 760, () => { tarjeta(ctx, 0, 0, 360, 110, '#fff0f8', 0.03, '#ff4a8a'); plano(ctx, '...SOMEHOW', 0, 4, 54, '#7a3cc0'); }); }),
  // Your nerves send signals. Hers somehow mirror them instantly,
  17: (ctx, a) => dato(ctx, a, (t) => { const arbol = (x, col, d) => { ctx.save(); ctx.translate(x, 0); ctx.strokeStyle = col; ctx.lineCap = 'round';
        ctx.lineWidth = 18; ctx.beginPath(); ctx.moveTo(0, 260); ctx.lineTo(0, 860); ctx.stroke(); ctx.lineWidth = 8; for (let i = 0; i < 8; i++) { const y = 320 + i * 70; for (const sx of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, y); ctx.quadraticCurveTo(sx * 120, y - 10, sx * (200 + (i % 3) * 30), y + 40); ctx.stroke(); } }
        cerebro(ctx, t, 0, 200, 0.9, col === '#5a8ae8' ? '#b8ccf4' : '#e0c4f4'); for (let i = 0; i < 6; i++) { const k = (t * 0.9 + i / 6 + d) % 1; const y = lerp(860, 220, k), sx = i % 2 ? 1 : -1; ctx.save(); ctx.shadowColor = '#fff'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(sx * Math.min(200, Math.abs(Math.sin(k * 9)) * 180), y, 14, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); } ctx.restore(); };
      arbol(560, '#5a8ae8', 0); arbol(1360, '#a05ae0', 0); ctx.save(); ctx.setLineDash([24, 20]); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(960, 120); ctx.lineTo(960, 980); ctx.stroke(); ctx.restore();
      etiqueta(ctx, t, 0.2, 'YOU', 560, 960, 60, '#5a8ae8', '#ffffff'); etiqueta(ctx, t, 0.5, 'MAYA', 1360, 960, 60, '#a05ae0', '#ffffff'); pop(ctx, F(a, 0.45, 0.6), 960, 560, () => { tarjeta(ctx, 0, 0, 260, 110, '#ffffff', 0); plano(ctx, '0.0 s', 0, 4, 64, '#d62f2f'); }); }),
  // whether she's in class, at the mall, or fast asleep.
  18: (ctx, a) => dato(ctx, a, (t) => { const pan = (i, x, fn, txt) => { const k = F(a, 0.05 + i * 0.25, 0.2 + i * 0.25); pop(ctx, k, x, 520, () => { ctx.save(); ctx.rotate((i - 1) * 0.03); rr(ctx, -290, -330, 580, 660, 14); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.save(); rr(ctx, -270, -310, 540, 540, 8); ctx.clip(); fn(); ctx.restore(); ctx.lineWidth = 6; ctx.strokeStyle = '#2a2230'; rr(ctx, -290, -330, 580, 660, 14); ctx.stroke(); plano(ctx, txt, 0, 280, 52); ctx.restore(); }); };
      pan(0, 340, () => { ctx.fillStyle = '#c89566'; ctx.fillRect(-270, -310, 540, 540); rr(ctx, -200, -280, 400, 200, 6); volumen(ctx, '#f8f8f4', -200, -280, 400, 200, 3); grada(ctx, 60); MAYA(ctx, t, 0, 230, 0.6, { mood: 'neutral', sentado: 1, manoD: [60, -170], mira: [0, -0.3] }); grada(ctx, 150, '#7a4e32'); ondas(ctx, t, 0, -40, '#ff4a8a', 20, 120, 2, 5); }, 'IN CLASS');
      pan(1, 960, () => { ctx.fillStyle = '#f4e8f0'; ctx.fillRect(-270, -310, 540, 540); for (let i = 0; i < 3; i++) { rr(ctx, -260 + i * 180, -280, 160, 260, 6); volumen(ctx, ['#ffd0e0', '#d0e8ff', '#fff0b0'][i], -260 + i * 180, -280, 160, 260, 3); } MAYA(ctx, t, Math.sin(t) * 60, 230, 0.6, { mood: 'feliz', anda: t * 6, manoD: [100, -120], sostieneD: (c) => { rr(c, -40, 0, 80, 90, 6); volumen(c, '#ff7ab0', -40, 0, 80, 90, 3); } }); ondas(ctx, t + 0.3, Math.sin(t) * 60, -40, '#ff4a8a', 20, 120, 2, 5); }, 'AT THE MALL');
      pan(2, 1580, () => { ctx.fillStyle = '#2a2e5a'; ctx.fillRect(-270, -310, 540, 540); ctx.beginPath(); ctx.arc(160, -200, 50, 0, 7); ctx.fillStyle = '#fff4d0'; ctx.fill(); rr(ctx, -240, 40, 480, 120, 20); volumen(ctx, '#8a7ae0', -240, 40, 480, 120, 4); ctx.save(); ctx.translate(-120, 60); ctx.rotate(-Math.PI / 2); MAYA(ctx, t, 0, 0, 0.5, { mood: 'neutral', cierra: true }); ctx.restore(); rr(ctx, -150, 30, 400, 110, 30); volumen(ctx, '#c8b8f4', -150, 30, 400, 110, 4); zzz(ctx, t, -120, -40); ondas(ctx, t + 0.6, -120, -10, '#ff4a8a', 20, 120, 2, 5); }, 'FAST ASLEEP'); }),
  // You don't know that yet. All you know is your foot still throbs,
  19: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.5, z1: 1.62, fx: 900, fy: 860 }, (gy, c, t) => { const th = 1 + Math.max(0, Math.sin(t * 6)) * 0.06;
      ctx.save(); ctx.translate(900, gy - 40); ctx.scale(th, th); pie(ctx, 0, 0, 1.1, -0.05); ctx.restore(); const hx = 900 + 140, hy = gy - 80; ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(t * 6) * 0.3; ctx.beginPath(); ctx.ellipse(hx - 60, hy - 30, 90, 60, 0, 0, 7); ctx.fillStyle = '#ff4a4a'; ctx.fill(); ctx.restore(); ondas(ctx, t * 1.5, hx - 60, hy - 30, '#ff4a4a', 60, 200, 3, 8);
      const u = F(a, 0.2, 0.9); ctx.save(); ctx.strokeStyle = '#f4f0e0'; ctx.lineWidth = 50; ctx.lineCap = 'round'; for (let i = 0; i < Math.floor(u * 4); i++) { ctx.beginPath(); ctx.moveTo(900 - 40, gy - 220 + i * 40); ctx.lineTo(900 + 70, gy - 200 + i * 40); ctx.stroke(); } ctx.restore();
      for (const sx of [-1, 1]) { ctx.save(); ctx.translate(900 + sx * 140, gy - 260 + Math.sin(t * 5 + sx) * 20); ctx.rotate(sx * 0.4); rr(ctx, -50, -40, 100, 80, 36); volumen(ctx, YOU.skin, -50, -40, 100, 80, 4); ctx.restore(); } texto(ctx, 'THROB', 1350 + Math.sin(t * 6) * 6, 380, 90 * th, '#ff4a4a'); }),
  // and your toast is burning.
  20: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.6, z1: 1.75, fx: 1000, fy: 560 }, (gy, c, t) => { const q = F(a, 0, 0.8); rr(ctx, 400, 640, 1200, 60, 8); volumen(ctx, '#d8c8a8', 400, 640, 1200, 60, 4);
      tostadora(ctx, t, 1000, 650, 1.2, q, F(a, 0.82, 0.92)); if (q > 0.5) alarmaHumo(ctx, t, 1500, 220, 0.8, 1); }),
  // Smoke fills the kitchen. You wave a towel at it,
  21: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.05, z1: 1.12, fx: 900, fy: 560, post: (t) => { ctx.save(); for (let i = 0; i < 14; i++) { const k = (t * 0.12 + i / 14) % 1; ctx.globalAlpha = 0.25 + 0.2 * Math.sin(k * Math.PI); ctx.beginPath(); ctx.arc((hash(i) * 2200 + t * 40 * (i % 2 ? 1 : -1)) % 2200 - 140, 80 + hash(i + 4) * 500 + k * 80, 180 + hash(i + 9) * 120, 0, 7); ctx.fillStyle = '#6a6468'; ctx.fill(); } ctx.restore(); } }, (gy, c, t) => {
      tostadora(ctx, t, 600, 660, 0.7, 1, 0); alarmaHumo(ctx, t, 1300, 120, 0.9, 1); const sw = Math.sin(t * 9);
      TU(ctx, t, 1100, gy + 20, 0.95, { mood: 'esfuerzo', manoD: [150 + sw * 60, -440 - sw * 40], manoI: [-140, -200], sostieneD: (cc) => toalla(cc, t, 0, 0, 0.9, -1.2 + sw * 0.8), mira: [-0.3, -0.5], cabeza: -0.1 }); }),
  // coughing, and your eyes start watering.
  22: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.6, z1: 1.7, fx: 960, fy: 460, temblor: 0.4, tinte: ['#5a5458', 0.25] }, (gy, c, t) => { const tos = Math.abs(Math.sin(t * 7));
      const pose = { mood: 'esfuerzo', boca: tos > 0.6 ? 'o' : 'apretada', incl: tos * 0.08, cabeza: tos * 0.1, manoI: [-40, -380], manoD: [140, -240], sostieneD: (cc) => toalla(cc, t * 0.3, 0, 0, 0.6, 1.2) };
      TU(ctx, t, 960, gy + 120, 1.3, pose); lagrimas(ctx, t, 960, gy + 120, 1.3, pose); for (let i = 0; i < 4; i++) { const k = (t * 1.4 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(1080 + k * 260, 400 - k * 80 + i * 20, 30 + k * 60, 0, 7); ctx.fillStyle = '#8a8488'; ctx.fill(); ctx.restore(); }
      if (tos > 0.7) texto(ctx, 'COUGH!', 1360, 300, 80, '#4a4448'); }),
  // Across campus, Maya coughs too.
  23: (ctx, a) => lugar(ctx, a, pasilloU, { z0: 1.06, z1: 1.14, fx: 1000, fy: 600 }, (gy, c, t) => { const tos = F(a, 0.3, 0.38) > 0 ? Math.abs(Math.sin(t * 7)) : 0; const x = lerp(1400, 1000, ease(F(a, 0, 0.4)));
      transeuntes(ctx, t, 820, 0.62, 4, 1, 110); tablon(ctx, t, 1320, 380, 0.7);
      MAYA(ctx, t, x, gy, 0.9, { mood: tos > 0 ? 'esfuerzo' : 'feliz', anda: tos > 0 ? null : t * 6, lado: -1, boca: tos > 0.6 ? 'o' : undefined, incl: tos * 0.12, manoI: tos > 0 ? [60, -360] : [-60, -190], manoD: [70, -200], sostieneD: (cc) => { cc.save(); cc.rotate(tos * 0.3); libros(3)(cc); cc.restore(); } });
      if (tos > 0.5) { texto(ctx, 'COUGH!', x - 280, 360, 70, '#7a3cc0'); for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 0.6; ctx.beginPath(); ctx.arc(x - 160 - i * 30, 420 + Math.sin(i + t * 5) * 20, 10 + i * 4, 0, 7); ctx.fillStyle = '#d8d0e0'; ctx.fill(); ctx.restore(); } }
      etiqueta(ctx, t, 0.2, 'ACROSS CAMPUS', 320, 120, 56, '#ffffff'); }),
  // She rubs her eyes and looks around the hallway, totally confused.
  24: (ctx, a) => lugar(ctx, a, pasilloU, { z0: 1.4, z1: 1.5, fx: 960, fy: 480 }, (gy, c, t) => { const fase = a.t / a.d; const rub = fase < 0.45; const mira = Math.sin(t * 2.4);
      transeuntes(ctx, t, 760, 0.5, 3, 5, 80);
      const pose = rub ? { mood: 'esfuerzo', cierra: true, manoD: [50 + Math.sin(t * 12) * 14, -400], manoI: [-50 - Math.sin(t * 12) * 14, -400] } : { mood: 'sorpresa', mira: [mira * 0.8, 0], cabeza: mira * 0.15, manoD: [70, -200], sostieneD: libros(2) };
      MAYA(ctx, t, 960, gy + 260, 1.35, pose); if (rub) lagrimas(ctx, t, 960, gy + 260, 1.35, pose); if (!rub) { signo(ctx, t, a.d * 0.5, 700, 300, '?', '#7a3cc0'); signo(ctx, t, a.d * 0.6, 1220, 260, '?', '#7a3cc0'); } }),
  // Strange coincidence, you think. Then lunch arrives,
  25: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.03, z1: 1.1, fx: 960, fy: 600 }, (gy, c, t) => { const x = lerp(300, 1000, ease(F(a, 0, 0.7)));
      transeuntes(ctx, t, gy - 60, 0.6, 2, 3, 70); TU(ctx, t, x, gy + 20, 0.88, { mood: 'aburrido', anda: F(a, 0, 0.7) < 1 ? t * 6 : null, manoD: [90, -220], manoI: [-90, -220], sostieneD: bandeja(1), mira: [0.4, -0.2], cabeza: 0.06 });
      pop(ctx, F(a, 0.1, 0.25), x + 280, 300, () => { ctx.beginPath(); ctx.ellipse(0, 0, 260, 90, 0, 0, 7); volumen(ctx, '#ffffff', -260, -90, 520, 180, 5); plano(ctx, 'COINCIDENCE?', 0, 6, 56); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-200 + i * 40 - 60, 110 + i * 40, 18 - i * 4, 0, 7); volumen(ctx, '#ffffff', -260, 90, 60, 60, 3); } }); }),
  // and a friend dares you to eat one chip.
  26: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.25, z1: 1.38, fx: 960, fy: 620 }, (gy, c, t) => { const u = ease(F(a, 0.15, 0.55));
      P(ctx, t, JAKE, 1380, gy + 40, 0.95, { mood: 'feliz', manoD: [-200 - u * 120, -240], manoI: [-60, -200], mira: [-0.6, 0], habla: a.t > a.d * 0.55 });
      TU(ctx, t, 560, gy + 40, 0.95, { mood: 'sorpresa', manoD: [160, -240], mira: [0.6, 0.2] }); rr(ctx, 300, gy - 210, 1320, 40, 10); volumen(ctx, '#c8a878', 300, gy - 210, 1320, 40, 4);
      cajaChip(ctx, t, lerp(1250, 960, u), gy - 210, 0.7, 0); ctx.save(); ctx.translate(lerp(1250, 960, u), gy - 330); chip(0.9, Math.sin(t * 2) * 0.2)(ctx); ctx.restore(); brillos(ctx, t, lerp(1250, 960, u), gy - 330, 110, '#ff6a4a');
      bocadillo(ctx, t, a.d * 0.55, 1300, 280, 'ONE CHIP. I DARE YOU.', 46); sudor(ctx, t, 560, gy + 40, 0.95, {}, 1); }),
});

// ---------- piezas de los capítulos 2-3 ----------
// llamas que salen de un punto (boca) hacia arriba
function llamas(ctx, t, x, y, s = 1, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(s * k, s * k); for (let i = 0; i < 5; i++) { const fh = 150 + Math.sin(t * 11 + i * 2) * 30 - Math.abs(i - 2) * 30; const ox = (i - 2) * 26;
  ctx.beginPath(); ctx.moveTo(ox - 34, 0); ctx.quadraticCurveTo(ox - 40, -fh * 0.6, ox + Math.sin(t * 7 + i) * 16, -fh); ctx.quadraticCurveTo(ox + 40, -fh * 0.6, ox + 34, 0); ctx.closePath(); ctx.fillStyle = ['#ff4a1a', '#ff8a1a', '#ffd23a', '#ff8a1a', '#ff4a1a'][i]; ctx.fill(); } ctx.restore(); }
function guindilla(ctx, t, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot + Math.sin(t * 2) * 0.05); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-40, -150); ctx.bezierCurveTo(90, -150, 110, 20, 60, 120); ctx.quadraticCurveTo(40, 170, 70, 210); ctx.quadraticCurveTo(-10, 180, -20, 110); ctx.bezierCurveTo(-90, 40, -120, -110, -40, -150); ctx.closePath(); volumen(ctx, '#d81a1a', -120, -150, 230, 360, 6);
  ctx.beginPath(); ctx.moveTo(-30, -150); ctx.quadraticCurveTo(-10, -200, 30, -210); ctx.lineWidth = 22; ctx.strokeStyle = '#3a8a3a'; ctx.lineCap = 'round'; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -150, 70, 24, 0, 0, 7); volumen(ctx, '#4aa04a', -70, -174, 140, 48, 4); ctx.restore(); }
const leche = (inc = 0) => (c) => { c.save(); c.rotate(inc); rr(c, -36, -110, 72, 120, 6); volumen(c, '#f8f8f4', -36, -110, 72, 120, 3); c.beginPath(); c.moveTo(-36, -110); c.lineTo(0, -150); c.lineTo(36, -110); c.closePath(); volumen(c, '#e8e8e0', -36, -150, 72, 40, 3); c.fillStyle = '#4a8ad8'; c.fillRect(-36, -70, 72, 30); plano(c, 'MILK', 0, -54, 24, '#fff'); c.restore(); };
const vaso = (lleno = 1, col = '#bfe4ff') => (c) => { c.save(); c.beginPath(); c.moveTo(-34, -100); c.lineTo(-26, 0); c.lineTo(26, 0); c.lineTo(34, -100); c.closePath(); c.fillStyle = 'rgba(220,240,255,0.6)'; c.fill(); c.lineWidth = 5; c.strokeStyle = '#2a2230'; c.stroke(); c.save(); c.clip(); c.fillStyle = col; c.fillRect(-40, -100 * lleno, 80, 100 * lleno); c.restore(); c.restore(); };
const manzana = (mordida = 0) => (c) => { c.save(); c.beginPath(); c.arc(0, -40, 46, 0, 7); volumen(c, '#d83a3a', -46, -86, 92, 92, 4); if (mordida) { c.fillStyle = '#fff4d8'; c.beginPath(); c.arc(40, -50, 22, 0, 7); c.fill(); } c.fillStyle = '#5a3a1a'; c.fillRect(-3, -96, 6, 18); c.beginPath(); c.ellipse(14, -92, 14, 7, -0.4, 0, 7); c.fillStyle = '#4aa04a'; c.fill(); c.restore(); };
const botellaPicante = (c) => { c.save(); rr(c, -34, -150, 68, 150, 14); volumen(c, '#c81a1a', -34, -150, 68, 150, 4); rr(c, -14, -200, 28, 54, 6); volumen(c, '#2a8a3a', -14, -200, 28, 54, 3); rr(c, -28, -110, 56, 60, 6); volumen(c, '#fff4d8', -28, -110, 56, 60, 2); plano(c, 'HOT', 0, -80, 22, '#c81a1a'); c.restore(); };
// pantalla de chat del móvil (coordenadas de la pantalla del movil: -78..78 x -150..150)
function chat(c, t, msgs, cab = 'Unknown') { c.fillStyle = '#eef0f6'; c.fillRect(-80, -152, 160, 304); c.fillStyle = '#7a3cc0'; c.fillRect(-80, -152, 160, 40); plano(c, cab, 0, -130, 18, '#fff', 'center', 'Poppins');
  let y = -96; msgs.forEach(([txt, mio, k]) => { if (k <= 0) return; c.save(); c.globalAlpha = clamp(k * 2, 0, 1); c.font = '13px Poppins'; const lin = txt.split('|'); const h = 12 + lin.length * 16; const w = 120; const x = mio ? 74 - w : -74; rr(c, x, y, w, h, 10); c.fillStyle = mio ? '#4a8ad8' : '#ffffff'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#c8cce0'; c.stroke();
    c.fillStyle = mio ? '#fff' : '#2a2230'; c.textAlign = 'left'; c.textBaseline = 'top'; lin.forEach((l, i) => c.fillText(l, x + 8, y + 6 + i * 16)); c.restore(); y += h + 8; }); }
function movilGrande(ctx, t, x, y, s, dibuja, vibra = 0, rot = 0) { movil(ctx, x + (vibra ? Math.sin(t * 70) * 6 * vibra : 0), y, s, rot + (vibra ? Math.sin(t * 50) * 0.02 * vibra : 0), dibuja ? () => dibuja(ctx) : null); if (vibra) for (const sx of [-1, 1]) { ctx.save(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 6; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 20); for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(x, y, 210 * s + i * 30, sx > 0 ? -0.4 : Math.PI - 0.4, sx > 0 ? 0.4 : Math.PI + 0.4); ctx.stroke(); } ctx.restore(); } }
// mano grande sujetando un móvil (plano detalle)
function manoMovil(ctx, t, x, y, s, dibuja, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, 140, 300, 400, 80); volumen(ctx, YOU.ropa, -150, 140, 300, 400, 5); movil(ctx, 0, -60, 1.6, 0, dibuja ? () => dibuja(ctx) : null);
  for (const sx of [-1, 1]) { rr(ctx, sx * 150 - 50, 40, 100, 220, 50); volumen(ctx, YOU.skin, sx * 150 - 50, 40, 100, 220, 4); } const tp = o.teclea ? Math.sin(t * 16) * 14 : 0; for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 90, 120 + (sx > 0 ? tp : -tp)); ctx.rotate(sx * -0.5); rr(ctx, -26, -80, 52, 110, 26); volumen(ctx, o.hielo ? '#cfe8ff' : tono(YOU.skin, -0.03), -26, -80, 52, 110, 4); ctx.restore(); } ctx.restore(); }
// biblioteca: estanterías llenas, lámparas verdes, ventanal alto
function biblioteca(ctx, t, o = {}) { ctx.fillStyle = '#d8c4a0'; ctx.fillRect(-300, -300, AW + 600, AH + 600);
  for (let i = 0; i < 6; i++) { const x = -260 + i * 400; rr(ctx, x, 80, 360, 640, 6); volumen(ctx, '#7a4e2e', x, 80, 360, 640, 5); for (let f = 0; f < 5; f++) { const yy = 120 + f * 120; ctx.fillStyle = '#5a3420'; ctx.fillRect(x + 14, yy + 100, 332, 12); let bx = x + 20; let j = 0; while (bx < x + 330) { const bw = 18 + hash(i * 40 + f * 9 + j) * 22, bh = 70 + hash(i * 7 + f * 3 + j) * 28; const inc = hash(j + f + i) > 0.92 ? 0.15 : 0; ctx.save(); ctx.translate(bx, yy + 100); ctx.rotate(inc); rr(ctx, 0, -bh, bw, bh, 3); ctx.fillStyle = ['#a83a3a', '#3a5a9a', '#4a8a5a', '#c89a3a', '#6a4a8a', '#2a4a4a'][(i + f + j) % 6]; ctx.fill(); ctx.restore(); bx += bw + 3; j++; } } }
  if (o.ventana !== false) { rr(ctx, 860, 60, 200, 520, 100); ctx.fillStyle = '#bfe0f4'; ctx.fill(); ctx.lineWidth = 14; ctx.strokeStyle = '#f4ecd8'; ctx.stroke(); }
  ctx.fillStyle = '#9a6a42'; ctx.fillRect(-300, 720, AW + 600, 700); ctx.strokeStyle = 'rgba(60,30,10,0.25)'; ctx.lineWidth = 4; for (let y = 760; y < 1200; y += 60) { ctx.beginPath(); ctx.moveTo(-300, y); ctx.lineTo(AW + 300, y); ctx.stroke(); } return { gy: 1000 }; }
function mesaBiblio(ctx, t, x, y, w = 900, lampara = true) { rr(ctx, x - w / 2, y, w, 40, 8); volumen(ctx, '#8a5a32', x - w / 2, y, w, 40, 4); ctx.fillStyle = '#5a3420'; ctx.fillRect(x - w / 2 + 30, y + 40, 26, 300); ctx.fillRect(x + w / 2 - 56, y + 40, 26, 300);
  if (lampara) { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#c8a040'; ctx.fillRect(-6, -110, 12, 110); ctx.beginPath(); ctx.ellipse(0, -110, 90, 34, 0, Math.PI, 0); volumen(ctx, '#2a7a4a', -90, -144, 180, 34, 4); const g = ctx.createRadialGradient(0, -90, 5, 0, -40, 260); g.addColorStop(0, 'rgba(255,240,170,0.5)'); g.addColorStop(1, 'rgba(255,240,170,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(-90, -110); ctx.lineTo(-260, 10); ctx.lineTo(260, 10); ctx.lineTo(90, -110); ctx.fill(); ctx.restore(); } }
// cuarto de Maya de noche (morado, lucecitas, mantas)
function cuartoMaya(ctx, t, o = {}) { const g = ctx.createLinearGradient(0, 0, 0, AH); g.addColorStop(0, o.dia ? '#e8d8f4' : '#3a2a5a'); g.addColorStop(1, o.dia ? '#c8b0e0' : '#5a3a7a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, AW + 600, AH + 600);
  rr(ctx, 1300, 120, 440, 380, 14); ctx.fillStyle = o.dia ? '#bfe4ff' : '#1a1440'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = '#f4e4ff'; ctx.stroke(); ctx.fillStyle = '#f4e4ff'; ctx.fillRect(1512, 120, 16, 380); if (!o.dia) { ctx.beginPath(); ctx.arc(1640, 220, 40, 0, 7); ctx.fillStyle = '#fff4d0'; ctx.fill(); for (let i = 0; i < 12; i++) { ctx.fillStyle = `rgba(255,255,255,${0.4 + 0.6 * Math.abs(Math.sin(t * 2 + i))})`; ctx.fillRect(1320 + hash(i) * 400, 140 + hash(i + 3) * 300, 4, 4); } }
  ctx.strokeStyle = '#2a1030'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 90); ctx.quadraticCurveTo(600, 220, 1250, 90); ctx.stroke(); for (let i = 0; i < 12; i++) { const u = i / 11, x = u * 1250, y = 90 + Math.sin(u * Math.PI) * 64; ctx.save(); ctx.shadowColor = '#ffd25a'; ctx.shadowBlur = 20 + 10 * Math.sin(t * 3 + i); ctx.beginPath(); ctx.arc(x, y + 12, 10, 0, 7); ctx.fillStyle = i % 2 ? '#ffe27a' : '#ff9ac8'; ctx.fill(); ctx.restore(); }
  for (const [x, y, c] of [[200, 260, '#ff9ac8'], [360, 300, '#9ad0ff'], [240, 420, '#fff0a0']]) { rr(ctx, x, y, 120, 150, 6); volumen(ctx, c, x, y, 120, 150, 3); }
  ctx.fillStyle = o.dia ? '#b89ad0' : '#4a3060'; ctx.fillRect(-300, 760, AW + 600, 700); return { gy: 1000 }; }
function camaMaya(ctx, t, x, y, mantas = 3, tiembla = 0) { const dx = Math.sin(t * 40) * 8 * tiembla; ctx.save(); ctx.translate(x + dx, y); rr(ctx, -420, -60, 840, 160, 20); volumen(ctx, '#8a6aa8', -420, -60, 840, 160, 5); rr(ctx, -440, -300, 60, 400, 20); volumen(ctx, '#6a4a88', -440, -300, 60, 400, 4); rr(ctx, 380, -180, 60, 280, 20); volumen(ctx, '#6a4a88', 380, -180, 60, 280, 4); ctx.restore(); }
function mantas(ctx, t, x, y, n = 3, tiembla = 0, vuela = 0) { const col = ['#ff9ac8', '#9ad0ff', '#c8b8f4']; for (let i = n - 1; i >= 0; i--) { const dx = Math.sin(t * 40 + i) * 8 * tiembla; ctx.save(); ctx.translate(x + dx + vuela * (i + 1) * 120, y - i * 24 - vuela * (i + 1) * 80); ctx.rotate(vuela * (i - 1) * 0.3); rr(ctx, -340, -70, 680, 140, 40); volumen(ctx, col[i], -340, -70, 680, 140, 4); ctx.restore(); } }
function termostato(ctx, t, x, y, s, txt = '70°F') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -110, -150, 220, 300, 30); volumen(ctx, '#f4f4f0', -110, -150, 220, 300, 5); rr(ctx, -80, -110, 160, 100, 12); ctx.fillStyle = '#1a2a3a'; ctx.fill(); ctx.save(); ctx.shadowColor = '#7affc8'; ctx.shadowBlur = 20; plano(ctx, txt, 0, -58, 64, '#7affc8'); ctx.restore(); ctx.beginPath(); ctx.arc(0, 70, 50, 0, 7); volumen(ctx, '#c8ccd4', -50, 20, 100, 100, 4); ctx.restore(); }
function calentador(ctx, t, x, y, s, roto = 0) { ctx.save(); ctx.translate(x + (roto ? Math.sin(t * 50) * 4 * roto : 0), y); ctx.scale(s, s); rr(ctx, -130, -460, 260, 460, 60); volumen(ctx, '#c8ccd4', -130, -460, 260, 460, 6); rr(ctx, -40, -120, 80, 60, 8); ctx.fillStyle = '#1a1a24'; ctx.fill(); ctx.fillStyle = roto ? '#ff3a3a' : '#5aff8a'; ctx.beginPath(); ctx.arc(0, -90, 12, 0, 7); ctx.fill(); ctx.fillStyle = '#8a8e96'; ctx.fillRect(-90, -500, 26, 50); ctx.fillRect(64, -500, 26, 50); ctx.restore(); }
// chorro de agua helada en agujas
function agujasHielo(ctx, t, x, y, w, h) { ctx.save(); ctx.strokeStyle = '#9ad8ff'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let i = 0; i < 28; i++) { const k = (t * 2.2 + hash(i)) % 1; const xx = x - w / 2 + hash(i + 3) * w + k * (hash(i + 5) - 0.5) * 120; const yy = y + k * h; ctx.globalAlpha = 1 - k * 0.4; ctx.beginPath(); ctx.moveTo(xx, yy); ctx.lineTo(xx - 6, yy + 50); ctx.stroke(); ctx.fillStyle = '#e8f8ff'; ctx.beginPath(); ctx.moveTo(xx - 6, yy + 50); ctx.lineTo(xx - 12, yy + 70); ctx.lineTo(xx, yy + 60); ctx.fill(); } ctx.restore(); }
function vapor(ctx, t, x, y, k = 1) { ctx.save(); for (let i = 0; i < 3; i++) { const kk = (t * 0.9 + i / 3) % 1; ctx.globalAlpha = (1 - kk) * 0.7 * k; ctx.beginPath(); ctx.arc(x + kk * 60, y - kk * 60, 14 + kk * 30, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); } ctx.restore(); }
const pellizco = (ctx, t, x, y, s = 1) => { const k = Math.abs(Math.sin(t * 4)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * (40 - k * 24), 0); ctx.rotate(sx * 0.4); rr(ctx, -18, -70, 36, 80, 18); volumen(ctx, YOU.skin, -18, -70, 36, 80, 3); ctx.restore(); } ctx.restore(); };
// texto que se va escribiendo
const escribe = (txt, k) => txt.slice(0, Math.floor(txt.length * clamp(k, 0, 1)));

// ===================== CAPÍTULO 2 · THE CHIP (27-58) =====================
Object.assign(A, {
  // It's a Carolina Reaper chip, one of the hottest peppers on Earth,
  27: (ctx, a) => dato(ctx, a, (t) => { guindilla(ctx, t, 760, 560, 1.6, -0.2); llamas(ctx, t, 760, 260, 1.4, 0.6 + 0.2 * Math.sin(t * 4)); for (let i = 0; i < 8; i++) { const an = i / 8 * 6.283 + t * 0.5; ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#ff6a1a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(760 + Math.cos(an) * 340, 560 + Math.sin(an) * 340); ctx.lineTo(760 + Math.cos(an) * 420, 560 + Math.sin(an) * 420); ctx.stroke(); ctx.restore(); }
      pop(ctx, F(a, 0.15, 0.3), 1400, 380, () => { tarjeta(ctx, 0, 0, 560, 150, '#fff0e8', 0.03, '#d81a1a'); plano(ctx, 'CAROLINA REAPER', 0, 6, 64, '#c81a1a'); });
      pop(ctx, F(a, 0.45, 0.6), 1400, 660, () => { ctx.beginPath(); ctx.arc(-170, 0, 70, 0, 7); volumen(ctx, '#5aa0e0', -240, -70, 140, 140, 4); ctx.fillStyle = '#6ac06a'; ctx.beginPath(); ctx.ellipse(-190, -20, 30, 22, 0.4, 0, 7); ctx.ellipse(-140, 25, 24, 18, 0, 0, 7); ctx.fill(); plano(ctx, '#1 HOTTEST', 70, 0, 64, '#2a2230'); }); }, '#fff4e0', '#f4d4b0'),
  // rated at more than a million heat units.
  28: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.05, 0.8)); const n = Math.floor(k * 1000000);
      [['BELL PEPPER', 0.02, '#6ac06a'], ['JALAPEÑO', 0.08, '#4a9a4a'], ['CAROLINA REAPER', k, '#d81a1a']].forEach(([nm, v, col], i) => { const y = 330 + i * 200; plano(ctx, nm, 560, y, 54, '#2a2230', 'right'); rr(ctx, 620, y - 50, 1100 * Math.max(v, 0.01), 100, 20); volumen(ctx, col, 620, y - 50, 1100 * Math.max(v, 0.01), 100, 4); if (i === 2 && k > 0.2) llamas(ctx, t, 620 + 1100 * v, y - 40, 0.6, 1); });
      texto(ctx, n.toLocaleString('en-US') + '+', 1160, 900, 110, '#c81a1a'); plano(ctx, 'HEAT UNITS', 1160, 990, 44, '#6a4a4a', 'center', 'Poppins'); if (k > 0.95) sello(ctx, t, a.d * 0.82, 'EXTREME', 1600, 160, 80); }, '#fff4e0', '#f4d4b0'),
  // Your friend films you. Three, two, one,
  29: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.2, z1: 1.3, fx: 960, fy: 600 }, (gy, c, t) => { const n = 3 - Math.floor(clamp(a.t / a.d, 0, 0.99) * 3);
      transeuntes(ctx, t, gy - 80, 0.55, 2, 6, 60); TU(ctx, t, 640, gy + 40, 0.95, { mood: 'miedo', manoD: [120, -330 + Math.sin(t * 10) * 6], sostieneD: chip(0.6, 0.2), mira: [0.2, -0.3] }); sudor(ctx, t, 640, gy + 40, 0.95, {}, 2);
      P(ctx, t, JAKE, 1320, gy + 40, 0.95, { mood: 'feliz', manoD: [-160, -360], manoI: [-120, -330], sostieneD: (cc) => { cc.save(); cc.scale(0.45, 0.45); movil(cc, 0, 0, 1, 0, () => { cc.fillStyle = '#2a2230'; cc.fillRect(-80, -152, 160, 304); cc.fillStyle = Math.sin(t * 6) > 0 ? '#ff2a2a' : '#7a1a1a'; cc.beginPath(); cc.arc(-40, -120, 12, 0, 7); cc.fill(); plano(cc, 'REC', 10, -118, 26, '#fff'); }); cc.restore(); }, mira: [-0.6, 0], habla: true });
      pop(ctx, ph(a.t, (3 - n) * a.d / 3, (3 - n) * a.d / 3 + 0.3), 960, 300, () => { ctx.beginPath(); ctx.arc(0, 0, 110, 0, 7); volumen(ctx, '#ffd93d', -110, -110, 220, 220, 6); plano(ctx, String(n), 0, 8, 150, '#2a2230'); }); }),
  // and you pop the whole chip in your mouth.
  30: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.7, z1: 1.8, fx: 960, fy: 540, sube: 200 }, (gy, c, t) => { const u = ease(F(a, 0.1, 0.55)); const dentro = u >= 1;
      const pose = { mood: dentro ? 'neutral' : 'sorpresa', boca: dentro ? 'apretada' : 'o', manoD: [lerp(160, 40, u), lerp(-300, -440, u)], sostieneD: dentro ? null : chip(0.55, u), mira: [0, 0.1] }; TU(ctx, t, 960, gy + 200, 1.3, pose);
      if (dentro) { const h = cabeza(960, gy + 200, 1.3, pose); for (const sx of [-1, 1]) { ctx.beginPath(); ctx.ellipse(h.hx + sx * h.r * 0.62, h.hy + h.r * 0.42, h.r * 0.22, h.r * 0.18, 0, 0, 7); ctx.fillStyle = 'rgba(242,190,160,0.9)'; ctx.fill(); } etiqueta(ctx, t, a.d * 0.6, 'CRUNCH', 1400, 300, 80, '#ffffff'); } }),
  // First, nothing. Then your tongue ignites,
  31: (ctx, a) => lugar(ctx, a, 'cafeteria', { post: (t) => { etiqueta(ctx, t, a.d * 0.6, 'TONGUE: ON FIRE', 1500, 160, 60, '#ff6a1a', '#ffffff'); },  z0: 1.55, z1: 1.7, fx: 960, fy: 540, sube: 180, temblor: F(a, 0.45, 0.5) > 0 ? 0.5 : 0 }, (gy, c, t) => { const ig = F(a, 0.45, 0.6);
      const pose = { mood: ig > 0 ? 'miedo' : 'neutral', boca: ig > 0 ? 'grito' : undefined, mira: [0, ig ? -0.2 : 0], manoD: ig ? [140, -440] : [100, -200], manoI: ig ? [-140, -440] : [-100, -200] }; TU(ctx, t, 960, gy + 160, 1.25, pose);
      const h = cabeza(960, gy + 160, 1.25, pose); if (ig <= 0) { plano(ctx, '...', 1300, 300, 90); relojArena(ctx, t, 1460, 520, 0.5, F(a, 0, 0.45)); } else { llamas(ctx, t, h.hx, h.hy + h.r * 0.5, 1.5, ig);  } }),
  // your ears ring, and sweat pours down your forehead.
  32: (ctx, a) => lugar(ctx, a, 'cafeteria', { post: (t) => { texto(ctx, 'EEEEEEEE', 1550, 160 + Math.sin(t * 30) * 4, 64, '#c8a020'); },  z0: 1.6, z1: 1.68, fx: 960, fy: 540, sube: 180, tinte: ['#ff6a3a', 0.08] }, (gy, c, t) => { const pose = { mood: 'esfuerzo', incl: Math.sin(t * 3) * 0.05, manoD: [150, -460], manoI: [-150, -460] }; TU(ctx, t, 960, gy + 160, 1.25, pose); const h = cabeza(960, gy + 160, 1.25, pose);
      for (const sx of [-1, 1]) ondas(ctx, t * 2, h.hx + sx * h.r * 1.15, h.hy, '#ffd93d', 20, 180, 3, 8); sudor(ctx, t, 960, gy + 160, 1.25, pose, 6);  llamas(ctx, t, h.hx, h.hy + h.r * 0.5, 0.9, 1); }),
  // Your face turns red. Tears stream down your cheeks.
  33: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.8, z1: 1.9, fx: 960, fy: 540, sube: 240 }, (gy, c, t) => { const pose = { mood: 'triste', boca: 'grito', manoD: [100, -240], manoI: [-100, -240] }; TU(ctx, t, 960, gy + 200, 1.3, pose); const h = cabeza(960, gy + 200, 1.3, pose); const r = ease(F(a, 0, 0.5));
      ctx.save(); ctx.globalAlpha = 0.55 * r; ctx.globalCompositeOperation = 'multiply'; ctx.beginPath(); ctx.arc(h.hx, h.hy, h.r * 1.02, 0, 7); ctx.fillStyle = '#ff3a3a'; ctx.fill(); ctx.restore(); lagrimas(ctx, t, 960, gy + 200, 1.3, pose); for (let i = 0; i < 3; i++) humo(ctx, t + i, h.hx + (i - 1) * 200, h.hy - h.r * 0.8, 0.4, '#ffffff'); }),
  // You'd pay a hundred dollars for a glass of milk.
  34: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.15, z1: 1.25, fx: 960, fy: 640 }, (gy, c, t) => { rr(ctx, 1100, gy - 230, 700, 40, 10); volumen(ctx, '#c8a878', 1100, gy - 230, 700, 40, 4); ctx.save(); ctx.translate(1440, gy - 230); ctx.scale(1.6, 1.6); vaso(1, '#fbfbf4')(ctx); ctx.restore(); brillos(ctx, t, 1440, gy - 330, 120);
      pop(ctx, F(a, 0.2, 0.35), 1440, gy - 520, () => { tarjeta(ctx, 0, 0, 260, 110, '#e8ffd8', 0.05, '#2a8a3a'); plano(ctx, '$100', 0, 6, 80, '#2a8a3a'); });
      TU(ctx, t, 780, gy + 40, 0.95, { mood: 'triste', incl: 0.25, manoD: [260, -260 + Math.sin(t * 5) * 20], manoI: [200, -300], piernas: [0.3, -0.3], mira: [0.8, 0] });
      for (let i = 0; i < 5; i++) { const k = (t * 0.6 + i / 5) % 1; ctx.save(); ctx.translate(780 + 200 + k * 360, gy - 440 + Math.sin(k * 6 + i) * 60 + k * 120); ctx.rotate(k * 4 + i); rr(ctx, -50, -24, 100, 48, 4); volumen(ctx, '#8ac87a', -50, -24, 100, 48, 2); plano(ctx, '$', 0, 2, 30, '#2a6a2a'); ctx.restore(); } }),
  // Across the cafeteria,
  35: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.05, z1: 1.18, fx: lerp(500, 1400, ease(U(a))), fy: 600 }, (gy, c, t) => { TU(ctx, t, 260, gy + 40, 0.8, { mood: 'triste', manoD: [90, -330], sostieneD: vaso(0.3, '#fbfbf4'), mira: [0.3, 0] });
      transeuntes(ctx, t, gy, 0.75, 3, 2, 140); rr(ctx, 1260, gy - 180, 620, 30, 8); volumen(ctx, '#c8a878', 1260, gy - 180, 620, 30, 4); MAYA(ctx, t, 1560, gy + 40, 0.8, { mood: 'feliz', sentado: 1, manoD: [80, -200], sostieneD: manzana(0), mira: [-0.2, -0.1] }); P(ctx, t, PRIYA, 1780, gy + 40, 0.8, { mood: 'feliz', sentado: 1, mira: [-0.6, 0], habla: true });
      etiqueta(ctx, t, 0.2, 'ACROSS THE CAFETERIA', 960, 120, 60, '#ffffff'); flecha(ctx, 420, 240, 1500, 300, F(a, 0.2, 0.7), '#ff4a8a', -120, 10); }),
  // Maya takes one bite of a plain apple and suddenly starts sweating.
  36: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.5, z1: 1.6, fx: 960, fy: 540, sube: 200 }, (gy, c, t) => { const m = F(a, 0.15, 0.3), s = F(a, 0.4, 0.6); const pose = { mood: s > 0 ? 'sorpresa' : 'feliz', manoD: [lerp(110, 60, m) - m * 40, lerp(-260, -430, m < 1 ? m : 1 - s * 0.6)], sostieneD: manzana(m >= 1 ? 1 : 0), mira: [0, 0] };
      rr(ctx, 400, gy - 40, 1100, 40, 8); volumen(ctx, '#c8a878', 400, gy - 40, 1100, 40, 4); MAYA(ctx, t, 960, gy + 180, 1.2, pose); if (s > 0) sudor(ctx, t, 960, gy + 180, 1.2, pose, 4); if (m >= 1 && s <= 0) etiqueta(ctx, t, a.d * 0.3, 'CRUNCH', 1400, 260, 60, '#ffffff'); }),
  // Her eyes water. Her face flushes.
  37: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.85, z1: 1.95, fx: 960, fy: 540, sube: 260 }, (gy, c, t) => { const pose = { mood: 'triste', boca: 'o', mira: [0, 0] }; MAYA(ctx, t, 960, gy + 220, 1.3, pose); lagrimas(ctx, t, 960, gy + 220, 1.3, pose); const h = cabeza(960, gy + 220, 1.3, pose);
      ctx.save(); ctx.globalAlpha = 0.4 * ease(F(a, 0.3, 0.8)); ctx.globalCompositeOperation = 'multiply'; ctx.beginPath(); ctx.arc(h.hx, h.hy, h.r, 0, 7); ctx.fillStyle = '#ff3a5a'; ctx.fill(); ctx.restore(); rubor(ctx, h.hx, h.hy, h.r, F(a, 0.3, 0.6)); }),
  // She fans her mouth and gulps her water while her friends ask what's wrong.
  38: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.3, z1: 1.38, fx: 1000, fy: 540, sube: 160 }, (gy, c, t) => { const bebe = a.t > a.d * 0.5; rr(ctx, 300, gy - 160, 1400, 40, 8); volumen(ctx, '#c8a878', 300, gy - 160, 1400, 40, 4);
      const pose = bebe ? { mood: 'esfuerzo', cierra: true, cabeza: -0.25, manoD: [60, -470], sostieneD: (cc) => { cc.save(); cc.rotate(2.4); vaso(0.6)(cc); cc.restore(); } } : { mood: 'miedo', boca: 'grito', manoD: [120 + Math.sin(t * 20) * 40, -420], manoI: [-60, -200] };
      MAYA(ctx, t, 1000, gy + 60, 1.0, { sentado: 1, ...pose }); llamas(ctx, t, 1000, gy - 300, 0.4, bebe ? 0.3 : 0.7);
      P(ctx, t, PRIYA, 1500, gy + 60, 0.95, { mood: 'sorpresa', sentado: 1, mira: [-0.7, 0], manoI: [-180, -300], habla: true }); P(ctx, t, ALUMNOS[2], 520, gy + 60, 0.95, { mood: 'sorpresa', sentado: 1, mira: [0.7, 0], habla: true });
      bocadillo(ctx, t, 0.3, 1560, 260, "WHAT'S WRONG?!", 44); }),
  // She says, I have no idea.
  39: (ctx, a) => lugar(ctx, a, 'cafeteria', { post: (t) => { bocadillo(ctx, t, 0.25, 1450, 200, 'I HAVE NO IDEA.', 52); },  z0: 1.5, z1: 1.58, fx: 960, fy: 540, sube: 160 }, (gy, c, t) => { const enc = Math.abs(Math.sin(t * 2)) * 30;
      MAYA(ctx, t, 960, gy + 180, 1.15, { mood: 'triste', habla: true, manoD: [190, -340 - enc], manoI: [-190, -340 - enc], mira: [0.2, 0] });  signo(ctx, t, a.d * 0.5, 620, 240, '?', '#7a3cc0'); }),
  // It feels like my mouth is on fire. And the apple is plain.
  40: (ctx, a) => dato(ctx, a, (t) => { MAYA(ctx, t, 600, 1080, 1.2, { mood: 'miedo', boca: 'grito', manoD: [160, -380], manoI: [-160, -380] }); llamas(ctx, t, 600 + 0, 1080 - 380 * 1.2 + 60, 1.2, 1);
      ctx.save(); ctx.translate(1380, 620); ctx.scale(3, 3); manzana(1)(ctx); ctx.restore(); pop(ctx, F(a, 0.5, 0.65), 1380, 820, () => { tarjeta(ctx, 0, 0, 380, 120, '#ffffff', -0.03); plano(ctx, '100% PLAIN', 0, 6, 60, '#2a8a3a'); }); if (F(a, 0.6, 0.8) > 0) { signo(ctx, t, a.d * 0.7, 1380, 260, '?', '#c81a1a'); } }),
  // You chug milk. The burn finally fades, and across the room,
  41: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.35, z1: 1.45, fx: 960, fy: 500 }, (gy, c, t) => { const k = F(a, 0.1, 0.7); const pose = { mood: 'esfuerzo', cierra: true, cabeza: -0.3, incl: -0.08, manoD: [40, -500], sostieneD: (cc) => { cc.save(); cc.rotate(2.6); cc.scale(1.2, 1.2); leche()(cc); cc.restore(); } };
      TU(ctx, t, 960, gy + 120, 1.1, pose); const h = cabeza(960, gy + 120, 1.1, pose); llamas(ctx, t, h.hx + 80, h.hy + 80, 0.8, 1 - k); for (let i = 0; i < 3; i++) { const kk = (t * 1.5 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - kk; texto(ctx, 'GULP', 1350 + i * 30, 380 - kk * 140, 60, '#4a8ad8'); ctx.restore(); }
      barra(ctx, 300, 160, 500, 50, 1 - k, '#f4e8d8', '#ff4a1a'); plano(ctx, 'BURN', 550, 120, 44, '#c81a1a'); }),
  // so does hers, slowly, minute by minute.
  42: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.4, z1: 1.5, fx: 1000, fy: 480 }, (gy, c, t) => { const k = F(a, 0.05, 0.95); const pose = { mood: k > 0.7 ? 'neutral' : 'triste', manoD: [100, -260], sostieneD: vaso(1 - k * 0.8), manoI: [-100, -240], mira: [-0.2, 0] };
      MAYA(ctx, t, 760, gy + 140, 1.1, pose); const h = cabeza(760, gy + 140, 1.1, pose); llamas(ctx, t, h.hx, h.hy + h.r * 0.5, 0.8, 1 - k);
      ctx.save(); ctx.translate(1400, 420); ctx.beginPath(); ctx.arc(0, 0, 170, 0, 7); volumen(ctx, '#fbf6ea', -170, -170, 340, 340, 6); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 10; ctx.lineCap = 'round'; const an = k * 6.283 * 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(an) * 130, -Math.cos(an) * 130); ctx.stroke(); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(an / 12) * 80, -Math.cos(an / 12) * 80); ctx.stroke(); ctx.restore();
      plano(ctx, 'MINUTE BY MINUTE', 1400, 660, 50); }),
  // Two days in, you're starting to notice.
  43: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.15, z1: 1.25, fx: 800, fy: 600, so: { hora: 'dia' } }, (gy, c, t) => { calendario(ctx, t, 1500, 330, 0.9, 'DAY 2', 'MONDAY+2', F(a, 0.05, 0.25));
      TU(ctx, t, 760, gy + 20, 0.95, { mood: 'neutral', manoD: [60, -400], manoI: [-80, -200], cabeza: 0.15, mira: [0.4, -0.4] }); pop(ctx, F(a, 0.35, 0.5), 1060, 300, () => { ctx.beginPath(); ctx.ellipse(0, 0, 200, 120, 0, 0, 7); volumen(ctx, '#ffffff', -200, -120, 400, 240, 5); MAYA(ctx, t, 0, 100, 0.35, { mood: 'sorpresa' }); signo(ctx, t, 0, 120, -40, '?', '#7a3cc0'); }); }),
  // Every time something happens to you, Maya reacts a second later.
  44: (ctx, a) => dato(ctx, a, (t) => { ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 8; for (const y of [380, 760]) { ctx.beginPath(); ctx.moveTo(240, y); ctx.lineTo(1780, y); ctx.stroke(); } plano(ctx, 'YOU', 160, 380, 50, '#2f5fd0'); plano(ctx, 'MAYA', 160, 760, 50, '#7a3cc0');
      const cab = t * 260 % 1540; ctx.save(); ctx.strokeStyle = 'rgba(214,47,47,0.6)'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(240 + cab, 300); ctx.lineTo(240 + cab, 840); ctx.stroke(); ctx.restore();
      [['LEGO', 380], ['CHIP', 860], ['SMOKE', 1340]].forEach(([n, x], i) => { const k = F(a, 0.05 + i * 0.25, 0.15 + i * 0.25); pop(ctx, k, x, 380, () => { ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); volumen(ctx, '#5a8ae8', -60, -60, 120, 120, 4); plano(ctx, n, 0, 4, 28, '#fff'); });
        pop(ctx, F(a, 0.12 + i * 0.25, 0.22 + i * 0.25), x + 120, 760, () => { ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); volumen(ctx, '#a05ae0', -60, -60, 120, 120, 4); plano(ctx, n, 0, 4, 28, '#fff'); }); flecha(ctx, x, 450, x + 110, 690, F(a, 0.1 + i * 0.25, 0.2 + i * 0.25), '#d62f2f', 30, 8); if (k > 0) plano(ctx, '+1 s', x + 150, 570, 40, '#d62f2f'); }); }),
  // But you have no idea she's noticing too.
  45: (ctx, a) => partida(ctx, a, (t) => mitad(ctx, t, pasilloU, { z0: 1.15, z1: 1.2, fx: 960, fy: 600 }, (gy) => { TU(ctx, t, 960 + Math.sin(t) * 40, gy + 40, 0.95, { mood: 'feliz', anda: t * 5, manoD: [90, -220], sostieneD: bandeja(1), mira: [0.4, -0.3] }); texto(ctx, '♪', 1150, 380 + Math.sin(t * 3) * 20, 70, '#2f5fd0'); }),
      (t) => mitad(ctx, t, cuartoMaya, { z0: 1.15, z1: 1.22, fx: 960, fy: 600, dia: true }, (gy) => { MAYA(ctx, t, 960, gy + 60, 1.0, { mood: 'enfado', manoD: [60, -380], manoI: [-80, -260], cabeza: -0.1, mira: [-0.6, 0] }); lupa(ctx, 760, 420 + Math.sin(t * 2) * 20, 0.8, 0.5); }), { etq: ['CLUELESS', 'NOTICING'] }),
  // And she's way better at connecting the dots.
  46: (ctx, a) => lugar(ctx, a, cuartoMaya, { z0: 1.1, z1: 1.18, fx: 900, fy: 520, dia: true }, (gy, c, t) => { ctx.save(); ctx.translate(900, 420); rr(ctx, -440, -260, 880, 520, 12); volumen(ctx, '#c8945a', -440, -260, 880, 520, 6);
      const pts = [[-320, -160, 'LEGO?'], [-40, -180, 'CHIP?'], [260, -140, 'SMOKE?'], [-200, 120, 'COUGH'], [160, 140, 'HIM?']]; const k = F(a, 0.15, 0.85); ctx.strokeStyle = '#d62f2f'; ctx.lineWidth = 6; ctx.beginPath(); pts.forEach(([x, y], i) => { if (i / (pts.length - 1) <= k) i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); }); ctx.stroke();
      pts.forEach(([x, y, n], i) => { ctx.save(); ctx.translate(x, y); ctx.rotate((hash(i) - 0.5) * 0.2); rr(ctx, -90, -50, 180, 100, 4); volumen(ctx, i === 4 ? '#ffd8e8' : '#fff7d0', -90, -50, 180, 100, 2); plano(ctx, n, 0, 4, 34, i === 4 ? '#d62f2f' : '#2a2230'); ctx.beginPath(); ctx.arc(0, -44, 9, 0, 7); ctx.fillStyle = '#d62f2f'; ctx.fill(); ctx.restore(); }); ctx.restore();
      const px = lerp(400, 1100, k); MAYA(ctx, t, 1500, gy + 60, 1.0, { mood: 'enfado', manoI: [-300 + (px - 1100) * 0.2, -380], mira: [-0.7, -0.3] }); }),
  // Next morning, 6 a.m. Your water heater breaks,
  47: (ctx, a) => lugar(ctx, a, 'bano', { z0: 1.1, z1: 1.2, fx: 1000, fy: 560, base: '#dfeef0' }, (gy, c, t) => { const r = F(a, 0.45, 0.55); calentador(ctx, t, 1500, gy - 60, 1.0, r > 0 ? 1 : 0); if (r > 0) { impacto(ctx, t, 1500, gy - 380, r, 150, '#ff8a3a'); humo(ctx, t, 1500, gy - 560, 0.6, '#ffffff'); sello(ctx, t, a.d * 0.55, 'BROKEN', 1500, 300, 70); }
      ctx.save(); ctx.translate(380, 300); rr(ctx, -150, -60, 300, 120, 16); volumen(ctx, '#1a1a24', -150, -60, 300, 120, 4); ctx.save(); ctx.shadowColor = '#ff3a3a'; ctx.shadowBlur = 20; plano(ctx, Math.sin(t * 4) > -0.6 ? '6:00' : '6 00', 0, 6, 80, '#ff3a3a'); ctx.restore(); ctx.restore();
      TU(ctx, t, 820, gy + 20, 0.9, { mood: 'aburrido', cierra: a.t < a.d * 0.4, anda: t * 3, manoD: [60, -400 + Math.sin(t * 3) * 10], mira: [0.5, 0] }); }),
  // and the shower hits you like a thousand tiny ice needles.
  48: (ctx, a) => lugar(ctx, a, 'bano', { z0: 1.3, z1: 1.4, fx: 960, fy: 480, temblor: 0.5, tinte: ['#8ad0ff', 0.12] }, (gy, c, t) => { ctx.save(); ctx.translate(960, 140); rr(ctx, -20, -100, 40, 120, 8); volumen(ctx, '#c0c4cc', -20, -100, 40, 120, 3); ctx.beginPath(); ctx.ellipse(0, 30, 90, 30, 0, 0, 7); volumen(ctx, '#c0c4cc', -90, 0, 180, 60, 4); ctx.restore();
      const salto = Math.abs(Math.sin(t * 9)) * 40; TU(ctx, t, 960, gy + 100, 1.05, { mood: 'miedo', boca: 'grito', salto, manoD: [120, -420], manoI: [-120, -420], incl: Math.sin(t * 20) * 0.04 }); agujasHielo(ctx, t, 960, 180, 360, 600);
      for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(700 + i * 130, 980 - (i % 2) * 40); ctx.rotate(0.3 * i); ctx.beginPath(); for (let j = 0; j < 6; j++) { const an = j / 6 * 6.283; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 24, Math.sin(an) * 24); } ctx.strokeStyle = '#e8f8ff'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); } }),
  // You gasp and shiver, teeth chattering,
  49: (ctx, a) => lugar(ctx, a, 'bano', { z0: 1.9, z1: 1.98, fx: 960, fy: 540, sube: 260, tinte: ['#8ad0ff', 0.15] }, (gy, c, t) => { const dx = tiritar(t); const pose = { mood: 'miedo', boca: Math.sin(t * 40) > 0 ? 'apretada' : 'o', manoD: [80, -260], manoI: [-80, -260] };
      TU(ctx, t, 960 + dx, gy + 220, 1.3, pose); const h = cabeza(960 + dx, gy + 220, 1.3, pose); vapor(ctx, t, h.hx + 40, h.hy + h.r * 0.6); texto(ctx, 'CHATTER', 1450 + dx, 300, 70, '#4a8ad8'); for (const sx of [-1, 1]) { ctx.save(); ctx.strokeStyle = '#4a8ad8'; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.moveTo(h.hx + sx * (h.r * 1.2 + i * 20), h.hy - 40); ctx.lineTo(h.hx + sx * (h.r * 1.2 + i * 20), h.hy + 40); ctx.stroke(); } ctx.restore(); } }),
  // hugging yourself in the freezing bathroom.
  50: (ctx, a) => lugar(ctx, a, 'bano', { z0: 1.05, z1: 1.12, fx: 960, fy: 560, tinte: ['#8ad0ff', 0.18] }, (gy, c, t) => { const dx = tiritar(t, 0.7);
      ctx.save(); ctx.globalAlpha = 0.6; ctx.fillStyle = '#ffffff'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(600 + hash(i) * 720, 160 + hash(i + 2) * 440, 30 + hash(i + 4) * 50, 0, 7); ctx.fill(); } ctx.restore();
      for (let i = 0; i < 12; i++) { const L = 40 + hash(i) * 60 + Math.sin(t + i) * 4; ctx.beginPath(); ctx.moveTo(560 + i * 70, 640); ctx.lineTo(580 + i * 70, 640 + L); ctx.lineTo(600 + i * 70, 640); ctx.fillStyle = '#cfefff'; ctx.fill(); }
      TU(ctx, t, 960 + dx, gy + 40, 0.95, { mood: 'triste', manoD: [-100, -300], manoI: [100, -300], incl: 0.05, piernas: [0.15, -0.15] }); vapor(ctx, t, 1000 + dx, gy - 380); etiqueta(ctx, t, 0.3, '38°F', 1600, 200, 70, '#9ad8ff'); }),
  // Across town, Maya is asleep under three blankets.
  51: (ctx, a) => lugar(ctx, a, cuartoMaya, { z0: 1.05, z1: 1.12, fx: 900, fy: 620 }, (gy, c, t) => { camaMaya(ctx, t, 900, gy - 60); ctx.save(); ctx.translate(560, gy - 140); ctx.rotate(-Math.PI / 2); MAYA(ctx, t, 0, 0, 0.6, { mood: 'neutral', cierra: true }); ctx.restore(); mantas(ctx, t, 960, gy - 120, 3); zzz(ctx, t, 560, gy - 300);
      for (let i = 0; i < 3; i++) pop(ctx, F(a, 0.3 + i * 0.15, 0.4 + i * 0.15), 1380 + i * 0, gy - 260 - i * 70, () => plano(ctx, (i + 1) + '', 0, 0, 0)); etiqueta(ctx, t, 0.4, '3 BLANKETS', 1500, 640, 56, '#ffffff'); }),
  // Suddenly she bolts upright, shivering so hard her bed shakes.
  52: (ctx, a) => lugar(ctx, a, cuartoMaya, { z0: 1.12, z1: 1.2, fx: 900, fy: 580, temblor: F(a, 0.2, 0.3) > 0 ? 0.6 : 0 }, (gy, c, t) => { const s = ease(F(a, 0.1, 0.25)); camaMaya(ctx, t, 900, gy - 60, 3, s);
      MAYA(ctx, t, 700 + tiritar(t, s), gy - 30, 0.75, { mood: s > 0 ? 'miedo' : 'neutral', cierra: s <= 0, sentado: 1, incl: lerp(-1.4, 0, s), manoD: [-80, -300], manoI: [80, -300] }); mantas(ctx, t, 960, gy - 120, 3, s, s * 0.6);
      if (s > 0) { texto(ctx, 'BRRR!', 1300, 300, 90, '#4a8ad8'); vapor(ctx, t, 740, gy - 360); } }),
  // She checks the window. Closed. She checks the thermostat.
  53: (ctx, a) => lugar(ctx, a, cuartoMaya, { z0: 1.1, z1: 1.18, fx: 1100, fy: 520 }, (gy, c, t) => { const u = ease(F(a, 0.4, 0.65)); const x = lerp(1450, 700, u); termostato(ctx, t, 600, 440, 0.6, '70°F');
      ctx.save(); ctx.translate(1520, 300); rr(ctx, -30, -10, 60, 30, 6); volumen(ctx, '#e8c04a', -30, -10, 60, 30, 3); ctx.restore(); if (a.t > a.d * 0.25) sello(ctx, t, a.d * 0.25, 'CLOSED', 1520, 420, 70, '#2a8a3a');
      MAYA(ctx, t, x, gy + 20, 0.85, { mood: 'enfado', anda: u > 0 && u < 1 ? t * 7 : null, lado: -1, manoD: u <= 0 ? [60, -420 + Math.sin(t * 8) * 10] : [-160, -330], mira: u <= 0 ? [0.8, -0.3] : [-0.8, -0.1] }); vapor(ctx, t, x - 30, gy - 330); }),
  // Seventy degrees. Her skin is covered in goosebumps.
  54: (ctx, a) => dato(ctx, a, (t) => { termostato(ctx, t, 520, 540, 1.6, '70°F'); ctx.save(); ctx.translate(1300, 560); ctx.rotate(-0.2); rr(ctx, -380, -110, 760, 220, 110); volumen(ctx, CRUSH.skin, -380, -110, 760, 220, 6); rr(ctx, 300, -130, 200, 260, 40); volumen(ctx, CRUSH.ropa, 300, -130, 200, 260, 5);
      const k = F(a, 0.3, 0.8); for (let i = 0; i < 40 * k; i++) { ctx.beginPath(); ctx.arc(-330 + hash(i) * 620, -80 + hash(i + 9) * 160, 7 + Math.sin(t * 6 + i) * 1.5, 0, 7); ctx.fillStyle = tono(CRUSH.skin, -0.12); ctx.fill(); } ctx.restore(); etiqueta(ctx, t, a.d * 0.4, 'GOOSEBUMPS', 1300, 820, 64, '#9ad8ff'); }),
  // She's not cold. Something is making her cold.
  55: (ctx, a) => dato(ctx, a, (t) => { MAYA(ctx, t, 1200, 1060, 1.1, { mood: 'miedo', manoD: [-100, -300], manoI: [100, -300], mira: [-0.6, 0] }); vapor(ctx, t, 1180, 560);
      pop(ctx, F(a, 0.05, 0.2), 460, 300, () => { tarjeta(ctx, 0, 0, 460, 120, '#ffffff', -0.03); plano(ctx, "SHE'S COLD", 0, 6, 64); }); tachon(ctx, 460, 300, 400, F(a, 0.25, 0.4));
      pop(ctx, F(a, 0.45, 0.6), 520, 620, () => { tarjeta(ctx, 0, 0, 640, 170, '#e8f4ff', 0.02, '#4a8ad8'); plano(ctx, 'SOMETHING IS', 0, -30, 52, '#2a4a7a'); plano(ctx, 'MAKING HER COLD', 0, 34, 52, '#2a4a7a'); });
      for (let i = 0; i < 5; i++) { const k = (t * 0.5 + i / 5) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); ctx.translate(lerp(300, 1100, k), 900 - Math.sin(k * Math.PI) * 200 + i * 10); ctx.rotate(t); ctx.strokeStyle = '#4a8ad8'; ctx.lineWidth = 6; ctx.beginPath(); for (let j = 0; j < 6; j++) { const an = j / 6 * 6.283; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 22, Math.sin(an) * 22); } ctx.stroke(); ctx.restore(); } }),
  // And now she's starting to wonder what, or who.
  56: (ctx, a) => lugar(ctx, a, cuartoMaya, { z0: 1.3, z1: 1.42, fx: 800, fy: 500 }, (gy, c, t) => { camaMaya(ctx, t, 900, gy - 60); MAYA(ctx, t, 700, gy - 30, 0.85, { mood: 'enfado', sentado: 1, manoD: [60, -400], manoI: [-80, -300], mira: [0.5, -0.4] }); mantas(ctx, t, 960, gy - 120, 3);
      pop(ctx, F(a, 0.2, 0.35), 1240, 300, () => { ctx.beginPath(); ctx.ellipse(0, 0, 240, 150, 0, 0, 7); volumen(ctx, '#ffffff', -240, -150, 480, 300, 5); ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(0, -40, 50, 0, 7); ctx.fill(); rr(ctx, -70, 10, 140, 110, 40); ctx.fill(); ctx.restore(); plano(ctx, '?', 0, -36, 70, '#ffffff'); });
      etiqueta(ctx, t, a.d * 0.6, 'WHO?', 1500, 560, 80, '#ff4a8a', '#ffffff'); }),
  // She grabs her phone and does something you never see coming.
  57: (ctx, a) => lugar(ctx, a, cuartoMaya, { z0: 1.5, z1: 1.65, fx: 800, fy: 480, tinte: ['#1a0a30', 0.25] }, (gy, c, t) => { const g = ease(F(a, 0.1, 0.4)); rr(ctx, 1000, gy - 260, 260, 260, 10); volumen(ctx, '#6a4a88', 1000, gy - 260, 260, 260, 4);
      const pose = { mood: 'enfado', sentado: 1, manoD: [lerp(360, 100, g), lerp(-150, -380, g)], sostieneD: (cc) => { cc.save(); cc.scale(0.4, 0.4); movil(cc, 0, 0, 1, 0, () => { cc.fillStyle = '#bfe0ff'; cc.fillRect(-80, -152, 160, 304); }); cc.restore(); }, mira: [0.4, 0.2] };
      MAYA(ctx, t, 760, gy - 20, 0.95, pose); const h = cabeza(760, gy - 20, 0.95, pose); ctx.save(); ctx.globalCompositeOperation = 'lighter'; const gr = ctx.createRadialGradient(h.hx + 60, h.hy, 10, h.hx + 60, h.hy, 360); gr.addColorStop(0, `rgba(120,180,255,${0.35 * g})`); gr.addColorStop(1, 'rgba(120,180,255,0)'); ctx.fillStyle = gr; ctx.fillRect(h.hx - 400, h.hy - 400, 800, 800); ctx.restore(); }),
  // She starts keeping notes.
  58: (ctx, a) => dato(ctx, a, (t) => { const lines = ['MON 8:02  foot pain (Lego??)', 'MON 8:20  smoke, coughing', 'WED 12:40  MOUTH ON FIRE', 'FRI 6:00  freezing cold']; const k = F(a, 0.05, 0.95) * lines.length;
      ctx.save(); ctx.translate(960, 560); rr(ctx, -440, -420, 880, 840, 30); volumen(ctx, '#1a1a24', -440, -420, 880, 840, 6); rr(ctx, -410, -390, 820, 780, 16); ctx.fillStyle = '#fffbe8'; ctx.fill(); plano(ctx, 'NOTES', -370, -340, 44, '#e8a020', 'left'); plano(ctx, 'Weird stuff', -370, -270, 54, '#2a2230', 'left');
      lines.forEach((l, i) => { const kk = clamp(k - i, 0, 1); if (kk <= 0) return; ctx.font = '40px Poppins'; ctx.fillStyle = i === 2 ? '#c81a1a' : '#2a2230'; ctx.textAlign = 'left'; ctx.fillText(escribe(l, kk), -370, -170 + i * 110); }); ctx.restore(); }, '#e8d8f4', '#c8b0e0'),
});

// ===================== CAPÍTULO 3 · THE TEXT (59-86) =====================
Object.assign(A, {
  // Three days of notes. Lego. Spicy chip. Ice-cold shower.
  59: (ctx, a) => dato(ctx, a, (t) => { ctx.save(); ctx.translate(960, 560); ctx.rotate(-0.03); rr(ctx, -520, -400, 1040, 800, 16); volumen(ctx, '#fffbe8', -520, -400, 1040, 800, 6); ctx.strokeStyle = '#bcd0f0'; ctx.lineWidth = 4; for (let y = -300; y < 400; y += 80) { ctx.beginPath(); ctx.moveTo(-480, y); ctx.lineTo(480, y); ctx.stroke(); } ctx.restore();
      [['LEGO', (c) => lego(c, 0, 30, 0.7)], ['SPICY CHIP', (c) => chip(1.1)(c)], ['ICE SHOWER', (c) => { c.strokeStyle = '#4a8ad8'; c.lineWidth = 8; for (let i = 0; i < 5; i++) { c.beginPath(); c.moveTo(-40 + i * 20, -50); c.lineTo(-50 + i * 20, 40); c.stroke(); } }]].forEach(([n, ic], i) => { const k = F(a, 0.15 + i * 0.25, 0.3 + i * 0.25); pop(ctx, k, 700, 340 + i * 220, () => { ic(ctx); }); if (k > 0) { plano(ctx, n, 820, 340 + i * 220, 70, '#2a2230', 'left'); rodea(ctx, 1500, 340 + i * 220, 60, 50, F(a, 0.25 + i * 0.25, 0.35 + i * 0.25), '#2a8a3a'); } }); }, '#e8d8f4', '#c8b0e0'),
  // Always at the exact same moments as you.
  60: (ctx, a) => dato(ctx, a, (t) => { const reloj = (x, col, nm) => { ctx.save(); ctx.translate(x, 500); ctx.beginPath(); ctx.arc(0, 0, 240, 0, 7); volumen(ctx, '#fbf6ea', -240, -240, 480, 480, 8); ctx.strokeStyle = col; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 240, 0, 7); ctx.stroke(); ctx.strokeStyle = '#2a2230'; ctx.lineCap = 'round'; for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(Math.sin(an) * 200, -Math.cos(an) * 200); ctx.lineTo(Math.sin(an) * 220, -Math.cos(an) * 220); ctx.stroke(); } const an = t * 2; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(an) * 180, -Math.cos(an) * 180); ctx.stroke(); ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(an / 12) * 110, -Math.cos(an / 12) * 110); ctx.stroke(); ctx.restore(); plano(ctx, nm, x, 830, 60, col); };
      reloj(560, '#2f5fd0', 'YOU'); reloj(1360, '#7a3cc0', 'MAYA'); plano(ctx, '=', 960, 500, 160, '#d62f2f'); sello(ctx, t, a.d * 0.55, 'SAME MOMENT', 960, 160, 80); }),
  // Then her friend says one thing that changes everything:
  61: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.25, z1: 1.35, fx: 1000, fy: 540 }, (gy, c, t) => { rr(ctx, 300, gy - 160, 1400, 40, 8); volumen(ctx, '#c8a878', 300, gy - 160, 1400, 40, 4); const k = ease(F(a, 0.1, 0.5));
      MAYA(ctx, t, 760, gy + 60, 1.0, { mood: k > 0.8 ? 'sorpresa' : 'neutral', sentado: 1, manoD: [100, -260], sostieneD: (cc) => { cc.save(); cc.scale(0.4, 0.4); movil(cc, 0, 0, 1); cc.restore(); }, mira: [0.7, 0] }); P(ctx, t, PRIYA, lerp(1400, 1200, k), gy + 60, 1.0, { mood: 'feliz', sentado: 1, incl: -0.15 * k, mira: [-0.7, 0], manoI: [-150, -360], habla: k > 0.5 });
      if (k > 0.9) { signo(ctx, t, a.d * 0.55, 760, 300, '!', '#d62f2f'); ondas(ctx, t, 760, 520, '#ffd93d', 60, 300, 2, 8); } }),
  // that guy ate that crazy hot chip at lunch yesterday.
  62: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.15, z1: 1.22, fx: 960, fy: 540 }, (gy, c, t) => { P(ctx, t, PRIYA, 1500, gy + 60, 1.0, { mood: 'feliz', habla: true, manoI: [-260, -330], mira: [-0.7, -0.2] }); MAYA(ctx, t, 1150, gy + 60, 1.0, { mood: 'sorpresa', mira: [-0.7, -0.2], manoD: [60, -420] });
      pop(ctx, F(a, 0.1, 0.3), 560, 420, () => { rr(ctx, -380, -260, 760, 520, 20); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.lineWidth = 8; ctx.strokeStyle = '#2a2230'; ctx.stroke(); ctx.save(); rr(ctx, -360, -240, 720, 480, 12); ctx.clip(); ctx.fillStyle = '#f4e4c8'; ctx.fillRect(-360, -240, 720, 480); TU(ctx, t, 0, 300, 0.75, { mood: 'miedo', boca: 'grito', manoD: [140, -360], manoI: [-140, -360] }); llamas(ctx, t, 0, 300 - 380 * 0.75 + 50, 0.7, 1); ctx.restore(); plano(ctx, 'YESTERDAY', 0, 230, 40, '#6a4a4a'); });
      bocadillo(ctx, t, 0.4, 1340, 200, 'THAT GUY ATE THE CRAZY HOT CHIP!', 40); }),
  // Your phone buzzes. It's an unknown number,
  63: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.25, z1: 1.35, fx: 900, fy: 600, so: { hora: 'tarde' } }, (gy, c, t) => { const v = a.t > a.d * 0.15 ? (Math.sin(t * 3) > -0.3 ? 1 : 0) : 0; rr(ctx, 1040, gy - 240, 520, 40, 8); volumen(ctx, '#a06a3a', 1040, gy - 240, 520, 40, 4);
      movilGrande(ctx, t, 1300, gy - 330, 0.5, (cc) => { cc.fillStyle = '#2a2a3a'; cc.fillRect(-80, -152, 160, 304); plano(cc, 'UNKNOWN', 0, -30, 26, '#ffffff'); plano(cc, 'NUMBER', 0, 0, 26, '#ffffff'); cc.beginPath(); cc.arc(0, 80, 26, 0, 7); cc.fillStyle = '#5aff8a'; cc.fill(); }, v, -1.5);
      TU(ctx, t, 700, gy + 40, 0.95, { mood: 'sorpresa', sentado: 0, manoD: [140, -240], sostieneD: botellaPicante, mira: [0.8, 0.1] }); if (v) texto(ctx, 'BZZT', 1300, 360, 64, '#2a2230'); }),
  // and the message makes your stomach drop.
  64: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.6, z1: 1.75, fx: 900, fy: 460, so: { hora: 'tarde' }, temblor: 0.2 }, (gy, c, t) => { const pose = { mood: 'miedo', manoD: [120, -330], sostieneD: (cc) => { cc.save(); cc.scale(0.4, 0.4); movil(cc, 0, 0, 1, 0, () => { cc.fillStyle = '#eef0f6'; cc.fillRect(-80, -152, 160, 304); }); cc.restore(); }, manoI: [-40, -150], mira: [0.4, 0.4] };
      TU(ctx, t, 900, gy + 140, 1.15, pose); const k = (t * 0.9) % 1; ctx.save(); ctx.translate(900, gy - 230 + k * 320); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.ellipse(0, 0, 60, 46, 0, 0, 7); volumen(ctx, '#ff9a9a', -60, -46, 120, 92, 3); ctx.restore(); flecha(ctx, 1200, 300, 1200, 760, F(a, 0.2, 0.6), '#d62f2f', 0, 14); texto(ctx, 'GULP', 1450, 420, 80, '#2a2230'); }),
  // The message says, Did you just eat something SPICY??
  65: (ctx, a) => dato(ctx, a, (t) => { manoMovil(ctx, t, 960, 600, 1.4, (cc) => chat(cc, t, [['Did you just eat|something SPICY??', false, F(a, 0.15, 0.3)]])); pop(ctx, F(a, 0.4, 0.55), 1560, 300, () => { guindilla(ctx, t, 0, 0, 0.5, 0.4); }); signo(ctx, t, a.d * 0.6, 360, 300, '!', '#d62f2f'); }, '#e8f0ff', '#c8d4f0'),
  // And yes, you're holding a bottle of hot sauce.
  66: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: lerp(1.8, 1.1, 0), z1: 1.15, fx: 900, fy: 560, so: { hora: 'tarde' } }, (gy, c, t) => { const pose = { mood: 'sorpresa', manoD: [160, -300], sostieneD: (cc) => { cc.save(); cc.scale(0.4, 0.4); movil(cc, 0, 0, 1); cc.restore(); }, manoI: [-180, -300], sostieneI: (cc) => { cc.save(); cc.rotate(-0.5 + Math.sin(t * 2) * 0.1); botellaPicante(cc); cc.restore(); }, mira: [-0.6, 0.2] };
      TU(ctx, t, 900, gy + 40, 0.95, pose); rodea(ctx, 640, gy - 330, 110, 140, F(a, 0.4, 0.7), '#d62f2f'); for (let i = 0; i < 2; i++) { const k = (t * 0.8 + i / 2) % 1; ctx.beginPath(); ctx.arc(640, gy - 220 + k * 200, 10, 0, 7); ctx.fillStyle = '#c81a1a'; ctx.globalAlpha = 1 - k; ctx.fill(); ctx.globalAlpha = 1; } etiqueta(ctx, t, a.d * 0.55, 'HOT SAUCE', 400, 300, 60, '#c81a1a', '#ffffff'); }),
  // Your thumbs freeze. How would she know?
  67: (ctx, a) => dato(ctx, a, (t) => { manoMovil(ctx, t, 960, 620, 1.4, (cc) => chat(cc, t, [['Did you just eat|something SPICY??', false, 1]]), { hielo: F(a, 0.2, 0.4) > 0 }); if (F(a, 0.2, 0.4) > 0) { for (let i = 0; i < 6; i++) { ctx.save(); ctx.translate(820 + (i % 2) * 280, 760 + i * 10); ctx.rotate(t + i); ctx.strokeStyle = '#9ad8ff'; ctx.lineWidth = 5; ctx.beginPath(); for (let j = 0; j < 6; j++) { const an = j / 6 * 6.283; ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 20, Math.sin(an) * 20); } ctx.stroke(); ctx.restore(); } }
      bocadillo(ctx, t, a.d * 0.5, 1500, 260, 'HOW WOULD SHE KNOW?', 44); }, '#e8f0ff', '#c8d4f0'),
  // You've never even texted her before.
  68: (ctx, a) => dato(ctx, a, (t) => { movil(ctx, 760, 560, 2.2, -0.05, () => { chat(ctx, t, []); plano(ctx, 'No messages', 0, 0, 16, '#9a9aaa', 'center', 'Poppins'); plano(ctx, 'yet', 0, 22, 16, '#9a9aaa', 'center', 'Poppins'); const sc = (t * 0.8) % 1; ctx.fillStyle = '#c8cce0'; rr(ctx, 70, -100 + sc * 200, 6, 40, 3); ctx.fill(); });
      pop(ctx, F(a, 0.3, 0.45), 1400, 440, () => { tarjeta(ctx, 0, 0, 480, 150, '#fff', 0.04); plano(ctx, 'TEXTS SENT: 0', 0, 6, 60, '#d62f2f'); }); TU(ctx, t, 1480, 1100, 0.7, { mood: 'triste', mira: [-0.5, -0.2], manoI: [-100, -400] }); }, '#e8f0ff', '#c8d4f0'),
  // Then a second message arrives:
  69: (ctx, a) => dato(ctx, a, (t) => { const k = F(a, 0.3, 0.45); movilGrande(ctx, t, 960, 560, 2.2, (cc) => chat(cc, t, [['Did you just eat|something SPICY??', false, 1], ['...', false, k]]), k > 0 && k < 1 ? 1 : 0, 0.03); if (k > 0) etiqueta(ctx, t, a.d * 0.35, '1 NEW MESSAGE', 1520, 300, 50, '#ff4a8a', '#ffffff'); }, '#e8f0ff', '#c8d4f0'),
  // Why does my foot hurt every time you post a video?
  70: (ctx, a) => dato(ctx, a, (t) => { manoMovil(ctx, t, 820, 620, 1.4, (cc) => chat(cc, t, [['Did you just eat|something SPICY??', false, 1], ['Why does my foot|hurt every time|you post a video?', false, F(a, 0.05, 0.2)]]));
      pop(ctx, F(a, 0.4, 0.55), 1500, 520, () => { ctx.save(); ctx.scale(0.8, 0.8); pie(ctx, -60, 200, 0.9, 0, CRUSH.skin); ctx.restore(); impacto(ctx, t, 30, 140, 0.4 + 0.2 * Math.sin(t * 8), 80, '#ff4a4a'); }); }, '#e8f0ff', '#c8d4f0'),
  // You post dance videos on weekends,
  71: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.05, z1: 1.12, fx: 900, fy: 600, so: { hora: 'dia' } }, (gy, c, t) => { const b = Math.sin(t * 8); ctx.save(); ctx.translate(1500, gy); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 8; for (const dx of [-60, 0, 60]) { ctx.beginPath(); ctx.moveTo(0, -360); ctx.lineTo(dx, 0); ctx.stroke(); } movil(ctx, 0, -420, 0.45, 0, () => { ctx.fillStyle = '#2a2230'; ctx.fillRect(-80, -152, 160, 304); ctx.fillStyle = Math.sin(t * 6) > 0 ? '#ff2a2a' : '#7a1a1a'; ctx.beginPath(); ctx.arc(-40, -120, 14, 0, 7); ctx.fill(); plano(ctx, 'REC', 10, -118, 30, '#fff'); }); ctx.restore();
      TU(ctx, t, 820 + Math.sin(t * 4) * 120, gy + 30, 0.95, { mood: 'feliz', salto: Math.abs(b) * 50, manoD: [150, -480 + b * 60], manoI: [-150, -300 - b * 60], incl: b * 0.1, piernas: [b * 0.4, -b * 0.4] }); texto(ctx, '♪', 400, 300 + Math.sin(t * 3) * 30, 90, '#2f5fd0'); texto(ctx, '♫', 1200, 220 + Math.cos(t * 3) * 30, 90, '#ff4a8a'); etiqueta(ctx, t, 0.3, 'SATURDAY', 300, 120, 54, '#ffffff'); }),
  // stomping barefoot on hardwood floors. Every stomp lands in her heel.
  72: (ctx, a) => partida(ctx, a, (t) => mitad(ctx, t, 'dormitorio', { z0: 1.6, z1: 1.7, fx: 960, fy: 900, so: { hora: 'dia' } }, (gy) => { const st = Math.max(0, Math.sin(t * 6)); pie(ctx, 900, gy - 20 - st * 220, 1.0); if (st < 0.15) impacto(ctx, t, 1000, gy - 10, 0.6, 90, '#ffd93d'); }),
      (t) => mitad(ctx, t, cuartoMaya, { z0: 1.4, z1: 1.5, fx: 960, fy: 560, dia: true }, (gy) => { const st = Math.max(0, Math.sin(t * 6)); const hit = st < 0.15; MAYA(ctx, t, 960, gy + 80, 1.0, { mood: hit ? 'miedo' : 'enfado', salto: hit ? 30 : 0, piernas: hit ? [0, -0.8] : [0, 0], manoD: hit ? [100, -150] : [70, -220], mira: [0, 0.2] }); if (hit) { impacto(ctx, t, 900, gy - 20, 0.6, 90, '#ff4a4a'); texto(ctx, 'OW!', 1200, 420, 80, '#ff4a4a'); } }), { etq: ['STOMP', 'HER HEEL'] }),
  // You type, delete, type again.
  73: (ctx, a) => dato(ctx, a, (t) => { const fase = (a.t / a.d * 3) % 1; const intentos = ['Haha what?', 'I can explain', 'Who is this?']; const i = Math.min(2, Math.floor(a.t / a.d * 3)); const txt = fase < 0.6 ? escribe(intentos[i], fase / 0.6) : escribe(intentos[i], 1 - (fase - 0.6) / 0.4);
      manoMovil(ctx, t, 960, 620, 1.4, (cc) => { chat(cc, t, [['Why does my foot|hurt every time|you post a video?', false, 1]]); cc.fillStyle = '#ffffff'; cc.fillRect(-80, 100, 160, 52); cc.strokeStyle = '#c8cce0'; cc.strokeRect(-74, 108, 148, 30); cc.font = '14px Poppins'; cc.fillStyle = '#2a2230'; cc.textAlign = 'left'; cc.fillText(txt + (Math.sin(t * 8) > 0 ? '|' : ''), -68, 128); }, { teclea: true });
      if (fase > 0.6) etiqueta(ctx, t, 0, 'DELETE', 1500, 300, 56, '#ff4a4a', '#ffffff'); }, '#e8f0ff', '#c8d4f0'),
  // Then you panic and answer with the worst line possible: Weird. No idea.
  74: (ctx, a) => dato(ctx, a, (t) => { movil(ctx, 700, 560, 2.2, 0, () => chat(ctx, t, [['Why does my foot|hurt every time|you post a video?', false, 1], ['Weird. No idea.', true, F(a, 0.2, 0.35)]]));
      TU(ctx, t, 1420, 1100, 0.85, { mood: 'miedo', manoD: [60, -420], manoI: [-60, -420], cabeza: 0.1, mira: [-0.4, 0] }); sudor(ctx, t, 1420, 1100, 0.85, {}, 3); sello(ctx, t, a.d * 0.5, 'WORST REPLY EVER', 1300, 220, 70); }, '#e8f0ff', '#c8d4f0'),
  // She replies in seconds: I'm not mad. I'm scared.
  75: (ctx, a) => partida(ctx, a, (t) => { ctx.save(); papelFondo(ctx, '#e8f0ff', '#c8d4f0'); ctx.restore(); movil(ctx, 960, 540, 2.0, 0, () => chat(ctx, t, [['Weird. No idea.', true, 1], ["I'm not mad.|I'm scared.", false, F(a, 0.15, 0.3)]])); },
      (t) => mitad(ctx, t, cuartoMaya, { z0: 1.5, z1: 1.6, fx: 960, fy: 520 }, (gy) => { const pose = { mood: 'triste', sentado: 1, manoD: [80, -300], manoI: [-80, -300], sostieneD: (cc) => { cc.save(); cc.scale(0.4, 0.4); movil(cc, 0, 0, 1, 0, () => { cc.fillStyle = '#bfe0ff'; cc.fillRect(-80, -152, 160, 304); }); cc.restore(); }, mira: [0, 0.4] }; MAYA(ctx, t, 960, gy + 120, 1.1, pose); lagrimas(ctx, t, 960, gy + 120, 1.1, pose); }), { col: '#7a3cc0' }),
  // And I really need to know what's happening.
  76: (ctx, a) => lugar(ctx, a, cuartoMaya, { post: (t) => { bocadillo(ctx, t, 0.3, 1450, 200, 'I NEED TO KNOW.', 50); },  z0: 1.8, z1: 1.95, fx: 960, fy: 540, sube: 260 }, (gy, c, t) => { const pose = { mood: 'triste', habla: true, manoD: [100, -260], sostieneD: (cc) => { cc.save(); cc.scale(0.45, 0.45); movil(cc, 0, 0, 1, 0, () => { cc.fillStyle = '#bfe0ff'; cc.fillRect(-80, -152, 160, 304); }); cc.restore(); }, manoI: [-80, -380], mira: [0.1, 0] };
      MAYA(ctx, t, 960, gy + 220, 1.3, pose);  }),
  // For the first time, you realize this isn't a prank.
  77: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.35, z1: 1.45, fx: 900, fy: 520, so: { hora: 'noche' } }, (gy, c, t) => { P(ctx, t, YOU, 860, gy + 20, 0.95, { mood: 'sorpresa', sentado: 1, manoD: [100, -260], sostieneD: (cc) => { cc.save(); cc.scale(0.4, 0.4); movil(cc, 0, 0, 1, 0, () => { cc.fillStyle = '#bfe0ff'; cc.fillRect(-80, -152, 160, 304); }); cc.restore(); }, manoI: [-120, -420], mira: [0, -0.2] });
      bombilla(ctx, t, 860, 200, 0.8, F(a, 0.15, 0.35)); pop(ctx, F(a, 0.35, 0.5), 1450, 380, () => { tarjeta(ctx, 0, 0, 380, 130, '#fff', 0.04); plano(ctx, 'A PRANK', 0, 6, 70); }); tachon(ctx, 1450, 380, 340, F(a, 0.55, 0.7)); }),
  // It's a real, impossible link, and she's trapped in it too.
  78: (ctx, a) => dato(ctx, a, (t) => { TU(ctx, t, 520, 1000, 0.95, { mood: 'miedo', manoD: [140, -330], mira: [0.6, 0] }); MAYA(ctx, t, 1400, 1000, 0.95, { mood: 'miedo', manoI: [-140, -330], mira: [-0.6, 0] }); hilo(ctx, t, 660, 620, 1260, 620, 1, -80, 4);
      const k = ease(F(a, 0.35, 0.6)); ctx.save(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 14; for (let i = 0; i < 7; i++) { const x = 1180 + i * 70; ctx.beginPath(); ctx.moveTo(x, 300 - (1 - k) * 800); ctx.lineTo(x, 1000 - (1 - k) * 800); ctx.stroke(); } ctx.beginPath(); ctx.moveTo(1160, 300 - (1 - k) * 800); ctx.lineTo(1640, 300 - (1 - k) * 800); ctx.stroke(); ctx.restore();
      etiqueta(ctx, t, a.d * 0.2, 'REAL', 960, 160, 70, '#ff4a8a', '#ffffff'); etiqueta(ctx, t, a.d * 0.65, 'TRAPPED TOO', 1400, 200, 56, '#ffffff'); }),
  // You meet her at the library the next day.
  79: (ctx, a) => lugar(ctx, a, biblioteca, { z0: 1.03, z1: 1.1, fx: 960, fy: 580 }, (gy, c, t) => { const u = ease(F(a, 0, 0.8)); mesaBiblio(ctx, t, 1250, gy - 220, 700);
      MAYA(ctx, t, 1400, gy + 40, 0.9, { mood: 'neutral', sentado: 1, mira: [-0.6, 0], manoD: [60, -200], manoI: [-60, -200] }); TU(ctx, t, lerp(250, 900, u), gy + 40, 0.9, { mood: 'miedo', anda: u < 1 ? t * 6 : null, mira: [0.6, 0], manoI: [-70, -200], sostieneI: libros(2) }); sudor(ctx, t, lerp(250, 900, u), gy + 40, 0.9, {}, 1);
      P(ctx, t, ALUMNOS[4], 300, gy - 30, 0.7, { mood: 'neutral', sentado: 1, mira: [0, 0.3], manoD: [60, -200], sostieneD: libros(1) }); etiqueta(ctx, t, 0.2, 'NEXT DAY', 300, 110, 56, '#ffffff'); }),
  // Neither of you talks. You just pinch your own arm.
  80: (ctx, a) => lugar(ctx, a, biblioteca, { z0: 1.3, z1: 1.38, fx: 960, fy: 560 }, (gy, c, t) => { mesaBiblio(ctx, t, 960, gy - 200, 1300, true);
      TU(ctx, t, 620, gy + 60, 1.0, { mood: 'esfuerzo', sentado: 1, manoD: [120, -300], manoI: [-40, -330], mira: [0.2, 0.3] }); MAYA(ctx, t, 1300, gy + 60, 1.0, { mood: 'neutral', sentado: 1, mira: [-0.6, 0], manoD: [60, -200], manoI: [-60, -200] });
      pellizco(ctx, t, 700, gy - 300, 0.8); pop(ctx, F(a, 0.4, 0.5), 680, gy - 420, () => texto(ctx, 'PINCH', 0, 0, 50, '#d62f2f')); plano(ctx, '. . .', 960, 220, 90, '#6a4a4a'); }),
  // She yelps and slaps her own arm.
  81: (ctx, a) => lugar(ctx, a, biblioteca, { z0: 1.5, z1: 1.58, fx: 1200, fy: 500, temblor: F(a, 0.2, 0.3) > 0 ? 0.6 : 0 }, (gy, c, t) => { const g = F(a, 0.2, 0.3); mesaBiblio(ctx, t, 960, gy - 200, 1300, false);
      MAYA(ctx, t, 1250, gy + 60, 1.05, { mood: g > 0 ? 'miedo' : 'neutral', boca: g > 0 ? 'grito' : undefined, sentado: 1, salto: g * 30, manoI: g > 0 ? [60 + Math.sin(t * 25) * 20, -300] : [-60, -200], manoD: [130, -300], mira: [0, 0.2] });
      if (g > 0) { impacto(ctx, t, 1310, gy - 290, 0.6, 90, '#ff4a4a'); texto(ctx, 'OW!', 1500, 300, 100, '#ff4a4a'); texto(ctx, 'SLAP', 950, 400, 70, '#d62f2f'); } }),
  // You both stare at each other, and the librarian shushes you.
  82: (ctx, a) => lugar(ctx, a, biblioteca, { z0: 1.15, z1: 1.22, fx: 960, fy: 560 }, (gy, c, t) => { const s = F(a, 0.45, 0.55); mesaBiblio(ctx, t, 960, gy - 200, 1100, true);
      TU(ctx, t, 640, gy + 60, 0.95, { mood: 'sorpresa', sentado: 1, mira: [0.8, 0], manoD: [80, -200] }); MAYA(ctx, t, 1280, gy + 60, 0.95, { mood: 'sorpresa', sentado: 1, mira: [-0.8, 0], manoI: [-80, -200] });
      P(ctx, t, { ...MAMA, ropa: '#5a6a8a', gafas: true, hairCol: '#c8c4c0' }, lerp(1900, 1680, ease(F(a, 0.3, 0.5))), gy + 40, 0.9, { mood: 'enfado', manoI: [-60, -440], mira: [-0.8, 0] }); if (s > 0) bocadillo(ctx, t, a.d * 0.5, 1500, 200, 'SHHHH!', 60); }),
  // Confirmed. Every pinch, every sting, every itch passes between you,
  83: (ctx, a) => dato(ctx, a, (t) => { sello(ctx, t, 0.1, 'CONFIRMED', 960, 140, 90, '#2a8a3a', -0.06); TU(ctx, t, 300, 1040, 0.8, { mood: 'sorpresa', mira: [0.6, 0] }); MAYA(ctx, t, 1620, 1040, 0.8, { mood: 'sorpresa', mira: [-0.6, 0] });
      ['PINCH', 'STING', 'ITCH'].forEach((n, i) => { const y = 380 + i * 200; const k = F(a, 0.15 + i * 0.22, 0.3 + i * 0.22); pop(ctx, k, 960, y, () => { tarjeta(ctx, 0, 0, 340, 120, ['#ffe0e0', '#fff4c0', '#e0f4ff'][i], (i - 1) * 0.03); plano(ctx, n, 0, 6, 60); }); if (k > 0) { const u = (t * 0.8 + i / 3) % 1; ctx.save(); ctx.shadowColor = '#ff4a8a'; ctx.shadowBlur = 20; ctx.beginPath(); ctx.arc(lerp(460, 1460, u), y + 90, 14, 0, 7); ctx.fillStyle = '#ff4a8a'; ctx.fill(); ctx.restore(); flecha(ctx, 460, y + 90, 1460, y + 90, 1, '#ff4a8a', 0, 5); } }); }),
  // with zero delay and no distance limit.
  84: (ctx, a) => dato(ctx, a, (t) => { ctx.save(); ctx.translate(960, 560); ctx.beginPath(); ctx.arc(0, 0, 330, 0, 7); volumen(ctx, '#5aa0e0', -330, -330, 660, 660, 6); ctx.save(); ctx.beginPath(); ctx.arc(0, 0, 330, 0, 7); ctx.clip(); ctx.fillStyle = '#6ac06a'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.ellipse(((hash(i) * 700 + t * 60) % 900) - 450, -200 + hash(i + 3) * 400, 90 + hash(i + 1) * 60, 60 + hash(i + 2) * 40, hash(i) * 3, 0, 7); ctx.fill(); } ctx.restore(); ctx.restore();
      hilo(ctx, t, 720, 380, 1220, 760, 1, -260, 5); for (const [x, y, c] of [[720, 380, '#2f5fd0'], [1220, 760, '#7a3cc0']]) { ctx.beginPath(); ctx.arc(x, y, 24, 0, 7); volumen(ctx, c, x - 24, y - 24, 48, 48, 4); }
      pop(ctx, F(a, 0.2, 0.35), 330, 330, () => { tarjeta(ctx, 0, 0, 420, 140, '#fff', -0.04); plano(ctx, 'DELAY: 0.0 s', 0, 6, 54, '#d62f2f'); }); pop(ctx, F(a, 0.5, 0.65), 1600, 820, () => { tarjeta(ctx, 0, 0, 420, 140, '#fff', 0.04); plano(ctx, 'RANGE: ∞', 0, 6, 60, '#2a4a8a'); }); }),
  // So you make a deal: no more spicy food,
  85: (ctx, a) => lugar(ctx, a, biblioteca, { z0: 1.25, z1: 1.32, fx: 960, fy: 520 }, (gy, c, t) => { mesaBiblio(ctx, t, 960, gy - 200, 1100, false); const k = ease(F(a, 0.05, 0.35));
      TU(ctx, t, 640, gy + 60, 0.95, { mood: 'feliz', sentado: 1, mira: [0.8, 0], manoD: [lerp(100, 300, k), lerp(-200, -330, k)] }); MAYA(ctx, t, 1280, gy + 60, 0.95, { mood: 'feliz', sentado: 1, mira: [-0.8, 0], manoI: [lerp(-100, -300, k), lerp(-200, -330, k)] }); if (k > 0.95) ondas(ctx, t, 960, gy - 330, '#ffd93d', 20, 120, 2, 6);
      pop(ctx, F(a, 0.3, 0.45), 960, 280, () => { tarjeta(ctx, 0, 0, 600, 260, '#fffbe8', 0.02); plano(ctx, 'THE DEAL', 0, -70, 60, '#7a3cc0'); plano(ctx, '✗ SPICY FOOD', 0, 30, 50, '#c81a1a'); }); }),
  // no cold showers, no more silly stunts. Just normal.
  86: (ctx, a) => dato(ctx, a, (t) => { ctx.save(); ctx.translate(820, 540); ctx.rotate(-0.03); rr(ctx, -440, -420, 880, 840, 14); volumen(ctx, '#fffbe8', -440, -420, 880, 840, 6); plano(ctx, 'THE DEAL', 0, -330, 80, '#7a3cc0'); ctx.restore();
      ['SPICY FOOD', 'COLD SHOWERS', 'SILLY STUNTS'].forEach((n, i) => { const y = 340 + i * 160; const k = i === 0 ? 1 : F(a, 0.1 + i * 0.2, 0.25 + i * 0.2); if (k <= 0) return; plano(ctx, '✗  NO ' + n, 480, y, 60, '#c81a1a', 'left'); });
      pop(ctx, F(a, 0.7, 0.85), 820, 860, () => { tarjeta(ctx, 0, 0, 520, 130, '#d8ffd8', -0.03, '#2a8a3a'); plano(ctx, 'JUST NORMAL ✓', 0, 6, 64, '#2a8a3a'); }); TU(ctx, t, 1500, 1080, 0.75, { mood: 'feliz', manoD: [160, -420], mira: [-0.4, 0] }); MAYA(ctx, t, 1740, 1080, 0.75, { mood: 'feliz', manoI: [-160, -420], mira: [-0.4, 0] }); }),
});

// ===================== PORTADA (aprobada) =====================
export function portada(ctx) { const t = 0.6;
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#3a1a6a'); g.addColorStop(0.6, '#8a3a9a'); g.addColorStop(1, '#ff7aa8'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  rr(ctx, 1400, 60, 460, 380, 20); ctx.fillStyle = '#1a1040'; ctx.fill(); ctx.lineWidth = 16; ctx.strokeStyle = '#f4e4ff'; ctx.stroke();
  for (let i = 0; i < 40; i++) { ctx.fillStyle = `rgba(255,${200 + (i % 3) * 20},120,${0.5 + hash(i) * 0.5})`; ctx.fillRect(1420 + hash(i + 1) * 420, 270 + hash(i + 7) * 150, 10, 14); }
  ctx.beginPath(); ctx.arc(1760, 150, 46, 0, 7); ctx.fillStyle = '#fff4d0'; ctx.fill();
  ctx.fillStyle = '#f4e4ff'; ctx.fillRect(1622, 60, 14, 380); ctx.fillRect(1400, 242, 460, 14);
  ctx.strokeStyle = '#2a1030'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 60); ctx.quadraticCurveTo(500, 200, 1000, 70); ctx.quadraticCurveTo(1200, 130, 1340, 90); ctx.stroke();
  for (let i = 0; i < 14; i++) { const u = i / 13, x = u * 1340, y = u < 0.75 ? 60 + Math.sin(u / 0.75 * Math.PI) * 95 : 80; ctx.save(); ctx.shadowColor = '#ffd25a'; ctx.shadowBlur = 30; ctx.beginPath(); ctx.arc(x, y + 14, 12, 0, 7); ctx.fillStyle = i % 2 ? '#ffe27a' : '#ff9ac8'; ctx.fill(); ctx.restore(); }
  for (let i = 0; i < 14; i++) { ctx.save(); ctx.globalAlpha = 0.18 + hash(i + 3) * 0.2; corazon(ctx, hash(i + 11) * 1920, 200 + hash(i + 21) * 800, 0.4 + hash(i) * 0.6, '#ffb0d8'); ctx.restore(); }
  const rg = ctx.createRadialGradient(960, 560, 50, 960, 560, 800); rg.addColorStop(0, 'rgba(255,180,220,0.75)'); rg.addColorStop(1, 'rgba(255,180,220,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, 1920, 1080);
  const sE = 1.6, xE = 1260, yE = 1330; const hxE = xE + Math.sin(-0.18) * 380 * sE, hyE = yE - Math.cos(0.18) * 380 * sE;
  melena(ctx, hxE + 10, hyE, 124 * sE, CRUSH.hairCol);
  PGLOW(ctx, () => P(ctx, t, CRUSH, xE, yE, sE, { mood: 'feliz', incl: -0.2, cabeza: -0.18, mira: [-0.8, 0.1], manoI: [-150, -330], manoD: [40, -170] }), 'rgba(255,200,240,0.9)', 50);
  rubor(ctx, hxE + 20, hyE + 30, 124 * sE, 1); PGLOW(ctx, () => { ctx.save(); ctx.translate(hxE + 120, hyE - 150); ctx.rotate(0.5); rr(ctx, -50, -16, 100, 32, 14); volumen(ctx, '#ff6aa8', -50, -16, 100, 32, 3); ctx.restore(); }, 'rgba(255,255,255,0.8)', 15);
  const sT = 1.65, xT = 590, yT = 1350; const hxT = xT + Math.sin(0.08) * 380 * sT, hyT = yT - 380 * sT;
  PGLOW(ctx, () => P(ctx, t, YOU, xT, yT, sT, { mood: 'sorpresa', incl: 0.08, cabeza: 0.1, mira: [0.7, -0.1], manoD: [150, -230], manoI: [-150, -200] }), 'rgba(255,255,255,0.95)', 50);
  rubor(ctx, hxT, hyT, 124 * sT, 1); for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.85 - i * 0.2; ctx.beginPath(); ctx.arc(hxT + sx * (124 * sT + 30 + i * 40), hyT - 40 - i * 60, 26 + i * 12, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); } gota(ctx, hxT - 250, hyT - 150, 1.6); gota(ctx, hxT - 300, hyT - 20, 1.1);
  for (let i = 1; i < 5; i++) PGLOW(ctx, () => corazon(ctx, 935 + Math.cos(i * 1.7) * 25, 700 - i * 60, 0.3 + i * 0.06, '#ff4a8a'), 'rgba(255,60,120,0.9)', 25);
  PGLOW(ctx, () => corazon(ctx, 950, 370, 1.1, '#ff2a6a'), 'rgba(255,60,120,0.9)', 50);
  PT(ctx, 'YOUR CRUSH', 60, 200, 170, '#ffffff'); PT(ctx, 'FEELS IT ALL', 60, 390, 170, '#ffd93d');
  vineta(ctx, 0.35, '40,0,40'); }
