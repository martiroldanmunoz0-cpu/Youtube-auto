// largo-42-01 — "What If You Had Infinite IQ?"
// 164 planos horizontales (export «ancho») en estilo papel. Reparto de la portada aprobada: TÚ (pelo castaño en punta, sudadera azul), JAKE, el AGENTE de traje.
import {
  AW, AH, P, cam, capa, U, F, vineta, tinte, humo, papelFondo, tarjeta, etiqueta, flecha, rodea, tachon, sello, barra, corazon, relojArena,
  cerebro, bombilla, lupa, fuego, rr, volumen, texto, lerp, ease, back, ph, clamp, hash, tono, chispas,
} from '../../lib/papel_ancho.mjs';
import { bocadillo } from '../../lib/papel2.mjs';
import { signo, impacto, salpica, rayo, nube, sol, pantalla, silla } from '../../lib/papel.mjs';
import { SET } from '../../lib/sets.mjs';
import { mesa } from '../../lib/gente.mjs';
import '../../lib/sets_mundo.mjs';

// ---------- reparto ----------
export const YOU = { skin: '#f2cfae', hair: 'punta', hairCol: '#7a4a2a', ropa: '#2f5fd0', pants: '#3a3f5a', shoes: '#2a2a3a' };
export const AGENTE = { skin: '#f0c9a8', hair: 'corto', hairCol: '#1a1a22', ropa: '#16161e', traje: true, corbata: '#111', camisa: '#f4f4f4', gafas: true, pants: '#14141a', shoes: '#0a0a0e' };
const CRUSH = { skin: '#f6d8c4' };
const JAKE = { skin: '#c8946a', hair: 'corto', hairCol: '#2a1e18', ropa: '#3f9a5a', pants: '#3a3a4a', shoes: '#2a2a2a' };
const PROCTOR = { skin: '#eec6a2', hair: 'corto', hairCol: '#9a9690', ropa: '#6a5a4a', traje: true, corbata: '#7a2a2a', camisa: '#f4f0e6', gafas: true, pants: '#4a4038', shoes: '#2a2018', bigote: true, bigoteCol: '#9a9690' };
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

const COMICO = { skin: '#a8724a', hair: 'corto', hairCol: '#1a1414', ropa: '#c83a5a', pants: '#2a2a3a', shoes: '#1a1a1a', barba: '#1a1414' };
const JEFA = { skin: '#e8c4a4', hair: 'mono', mujer: true, hairCol: '#5a5a60', ropa: '#3a3a48', traje: true, corbata: '#7a1a1a', camisa: '#f4f4f4', gafas: true, pants: '#2a2a34', shoes: '#111' };

// ---------- piezas de la portada ----------
const PT = (ctx, s, x, y, size, col, rot = -0.04) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Anton`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#0d0a14'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
const PGLOW = (ctx, fn, col = 'rgba(255,255,255,0.95)', blur = 45) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur; fn(); ctx.restore(); fn(); };
export function rubor(ctx, x, y, r, k = 1) { if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k, 0, 1); for (const sx of [-1, 1]) { const g = ctx.createRadialGradient(x + sx * r * 0.55, y + r * 0.32, 2, x + sx * r * 0.55, y + r * 0.32, r * 0.32); g.addColorStop(0, 'rgba(255,70,110,0.85)'); g.addColorStop(1, 'rgba(255,70,110,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.ellipse(x + sx * r * 0.55, y + r * 0.32, r * 0.34, r * 0.2, 0, 0, 7); ctx.fill();
  ctx.strokeStyle = 'rgba(200,30,70,0.8)'; ctx.lineWidth = r * 0.03; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const bx = x + sx * r * 0.55 + (i - 1) * r * 0.12; ctx.beginPath(); ctx.moveTo(bx + r * 0.04, y + r * 0.24); ctx.lineTo(bx - r * 0.04, y + r * 0.4); ctx.stroke(); } } ctx.restore(); }
export const gota = (ctx, x, y, s) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -40); ctx.quadraticCurveTo(28, 0, 0, 22); ctx.quadraticCurveTo(-28, 0, 0, -40); ctx.fillStyle = '#9fe0ff'; ctx.fill(); ctx.lineWidth = 4; ctx.strokeStyle = '#1a3a5a'; ctx.stroke(); ctx.restore(); };

// ---------- personajes con extras ----------
// posición de la cabeza de un personaje (centro) según la pose, para colocar melena, rubor, lágrimas...
function cabeza(x, y, s, pose = {}, t = 0) { const fa = pose.anda, andando = fa !== undefined && fa !== null && fa !== false; const bote = andando ? Math.abs(Math.sin(fa)) * 12 : 0;
  const inc = (pose.incl || 0) + (andando ? (pose.lado || 1) * 0.04 : 0), cb = inc + (pose.cabeza || 0); const ny = -262 + 40 * (pose.sentado || 0);
  const nx0 = -Math.sin(inc) * ny * -1, ny0 = Math.cos(inc) * ny; const hx = x + (Math.sin(inc) * -ny + Math.sin(cb) * 118) * s, hy = y - (pose.salto || 0) - bote + (Math.cos(inc) * ny - Math.cos(cb) * 118) * s; void nx0; void ny0; return { hx, hy, r: 124 * s }; }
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
function movil(ctx, x, y, s = 1, rot = 0, dibuja = null, col = '#1a1a24') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -90, -170, 180, 340, 26); volumen(ctx, col, -90, -170, 180, 340, 5); rr(ctx, -78, -150, 156, 300, 14); ctx.fillStyle = '#f4f6fb'; ctx.fill(); if (dibuja) { ctx.save(); rr(ctx, -78, -150, 156, 300, 14); ctx.clip(); dibuja(); ctx.restore(); } ctx.restore(); }
const libros = (n = 3) => (c) => { c.save(); for (let i = 0; i < n; i++) { rr(c, -70 + i * 4, -30 - i * 26, 140, 24, 4); volumen(c, ['#c84a4a', '#4a7ac8', '#e8b040', '#4a9a6a'][i % 4], -70, -30 - i * 26, 140, 24, 2); } c.restore(); };
const taza = (humea = 0) => (c) => { c.save(); rr(c, -30, -50, 60, 60, 10); volumen(c, '#f4f0e8', -30, -50, 60, 60, 3); c.beginPath(); c.arc(32, -22, 16, -1.4, 1.4); c.lineWidth = 7; c.strokeStyle = '#2a2230'; c.stroke(); c.restore(); };
function calendario(ctx, t, x, y, s, txt, sub = '', flip = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -120, -150, 240, 280, 16); volumen(ctx, '#fbf6ea', -120, -150, 240, 280, 5); rr(ctx, -120, -150, 240, 70, 16); volumen(ctx, '#e8503a', -120, -150, 240, 70, 3); plano(ctx, sub, 0, -115, 40, '#fff');
  plano(ctx, txt, 0, 20, txt.length > 3 ? 64 : 120, '#2a2230'); if (flip > 0 && flip < 1) { ctx.save(); ctx.translate(0, -80); ctx.scale(1, Math.cos(flip * Math.PI)); rr(ctx, -120, 0, 240, 200, 10); volumen(ctx, '#f4ecd8', -120, 0, 240, 200, 3); ctx.restore(); } ctx.restore(); }
function grada(ctx, y, col = '#8a5a3a') { ctx.beginPath(); ctx.moveTo(-300, y); ctx.quadraticCurveTo(960, y - 50, AW + 300, y); ctx.lineTo(AW + 300, y + 70); ctx.quadraticCurveTo(960, y + 20, -300, y + 70); ctx.closePath(); volumen(ctx, col, -300, y - 50, AW + 600, 120, 5);
  ctx.fillStyle = tono(col, -0.25); ctx.beginPath(); ctx.moveTo(-300, y + 70); ctx.quadraticCurveTo(960, y + 20, AW + 300, y + 70); ctx.lineTo(AW + 300, y + 200); ctx.lineTo(-300, y + 200); ctx.fill(); }
// fila de alumnos sentados tras una grada; salta los índices de 'hueco'
function filaAlumnos(ctx, t, y, s, n, seed = 0, x0 = 120, x1 = 1800, pose = () => ({}), hueco = []) { for (let i = 0; i < n; i++) { if (hueco.includes(i)) continue; const x = lerp(x0, x1, n === 1 ? 0.5 : i / (n - 1)) + (hash(i + seed) - 0.5) * 40; alumno(ctx, t, i + seed, x, y, s, { mira: [Math.sin(t + i) * 0.2, -0.2], ...pose(i, x) }); } }
// pasillo de campus: ventanales con árboles, tablón de anuncios, puertas de aula con número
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

// ---------- piezas reutilizadas ----------
function chat(c, t, msgs, cab = 'Unknown') { c.fillStyle = '#eef0f6'; c.fillRect(-80, -152, 160, 304); c.fillStyle = '#7a3cc0'; c.fillRect(-80, -152, 160, 40); plano(c, cab, 0, -130, 18, '#fff', 'center', 'Poppins');
  let y = -96; msgs.forEach(([txt, mio, k]) => { if (k <= 0) return; c.save(); c.globalAlpha = clamp(k * 2, 0, 1); c.font = '13px Poppins'; const lin = txt.split('|'); const h = 12 + lin.length * 16; const w = 120; const x = mio ? 74 - w : -74; rr(c, x, y, w, h, 10); c.fillStyle = mio ? '#4a8ad8' : '#ffffff'; c.fill(); c.lineWidth = 2; c.strokeStyle = '#c8cce0'; c.stroke();
    c.fillStyle = mio ? '#fff' : '#2a2230'; c.textAlign = 'left'; c.textBaseline = 'top'; lin.forEach((l, i) => c.fillText(l, x + 8, y + 6 + i * 16)); c.restore(); y += h + 8; }); }
function movilGrande(ctx, t, x, y, s, dibuja, vibra = 0, rot = 0) { movil(ctx, x + (vibra ? Math.sin(t * 70) * 6 * vibra : 0), y, s, rot + (vibra ? Math.sin(t * 50) * 0.02 * vibra : 0), dibuja ? () => dibuja(ctx) : null); if (vibra) for (const sx of [-1, 1]) { ctx.save(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 6; ctx.globalAlpha = 0.5 + 0.5 * Math.sin(t * 20); for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(x, y, 210 * s + i * 30, sx > 0 ? -0.4 : Math.PI - 0.4, sx > 0 ? 0.4 : Math.PI + 0.4); ctx.stroke(); } ctx.restore(); } }
// mano grande sujetando un móvil (plano detalle)
function manoMovil(ctx, t, x, y, s, dibuja, o = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, 140, 300, 400, 80); volumen(ctx, YOU.ropa, -150, 140, 300, 400, 5); movil(ctx, 0, -60, 1.6, 0, dibuja ? () => dibuja(ctx) : null);
  for (const sx of [-1, 1]) { rr(ctx, sx * 150 - 50, 40, 100, 220, 50); volumen(ctx, YOU.skin, sx * 150 - 50, 40, 100, 220, 4); } const tp = o.teclea ? Math.sin(t * 16) * 14 : 0; for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 90, 120 + (sx > 0 ? tp : -tp)); ctx.rotate(sx * -0.5); rr(ctx, -26, -80, 52, 110, 26); volumen(ctx, o.hielo ? '#cfe8ff' : tono(YOU.skin, -0.03), -26, -80, 52, 110, 4); ctx.restore(); } ctx.restore(); }
const escribe = (txt, k) => txt.slice(0, Math.floor(txt.length * clamp(k, 0, 1)));
function coche(ctx, t, x, y, s = 1, col = '#e84a5a', dentro = null, vel = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.save(); ctx.beginPath(); ctx.moveTo(-150, -150); ctx.lineTo(-90, -238); ctx.lineTo(10, -238); ctx.lineTo(10, -150); ctx.closePath(); ctx.moveTo(30, -150); ctx.lineTo(30, -238); ctx.lineTo(130, -238); ctx.lineTo(196, -150); ctx.closePath(); ctx.fillStyle = '#cfe8f6'; ctx.fill(); ctx.clip(); if (dentro) dentro(ctx); ctx.fillStyle = 'rgba(255,255,255,0.25)'; ctx.fillRect(-160, -250, 30, 120); ctx.restore();
  ctx.beginPath(); ctx.moveTo(-330, -40); ctx.lineTo(-322, -130); ctx.quadraticCurveTo(-300, -152, -250, -152); ctx.lineTo(-160, -152); ctx.lineTo(-96, -250); ctx.lineTo(140, -250); ctx.lineTo(214, -152); ctx.lineTo(300, -142); ctx.quadraticCurveTo(342, -132, 342, -90); ctx.lineTo(342, -40); ctx.closePath();
  ctx.moveTo(-150, -150); ctx.lineTo(10, -150); ctx.lineTo(10, -238); ctx.lineTo(-90, -238); ctx.closePath(); ctx.moveTo(30, -150); ctx.lineTo(196, -150); ctx.lineTo(130, -238); ctx.lineTo(30, -238); ctx.closePath();
  ctx.save(); ctx.fillStyle = col; ctx.fill('evenodd'); ctx.lineWidth = 6; ctx.strokeStyle = '#1a1418'; ctx.stroke(); ctx.restore();
  ctx.strokeStyle = tono(col, -0.3); ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(20, -150); ctx.lineTo(20, -50); ctx.moveTo(-160, -150); ctx.lineTo(-160, -50); ctx.stroke(); rr(ctx, 50, -120, 40, 10, 4); ctx.fillStyle = '#2a2230'; ctx.fill(); rr(ctx, -130, -120, 40, 10, 4); ctx.fill();
  ctx.save(); ctx.shadowColor = '#fff6c0'; ctx.shadowBlur = 20; rr(ctx, 318, -122, 24, 30, 8); ctx.fillStyle = '#fff6c0'; ctx.fill(); ctx.restore(); rr(ctx, -334, -120, 16, 28, 6); ctx.fillStyle = '#ff4a4a'; ctx.fill();
  for (const wx of [-200, 210]) { ctx.save(); ctx.translate(wx, -40); ctx.beginPath(); ctx.arc(0, 0, 62, 0, 7); ctx.fillStyle = '#1a1418'; ctx.fill(); ctx.beginPath(); ctx.arc(0, 0, 34, 0, 7); ctx.fillStyle = '#c8ccd4'; ctx.fill(); ctx.rotate(t * vel); ctx.strokeStyle = '#6a6a74'; ctx.lineWidth = 6; for (let i = 0; i < 5; i++) { ctx.rotate(1.2566); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, 30); ctx.stroke(); } ctx.restore(); }
  ctx.restore(); }
// gimnasio del campus: ladrillo, gradas, canasta, reloj marcador y suelo de madera con líneas
function cajaPizza(ctx, t, x, y, s = 1, abre = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, -30, 300, 40, 6); volumen(ctx, '#c8a070', -150, -30, 300, 40, 3);
  if (abre > 0) { ctx.beginPath(); ctx.ellipse(0, -30, 130, 22, 0, 0, 7); volumen(ctx, '#e8a040', -130, -52, 260, 44, 3); for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(-90 + i * 30, -32 + (i % 2) * 8, 12, 6, 0, 0, 7); ctx.fillStyle = '#c83a2a'; ctx.fill(); } }
  ctx.save(); ctx.translate(0, -30); ctx.scale(1, Math.cos(abre * 1.9)); rr(ctx, -150, -8, 300, 16, 4); volumen(ctx, '#d8b080', -150, -8, 300, 16, 2); ctx.restore(); if (abre < 0.3) plano(ctx, 'PIZZA', 0, -10, 28, '#c83a2a'); ctx.restore(); }
// porción de pizza (punta hacia arriba)
const porcion = (c) => { c.save(); c.beginPath(); c.moveTo(0, -110); c.lineTo(-50, 20); c.quadraticCurveTo(0, 40, 50, 20); c.closePath(); volumen(c, '#f2b848', -50, -110, 100, 150, 3); rr(c, -54, 14, 108, 22, 10); volumen(c, '#c8884a', -54, 14, 108, 22, 2); for (const [px, py] of [[-12, -30], [14, -10], [-4, 0], [0, -60]]) { c.beginPath(); c.arc(px, py, 9, 0, 7); c.fillStyle = '#c83a2a'; c.fill(); } c.restore(); };
// ojeras bajo los ojos de una cabeza (hx, hy, r)
function ojeras(ctx, h, k = 1) { ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = 'rgba(90,60,120,0.75)'; ctx.lineWidth = h.r * 0.06; ctx.lineCap = 'round'; for (const sx of [-1, 1]) for (let i = 0; i < 2; i++) { ctx.beginPath(); ctx.arc(h.hx + sx * h.r * 0.36, h.hy + h.r * 0.02 + i * h.r * 0.08, h.r * 0.2, 0.5, 2.64); ctx.stroke(); } ctx.restore(); }
// oveja de contar (salta)
function oveja(ctx, t, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#2a2230'; for (const lx of [-30, -10, 14, 34]) ctx.fillRect(lx, 20, 8, 40); for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-40 + (i % 4) * 26, -10 + Math.floor(i / 4) * 26 - 10, 26, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.strokeStyle = '#c8c4d0'; ctx.lineWidth = 3; ctx.stroke(); }
  ctx.beginPath(); ctx.ellipse(66, -6, 22, 28, 0.3, 0, 7); ctx.fillStyle = '#2a2230'; ctx.fill(); ctx.beginPath(); ctx.arc(72, -12, 5, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
// cama sencilla de la residencia (para TÚ)
function camaTu(ctx, x, y, w = 760) { rr(ctx, x - w / 2, y - 60, w, 140, 16); volumen(ctx, '#4a6aa8', x - w / 2, y - 60, w, 140, 5); rr(ctx, x - w / 2 - 30, y - 300, 50, 400, 16); volumen(ctx, '#8a5a32', x - w / 2 - 30, y - 300, 50, 400, 4); rr(ctx, x - w / 2 + 30, y - 120, 200, 70, 30); volumen(ctx, '#f4f0e8', x - w / 2 + 30, y - 120, 200, 70, 3); }
// manta sobre las piernas de alguien sentado
function mantaTu(ctx, t, x, y, w = 460) { ctx.beginPath(); ctx.moveTo(x - w / 2, y - 150); for (let i = 0; i <= 8; i++) ctx.lineTo(x - w / 2 + i * w / 8, y - 150 + Math.sin(i * 1.3 + t * 2) * 6); ctx.lineTo(x + w / 2 + 20, y + 40); ctx.lineTo(x - w / 2 - 20, y + 40); ctx.closePath(); volumen(ctx, '#6a8ad0', x - w / 2, y - 160, w, 200, 4); ctx.strokeStyle = 'rgba(255,255,255,0.4)'; ctx.lineWidth = 6; for (let i = 1; i < 4; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + i * w / 4, y - 140); ctx.lineTo(x - w / 2 + i * w / 4 + 10, y + 30); ctx.stroke(); } }
// interior de coche visto desde atrás: salpicadero, parabrisas con autopista que corre
function mareo(ctx, t, x, y, r = 140, n = 5) { for (let i = 0; i < n; i++) { const an = t * 3 + i * 6.283 / n; const px = x + Math.cos(an) * r, py = y + Math.sin(an) * r * 0.3; ctx.save(); ctx.translate(px, py); ctx.rotate(t * 4 + i); ctx.beginPath(); for (let j = 0; j < 10; j++) { const rr2 = j % 2 ? 12 : 28; ctx.lineTo(Math.cos(j * 0.628) * rr2, Math.sin(j * 0.628) * rr2); } ctx.closePath(); volumen(ctx, '#ffd93d', -28, -28, 56, 56, 3); ctx.restore(); } }
// interior del coche visto desde el asiento del copiloto: ventanilla con paisaje que corre detrás de Maya
function porche(ctx, t, o = {}) { const g = ctx.createLinearGradient(0, -300, 0, 700); g.addColorStop(0, o.noche ? '#3a2a6a' : '#6a4aa0'); g.addColorStop(0.5, o.noche ? '#a04a7a' : '#ff8a6a'); g.addColorStop(1, '#ffd28a'); ctx.fillStyle = g; ctx.fillRect(-300, -300, AW + 600, 1100);
  ctx.save(); ctx.shadowColor = '#ffd28a'; ctx.shadowBlur = 80; ctx.beginPath(); ctx.arc(300, 560, 110, 0, 7); ctx.fillStyle = '#ffe0a0'; ctx.fill(); ctx.restore();
  for (let i = 0; i < 3; i++) { const x = ((t * 40 + i * 300) % 1400) - 200; ctx.strokeStyle = '#3a2a3a'; ctx.lineWidth = 4; ctx.beginPath(); const y = 200 + i * 60 + Math.sin(t * 2 + i) * 10, w = Math.sin(t * 8 + i) * 10; ctx.moveTo(x - 20, y - w); ctx.quadraticCurveTo(x - 10, y - 10, x, y); ctx.quadraticCurveTo(x + 10, y - 10, x + 20, y - w); ctx.stroke(); }
  rr(ctx, 760, -200, 1500, 900, 0); volumen(ctx, '#e8d8c0', 760, -200, 1500, 900, 6); ctx.strokeStyle = 'rgba(140,110,80,0.35)'; ctx.lineWidth = 3; for (let y = -180; y < 700; y += 44) { ctx.beginPath(); ctx.moveTo(760, y); ctx.lineTo(AW + 300, y); ctx.stroke(); }
  rr(ctx, 1240, 280, 240, 420, 8); volumen(ctx, '#7a3a3a', 1240, 280, 240, 420, 6); ctx.beginPath(); ctx.arc(1440, 500, 12, 0, 7); ctx.fillStyle = '#ffd25a'; ctx.fill(); rr(ctx, 1280, 320, 160, 120, 6); ctx.fillStyle = '#ffe8a8'; ctx.fill();
  for (const wx of [880, 1580]) { rr(ctx, wx, 260, 220, 220, 8); ctx.fillStyle = '#ffe8a8'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#f4f0e8'; ctx.stroke(); ctx.fillStyle = '#f4f0e8'; ctx.fillRect(wx + 104, 260, 12, 220); ctx.fillRect(wx, 364, 220, 12); }
  ctx.save(); ctx.translate(1360, 200); ctx.rotate(Math.sin(t * 1.5) * 0.05); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, -60); ctx.lineTo(0, 0); ctx.stroke(); ctx.save(); ctx.shadowColor = '#ffd25a'; ctx.shadowBlur = 40; ctx.beginPath(); ctx.arc(0, 20, 26, 0, 7); ctx.fillStyle = '#fff0b0'; ctx.fill(); ctx.restore(); ctx.restore();
  rr(ctx, 700, 700, 1600, 60, 4); volumen(ctx, '#a07a4a', 700, 700, 1600, 60, 4); for (let i = 0; i < 3; i++) { rr(ctx, 1160 - i * 30, 760 + i * 70, 400 + i * 60, 70, 4); volumen(ctx, '#b88a5a', 1160 - i * 30, 760 + i * 70, 400 + i * 60, 70, 4); }
  ctx.fillStyle = '#f4f0e8'; ctx.fillRect(760, 560, 360, 14); ctx.fillRect(1600, 560, 700, 14); for (let x = 770; x < 1110; x += 40) ctx.fillRect(x, 560, 12, 140); for (let x = 1610; x < 2300; x += 40) ctx.fillRect(x, 560, 12, 140);
  ctx.fillStyle = '#6aa05a'; ctx.fillRect(-300, 760, 1000, 600); ctx.fillStyle = '#c8c0b0'; ctx.fillRect(-300, 960, AW + 600, 400);
  for (const [px, s] of [[620, 1], [2050, 1.2]]) { rr(ctx, px - 50, 640, 100, 70, 10); volumen(ctx, '#c86a3a', px - 50, 640, 100, 70, 3); for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(px, 650); ctx.rotate(-1 + i * 0.5 + Math.sin(t * 2 + i) * 0.06); ctx.beginPath(); ctx.ellipse(0, -50 * s, 16, 50 * s, 0, 0, 7); ctx.fillStyle = '#4a8a4a'; ctx.fill(); ctx.restore(); } }
  if (o.noche) tinte(ctx, '#3a1a5a', 0.18); return { gy: 1000 }; }
// monitor de pulso (ECG); bpm controla la velocidad
function ecg(ctx, t, x, y, w, h, bpm, col = '#7affc8', fondo = '#10141c') { rr(ctx, x, y, w, h, 18); volumen(ctx, fondo, x, y, w, h, 5); ctx.save(); rr(ctx, x + 10, y + 10, w - 20, h - 20, 12); ctx.clip(); ctx.strokeStyle = 'rgba(122,255,200,0.12)'; ctx.lineWidth = 2; for (let gx = x; gx < x + w; gx += 40) { ctx.beginPath(); ctx.moveTo(gx, y); ctx.lineTo(gx, y + h); ctx.stroke(); }
  ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.lineJoin = 'round'; ctx.beginPath(); const per = w / (bpm / 30), off = (t * 300) % per, cy = y + h / 2; for (let px = x; px < x + w; px += 4) { const u = ((px - x + off) % per) / per; let yy = 0; if (u > 0.4 && u < 0.45) yy = -h * 0.35; else if (u >= 0.45 && u < 0.5) yy = h * 0.25; else if (u > 0.62 && u < 0.72) yy = -Math.sin((u - 0.62) / 0.1 * Math.PI) * h * 0.08; px === x ? ctx.moveTo(px, cy + yy) : ctx.lineTo(px, cy + yy); } ctx.stroke(); ctx.restore(); plano(ctx, `${Math.round(bpm)} BPM`, x + w - 20, y + 40, 40, col, 'right', 'Anton'); }
// halo de "siente esto" en un punto del cuerpo
function siente(ctx, t, x, y, k = 1, col = '#ff8ac0') { if (k <= 0) return; ctx.save(); for (let i = 0; i < 3; i++) { const u = (t * 1.2 + i / 3) % 1; ctx.globalAlpha = k * (1 - u); ctx.strokeStyle = col; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x, y, 20 + u * 70, 0, 7); ctx.stroke(); } ctx.globalAlpha = k * 0.5; const g = ctx.createRadialGradient(x, y, 2, x, y, 50); g.addColorStop(0, col); g.addColorStop(1, 'rgba(255,138,192,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(x, y, 50, 0, 7); ctx.fill(); ctx.restore(); }
// persona-icono (para cuadrículas)
function icono(ctx, x, y, s, col) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = col; ctx.beginPath(); ctx.arc(0, -40, 22, 0, 7); ctx.fill(); rr(ctx, -28, -14, 56, 60, 24); ctx.fill(); ctx.restore(); }

function suv(ctx, x, y, s = 1, faros = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -300, -330, 600, 330, 46); volumen(ctx, '#1c1d24', -300, -330, 600, 330, 7);
  rr(ctx, -240, -300, 480, 120, 22); ctx.fillStyle = '#05060a'; ctx.fill(); ctx.strokeStyle = '#3a3c48'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = 'rgba(160,190,255,0.25)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-180, -290); ctx.lineTo(-90, -190); ctx.stroke();
  rr(ctx, -150, -150, 300, 60, 12); ctx.fillStyle = '#0a0a10'; ctx.fill(); ctx.strokeStyle = '#555866'; ctx.lineWidth = 4; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-150 + i * 50, -150); ctx.lineTo(-150 + i * 50, -90); ctx.stroke(); }
  for (const sx of [-1, 1]) { ctx.save(); ctx.shadowColor = '#fff6d0'; ctx.shadowBlur = 60 * faros; rr(ctx, sx * 230 - 55, -160, 110, 50, 16); ctx.fillStyle = '#fffbe8'; ctx.fill(); ctx.restore();
    const g = ctx.createRadialGradient(sx * 230, -135, 10, sx * 230, -135, 380); g.addColorStop(0, `rgba(255,250,220,${0.55 * faros})`); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.fillRect(sx * 230 - 400, -520, 800, 800); }
  rr(ctx, -310, -40, 620, 50, 16); volumen(ctx, '#2a2b33', -310, -40, 620, 50, 4);
  for (const sx of [-1, 1]) { rr(ctx, sx * 220 - 50, -10, 100, 70, 14); ctx.fillStyle = '#08080c'; ctx.fill(); }
  ctx.restore(); }

// vapor que sube de una taza (k = intensidad 0..1)
function vapor(ctx, t, x, y, k = 1) { if (k <= 0) return; ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.75)'; ctx.lineCap = 'round'; for (let i = 0; i < 3; i++) { const q = (t * 0.5 + i / 3) % 1; ctx.globalAlpha = clamp(k, 0, 1) * (1 - q); ctx.lineWidth = 10 - q * 5; ctx.beginPath(); for (let j = 0; j <= 12; j++) { const u = j / 12; const px = x + (i - 1) * 22 + Math.sin(u * 6 + t * 3 + i) * 16, py = y - q * 60 - u * 120; j ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); } ctx.restore(); }

// ---------- piezas propias del largo-42 ----------
const FORM = ['E=mc²', '∑∞', 'π', '√-1', '∫x dx', '42', 'e^iπ', '∞', 'Δx', 'x²+y²', 'λ', 'f(x)', '∂/∂t', 'n!', 'φ', '7³'];
// fórmulas brillantes que orbitan alrededor de un punto
function formulas(ctx, t, x, y, r = 260, n = 8, k = 1, col = '#e8fbff', size = 40) { if (k <= 0) return; ctx.save(); ctx.font = `${size}px Anton`; ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 22;
  for (let i = 0; i < n; i++) { const an = i / n * 6.283 + t * 0.6; ctx.globalAlpha = clamp(k, 0, 1) * (0.6 + 0.4 * Math.sin(t * 3 + i)); ctx.fillStyle = i % 3 ? col : '#ffd93d'; ctx.fillText(FORM[i % FORM.length], x + Math.cos(an) * r, y + Math.sin(an) * r * 0.5); } ctx.restore(); }
// cerebro que brilla con rayitos
function genio(ctx, t, x, y, s = 1, k = 1) { if (k <= 0) return; ctx.save(); ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 50 * k; cerebro(ctx, t, x, y, s * back(clamp(k, 0, 1)), '#ff9ec0'); ctx.restore();
  ctx.save(); ctx.strokeStyle = '#bff6ff'; ctx.lineWidth = 8 * s; ctx.lineCap = 'round'; ctx.globalAlpha = clamp(k, 0, 1); for (let i = 0; i < 7; i++) { const an = -Math.PI * (0.08 + 0.84 * i / 6), l = 1 + 0.15 * Math.sin(t * 8 + i); ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * 170 * s, y + Math.sin(an) * 120 * s); ctx.lineTo(x + Math.cos(an) * 230 * s * l, y + Math.sin(an) * 170 * s * l); ctx.stroke(); } ctx.restore(); }
// despertador de campanas
function despertador(ctx, t, x, y, s = 1, vibra = 0, hora = '7:00') { const dx = vibra ? Math.sin(t * 60) * 8 * vibra : 0, rot = vibra ? Math.sin(t * 45) * 0.08 * vibra : 0; ctx.save(); ctx.translate(x + dx, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const sx of [-1, 1]) { ctx.beginPath(); ctx.arc(sx * 70, -170, 46, Math.PI, 0); ctx.closePath(); volumen(ctx, '#e8b040', sx * 70 - 46, -216, 92, 46, 4); }
  rr(ctx, -20, -225, 40, 20, 6); volumen(ctx, '#c89030', -20, -225, 40, 20, 2); for (const sx of [-1, 1]) { ctx.lineWidth = 12; ctx.strokeStyle = '#2a2230'; ctx.beginPath(); ctx.moveTo(sx * 70, -30); ctx.lineTo(sx * 100, 10); ctx.stroke(); }
  ctx.beginPath(); ctx.arc(0, -90, 110, 0, 7); volumen(ctx, '#e8503a', -110, -200, 220, 220, 6); ctx.beginPath(); ctx.arc(0, -90, 86, 0, 7); volumen(ctx, '#fbf6ea', -86, -176, 172, 172, 3);
  rr(ctx, -66, -116, 132, 52, 8); ctx.fillStyle = '#1a2a1a'; ctx.fill(); plano(ctx, hora, 0, -88, 40, '#7affa0'); ctx.restore();
  if (vibra) { ctx.save(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 6 * s; ctx.lineCap = 'round'; for (const sx of [-1, 1]) for (let i = 0; i < 3; i++) { const k = (t * 3 + i / 3) % 1; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(x, y - 150 * s, (150 + k * 120) * s, sx > 0 ? -0.6 : Math.PI - 0.6 + 1.2 - 1.2, sx > 0 ? -0.1 : Math.PI + 0.6 - 0.5); ctx.stroke(); } ctx.restore(); } }
// pila (batería) con nivel
function pila(ctx, x, y, s, k, col = '#5aff8a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -60, -120, 120, 240, 16); volumen(ctx, '#2a2a34', -60, -120, 120, 240, 4); rr(ctx, -24, -140, 48, 24, 6); volumen(ctx, '#8a8a94', -24, -140, 48, 24, 2);
  const h = 210 * clamp(k, 0, 1); rr(ctx, -48, 105 - h, 96, h, 8); ctx.fillStyle = k < 0.25 ? '#ff4a3a' : col; ctx.fill(); ctx.restore(); }
// techo visto desde la cama
function techo(ctx, t, o = {}) { ctx.fillStyle = '#f2ece0'; ctx.fillRect(-300, -300, AW + 600, AH + 600); ctx.strokeStyle = 'rgba(160,140,110,0.25)'; ctx.lineWidth = 3; for (let i = 0; i < 20; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 140, -300); ctx.lineTo(-300 + i * 140, AH + 300); ctx.stroke(); }
  const k = o.plano || 0; if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#1a3a6a'; ctx.fillRect(-300, -300, AW + 600, AH + 600); ctx.strokeStyle = 'rgba(160,210,255,0.35)'; ctx.lineWidth = 2; for (let i = 0; i < 50; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 60, -300); ctx.lineTo(-300 + i * 60, AH + 300); ctx.moveTo(-300, -300 + i * 60); ctx.lineTo(AW + 300, -300 + i * 60); ctx.stroke(); } ctx.restore(); }
  const sw = Math.sin(t * 1.2) * 0.12; ctx.save(); ctx.translate(960, 540); ctx.rotate(sw); ctx.beginPath(); ctx.arc(0, 0, 130, 0, 7); volumen(ctx, k > 0.5 ? '#bfe4ff' : '#fbf2d0', -130, -130, 260, 260, 5); ctx.beginPath(); ctx.arc(0, 0, 70, 0, 7); ctx.fillStyle = 'rgba(255,240,180,0.8)'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#fff6c8'; ctx.beginPath(); ctx.moveTo(-300, 900); ctx.lineTo(500, -300); ctx.lineTo(800, -300); ctx.lineTo(0, 1300); ctx.fill(); ctx.restore(); return { gy: 1000 }; }
// grieta que se dibuja sola (puntos en 0..1), con previsión punteada
function grieta(ctx, pts, k, col = '#6a5a48', lw = 6) { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = lw; ctx.lineCap = 'round'; ctx.lineJoin = 'round'; const n = pts.length - 1, m = k * n; ctx.beginPath(); ctx.moveTo(pts[0][0], pts[0][1]);
  for (let i = 1; i <= n; i++) { if (i - 1 > m) break; const u = clamp(m - (i - 1), 0, 1); ctx.lineTo(lerp(pts[i - 1][0], pts[i][0], u), lerp(pts[i - 1][1], pts[i][1], u)); } ctx.stroke(); ctx.restore(); }
const camino = (x0, y0, n, dx, dy, seed) => { const p = [[x0, y0]]; for (let i = 1; i <= n; i++) p.push([x0 + dx * i + (hash(seed + i) - 0.5) * 60, y0 + dy * i + (hash(seed + i * 3) - 0.5) * 90]); return p; };
// sala de examen: gimnasio con canasta plegada, reloj grande, pancarta
function salaExamen(ctx, t, o = {}) { ctx.fillStyle = '#e4dccb'; ctx.fillRect(-300, -300, AW + 600, AH + 600); for (let i = 0; i < 18; i++) { rr(ctx, -300 + i * 150, -300, 146, 900, 0); volumen(ctx, i % 2 ? '#ddd3bf' : '#e8e0cc', -300 + i * 150, -300, 146, 900, 1); }
  rr(ctx, 560, 70, 800, 90, 10); volumen(ctx, '#2a4a8a', 560, 70, 800, 90, 4); plano(ctx, o.cartel || 'TESTING CENTER · QUIET PLEASE', 960, 117, 46, '#ffffff');
  const hr = o.reloj ?? t * 0.5; ctx.save(); ctx.translate(1600, 260); ctx.beginPath(); ctx.arc(0, 0, 80, 0, 7); volumen(ctx, '#fbf6ea', -80, -80, 160, 160, 5); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 6; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(hr) * 60, -Math.cos(hr) * 60); ctx.moveTo(0, 0); ctx.lineTo(Math.sin(hr / 12) * 38, -Math.cos(hr / 12) * 38); ctx.stroke(); ctx.restore();
  ctx.save(); ctx.translate(260, 220); rr(ctx, -110, -70, 220, 140, 6); volumen(ctx, '#f8f8f4', -110, -70, 220, 140, 4); ctx.strokeStyle = '#e8503a'; ctx.lineWidth = 6; ctx.strokeRect(-36, -10, 72, 50); ctx.restore();
  for (let i = 0; i < 6; i++) { ctx.fillStyle = ['#e8503a', '#ffd93d', '#4a8ad8'][i % 3]; ctx.beginPath(); ctx.moveTo(380 + i * 220, 180); ctx.lineTo(430 + i * 220, 180); ctx.lineTo(405 + i * 220, 220 + Math.sin(t * 2 + i) * 4); ctx.fill(); }
  ctx.fillStyle = '#c89a62'; ctx.fillRect(-300, 640, AW + 600, 700); ctx.strokeStyle = 'rgba(110,70,30,0.3)'; ctx.lineWidth = 3; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.moveTo(-300 + i * 90, 640); ctx.lineTo(-600 + i * 130, 1400); ctx.stroke(); }
  ctx.strokeStyle = '#f4f0e6'; ctx.lineWidth = 8; ctx.beginPath(); ctx.ellipse(960, 900, 700, 140, 0, 0, 7); ctx.stroke(); return { gy: 1000 }; }
// pupitre visto de frente (tablero + patas)
function pupitre(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -170, -30, 340, 34, 6); volumen(ctx, '#b07a48', -170, -30, 340, 34, 3); ctx.fillStyle = '#5a5a64'; ctx.fillRect(-150, 4, 12, 170); ctx.fillRect(138, 4, 12, 170); ctx.restore(); }
// cuadernillo de examen abierto (k = páginas pasadas, rell = burbujas rellenas 0..1)
function cuadernillo(ctx, t, x, y, s = 1, rell = 0, pasa = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -180, -110, 360, 220, 6); volumen(ctx, '#fbfbf6', -180, -110, 360, 220, 3); ctx.fillStyle = '#2a2230'; ctx.fillRect(-2, -110, 4, 220);
  for (let r = 0; r < 6; r++) for (let c = 0; c < 4; c++) { const id = r * 4 + c, on = id / 24 < rell; ctx.beginPath(); ctx.arc(30 + c * 36, -80 + r * 32, 11, 0, 7); ctx.lineWidth = 3; ctx.strokeStyle = '#4a4a5a'; ctx.stroke(); if (on && (hash(id + r) * 4 | 0) === c % 4) { ctx.fillStyle = '#1a1a24'; ctx.fill(); } }
  ctx.strokeStyle = '#9a9aa8'; ctx.lineWidth = 4; for (let r = 0; r < 7; r++) { ctx.beginPath(); ctx.moveTo(-160, -84 + r * 28); ctx.lineTo(-30 - hash(r) * 40, -84 + r * 28); ctx.stroke(); }
  if (pasa > 0) { const k = pasa % 1; ctx.save(); ctx.scale(Math.cos(k * Math.PI), 1); rr(ctx, 0, -110, 180, 220, 4); volumen(ctx, '#f4f2ea', 0, -110, 180, 220, 2); ctx.restore(); } ctx.restore(); }
// lápiz (punta hacia abajo a la izquierda)
function lapiz(ctx, t, x, y, s = 1, rot = 0.6, humea = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -16, -220, 32, 200, 6); volumen(ctx, humea > 0.5 ? tono('#ffd93d', -0.25) : '#ffd93d', -16, -220, 32, 200, 3); rr(ctx, -16, -250, 32, 34, 6); volumen(ctx, '#ff9ab0', -16, -250, 32, 34, 2);
  ctx.beginPath(); ctx.moveTo(-16, -20); ctx.lineTo(16, -20); ctx.lineTo(0, 30); ctx.closePath(); volumen(ctx, '#f0d0a0', -16, -20, 32, 50, 2); ctx.beginPath(); ctx.moveTo(-5, 16); ctx.lineTo(5, 16); ctx.lineTo(0, 30); ctx.fillStyle = humea > 0.6 ? '#ff6a2a' : '#2a2230'; ctx.fill(); ctx.restore();
  if (humea > 0) { humo(ctx, t, x, y - 40, 0.35 * humea, '#8a8490'); if (humea > 0.6) chispas(ctx, t, x, y + 10, 8); } }
// mano grande que escribe (plano detalle)
function manoLapiz(ctx, t, x, y, s = 1, vel = 1, humea = 0) { const wx = Math.sin(t * 22 * vel) * 30 * Math.min(vel, 1.5), wy = Math.cos(t * 31 * vel) * 8; ctx.save(); ctx.translate(x + wx, y + wy); ctx.scale(s, s);
  rr(ctx, 60, 60, 300, 140, 60); volumen(ctx, YOU.ropa, 60, 60, 300, 140, 5); ctx.beginPath(); ctx.ellipse(40, 80, 90, 70, -0.3, 0, 7); volumen(ctx, YOU.skin, -50, 10, 180, 140, 4); ctx.restore(); lapiz(ctx, t, x + wx - 20 * s, y + wy + 20 * s, s * 0.9, 0.55, humea); }
// tecla de neón con texto
const NEON = (ctx, s, x, y, size, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(0.04); ctx.font = `${size}px Anton`; const w = ctx.measureText(s).width + size * 0.9, h = size * 1.45;
  ctx.beginPath(); rr(ctx, -w / 2, -h / 2, w, h, size * 0.35); ctx.fillStyle = 'rgba(14,10,24,0.85)'; ctx.fill(); ctx.shadowColor = col; ctx.shadowBlur = 40; ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); ctx.stroke(); ctx.shadowBlur = 0; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, size * 0.06); ctx.restore(); };
// cafetera de jarra
const jarra = (inc = 0) => (c) => { c.save(); c.rotate(inc); c.beginPath(); c.moveTo(-50, -90); c.lineTo(50, -90); c.lineTo(60, 40); c.quadraticCurveTo(0, 70, -60, 40); c.closePath(); volumen(c, 'rgba(200,230,250,0.9)', -60, -90, 120, 160, 4); c.beginPath(); c.moveTo(-56, -10); c.lineTo(56, -10); c.lineTo(60, 40); c.quadraticCurveTo(0, 70, -60, 40); c.closePath(); c.fillStyle = '#5a3018'; c.fill(); rr(c, -54, -110, 108, 26, 8); volumen(c, '#2a2230', -54, -110, 108, 26, 2); c.beginPath(); c.arc(70, -30, 34, -1.3, 1.3); c.lineWidth = 12; c.strokeStyle = '#2a2230'; c.stroke(); c.restore(); };
// taza grande con café y vapor (detalle)
function tazaG(ctx, t, x, y, s = 1, nivel = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-130, -200); ctx.lineTo(130, -200); ctx.lineTo(110, 0); ctx.quadraticCurveTo(0, 30, -110, 0); ctx.closePath(); volumen(ctx, '#fbf6ea', -130, -200, 260, 230, 5);
  ctx.beginPath(); ctx.arc(150, -110, 60, -1.3, 1.3); ctx.lineWidth = 26; ctx.strokeStyle = '#fbf6ea'; ctx.stroke(); ctx.lineWidth = 5; ctx.strokeStyle = '#2a2230'; ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -200, 130, 30, 0, 0, 7); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, -196, 116, 22 * nivel, 0, 0, 7); ctx.fillStyle = '#5a3018'; ctx.fill();
  plano(ctx, 'GENIUS', 0, -100, 46, '#2f5fd0'); ctx.restore(); }
// remolino de vapor (curva en espiral subiendo)
function remolino(ctx, t, x, y, s, fase, alfa = 0.7, col = 'rgba(255,255,255,ALPHA)', dash = null) { ctx.save(); ctx.strokeStyle = col.replace('ALPHA', alfa); ctx.lineWidth = 14 * s; ctx.lineCap = 'round'; if (dash) ctx.setLineDash(dash); ctx.beginPath(); for (let i = 0; i <= 40; i++) { const u = i / 40; const px = x + Math.sin(u * 9 + fase + t * 2) * 50 * s * (0.4 + u), py = y - u * 420 * s; i ? ctx.lineTo(px, py) : ctx.moveTo(px, py); } ctx.stroke(); ctx.restore(); }
// montón de libros de preparación con telarañas
function librosPrep(ctx, t, x, y, s = 1, polvo = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const C = ['#c84a4a', '#4a7ac8', '#e8b040', '#4a9a6a', '#8a5ab0'];
  for (let i = 0; i < 5; i++) { const w = 300 - i * 14; rr(ctx, -w / 2 + (i % 2 ? 8 : -6), -60 - i * 60, w, 56, 6); volumen(ctx, C[i], -w / 2, -60 - i * 60, w, 56, 3); plano(ctx, 'SAT PREP', (i % 2 ? 8 : -6), -32 - i * 60, 26, '#fff'); }
  if (polvo) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 2; ctx.save(); ctx.translate(130, -340); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(i * 0.5 + 1.6) * 120, Math.sin(i * 0.5 + 1.6) * 120); ctx.stroke(); } for (let r = 30; r < 120; r += 25) { ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i * 0.5 + 1.6; ctx.lineTo(Math.cos(an) * r, Math.sin(an) * r); } ctx.stroke(); } ctx.restore();
    const sy = -200 + Math.sin(t * 2) * 40; ctx.beginPath(); ctx.moveTo(60, -340); ctx.lineTo(60, sy); ctx.stroke(); ctx.beginPath(); ctx.arc(60, sy, 10, 0, 7); ctx.fillStyle = '#2a2230'; ctx.fill(); }
  ctx.restore(); }
// sello de "examen" (cuadernillo cerrado grande)
function librito(ctx, x, y, s, txt = 'SAT', col = '#2a4a8a', rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -160, -210, 320, 420, 10); volumen(ctx, col, -160, -210, 320, 420, 6); rr(ctx, -120, -150, 240, 110, 8); volumen(ctx, '#fbf6ea', -120, -150, 240, 110, 3); plano(ctx, txt, 0, -94, 80, col);
  ctx.fillStyle = 'rgba(255,255,255,0.7)'; for (let i = 0; i < 4; i++) ctx.fillRect(-110, 10 + i * 36, 220 - i * 30, 12); ctx.restore(); }
// birrete de graduación
function birrete(ctx, t, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-160, 0); ctx.lineTo(0, -70); ctx.lineTo(160, 0); ctx.lineTo(0, 70); ctx.closePath(); volumen(ctx, '#1a1a24', -160, -70, 320, 140, 5); rr(ctx, -90, 20, 180, 70, 20); volumen(ctx, '#1a1a24', -90, 20, 180, 70, 3);
  const sw = Math.sin(t * 3) * 0.3; ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(120, 10); ctx.lineTo(120 + Math.sin(sw) * 40, 110); ctx.stroke(); ctx.fillStyle = '#ffd93d'; ctx.fillRect(110 + Math.sin(sw) * 40, 100, 20, 40); ctx.restore(); }
// medidor semicircular 400-1600
function medidor(ctx, t, x, y, s, v) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 360, Math.PI, 0); ctx.lineTo(0, 0); ctx.closePath(); volumen(ctx, '#fbf6ea', -360, -360, 720, 360, 6);
  const C = ['#e8503a', '#e8a040', '#ffd93d', '#8ac84a', '#3aa85a']; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(0, 0, 320, Math.PI + i * Math.PI / 5, Math.PI + (i + 1) * Math.PI / 5); ctx.lineWidth = 50; ctx.strokeStyle = C[i]; ctx.stroke(); }
  for (let i = 0; i <= 12; i++) { const an = Math.PI + i * Math.PI / 12; ctx.lineWidth = 5; ctx.strokeStyle = '#2a2230'; ctx.beginPath(); ctx.moveTo(Math.cos(an) * 270, Math.sin(an) * 270); ctx.lineTo(Math.cos(an) * 240, Math.sin(an) * 240); ctx.stroke(); if (i % 3 === 0) plano(ctx, String(400 + i * 100), Math.cos(an) * 195, Math.sin(an) * 195 + 6, 34, '#2a2230'); }
  const an = Math.PI + clamp((v - 400) / 1200, 0, 1) * Math.PI; ctx.save(); ctx.rotate(an); rr(ctx, -10, -10, 290, 20, 10); volumen(ctx, '#2a2230', -10, -10, 290, 20, 2); ctx.restore(); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); volumen(ctx, '#e8503a', -30, -30, 60, 60, 3); ctx.restore(); }

// ===================== CAPÍTULO 1 · THE WAKE-UP (0-27) =====================
Object.assign(A, {
  // You woke up with infinite IQ.
  0: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.0, z1: 1.18, fx: 760, fy: 520, so: { hora: 'dia' } }, (gy, c, t) => { const u = ease(F(a, 0.05, 0.35)), b = F(a, 0.3, 0.6); camaTu(ctx, 760, gy - 30, 860);
      const pose = { mood: b > 0 ? 'sorpresa' : 'dormido', cierra: b <= 0, sentado: 1, incl: lerp(-0.5, 0, u), manoD: b > 0 ? [170, -330] : [120, -200], manoI: b > 0 ? [-170, -330] : [-100, -200], mira: [0.2, -0.3] };
      TU(ctx, t, 640, gy + 10, 1.0, pose); mantaTu(ctx, t, 700, gy + 10, 520); const h = cabeza(640, gy + 10, 1.0, pose);
      genio(ctx, t, h.hx, h.hy - 250, 0.6, b); formulas(ctx, t, h.hx, h.hy - 220, 340, 10, b); if (b <= 0) zzz(ctx, t, h.hx + 60, h.hy - 80); etiqueta(ctx, t, a.d * 0.55, 'IQ: ∞', 1350, 300, 110, '#ffd93d'); }),
  // And by Friday, it will ruin your life.
  1: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.25, z1: 1.45, fx: 1300, fy: 440, so: { hora: 'dia' }, tinte: ['#3a0a1a', F(a, 0.6, 1) * 0.35] }, (gy, c, t) => { const dias = ['MON', 'TUE', 'WED', 'THU', 'FRI']; const u = F(a, 0.05, 0.7) * 4; const i = Math.min(4, Math.floor(u));
      rr(ctx, 1080, 170, 440, 500, 14); volumen(ctx, '#fbf6ea', 1080, 170, 440, 500, 5); rr(ctx, 1080, 170, 440, 110, 14); volumen(ctx, i === 4 ? '#c81a2a' : '#e8503a', 1080, 170, 440, 110, 4); plano(ctx, 'THIS WEEK', 1300, 225, 50, '#fff');
      plano(ctx, dias[i], 1300, 470, i === 4 ? 200 : 170, i === 4 ? '#c81a2a' : '#2a2230'); if (i < 4) { const k = u % 1; ctx.save(); ctx.translate(1300, 280); ctx.scale(1, Math.max(0.02, 1 - k)); rr(ctx, -220, 0, 440, 390, 6); volumen(ctx, '#f4ecd8', -220, 0, 440, 390, 3); plano(ctx, dias[i], 0, 190, 170, '#2a2230'); ctx.restore(); }
      if (i === 4) { rodea(ctx, 1300, 470, 210, 130, F(a, 0.72, 0.9)); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 6; grieta(ctx, camino(1300, 600, 6, 0, -60, 9), F(a, 0.75, 1)); }
      const pose = { mood: i === 4 ? 'miedo' : 'duda', mira: [0.9, -0.4], manoD: [150, -260], manoI: [-60, -160], incl: i === 4 ? -0.08 : 0 }; TU(ctx, t + tiritar(t, i === 4 ? 0.02 : 0), 620, gy + 30, 0.95, pose); if (i === 4) sudor(ctx, t, 620, gy + 30, 0.95, pose, 3); }),
  // The alarm buzzes. Before the second beep,
  2: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.6, z1: 1.8, fx: 1180, fy: 700, so: { hora: 'dia' }, temblor: 0.3 }, (gy, c, t) => { const v = Math.sin(t * 8) > -0.2 ? 1 : 0;
      rr(ctx, 1000, gy - 260, 360, 270, 10); volumen(ctx, '#9a6a3e', 1000, gy - 260, 360, 270, 5); despertador(ctx, t, 1180, gy - 262, 0.85, v, '7:00'); taza(0)(ctx); ctx.save(); ctx.translate(1300, gy - 262); taza(0)(ctx); ctx.restore();
      const u = ease(F(a, 0.4, 0.95)); ctx.save(); ctx.translate(lerp(700, 1000, u), lerp(gy - 600, gy - 470, u)); ctx.rotate(0.3); rr(ctx, -260, -60, 260, 120, 50); volumen(ctx, YOU.ropa, -260, -60, 260, 120, 4); ctx.beginPath(); ctx.ellipse(30, 0, 80, 56, 0, 0, 7); volumen(ctx, YOU.skin, -50, -56, 160, 112, 4); ctx.restore();
      etiqueta(ctx, t, 0.3, 'BEEP!', 1420, 380, 90, '#ffffff', '#e8503a', 0.08); }),
  // you've already calculated the exact second its battery will die.
  3: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.3, z1: 1.42, fx: 1000, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { camaTu(ctx, 560, gy - 30, 760); const pose = { mood: 'neutral', sentado: 1, incl: -0.2, mira: [1, -0.1], manoD: [200, -250], manoI: [-90, -200] };
      TU(ctx, t, 470, gy + 10, 0.9, pose); mantaTu(ctx, t, 540, gy + 10, 440); rr(ctx, 1040, gy - 240, 300, 250, 10); volumen(ctx, '#9a6a3e', 1040, gy - 240, 300, 250, 5); despertador(ctx, t, 1190, gy - 242, 0.7, 0, '7:00');
      const k = ease(F(a, 0.1, 0.35)); ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#7ae8ff'; ctx.lineWidth = 6; ctx.setLineDash([14, 10]); ctx.beginPath(); ctx.moveTo(600, gy - 330); ctx.quadraticCurveTo(900, gy - 600, 1150, gy - 380); ctx.stroke(); ctx.restore();
      pop(ctx, F(a, 0.25, 0.45), 1330, 400, () => { rr(ctx, -260, -200, 520, 420, 24); volumen(ctx, '#10182a', -260, -200, 520, 420, 6); pila(ctx, -140, 20, 1.1, 0.62 - (t % 3) * 0.002); plano(ctx, 'BATTERY DIES IN', 90, -120, 34, '#7ae8ff');
        const s = 9 - Math.floor(t * 4) % 10; ['412 d', '06 h', '13 m', '0' + s + ' s'].forEach((x, i) => plano(ctx, x, 110, -50 + i * 64, 54, i === 3 ? '#ffd93d' : '#e8fbff')); }); }),
  // Stay with me,
  4: (ctx, a) => lugar(ctx, a, 'pasillo', { z0: 1.05, z1: 1.3, fx: 960, fy: 560, base: '#e8e0d0' }, (gy, c, t) => { const u = ease(F(a, 0, 0.7));
      const pose = { mood: 'feliz', mira: [0, 0], manoD: [200 + Math.sin(t * 9) * 40, -380], manoI: [-140, -160], anda: u < 1 ? t * 7 : undefined }; TU(ctx, t, 960, lerp(gy - 40, gy + 120, u), lerp(0.75, 1.15, u), pose);
      etiqueta(ctx, t, a.d * 0.4, 'COME ON!', 1450, 360, 70, '#ffd93d'); }),
  // because the strangest thing your new brain figures out comes at the very end.
  5: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.1, z1: 1.25, fx: 1000, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { const sh = Math.sin(t * 14) * 0.08;
      ctx.save(); ctx.translate(1240, gy - 350); ctx.rotate(sh); rr(ctx, -150, -110, 300, 220, 16); volumen(ctx, '#3a2a5a', -150, -110, 300, 220, 6); ctx.fillStyle = '#ffd93d'; ctx.fillRect(-150, -20, 300, 40); ctx.fillRect(-20, -110, 40, 220);
      ctx.beginPath(); ctx.arc(0, -10, 36, 0, 7); volumen(ctx, '#e8b040', -36, -46, 72, 72, 3); plano(ctx, '?', 0, -6, 60, '#3a2a5a'); ctx.restore(); ondas(ctx, t, 1240, gy - 350, '#ffd93d', 120, 300, 3, 6);
      const pose = { mood: 'duda', mira: [0.8, -0.2], manoD: [230, -330], manoI: [200, -250], cabeza: 0.1 }; TU(ctx, t, 940, gy + 30, 1.0, pose); signo(ctx, t, 0.6, 940, gy - 520, '?', '#7a3cc0');
      etiqueta(ctx, t, a.d * 0.5, 'THE END', 1240, gy - 540, 60, '#2a2230', '#ffd93d'); }),
  // Here's the deal. Every win this gift gives you unlocks a bigger problem,
  6: (ctx, a) => dato(ctx, a, (t) => { for (let i = 0; i < 4; i++) { const x = 300 + i * 420, y = 900 - i * 170; rr(ctx, x - 200, y, 400, 400, 8); volumen(ctx, '#c8a878', x - 200, y, 400, 400, 5);
      const k = F(a, 0.1 + i * 0.18, 0.25 + i * 0.18); if (k > 0) { pop(ctx, k, x - 80, y - 70, () => { ctx.fillStyle = '#ffd93d'; ctx.beginPath(); ctx.moveTo(-50, -70); ctx.lineTo(50, -70); ctx.lineTo(30, 10); ctx.lineTo(-30, 10); ctx.fill(); ctx.fillRect(-12, 10, 24, 40); ctx.fillRect(-40, 50, 80, 16); ctx.lineWidth = 4; ctx.strokeStyle = '#2a2230'; ctx.stroke(); });
        pop(ctx, F(a, 0.2 + i * 0.18, 0.32 + i * 0.18), x + 100, y - 70 - i * 20, () => { const s = 0.6 + i * 0.25; ctx.scale(s, s); rr(ctx, -70, -140, 140, 140, 16); volumen(ctx, '#e8503a', -70, -140, 140, 140, 5); plano(ctx, '!', 0, -70, 110, '#fff'); }); } }
      const st = Math.min(3, Math.floor(F(a, 0.05, 0.9) * 4)), fr = (F(a, 0.05, 0.9) * 4) % 1; const x = 300 + st * 420 - 60 + fr * 60, y = 900 - st * 170;
      TU(ctx, t, x - 60, y, 0.55, { mood: st > 1 ? 'miedo' : 'feliz', anda: t * 8, mira: [0.8, -0.2], manoD: [160, -300], manoI: [-120, -160] }); plano(ctx, 'EVERY WIN = BIGGER PROBLEM', 960, 110, 72, '#2a2230'); }),
  // and one of them is hiding inside your own body.
  7: (ctx, a) => dato(ctx, a, (t) => { const pose = { mood: 'sorpresa', mira: [0.3, 0], manoD: [160, -200], manoI: [-160, -200] }; TU(ctx, t, 960, 1040, 1.5, pose);
      const lx = lerp(500, 1150, ease(F(a, 0.1, 0.6))), ly = lerp(700, 380, ease(F(a, 0.1, 0.6))); ctx.save(); ctx.beginPath(); ctx.arc(lx, ly, 200, 0, 7); ctx.clip(); ctx.fillStyle = '#0a1a3a'; ctx.fillRect(lx - 200, ly - 200, 400, 400);
      ctx.globalAlpha = 0.9; const h = cabeza(960, 1040, 1.5, pose); cerebro(ctx, t, h.hx, h.hy - 20, 0.75, '#ff6a9a'); ctx.strokeStyle = '#bfe4ff'; ctx.lineWidth = 6; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(900 + i * 20, 650); ctx.lineTo(880 + i * 25, 980); ctx.stroke(); } ctx.restore();
      lupa(ctx, lx, ly, 1.15); signo(ctx, t, a.d * 0.65, h.hx + 300, h.hy - 120, '!', '#e8503a'); }, '#eef0f6', '#d8dce8'),
  // First, the good part. You sit up in bed,
  8: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.12, z1: 1.2, fx: 820, fy: 620, so: { hora: 'dia' } }, (gy, c, t) => { const u = ease(F(a, 0.1, 0.6)); camaTu(ctx, 760, gy - 30, 860);
      const pose = { mood: u > 0.6 ? 'feliz' : 'aburrido', sentado: 1, incl: lerp(-0.6, 0, u), manoD: u > 0.6 ? [190, -440 + Math.sin(t * 4) * 20] : [130, -200], manoI: u > 0.6 ? [-190, -440] : [-110, -200], mira: [0.3, -0.3] };
      TU(ctx, t, 640, gy + 10, 1.0, pose); mantaTu(ctx, t, 720, gy + 10, 540); for (let i = 0; i < 3; i++) { const bx = 1240 + ((t * 80 + i * 140) % 360), by = 260 + Math.sin(t * 5 + i) * 30; ctx.fillStyle = '#4a4a6a'; ctx.beginPath(); ctx.moveTo(bx - 20, by); ctx.quadraticCurveTo(bx - 10, by - 18 * Math.abs(Math.sin(t * 12 + i)), bx, by); ctx.quadraticCurveTo(bx + 10, by - 18 * Math.abs(Math.sin(t * 12 + i)), bx + 20, by); ctx.lineWidth = 5; ctx.strokeStyle = '#3a3a4a'; ctx.stroke(); }
      brillos(ctx, t, 1370, 300, 160, '#fff4c0'); }),
  // and the ceiling stops being a ceiling.
  9: (ctx, a) => lugar(ctx, a, (ctx2, t, o) => techo(ctx2, t, { plano: F(a, 0.2, 0.7) }), { z0: 1.0, z1: 1.25, fx: 960, fy: 540 }, (gy, c, t) => { const k = F(a, 0.3, 1);
      ctx.save(); ctx.globalAlpha = k; ctx.strokeStyle = '#bff6ff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.arc(960, 540, 300, 0, 7); ctx.stroke(); ctx.beginPath(); ctx.arc(960, 540, 420, 0, 6.283 * k); ctx.stroke(); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283; ctx.beginPath(); ctx.moveTo(960 + Math.cos(an) * 300, 540 + Math.sin(an) * 300); ctx.lineTo(960 + Math.cos(an) * 420, 540 + Math.sin(an) * 420); ctx.stroke(); } ctx.restore();
      formulas(ctx, t, 960, 540, 640, 12, k, '#e8fbff', 54); plano(ctx, 'r = 2.43 m', 1500, 860, 44 * k + 1, '#7ae8ff'); }),
  // Every tiny crack in the paint looks like an equation,
  10: (ctx, a) => lugar(ctx, a, (ctx2, t) => techo(ctx2, t, {}), { z0: 1.6, z1: 1.75, fx: 700, fy: 380 }, (gy, c, t) => { const pts = [[260, 300], [360, 340], [420, 300], [520, 360], [600, 330], [700, 400], [790, 370], [880, 430]];
      grieta(ctx, pts, 1, '#8a7a62', 7); grieta(ctx, [[520, 360], [540, 460], [600, 500]], 1, '#8a7a62', 5); const k = F(a, 0.15, 0.75); ctx.save(); ctx.font = '72px Anton'; ctx.textBaseline = 'middle'; ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 20; ctx.fillStyle = '#1a5aa8';
      const eq = 'y = 3x² − 7x + 2'; ctx.fillText(escribe(eq, k), 470, 260); ctx.restore(); lupa(ctx, 620 + Math.sin(t * 1.5) * 40, 380, 0.7); }),
  // and you can already see exactly how each one ends.
  11: (ctx, a) => lugar(ctx, a, (ctx2, t) => techo(ctx2, t, {}), { z0: 1.05, z1: 1.15, fx: 960, fy: 540 }, (gy, c, t) => { for (let j = 0; j < 4; j++) { const p = camino(200 + j * 380, 150 + (j % 2) * 120, 6, 70, 60, j * 7);
        grieta(ctx, p, 1, '#8a7a62', 6); const f = camino(p[6][0], p[6][1], 6, 60, 70, j * 7 + 50); ctx.save(); ctx.setLineDash([12, 12]); grieta(ctx, [p[6], ...f.slice(1)], F(a, 0.1 + j * 0.12, 0.5 + j * 0.12), '#2f9ad8', 5); ctx.restore();
        const e = f[6]; pop(ctx, F(a, 0.45 + j * 0.12, 0.6 + j * 0.12), e[0], e[1], () => { ctx.strokeStyle = '#e8503a'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-26, -26); ctx.lineTo(26, 26); ctx.moveTo(26, -26); ctx.lineTo(-26, 26); ctx.stroke(); plano(ctx, ['2031', '2044', '2029', '2058'][j], 0, 60, 34, '#e8503a'); }); } }),
  // You aren't guessing. You simply know.
  12: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.2, z1: 1.3, fx: 900, fy: 520, so: { hora: 'dia' } }, (gy, c, t) => { const u = F(a, 0.35, 0.9), cx = 1180, cy = lerp(gy - 420, gy - 760, Math.sin(u * Math.PI));
      const pose = { mood: 'feliz', mira: [0.6, -0.5], manoD: [190, -340], manoI: [-90, -200] }; TU(ctx, t, 860, gy + 20, 0.95, pose);
      ctx.save(); ctx.translate(u > 0 && u < 1 ? cx : u >= 1 ? 1100 : 1040, u > 0 && u < 1 ? cy : u >= 1 ? gy - 400 : gy - 400); ctx.scale(Math.cos(t * 20) * (u > 0 && u < 1 ? 1 : 0) || 1, 1); ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); volumen(ctx, '#e8c04a', -40, -40, 80, 80, 4); ctx.restore();
      pop(ctx, F(a, 0.15, 0.3), 1200, 200, () => { rr(ctx, -160, -60, 320, 120, 20); volumen(ctx, '#2a2230', -160, -60, 320, 120, 4); plano(ctx, 'HEADS', 0, 4, 70, '#ffd93d'); }); sello(ctx, t, a.d * 0.9, '100%', 1500, 420, 90, '#3aa85a'); }),
  // Answers arrive before the questions even finish forming in your head.
  13: (ctx, a) => dato(ctx, a, (t) => { const pose = { mood: 'neutral', mira: [0.2, 0] }; ctx.save(); ctx.beginPath(); ctx.ellipse(800, 560, 420, 380, 0, 0, 7); volumen(ctx, YOU.skin, 380, 180, 840, 760, 6); ctx.restore(); cerebro(ctx, t, 820, 480, 1.0, '#ff9ec0');
      const q = 'What is 4,817 × 9,263?'; const kq = F(a, 0.25, 1); ctx.save(); rr(ctx, 1080, 640, 760, 140, 30); volumen(ctx, '#fbf6ea', 1080, 640, 760, 140, 4); ctx.font = '56px Anton'; ctx.fillStyle = '#2a2230'; ctx.textBaseline = 'middle'; ctx.fillText(escribe(q, kq) + (t % 0.5 < 0.25 ? '|' : ''), 1110, 712); ctx.restore();
      pop(ctx, F(a, 0.08, 0.22), 1460, 330, () => { rr(ctx, -330, -90, 660, 180, 30); volumen(ctx, '#ffd93d', -330, -90, 660, 180, 6); plano(ctx, '44,619,871', 0, 6, 100, '#2a2230'); }); flecha(ctx, 1020, 420, 1120, 340, F(a, 0.05, 0.2), '#2f5fd0'); void pose; }, '#e8f2fb', '#c8dcee'),
  // You stumble into the kitchen and pour coffee.
  14: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.15, z1: 1.25, fx: 900, fy: 600, so: { hora: 'dia' } }, (gy, c, t) => { const u = ease(F(a, 0, 0.35)), p = F(a, 0.4, 0.95);
      const x = lerp(300, 820, u); const pose = { mood: 'aburrido', cierra: u < 1 && Math.sin(t * 3) > 0.5, anda: u < 1 ? t * 6 : undefined, incl: u < 1 ? Math.sin(t * 3) * 0.08 : 0, manoD: [200, -300], sostieneD: jarra(p > 0 ? -1.0 : 0), manoI: [100, -200] };
      rr(ctx, 520, gy - 240, 900, 40, 8); volumen(ctx, '#d8c4a0', 520, gy - 240, 900, 40, 3); ctx.save(); ctx.translate(1080, gy - 240); taza(0)(ctx); ctx.restore(); TU(ctx, t, x, gy + 40, 1.0, pose);
      if (p > 0 && p < 0.95) { ctx.strokeStyle = '#5a3018'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(1060, gy - 520); ctx.quadraticCurveTo(1080, gy - 400, 1078, gy - 290); ctx.stroke(); } vapor(ctx, t, 1080, gy - 320, p); }),
  // You can predict every swirl of the steam for the next ten minutes.
  15: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.7, z1: 1.85, fx: 960, fy: 520, so: { hora: 'dia' }, base: '#e8d8c0' }, (gy, c, t) => { rr(ctx, 300, gy - 200, 1320, 300, 8); volumen(ctx, '#d8c4a0', 300, gy - 200, 1320, 300, 3); tazaG(ctx, t, 960, gy - 200, 0.9);
      for (let i = 0; i < 3; i++) remolino(ctx, t, 900 + i * 60, gy - 400, 0.7, i * 2, 0.7); for (let i = 0; i < 3; i++) remolino(ctx, t + 0.6, 900 + i * 60, gy - 400, 0.7, i * 2, 0.9 * F(a, 0.2, 0.5), 'rgba(122,232,255,ALPHA)', [10, 14]);
      for (let i = 0; i < 4; i++) pop(ctx, F(a, 0.3 + i * 0.12, 0.42 + i * 0.12), 1180 + (i % 2) * 120, gy - 500 - i * 80, () => { rr(ctx, -70, -26, 140, 52, 14); volumen(ctx, '#10182a', -70, -26, 140, 52, 3); plano(ctx, `0${i * 3 + 1}:00`, 0, 2, 32, '#7ae8ff'); }); }),
  // Your phone buzzes. It's your friend Jake:
  16: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.2, z1: 1.32, fx: 900, fy: 640, so: { hora: 'dia' } }, (gy, c, t) => { const g = F(a, 0.4, 0.7);
      rr(ctx, 520, gy - 240, 900, 40, 8); volumen(ctx, '#d8c4a0', 520, gy - 240, 900, 40, 3); ctx.save(); ctx.translate(700, gy - 240); taza(0)(ctx); ctx.restore(); vapor(ctx, t, 700, gy - 310, 0.6);
      if (g <= 0) { movil(ctx, 1080 + Math.sin(t * 70) * 6, gy - 262, 0.4, 1.57 + Math.sin(t * 50) * 0.04, () => { ctx.fillStyle = '#3f9a5a'; ctx.fillRect(-78, -150, 156, 300); plano(ctx, 'JAKE', 0, 0, 40, '#fff'); }); ondas(ctx, t, 1080, gy - 262, '#2a2230', 60, 160, 2, 5); }
      const pose = { mood: 'sorpresa', mira: [0.5, 0.2], manoD: g > 0 ? [180, -380] : [190, -230], sostieneD: g > 0 ? (cc) => movil(cc, 0, -60, 0.4, 0, () => { cc.fillStyle = '#3f9a5a'; cc.fillRect(-78, -150, 156, 300); plano(cc, 'JAKE', 0, 0, 40, '#fff'); }) : undefined, manoI: [-100, -200] };
      TU(ctx, t, 900, gy + 40, 1.0, pose); etiqueta(ctx, t, 0.2, 'BZZZ', 1300, 340, 70, '#ffffff'); }),
  // 'Dude, the SAT is today. Did you even study?'
  17: (ctx, a) => partida(ctx, a, (t) => mitad(ctx, t, 'cocina', { z0: 1.25, z1: 1.35, fx: 960, fy: 640, so: { hora: 'dia' } }, (gy) => { TU(ctx, t, 960, gy + 40, 1.0, { mood: 'neutral', mira: [0, 0.4], manoD: [80, -330], sostieneD: (cc) => movil(cc, 0, -60, 0.4, 0, () => chat(cc, t, [['Dude, the SAT|is today.', 0, F(a, 0.2, 0.3)], ['Did you even|study??', 0, F(a, 0.5, 0.6)]], 'Jake')), manoI: [-90, -200] }); }),
    (t) => mitad(ctx, t, 'dormitorio', { z0: 1.2, z1: 1.3, fx: 960, fy: 620, so: { hora: 'dia' } }, (gy) => { librosPrep(ctx, t, 640, gy - 20, 0.8, 0); librosPrep(ctx, t, 1300, gy - 20, 0.6, 0); const pose = { mood: 'miedo', mira: [0, 0.3], manoD: [80, -330], sostieneD: (cc) => movil(cc, 0, -60, 0.4, 0, null), manoI: [-200, -380], incl: Math.sin(t * 6) * 0.05 };
      P(ctx, t, JAKE, 960, gy + 40, 1.0, pose); sudor(ctx, t, 960, gy + 40, 1.0, pose, 3); }), { etq: ['YOU', 'JAKE'], col: '#3f9a5a' }),
  // You haven't opened a single prep book. You shrug,
  18: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.2, z1: 1.3, fx: 900, fy: 620, so: { hora: 'dia' } }, (gy, c, t) => { librosPrep(ctx, t, 1250, gy - 10, 1.0, 1); const sh = Math.max(0, Math.sin(F(a, 0.4, 0.9) * Math.PI));
      const pose = { mood: 'feliz', cierra: sh > 0.5, mira: [0.5, 0], manoD: [220, -300 - sh * 120], manoI: [-220, -300 - sh * 120], cabeza: sh * 0.12 }; TU(ctx, t, 720, gy + 30 - sh * 10, 1.0, pose);
      sello(ctx, t, 0.4, 'UNOPENED', 1250, gy - 420, 70, '#d62f2f', 0.1); }),
  // grab your keys, and drive to the testing center.
  19: (ctx, a) => lugar(ctx, a, 'suburbio', { z0: 1.1, z1: 1.18, fx: 960, fy: 620, so: { hora: 'dia' } }, (gy, c, t) => { const u = F(a, 0, 1);
      coche(ctx, t, lerp(-200, 2000, ease(u)), gy + 20, 1.3, '#2f5fd0', (cc) => { P(cc, t, YOU, 80, 10, 0.5, { mood: 'feliz', sentado: 1, manoD: [80, -200], manoI: [40, -200], mira: [1, 0] }); }, 8);
      ctx.save(); ctx.translate(1650, gy - 170); rr(ctx, -10, 0, 20, 180, 4); volumen(ctx, '#5a5a64', -10, 0, 20, 180, 2); rr(ctx, -150, -90, 300, 100, 10); volumen(ctx, '#2a7a4a', -150, -90, 300, 100, 4); plano(ctx, 'TEST CENTER →', 0, -40, 34, '#fff'); ctx.restore(); }),
  // Quick reminder of the stakes. The SAT is the big college exam,
  20: (ctx, a) => dato(ctx, a, (t) => { librito(ctx, 620, 560 + Math.sin(t * 2) * 10, 1.2, 'SAT', '#2a4a8a', -0.08); const k = ease(F(a, 0.25, 0.6));
      ctx.save(); ctx.translate(1350, 640); ctx.scale(k, k); rr(ctx, -300, -160, 600, 320, 6); volumen(ctx, '#e8dcc0', -300, -160, 600, 320, 5); ctx.beginPath(); ctx.moveTo(-340, -160); ctx.lineTo(0, -330); ctx.lineTo(340, -160); ctx.closePath(); volumen(ctx, '#c84a4a', -340, -330, 680, 170, 5);
      for (let i = 0; i < 5; i++) { rr(ctx, -250 + i * 110, -140, 50, 280, 6); volumen(ctx, '#fbf6ea', -250 + i * 110, -140, 50, 280, 3); } plano(ctx, 'COLLEGE', 0, -210, 50, '#fff'); ctx.restore();
      birrete(ctx, t, 1350, lerp(-100, 260, ease(F(a, 0.5, 0.8))), 0.8); plano(ctx, 'THE BIG COLLEGE EXAM', 960, 1000, 60, '#2a2230'); }),
  // scored from four hundred up to sixteen hundred.
  21: (ctx, a) => dato(ctx, a, (t) => { const v = lerp(400, 1600, ease(F(a, 0.1, 0.8))) + (F(a, 0.8, 1) > 0 ? Math.sin(t * 30) * 8 : 0); medidor(ctx, t, 960, 820, 1.4, v);
      plano(ctx, String(Math.round(v / 10) * 10), 960, 950, 110, '#2a2230'); etiqueta(ctx, t, 0.2, 'MIN 400', 260, 240, 56, '#ffffff'); etiqueta(ctx, t, a.d * 0.75, 'MAX 1600', 1660, 240, 56, '#ffd93d'); }),
  // Most students need three hours and months of grinding.
  22: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.15, z1: 1.25, fx: 960, fy: 600, so: { hora: 'noche' } }, (gy, c, t) => { rr(ctx, 560, gy - 240, 800, 40, 8); volumen(ctx, '#9a6a3e', 560, gy - 240, 800, 40, 3);
      const n = Math.floor(F(a, 0, 1) * 6); for (let i = 0; i < n + 2; i++) { ctx.save(); ctx.translate(1240 - (i % 3) * 30, gy - 240 - i * 28); libros(1)(ctx); ctx.restore(); } for (let i = 0; i < n; i++) { ctx.save(); ctx.translate(640 + i * 40, gy - 240); taza(0)(ctx); ctx.restore(); }
      const pose = { mood: 'aburrido', sentado: 1, mira: [0, 0.5], manoD: [90, -220 + Math.sin(t * 9) * 10], sostieneD: (cc) => lapiz(cc, t, 0, 0, 0.4, 0.5), manoI: [-150, -320], incl: 0.05, cabeza: 0.1 };
      P(ctx, t, ALUMNOS[3], 960, gy + 60, 1.0, pose); calendario(ctx, t, 1600, 340, 0.8, String(['JAN', 'FEB', 'MAR', 'APR', 'MAY', 'JUN'][n] || 'JUN'), 'MONTH', (t * 1.5) % 1); despertador(ctx, t, 300, 420, 0.5, 0, `${1 + n % 3}:0${n}`); zzz(ctx, t, 1000, 520); }),
  // Even the best ones almost never touch a perfect score.
  23: (ctx, a) => dato(ctx, a, (t) => { ctx.beginPath(); ctx.moveTo(100, 1080); ctx.lineTo(960, 160); ctx.lineTo(1820, 1080); ctx.closePath(); volumen(ctx, '#a8b4c8', 100, 160, 1720, 920, 6); ctx.beginPath(); ctx.moveTo(780, 360); ctx.lineTo(960, 160); ctx.lineTo(1140, 360); ctx.closePath(); ctx.fillStyle = '#f4f8fc'; ctx.fill();
      ctx.save(); ctx.translate(960, 160); rr(ctx, -4, -150, 8, 150, 2); ctx.fillStyle = '#2a2230'; ctx.fill(); ctx.beginPath(); ctx.moveTo(4, -150); ctx.lineTo(120, -120 + Math.sin(t * 6) * 6); ctx.lineTo(4, -90); ctx.fill(); ctx.fillStyle = '#ffd93d'; ctx.fill(); plano(ctx, '1600', 58, -120, 30, '#2a2230'); ctx.restore();
      for (let i = 0; i < 5; i++) { const k = (t * 0.12 + i * 0.2) % 1, h = 0.2 + k * 0.6, x = lerp(240 + i * 30, 960, h) - 20, y = lerp(1000, 160, h); const cae = h > 0.65; P(ctx, t, ALUMNOS[i], x + (cae ? Math.sin(t * 20) * 6 : 0), y + 40, 0.35, { mood: cae ? 'miedo' : 'esfuerzo', anda: t * 6 + i, manoD: [120, -300], manoI: [60, -260], incl: cae ? -0.4 : 0.3 }); }
      plano(ctx, 'PERFECT SCORES: < 1%', 1500, 600, 56, '#2a2230'); }, '#dceaf6', '#bcd2e8'),
  // The proctor says 'begin,' and you flip open the booklet.
  24: (ctx, a) => lugar(ctx, a, salaExamen, { z0: 1.05, z1: 1.12, fx: 960, fy: 560 }, (gy, c, t) => { P(ctx, t, PROCTOR, 960, 700, 0.6, { mood: 'neutral', manoD: [200, -380], manoI: [-80, -160], mira: [0, 0] }); bocadillo(ctx, t, 0.2, 1220, 340, 'BEGIN.', 60);
      for (let r = 0; r < 2; r++) for (let i = 0; i < 6; i++) { const x = 220 + i * 300 + r * 150, y = 820 + r * 170, s = 0.5 + r * 0.15, me = r === 1 && i === 2; pupitre(ctx, x, y - 120 * s, s * 1.4); if (!me) alumno(ctx, t, i + r * 3, x, y, s, { mira: [0, 0.4], mood: 'neutral' });
        if (me) { const fl = F(a, 0.35, 0.6); TU(ctx, t, x, y, s, { mood: 'feliz', sentado: 1, manoD: [140, -170 - Math.sin(fl * Math.PI) * 80], manoI: [-90, -170], mira: [0, 0.5] }); }
        cuadernillo(ctx, t, x, y - 130 * s, s * 0.45, 0, me ? F(a, 0.35, 0.6) * 0.999 : 0); } }),
  // Your pencil starts moving before you finish reading the first line.
  25: (ctx, a) => lugar(ctx, a, salaExamen, { z0: 1.3, z1: 1.4, fx: 1060, fy: 820 }, (gy, c, t) => { rr(ctx, 200, 720, 1520, 600, 10); volumen(ctx, '#b07a48', 200, 720, 1520, 600, 5); cuadernillo(ctx, t, 960, 880, 1.8, F(a, 0.15, 1));
      const k = F(a, 0, 0.9); ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#ffd93d'; ctx.fillRect(660, 726, 220 * k, 22); ctx.restore(); manoLapiz(ctx, t, 1220, 800 + Math.floor(F(a, 0.15, 1) * 6) * 50, 0.9, 1.5); }),
  // Page after page flies by. Around you, students stare at you,
  26: (ctx, a) => lugar(ctx, a, salaExamen, { z0: 1.1, z1: 1.18, fx: 960, fy: 640 }, (gy, c, t) => { pupitre(ctx, 960, 860, 1.2); const pose = { mood: 'neutral', sentado: 1, manoD: [120, -200 + Math.sin(t * 25) * 10], manoI: [-90, -180], mira: [0, 0.5] }; TU(ctx, t, 960, 1000, 0.85, pose); cuadernillo(ctx, t, 960, 870, 0.5, 1, t * 3);
      for (let i = 0; i < 6; i++) { const k = (t * 1.3 + i / 6) % 1; ctx.save(); ctx.translate(960 + (i % 2 ? 1 : -1) * k * 500, 820 - k * 600); ctx.rotate(k * 5 + i); ctx.globalAlpha = 1 - k; rr(ctx, -60, -80, 120, 160, 4); volumen(ctx, '#fbfbf6', -60, -80, 120, 160, 2); ctx.restore(); }
      for (const [x, i] of [[420, 1], [1500, 4]]) { pupitre(ctx, x, 880, 1.0); alumno(ctx, t, i, x, 1010, 0.75, { mood: 'sorpresa', mira: [x < 960 ? 0.9 : -0.9, 0], cabeza: x < 960 ? 0.1 : -0.1 }); } }),
  // sweating, as your pencil starts to smoke.
  27: (ctx, a) => lugar(ctx, a, salaExamen, { z0: 1.25, z1: 1.35, fx: 1000, fy: 760 }, (gy, c, t) => { rr(ctx, 300, 760, 1400, 500, 10); volumen(ctx, '#b07a48', 300, 760, 1400, 500, 5); cuadernillo(ctx, t, 1150, 900, 1.3, 1);
      manoLapiz(ctx, t, 1320, 860, 0.8, 2.2, F(a, 0.1, 0.6)); const pose = { mood: 'miedo', sentado: 1, mira: [0.9, 0.2], manoD: [90, -180], manoI: [-90, -180] }; alumno(ctx, t, 2, 560, 1020, 0.95, pose); sudor(ctx, t, 560, 1020, 0.95, pose, 3);
      etiqueta(ctx, t, a.d * 0.5, 'SMOKE?!', 1350, 420, 70, '#ffffff', '#e8503a'); }),
});

// ---------- piezas del capítulo 2 ----------
// portátil abierto (pantalla en coordenadas -240..240, -310..-10)
function portatil(ctx, x, y, s = 1, dibuja = null, cierra = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -300, -10, 600, 34, 10); volumen(ctx, '#9aa0ac', -300, -10, 600, 34, 3);
  ctx.save(); ctx.scale(1, Math.max(0.04, 1 - cierra)); rr(ctx, -260, -330, 520, 330, 16); volumen(ctx, '#3a3e4a', -260, -330, 520, 330, 5); ctx.fillStyle = '#10182a'; ctx.fillRect(-240, -310, 480, 290); if (dibuja && cierra < 0.6) { ctx.save(); ctx.beginPath(); ctx.rect(-240, -310, 480, 290); ctx.clip(); dibuja(ctx); ctx.restore(); } ctx.restore(); ctx.restore(); }
// gráfica de bolsa que se dibuja (k 0..1); perf = 1 sube siempre
function grafica(ctx, t, x, y, w, h, k, perf = 0, seed = 3, lw = 8) { ctx.save(); ctx.strokeStyle = 'rgba(122,232,255,0.15)'; ctx.lineWidth = 2; for (let i = 0; i <= 4; i++) { ctx.beginPath(); ctx.moveTo(x, y - h * i / 4); ctx.lineTo(x + w, y - h * i / 4); ctx.stroke(); }
  const n = 30, m = Math.max(1, Math.floor(n * clamp(k, 0, 1))); let px = 0, py = 0; ctx.lineWidth = lw; ctx.lineJoin = 'round'; ctx.lineCap = 'round'; for (let i = 1; i <= m; i++) { const u0 = (i - 1) / n, u1 = i / n; const f = (u) => perf ? u * 0.85 + 0.05 + Math.sin(u * 40) * 0.015 : 0.5 + Math.sin(u * 9 + seed) * 0.2 + (hash(Math.floor(u * n) + seed) - 0.5) * 0.25;
    const a0 = f(u0), a1 = f(u1); ctx.strokeStyle = a1 >= a0 ? '#3aff8a' : '#ff4a5a'; ctx.beginPath(); ctx.moveTo(x + u0 * w, y - a0 * h); ctx.lineTo(x + u1 * w, y - a1 * h); ctx.stroke(); px = x + u1 * w; py = y - a1 * h; }
  ctx.beginPath(); ctx.arc(px, py, lw * 1.4, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); return [px, py]; }
// billete
function billete(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -70, -34, 140, 68, 6); volumen(ctx, '#7ac87a', -70, -34, 140, 68, 3); ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); ctx.fillStyle = '#4a9a5a'; ctx.fill(); plano(ctx, '$', 0, 2, 28, '#e8ffe8'); ctx.restore(); }
// sobre de carta
function sobre(ctx, x, y, s = 1, rot = 0, col = '#fbf6ea') { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -90, -60, 180, 120, 6); volumen(ctx, col, -90, -60, 180, 120, 4); ctx.beginPath(); ctx.moveTo(-90, -60); ctx.lineTo(0, 10); ctx.lineTo(90, -60); ctx.lineWidth = 4; ctx.strokeStyle = '#2a2230'; ctx.stroke(); ctx.restore(); }
// hoja con ecuaciones
function hoja(ctx, x, y, s = 1, rot = 0, k = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -110, -150, 220, 300, 4); volumen(ctx, '#fbfbf6', -110, -150, 220, 300, 3); ctx.strokeStyle = '#3a5aa8'; ctx.lineWidth = 4; ctx.lineCap = 'round';
  const n = Math.floor(9 * k); for (let i = 0; i < n; i++) { ctx.beginPath(); let xx = -90; ctx.moveTo(xx, -120 + i * 30); while (xx < 60 + hash(i) * 30) { xx += 14; ctx.lineTo(xx, -120 + i * 30 + Math.sin(xx * 0.4 + i) * 6); } ctx.stroke(); } ctx.restore(); }
// edificio de columnas con frontón
function columnas(ctx, x, y, s, txt, col = '#c84a4a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -300, -320, 600, 320, 6); volumen(ctx, '#e8dcc0', -300, -320, 600, 320, 5); ctx.beginPath(); ctx.moveTo(-340, -320); ctx.lineTo(0, -490); ctx.lineTo(340, -320); ctx.closePath(); volumen(ctx, col, -340, -490, 680, 170, 5);
  for (let i = 0; i < 5; i++) { rr(ctx, -250 + i * 110, -300, 50, 300, 6); volumen(ctx, '#fbf6ea', -250 + i * 110, -300, 50, 300, 3); } plano(ctx, txt, 0, -375, 60, '#fff'); for (let i = 0; i < 4; i++) { rr(ctx, -340 + i * 10, -i * 0 + 0 + i * 18 - 0, 680 - i * 20, 18, 2); volumen(ctx, '#d8ccb0', -340 + i * 10, i * 18, 680 - i * 20, 18, 2); } ctx.restore(); }
// contador grande de dinero
const dinero = (v) => '$' + Math.round(v).toLocaleString('en-US');
// bocadillo-sueño (nube de pensamiento)
function pensa(ctx, t, x, y, w, h, k, fn) { if (k <= 0) return; const s = back(clamp(k, 0, 1)); ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.fillStyle = '#fbfbf6'; ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 6;
  for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283; ctx.beginPath(); ctx.arc(Math.cos(an) * w * 0.45, Math.sin(an) * h * 0.42, h * 0.28, 0, 7); ctx.fill(); ctx.stroke(); } ctx.beginPath(); ctx.ellipse(0, 0, w * 0.48, h * 0.44, 0, 0, 7); ctx.fill();
  for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(-w * 0.3 - i * 30, h * 0.6 + i * 40, 18 - i * 5, 0, 7); ctx.fill(); ctx.stroke(); } fn(); ctx.restore(); }
// virus/germen
function germen(ctx, t, x, y, r, col = '#8ac84a', vivo = 1) { ctx.save(); ctx.translate(x, y); ctx.rotate(t * 0.8); ctx.globalAlpha = clamp(vivo, 0, 1); ctx.strokeStyle = tono(col, -0.3); ctx.lineWidth = r * 0.12; for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283; ctx.beginPath(); ctx.moveTo(Math.cos(an) * r, Math.sin(an) * r); ctx.lineTo(Math.cos(an) * r * 1.35, Math.sin(an) * r * 1.35); ctx.stroke(); ctx.beginPath(); ctx.arc(Math.cos(an) * r * 1.4, Math.sin(an) * r * 1.4, r * 0.1, 0, 7); ctx.fillStyle = tono(col, -0.3); ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); volumen(ctx, col, -r, -r, 2 * r, 2 * r, 4); ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.1, r * 0.12, 0, 7); ctx.arc(r * 0.3, -r * 0.1, r * 0.12, 0, 7); ctx.fill(); ctx.restore(); }
// cápsula de cura que brilla
function capsula(ctx, t, x, y, s = 1, k = 1) { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 2) * 0.2 - 0.5); ctx.scale(s * back(clamp(k, 0, 1)), s * back(clamp(k, 0, 1))); ctx.shadowColor = '#7affc8'; ctx.shadowBlur = 40; rr(ctx, -110, -45, 220, 90, 45); volumen(ctx, '#fbfbf6', -110, -45, 220, 90, 5); ctx.shadowBlur = 0; ctx.save(); ctx.beginPath(); ctx.rect(-110, -45, 110, 90); ctx.clip(); rr(ctx, -110, -45, 220, 90, 45); volumen(ctx, '#3ac88a', -110, -45, 220, 90, 5); ctx.restore(); ctx.restore(); }
// escáner de corrección
function escaner(ctx, t, x, y, s, hojaK) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -220, -160, 440, 200, 20); volumen(ctx, '#d8dce4', -220, -160, 440, 200, 6); rr(ctx, -160, -190, 320, 40, 8); volumen(ctx, '#9aa0ac', -160, -190, 320, 40, 3);
  rr(ctx, 60, -130, 130, 60, 8); ctx.fillStyle = '#10182a'; ctx.fill(); ctx.beginPath(); ctx.arc(-150, -60, 14, 0, 7); ctx.fillStyle = Math.sin(t * 10) > 0 ? '#3aff8a' : '#1a5a3a'; ctx.fill(); const hy = lerp(-330, -170, clamp(hojaK, 0, 1)); rr(ctx, -120, hy, 240, 150, 4); volumen(ctx, '#fbfbf6', -120, hy, 240, 150, 2); ctx.restore(); }

// ===================== CAPÍTULO 2 · THE GIFT (28-55) =====================
Object.assign(A, {
  // Forty seconds. That's all it takes you to finish the whole test,
  28: (ctx, a) => lugar(ctx, a, salaExamen, { z0: 1.12, z1: 1.2, fx: 960, fy: 600 }, (gy, c, t) => { const u = ease(F(a, 0.35, 0.95));
      for (const [x, i] of [[300, 1], [620, 2], [1320, 4], [1640, 5]]) { pupitre(ctx, x, 860, 1.0); alumno(ctx, t, i, x, 1000, 0.75, { mood: 'esfuerzo', mira: [0, 0.6], manoD: [90, -190 + Math.sin(t * 6 + i) * 8], manoI: [-90, -180] }); cuadernillo(ctx, t, x, 840, 0.4, 0.2); }
      pupitre(ctx, 960, 860, 1.0); TU(ctx, t, 960, lerp(1000, 980, u), 0.75, { mood: 'feliz', sentado: u < 0.3 ? 1 : 0, manoD: [150, -260 - u * 80], manoI: [-90, -180], sostieneD: u > 0.3 ? (cc) => cuadernillo(cc, t, 0, -40, 0.35, 1) : undefined, mira: [0, -0.2] });
      ctx.save(); ctx.translate(960, 300); ctx.beginPath(); ctx.arc(0, 0, 120, 0, 7); volumen(ctx, '#fbf6ea', -120, -120, 240, 240, 6); const k = F(a, 0, 0.4); ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 100, -Math.PI / 2, -Math.PI / 2 + k * 6.283 * 0.67); ctx.closePath(); ctx.fillStyle = 'rgba(232,80,58,0.5)'; ctx.fill(); rr(ctx, -20, -150, 40, 30, 6); volumen(ctx, '#e8503a', -20, -150, 40, 30, 2); ctx.restore();
      plano(ctx, `0:${String(Math.round(k * 40)).padStart(2, '0')}`, 960, 470, 70, '#e8503a'); }),
  // and you hand it in with a calm smile.
  29: (ctx, a) => lugar(ctx, a, salaExamen, { z0: 1.4, z1: 1.5, fx: 960, fy: 640 }, (gy, c, t) => { rr(ctx, 700, 760, 520, 60, 8); volumen(ctx, '#8a5a35', 700, 760, 520, 60, 4); ctx.fillStyle = '#6a4228'; ctx.fillRect(720, 820, 480, 300);
      const u = ease(F(a, 0.1, 0.55)), jaw = F(a, 0.55, 0.75); P(ctx, t, PROCTOR, 1260, 1080, 0.95, { mood: jaw > 0 ? 'sorpresa' : 'aburrido', boca: jaw > 0.5 ? 'grito' : undefined, mira: [-0.9, 0.3], manoD: [-150, -330], manoI: [100, -200], sostieneI: undefined });
      TU(ctx, t, 640, 1080, 0.95, { mood: 'feliz', cierra: true, mira: [0.9, 0], manoD: [lerp(150, 330, u), -330], sostieneD: u < 1 ? (cc) => cuadernillo(cc, t, 40, -20, 0.4, 1) : undefined, manoI: [-90, -200] });
      if (u >= 1) cuadernillo(ctx, t, 960, 740, 0.4, 1); brillos(ctx, t, 600, 520, 120, '#fff4c0'); signo(ctx, t, a.d * 0.6, 1330, 470, '!', '#e8503a'); }),
  // Perfect score. Sixteen hundred out of sixteen hundred,
  30: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.05, 0.55)); rr(ctx, 360, 260, 1200, 440, 30); volumen(ctx, '#1a1a24', 360, 260, 1200, 440, 8);
      const v = String(Math.round(lerp(400, 1600, k))).padStart(4, '0'); for (let i = 0; i < 4; i++) { rr(ctx, 420 + i * 280, 300, 240, 360, 16); volumen(ctx, '#2a2a34', 420 + i * 280, 300, 240, 360, 3); plano(ctx, v[i], 540 + i * 280, 490, 280, k >= 1 ? '#ffd93d' : '#e8fbff'); ctx.fillStyle = '#10101a'; ctx.fillRect(420 + i * 280, 476, 240, 6); }
      plano(ctx, '/ 1600', 960, 800, 90, '#2a2230'); if (k >= 1) { for (let i = 0; i < 40; i++) { const q = (t * 0.6 + hash(i)) % 1; ctx.save(); ctx.translate(hash(i + 9) * 1920, q * 1200 - 100); ctx.rotate(t * 4 + i); ctx.fillStyle = ['#ff4a8a', '#ffd93d', '#4a8ad8', '#3aff8a'][i % 4]; ctx.fillRect(-10, -5, 20, 10); ctx.restore(); } } sello(ctx, t, a.d * 0.6, 'PERFECT', 1560, 860, 80, '#3aa85a', -0.15); }),
  // and the proctor checks the machine twice, just to be sure.
  31: (ctx, a) => lugar(ctx, a, salaExamen, { z0: 1.25, z1: 1.35, fx: 960, fy: 620 }, (gy, c, t) => { rr(ctx, 600, 800, 720, 50, 8); volumen(ctx, '#8a5a35', 600, 800, 720, 50, 4); ctx.fillStyle = '#6a4228'; ctx.fillRect(620, 850, 680, 300);
      const vez = F(a, 0, 0.5) > 0 && F(a, 0, 0.5) < 1 ? 0 : 1, k = vez ? F(a, 0.5, 0.8) : F(a, 0.05, 0.35); escaner(ctx, t, 1060, 800, 1.0, k); if (k >= 1) pop(ctx, 1, 1145, 690, () => plano(ctx, '1600', 0, 0, 40, '#3aff8a'));
      const pose = { mood: vez ? 'sorpresa' : 'duda', mira: [0.8, 0.2], manoD: vez && F(a, 0.85, 1) > 0 ? [60, -400] : [230, -320], manoI: [-80, -200], incl: 0.08 }; P(ctx, t, PROCTOR, 700, 1100, 1.0, pose);
      for (let i = 0; i <= vez; i++) pop(ctx, F(a, 0.35 + i * 0.5, 0.45 + i * 0.5), 1300, 420 + i * 140, () => { ctx.strokeStyle = '#3aa85a'; ctx.lineWidth = 18; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(-10, 30); ctx.lineTo(50, -40); ctx.stroke(); plano(ctx, `CHECK ${i + 1}`, 140, 0, 40, '#2a2230'); }); }),
  // Exams are boring now, so you try something with real stakes.
  32: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.15, z1: 1.25, fx: 900, fy: 600, so: { hora: 'tarde' } }, (gy, c, t) => { const th = F(a, 0.15, 0.45), id = F(a, 0.55, 0.75);
      ctx.save(); ctx.translate(1240, gy - 10); rr(ctx, -70, -150, 140, 150, 10); volumen(ctx, '#8a8a94', -70, -150, 140, 150, 4); ctx.restore(); if (th > 0 && th < 1) { const x = lerp(860, 1240, th), y = lerp(gy - 420, gy - 160, th) - Math.sin(th * Math.PI) * 220; ctx.save(); ctx.translate(x, y); ctx.rotate(th * 8); rr(ctx, -50, -60, 100, 120, 6); volumen(ctx, '#fbfbf6', -50, -60, 100, 120, 3); ctx.restore(); }
      if (th >= 1) { ctx.save(); ctx.translate(1240, gy - 160); ctx.rotate(0.4); rr(ctx, -50, -60, 100, 120, 6); volumen(ctx, '#fbfbf6', -50, -60, 100, 120, 3); ctx.restore(); }
      TU(ctx, t, 820, gy + 30, 1.0, { mood: id > 0 ? 'feliz' : 'aburrido', cierra: id <= 0 && th <= 0, boca: th <= 0 ? 'grito' : undefined, mira: [0.6, -0.4], manoD: th > 0 && th < 0.3 ? [260, -420] : id > 0 ? [180, -520] : [180, -300], manoI: th <= 0 ? [-60, -400] : [-100, -200] });
      if (id > 0) { ctx.save(); ctx.translate(820, gy - 640); ctx.scale(back(id), back(id)); bombilla(ctx, t, 0, 0, 0.9, true); ctx.restore(); } etiqueta(ctx, t, a.d * 0.7, 'REAL STAKES', 1400, 330, 70, '#ffd93d'); }),
  // You open a trading app and look at the market.
  33: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.3, z1: 1.4, fx: 960, fy: 560, so: { hora: 'dia' }, tinte: ['#0a0a14', 0.35] }, (gy, c, t) => { const k = F(a, 0.15, 1);
      manoMovil(ctx, t, 960, 660, 1.0, (cc) => { cc.fillStyle = '#0a1020'; cc.fillRect(-80, -152, 160, 304); plano(cc, 'TRADE', 0, -130, 20, '#7ae8ff'); grafica(cc, t, -70, 40, 140, 120, k, 0, 5, 3); plano(cc, '+0.00%', 0, 80, 18, '#3aff8a');
        rr(cc, -60, 106, 54, 26, 6); cc.fillStyle = '#3aa85a'; cc.fill(); rr(cc, 6, 106, 54, 26, 6); cc.fillStyle = '#d63a3a'; cc.fill(); plano(cc, 'BUY', -33, 120, 14, '#fff'); plano(cc, 'SELL', 33, 120, 14, '#fff'); }); }),
  // To you, the market reads like a weather forecast. Rain here,
  34: (ctx, a) => dato(ctx, a, (t) => { rr(ctx, 160, 160, 1600, 760, 24); volumen(ctx, '#10182a', 160, 160, 1600, 760, 8); grafica(ctx, t, 220, 860, 1480, 600, 1, 0, 2, 10);
      const k = F(a, 0.2, 0.6); for (const [x, y, rain] of [[520, 330, 1], [1000, 300, 0], [1420, 360, 1]]) { ctx.save(); ctx.globalAlpha = k; if (rain) { nube(ctx, t, x, y, 0.9, { col: '#8a94a8' }); ctx.strokeStyle = '#7ab8ff'; ctx.lineWidth = 5; for (let i = 0; i < 8; i++) { const q = (t * 2 + i / 8) % 1; ctx.beginPath(); ctx.moveTo(x - 90 + i * 25, y + 60 + q * 300); ctx.lineTo(x - 100 + i * 25, y + 90 + q * 300); ctx.stroke(); } } else sol(ctx, t, x, y, 70); ctx.restore(); }
      plano(ctx, 'MARKET FORECAST', 960, 110, 64, '#2a2230'); etiqueta(ctx, t, a.d * 0.55, 'RAIN HERE', 520, 640, 50, '#7ab8ff'); }, '#e2ecf6', '#c4d4e8'),
  // sunshine there, and a storm coming at two o'clock.
  35: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.1, z1: 1.2, fx: 960, fy: 560, so: { hora: 'dia' }, temblor: F(a, 0.75, 1) * 0.4 }, (gy, c, t) => { rr(ctx, 980, 180, 760, 480, 18); volumen(ctx, '#10182a', 980, 180, 760, 480, 6); grafica(ctx, t, 1020, 620, 680, 380, 1, 0, 8, 6);
      sol(ctx, t, 1160, 300, 50); const st = F(a, 0.4, 0.8); ctx.save(); ctx.globalAlpha = st; nube(ctx, t, 1560, 300, 0.7, { col: '#4a4a5a' }); if (Math.sin(t * 9) > 0.5) rayo(ctx, t, 1560, 340, 1520, 600, 1, 3); ctx.restore(); despertador(ctx, t, 1560, 860, 0.45, st > 0.8 ? 1 : 0, '2:00');
      TU(ctx, t, 660, gy + 30, 1.0, { mood: 'feliz', mira: [1, -0.3], manoD: [260, -480], manoI: [-90, -200], incl: -0.05 }); flecha(ctx, 820, 420, 1480, 330, F(a, 0.3, 0.55), '#ffd93d'); }),
  // You put in a thousand dollars. By lunch, it's ten thousand.
  36: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.2, z1: 1.3, fx: 960, fy: 620, so: { hora: 'dia' } }, (gy, c, t) => { rr(ctx, 500, gy - 240, 920, 40, 8); volumen(ctx, '#d8c4a0', 500, gy - 240, 920, 40, 3);
      const k = F(a, 0.35, 0.9); portatil(ctx, 1080, gy - 240, 0.8, (cc) => { grafica(cc, t, -220, -40, 440, 240, 0.2 + k * 0.8, 1, 1, 5); plano(cc, dinero(lerp(1000, 10000, ease(k))), 0, -270, 50, '#3aff8a'); });
      ctx.save(); ctx.translate(700, gy - 240); ctx.fillStyle = '#e8c48a'; rr(ctx, -90, -40, 180, 40, 18); ctx.fill(); ctx.fillStyle = '#7ac84a'; ctx.fillRect(-84, -48, 168, 10); ctx.fillStyle = '#e8c48a'; rr(ctx, -90, -80, 180, 36, 18); ctx.fill(); ctx.restore();
      TU(ctx, t, 820, gy + 40, 0.95, { mood: 'feliz', mira: [0.8, 0.3], manoD: [200, -270 + Math.sin(t * 14) * 8], manoI: [-60, -300], sostieneI: (cc) => { cc.fillStyle = '#e8c48a'; rr(cc, -50, -20, 100, 40, 14); cc.fill(); }, cabeza: 0.06 });
      despertador(ctx, t, 1600, 340, 0.4, 0, k > 0.5 ? '12:30' : '9:00'); etiqueta(ctx, t, 0.2, '$1,000', 1500, 560, 56, '#ffffff'); }),
  // By dinner, it's a hundred thousand dollars.
  37: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.12, z1: 1.22, fx: 960, fy: 580, so: { hora: 'noche' } }, (gy, c, t) => { const k = ease(F(a, 0, 0.8));
      for (let i = 0; i < 60 * k; i++) billete(ctx, 500 + hash(i) * 920, gy - 20 - hash(i + 4) * 160 * k, 1, hash(i + 8) * 3); for (let i = 0; i < 8; i++) { const q = (t * 0.5 + i / 8) % 1; billete(ctx, 400 + hash(i + 30) * 1100, -60 + q * 900, 0.9, t * 2 + i); }
      TU(ctx, t, 960, gy + 30, 1.0, { mood: 'risa', mira: [0, -0.4], manoD: [220, -520], manoI: [-220, -520] }); plano(ctx, dinero(lerp(10000, 100000, k)), 960, 200, 120, '#3aa85a'); }),
  // Not one trade goes wrong. Not even a little.
  38: (ctx, a) => dato(ctx, a, (t) => { for (let r = 0; r < 4; r++) for (let i = 0; i < 8; i++) { const id = r * 8 + i, x = 300 + i * 190, y = 300 + r * 160, k = F(a, id * 0.02, id * 0.02 + 0.1); rr(ctx, x - 80, y - 60, 160, 120, 16); volumen(ctx, '#fbf6ea', x - 80, y - 60, 160, 120, 3);
      if (k > 0) pop(ctx, k, x, y, () => { ctx.strokeStyle = '#3aa85a'; ctx.lineWidth = 14; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-30, 0); ctx.lineTo(-8, 24); ctx.lineTo(36, -28); ctx.stroke(); }); }
      const lx = 300 + ((t * 300) % 1400), ly = 380 + Math.sin(t * 1.3) * 200; lupa(ctx, lx, ly, 1.0); plano(ctx, 'LOSSES: 0', 960, 980, 80, '#d63a3a'); }, '#eaf4ea', '#cfe4cf'),
  // And in the real world, that is exactly what looks suspicious.
  39: (ctx, a) => lugar(ctx, a, 'oficina', { z0: 1.12, z1: 1.25, fx: 960, fy: 560, so: { hora: 'noche' }, tinte: ['#3a0a1a', 0.15 + 0.15 * Math.sin(Date.now() * 0) + F(a, 0.5, 1) * 0.15] }, (gy, c, t) => { rr(ctx, 560, 160, 800, 440, 16); volumen(ctx, '#10182a', 560, 160, 800, 440, 6); grafica(ctx, t, 600, 560, 720, 360, F(a, 0, 0.6), 1, 1, 8);
      const al = Math.sin(t * 10) > 0; ctx.save(); ctx.globalAlpha = F(a, 0.5, 0.6) * (al ? 0.9 : 0.3); ctx.beginPath(); ctx.arc(960, 110, 40, 0, 7); ctx.fillStyle = '#ff3a3a'; ctx.shadowColor = '#ff3a3a'; ctx.shadowBlur = 50; ctx.fill(); ctx.restore();
      for (const [x, i] of [[420, 0], [1500, 3]]) P(ctx, t, ALUMNOS[i], x, gy + 40, 0.9, { mood: 'duda', mira: [x < 960 ? 0.8 : -0.8, -0.4], manoD: [140, -330], manoI: [-140, -200], cabeza: x < 960 ? 0.15 : -0.15 }); signo(ctx, t, a.d * 0.5, 420, 240, '?', '#e8503a'); signo(ctx, t, a.d * 0.6, 1500, 240, '?', '#e8503a'); }),
  // The SEC, the agency that polices Wall Street,
  40: (ctx, a) => lugar(ctx, a, 'avenida', { z0: 1.05, z1: 1.15, fx: 960, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { columnas(ctx, 960, gy - 40, 1.25, 'SEC', '#2a4a8a');
      ctx.save(); ctx.translate(380, gy - 40); rr(ctx, -8, -360, 16, 360, 4); volumen(ctx, '#3a3a44', -8, -360, 16, 360, 2); rr(ctx, -150, -380, 300, 70, 8); volumen(ctx, '#2a7a4a', -150, -380, 300, 70, 3); plano(ctx, 'WALL ST', 0, -344, 44, '#fff'); ctx.restore();
      for (let i = 0; i < 3; i++) { const x = lerp(1700 + i * 140, 1100 + i * 110, ease(F(a, 0.1, 0.9))); P(ctx, t, i === 1 ? JEFA : AGENTE, x, gy + 20, 0.7, { mood: 'enfado', anda: t * 7 + i, mira: [-1, 0], manoD: [80, -170], sostieneD: (cc) => { rr(cc, -40, -30, 80, 60, 6); volumen(cc, '#3a2a1a', -40, -30, 80, 60, 2); }, manoI: [-80, -170] }); }
      etiqueta(ctx, t, a.d * 0.4, 'MARKET POLICE', 960, 220, 64, '#ffd93d'); }),
  // notices a perfect streak that no human has ever pulled off.
  41: (ctx, a) => lugar(ctx, a, 'oficina', { z0: 1.2, z1: 1.35, fx: 980, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { rr(ctx, 1040, 180, 640, 420, 16); volumen(ctx, '#10182a', 1040, 180, 640, 420, 6); const [px, py] = grafica(ctx, t, 1080, 560, 560, 340, 1, 1, 1, 7);
      rodea(ctx, 1360, 380, 320, 200, F(a, 0.3, 0.55)); plano(ctx, 'STREAK: 412 / 412', 1360, 640, 40, '#ff4a5a');
      P(ctx, t, JEFA, 700, gy + 50, 1.05, { mood: F(a, 0.5, 1) > 0 ? 'enfado' : 'sorpresa', mira: [1, -0.3], manoD: [360, -440], manoI: [-80, -200] }); void px; void py; sello(ctx, t, a.d * 0.7, 'INVESTIGATE', 1360, 450, 70, '#d62f2f', -0.12); }),
  // You sigh, close the app, and decide to use your brain for something nobler.
  42: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.25, z1: 1.35, fx: 960, fy: 600, so: { hora: 'noche' } }, (gy, c, t) => { rr(ctx, 700, gy - 240, 700, 40, 8); volumen(ctx, '#8a5a35', 700, gy - 240, 700, 40, 3);
      const cl = ease(F(a, 0.25, 0.5)), id = F(a, 0.6, 0.8); portatil(ctx, 1150, gy - 240, 0.7, (cc) => grafica(cc, t, -220, -40, 440, 240, 1, 1, 1, 5), cl);
      TU(ctx, t, 780, gy + 40, 1.0, { mood: id > 0 ? 'feliz' : 'aburrido', cierra: cl < 1 && cl > 0, mira: [0.6, 0.2], manoD: cl < 1 ? [300, -300 + cl * 60] : [180, -500], manoI: [-90, -200] }); if (cl <= 0) { ctx.save(); ctx.globalAlpha = 0.6; vapor(ctx, t, 900, gy - 560, 1); ctx.restore(); }
      if (id > 0) { ctx.save(); ctx.translate(780, gy - 640); ctx.scale(back(id), back(id)); corazon(ctx, 0, 0, 1, '#ff4a8a'); ctx.restore(); brillos(ctx, t, 780, gy - 640, 150); } etiqueta(ctx, t, a.d * 0.65, 'SOMETHING NOBLER', 1350, 300, 60, '#ffd93d'); }),
  // Something that actually helps people.
  43: (ctx, a) => lugar(ctx, a, 'plaza', { z0: 1.05, z1: 1.15, fx: 960, fy: 580, so: { hora: 'dia' } }, (gy, c, t) => { for (let i = 0; i < 5; i++) { const x = 320 + i * 320, k = F(a, 0.1 + i * 0.12, 0.3 + i * 0.12), pose = { mood: k > 0.5 ? 'feliz' : 'triste', mira: [0, 0], manoD: k > 0.5 ? [180, -460] : [80, -180], manoI: k > 0.5 ? [-180, -460] : [-80, -180], incl: k > 0.5 ? 0 : 0.15, salto: k > 0.5 ? Math.abs(Math.sin(t * 6 + i)) * 0.6 : 0 };
      P(ctx, t, ALUMNOS[i], x, gy + 40, 0.8, pose); if (k > 0.5) corazones(ctx, t, x, gy - 380, 3, '#ff4a8a', 160); else { ctx.save(); ctx.globalAlpha = 0.5; nube(ctx, t, x, gy - 520, 0.4, { col: '#8a94a8' }); ctx.restore(); } } plano(ctx, 'HELP PEOPLE', 960, 150, 80, '#2a2230'); }),
  // So you open a blank notebook and start writing. Within one night,
  44: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.2, z1: 1.3, fx: 960, fy: 600, so: { hora: 'noche' } }, (gy, c, t) => { rr(ctx, 600, gy - 260, 760, 40, 8); volumen(ctx, '#9a6a3e', 600, gy - 260, 760, 40, 3);
      ctx.save(); ctx.translate(1240, gy - 260); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(40, -160); ctx.lineTo(-30, -240); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-90, -230); ctx.lineTo(30, -280); ctx.lineTo(10, -200); ctx.closePath(); volumen(ctx, '#e8b040', -90, -280, 120, 80, 3); ctx.restore();
      ctx.save(); ctx.globalAlpha = 0.25; ctx.fillStyle = '#fff4b0'; ctx.beginPath(); ctx.moveTo(1180, gy - 470); ctx.lineTo(820, gy - 260); ctx.lineTo(1260, gy - 260); ctx.fill(); ctx.restore();
      const k = F(a, 0.1, 1); rr(ctx, 820, gy - 290, 300, 30, 4); volumen(ctx, '#fbfbf6', 820, gy - 290, 300, 30, 2); ctx.save(); ctx.strokeStyle = '#3a5aa8'; ctx.lineWidth = 3; for (let i = 0; i < 6 * k; i++) { ctx.beginPath(); ctx.moveTo(830 + i * 45, gy - 278); ctx.lineTo(860 + i * 45, gy - 272); ctx.stroke(); } ctx.restore();
      TU(ctx, t, 780, gy + 60, 1.0, { mood: 'esfuerzo', sentado: 1, mira: [0.6, 0.6], manoD: [180 + Math.sin(t * 20) * 20, -300], sostieneD: (cc) => lapiz(cc, t, 0, 0, 0.35, 0.5), manoI: [140, -300] });
      ctx.save(); ctx.translate(lerp(1350, 1650, k), 260 + Math.sin(k * 3) * 30); ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.fillStyle = '#fff6d0'; ctx.shadowColor = '#fff6d0'; ctx.shadowBlur = 40; ctx.fill(); ctx.restore(); }),
  // you've solved a disease doctors have fought for decades.
  45: (ctx, a) => dato(ctx, a, (t) => { for (let i = 0; i < 7; i++) { const x = 300 + (i % 4) * 420 + (i > 3 ? 210 : 0), y = 340 + (i > 3 ? 360 : 0) + Math.sin(t * 2 + i) * 20, k = F(a, 0.25 + i * 0.07, 0.35 + i * 0.07);
      if (k < 1) germen(ctx, t, x, y, 70 * (1 + k * 0.3), '#8ac84a', 1 - k); if (k > 0 && k < 1) { ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 8; for (let j = 0; j < 8; j++) { const an = j / 8 * 6.283; ctx.beginPath(); ctx.moveTo(x + Math.cos(an) * 60 * k * 2, y + Math.sin(an) * 60 * k * 2); ctx.lineTo(x + Math.cos(an) * 120 * k * 2, y + Math.sin(an) * 120 * k * 2); ctx.stroke(); } ctx.restore(); }
      if (k > 0 && k < 0.6) { ctx.save(); ctx.font = '40px Anton'; ctx.fillStyle = '#2f5fd0'; ctx.textAlign = 'center'; ctx.fillText(FORM[i], lerp(960, x, k / 0.6), lerp(1000, y, k / 0.6)); ctx.restore(); } }
      calendario(ctx, t, 1700, 900, 0.6, String(Math.round(lerp(1980, 2026, F(a, 0, 0.5)))), 'YEAR', 0); sello(ctx, t, a.d * 0.85, 'SOLVED', 960, 980, 80, '#3aa85a'); }, '#eef6ee', '#d4e8d4'),
  // The math fills three hundred pages. Every line is clean,
  46: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.3, z1: 1.45, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { rr(ctx, 500, gy - 260, 920, 40, 8); volumen(ctx, '#9a6a3e', 500, gy - 260, 920, 40, 3); const n = Math.floor(lerp(1, 300, ease(F(a, 0, 0.85))));
      for (let i = 0; i < Math.min(40, n / 7.5); i++) { rr(ctx, 1040 - (i % 2) * 6, gy - 280 - i * 11, 240, 11, 2); volumen(ctx, '#fbfbf6', 1040, gy - 280 - i * 11, 240, 11, 1); }
      for (let i = 0; i < 4; i++) { const q = (t * 1.5 + i / 4) % 1; hoja(ctx, lerp(760, 1160, q), gy - 300 - Math.sin(q * Math.PI) * 300, 0.4, q * 6, 1); }
      TU(ctx, t, 640, gy + 50, 0.95, { mood: 'feliz', sentado: 1, mira: [0.8, 0.2], manoD: [220 + Math.sin(t * 20) * 20, -320], manoI: [120, -280] }); plano(ctx, `PAGE ${n}`, 1160, 220, 70, '#ffd93d'); }),
  // and every step leads straight to a working cure.
  47: (ctx, a) => dato(ctx, a, (t) => { rr(ctx, 300, 100, 1000, 880, 10); volumen(ctx, '#fbfbf6', 300, 100, 1000, 880, 6); ctx.strokeStyle = 'rgba(80,120,200,0.25)'; ctx.lineWidth = 2; for (let i = 0; i < 16; i++) { ctx.beginPath(); ctx.moveTo(300, 160 + i * 52); ctx.lineTo(1300, 160 + i * 52); ctx.stroke(); }
      const L = ['f(x) = ∫ g(t) dt', '→ ∂p/∂t = −λp', '→ p(t) = p₀ e^−λt', '→ λ > 0  ✓', '→ dose = 7.3 mg', '∴ CURE']; const k = F(a, 0, 0.8) * L.length;
      for (let i = 0; i < L.length; i++) { const kk = clamp(k - i, 0, 1); if (kk <= 0) break; ctx.save(); ctx.font = '58px Anton'; ctx.fillStyle = i === 5 ? '#3aa85a' : '#1a3a8a'; ctx.fillText(escribe(L[i], kk), 360, 200 + i * 130); ctx.restore(); }
      flecha(ctx, 1000, 860, 1480, 640, F(a, 0.75, 0.9), '#3aa85a'); capsula(ctx, t, 1580, 560, 1.3, F(a, 0.8, 0.95)); }, '#e6eef8', '#c8d8ec'),
  // You email it to the biggest medical journals in the country,
  48: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.1, z1: 1.2, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { rr(ctx, 360, gy - 240, 700, 40, 8); volumen(ctx, '#9a6a3e', 360, gy - 240, 700, 40, 3); const s = F(a, 0.3, 0.4);
      portatil(ctx, 760, gy - 240, 0.65, (cc) => { cc.fillStyle = '#eef0f6'; cc.fillRect(-240, -310, 480, 290); plano(cc, 'To: journals', -100, -270, 30, '#2a2230'); plano(cc, '📎 cure.pdf (300 p.)', 0, -190, 30, '#2a2230'); rr(cc, 60, -110, 150, 60, 12); cc.fillStyle = s > 0 ? '#3aa85a' : '#2f5fd0'; cc.fill(); plano(cc, s > 0 ? 'SENT ✓' : 'SEND', 135, -80, 30, '#fff'); });
      TU(ctx, t, 500, gy + 50, 0.95, { mood: 'feliz', sentado: 1, mira: [0.8, 0.3], manoD: [s > 0 ? 260 : 300, s > 0 ? -330 : -280], manoI: [140, -280] });
      for (let i = 0; i < 3; i++) { const k = F(a, 0.4 + i * 0.08, 0.85 + i * 0.05); if (k > 0 && k < 1) sobre(ctx, lerp(900, 1350 + i * 140, k), lerp(gy - 500, 300 + i * 40, k) - Math.sin(k * Math.PI) * 120, 0.6, Math.sin(t * 6 + i) * 0.2); }
      for (let i = 0; i < 3; i++) columnas(ctx, 1350 + i * 160, 380 + i * 40 + 120, 0.22, 'MED', ['#2a4a8a', '#8a2a4a', '#2a7a4a'][i]); }),
  // then lie back, sure that tomorrow the whole world will know.
  49: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.1, z1: 1.2, fx: 900, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { camaTu(ctx, 900, gy - 30, 860); ctx.save(); ctx.translate(980, gy - 150); ctx.rotate(-Math.PI / 2);
      TU(ctx, t, 0, 0, 0.9, { mood: 'feliz', cierra: true, manoD: [60, -560], manoI: [-60, -560] }); ctx.restore(); mantaTu(ctx, t, 1060, gy + 10, 480);
      pensa(ctx, t, 1250, 330, 640, 380, F(a, 0.2, 0.4), () => { rr(ctx, -230, -150, 460, 300, 6); volumen(ctx, '#f4f0e2', -230, -150, 460, 300, 3); plano(ctx, 'THE DAILY', 0, -110, 40, '#2a2230'); plano(ctx, 'TEEN CURES', 0, -40, 62, '#d62f2f'); plano(ctx, 'DISEASE!', 0, 30, 62, '#d62f2f'); for (let i = 0; i < 3; i++) { ctx.fillStyle = '#b8b0a0'; ctx.fillRect(-200, 80 + i * 18, 400 - i * 60, 8); } }); zzz(ctx, t, 900, gy - 480); }),
  // The replies come fast. Rejected. Rejected. Rejected.
  50: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.2, z1: 1.3, fx: 960, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { rr(ctx, 560, gy - 240, 800, 40, 8); volumen(ctx, '#9a6a3e', 560, gy - 240, 800, 40, 3);
      const n = [F(a, 0.15, 0.25), F(a, 0.4, 0.5), F(a, 0.65, 0.75)]; for (let i = 0; i < 3; i++) if (n[i] > 0) { const y = lerp(-200, 520 + i * 30, ease(n[i])); ctx.save(); ctx.translate(1150 + i * 110, y); ctx.rotate(-0.15 + i * 0.12); rr(ctx, -150, -100, 300, 200, 6); volumen(ctx, '#fbf6ea', -150, -100, 300, 200, 4); ctx.restore(); sello(ctx, t, a.d * (0.25 + i * 0.25), 'REJECTED', 1150 + i * 110, 520 + i * 30, 50, '#d62f2f', -0.15 + i * 0.12); }
      const sad = n[0] > 0 ? 1 : 0; const pose = { mood: n[2] > 0 ? 'triste' : sad ? 'sorpresa' : 'feliz', mira: [0.8, -0.2], manoD: [180, -300], manoI: [-90, -200], incl: n[2] > 0 ? 0.1 : 0 }; TU(ctx, t + tiritar(t, n[1] > 0 ? 0.03 : 0), 760, gy + 40, 1.0, pose); }),
  // Not because you're wrong, but because nobody can prove you're right.
  51: (ctx, a) => dato(ctx, a, (t) => { const sw = Math.sin(t * 2) * 0.15; ctx.save(); ctx.translate(960, 520); rr(ctx, -12, 0, 24, 420, 6); volumen(ctx, '#8a6a3a', -12, 0, 24, 420, 3); rr(ctx, -200, 420, 400, 40, 8); volumen(ctx, '#8a6a3a', -200, 420, 400, 40, 3); ctx.rotate(sw); rr(ctx, -440, -10, 880, 20, 8); volumen(ctx, '#c89a4a', -440, -10, 880, 20, 3);
      for (const sx of [-1, 1]) { const y = 160 + sx * sw * 0; ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx * 420, 0); ctx.lineTo(sx * 420 - 100, 160); ctx.moveTo(sx * 420, 0); ctx.lineTo(sx * 420 + 100, 160); ctx.stroke(); ctx.save(); ctx.translate(sx * 420, y); ctx.rotate(-sw); ctx.beginPath(); ctx.ellipse(0, 0, 120, 30, 0, 0, Math.PI); volumen(ctx, '#c89a4a', -120, 0, 240, 30, 3); if (sx < 0) hoja(ctx, 0, -100, 0.6, 0.1); else plano(ctx, '?', 0, -60, 120, '#d62f2f'); ctx.restore(); } ctx.restore();
      etiqueta(ctx, t, a.d * 0.1, 'WRONG?', 420, 240, 60, '#ffffff'); etiqueta(ctx, t, a.d * 0.5, "CAN'T VERIFY", 1500, 240, 60, '#ffd93d'); }, '#f2ece0', '#e0d4bc'),
  // A real expert would need decades just to read your proof.
  52: (ctx, a) => lugar(ctx, a, 'despacho', { z0: 1.15, z1: 1.25, fx: 960, fy: 580, so: { hora: 'tarde' } }, (gy, c, t) => { const k = F(a, 0, 1); const ex = { ...PROCTOR, hairCol: '#d8d4cc', bigoteCol: '#d8d4cc', gafas: true, ropa: '#4a5a7a' };
      ctx.save(); ctx.fillStyle = '#fbfbf6'; ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(1040, gy - 330); ctx.lineTo(1040 + 520, gy - 330); ctx.lineTo(1580, gy + 40); ctx.lineTo(1060, gy + 40); ctx.closePath(); ctx.fill(); ctx.stroke(); for (let i = 0; i < 10; i++) { ctx.fillStyle = '#9aa8c8'; ctx.fillRect(1080, gy - 300 + i * 34, 380 - (i * 37) % 120, 8); } ctx.restore();
      P(ctx, t, ex, 820, gy + 40, 1.0, { mood: 'esfuerzo', sentado: 1, mira: [0.8, 0.3], manoD: [260, -300], manoI: [200, -260], incl: 0.06 + k * 0.08 }); const h = cabeza(820, gy + 40, 1.0, {}); ctx.save(); ctx.fillStyle = '#e8e4dc'; ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(h.hx - 60, h.hy + 60); ctx.quadraticCurveTo(h.hx, h.hy + 60 + 380 * k, h.hx + 60, h.hy + 60); ctx.closePath(); ctx.fill(); ctx.stroke(); ctx.restore();
      calendario(ctx, t, 400, 300, 0.8, String(2026 + Math.floor(k * 30)), 'YEAR', (t * 2) % 1); plano(ctx, `PAGE ${1 + Math.floor(k * 12)} / 300`, 1300, 220, 50, '#2a2230'); }),
  // And a cure nobody can check is a cure nobody will use.
  53: (ctx, a) => lugar(ctx, a, 'pasillo', { z0: 1.15, z1: 1.25, fx: 960, fy: 560, base: '#dde6ea' }, (gy, c, t) => { rr(ctx, 760, 260, 400, 400, 8); volumen(ctx, '#e8e0cc', 760, 260, 400, 400, 5); ctx.save(); ctx.translate(960, 520); rr(ctx, -50, -120, 100, 140, 12); volumen(ctx, '#ff8a3a', -50, -120, 100, 140, 4); rr(ctx, -56, -150, 112, 36, 8); volumen(ctx, '#fbfbf6', -56, -150, 112, 36, 2); plano(ctx, 'CURE', 0, -50, 30, '#fff'); ctx.restore();
      ctx.strokeStyle = '#5a5a64'; ctx.lineWidth = 12; for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(780 + i * 120, 270); ctx.lineTo(780 + i * 120, 650); ctx.stroke(); } ctx.save(); ctx.translate(960, 680); rr(ctx, -50, -10, 100, 80, 12); volumen(ctx, '#e8b040', -50, -10, 100, 80, 4); ctx.beginPath(); ctx.arc(0, -10, 34, Math.PI, 0); ctx.lineWidth = 14; ctx.strokeStyle = '#8a8a94'; ctx.stroke(); ctx.restore();
      for (let i = 0; i < 3; i++) { const x = ((t * 150 + i * 700) % 2400) - 240; P(ctx, t, ALUMNOS[i + 2], x, gy + 40, 0.8, { mood: 'neutral', anda: t * 7 + i, mira: [1, 0], manoD: [70, -170], manoI: [-70, -170] }); } etiqueta(ctx, t, a.d * 0.4, 'UNCHECKED', 960, 190, 60, '#d62f2f'); }),
  // You slump onto the couch, and a strange sensation hits your stomach.
  54: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.2, z1: 1.3, fx: 760, fy: 600, so: { hora: 'tarde' } }, (gy, c, t) => { const u = ease(F(a, 0, 0.35)), s = F(a, 0.5, 0.7);
      const pose = { mood: s > 0 ? 'sorpresa' : 'triste', sentado: u >= 1 ? 1 : 0, mira: [0, s > 0 ? 0.8 : 0], manoD: s > 0 ? [60, -200] : [150, -230], manoI: s > 0 ? [-40, -210] : [-150, -230], incl: lerp(0, 0.15, u) };
      TU(ctx, t, lerp(1100, 640, u), lerp(gy + 40, gy - 10, u), 1.0, pose); if (u >= 1 && F(a, 0.35, 0.45) < 1) { ctx.save(); ctx.globalAlpha = 1 - F(a, 0.35, 0.45); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(640 + (i - 2.5) * 70, gy - 160 - F(a, 0.35, 0.45) * 60, 16, 0, 7); ctx.fillStyle = '#e8e0d0'; ctx.fill(); } ctx.restore(); }
      if (s > 0) { siente(ctx, t, 640, gy - 260, s, '#ffb04a'); etiqueta(ctx, t, a.d * 0.6, 'GRRRL…', 1000, gy - 420, 56, '#ffffff'); } }),
  // Not sadness. Something hollow. Something hungry.
  55: (ctx, a) => dato(ctx, a, (t) => { const pose = { mood: 'miedo', mira: [0, 0.6], manoD: [60, -280], manoI: [-60, -290] }; TU(ctx, t, 960, 1200, 1.9, pose);
      ctx.save(); ctx.beginPath(); ctx.ellipse(960, 760, 170, 150, 0, 0, 7); ctx.fillStyle = '#0a1a3a'; ctx.fill(); ctx.strokeStyle = '#7ae8ff'; ctx.lineWidth = 6; ctx.stroke(); const pul = 1 + Math.sin(t * 6) * 0.08; ctx.beginPath(); ctx.ellipse(960, 770, 100 * pul, 70 * pul, 0, 0, 7); ctx.setLineDash([12, 10]); ctx.strokeStyle = '#ffb04a'; ctx.stroke(); ctx.restore();
      ondas(ctx, t, 960, 770, '#ffb04a', 180, 420, 3, 8); etiqueta(ctx, t, a.d * 0.1, 'NOT SAD', 360, 300, 60, '#ffffff'); etiqueta(ctx, t, a.d * 0.4, 'HOLLOW', 1560, 300, 60, '#7ae8ff'); etiqueta(ctx, t, a.d * 0.7, 'HUNGRY', 1560, 520, 80, '#ffb04a'); }, '#2a2a3a', '#14141e'),
});

// ---------- piezas del capítulo 3 ----------
// sándwich
function sandwich(ctx, x, y, s = 1, mord = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); const capas = [['#e8c48a', 22], ['#7ac84a', 8], ['#e85a4a', 10], ['#f4d060', 8], ['#e8c48a', 22]]; let yy = 0;
  for (const [c, h] of capas) { rr(ctx, -110, yy - h, 220, h, 8); volumen(ctx, c, -110, yy - h, 220, h, 2); yy -= h + 2; }
  if (mord > 0) { ctx.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(110 - mord * 30, -40 + (i - 1) * 25, 26 * mord + 6, 0, 7); ctx.fill(); } ctx.globalCompositeOperation = 'source-over'; } ctx.restore(); }
// plato con comida
function plato(ctx, x, y, s = 1, col = '#fbfbf6') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 170, 40, 0, 0, 7); volumen(ctx, col, -170, -40, 340, 80, 4); ctx.beginPath(); ctx.ellipse(0, -4, 120, 26, 0, 0, 7); ctx.strokeStyle = 'rgba(0,0,0,0.12)'; ctx.lineWidth = 3; ctx.stroke(); ctx.restore(); }
// olla de pasta
function olla(ctx, t, x, y, s = 1, nivel = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -130, -150, 260, 150, 20); volumen(ctx, '#8a8a94', -130, -150, 260, 150, 5); ctx.beginPath(); ctx.ellipse(0, -150, 130, 26, 0, 0, 7); ctx.fillStyle = '#2a2230'; ctx.fill();
  if (nivel > 0) { ctx.save(); ctx.beginPath(); ctx.ellipse(0, -150, 120, 22 * nivel, 0, 0, 7); ctx.clip(); ctx.strokeStyle = '#f4d070'; ctx.lineWidth = 7; for (let i = 0; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-120 + i * 18, -170); ctx.bezierCurveTo(-100 + i * 18, -140, -140 + i * 18, -150, -110 + i * 18, -130); ctx.stroke(); } ctx.restore(); }
  for (const k of [-1, 1]) { rr(ctx, k * 130 - (k > 0 ? 0 : 40), -130, 40, 18, 8); volumen(ctx, '#5a5a64', k * 130 - (k > 0 ? 0 : 40), -130, 40, 18, 2); } ctx.restore(); if (nivel > 0) vapor(ctx, t, x, y - 170 * s, 0.8); }
// muslo de pollo
function muslo(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.ellipse(0, 0, 60, 44, 0, 0, 7); volumen(ctx, '#c87a3a', -60, -44, 120, 88, 4); rr(ctx, 50, -10, 60, 20, 8); volumen(ctx, '#fbf6ea', 50, -10, 60, 20, 2); ctx.beginPath(); ctx.arc(112, -10, 12, 0, 7); ctx.arc(112, 10, 12, 0, 7); ctx.fillStyle = '#fbf6ea'; ctx.fill(); ctx.restore(); }
// báscula de platillos simple
function balanza(ctx, t, x, y, s, ang, izq, der) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -14, -460, 28, 460, 6); volumen(ctx, '#8a6a3a', -14, -460, 28, 460, 3); rr(ctx, -200, -10, 400, 30, 8); volumen(ctx, '#8a6a3a', -200, -10, 400, 30, 3); ctx.translate(0, -460); ctx.rotate(ang); rr(ctx, -440, -10, 880, 20, 8); volumen(ctx, '#c89a4a', -440, -10, 880, 20, 3);
  for (const sx of [-1, 1]) { ctx.strokeStyle = '#6a5a3a'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(sx * 420, 0); ctx.lineTo(sx * 420 - 110, 200); ctx.moveTo(sx * 420, 0); ctx.lineTo(sx * 420 + 110, 200); ctx.stroke(); ctx.save(); ctx.translate(sx * 420, 200); ctx.rotate(-ang); ctx.beginPath(); ctx.ellipse(0, 0, 140, 34, 0, 0, Math.PI); volumen(ctx, '#c89a4a', -140, 0, 280, 34, 3); (sx < 0 ? izq : der)(); ctx.restore(); } ctx.restore(); }
// gota de energía
function rayito(ctx, x, y, s = 1, col = '#ffd93d') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(10, -50); ctx.lineTo(-24, 6); ctx.lineTo(0, 6); ctx.lineTo(-10, 50); ctx.lineTo(26, -8); ctx.lineTo(2, -8); ctx.closePath(); volumen(ctx, col, -24, -50, 50, 100, 3); ctx.restore(); }
// taquilla con candado de combinación
function taquilla(ctx, t, x, y, s, gira) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -110, -520, 220, 520, 8); volumen(ctx, '#3a5ab8', -110, -520, 220, 520, 5); for (let i = 0; i < 4; i++) { ctx.fillStyle = 'rgba(0,0,0,0.3)'; ctx.fillRect(-70, -480 + i * 22, 140, 8); }
  ctx.save(); ctx.translate(60, -260); ctx.beginPath(); ctx.arc(0, 0, 44, 0, 7); volumen(ctx, '#2a2a34', -44, -44, 88, 88, 3); ctx.rotate(gira); ctx.beginPath(); ctx.arc(0, 0, 32, 0, 7); ctx.fillStyle = '#d8dce4'; ctx.fill(); for (let i = 0; i < 12; i++) { const an = i / 12 * 6.283; ctx.fillStyle = '#2a2230'; ctx.fillRect(Math.cos(an) * 24 - 2, Math.sin(an) * 24 - 2, 4, 4); } ctx.fillStyle = '#e8503a'; ctx.fillRect(-3, -32, 6, 14); ctx.restore(); ctx.restore(); }
// horno/caldera
function horno(ctx, t, x, y, s, k) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -520, 520, 520, 30); volumen(ctx, '#3a3a44', -260, -520, 520, 520, 6); rr(ctx, -40, -720, 80, 210, 6); volumen(ctx, '#2a2a34', -40, -720, 80, 210, 3);
  rr(ctx, -170, -360, 340, 240, 20); ctx.fillStyle = '#1a0a08'; ctx.fill(); ctx.save(); ctx.beginPath(); rr(ctx, -170, -360, 340, 240, 20); ctx.clip(); fuego(ctx, t, 0, -120, 1.3 * k + 0.05, k); ctx.restore(); ctx.lineWidth = 8; ctx.strokeStyle = '#5a5a64'; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-170 + i * 85, -360); ctx.lineTo(-170 + i * 85, -120); ctx.stroke(); } ctx.restore(); }

// ===================== CAPÍTULO 3 · BODY LIMITS (56-79) =====================
Object.assign(A, {
  // That hunger is the first hint of the real cost,
  56: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.35, z1: 1.5, fx: 700, fy: 560, so: { hora: 'tarde' } }, (gy, c, t) => { const k = F(a, 0.2, 0.7);
      TU(ctx, t, 640, gy + 40, 1.05, { mood: 'miedo', sentado: 1, mira: [0, 0.8], manoD: [50, -220], manoI: [-50, -230], incl: 0.1 }); ondas(ctx, t, 640, gy - 230, '#ffb04a', 60, 220, 3, 6);
      ctx.save(); ctx.translate(980, 360); ctx.rotate(Math.sin(t * 3) * 0.05); rr(ctx, -120, -70, 240, 140, 10); volumen(ctx, '#fbf6ea', -120, -70, 240, 140, 4); plano(ctx, 'RECEIPT', 0, -40, 30, '#2a2230'); plano(ctx, 'COST: ???', 0, 20, 36 + k * 10, '#d62f2f'); ctx.restore(); signo(ctx, t, a.d * 0.5, 1100, 220, '!', '#e8503a'); }),
  // and it comes straight from the three pounds inside your skull.
  57: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.1, 0.5)); TU(ctx, t, 600, 1180, 1.6, { mood: 'duda', mira: [0.8, -0.4], manoD: [200, -820], manoI: [-80, -300] });
      ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(600, 430, 140, 0, 7); ctx.fillStyle = '#ffe8e0'; ctx.fill(); ctx.restore(); cerebro(ctx, t, 600, 420, 0.8 * (1 + Math.sin(t * 5) * 0.04));
      balanza(ctx, t, 1400, 960, 0.7, lerp(0, 0.12, k), () => cerebro(ctx, t, 0, -60, 0.45), () => { ctx.save(); ctx.translate(0, -50); rr(ctx, -70, -50, 140, 70, 10); volumen(ctx, '#8a8a94', -70, -50, 140, 70, 3); plano(ctx, '3 lb', 0, -14, 40, '#fff'); ctx.restore(); }); }, '#f4e8e0', '#e4d0c4'),
  // Your brain is only about two percent of your body weight.
  58: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.1, 0.6)); TU(ctx, t, 520, 1000, 1.15, { mood: 'feliz', mira: [1, 0], manoD: [260, -400], manoI: [-90, -200] });
      ctx.save(); ctx.translate(1300, 540); ctx.lineWidth = 80; ctx.strokeStyle = '#e8dccc'; ctx.beginPath(); ctx.arc(0, 0, 260, 0, 7); ctx.stroke(); ctx.strokeStyle = '#ff6a9a'; ctx.beginPath(); ctx.arc(0, 0, 260, -Math.PI / 2, -Math.PI / 2 + k * 0.02 * 6.283 * 3); ctx.stroke(); ctx.restore();
      plano(ctx, '2%', 1300, 540, 160, '#ff6a9a'); plano(ctx, 'OF BODY WEIGHT', 1300, 880, 50, '#2a2230'); cerebro(ctx, t, 1300 + 260, 540 - 260, 0.25); }, '#f8f0e8', '#ead8c8'),
  // Small enough to hold in two hands.
  59: (ctx, a) => lugar(ctx, a, 'aula', { z0: 1.5, z1: 1.6, fx: 960, fy: 560 }, (gy, c, t) => { const k = ease(F(a, 0.1, 0.5));
      TU(ctx, t, 960, gy + 80, 1.1, { mood: 'sorpresa', mira: [0, 0.4], manoD: [130, -440], manoI: [-130, -440] }); ctx.save(); ctx.translate(960, lerp(gy - 300, gy - 520, k)); ctx.rotate(Math.sin(t * 2) * 0.05); cerebro(ctx, t, 0, 0, 0.55); ctx.restore(); brillos(ctx, t, 960, gy - 560, 160, '#fff4c0'); etiqueta(ctx, t, a.d * 0.5, 'FITS IN 2 HANDS', 960, 260, 50, '#ffd93d'); }),
  // But it burns roughly twenty percent of all the energy your body uses.
  60: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.1, 0.7)); for (let i = 0; i < 10; i++) { const x = 300 + i * 140, on = i < 2 ? k > i * 0.4 : 0; rr(ctx, x - 50, 380, 100, 260, 14); volumen(ctx, on ? '#ff6a9a' : '#e8dccc', x - 50, 380, 100, 260, 3); rayito(ctx, x, 510, 0.8, on ? '#ffd93d' : '#c8bca8'); }
      flecha(ctx, 440, 700, 440, 840, k, '#ff6a9a', 0); cerebro(ctx, t, 440, 900, 0.4); plano(ctx, '20%', 1300, 850, 140, '#ff6a9a'); plano(ctx, 'OF YOUR ENERGY', 1300, 970, 44, '#2a2230'); plano(ctx, 'BODY ENERGY', 960, 300, 60, '#2a2230'); }, '#f8f0e8', '#ead8c8'),
  // One fifth of your fuel, for one small organ.
  61: (ctx, a) => lugar(ctx, a, 'autopista', { z0: 1.1, z1: 1.2, fx: 960, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { ctx.save(); ctx.translate(960, gy); rr(ctx, -200, -460, 400, 460, 20); volumen(ctx, '#d63a3a', -200, -460, 400, 460, 5); rr(ctx, -140, -420, 280, 120, 12); ctx.fillStyle = '#10182a'; ctx.fill(); plano(ctx, 'FUEL', 0, -360, 50, '#ffd93d'); ctx.restore();
      const k = F(a, 0.15, 0.9); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 16; ctx.beginPath(); ctx.moveTo(1160, gy - 240); ctx.quadraticCurveTo(1300, gy - 100, 1340, gy - 340); ctx.stroke();
      TU(ctx, t, 1460, gy + 40, 1.0, { mood: 'risa', mira: [-0.6, -0.3], manoD: [-140, -420], manoI: [-90, -200], sostieneD: (cc) => { rr(cc, -20, -40, 40, 80, 8); volumen(cc, '#2a2a34', -20, -40, 40, 80, 2); } });
      ctx.save(); ctx.globalAlpha = 0.8; ctx.beginPath(); ctx.arc(1460, gy - 620, 90, 0, 7); ctx.fillStyle = '#ffe8e0'; ctx.fill(); ctx.restore(); cerebro(ctx, t, 1460, gy - 620, 0.4); for (let i = 0; i < 5; i++) { const q = (t * 1.5 + i / 5) % 1; rayito(ctx, lerp(1340, 1460, q), lerp(gy - 340, gy - 600, q), 0.4); }
      barra(ctx, 760, gy - 560, 400, 40, 1 - k * 0.2); plano(ctx, '1/5', 1460, gy - 780, 70, '#ff6a9a'); }),
  // That works out to around twenty watts.
  62: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.05, 0.6)); ctx.save(); ctx.translate(960, 600); ctx.beginPath(); ctx.arc(0, 0, 360, Math.PI, 0); ctx.lineWidth = 60; ctx.strokeStyle = '#e8dccc'; ctx.stroke(); ctx.strokeStyle = '#ffd93d'; ctx.beginPath(); ctx.arc(0, 0, 360, Math.PI, Math.PI + k * Math.PI * 0.2); ctx.stroke();
      for (let i = 0; i <= 10; i++) { const an = Math.PI + i / 10 * Math.PI; ctx.save(); ctx.rotate(an); ctx.fillStyle = '#2a2230'; ctx.fillRect(300, -3, 30, 6); ctx.restore(); plano(ctx, String(i * 10), Math.cos(Math.PI + i / 10 * Math.PI) * 430, Math.sin(Math.PI + i / 10 * Math.PI) * 430, 30, '#6a6070'); }
      ctx.rotate(Math.PI + k * Math.PI * 0.2 + Math.sin(t * 9) * 0.01); rr(ctx, 0, -8, 320, 16, 8); volumen(ctx, '#e8503a', 0, -8, 320, 16, 2); ctx.restore(); ctx.beginPath(); ctx.arc(960, 600, 40, 0, 7); ctx.fillStyle = '#2a2230'; ctx.fill();
      plano(ctx, `${Math.round(k * 20)} W`, 960, 820, 150, '#2a2230'); cerebro(ctx, t, 960, 480, 0.35); }, '#fff8e0', '#efe2b8'),
  // About as much power as a dim light bulb glowing in your head.
  63: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.3, z1: 1.4, fx: 960, fy: 540, so: { hora: 'noche' }, tinte: ['#000010', 0.35] }, (gy, c, t) => { const fl = 0.75 + Math.sin(t * 13) * 0.08 + (hash(Math.floor(t * 8)) > 0.85 ? -0.3 : 0);
      ctx.save(); ctx.globalAlpha = 0.35 * fl; const g = ctx.createRadialGradient(960, gy - 640, 20, 960, gy - 640, 520); g.addColorStop(0, '#fff2a0'); g.addColorStop(1, 'rgba(255,242,160,0)'); ctx.fillStyle = g; ctx.fillRect(400, 0, 1120, AH); ctx.restore();
      TU(ctx, t, 960, gy + 60, 1.05, { mood: 'aburrido', mira: [0, -1], manoD: [180, -300], manoI: [-180, -300] }); ctx.save(); ctx.translate(960, gy - 700); ctx.globalAlpha = fl; bombilla(ctx, t, 0, 0, 0.8, 1); ctx.restore(); etiqueta(ctx, t, a.d * 0.5, '20 W BULB', 1360, 320, 56, '#ffd93d'); }),
  // And that's a normal brain, doing normal things,
  64: (ctx, a) => lugar(ctx, a, 'pasillo', { z0: 1.1, z1: 1.2, fx: 960, fy: 560 }, (gy, c, t) => { for (let i = 0; i < 4; i++) { const x = ((t * 120 + i * 520) % 2300) - 200; P(ctx, t, ALUMNOS[i], x, gy + 40, 0.8, { mood: 'neutral', anda: t * 6 + i, mira: [1, 0], manoD: [70, -170], manoI: [-70, -170], sostieneD: i % 2 ? libros(3) : undefined }); }
      TU(ctx, t, 960, gy + 40, 1.0, { mood: 'neutral', mira: [-0.4, 0], manoD: [90, -190], manoI: [-90, -190] }); ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(960, gy - 660, 80, 0, 7); ctx.fillStyle = '#ffe8e0'; ctx.fill(); ctx.restore(); cerebro(ctx, t, 960, gy - 660, 0.35); plano(ctx, 'NORMAL MODE', 960, gy - 800, 44, '#2a2230'); }),
  // like remembering your locker combination and wondering what's for lunch.
  65: (ctx, a) => lugar(ctx, a, 'pasillo', { z0: 1.35, z1: 1.45, fx: 900, fy: 600 }, (gy, c, t) => { const g = F(a, 0, 0.55), ab = F(a, 0.55, 0.65); taquilla(ctx, t, 1100, gy + 10, 0.95, Math.sin(g * 9) * 2.5);
      if (ab > 0) { ctx.save(); ctx.translate(1000, gy - 485); ctx.scale(1 - ab * 0.7, 1); rr(ctx, 0, 0, 210, 490, 8); volumen(ctx, '#4a6ac8', 0, 0, 210, 490, 4); ctx.restore(); }
      TU(ctx, t, 760, gy + 60, 1.0, { mood: 'duda', mira: [1, 0], manoD: [340, -330], manoI: [-60, -330] });
      pensa(ctx, t, 520, 300, 360, 220, F(a, 0.5, 0.65), () => { sandwich(ctx, 0, 20, 0.8); plano(ctx, '?', 120, -40, 60, '#e8503a'); }); plano(ctx, '12 - 34 - 7', 1250, 260, 50, '#2a2230'); }),
  // Your new brain is nothing like that. It never stops running at full speed,
  66: (ctx, a) => lugar(ctx, a, 'parque', { z0: 1.1, z1: 1.2, fx: 960, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { ctx.save(); ctx.translate(960, gy - 20); const fase = t * 8; ctx.strokeStyle = '#8a8a94'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, -300, 300, 0, 7); ctx.stroke(); ctx.save(); ctx.rotate(fase * 0.3); for (let i = 0; i < 12; i++) { ctx.rotate(Math.PI / 6); ctx.beginPath(); ctx.moveTo(0, -300); ctx.lineTo(0, -600); ctx.lineWidth = 4; ctx.stroke(); } ctx.restore(); ctx.restore();
      const cy = gy - 320, ang = t * 2.4; ctx.save(); ctx.translate(960, gy - 20); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(960, cy - 60, 70, 0, 7); ctx.fillStyle = '#ffe8e0'; ctx.fill(); ctx.restore(); cerebro(ctx, t, 960, cy - 60, 0.3);
      TU(ctx, t, 960, gy - 20, 0.75, { mood: 'esfuerzo', anda: t * 18, mira: [1, 0], manoD: [90, -220], manoI: [-90, -220] }); void ang; for (let i = 0; i < 6; i++) { ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#7a9ac8'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(780 - i * 20, gy - 300 + i * 30); ctx.lineTo(700 - i * 20, gy - 300 + i * 30); ctx.stroke(); ctx.restore(); }
      medidor(ctx, t, 1560, 380, 0.8, 1); plano(ctx, 'FULL SPEED 24/7', 400, 260, 50, '#d62f2f'); }),
  // calculating every sound, every shadow, every flicker.
  67: (ctx, a) => lugar(ctx, a, 'calle', { z0: 1.1, z1: 1.18, fx: 960, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { TU(ctx, t, 960, gy + 40, 1.0, { mood: 'miedo', mira: [Math.sin(t * 3), -0.2], manoD: [100, -200], manoI: [-100, -200] });
      const pts = [[400, 300, '🔊'], [1500, 320, '◐'], [1300, gy - 200, '✦'], [520, gy - 160, '♪'], [1600, gy - 480, '☁']]; pts.forEach(([x, y], i) => { const k = F(a, 0.05 + i * 0.12, 0.2 + i * 0.12); if (k <= 0) return; ctx.save(); ctx.setLineDash([10, 10]); ctx.strokeStyle = '#2f5fd0'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(960, gy - 600); ctx.lineTo(lerp(960, x, k), lerp(gy - 600, y, k)); ctx.stroke(); ctx.restore(); rodea(ctx, x, y, 90, 70, k, '#2f5fd0'); if (k >= 1) { ctx.save(); ctx.font = '30px Anton'; ctx.fillStyle = '#2f5fd0'; ctx.textAlign = 'center'; ctx.fillText(FORM[(i + 2) % FORM.length], x, y - 90); ctx.restore(); } });
      const pj = (t * 0.3) % 1; ctx.save(); ctx.translate(lerp(200, 1700, pj), 200 + Math.sin(t * 8) * 20); ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.ellipse(0, 0, 20, 10, 0, 0, 7); ctx.fill(); ctx.beginPath(); ctx.moveTo(-10, 0); ctx.lineTo(-40, -20 * Math.sin(t * 20)); ctx.lineTo(10, 0); ctx.fill(); ctx.restore(); ondas(ctx, t, 400, 300, '#2f5fd0', 20, 90, 3, 4); }),
  // An infinite brain would be starving all the time.
  68: (ctx, a) => dato(ctx, a, (t) => { const k = F(a, 0, 1); ctx.save(); ctx.translate(960, 520); const pul = 1 + Math.sin(t * 7) * 0.05; ctx.scale(pul, pul); cerebro(ctx, t, 0, 0, 1.4, '#f3a6b8');
      ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.ellipse(0, 100, 120, 40 + Math.abs(Math.sin(t * 6)) * 40, 0, 0, 7); ctx.fill(); ctx.fillStyle = '#fff'; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-100 + i * 40, 70); ctx.lineTo(-80 + i * 40, 100); ctx.lineTo(-60 + i * 40, 70); ctx.fill(); } ctx.restore();
      for (let i = 0; i < 8; i++) { const q = (t * 0.8 + i / 8) % 1, an = i / 8 * 6.283; ctx.save(); ctx.globalAlpha = 1 - q; const r = lerp(600, 120, q); if (i % 2) sandwich(ctx, 960 + Math.cos(an) * r, 560 + Math.sin(an) * r * 0.6, 0.4); else rayito(ctx, 960 + Math.cos(an) * r, 560 + Math.sin(an) * r * 0.6, 0.6); ctx.restore(); }
      barra(ctx, 660, 950, 600, 50, 0.15 + Math.sin(t * 4) * 0.05, '#d63a3a', '#e8503a'); plano(ctx, 'FUEL', 600, 975, 40, '#2a2230'); etiqueta(ctx, t, a.d * 0.4, 'ALWAYS STARVING', 960, 140, 64, '#ffd93d'); }, '#fbe8e0', '#efcfc4'),
  // Not hungry like after a workout. Hungry like a furnace running out of coal.
  69: (ctx, a) => partida(ctx, a, (t) => mitad(ctx, t, 'parque', { z0: 1.2, z1: 1.3, fx: 960, fy: 600, so: { hora: 'dia' } }, (gy) => { const b = Math.max(0, Math.sin(t * 2)); TU(ctx, t, 960, gy + 30, 0.95, { mood: 'feliz', mira: [0.3, -0.4 * b], manoD: [60, -420 - b * 80], manoI: [-90, -200], sostieneD: (cc) => { cc.save(); cc.rotate(-b * 1.2); rr(cc, -20, -50, 40, 100, 10); volumen(cc, '#4ab8e8', -20, -50, 40, 100, 2); cc.restore(); } }); sudor(ctx, t, 960, gy + 30, 0.95, {}); gota(ctx, 1080, gy - 520 + ((t * 120) % 200), 0.7); }),
    (t) => mitad(ctx, t, 'bloques', { z0: 1.15, z1: 1.25, fx: 960, fy: 600, so: { hora: 'noche' } }, (gy) => { const k = 1 - F(a, 0.4, 1); horno(ctx, t, 1130, gy, 0.75, k); TU(ctx, t, 780, gy + 30, 0.9, { mood: 'esfuerzo', mira: [1, 0.2], manoD: [180, -260 - Math.abs(Math.sin(t * 5)) * 80], manoI: [140, -230], sostieneD: (cc) => { rr(cc, -40, -10, 80, 20, 4); cc.fillStyle = '#2a2230'; cc.fill(); } }); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.arc(880 + i * 30, gy - 10, 16, 0, 7); ctx.fillStyle = '#2a2230'; ctx.fill(); } plano(ctx, 'NO COAL', 1130, gy - 700, 44, '#e8503a'); }),
    { etq: ['WORKOUT', 'FURNACE'], col: ['#4ab8e8', '#e8503a'] }),
  // Your hands shake. Your head spins.
  70: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.4, z1: 1.5, fx: 960, fy: 560, so: { hora: 'noche' }, temblor: 0.3 }, (gy, c, t) => { const sp = F(a, 0.5, 1);
      TU(ctx, t + tiritar(t, 0.04), 960, gy + 60, 1.05, { mood: 'miedo', mira: [Math.sin(t * 6) * sp, 0], manoD: [160 + Math.sin(t * 40) * 14, -380 + Math.cos(t * 37) * 10], manoI: [-160 + Math.sin(t * 43) * 14, -380], cabeza: Math.sin(t * 4) * 0.15 * sp, sostieneD: (cc) => { cc.save(); cc.rotate(Math.sin(t * 40) * 0.2); tazaG(cc, t, 0, 0, 0.5, 0.6); cc.restore(); } });
      if (sp > 0) mareo(ctx, t, 960, gy - 760, 160, 5); for (let i = 0; i < 4; i++) { const q = (t * 2 + i / 4) % 1; ctx.beginPath(); ctx.arc(1120 + i * 10, gy - 380 + q * 400, 10, 0, 7); ctx.fillStyle = '#6a3a1a'; ctx.fill(); } }),
  // Your body is begging for sugar, and your genius brain knows it.
  71: (ctx, a) => dato(ctx, a, (t) => { TU(ctx, t, 760, 1240, 1.6, { mood: 'triste', mira: [0.8, -0.4], manoD: [180, -500], manoI: [-180, -500] });
      ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(760, 300, 120, 0, 7); ctx.fillStyle = '#ffe8e0'; ctx.fill(); ctx.restore(); cerebro(ctx, t, 760, 300, 0.6);
      ctx.save(); ctx.font = '28px Anton'; ctx.fillStyle = '#2f5fd0'; ctx.textAlign = 'center'; ctx.fillText('C₆H₁₂O₆', 760, 150 + Math.sin(t * 3) * 6); ctx.restore();
      const k = F(a, 0.3, 0.8); for (let i = 0; i < 9; i++) { const x = 1320 + (i % 3) * 120, y = 360 + Math.floor(i / 3) * 120 + Math.sin(t * 3 + i) * 10; ctx.save(); ctx.translate(x, y); ctx.rotate(i); rr(ctx, -40, -40, 80, 80, 8); volumen(ctx, '#fbfbf6', -40, -40, 80, 80, 3); ctx.restore(); }
      flecha(ctx, 1260, 460, 980, 330, k, '#ff6a9a'); etiqueta(ctx, t, a.d * 0.2, 'SUGAR!', 1440, 220, 64, '#ff8ac0'); }, '#fde8ec', '#f4ccd6'),
  // So you race to the kitchen at midnight and make a sandwich.
  72: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.15, z1: 1.25, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { const u = ease(F(a, 0, 0.35)), m = F(a, 0.4, 1);
      ctx.save(); ctx.translate(1580, gy); rr(ctx, -150, -600, 300, 600, 14); volumen(ctx, '#e8ecf0', -150, -600, 300, 600, 5); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff8d0'; ctx.beginPath(); ctx.moveTo(1430, gy - 560); ctx.lineTo(900, gy); ctx.lineTo(1430, gy); ctx.fill(); ctx.restore();
      rr(ctx, 700, gy - 260, 640, 30, 6); volumen(ctx, '#d8c4a0', 700, gy - 260, 640, 30, 3); despertador(ctx, t, 400, 300, 0.45, 0, '12:00');
      const capas = Math.floor(m * 5); if (m > 0) { ctx.save(); ctx.beginPath(); ctx.rect(860, gy - 400, 260, 140); ctx.clip(); sandwich(ctx, 990, gy - 260 + (5 - capas) * 22, 0.9); ctx.restore(); }
      TU(ctx, t, lerp(320, 840, u), gy + 40, 1.0, { mood: m > 0 ? 'feliz' : 'esfuerzo', anda: u < 1 ? t * 14 : undefined, mira: [1, 0.3], manoD: m > 0 ? [220, -330 + Math.sin(t * 12) * 20] : [90, -200], manoI: [-90, -200], incl: u < 1 ? -0.15 : 0 }); if (u < 1) humo(ctx, t, lerp(320, 840, u) - 160, gy - 40, 0.6); }),
  // Then another. Then you stop counting.
  73: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.3, z1: 1.45, fx: 960, fy: 540, so: { hora: 'noche' } }, (gy, c, t) => { rr(ctx, 500, gy - 260, 920, 30, 6); volumen(ctx, '#d8c4a0', 500, gy - 260, 920, 30, 3); const n = Math.floor(F(a, 0, 0.9) * 10);
      for (let i = 0; i < n; i++) plato(ctx, 1150 + (i % 2) * 8, gy - 270 - i * 18, 0.6, i % 2 ? '#fbfbf6' : '#e8f0fb'); TU(ctx, t, 760, gy + 50, 1.0, { mood: 'feliz', mira: [0.4, 0], boca: Math.sin(t * 14) > 0 ? 'grito' : undefined, manoD: [120, -560], manoI: [-60, -300], sostieneD: (cc) => sandwich(cc, 0, 0, 0.4, (t * 2) % 1) });
      plano(ctx, n < 6 ? `#${n + 1}` : '#∞', 1160, 260, 90, '#e8503a'); if (n >= 6) tachon(ctx, 1160, 260, 200, F(a, 0.7, 0.85)); }),
  // You eat like a linebacker. Whole pizzas, a pot of pasta,
  74: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.12, z1: 1.2, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { mesa(ctx, 960, gy, 1200, { alto: 220, mantel: '#e8f0e0' }); const k = F(a, 0, 1);
      cajaPizza(ctx, t, 640, gy - 230, 0.9, 1); for (let i = 0; i < 8 * (1 - k); i++) { ctx.save(); ctx.translate(640, gy - 260); ctx.rotate(i * Math.PI / 4); ctx.fillStyle = '#f4c04a'; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 110, 0, Math.PI / 4); ctx.fill(); ctx.restore(); } olla(ctx, t, 1280, gy - 230, 0.85, 1 - k * 0.6);
      TU(ctx, t, 960, gy - 80, 1.0, { mood: 'esfuerzo', mira: [Math.sin(t * 3), 0.3], boca: Math.sin(t * 16) > 0 ? 'grito' : undefined, manoD: [260, -260 + Math.sin(t * 10) * 40], manoI: [-260, -260 + Math.cos(t * 10) * 40], sostieneD: (cc) => { cc.fillStyle = '#f4c04a'; cc.beginPath(); cc.moveTo(0, 0); cc.lineTo(60, -30); cc.lineTo(60, 30); cc.fill(); } });
      rr(ctx, 600, 160, 200, 90, 10); volumen(ctx, '#2a7a3a', 600, 160, 200, 90, 3); plano(ctx, '#99', 700, 205, 56, '#fff'); etiqueta(ctx, t, a.d * 0.2, 'LINEBACKER MODE', 1300, 220, 52, '#ffd93d'); }),
  // an entire tray of chicken, and still your stomach growls.
  75: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.3, z1: 1.4, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { mesa(ctx, 960, gy, 1100, { alto: 220, mantel: '#e8f0e0' }); const k = F(a, 0, 0.6), g = F(a, 0.65, 1);
      rr(ctx, 1040, gy - 250, 420, 30, 6); volumen(ctx, '#9aa0ac', 1040, gy - 250, 420, 30, 3); for (let i = 0; i < 8; i++) if (i >= k * 8) muslo(ctx, 1100 + (i % 4) * 90, gy - 270 - Math.floor(i / 4) * 40, 0.6, i); for (let i = 0; i < Math.floor(k * 8); i++) { ctx.save(); ctx.translate(560 + i * 30, gy - 240); ctx.rotate(i); ctx.fillStyle = '#fbf6ea'; rr(ctx, -40, -8, 80, 16, 6); ctx.fill(); ctx.restore(); }
      TU(ctx, t + tiritar(t, g * 0.02), 820, gy - 60, 1.0, { mood: g > 0 ? 'sorpresa' : 'feliz', mira: [g > 0 ? 0 : 0.6, g > 0 ? 0.8 : 0.3], boca: g <= 0 && Math.sin(t * 16) > 0 ? 'grito' : undefined, manoD: g > 0 ? [40, -200] : [260, -280], manoI: [-40, -210], sostieneD: g <= 0 ? (cc) => muslo(cc, 0, 0, 0.5, t) : undefined });
      if (g > 0) { siente(ctx, t, 820, gy - 260, g, '#ffb04a'); etiqueta(ctx, t, a.d * 0.7, 'GRRRRR', 1200, 300, 70, '#ffb04a'); } }),
  // Next to your plate, a glowing brain sits beside a lonely sandwich,
  76: (ctx, a) => lugar(ctx, a, 'cocina', { z0: 1.35, z1: 1.45, fx: 960, fy: 600, so: { hora: 'noche' }, tinte: ['#050510', 0.4] }, (gy, c, t) => { mesa(ctx, 960, gy + 60, 1100, { alto: 220, mantel: '#d8d0c4' }); plato(ctx, 1140, gy - 170, 0.8); sandwich(ctx, 1140, gy - 180, 0.6); { const po = { mood: 'triste', sentado: 1, mira: [-1, 0.3], manoD: [-160, -300], manoI: [-60, -250 + Math.sin(t * 2) * 10], incl: -0.08 }; TU(ctx, t, 1400, gy + 60, 1.0, po); ojeras(ctx, cabeza(1400, gy + 60, 1.0, po)); }
      ctx.save(); ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 50 + Math.sin(t * 5) * 20; cerebro(ctx, t, 780, gy - 260, 0.5, '#9af0ff'); ctx.restore(); ondas(ctx, t, 780, gy - 260, '#7ae8ff', 80, 220, 3, 4);
      const k = F(a, 0.4, 1); ctx.save(); ctx.translate(lerp(780, 1100, k * 0.3), gy - 230); ctx.restore(); ctx.save(); ctx.globalAlpha = 0.5 + Math.sin(t * 3) * 0.2; ctx.fillStyle = '#fff6d0'; ctx.beginPath(); ctx.ellipse(960, gy - 140, 400, 60, 0, 0, 7); ctx.fill(); ctx.restore(); plano(ctx, '…', 1140, gy - 300, 60, '#d8d0c4'); }),
  // as if your thoughts were literally eating you alive.
  77: (ctx, a) => dato(ctx, a, (t) => { const k = F(a, 0, 1); TU(ctx, t, 960, 1200, 1.5, { mood: 'miedo', mira: [0, -1], manoD: [200, -400], manoI: [-200, -400] });
      for (let i = 0; i < 5; i++) { const an = t * 0.8 + i * 1.256, x = 960 + Math.cos(an) * 420, y = 430 + Math.sin(an) * 200; ctx.save(); ctx.translate(x, y); ctx.rotate(Math.sin(t * 4 + i) * 0.2); cerebro(ctx, t, 0, 0, 0.3, '#f3a6b8'); ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.ellipse(0, 30, 30, 10 + Math.abs(Math.sin(t * 10 + i)) * 14, 0, 0, 7); ctx.fill(); ctx.restore();
        ctx.save(); ctx.globalAlpha = 0.4; ctx.strokeStyle = '#d62f2f'; ctx.lineWidth = 3; ctx.setLineDash([8, 8]); ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(960, 520); ctx.stroke(); ctx.restore(); }
      barra(ctx, 1500, 900, 300, 40, 1 - k * 0.8, '#d63a3a', '#e8503a'); plano(ctx, 'YOU', 1650, 870, 36, '#2a2230'); }, '#2a2236', '#151020'),
  // You wake up the next morning, still chewing in your dreams.
  78: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.2, z1: 1.3, fx: 960, fy: 560, so: { hora: 'dia' } }, (gy, c, t) => { camaTu(ctx, 960, gy - 30, 860); const d = F(a, 0.6, 0.75);
      ctx.save(); ctx.translate(1040, gy - 150); ctx.rotate(-Math.PI / 2 + d * 0.9); TU(ctx, t, 0, 0, 0.9, { mood: d > 0 ? 'sorpresa' : 'feliz', cierra: d <= 0, boca: d <= 0 && Math.sin(t * 8) > 0 ? 'grito' : undefined, manoD: [80, -480], manoI: [-80, -480] }); ctx.restore(); mantaTu(ctx, t, 1120, gy + 10, 480);
      despertador(ctx, t, 1500, gy - 330, 0.5, d > 0 ? 1 : 0, '7:00'); if (d <= 0) pensa(ctx, t, 600, 330, 420, 260, 1, () => { sandwich(ctx, -60, 30, 0.7, (t * 1.5) % 1); muslo(ctx, 110, 0, 0.6, t); }); ctx.save(); ctx.globalAlpha = 0.5; ctx.fillStyle = '#fff6c0'; ctx.fillRect(1500, 120, 260, 360); ctx.restore(); }),
  // And that's when you realize the real problem isn't hunger.
  79: (ctx, a) => lugar(ctx, a, 'bano', { z0: 1.3, z1: 1.4, fx: 960, fy: 540, so: { hora: 'dia' } }, (gy, c, t) => { rr(ctx, 1040, 160, 460, 560, 30); volumen(ctx, '#b8d8e8', 1040, 160, 460, 560, 6); ctx.save(); ctx.beginPath(); rr(ctx, 1060, 180, 420, 520, 24); ctx.clip(); ctx.fillStyle = '#dbeef6'; ctx.fillRect(1060, 180, 420, 520); TU(ctx, t, 1270, gy + 60, 1.0, { mood: 'duda', mira: [-1, 0], manoD: [60, -400], manoI: [-60, -200] }); ctx.restore();
      TU(ctx, t, 740, gy + 60, 1.0, { mood: 'duda', mira: [1, 0], manoD: [60, -400], manoI: [-60, -200] }); const k = F(a, 0.4, 0.6); tachon(ctx, 960, 260, 360, k); plano(ctx, 'HUNGER', 960, 260, 70, '#2a2230'); if (k >= 1) signo(ctx, t, a.d * 0.65, 740, 200, '?', '#e8503a'); }),
});
// ---------- piezas del capítulo 4 ----------
// sala de cine (decorado propio)
function cine(ctx, t, o = {}) { ctx.fillStyle = '#14101c'; ctx.fillRect(-200, -200, AW + 400, AH + 400); ctx.fillStyle = '#3a1a24'; for (let i = 0; i < 14; i++) ctx.fillRect(-100 + i * 160, -100, 70, 700);
  const fl = 0.85 + Math.sin(t * 11) * 0.05; ctx.save(); ctx.globalAlpha = 0.25 * fl; const g = ctx.createRadialGradient(960, 330, 50, 960, 330, 900); g.addColorStop(0, '#bfe0ff'); g.addColorStop(1, 'rgba(0,0,0,0)'); ctx.fillStyle = g; ctx.fillRect(0, 0, AW, AH); ctx.restore();
  rr(ctx, 360, 80, 1200, 520, 10); ctx.fillStyle = '#e8eef6'; ctx.fill(); if (o.peli) { ctx.save(); ctx.beginPath(); ctx.rect(370, 90, 1180, 500); ctx.clip(); o.peli(ctx); ctx.restore(); }
  for (let r = 0; r < 2; r++) for (let i = 0; i < 12; i++) { const x = 40 + i * 170 + r * 60, y = 900 + r * 120; rr(ctx, x, y - 90, 140, 120, 30); volumen(ctx, '#8a1a2a', x, y - 90, 140, 120, 4); } return { gy: 1000 }; }
// escenario de club de comedia (decorado propio)
function club(ctx, t, o = {}) { ctx.fillStyle = '#1a1220'; ctx.fillRect(-200, -200, AW + 400, AH + 400); for (let i = 0; i < 30; i++) { ctx.fillStyle = i % 2 ? '#5a1a2a' : '#4a1422'; ctx.fillRect(i * 70 - 100, -100, 70, 900); }
  ctx.fillStyle = '#2a1a14'; ctx.fillRect(-200, 760, AW + 400, 600); rr(ctx, 360, 700, 1200, 80, 10); volumen(ctx, '#6a3a20', 360, 700, 1200, 80, 4);
  ctx.save(); ctx.globalAlpha = 0.28 + Math.sin(t * 2) * 0.03; ctx.fillStyle = '#fff2c0'; ctx.beginPath(); ctx.moveTo(900, -100); ctx.lineTo(1020, -100); ctx.lineTo(1260, 720); ctx.lineTo(660, 720); ctx.fill(); ctx.restore();
  ctx.save(); ctx.font = '90px Anton'; ctx.textAlign = 'center'; ctx.shadowColor = '#ff4a8a'; ctx.shadowBlur = 30 + Math.sin(t * 6) * 10; ctx.fillStyle = '#ffb0d0'; ctx.fillText('COMEDY', 1500, 200); ctx.restore(); return { gy: 720 }; }
// micrófono de pie
function micro(ctx, x, gy, alto = 380) { ctx.fillStyle = '#2a2a34'; ctx.fillRect(x - 4, gy - alto, 8, alto); ctx.beginPath(); ctx.ellipse(x, gy, 50, 12, 0, 0, 7); ctx.fill(); rr(ctx, x - 14, gy - alto - 50, 28, 56, 14); volumen(ctx, '#5a5a64', x - 14, gy - alto - 50, 28, 56, 2); }
// tablero de ajedrez en perspectiva simple
function tablero(ctx, t, x, y, s, piezas = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { ctx.fillStyle = (i + j) % 2 ? '#6a4a2a' : '#f0dcb0'; ctx.fillRect(-320 + i * 80, -320 + j * 80, 80, 80); } ctx.lineWidth = 8; ctx.strokeStyle = '#3a2414'; ctx.strokeRect(-320, -320, 640, 640);
  if (piezas) for (let i = 0; i < 8; i++) for (const [j, c] of [[0, '#2a2230'], [1, '#2a2230'], [6, '#fbf6ea'], [7, '#fbf6ea']]) { const px = -280 + i * 80, py = -280 + j * 80; ctx.beginPath(); ctx.arc(px, py, j === 1 || j === 6 ? 20 : 28, 0, 7); ctx.fillStyle = c; ctx.fill(); ctx.lineWidth = 3; ctx.strokeStyle = c === '#2a2230' ? '#000' : '#8a7a6a'; ctx.stroke(); } ctx.restore(); }
// público sentado de espaldas (cabezas)
function publico(ctx, t, y, n, ri = 0) { for (let i = 0; i < n; i++) { const x = 100 + i * (1720 / (n - 1)), sp = ALUMNOS[i % ALUMNOS.length], b = ri ? Math.abs(Math.sin(t * 9 + i)) * 26 * ri : 0; ctx.beginPath(); ctx.arc(x, y - b, 62, 0, 7); ctx.fillStyle = sp.hairCol || '#2a1e18'; ctx.fill(); rr(ctx, x - 80, y + 40 - b, 160, 160, 50); ctx.fillStyle = sp.ropa; ctx.fill(); } }
// bocadillo de texto propio con letras que aparecen
function globo(ctx, x, y, w, h, txt, size = 44, col = '#fff', cola = -1) { ctx.save(); rr(ctx, x - w / 2, y - h / 2, w, h, 30); ctx.fillStyle = col; ctx.fill(); ctx.lineWidth = 5; ctx.strokeStyle = '#2a2230'; ctx.stroke(); ctx.beginPath(); ctx.moveTo(x + cola * w * 0.2, y + h / 2 - 3); ctx.lineTo(x + cola * w * 0.3, y + h / 2 + 50); ctx.lineTo(x + cola * w * 0.05, y + h / 2 - 3); ctx.fillStyle = col; ctx.fill(); ctx.stroke(); plano(ctx, txt, x, y, size, '#2a2230'); ctx.restore(); }
// confeti cayendo
function confeti(ctx, t, n = 40, k = 1) { for (let i = 0; i < n; i++) { const x = hash(i * 3.1) * AW, y = ((t * 220 * (0.6 + hash(i)) + hash(i * 7) * AH) % (AH + 100)) - 50; ctx.save(); ctx.globalAlpha = k; ctx.translate(x, y); ctx.rotate(t * 4 + i); ctx.fillStyle = ['#ff4a8a', '#ffd93d', '#4ab8e8', '#7ad86a'][i % 4]; ctx.fillRect(-10, -5, 20, 10); ctx.restore(); } }

// ===================== CAPÍTULO 4 · THE COST (80-99) =====================
Object.assign(A, {
  // nothing surprises you anymore
  80: (ctx, a) => lugar(ctx, a, 'salon', { z0: 1.08, z1: 1.16, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { const s = F(a, 0.15, 0.3); const salto = Math.sin(s * Math.PI) * 120;
      [[420, JAKE], [640, ALUMNOS[1]], [1300, ALUMNOS[2]], [1520, ALUMNOS[3]]].forEach(([x, sp], i) => P(ctx, t, sp, x, gy + 40 - (s > 0 ? Math.abs(Math.sin(t * 6 + i)) * 40 + salto * 0.3 : 0), 0.85, { mood: s > 0 ? 'risa' : 'neutral', mira: [x < 960 ? 1 : -1, 0], manoD: s > 0 ? [120, -480] : [70, -200], manoI: s > 0 ? [-120, -480] : [-70, -200] }));
      TU(ctx, t, 960, gy + 40, 1.0, { mood: 'aburrido', mira: [0, 0], manoD: [-60, -260], manoI: [60, -250] }); if (s > 0) { confeti(ctx, t, 50, s); etiqueta(ctx, t, a.d * 0.2, 'SURPRISE!!', 960, 200, 90, '#ffd93d'); } if (s >= 1) bocadillo(ctx, t, a.d * 0.6, 1180, 380, 'Yeah. I knew.', 40); }),
  // and if you can never be surprised, you can never be entertained.
  81: (ctx, a) => dato(ctx, a, (t) => { const k = ease(F(a, 0.2, 0.9)); TU(ctx, t, 640, 1050, 1.25, { mood: 'aburrido', sentado: 1, mira: [1, 0.2], manoD: [140, -260], manoI: [-140, -260], sostieneD: (cc) => { cc.beginPath(); cc.ellipse(0, 0, 70, 30, 0, 0, Math.PI); cc.fillStyle = '#e8503a'; cc.fill(); for (let i = 0; i < 7; i++) { cc.beginPath(); cc.arc(-50 + i * 17, -8 - (i % 2) * 10, 14, 0, 7); cc.fillStyle = '#fff6d0'; cc.fill(); } } });
      medidor(ctx, t, 1320, 520, 1.1, 1 - k); plano(ctx, 'ENTERTAINMENT', 1320, 760, 54, '#2a2230'); plano(ctx, k > 0.9 ? '0%' : `${Math.round((1 - k) * 100)}%`, 1320, 840, 70, '#d62f2f'); zzz(ctx, t, 760, 420); }, '#e8e4f0', '#cfc8e0'),
  // You put on your favorite movie. First frame.
  82: (ctx, a) => lugar(ctx, a, (c2, t) => cine(c2, t, { peli: (cc) => { const k = F(a, 0, 0.5); cc.fillStyle = '#2a2a2a'; cc.fillRect(370, 90, 1180, 500); if (k < 1) { const n = 3 - Math.floor(k * 3); cc.strokeStyle = '#fff'; cc.lineWidth = 8; cc.beginPath(); cc.arc(960, 340, 200, 0, 7); cc.stroke(); cc.beginPath(); cc.moveTo(960, 340); cc.arc(960, 340, 200, -Math.PI / 2, -Math.PI / 2 + (k * 3 % 1) * 6.283); cc.fillStyle = 'rgba(255,255,255,0.25)'; cc.fill(); plano(cc, String(n), 960, 340, 200, '#fff'); } else { cc.fillStyle = '#7ab8e8'; cc.fillRect(370, 90, 1180, 500); cc.fillStyle = '#5aa84a'; cc.beginPath(); cc.ellipse(700, 600, 500, 160, 0, 0, 7); cc.ellipse(1300, 620, 500, 180, 0, 0, 7); cc.fill(); P(cc, t, JAKE, 600 + F(a, 0.5, 1) * 300, 560, 0.4, { mood: 'feliz', anda: t * 6, manoD: [60, -200], manoI: [-60, -200] }); plano(cc, 'FRAME 1', 960, 520, 50, '#fff'); } } }), { z0: 1.05, z1: 1.12, fx: 960, fy: 540 }, (gy, c, t) => {
      ctx.save(); ctx.translate(960, 1040); TU(ctx, t, 0, 0, 1.0, { mood: 'feliz', mira: [0, -1], manoD: [120, -330], manoI: [-120, -300], sostieneD: (cc) => { rr(cc, -40, -60, 80, 90, 6); volumen(cc, '#e8503a', -40, -60, 80, 90, 2); for (let i = 0; i < 4; i++) { cc.beginPath(); cc.arc(-25 + i * 17, -64, 13, 0, 7); cc.fillStyle = '#fff6d0'; cc.fill(); } } }); ctx.restore(); }),
  // And you already know the ending, the twist, the very last line.
  83: (ctx, a) => lugar(ctx, a, (c2, t) => cine(c2, t, { peli: (cc) => { cc.fillStyle = '#7ab8e8'; cc.fillRect(370, 90, 1180, 500); sol(cc, t, 1300, 200, 0.6); } }), { z0: 1.2, z1: 1.3, fx: 960, fy: 560 }, (gy, c, t) => {
      TU(ctx, t, 960, 1060, 1.0, { mood: 'aburrido', mira: [0, -1], manoD: [80, -260], manoI: [-80, -260] });
      const caps = [['THE ENDING', '#ffd93d'], ['THE TWIST', '#ff6a9a'], ['"…LAST LINE"', '#7ae8ff']]; caps.forEach(([txt, col], i) => { const k = F(a, 0.1 + i * 0.25, 0.3 + i * 0.25); if (k <= 0) return; const x = lerp(960, 560 + i * 400, ease(k)), y = lerp(700, 330, ease(k)); ctx.save(); ctx.translate(x, y); ctx.rotate((i - 1) * 0.08); rr(ctx, -170, -90, 340, 180, 12); volumen(ctx, '#2a2a34', -170, -90, 340, 180, 4); for (let j = 0; j < 6; j++) { ctx.fillStyle = '#fff'; ctx.fillRect(-160 + j * 56, -84, 24, 14); ctx.fillRect(-160 + j * 56, 70, 24, 14); } plano(ctx, txt, 0, 0, 40, col); ctx.restore(); if (k >= 1) sello(ctx, t, a.d * (0.32 + i * 0.25), '✓', 560 + i * 400 + 140, 260, 50, '#4ac86a'); }); }),
  // Spoilers aren't something other people do to you anymore.
  84: (ctx, a) => lugar(ctx, a, 'pasillo', { z0: 1.2, z1: 1.28, fx: 960, fy: 560 }, (gy, c, t) => { const k = F(a, 0.4, 0.7);
      P(ctx, t, JAKE, 1280, gy + 40, 0.95, { mood: 'risa', mira: [-1, 0], manoD: [-140, -420], manoI: [-60, -200] }); if (k <= 0) bocadillo(ctx, t, 0.1, 1420, 300, 'The ending is—', 44); else { tachon(ctx, 1420, 300, 320, k); }
      TU(ctx, t, 720, gy + 40, 1.0, { mood: k > 0 ? 'aburrido' : 'miedo', mira: [1, 0], manoD: k > 0 ? [120, -200] : [70, -560], manoI: k > 0 ? [-120, -200] : [-70, -560] }); if (k > 0) { etiqueta(ctx, t, a.d * 0.5, 'NO NEED.', 720, 220, 60, '#ffd93d'); plano(ctx, 'ALREADY SPOILED', 720, 300, 34, '#2a2230'); } }),
  // Your own mind does it to you, for every show, every book, every song.
  85: (ctx, a) => dato(ctx, a, (t) => { TU(ctx, t, 960, 1150, 1.3, { mood: 'triste', mira: [0, -0.6], manoD: [90, -330], manoI: [-90, -330] }); ctx.save(); ctx.globalAlpha = 0.85; ctx.beginPath(); ctx.arc(960, 320, 110, 0, 7); ctx.fillStyle = '#ffe8e0'; ctx.fill(); ctx.restore(); cerebro(ctx, t, 960, 320, 0.55);
      const items = [[380, 'SHOW', (x, y) => { rr(ctx, x - 110, y - 80, 220, 150, 12); volumen(ctx, '#2a2a34', x - 110, y - 80, 220, 150, 4); ctx.fillStyle = '#7ab8e8'; ctx.fillRect(x - 96, y - 66, 192, 122); }], [960 - 380 + 760, 'SONG', (x, y) => { ctx.save(); ctx.translate(x, y); ctx.fillStyle = '#2a2230'; ctx.beginPath(); ctx.ellipse(-40, 50, 34, 24, -0.4, 0, 7); ctx.fill(); ctx.beginPath(); ctx.ellipse(60, 30, 34, 24, -0.4, 0, 7); ctx.fill(); ctx.fillRect(-12, -90, 12, 140); ctx.fillRect(88, -110, 12, 140); ctx.fillRect(-12, -110, 112, 30); ctx.restore(); }], [960, 'BOOK', (x, y) => librito(ctx, x, y, 1.1, 'NOVEL', '#3a6ab8')]];
      items.forEach(([x, nom, dib], i) => { const y = i === 2 ? 700 : 560; const k = F(a, 0.1 + i * 0.22, 0.25 + i * 0.22); if (k <= 0) return; ctx.save(); ctx.globalAlpha = clamp(k * 2, 0, 1); dib(x, y + Math.sin(t * 2 + i) * 8); plano(ctx, nom, x, y + 130, 36, '#2a2230'); ctx.restore(); flecha(ctx, 960, 400, x, y - 90, k, '#d62f2f'); if (k >= 1) sello(ctx, t, a.d * (0.27 + i * 0.22), 'SPOILED', x, y, 40, '#d62f2f', -0.2); }); }, '#f0e8f4', '#d8cce4'),
  // So you try chess.
  86: (ctx, a) => lugar(ctx, a, 'parque', { z0: 1.15, z1: 1.25, fx: 960, fy: 580, so: { hora: 'dia' } }, (gy, c, t) => { mesa(ctx, 960, gy, 420, { alto: 200, col: '#7a7a84', mantel: '#9a9aa4' }); ctx.save(); ctx.translate(960, gy - 205); ctx.scale(1, 0.32); tablero(ctx, t, 0, 0, 0.55); ctx.restore();
      P(ctx, t, { ...COMICO, ropa: '#6a6a7a', barba: '#d8d8d8', hairCol: '#d8d8d8' }, 1380, gy + 40, 0.95, { mood: 'feliz', sentado: 1, mira: [-1, 0.3], manoD: [-200, -300 + Math.sin(t * 2) * 10], manoI: [-60, -230] });
      const k = F(a, 0.2, 0.6); TU(ctx, t, lerp(240, 540, ease(k)), gy + 40, 0.95, { mood: 'feliz', sentado: k >= 1 ? 1 : 0, anda: k < 1 ? t * 10 : undefined, mira: [1, 0.3], manoD: [180, -300], manoI: [70, -220] }); etiqueta(ctx, t, a.d * 0.5, 'CHESS?', 960, 220, 60, '#ffd93d'); }),
  // Every game is over before the first move.
  87: (ctx, a) => dato(ctx, a, (t) => { tablero(ctx, t, 960, 560, 1.15); const k = F(a, 0.05, 0.85);
      for (let i = 0; i < 26; i++) { const kk = clamp(k * 26 - i, 0, 1); if (kk <= 0) break; const x0 = 960 + (hash(i) - 0.5) * 640, y0 = 560 + (hash(i + 9) - 0.5) * 640, x1 = 960 + (hash(i + 3) - 0.5) * 640, y1 = 560 + (hash(i + 5) - 0.5) * 640; ctx.save(); ctx.globalAlpha = 0.75; flecha(ctx, x0, y0, x1, y1, kk, i % 2 ? '#2f5fd0' : '#d62f2f', 0.2, 6); ctx.restore(); }
      rr(ctx, 1500, 400, 340, 300, 16); volumen(ctx, '#2a2a34', 1500, 400, 340, 300, 4); plano(ctx, 'MOVE 0', 1670, 460, 40, '#7ae8ff'); plano(ctx, 'CHECKMATE', 1670, 560, 48, '#ffd93d'); plano(ctx, `IN ${Math.max(1, 41 - Math.floor(k * 40))}`, 1670, 640, 54, '#ffd93d');
      ctx.save(); ctx.translate(420, 300 + Math.sin(t * 2) * 20); rr(ctx, -60, -40, 120, 280, 50); volumen(ctx, '#e0b088', -60, -40, 120, 280, 4); ctx.restore(); plano(ctx, 'OPPONENT', 420, 120, 34, '#2a2230'); }, '#efe6d6', '#d8c8a8'),
  // At a comedy club, the comedian takes a breath...
  88: (ctx, a) => lugar(ctx, a, club, { z0: 1.05, z1: 1.2, fx: 960, fy: 520 }, (gy, c, t) => { micro(ctx, 1010, gy - 10); const r = Math.sin(t * 1.5) * 0.5 + 0.5;
      P(ctx, t, COMICO, 960, gy, 1.0 + r * 0.03, { mood: 'feliz', mira: [0, 0], manoD: [60, -420], manoI: [-160, -330 - r * 60], boca: r > 0.6 ? 'grito' : undefined }); publico(ctx, t, 1000, 9, 0); ctx.save(); ctx.translate(1400, 1030); TU(ctx, t, 0, 0, 1.0, { mood: 'neutral', mira: [-1, -0.5], manoD: [80, -200], manoI: [-80, -200] }); ctx.restore(); etiqueta(ctx, t, a.d * 0.4, '*inhales*', 640, 280, 44, '#ffffff'); }),
  // and you already know the punchline.
  89: (ctx, a) => lugar(ctx, a, club, { z0: 1.45, z1: 1.55, fx: 1200, fy: 700 }, (gy, c, t) => { micro(ctx, 1010, gy - 10); P(ctx, t, COMICO, 960, gy, 1.0, { mood: 'feliz', manoD: [60, -420], manoI: [-160, -360] }); publico(ctx, t, 1000, 9, 0);
      ctx.save(); ctx.translate(1400, 1030); TU(ctx, t, 0, 0, 1.0, { mood: 'aburrido', mira: [-1, -0.5], manoD: [-60, -300], manoI: [-80, -200] }); ctx.restore();
      pensa(ctx, t, 1360, 420, 380, 200, F(a, 0.1, 0.3), () => { rr(ctx, -150, -50, 300, 100, 10); volumen(ctx, '#fbf6ea', -150, -50, 300, 100, 3); plano(ctx, 'PUNCHLINE', 0, 0, 44, '#2a2230'); }); if (F(a, 0.5, 0.6) > 0) sello(ctx, t, a.d * 0.5, '✓ KNOWN', 1360, 560, 44, '#4ac86a', -0.15); }),
  // The crowd bursts out laughing. You sit there with a blank face.
  90: (ctx, a) => lugar(ctx, a, club, { z0: 1.1, z1: 1.18, fx: 960, fy: 620 }, (gy, c, t) => { const k = F(a, 0.1, 0.25); micro(ctx, 1010, gy - 10); P(ctx, t, COMICO, 960, gy, 0.9, { mood: 'risa', manoD: [60, -400], manoI: [-200, -420] });
      for (let i = 0; i < 9; i++) { const x = 140 + i * 205, sp = ALUMNOS[i % ALUMNOS.length]; if (i === 4) continue; P(ctx, t, sp, x, 1260 - (k > 0 ? Math.abs(Math.sin(t * 9 + i)) * 30 : 0), 0.75, { mood: k > 0 ? 'risa' : 'neutral', mira: [0, -0.5], manoD: k > 0 ? [80, -380 - Math.sin(t * 9 + i) * 40] : [70, -200], manoI: k > 0 ? [-80, -380] : [-70, -200], incl: k > 0 ? Math.sin(t * 6 + i) * 0.12 : 0 }); }
      TU(ctx, t, 140 + 4 * 205, 1260, 0.85, { mood: 'neutral', mira: [0, 0], manoD: [60, -200], manoI: [-60, -200] }); rodea(ctx, 960, 900, 150, 200, F(a, 0.5, 0.7), '#ffd93d'); }),
  // Jokes just aren't funny when you saw them coming.
  91: (ctx, a) => dato(ctx, a, (t) => { ctx.save(); ctx.translate(600, 560); ctx.strokeStyle = '#3aa85a'; ctx.lineWidth = 4; for (let r = 1; r <= 4; r++) { ctx.beginPath(); ctx.arc(0, 0, r * 90, 0, 7); ctx.stroke(); } ctx.rotate(t * 2); const g = ctx.createLinearGradient(0, 0, 360, 0); g.addColorStop(0, 'rgba(90,255,140,0.6)'); g.addColorStop(1, 'rgba(90,255,140,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 360, -0.4, 0); ctx.fill(); ctx.restore();
      const k = F(a, 0, 0.8); const jx = lerp(1700, 700, k), jy = 300 + k * 100; ctx.save(); ctx.translate(jx, jy); rr(ctx, -80, -40, 160, 80, 30); volumen(ctx, '#ffd93d', -80, -40, 160, 80, 3); plano(ctx, 'JOKE', 0, 0, 40, '#2a2230'); ctx.restore(); ctx.beginPath(); ctx.arc(600 + (jx - 600) * 0.25, 560 + (jy - 560) * 0.25, 14, 0, 7); ctx.fillStyle = '#7aff9a'; ctx.fill();
      plano(ctx, `ETA ${Math.max(0, 9 - k * 9).toFixed(1)} s`, 600, 1000, 48, '#3aa85a'); TU(ctx, t, 1450, 1100, 1.2, { mood: 'aburrido', mira: [-1, -0.3], boca: Math.sin(t * 1.5) > 0.6 ? 'grito' : undefined, manoD: [-40, -480], manoI: [-80, -200] }); if (k >= 1) etiqueta(ctx, t, a.d * 0.82, 'NOT FUNNY', 1450, 200, 56, '#ffffff'); }, '#0e1e18', '#06120c'),
  // You meet Jake and your friends at the pizza place.
  92: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.08, z1: 1.16, fx: 960, fy: 560, so: { hora: 'tarde' } }, (gy, c, t) => { mesa(ctx, 1140, gy, 700, { alto: 220, mantel: '#e85a4a' }); cajaPizza(ctx, t, 1140, gy - 230, 0.8, 1);
      P(ctx, t, JAKE, 1000, gy + 40, 0.9, { mood: 'feliz', sentado: 1, mira: [-1, 0], manoD: [-160, -500 + Math.sin(t * 8) * 40], manoI: [-60, -230] }); P(ctx, t, ALUMNOS[1], 1300, gy + 40, 0.9, { mood: 'risa', sentado: 1, mira: [-1, 0], manoD: [-90, -240], manoI: [-60, -230] }); P(ctx, t, ALUMNOS[2], 1500, gy + 40, 0.9, { mood: 'feliz', sentado: 1, mira: [-1, 0], manoD: [-160, -260], manoI: [-60, -230] });
      const k = ease(F(a, 0, 0.6)); TU(ctx, t, lerp(240, 640, k), gy + 40, 1.0, { mood: 'feliz', anda: k < 1 ? t * 10 : undefined, mira: [1, 0], manoD: [150, -460], manoI: [-70, -200] }); signo(ctx, t, a.d * 0.4, 1000, 300, '!', '#ffd93d'); }),
  // You're excited. You've missed them all week.
  93: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.4, z1: 1.5, fx: 900, fy: 560, so: { hora: 'tarde' } }, (gy, c, t) => { calendario(ctx, t, 1340, 330, 0.8, 'MON–FRI', 'no friends'); for (let i = 0; i < 5; i++) tachon(ctx, 1260 + (i % 3) * 70, 380 + Math.floor(i / 3) * 50, 50, F(a, i * 0.08, i * 0.08 + 0.1));
      const k = F(a, 0.2, 0.5); P(ctx, t, JAKE, 1040, gy + 40, 1.0, { mood: 'risa', mira: [-1, 0], manoD: [-200, -380], manoI: [-140, -400] }); TU(ctx, t, lerp(560, 800, ease(k)), gy + 40 - Math.abs(Math.sin(t * 8)) * 20 * (1 - k), 1.0, { mood: 'risa', mira: [1, 0], manoD: [200, -400], manoI: [160, -420] }); corazones(ctx, t, 920, gy - 640, 5); }),
  // But the conversation moves like slow motion.
  94: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.25, z1: 1.32, fx: 960, fy: 560, so: { hora: 'tarde' }, tinte: ['#2a3a6a', 0.15] }, (gy, c, t) => { mesa(ctx, 960, gy, 900, { alto: 220, mantel: '#e85a4a' });
      const ts = t * 0.12; P(ctx, ts, JAKE, 1260, gy + 40, 1.0, { mood: 'feliz', sentado: 1, mira: [-1, 0], boca: Math.sin(ts * 8) > 0 ? 'grito' : undefined, manoD: [-200, -340 + Math.sin(ts * 3) * 30], manoI: [-60, -230] }); for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.15; P(ctx, ts - i * 0.1, JAKE, 1260 + i * 14, gy + 40, 1.0, { mood: 'feliz', sentado: 1, manoD: [-200, -340], manoI: [-60, -230] }); ctx.restore(); }
      globo(ctx, 1260, 260, 520, 120, escribe('Sooo… thiiis… weeek…', F(a, 0, 1) * 0.6), 44, '#fff', -1); TU(ctx, t, 640, gy + 40, 1.0, { mood: 'aburrido', sentado: 1, mira: [1, 0], manoD: [220, -260 + Math.abs(Math.sin(t * 14)) * 20], manoI: [-60, -250] }); plano(ctx, '0.1×', 470, 300, 80, '#2f5fd0'); relojArena(ctx, t * 0.1, 470, 480, 0.6, F(a, 0, 1) * 0.1); }),
  // By the time Jake finishes a sentence, you finished it three minutes ago.
  95: (ctx, a) => partida(ctx, a, (t) => mitad(ctx, t, 'cafeteria', { z0: 1.3, z1: 1.4, fx: 960, fy: 600, so: { hora: 'tarde' } }, (gy) => { P(ctx, t * 0.15, JAKE, 960, gy + 40, 1.0, { mood: 'feliz', mira: [0, 0], boca: Math.sin(t) > 0 ? 'grito' : undefined, manoD: [140, -330], manoI: [-140, -330] }); globo(ctx, 960, 480, 440, 110, 'So… I was…', 42, '#fff', 1); plano(ctx, 'JAKE: 12%', 960, 360, 40, '#2a2230'); }),
    (t) => mitad(ctx, t, 'cafeteria', { z0: 1.3, z1: 1.4, fx: 960, fy: 600, so: { hora: 'tarde' } }, (gy) => { TU(ctx, t, 960, gy + 40, 1.0, { mood: 'aburrido', mira: [0, 0], manoD: [-40, -300], manoI: [-140, -200] }); globo(ctx, 960, 480, 440, 110, '…and that\'s it!', 40, '#d8f4d8', -1); plano(ctx, 'DONE 3 MIN AGO', 960, 360, 40, '#2a7a3a'); }),
    { etq: ['JAKE', 'YOU'], col: ['#3f9a5a', '#2f5fd0'] }),
  // You start finishing their sentences. At first it's a little funny.
  96: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.15, z1: 1.22, fx: 960, fy: 560, so: { hora: 'tarde' } }, (gy, c, t) => { mesa(ctx, 960, gy, 1000, { alto: 220, mantel: '#e85a4a' }); cajaPizza(ctx, t, 960, gy - 230, 0.7, 1);
      P(ctx, t, JAKE, 1180, gy + 40, 0.95, { mood: 'risa', sentado: 1, mira: [-1, 0], manoD: [-100, -260], manoI: [-60, -230], incl: Math.sin(t * 6) * 0.06 }); P(ctx, t, ALUMNOS[1], 1440, gy + 40, 0.95, { mood: 'risa', sentado: 1, mira: [-1, 0], manoD: [-60, -300], manoI: [-60, -230] });
      TU(ctx, t, 660, gy + 40, 0.95, { mood: 'feliz', sentado: 1, mira: [1, 0], manoD: [160, -280], manoI: [-60, -240] }); const k = F(a, 0.05, 0.4); globo(ctx, 1220, 240, 420, 100, 'And then the—', 38, '#fff', -1); if (k > 0) globo(ctx, 620, 380, 380, 100, escribe('—dog ate it!', k), 38, '#dbe8ff', 1); if (k >= 1) etiqueta(ctx, t, a.d * 0.5, 'HA, HOW?!', 1400, 420, 44, '#ffd93d'); }),
  // Then annoying. Then a little creepy.
  97: (ctx, a) => lugar(ctx, a, 'cafeteria', { z0: 1.2, z1: 1.45, fx: 1100, fy: 560, so: { hora: 'tarde' }, tinte: ['#140a20', 0.0] }, (gy, c, t) => { const k1 = F(a, 0.1, 0.45), k2 = F(a, 0.5, 0.9); mesa(ctx, 960, gy, 1000, { alto: 220, mantel: '#e85a4a' });
      P(ctx, t, JAKE, 1180 + k2 * 60, gy + 40, 0.95, { mood: k2 > 0 ? 'miedo' : k1 > 0 ? 'enfado' : 'neutral', sentado: 1, mira: [-1, 0], manoD: k2 > 0 ? [-140, -420] : [-60, -230], manoI: [-60, -230], incl: k2 * 0.22 }); P(ctx, t, ALUMNOS[1], 1440 + k2 * 60, gy + 40, 0.95, { mood: k2 > 0 ? 'miedo' : k1 > 0 ? 'enfado' : 'neutral', sentado: 1, mira: [-1, 0], manoD: [-60, -230], manoI: [-60, -230], incl: k2 * 0.25 });
      TU(ctx, t, 660, gy + 40, 0.95, { mood: 'neutral', sentado: 1, mira: [1, 0], manoD: [140, -250], manoI: [-60, -240] }); if (k2 > 0) { ctx.save(); ctx.globalAlpha = k2 * 0.4; ctx.fillStyle = '#140a20'; ctx.fillRect(0, 0, AW, AH); ctx.restore(); sudor(ctx, t, 1180 + k2 * 60, gy + 40, 0.95, { sentado: 1 }); }
      plano(ctx, k2 > 0 ? 'CREEPY' : k1 > 0 ? 'ANNOYING' : 'FUNNY', 1300, 200, 70, k2 > 0 ? '#d62f2f' : k1 > 0 ? '#e8903a' : '#4ac86a'); }),
  // The invites slow down. A birthday party you didn't hear about.
  98: (ctx, a) => lugar(ctx, a, 'dormitorio', { z0: 1.3, z1: 1.4, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy, c, t) => { camaTu(ctx, 960, gy - 30, 860);
      TU(ctx, t, 760, gy + 20, 1.0, { mood: 'triste', sentado: 1, mira: [1, 0.4], manoD: [200, -360], manoI: [120, -320], sostieneD: (cc) => movil(cc, 0, -40, 0.4, 0, null) });
      const k = F(a, 0.15, 0.4); if (k > 0) { ctx.save(); ctx.translate(1340, 470); ctx.scale(back(k), back(k)); rr(ctx, -230, -330, 460, 660, 30); volumen(ctx, '#1a1a24', -230, -330, 460, 660, 5); ctx.fillStyle = '#fbfbf6'; ctx.fillRect(-210, -300, 420, 600); plano(ctx, "Jake's B-day 🎂", 0, -260, 30, '#2a2230');
        ctx.fillStyle = '#ffe0a0'; ctx.fillRect(-200, -220, 400, 300); for (let i = 0; i < 3; i++) P(ctx, t, [JAKE, ALUMNOS[1], ALUMNOS[2]][i], -120 + i * 120, 70, 0.32, { mood: 'risa', manoD: [70, -260], manoI: [-70, -260] }); confeti(ctx, t, 0); corazon(ctx, -160, 150, 0.6, '#e8503a'); plano(ctx, '214 likes', -40, 150, 26, '#2a2230'); plano(ctx, 'you weren\'t tagged', 0, 230, 26, '#8a8090'); ctx.restore(); }
      for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.6; ctx.translate(1700, 200 + i * 60); rr(ctx, -40, -18, 80, 36, 18); ctx.fillStyle = '#cfc8d8'; ctx.fill(); ctx.restore(); } plano(ctx, 'INVITES', 1700, 150, 30, '#e8e0f0'); }),
  // A road trip without you. The group chat goes silent.
  99: (ctx, a) => partida(ctx, a, (t) => mitad(ctx, t, 'autopista', { z0: 1.05, z1: 1.1, fx: 960, fy: 560, so: { hora: 'dia' } }, (gy) => { coche(ctx, t, 960 + Math.sin(t) * 40, gy - 40, 1.0, '#e84a5a', (cc) => { P(cc, t, JAKE, -60, 10, 0.5, { mood: 'risa', sentado: 1, manoD: [60, -300], manoI: [-60, -200] }); P(cc, t, ALUMNOS[1], 90, 10, 0.5, { mood: 'risa', sentado: 1, manoD: [60, -300], manoI: [-60, -200] }); }, 1); rr(ctx, 860, gy - 280, 200, 40, 8); volumen(ctx, '#3a3a44', 860, gy - 280, 200, 40, 2); plano(ctx, 'ROAD TRIP!', 960, 260, 60, '#e84a5a'); }),
    (t) => mitad(ctx, t, 'dormitorio', { z0: 1.3, z1: 1.35, fx: 960, fy: 560, so: { hora: 'noche' } }, (gy) => { TU(ctx, t, 780, gy + 40, 1.0, { mood: 'triste', mira: [1, 0.2], manoD: [180, -360], manoI: [-80, -200] }); movilGrande(ctx, t, 1060, 560, 1.3, (cc) => { chat(cc, t, [['brb', 0, 1]], 'Squad (4)'); cc.save(); cc.globalAlpha = 0.6 + Math.sin(t * 3) * 0.3; plano(cc, 'last message:', 0, 40, 15, '#6a6070'); plano(cc, '12 days ago', 0, 64, 18, '#d62f2f'); cc.restore(); }); }),
    { etq: ['THEM', 'YOU'], col: ['#e84a5a', '#2f5fd0'] }),
});

export function portada(ctx) { const t = 0.7;
  // calle de noche, azul frío
  const g = ctx.createLinearGradient(0, 0, 0, 1080); g.addColorStop(0, '#061028'); g.addColorStop(0.65, '#132a58'); g.addColorStop(1, '#0a0f1e'); ctx.fillStyle = g; ctx.fillRect(0, 0, 1920, 1080);
  // edificios con ventanas
  for (let i = 0; i < 9; i++) { const bx = 820 + i * 140, bw = 130, bh = 380 + hash(i + 2) * 320; ctx.fillStyle = '#0d1630'; ctx.fillRect(bx, 760 - bh, bw, bh);
    for (let r = 0; r < 12; r++) for (let c = 0; c < 3; c++) if (hash(i * 31 + r * 7 + c) > 0.55 && 760 - bh + 30 + r * 50 < 720) { ctx.fillStyle = `rgba(255,214,120,${0.4 + hash(r + c + i) * 0.5})`; ctx.fillRect(bx + 18 + c * 38, 760 - bh + 30 + r * 50, 22, 28); } }
  // asfalto
  ctx.fillStyle = '#1a1c26'; ctx.fillRect(0, 720, 1920, 340); ctx.strokeStyle = '#e8c64a'; ctx.lineWidth = 10; ctx.setLineDash([60, 50]); ctx.beginPath(); ctx.moveTo(700, 1080); ctx.lineTo(1500, 760); ctx.stroke(); ctx.setLineDash([]);
  // dos todoterrenos negros cegándote con los faros
  suv(ctx, 1250, 800, 0.55, 0.5); suv(ctx, 1720, 880, 0.8, 0.55);
  // luces de sirena rojas y azules
  for (const [cx, col] of [[1250, '255,40,60'], [1750, '60,120,255']]) { const rg = ctx.createRadialGradient(cx, 560, 5, cx, 560, 260); rg.addColorStop(0, `rgba(${col},0.6)`); rg.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = rg; ctx.fillRect(cx - 300, 260, 600, 600); }
  // el agente de traje y gafas oscuras, mano estirada hacia ti
  PGLOW(ctx, () => P(ctx, t, AGENTE, 1580, 1260, 1.5, { mood: 'enfado', mira: [-1, 0], incl: -0.08, manoI: [-300, -320], manoD: [80, -160] }), 'rgba(255,60,80,0.7)', 40);
  NEON(ctx, 'HUNTED', 1600, 140, 100, '#ff2a4a');
  // brillo detrás de ti
  const rg = ctx.createRadialGradient(900, 520, 40, 900, 520, 650); rg.addColorStop(0, 'rgba(120,220,255,0.7)'); rg.addColorStop(1, 'rgba(120,220,255,0)'); ctx.fillStyle = rg; ctx.fillRect(0, 0, 1400, 1080);
  // fórmulas que salen de tu cabeza
  ctx.save(); ctx.font = '46px Anton'; ctx.textAlign = 'center'; const F = ['E=mc²', '∑∞', 'π', '√-1', '∫x dx', '42', 'e^iπ', '∞', 'Δ', 'x²+y²'];
  for (let i = 0; i < F.length; i++) { const a = -Math.PI * (0.15 + 0.7 * i / (F.length - 1)), rr2 = 330 + hash(i + 5) * 60; ctx.save(); ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 25; ctx.fillStyle = i % 3 ? '#e8fbff' : '#ffd93d'; ctx.fillText(F[i], 900 + Math.cos(a) * rr2 * 1.1, 330 + Math.sin(a) * rr2 * 0.65 + 40); ctx.restore(); }
  ctx.restore();
  // TÚ, grande, aterrado, con el cerebro brillante saliéndose de la cabeza
  const sT = 1.7, xT = 900, yT = 1380; const hx = xT, hy = yT - 380 * sT;
  PGLOW(ctx, () => P(ctx, t, YOU, xT, yT, sT, { mood: 'miedo', mira: [0.9, 0], manoI: [-200, -330], manoD: [190, -340] }), 'rgba(160,240,255,0.95)', 55);
  PGLOW(ctx, () => cerebro(ctx, t, hx, hy - 150 * sT, 0.95, '#ff9ec0'), 'rgba(120,230,255,1)', 70);
  // rayitos de energía alrededor del cerebro
  ctx.save(); ctx.strokeStyle = '#bff6ff'; ctx.lineWidth = 9; ctx.lineCap = 'round'; ctx.shadowColor = '#7ae8ff'; ctx.shadowBlur = 25;
  for (let i = 0; i < 7; i++) { const a = -Math.PI * (0.08 + 0.84 * i / 6); ctx.beginPath(); ctx.moveTo(hx + Math.cos(a) * 190, hy - 260 + Math.sin(a) * 140); ctx.lineTo(hx + Math.cos(a) * 250, hy - 260 + Math.sin(a) * 190); ctx.stroke(); } ctx.restore();
  // texto
  PT(ctx, 'INFINITE', 40, 230, 160, '#ffffff', -0.04); PT(ctx, 'IQ?!', 50, 560, 320, '#ffd93d', -0.04);
  vineta(ctx, 0.45); }
