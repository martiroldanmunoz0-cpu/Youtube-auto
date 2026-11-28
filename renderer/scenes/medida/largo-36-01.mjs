// largo-36-01 — "What If You Were Born a Viking? Myths vs Real Life"
// 78 planos horizontales (export «ancho») en estilo papel: tu vida entera, de la granja del fiordo a la tumba.
// Sin personajes reales ni ópera concreta (cantante y diseñador genéricos). Casco vikingo SIN cuernos.
import {
  AW, AH, P, cam, capa, U, F, cieloG, montes, bosque, sueloG, nevada, rachas, luzFuego, vineta, tinte, vaho, humo, chispas, mareo,
  papelFondo, tarjeta, etiqueta, flecha, rodea, tachon, sello, lanza, fardo, fardoF, fuego, mapa, bombilla, corazon, relojArena, lupa, cerebro, barra,
  rr, volumen, texto, lerp, ease, back, ph, clamp, hash, tono, pino,
} from '../../lib/papel_ancho.mjs';
import { bocadillo } from '../../lib/papel2.mjs';
import { signo, impacto, salpica, nube, rayo, pez } from '../../lib/papel.mjs';

// ---------- reparto ----------
const KID = { skin: '#f2cfae', hair: 'corto', hairCol: '#d9a441', ropa: '#3a6fd6', pants: '#6a5a44', shoes: '#4a3020' };
const YOU = { ...KID };
const ADU = { ...KID, barba: '#c8902e' };
const OLD = { ...KID, hairCol: '#cfcbc4', barba: '#dedad4', barbaLarga: true };
const PADRE = { skin: '#eec6a2', hair: 'corto', hairCol: '#a86a30', ropa: '#7a4a2e', pants: '#5a4a3a', shoes: '#3a2a1a', barba: true };
const MADRE = { skin: '#f2cfae', hair: 'corto', mujer: true, hairCol: '#c88a40', ropa: '#a84a3a', pants: '#6a4a3a', shoes: '#3a2a1a', delantal: true };
const PRIMO = { skin: '#f0c8a4', hair: 'punta', hairCol: '#e0b860', ropa: '#8a5a3a', pants: '#5a4a3a', shoes: '#3a2a1a' };
const ESPOSA = { skin: '#f2d2b4', hair: 'corto', mujer: true, hairCol: '#e0b050', ropa: '#4a7a6a', pants: '#5a4a3a', shoes: '#3a2a1a' };
const VECINO = { skin: '#e8bc96', hair: 'corto', hairCol: '#5a3a22', ropa: '#6a7a4a', pants: '#4a4a3a', shoes: '#2a2a1a', barba: '#4a2e1a' };
const MONJE = { skin: '#f0cfae', hair: 'corto', hairCol: '#7a5a3a', ropa: '#6a5040', pants: '#6a5040', shoes: '#3a2a1a' };
const MERCADER = { skin: '#c8946a', hair: 'corto', hairCol: '#2a1e18', ropa: '#e8e0d0', pants: '#8a7a6a', shoes: '#5a4030', barba: '#2a1e18', panuelo: '#f4f0e4' };
const SABIO = { ...OLD, hairCol: '#e8e4de', barba: '#f0ece6', ropa: '#3a4a6a' };
const OBRERO = { skin: '#eec6a2', hair: 'corto', hairCol: '#6a4a2a', ropa: '#5a6a7a', pants: '#3a3a4a', shoes: '#2a2a2a', sombrero: 'gorra' };
const CANTANTE = { skin: '#f0cfae', hair: 'corto', hairCol: '#d8a850', ropa: '#8a2a3a', pants: '#4a2a3a', shoes: '#2a1a1a', barba: '#c89040' };
const TRIP = [
  { skin: '#eec6a2', hair: 'corto', hairCol: '#b06a30', ropa: '#8a3a2e', pants: '#4a3a2a', shoes: '#2a1a10', barba: true, casco: 'hierro' },
  { skin: '#f2d2b4', hair: 'punta', hairCol: '#e0c070', ropa: '#3a5a7a', pants: '#4a3a2a', shoes: '#2a1a10', barba: true },
  { skin: '#e8bc96', hair: 'corto', hairCol: '#5a3a22', ropa: '#5a7a3a', pants: '#4a3a2a', shoes: '#2a1a10', barba: true, casco: 'hierro' },
  { skin: '#f0c8a4', hair: 'corto', hairCol: '#c8a060', ropa: '#7a5a8a', pants: '#4a3a2a', shoes: '#2a1a10', barba: true },
];

// ---------- fondos ----------
const HORAS = {
  dia: { c1: '#7fb2e0', c2: '#e4f0f8', m: '#6f8a7a', m2: '#86a088', n: '#f4f8fc', agua: ['#4a8ab8', '#2a5a88'], g1: '#8fbf6a', g2: '#5f9a4a', sol: [1500, 190, 70] },
  alba: { c1: '#f2a2b8', c2: '#ffe2c8', m: '#8a7a92', m2: '#a090a4', n: '#fff0f0', agua: ['#c890a8', '#6a6a98'], g1: '#c8b08a', g2: '#a08a6a', sol: [960, 640, 90, '#ffc890'] },
  atardecer: { c1: '#e7866a', c2: '#fbd3a4', m: '#7a5a6a', m2: '#9a7078', n: '#fbe4dc', agua: ['#d08a70', '#6a4a6a'], g1: '#a8a060', g2: '#7a7a48', sol: [1400, 560, 90, '#ffb070'] },
  noche: { c1: '#0e132c', c2: '#2a365a', m: '#2a3450', m2: '#34405e', n: '#9aa8c8', agua: ['#1a2a4a', '#0e1830'], g1: '#3a4a4a', g2: '#2a3638' },
  tormenta: { c1: '#2a2e3a', c2: '#5a6270', m: '#3a4048', m2: '#4a5058', n: '#9aa0a8', agua: ['#2a4a5a', '#16303e'], g1: '#4a5a4a', g2: '#3a4a3a' },
  invierno: { c1: '#9ab0c8', c2: '#e4ecf4', m: '#8a9aac', m2: '#a8b8c8', n: '#f4f8fc', agua: ['#dce8f2', '#b8cce0'], g1: '#f6f9fc', g2: '#d4deec' },
};
// fiordo: cielo, laderas empinadas, agua y orilla de hierba (o nieve)
function fiordo(ctx, a, c, o) { const h = HORAS[o.hora || 'dia']; const t = a.t;
  cieloG(ctx, c, h.c1, h.c2, { sol: h.sol, estrellas: o.hora === 'noche' ? 1 : 0, luna: o.hora === 'noche' ? [1560, 170, 54] : null });
  if (o.nubes) capa(ctx, c, 0.2, () => o.nubes.forEach(([x, y, s], i) => nube(ctx, t + i, x + Math.sin(t * 0.3 + i) * 30, y, s, { col: o.hora === 'tormenta' ? '#3a3e4a' : '#f4f6fa' })));
  capa(ctx, c, 0.22, () => { for (const [x0, x1, top, col] of [[-400, 760, 200, h.m], [1150, 2300, 240, h.m]]) { ctx.beginPath(); ctx.moveTo(x0, 820); for (let i = 0; i <= 12; i++) { const u = i / 12; const xx = lerp(x0, x1, u); const pk = x0 < 0 ? u : 1 - u; ctx.lineTo(xx, lerp(820, top, Math.pow(pk, 0.7)) + (hash(i + x0) - 0.5) * 40); } ctx.lineTo(x1, 820); ctx.closePath(); volumen(ctx, col, x0, top, x1 - x0, 620, 5);
    ctx.beginPath(); for (let i = 0; i <= 12; i++) { const u = i / 12; const xx = lerp(x0, x1, u); const pk = x0 < 0 ? u : 1 - u; if (pk < 0.75) continue; const yy = lerp(820, top, Math.pow(pk, 0.7)) + (hash(i + x0) - 0.5) * 40; ctx.lineTo(xx, yy); } for (let i = 12; i >= 0; i--) { const u = i / 12; const xx = lerp(x0, x1, u); const pk = x0 < 0 ? u : 1 - u; if (pk < 0.75) continue; ctx.lineTo(xx, lerp(820, top, Math.pow(pk, 0.7)) + 70); } ctx.closePath(); ctx.fillStyle = h.n; ctx.fill(); } });
  montes(ctx, c, h.m2, h.n, 760, 0.3, o.seed || 4);
  capa(ctx, c, 0.4, () => { const g = ctx.createLinearGradient(0, 780, 0, 1000); g.addColorStop(0, h.agua[0]); g.addColorStop(1, h.agua[1]); ctx.fillStyle = g; ctx.fillRect(-600, 790, AW + 1200, 500);
    if (o.hora !== 'invierno') { ctx.strokeStyle = 'rgba(255,255,255,0.35)'; ctx.lineWidth = 4; for (let i = 0; i < 18; i++) { const y = 810 + hash(i) * 160; const x = -200 + ((hash(i + 7) * 2400 + t * 30 * (1 + hash(i))) % 2400); ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(x + 30, y - 8, x + 60, y); ctx.stroke(); } } });
  if (o.barco) capa(ctx, c, 0.5, () => drakkar(ctx, t, o.barco[0] + t * (o.barco[2] || 0), 880, o.barco[1], { vela: 1, remos: 1 }));
  if (o.bosque) bosque(ctx, c, 12, 900, 0.6, true, o.seed || 2, o.hora === 'invierno');
  if (o.casas) capa(ctx, c, 0.75, () => o.casas.forEach(([x, s]) => casaLarga(ctx, t, x, 940, s, o.hora === 'invierno')));
  if (!o.sinOrilla) sueloG(ctx, c, h.g1, h.g2, o.orilla ?? 940); }
function escena(ctx, a, o, fn) { const c = cam(a, o.z0 ?? 1, o.z1 ?? 1.07, o.fx ?? AW / 2, o.fy ?? AH / 2, o.temblor || 0); const noche = o.hora === 'noche';
  fiordo(ctx, a, c, o); if (noche) tinte(ctx, '#0a0f2a', 0.22); if (o.hora === 'tormenta') tinte(ctx, '#1a2030', 0.15);
  capa(ctx, c, 1, () => fn(c));
  if (o.fuego) luzFuego(ctx, a.t, o.fuego[0], o.fuego[1], o.fuego[2] || 800, 1);
  if (o.hora === 'atardecer') tinte(ctx, '#ff9a50', 0.06); if (o.hora === 'alba') tinte(ctx, '#ff80a0', 0.05);
  if (o.nieve) nevada(ctx, a.t, o.nieve, o.viento ?? 1); if (o.rachas) rachas(ctx, a.t, o.rachas); if (o.lluvia) lluvia(ctx, a.t, o.lluvia);
  vineta(ctx, noche ? 0.6 : o.hora === 'tormenta' ? 0.5 : 0.22); }
function dato(ctx, a, fn, c1, c2) { const c = cam(a, 1, 1.05); capa(ctx, c, 0.3, () => papelFondo(ctx, c1, c2)); capa(ctx, c, 1, () => fn(c)); vineta(ctx, 0.25, '60,30,10'); }
// interior de la casa larga: paredes de tablas, vigas, hogar central y ventanuco
function interior(ctx, a, o, fn) { const c = cam(a, o.z0 ?? 1, o.z1 ?? 1.06, o.fx ?? AW / 2, o.fy ?? AH / 2); const t = a.t;
  capa(ctx, c, 0.6, () => { ctx.fillStyle = '#3a2618'; ctx.fillRect(-300, -300, AW + 600, AH + 600); for (let i = 0; i < 26; i++) { rr(ctx, -300 + i * 100, 120, 94, 800, 6); volumen(ctx, i % 2 ? '#5a3a24' : '#62402a', -300 + i * 100, 120, 94, 800, 2); }
    ctx.fillStyle = '#2a1a10'; ctx.beginPath(); ctx.moveTo(-300, 140); ctx.lineTo(960, -120); ctx.lineTo(AW + 300, 140); ctx.lineTo(AW + 300, -300); ctx.lineTo(-300, -300); ctx.closePath(); ctx.fill();
    for (const x of [200, 760, 1160, 1720]) { rr(ctx, x - 18, 100, 36, 860, 8); volumen(ctx, '#4a2e1c', x - 18, 100, 36, 860, 3); }
    rr(ctx, 1380, 260, 130, 90, 8); ctx.fillStyle = o.ventana || '#9ab8d8'; ctx.fill(); ctx.strokeStyle = '#1a1008'; ctx.lineWidth = 8; ctx.stroke(); if (o.ventisca) { ctx.save(); rr(ctx, 1380, 260, 130, 90, 8); ctx.clip(); nevada(ctx, t * 2, 0.4, 3); ctx.restore(); }
    ctx.fillStyle = '#4a3422'; ctx.fillRect(-300, 900, AW + 600, 400); rr(ctx, -300, 860, AW + 600, 60, 0); volumen(ctx, '#5a3e28', -300, 860, AW + 600, 60, 3); });
  capa(ctx, c, 1, () => { if (o.hogar !== false) { rr(ctx, 560, 930, 800, 60, 24); volumen(ctx, '#6a6058', 560, 930, 800, 60, 4); fuego(ctx, t, 960, 950, 0.75); humo(ctx, t, 960, 700, 1.1, '#6a6060'); } fn(c); });
  luzFuego(ctx, t, 960, 880, 900, o.hogar === false ? 0.3 : 1); if (o.frio) tinte(ctx, '#8ab0e0', 0.12); vineta(ctx, 0.55); }

// ---------- utilidades ----------
const plano = (ctx, txt, x, y, size, col = '#2a2230', align = 'center', font = 'Anton') => { ctx.save(); ctx.font = `${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore(); };
const pop = (ctx, k, x, y, fn) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = back(k); ctx.scale(s, s); fn(); ctx.restore(); };
const tumbado = (ctx, t, sp, x, y, s, pose, ang = -Math.PI / 2) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); P(ctx, t, sp, 0, 0, s, pose); ctx.restore(); };
const brillos = (ctx, t, x, y, r = 140, col = '#ffe9a0') => { for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + t; const k = 0.5 + 0.5 * Math.sin(t * 5 + i); ctx.save(); ctx.translate(x + Math.cos(an) * r, y + Math.sin(an) * r * 0.6); ctx.scale(k, k); ctx.fillStyle = col; ctx.beginPath(); for (let j = 0; j < 8; j++) { const a2 = j / 8 * 6.283, r2 = j % 2 ? 6 : 22; ctx.lineTo(Math.cos(a2) * r2, Math.sin(a2) * r2); } ctx.fill(); ctx.restore(); } };
const lluvia = (ctx, t, k = 1) => { ctx.save(); ctx.strokeStyle = 'rgba(200,220,240,0.55)'; ctx.lineWidth = 3; for (let i = 0; i < 120 * k; i++) { const x = (hash(i) * 2200 + t * 300) % 2200 - 140, y = (hash(i + 40) * 1200 + t * 1400) % 1200 - 60; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x - 18, y + 46); ctx.stroke(); } ctx.restore(); };
const olas = (ctx, t, y, col = '#2a6a98', amp = 24, vel = 2.2) => { ctx.save(); ctx.fillStyle = col; ctx.beginPath(); ctx.moveTo(-200, AH + 300); for (let x = -200; x <= AW + 200; x += 30) ctx.lineTo(x, y + Math.sin(x * 0.01 + t * vel) * amp + Math.sin(x * 0.027 - t * 3) * amp * 0.35); ctx.lineTo(AW + 200, AH + 300); ctx.closePath(); ctx.fill(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 7; ctx.beginPath(); for (let x = -200; x <= AW + 200; x += 30) { const yy = y + Math.sin(x * 0.01 + t * vel) * amp + Math.sin(x * 0.027 - t * 3) * amp * 0.35; x === -200 ? ctx.moveTo(x, yy) : ctx.lineTo(x, yy); } ctx.stroke(); ctx.restore(); };
const zzz = (ctx, t, x, y) => { for (let i = 0; i < 3; i++) { const k = (t * 0.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); texto(ctx, 'Z', x + k * 90 + i * 10, y - k * 200, 50 + k * 40, '#dfe6ff'); ctx.restore(); } };
const apesta = (ctx, t, x, y, n = 3, col = '#9ac84a') => { ctx.save(); ctx.strokeStyle = col; ctx.lineWidth = 7; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const k = (t * 0.6 + i / n) % 1; ctx.globalAlpha = Math.sin(k * Math.PI); ctx.beginPath(); for (let j = 0; j < 14; j++) { const yy = y - k * 160 - j * 10, xx = x + (i - (n - 1) / 2) * 60 + Math.sin(j * 0.8 + t * 6) * 14; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); } ctx.restore(); };

// ---------- utilería vikinga ----------
// drakkar: casco largo y bajo, cabeza de dragón a proa (derecha), escudos en la borda, vela a rayas y remos
function drakkar(ctx, t, x, y, s = 1, o = {}) { ctx.save(); ctx.translate(x, y); ctx.rotate(o.rot || 0); ctx.scale(s * (o.dir || 1), s);
  const vela = o.vela ?? 1;
  if (vela > 0) { rr(ctx, -14, -640, 28, 640, 8); volumen(ctx, '#6b4a2e', -14, -640, 28, 640, 3); rr(ctx, -300, -620, 600, 22, 10); volumen(ctx, '#6b4a2e', -300, -620, 600, 22, 3);
    const hv = 380 * vela, pan = Math.sin(t * 2) * 14 * vela; ctx.save(); ctx.beginPath(); ctx.moveTo(-280, -600); ctx.lineTo(280, -600); ctx.quadraticCurveTo(300 + pan + 40 * vela, -600 + hv / 2, 280, -600 + hv); ctx.lineTo(-280, -600 + hv); ctx.quadraticCurveTo(-260 + pan + 40 * vela, -600 + hv / 2, -280, -600); ctx.closePath(); ctx.clip();
      for (let i = 0; i < 8; i++) { ctx.fillStyle = i % 2 ? '#f4ece0' : '#c8423a'; ctx.fillRect(-340 + i * 80, -620, 80, 420); } ctx.restore(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 5; ctx.strokeRect(-280, -600, 560, hv); }
  if (o.carga) o.carga(ctx);
  if (o.remos) { ctx.strokeStyle = '#8a5a32'; ctx.lineWidth = 12; ctx.lineCap = 'round'; for (let i = 0; i < 9; i++) { const ox = -380 + i * 95, ph2 = Math.sin(t * (o.remar || 3) + i * 0.2); ctx.beginPath(); ctx.moveTo(ox, -40); ctx.lineTo(ox - 60 + ph2 * 50, 150 + Math.cos(t * (o.remar || 3)) * 20); ctx.stroke(); } }
  ctx.beginPath(); ctx.moveTo(-560, -210); ctx.quadraticCurveTo(-600, -40, -470, 30); ctx.quadraticCurveTo(0, 130, 470, 30); ctx.quadraticCurveTo(600, -40, 560, -230); ctx.quadraticCurveTo(540, -60, 400, -60); ctx.lineTo(-400, -60); ctx.quadraticCurveTo(-540, -60, -560, -210); ctx.closePath(); volumen(ctx, '#8a5a32', -600, -230, 1200, 360, 6);
  ctx.strokeStyle = 'rgba(40,20,10,0.4)'; ctx.lineWidth = 4; for (let k = 0; k < 3; k++) { ctx.beginPath(); ctx.moveTo(-500, -30 + k * 30); ctx.quadraticCurveTo(0, 60 + k * 30, 500, -30 + k * 30); ctx.stroke(); }
  if (o.escudos !== false) for (let i = 0; i < 8; i++) escudo(ctx, -350 + i * 100, -66, 42, ['#c8423a', '#e8c040', '#3a6fd6', '#f4ece0'][i % 4], '#2a2230');
  ctx.save(); ctx.translate(565, -236); ctx.beginPath(); ctx.moveTo(-20, 30); ctx.quadraticCurveTo(-10, -60, 40, -70); ctx.lineTo(96, -54); ctx.lineTo(70, -36); ctx.lineTo(96, -24); ctx.lineTo(40, -14); ctx.quadraticCurveTo(20, 10, 22, 30); ctx.closePath(); volumen(ctx, '#7a4a28', -20, -70, 116, 100, 4);
  ctx.beginPath(); ctx.arc(46, -50, 7, 0, 7); ctx.fillStyle = '#ffd93d'; ctx.fill(); ctx.beginPath(); ctx.moveTo(30, -66); ctx.lineTo(16, -96); ctx.lineTo(48, -70); ctx.fillStyle = '#5a321a'; ctx.fill(); ctx.restore();
  ctx.save(); ctx.translate(-565, -214); ctx.beginPath(); ctx.arc(-14, 0, 34, -1.2, 3.6); ctx.strokeStyle = '#7a4a28'; ctx.lineWidth = 22; ctx.stroke(); ctx.restore();
  ctx.restore(); }
function escudo(ctx, x, y, r, c1 = '#c8423a', c2 = '#f4ece0') { ctx.save(); ctx.translate(x, y); for (let i = 0; i < 4; i++) { ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, r, i * Math.PI / 2, (i + 1) * Math.PI / 2); ctx.closePath(); ctx.fillStyle = i % 2 ? c2 : c1; ctx.fill(); } ctx.beginPath(); ctx.arc(0, 0, r, 0, 7); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = Math.max(3, r * 0.1); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, r * 0.26, 0, 7); volumen(ctx, '#9aa2ae', -r * 0.26, -r * 0.26, r * 0.52, r * 0.52, 2); ctx.restore(); }
const escudoF = (r = 120, c1, c2) => (c) => escudo(c, 0, 0, r, c1, c2);
function oveja(ctx, t, x, y, s = 1, dir = 1, anda = null) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); const b = anda != null ? Math.abs(Math.sin(anda)) * 8 : 0;
  ctx.fillStyle = '#2a2230'; for (const [lx, k] of [[-60, 0], [-30, 1], [40, 0], [70, 1]]) { const sw = anda != null ? Math.sin(anda + k * Math.PI) * 12 : 0; rr(ctx, lx - 8 + sw, -60, 16, 60, 6); ctx.fill(); }
  ctx.translate(0, -b); ctx.beginPath(); for (const [bx, by, r] of [[-60, -100, 46], [-10, -120, 52], [44, -104, 48], [70, -80, 36], [-70, -70, 38], [0, -74, 46]]) { ctx.moveTo(bx + r, by); ctx.arc(bx, by, r, 0, 7); } volumen(ctx, '#f6f2ea', -116, -172, 232, 140, 4);
  ctx.beginPath(); ctx.ellipse(118, -118, 34, 42, 0.4, 0, 7); volumen(ctx, '#2a2230', 84, -160, 68, 84, 3); ctx.beginPath(); ctx.ellipse(96, -150, 22, 10, -0.6, 0, 7); ctx.fillStyle = '#2a2230'; ctx.fill(); ctx.beginPath(); ctx.arc(128, -126, 6, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); ctx.restore(); }
function vaca(ctx, t, x, y, s = 1, dir = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s * dir, s); ctx.fillStyle = '#3a2a1a'; for (const lx of [-110, -70, 80, 120]) { rr(ctx, lx - 12, -90, 24, 90, 8); ctx.fill(); }
  rr(ctx, -160, -230, 320, 150, 60); volumen(ctx, '#f4ece0', -160, -230, 320, 150, 5); ctx.fillStyle = '#6a3a22'; for (const [px, py, r] of [[-80, -180, 40], [40, -150, 34], [110, -200, 26]]) { ctx.beginPath(); ctx.arc(px, py, r, 0, 7); ctx.fill(); }
  ctx.save(); ctx.translate(180, -220 + Math.sin(t * 1.5) * 6); rr(ctx, -40, -50, 100, 120, 40); volumen(ctx, '#6a3a22', -40, -50, 100, 120, 4); rr(ctx, -10, 40, 80, 40, 20); volumen(ctx, '#f0b0a0', -10, 40, 80, 40, 3); ctx.beginPath(); ctx.arc(20, -6, 9, 0, 7); ctx.fillStyle = '#1b1620'; ctx.fill(); ctx.strokeStyle = '#e8dcc0'; ctx.lineWidth = 12; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(-20, -44); ctx.quadraticCurveTo(-40, -80, -10, -90); ctx.stroke(); ctx.restore(); ctx.restore(); }
function casaLarga(ctx, t, x, y, s = 1, nieve = false, humea = true) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -360, -170, 720, 170, 10); volumen(ctx, '#7a5234', -360, -170, 720, 170, 5); ctx.strokeStyle = 'rgba(40,20,10,0.35)'; ctx.lineWidth = 4; for (let i = 1; i < 14; i++) { ctx.beginPath(); ctx.moveTo(-360 + i * 51, -165); ctx.lineTo(-360 + i * 51, -5); ctx.stroke(); }
  ctx.beginPath(); ctx.moveTo(-400, -150); ctx.quadraticCurveTo(-380, -330, 0, -350); ctx.quadraticCurveTo(380, -330, 400, -150); ctx.quadraticCurveTo(0, -120, -400, -150); ctx.closePath(); volumen(ctx, nieve ? '#f2f6fa' : '#6a9a4a', -400, -350, 800, 230, 5);
  if (!nieve) { ctx.strokeStyle = '#4a7a32'; ctx.lineWidth = 4; for (let i = 0; i < 30; i++) { const gx = -360 + i * 25; const gy = -150 - Math.sin((i / 30) * Math.PI) * 190; ctx.beginPath(); ctx.moveTo(gx, gy); ctx.lineTo(gx + 6, gy - 16); ctx.stroke(); } }
  rr(ctx, -40, -120, 80, 120, 30); volumen(ctx, '#3a2618', -40, -120, 80, 120, 3); ctx.restore(); if (humea) humo(ctx, t, x, y - 350 * s, s, '#c8c4cc'); }
function iglesia(ctx, t, x, y, s = 1, campana = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -240, 380, 240, 6); volumen(ctx, '#d8d0c0', -260, -240, 380, 240, 5); ctx.beginPath(); ctx.moveTo(-290, -240); ctx.lineTo(-70, -380); ctx.lineTo(150, -240); ctx.closePath(); volumen(ctx, '#8a5040', -290, -380, 440, 140, 4);
  rr(ctx, 120, -460, 160, 460, 6); volumen(ctx, '#cfc6b4', 120, -460, 160, 460, 5); ctx.beginPath(); ctx.moveTo(100, -460); ctx.lineTo(200, -560); ctx.lineTo(300, -460); ctx.closePath(); volumen(ctx, '#8a5040', 100, -560, 200, 100, 4);
  rr(ctx, 160, -420, 80, 90, 30); ctx.fillStyle = '#2a2230'; ctx.fill(); ctx.save(); ctx.translate(200, -420); ctx.rotate(Math.sin(t * 9) * 0.5 * campana); ctx.beginPath(); ctx.moveTo(-26, 60); ctx.quadraticCurveTo(-24, 6, 0, 4); ctx.quadraticCurveTo(24, 6, 26, 60); ctx.closePath(); volumen(ctx, '#e8b840', -26, 4, 52, 56, 3); ctx.restore();
  rr(ctx, -110, -130, 70, 130, 30); volumen(ctx, '#5a3a22', -110, -130, 70, 130, 3); for (const wx of [-220, 30]) { rr(ctx, wx, -190, 50, 70, 22); ctx.fillStyle = '#7fb0d8'; ctx.fill(); }
  ctx.restore(); if (campana > 0) for (let i = 0; i < 3; i++) { const k = (t * 1.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(x + 200 * s, y - 380 * s, 60 + k * 160, -0.9, 0.9); ctx.stroke(); ctx.beginPath(); ctx.arc(x + 200 * s, y - 380 * s, 60 + k * 160, Math.PI - 0.9, Math.PI + 0.9); ctx.stroke(); ctx.restore(); } }
const cubo = (agua = 1, rot = 0) => (c) => { c.save(); c.rotate(rot); c.beginPath(); c.moveTo(-50, -10); c.lineTo(50, -10); c.lineTo(40, 100); c.lineTo(-40, 100); c.closePath(); volumen(c, '#8a5a32', -50, -10, 100, 110, 4); c.strokeStyle = '#4a4a50'; c.lineWidth = 6; c.beginPath(); c.moveTo(-48, 20); c.lineTo(48, 20); c.moveTo(-44, 70); c.lineTo(44, 70); c.stroke(); c.beginPath(); c.arc(0, -10, 50, Math.PI, 0); c.lineWidth = 5; c.stroke(); if (agua) { c.beginPath(); c.ellipse(0, -8, 46, 10, 0, 0, 7); c.fillStyle = '#6ab0e0'; c.fill(); } c.restore(); };
const espadaJ = (rot = -0.6, s = 1, col = '#c8a070') => (c) => { c.save(); c.rotate(rot); c.scale(s, s); rr(c, -10, -260, 20, 230, 8); volumen(c, col, -10, -260, 20, 230, 3); rr(c, -46, -36, 92, 20, 8); volumen(c, tono(col, -0.25), -46, -36, 92, 20, 3); rr(c, -9, -16, 18, 60, 6); volumen(c, '#6a4a2e', -9, -16, 18, 60, 2); c.restore(); };
const espada = (rot = -0.6, s = 1) => espadaJ(rot, s, '#c8ccd4');
const hacha = (rot = -0.4, s = 1) => (c) => { c.save(); c.rotate(rot); c.scale(s, s); rr(c, -9, -250, 18, 300, 8); volumen(c, '#8a5a32', -9, -250, 18, 300, 3); c.beginPath(); c.moveTo(6, -250); c.quadraticCurveTo(90, -280, 100, -200); c.quadraticCurveTo(70, -190, 6, -190); c.closePath(); volumen(c, '#b8bec8', 6, -280, 94, 90, 3); c.restore(); };
function barquito(ctx, t, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-120, -20); ctx.quadraticCurveTo(0, 60, 120, -30); ctx.lineTo(90, -20); ctx.lineTo(-90, -14); ctx.closePath(); volumen(ctx, '#b07a48', -120, -30, 240, 70, 4); rr(ctx, -5, -150, 10, 130, 4); ctx.fillStyle = '#6b4a2e'; ctx.fill(); ctx.beginPath(); ctx.moveTo(5, -140); ctx.quadraticCurveTo(70, -90, 5, -40); ctx.closePath(); volumen(ctx, '#f4ece0', 5, -140, 70, 100, 3); ctx.restore(); }
function moneda(ctx, t, x, y, s = 1, rot = 0, brillo = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 100, 0, 7); volumen(ctx, '#d8dce4', -100, -100, 200, 200, 5); ctx.beginPath(); ctx.arc(0, 0, 76, 0, 7); ctx.strokeStyle = '#9aa0ac'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = '#7a808c'; ctx.lineWidth = 6; ctx.lineCap = 'round'; for (let r = 0; r < 3; r++) { ctx.beginPath(); for (let i = 0; i <= 16; i++) { const xx = -54 + i * 7, yy = -30 + r * 30 + Math.sin(i * 1.7 + r) * 8 - (i % 5 === 0 ? 12 : 0); i ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); }
  ctx.restore(); if (brillo) brillos(ctx, t, x, y, 110 * s, '#ffffff'); }
function olla(ctx, x, y, s = 1, monedas = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-90, -110); ctx.quadraticCurveTo(-130, 0, -70, 20); ctx.lineTo(70, 20); ctx.quadraticCurveTo(130, 0, 90, -110); ctx.closePath(); volumen(ctx, '#8a6a52', -130, -110, 260, 130, 4); rr(ctx, -100, -124, 200, 24, 10); volumen(ctx, '#7a5a42', -100, -124, 200, 24, 3);
  if (monedas) for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.ellipse(-70 + i * 23, -128 - (i % 3) * 10, 20, 10, 0, 0, 7); volumen(ctx, '#d8dce4', -90 + i * 23, -140, 40, 20, 2); } ctx.restore(); }
function balanza(ctx, t, x, y, s = 1, k = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -8, -200, 16, 200, 6); volumen(ctx, '#b08a40', -8, -200, 16, 200, 2); ctx.translate(0, -200); ctx.rotate(Math.sin(t * 2) * 0.05 + k); rr(ctx, -150, -6, 300, 12, 6); volumen(ctx, '#c8a050', -150, -6, 300, 12, 2);
  for (const sx of [-1, 1]) { ctx.save(); ctx.translate(sx * 140, 0); ctx.rotate(-(Math.sin(t * 2) * 0.05 + k)); ctx.strokeStyle = '#8a6a30'; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-40, 90); ctx.moveTo(0, 0); ctx.lineTo(40, 90); ctx.stroke(); ctx.beginPath(); ctx.ellipse(0, 92, 54, 14, 0, 0, 7); volumen(ctx, '#c8a050', -54, 78, 108, 28, 2); if (sx < 0) for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(-20 + i * 20, 80 - i * 4, 16, 7, 0, 0, 7); volumen(ctx, '#d8dce4', -36 + i * 20, 72, 32, 14, 1); } else { rr(ctx, -30, 40, 60, 46, 10); volumen(ctx, '#a07448', -30, 40, 60, 46, 2); } ctx.restore(); }
  ctx.restore(); }
function saco(ctx, x, y, s = 1, col = '#c8a878') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-70, 0); ctx.quadraticCurveTo(-100, -120, -30, -150); ctx.lineTo(30, -150); ctx.quadraticCurveTo(100, -120, 70, 0); ctx.closePath(); volumen(ctx, col, -100, -150, 200, 150, 4); ctx.beginPath(); ctx.moveTo(-34, -150); ctx.lineTo(-20, -184); ctx.lineTo(20, -184); ctx.lineTo(34, -150); ctx.fillStyle = tono(col, -0.15); ctx.fill(); ctx.strokeStyle = '#6a4a2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(-36, -152); ctx.lineTo(36, -152); ctx.stroke(); ctx.restore(); }
function peine(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -150, -50, 300, 50, 16); volumen(ctx, '#e8dcc0', -150, -50, 300, 50, 4); ctx.strokeStyle = '#a89470'; ctx.lineWidth = 3; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(-100 + i * 50, -26, 10, 0, 7); ctx.stroke(); } ctx.fillStyle = '#e8dcc0'; for (let i = 0; i < 26; i++) { rr(ctx, -146 + i * 11.4, -4, 7, 56, 3); ctx.fill(); } ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 3; ctx.strokeRect(-150, -4, 300, 2); ctx.restore(); }
const peineF = (rot = 0, s = 0.4) => (c) => peine(c, 0, 0, s, rot);
function pinzas(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(k * 40, -40, k * 14, 140); ctx.lineTo(k * 4, 140); ctx.quadraticCurveTo(k * 24, -40, 0, -130); ctx.closePath(); volumen(ctx, '#c8a050', -40, -150, 80, 290, 3); } ctx.beginPath(); ctx.arc(0, -150, 18, 0, 7); volumen(ctx, '#c8a050', -18, -168, 36, 36, 3); ctx.restore(); }
function cuchara(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -7, -140, 14, 260, 7); volumen(ctx, '#c8a050', -7, -140, 14, 260, 2); ctx.beginPath(); ctx.ellipse(0, -150, 14, 20, 0, 0, 7); volumen(ctx, '#c8a050', -14, -170, 28, 40, 2); ctx.restore(); }
function llaves(ctx, t, x, y, s = 1, brillo = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); ctx.strokeStyle = '#c8a050'; ctx.lineWidth = 9; ctx.stroke(); for (let i = 0; i < 3; i++) { ctx.save(); ctx.rotate((i - 1) * 0.35 + Math.sin(t * 3 + i) * 0.08); rr(ctx, -7, 26, 14, 120, 6); volumen(ctx, '#c8a050', -7, 26, 14, 120, 2); rr(ctx, 4, 120, 30, 12, 4); volumen(ctx, '#c8a050', 4, 120, 30, 12, 2); rr(ctx, 4, 100, 22, 10, 4); ctx.fill(); ctx.restore(); } ctx.restore(); if (brillo) brillos(ctx, t, x, y + 80 * s, 90 * s); }
function tumulo(ctx, x, y, s = 1, nieve = 0) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(-420, 0); ctx.quadraticCurveTo(0, -330, 420, 0); ctx.closePath(); volumen(ctx, '#6a9a4a', -420, -170, 840, 170, 5); if (nieve > 0) { ctx.save(); ctx.clip(); ctx.beginPath(); ctx.moveTo(-440, -40 * (1 - nieve) + 20); ctx.quadraticCurveTo(0, -330 - 20, 440, -40 * (1 - nieve) + 20); ctx.lineTo(440, -400); ctx.lineTo(-440, -400); ctx.closePath(); ctx.globalAlpha = nieve; ctx.fillStyle = '#f4f8fc'; ctx.fill(); ctx.restore(); } ctx.restore(); }
function piedra(ctx, x, y, w, h, col = '#8a8a90') { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w / 2 - 10, y - h, x - w / 4, y - h - 10); ctx.quadraticCurveTo(x + w / 4, y - h - 30, x + w / 2, y - h * 0.6); ctx.quadraticCurveTo(x + w / 2 + 20, y - h * 0.2, x + w / 2, y); ctx.closePath(); volumen(ctx, col, x - w / 2, y - h, w, h, 4); }
function diana(ctx, x, y, s = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -10, -60, 20, 60, 6); volumen(ctx, '#6b4a2e', -10, -60, 20, 60, 2); ctx.beginPath(); ctx.ellipse(0, -200, 120, 150, 0, 0, 7); volumen(ctx, '#e8c870', -120, -350, 240, 300, 5); ctx.strokeStyle = '#b8964a'; ctx.lineWidth = 5; for (let i = 0; i < 10; i++) { ctx.beginPath(); ctx.moveTo(-110 + i * 22, -320 + (i % 2) * 40); ctx.lineTo(-100 + i * 22, -80); ctx.stroke(); } for (const [r, c] of [[80, '#c8423a'], [50, '#f4ece0'], [22, '#c8423a']]) { ctx.beginPath(); ctx.arc(0, -200, r, 0, 7); ctx.fillStyle = c; ctx.fill(); } ctx.restore(); }
function cascoH(ctx, t, x, y, s = 1, cuernos = false) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  if (cuernos) for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 110, -90); ctx.quadraticCurveTo(k * 240, -110, k * 230, -300); ctx.quadraticCurveTo(k * 190, -170, k * 100, -140); ctx.closePath(); volumen(ctx, '#f0e6cc', k < 0 ? -240 : 100, -300, 140, 210, 4); }
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-154, -190, 0, -200); ctx.quadraticCurveTo(154, -190, 150, 0); ctx.closePath(); volumen(ctx, cuernos ? '#b8a050' : '#8d95a3', -154, -200, 308, 200, 5);
  rr(ctx, -154, -24, 308, 30, 10); volumen(ctx, '#6d7482', -154, -24, 308, 30, 3); rr(ctx, -14, -198, 28, 180, 8); volumen(ctx, '#6d7482', -14, -198, 28, 180, 2);
  if (!cuernos) { ctx.beginPath(); ctx.moveTo(-120, 0); ctx.quadraticCurveTo(-120, 80, -60, 84); ctx.quadraticCurveTo(-20, 80, -10, 30); ctx.lineTo(10, 30); ctx.quadraticCurveTo(20, 80, 60, 84); ctx.quadraticCurveTo(120, 80, 120, 0); ctx.closePath(); volumen(ctx, '#7a8290', -120, 0, 240, 84, 4); for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 62, 36, 34, 26, 0, 0, 7); ctx.fillStyle = '#1b1620'; ctx.fill(); } }
  ctx.restore(); }
function cuernos(ctx, x, hy, s) { for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(x + k * 100 * s, hy - 120 * s); ctx.quadraticCurveTo(x + k * 230 * s, hy - 140 * s, x + k * 220 * s, hy - 320 * s); ctx.quadraticCurveTo(x + k * 180 * s, hy - 200 * s, x + k * 90 * s, hy - 170 * s); ctx.closePath(); volumen(ctx, '#f0e6cc', x - 240 * s, hy - 320 * s, 480 * s, 200 * s, 4); } }
function termometro(ctx, x, y, s = 1, k = 0.2) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -40, -400, 80, 400, 40); volumen(ctx, '#f4f4f8', -40, -400, 80, 400, 5); ctx.beginPath(); ctx.arc(0, 20, 70, 0, 7); volumen(ctx, '#5a9ae0', -70, -50, 140, 140, 5); rr(ctx, -16, -380 + 360 * (1 - k), 32, 360 * k + 20, 16); ctx.fillStyle = '#5a9ae0'; ctx.fill(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(40, -360 + i * 44); ctx.lineTo(64, -360 + i * 44); ctx.stroke(); } ctx.restore(); }
function multitud(ctx, t, x0, x1, y, n, s, seed = 0, pose = () => ({})) { for (let i = 0; i < n; i++) { const sp = { ...TRIP[(i + seed) % 4], casco: false, ropa: ['#8a3a2e', '#3a5a7a', '#5a7a3a', '#7a5a8a', '#a07a3a', '#4a7a6a'][(i * 7 + seed) % 6], mujer: hash(i + seed) > 0.7, barba: hash(i + seed) > 0.7 ? false : true }; P(ctx, t, sp, lerp(x0, x1, (i + 0.5) / n) + (hash(i * 3 + seed) - 0.5) * 30, y + (hash(i + 11) - 0.5) * 20, s, { mood: 'neutral', ...pose(i) }); } }
const bebe = (s = 1) => (c) => { c.save(); c.scale(s, s); c.beginPath(); c.ellipse(0, 20, 80, 56, 0, 0, 7); volumen(c, '#e8dcc0', -80, -36, 160, 112, 4); c.beginPath(); c.arc(50, 6, 40, 0, 7); volumen(c, '#f2cfae', 10, -34, 80, 80, 3); c.beginPath(); c.ellipse(58, 18, 12, 9, 0, 0, 7); c.fillStyle = '#7a2a2a'; c.fill(); c.strokeStyle = '#2a2230'; c.lineWidth = 4; for (const ex of [38, 70]) { c.beginPath(); c.moveTo(ex - 8, -4); c.lineTo(ex + 8, -4); c.stroke(); } c.restore(); };
const ovejaF = (s = 0.4) => (c) => oveja(c, 0, -40, 60, s, 1);
const tit = (ctx, t, t0, txt, x, y, size = 92, col = '#ffffff') => { const k = ph(t, t0, t0 + 0.35); if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = back(k); ctx.scale(s, s); texto(ctx, txt, 0, 0, size, col); ctx.restore(); };
const ojos = (ctx, t, x, y, n = 3) => { for (let i = 0; i < n; i++) { const pr = Math.sin(t * 2 + i * 2) > -0.6 ? 1 : 0.1; for (const k of [-1, 1]) { ctx.save(); ctx.fillStyle = '#ffe060'; ctx.beginPath(); ctx.ellipse(x + i * 170 + k * 22, y + (i % 2) * 40, 12, 8 * pr, 0, 0, 7); ctx.fill(); ctx.restore(); } } };
const cartel = (ctx, x, y, txt, col, rot = 0) => { ctx.save(); ctx.translate(x, y); rr(ctx, -10, -260, 20, 260, 6); volumen(ctx, '#8a5a32', -10, -260, 20, 260, 3); ctx.rotate(rot); rr(ctx, -170, -300, 340, 90, 14); volumen(ctx, col, -170, -300, 340, 90, 4); plano(ctx, txt, 0, -254, 54, '#2a2230'); ctx.restore(); };
const icono = (ctx, t, x, y, k, fn, txt, col = '#fbf6ea', rot = 0) => pop(ctx, k, x, y, () => { tarjeta(ctx, 0, 0, 300, 300, col, rot); fn(); if (txt) plano(ctx, txt, 0, 115, 36, '#6a4a2a'); });

const VIEJO = {};
const A = VIEJO;

// ===================== INTRO =====================
Object.assign(A, {
  0: (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.15, fx: 960, fy: 480, nubes: [[400, 200, 0.6], [1500, 160, 0.5]] }, () => { const t = a.t;
    P(ctx, t, { ...ADU, casco: 'hierro' }, 960, 1200, 1.65, { mood: 'neutral', mira: [0, -0.6], manoD: [150, -250] });
    const k = F(a, 0.05, 0.3); pop(ctx, k, 960, 230, () => { cascoH(ctx, t, 0, 60, 0.55, true); }); tachon(ctx, 960, 200, 360, F(a, 0.4, 0.6)); etiqueta(ctx, t, a.d * 0.6, 'NEVER', 1340, 240, 80, '#ff5a4a', '#ffffff'); }),
  1: (ctx, a) => escena(ctx, a, { barco: [400, 0.32, 60], casas: [[1500, 0.6]] }, () => { const t = a.t;
    P(ctx, t, ADU, 760, 1010, 1.1, { mood: 'sorpresa', mira: [-0.5, -0.3], manoD: [80, -380] }); signo(ctx, t, 0.5, 900, 380, '?', '#ffd93d'); etiqueta(ctx, t, 0.8, 'BORN A VIKING?', 960, 150, 90); }),
  2: (ctx, a) => dato(ctx, a, () => { const t = a.t; const st = [['BIRTH', (x, y) => bebe(0.9)(Object.assign(ctx, {})) ], ['FARM', null], ['SEA', null], ['WINTER', null], ['GRAVE', null]];
    const dib = [(x, y) => { ctx.save(); ctx.translate(x - 30, y); bebe(0.9)(ctx); ctx.restore(); }, (x, y) => oveja(ctx, t, x - 10, y + 70, 0.55), (x, y) => drakkar(ctx, t, x, y + 50, 0.17, { vela: 1 }), (x, y) => casaLarga(ctx, t, x, y + 60, 0.28, true, false), (x, y) => tumulo(ctx, x, y + 60, 0.28)];
    st.forEach(([n], i) => { const x = 280 + i * 340; const k = F(a, 0.05 + i * 0.12, 0.2 + i * 0.12); pop(ctx, k, x, 520, () => { tarjeta(ctx, 0, 0, 270, 300, '#fbf6ea', (i % 2 ? 0.03 : -0.03)); dib[i](0, -20); plano(ctx, n, 0, 110, 40, '#6a4a2a'); }); if (k > 0.9) sello(ctx, t, 0.2 + (0.25 + i * 0.12) * a.d, 'MYTH?', x + 60, 400, 46); });
    flecha(ctx, 200, 760, 1720, 760, F(a, 0.1, 0.7), '#e8503a', 0, 10); etiqueta(ctx, t, a.d * 0.75, 'PLUS A FINAL TWIST', 960, 900, 64); }),
  3: (ctx, a) => escena(ctx, a, { z0: 1.12, z1: 1.0, fx: 1200, fy: 760, casas: [[1200, 0.95]], rachas: 1.8, nubes: [[300, 220, 0.6]] }, () => { const t = a.t;
    bocadillo(ctx, t, 0.6, 1120, 520, 'WAAAH!', 60); for (let i = 0; i < 3; i++) { const k = (t * 1.2 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.beginPath(); ctx.arc(1200, 860, 60 + k * 200, -2.6, -0.5); ctx.stroke(); ctx.restore(); }
    etiqueta(ctx, t, 0.3, 'NORWAY · AROUND 850', 960, 150, 72); }),
  4: (ctx, a) => interior(ctx, a, {}, () => { const t = a.t; const k = F(a, 0.35, 0.8);
    P(ctx, t, MADRE, 560, 1010, 1.05, { mood: 'feliz', mira: [0.6, 0.2], manoD: [140, -260], manoI: [40, -250], sostieneD: bebe(0.9) });
    P(ctx, t, PADRE, 1380, 1010, 1.1, { mood: 'neutral', mira: [-0.6, 0.1], manoD: [180, -360], manoI: [-140, -300] });
    [0, 1].forEach((i) => pop(ctx, F(a, 0.4 + i * 0.15, 0.55 + i * 0.15), 900 + i * 160, 380, () => { ctx.beginPath(); ctx.ellipse(0, 0, 50, 64, 0, 0, 7); volumen(ctx, '#f2cfae', -50, -64, 100, 128, 4); for (let f = 0; f < 4; f++) { rr(ctx, -40 + f * 22, -110, 18, 60, 9); volumen(ctx, '#f2cfae', -40 + f * 22, -110, 18, 60, 2); } }));
    etiqueta(ctx, t, a.d * 0.7, '= 2 EXTRA HANDS', 1000, 540, 60); signo(ctx, t, 0.2, 1380, 420, '…', '#ffffff'); }),
});

// ===================== CAP 1 · CHILDHOOD =====================
Object.assign(A, {
  5: (ctx, a) => { const c = cam(a, 1.0, 1.08, 900, 600); const t = a.t; const u = U(a); fiordo(ctx, a, c, { sinOrilla: true });
    capa(ctx, c, 1, () => { ctx.beginPath(); ctx.moveTo(-300, 1300); ctx.lineTo(-300, 1000); ctx.quadraticCurveTo(900, 900, 2300, 380); ctx.lineTo(2300, 1300); ctx.closePath(); volumen(ctx, '#7aae58', -300, 380, 2600, 920, 6);
      const y = (x) => 1000 - Math.pow(clamp((x + 300) / 2600, 0, 1), 1.6) * 620 - 40; const xk = lerp(200, 900, u);
      for (let i = 0; i < 4; i++) { const xs = xk + 240 + i * 150; oveja(ctx, t, xs, y(xs) + 20, 0.45, 1, t * 7 + i); }
      P(ctx, t, { ...KID }, xk, y(xk) + 40, 0.66, { mood: 'esfuerzo', anda: t * 8, lado: 1, incl: 0.12, manoI: [-60, -230], sostieneI: ovejaF(0.32), manoD: [140, -300] });
      ctx.save(); ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(xk + 140 * 0.66, y(xk) + 40 - 300 * 0.66); ctx.lineTo(xk + 200 * 0.66, y(xk) + 40); ctx.stroke(); ctx.restore(); });
    etiqueta(ctx, t, 0.4, 'AGE 5', 300, 160, 80); bocadillo(ctx, t, 1.0, 1300, 300, 'BAA!', 50); vineta(ctx, 0.2); },
  6: (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.12, fx: 960, fy: 760, casas: [[1600, 0.6]] }, () => { const t = a.t; const u = U(a); const x = lerp(400, 1300, u);
    ctx.beginPath(); ctx.moveTo(-200, 1040); ctx.quadraticCurveTo(300, 960, 200, 1200); ctx.lineTo(-200, 1200); ctx.closePath(); ctx.fillStyle = '#5a9ad0'; ctx.fill();
    P(ctx, t, KID, x, 1010, 0.72, { mood: 'esfuerzo', anda: t * 6, lado: 1, aplasta: 0.3, incl: Math.sin(t * 7) * 0.04, manoI: [-130, -110], manoD: [130, -110], sostieneI: cubo(1, Math.sin(t * 7) * 0.15), sostieneD: cubo(1, -Math.sin(t * 7) * 0.15) });
    salpica(ctx, x + 100, 960, (t * 1.4) % 1, '#6ab0e0', 6, 80); salpica(ctx, x - 90, 970, (t * 1.4 + 0.5) % 1, '#6ab0e0', 6, 80); }),
  7: (ctx, a) => dato(ctx, a, () => { const t = a.t;
    tarjeta(ctx, 560, 520, 640, 560, '#fbf6ea', -0.03); plano(ctx, 'BORN WARRIORS?', 560, 300, 60); espada(-0.8, 1.2)(Object.assign(ctx)); ctx.save(); ctx.translate(560, 640); espada(-0.8, 1.2)(ctx); ctx.restore(); tachon(ctx, 560, 520, 420, F(a, 0.25, 0.45));
    pop(ctx, F(a, 0.45, 0.65), 1360, 520, () => { tarjeta(ctx, 0, 0, 640, 560, '#e8f4d8', 0.03); plano(ctx, 'MOSTLY FARMERS', 0, -220, 60); oveja(ctx, t, -100, 120, 0.6); ctx.save(); ctx.translate(140, 140); cubo(1)(ctx); ctx.restore(); });
    etiqueta(ctx, t, a.d * 0.75, 'CHORES · FIRST LIGHT TO LAST', 960, 920, 60); }),
  8: (ctx, a) => dato(ctx, a, () => { const t = a.t;
    ctx.save(); rr(ctx, 220, 260, 1480, 600, 40); volumen(ctx, '#9a7a52', 220, 260, 1480, 600, 6); ctx.fillStyle = '#86683f'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(260 + hash(i) * 1400, 300 + hash(i + 9) * 520, 6 + hash(i + 3) * 10, 0, 7); ctx.fill(); } ctx.restore();
    const k = ease(F(a, 0.1, 0.45)); ctx.save(); ctx.translate(900, 600); ctx.rotate(-1.35); ctx.globalAlpha = k; espadaJ(0, 1.6)(ctx); ctx.restore(); lupa(ctx, lerp(1500, 1180, k), 440, 1.0);
    etiqueta(ctx, t, a.d * 0.5, 'WOODEN TOY SWORD', 900, 920, 64); tit(ctx, t, 0.3, 'CARVED FOR A KID', 960, 170, 76); }),
  9: (ctx, a) => escena(ctx, a, { z0: 1.08, z1: 1.18, fx: 900, fy: 760, casas: [[1700, 0.55]] }, () => { const t = a.t;
    ctx.beginPath(); ctx.ellipse(1050, 1010, 360, 70, 0, 0, 7); ctx.fillStyle = '#6a9ac8'; ctx.fill(); for (let i = 0; i < 3; i++) { const k = (t * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#fff'; ctx.lineWidth = 4; ctx.beginPath(); ctx.ellipse(1060, 1000, 60 + k * 240, 14 + k * 50, 0, 0, 7); ctx.stroke(); ctx.restore(); }
    barquito(ctx, t, lerp(950, 1200, U(a)), 1000, 0.6, Math.sin(t * 3) * 0.08);
    P(ctx, t, KID, 700, 1040, 0.75, { sentado: 1, mood: 'feliz', mira: [0.6, 0.3], manoD: [200, -100] });
    const k = F(a, 0.3, 0.5); pop(ctx, k, 640, 330, () => { ctx.beginPath(); ctx.ellipse(0, 0, 300, 170, 0, 0, 7); volumen(ctx, '#ffffff', -300, -170, 600, 340, 5); ctx.save(); ctx.beginPath(); ctx.ellipse(0, 0, 290, 160, 0, 0, 7); ctx.clip(); ctx.fillStyle = '#7ab0dc'; ctx.fillRect(-300, 40, 600, 200); drakkar(ctx, t, 0, 70, 0.33, { vela: 1, remos: 1 }); ctx.restore(); });
    for (const [x, y, r] of [[700, 640, 12], [690, 560, 18]]) { ctx.save(); ctx.globalAlpha = k; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); volumen(ctx, '#ffffff', x - r, y - r, 2 * r, 2 * r, 3); ctx.restore(); } }),
  10: (ctx, a) => dato(ctx, a, () => { const t = a.t;
    const k0 = ph(t, 0.1, 0.4); if (k0 > 0) { ctx.save(); ctx.globalAlpha = k0; texto(ctx, 'MYTH 1: CONSTANT WAR', 960, 160, 80, '#ffffff'); ctx.restore(); } tachon(ctx, 960, 160, 760, F(a, 0.2, 0.4));
    icono(ctx, t, 520, 560, F(a, 0.3, 0.45), () => oveja(ctx, t, -10, 60, 0.6), 'SHEEP'); icono(ctx, t, 960, 560, F(a, 0.42, 0.57), () => { ctx.save(); ctx.translate(0, -30); cubo(1)(ctx); ctx.restore(); }, 'BUCKETS', '#d8f0ff', 0.03); icono(ctx, t, 1400, 560, F(a, 0.54, 0.69), () => barquito(ctx, t, 0, 30, 0.8, Math.sin(t * 2) * 0.06), 'TOY BOAT', '#ffe0e8', -0.03);
    sello(ctx, t, a.d * 0.75, 'BUSTED', 1500, 860, 110); }),
  11: (ctx, a) => escena(ctx, a, { bosque: true, nubes: [[1400, 200, 0.6]], hora: 'atardecer' }, () => { const t = a.t;
    ojos(ctx, t, 1380, 820, 3); P(ctx, t, PADRE, 560, 1010, 1.05, { mood: 'enfado', habla: true, mira: [0.6, 0], manoD: [240, -320] }); P(ctx, t, { ...KID }, 860, 1010, 0.78, { mood: 'miedo', mira: [0.6, 0] });
    etiqueta(ctx, t, 0.3, 'AGE 10', 300, 160, 80); etiqueta(ctx, t, 1.0, 'PLAYTIME IS OVER', 960, 150, 72); signo(ctx, t, 1.4, 900, 600, '!', '#ff5a4a'); }),
  12: (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.12, sinOrilla: true }, () => { const t = a.t;
    piedra(ctx, 1500, 1000, 520, 260, '#7a7a84'); P(ctx, t, PRIMO, 1500, 760, 0.85, { mood: 'enfado', boca: 'grito', mira: [-0.6, 0.3], manoD: [-200, -320], manoI: [-120, -380] }); bocadillo(ctx, t, 0.4, 1330, 300, 'KICK!', 60);
    const x = 760 + Math.sin(t * 2) * 60; ctx.save(); ctx.beginPath(); ctx.rect(-200, -200, AW + 400, 960); ctx.clip(); P(ctx, t, KID, x, 1040, 0.9, { mood: 'esfuerzo', boca: 'grito', manoI: [-200, -360 + Math.sin(t * 9) * 40], manoD: [200, -360 - Math.sin(t * 9) * 40], mira: [0.4, -0.2] }); ctx.restore();
    olas(ctx, t, 770, 'rgba(60,120,170,0.92)', 18); salpica(ctx, x, 770, (t * 1.6) % 1, '#ffffff', 10, 140); vaho(ctx, t, x + 40, 560, 1, 0.8); etiqueta(ctx, t, 0.8, 'FREEZING FJORD', 560, 160, 70, '#7fd0ff', '#ffffff'); }),
  13: (ctx, a) => { const c = cam(a, 1.0, 1.06, 960, 600, 3); const t = a.t; const u = U(a); fiordo(ctx, a, c, { hora: 'invierno', sinOrilla: true });
    capa(ctx, c, 1, () => { ctx.beginPath(); ctx.moveTo(-300, 300); ctx.quadraticCurveTo(900, 520, 2300, 1100); ctx.lineTo(2300, 1400); ctx.lineTo(-300, 1400); ctx.closePath(); volumen(ctx, '#f6f9fc', -300, 300, 2600, 1100, 6);
      const yy = (x) => { const v = (x + 300) / 2600; return lerp(300, 1100, v * v * 0.6 + v * 0.4) - 20; }; const x = lerp(100, 1500, u);
      for (let i = 0; i < 8; i++) { ctx.fillStyle = 'rgba(160,180,210,0.5)'; ctx.fillRect(x - 160 - i * 60, yy(x - 160 - i * 60) + 8, 50, 5); }
      ctx.save(); ctx.translate(x, yy(x)); ctx.rotate(0.32); rr(ctx, -150, -6, 300, 14, 7); volumen(ctx, '#b07a48', -150, -6, 300, 14, 2); P(ctx, t, { ...KID, sombrero: undefined }, 0, -8, 0.72, { mood: 'feliz', boca: 'grito', manoI: [-180, -260], manoD: [160, -200], incl: -0.15, sentado: 0.4 }); ctx.restore();
      salpica(ctx, x - 160, yy(x) - 20, (t * 2) % 1, '#ffffff', 8, 120); });
    rachas(ctx, t, 2.5); etiqueta(ctx, t, 0.5, 'SKIS: A REAL NORSE SKILL', 960, 150, 70); vineta(ctx, 0.2); },
  14: (ctx, a) => escena(ctx, a, { casas: [[300, 0.5]] }, () => { const t = a.t; const per = 1.6; const k = (t % per) / per;
    diana(ctx, 1500, 1000, 1.0); for (let i = 0; i < Math.floor(t / per); i++) { ctx.save(); ctx.translate(1440 + hash(i) * 120, 800 - hash(i + 3) * 80); lanza(Math.PI - 0.1, 160)(ctx); ctx.restore(); }
    const lanz = k < 0.35; P(ctx, t, KID, 600, 1010, 0.85, { mood: 'esfuerzo', mira: [0.6, -0.1], manoD: lanz ? [lerp(-120, 200, k / 0.35), -380] : [200, -300], sostieneD: lanz ? lanza(-0.15, 300) : null, incl: lanz ? -0.1 : 0.06 });
    if (!lanz) { const kk = (k - 0.35) / 0.65; const fx = lerp(800, 1440, Math.min(1, kk * 1.6)), fy = lerp(680, 800, Math.min(1, kk * 1.6)) - Math.sin(Math.min(1, kk * 1.6) * Math.PI) * 120; ctx.save(); ctx.translate(fx, fy); lanza(-0.05, 300)(ctx); ctx.restore(); if (kk > 0.62) impacto(ctx, t, 1500, 800, (kk - 0.62) * 2.6, 100); }
    salpica(ctx, 600, 680, (t * 0.8) % 1, '#7fd0ff', 5, 60); etiqueta(ctx, t, 0.4, 'AGAIN AND AGAIN', 960, 150, 70); }),
  15: (ctx, a) => escena(ctx, a, { casas: [[1600, 0.55]], z0: 1.05, z1: 1.12, fx: 800 }, () => { const t = a.t; const k = F(a, 0.4, 0.55);
    P(ctx, t, KID, 760, 1010, 0.95, { mood: k > 0.9 ? 'feliz' : 'miedo', mira: [0.6, 0], manoD: [150, -260], sostieneD: escudoF(150, '#c8423a', '#ffd93d') });
    if (k < 1) { ctx.save(); ctx.translate(lerp(1800, 920, k), 640); ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(120, 0); ctx.stroke(); ctx.fillStyle = '#8d95a3'; ctx.beginPath(); ctx.moveTo(-20, 0); ctx.lineTo(0, -10); ctx.lineTo(0, 10); ctx.fill(); ctx.restore(); } else { ctx.save(); ctx.translate(930, 650); ctx.rotate(0.1); ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(100, -6); ctx.stroke(); ctx.restore(); impacto(ctx, t, 930, 650, F(a, 0.55, 0.75), 120); }
    etiqueta(ctx, t, a.d * 0.6, 'THUNK!', 1200, 480, 70); etiqueta(ctx, t, 0.3, 'PAINTED ROUND SHIELD', 960, 150, 70); }),
  16: (ctx, a) => escena(ctx, a, { casas: [[300, 0.55]] }, () => { const t = a.t;
    P(ctx, t, KID, 900, 1010, 0.95, { mood: 'neutral', mira: [0.5, -0.4], manoI: [-150, -260], sostieneI: escudoF(120, '#3a6fd6', '#f4ece0'), manoD: [130, -300], sostieneD: lanza(-1.4, 420) });
    const k = F(a, 0.3, 0.5); ctx.save(); ctx.globalAlpha = 0.35 + 0.15 * Math.sin(t * 4); ctx.translate(1260, 640); espada(0.3, 1.2)(ctx); ctx.restore(); pop(ctx, k, 1300, 400, () => texto(ctx, '?', 0, 0, 120, '#ffd93d'));
    etiqueta(ctx, t, a.d * 0.55, 'NO SWORD', 1300, 820, 80, '#ff5a4a', '#ffffff'); }),
  17: (ctx, a) => dato(ctx, a, () => { const t = a.t;
    tarjeta(ctx, 560, 540, 640, 640, '#fbf6ea', -0.02); ctx.save(); ctx.translate(560, 660); espada(-0.8, 1.3)(ctx); ctx.restore(); plano(ctx, 'SWORD', 560, 280, 64); brillos(ctx, t, 560, 500, 160);
    pop(ctx, F(a, 0.2, 0.35), 760, 360, () => { ctx.rotate(0.2); rr(ctx, -110, -40, 220, 80, 14); volumen(ctx, '#ffd93d', -110, -40, 220, 80, 4); plano(ctx, '$$$$', 0, 2, 54); }); plano(ctx, 'RARE · HEIRLOOM', 560, 800, 44, '#e8503a');
    pop(ctx, F(a, 0.45, 0.6), 1360, 540, () => { tarjeta(ctx, 0, 0, 640, 640, '#e8f4d8', 0.02); plano(ctx, 'SPEAR + AXE', 0, -260, 64); ctx.save(); ctx.translate(-120, 120); lanza(-1.45, 380)(ctx); ctx.restore(); ctx.save(); ctx.translate(120, 160); hacha(0.1, 1.2)(ctx); ctx.restore(); plano(ctx, 'WHAT MOST USED', 0, 260, 44, '#3a7a3a'); }); }),
  18: (ctx, a) => escena(ctx, a, { hora: 'alba', casas: [[1500, 0.65]] }, () => { const t = a.t;
    P(ctx, t, PADRE, 1100, 1010, 1.05, { mood: 'neutral', habla: true, mira: [-0.6, 0], manoI: [-200, -260] }); bocadillo(ctx, t, 0.3, 1100, 380, 'PACK YOUR BAG.', 54);
    P(ctx, t, { ...YOU }, 620, 1010, 0.95, { mood: 'sorpresa', mira: [0.6, -0.1], manoI: [-120, -150], sostieneI: (c) => saco(c, 0, 120, 0.7) }); etiqueta(ctx, t, 0.6, 'AGE 16', 300, 160, 80); }),
});

// ===================== CAP 2 · THE SEA =====================
Object.assign(A, {
  19: (ctx, a) => escena(ctx, a, { hora: 'alba', z0: 1.1, z1: 1.0, fx: 1100, fy: 700, orilla: 990 }, () => { const t = a.t;
    drakkar(ctx, t, 1150, 900 + Math.sin(t * 1.5) * 6, 0.85, { vela: 0, rot: Math.sin(t * 1.2) * 0.01 }); brillos(ctx, t, 1640, 560, 80);
    P(ctx, t, YOU, 420, 1060, 0.9, { mood: 'sorpresa', boca: 'o', mira: [0.6, -0.2], sostieneI: (c) => saco(c, 0, 120, 0.6), manoI: [-120, -150] }); etiqueta(ctx, t, 0.8, 'A LONGSHIP', 960, 150, 80); }),
  20: (ctx, a) => dato(ctx, a, () => { const t = a.t; const g = ctx.createLinearGradient(0, 560, 0, 1080); g.addColorStop(0, '#5a9ad0'); g.addColorStop(1, '#2a5a88'); ctx.fillStyle = g; ctx.fillRect(-100, 560, AW + 200, 600);
    drakkar(ctx, t, 760, 600, 0.75, { vela: 1, escudos: true }); olas(ctx, t, 566, 'rgba(90,154,208,0.55)', 8, 1); const k = F(a, 0.3, 0.55);
    ctx.save(); ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1240, 566); ctx.lineTo(1240, 566 + 110 * k); ctx.stroke(); ctx.restore(); etiqueta(ctx, t, a.d * 0.45, '~3 FT', 1360, 620, 70);
    pop(ctx, F(a, 0.6, 0.78), 1640, 680, () => { rr(ctx, -150, -140, 300, 30, 8); volumen(ctx, '#d8c0a0', -150, -140, 300, 30, 3); rr(ctx, -140, -110, 280, 220, 8); volumen(ctx, '#a07448', -140, -110, 280, 220, 4); rr(ctx, -110, -80, 100, 160, 8); volumen(ctx, '#8a5a32', -110, -80, 100, 160, 2); rr(ctx, 10, -80, 100, 160, 8); volumen(ctx, '#8a5a32', 10, -80, 100, 160, 2); plano(ctx, 'KITCHEN COUNTER', 0, 160, 34, '#ffffff'); });
    tit(ctx, t, 0.1, 'SHALLOW!', 960, 160, 96); }, '#e4f0f8', '#b8d4ea'),
  21: (ctx, a) => { const u = U(a); const t = a.t; if (u < 0.5) { escena(ctx, a, { bosque: true, z0: 1.0, z1: 1.04, sinOrilla: true }, () => { ctx.fillStyle = '#5f9a4a'; ctx.fillRect(-200, 960, AW + 400, 300); drakkar(ctx, t, lerp(300, 1100, u * 2), 920, 0.5, { vela: 0, remos: 1, remar: 5 }); etiqueta(ctx, t, 0.2, 'UP RIVERS', 960, 150, 80); }); return; }
    escena(ctx, a, { bosque: true, sinOrilla: false }, () => { const k = (u - 0.5) * 2; for (let i = 0; i < 6; i++) { const lx = (i * 220 - k * 220 * 2) % 1320 + 300; ctx.save(); ctx.translate(lx, 960); ctx.beginPath(); ctx.ellipse(0, 0, 24, 24, 0, 0, 7); volumen(ctx, '#8a5a32', -24, -24, 48, 48, 3); ctx.restore(); }
      drakkar(ctx, t, lerp(700, 1000, k), 880, 0.5, { vela: 0, escudos: false }); TRIP.slice(0, 3).forEach((sp, i) => P(ctx, t, sp, lerp(1300, 1600, k) + i * 150, 1010, 0.7, { mood: 'esfuerzo', anda: t * 6 + i, lado: 1, incl: 0.25, manoI: [-180, -260], manoD: [-160, -240] }));
      ctx.strokeStyle = '#c8a878'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(lerp(700, 1000, k) + 280, 840); ctx.lineTo(lerp(1300, 1600, k) - 100, 820); ctx.stroke(); etiqueta(ctx, a.t, a.d * 0.55, 'DRAGGED OVER LAND', 960, 150, 74); }); },
  22: (ctx, a) => { const t = a.t; const c = cam(a, 1.0, 1.06, 960, 600); const h = HORAS.dia; cieloG(ctx, c, h.c1, h.c2, { sol: h.sol }); capa(ctx, c, 0.2, () => { montes(ctx, c, '#6f8a7a', '#f4f8fc', 780, 1, 4); ctx.save(); ctx.translate(-U(a) * 500, 0); casaLarga(ctx, t, 300, 820, 0.2); ctx.restore(); });
    capa(ctx, c, 0.4, () => { ctx.fillStyle = '#3a7ab0'; ctx.fillRect(-300, 790, AW + 600, 500); });
    capa(ctx, c, 1, () => { drakkar(ctx, t, 960, 900 + Math.sin(t * 2) * 8, 0.95, { vela: ease(F(a, 0.3, 0.6)), remos: 1, remar: 4, rot: Math.sin(t * 1.5) * 0.015, carga: (cx) => { for (let i = 0; i < 5; i++) P(cx, t, i === 2 ? YOU : TRIP[i % 4], -320 + i * 150, -40, 0.4, { mood: i === 2 ? 'esfuerzo' : 'neutral', manoD: [lerp(80, 220, 0.5 + 0.5 * Math.sin(t * 4)), -200] }); } }); olas(ctx, t, 960, '#2a6a98', 18); });
    rachas(ctx, t, 1.4); etiqueta(ctx, t, 0.3, '30 OARS', 300, 160, 70); vineta(ctx, 0.2); },
  23: (ctx, a) => escena(ctx, a, { hora: 'tormenta', sinOrilla: true, nubes: [[300, 180, 1.0], [900, 120, 1.2], [1600, 200, 1.0]], z0: 1.0, z1: 1.1, temblor: 3 }, () => { const t = a.t; const k = ease(F(a, 0.3, 0.8));
    drakkar(ctx, t, 960, 900 - k * 160, 0.7, { vela: 1, remos: 1, rot: -0.18 * k + Math.sin(t * 2) * 0.03 }); olas(ctx, t, 940 - k * 120, '#1e4a6a', 40 + k * 40, 2.6); rachas(ctx, t, 2); etiqueta(ctx, t, 0.3, 'THE NORTH SEA', 960, 150, 74, '#ffffff'); }),
  24: (ctx, a) => escena(ctx, a, { hora: 'tormenta', sinOrilla: true, nubes: [[400, 140, 1.1], [1400, 160, 1.2]], z0: 1.1, z1: 1.2, fx: 800, fy: 700, temblor: 6, lluvia: 1.2 }, () => { const t = a.t;
    drakkar(ctx, t, 900, 860, 1.0, { vela: 0, escudos: true, rot: Math.sin(t * 2.4) * 0.07, carga: (cx) => { P(cx, t, YOU, -40, -40, 0.5, { mood: 'miedo', manoD: [140 + Math.sin(t * 7) * 60, -150 - Math.sin(t * 7) * 140], sostieneD: cubo(1, -0.8 + Math.sin(t * 7) * 0.8) }); } });
    olas(ctx, t, 900 + Math.sin(t * 1.5) * 30, 'rgba(30,74,106,0.95)', 50, 3); salpica(ctx, 1300, 820, (t * 1.4) % 1, '#e4f2ff', 14, 260); etiqueta(ctx, t, 0.5, 'NO CABINS · NO LIFE JACKETS', 960, 150, 64, '#ffffff'); }),
  25: (ctx, a) => escena(ctx, a, { hora: 'tormenta', sinOrilla: true, nubes: [[300, 140, 1.0], [1200, 120, 1.3]], z0: 1.05, z1: 1.15, fx: 960, fy: 640, temblor: 4, lluvia: 1 }, () => { const t = a.t;
    if (Math.sin(t * 3.1) > 0.75) { rayo(ctx, t, 1300, -40, 1180, 700, 1, 3); tinte(ctx, '#ffffff', 0.15); }
    [TRIP[0], TRIP[1], YOU, TRIP[2], TRIP[3]].forEach((sp, i) => P(ctx, t, sp, 420 + i * 270, 1050, 0.9, { mood: sp === YOU ? 'miedo' : 'triste', cierra: sp !== YOU, mira: [0, -0.6], manoI: [-150, -420], manoD: [150, -420] }));
    olas(ctx, t, 880, 'rgba(30,74,106,0.95)', 30, 3); vaho(ctx, t, 960, 600, 1, 1.2); etiqueta(ctx, t, 0.5, 'PRAYING TO THOR', 960, 150, 74, '#ffffff'); }),
  26: (ctx, a) => escena(ctx, a, { sinOrilla: true, z0: 1.0, z1: 1.06, nubes: [[300, 160, 0.7]] }, () => { const t = a.t; const k = F(a, 0.2, 0.5);
    drakkar(ctx, t, 960, 940, 0.95, { vela: 1, escudos: true, rot: Math.sin(t * 1.4) * 0.01, carga: (cx) => { P(cx, t, YOU, -40, -40, 0.45, { mood: 'feliz', salto: Math.abs(Math.sin(t * 5)) * 30 * k, manoI: [-160, -400], manoD: [160, -400] }); P(cx, t, TRIP[0], 200, -40, 0.45, { mood: 'feliz', manoI: [-200, -300] }); P(cx, t, TRIP[1], -280, -40, 0.45, { mood: 'feliz', manoD: [200, -420] }); } });
    olas(ctx, t, 990, '#2a6a98', 12); brillos(ctx, t, 1500, 200, 120); etiqueta(ctx, t, a.d * 0.5, "YOU'RE CREW NOW", 960, 150, 80); }),
});

// ===================== CAP 3 · RAIDERS OR TRADERS =====================
Object.assign(A, {
  27: (ctx, a) => dato(ctx, a, () => { const t = a.t; tarjeta(ctx, 1140, 520, 1000, 520, '#fbf6ea', 0.02); plano(ctx, 'JUST RAIDERS?', 1140, 470, 120); const k = F(a, 0.4, 0.6); pop(ctx, k, 1140, 640, () => plano(ctx, 'EVERYONE ASKS', 0, 0, 50, '#8a6a4a'));
    P(ctx, t, ADU, 420, 1000, 1.1, { mood: 'neutral', mira: [0.6, -0.1], manoI: [-170, -330], manoD: [170, -330], cabeza: Math.sin(t * 2) * 0.06 }); signo(ctx, t, 0.5, 420, 400, '?', '#ffd93d'); }),
  28: (ctx, a) => dato(ctx, a, () => { const t = a.t; rr(ctx, 200, 520, 1520, 30, 15); volumen(ctx, '#8a5a32', 200, 520, 1520, 30, 4);
    [['793', 260, '#e8503a'], ['850', 700, '#5a6fd6'], ['930', 1100, '#5a9a4a'], ['1066', 1660, '#8a6a4a']].forEach(([y, x, col], i) => { const k = F(a, 0.1 + i * 0.1, 0.25 + i * 0.1); pop(ctx, k, x, 535, () => { ctx.beginPath(); ctx.arc(0, 0, 30, 0, 7); volumen(ctx, col, -30, -30, 60, 60, 4); plano(ctx, y, 0, 90, 56); }); });
    const k = F(a, 0.5, 0.7); ctx.save(); ctx.translate(lerp(1660, 260, ease(k)), 420); ctx.rotate(Math.sin(t * 5) * 0.1); texto(ctx, '▼', 0, 0, 80, '#ffd93d'); ctx.restore(); tit(ctx, t, 0.2, 'IT DEPENDS ON THE YEAR', 960, 200, 80); etiqueta(ctx, t, a.d * 0.75, 'THE FAMOUS RAID', 260, 760, 50); }),
  29: (ctx, a) => dato(ctx, a, () => { const t = a.t; mapa(ctx, t, 960, 560, 1300, 760, [[-320, 0, 260, 380, 0.15], [-520, -30, 110, 150], [380, -260, 260, 200], [460, 200, 160, 120]], [-170, -160], F(a, 0.2, 0.5));
    if (F(a, 0.4, 0.7) > 0) for (let i = 0; i < 3; i++) { const k = F(a, 0.4 + i * 0.06, 0.7 + i * 0.06); ctx.save(); ctx.translate(lerp(1300, 820, k), lerp(260 + i * 40, 410, k)); ctx.scale(-0.08, 0.08); drakkar(ctx, t, 0, 0, 1, { vela: 1 }); ctx.restore(); }
    etiqueta(ctx, t, 0.8, 'LINDISFARNE · 793', 960, 120, 72); etiqueta(ctx, t, a.d * 0.65, 'IT SCARED ALL OF EUROPE', 1200, 900, 54, '#ffffff'); }),
  30: (ctx, a) => escena(ctx, a, { sinOrilla: false, nubes: [[1500, 180, 0.6]], z0: 1.0, z1: 1.08, temblor: 2 }, () => { const t = a.t; const u = U(a);
    iglesia(ctx, t, 1500, 960, 0.9, 1); drakkar(ctx, t, 220, 900, 0.35, { vela: 1, escudos: true });
    [0, 1].forEach((i) => P(ctx, t, MONJE, lerp(1100 + i * 140, 1900 + i * 140, u), 1010, 0.75, { mood: 'miedo', boca: 'grito', anda: t * 13 + i, lado: 1, manoI: [-120, -420], manoD: [120, -420] }));
    TRIP.slice(0, 3).forEach((sp, i) => P(ctx, t, sp, lerp(300 + i * 180, 900 + i * 180, u), 1020, 0.8, { mood: 'enfado', boca: 'grito', anda: t * 13 + i, lado: 1, sostieneD: i === 1 ? (c) => { c.beginPath(); c.moveTo(-40, -60); c.lineTo(40, -60); c.lineTo(20, 20); c.lineTo(-20, 20); c.closePath(); volumen(c, '#d8dce4', -40, -60, 80, 80, 3); } : hacha(-0.3, 0.8), manoD: [160, -300] }));
    etiqueta(ctx, t, 0.4, 'BELLS RING', 1520, 200, 60); }),
  31: (ctx, a) => dato(ctx, a, () => { const t = a.t; rr(ctx, 300, 200, 1320, 640, 20); volumen(ctx, '#1a1a22', 300, 200, 1320, 640, 6); ctx.save(); rr(ctx, 330, 230, 1260, 580, 12); ctx.clip(); ctx.fillStyle = '#e8a060'; ctx.fillRect(330, 230, 1260, 580);
    ctx.fillStyle = '#5a3a22'; ctx.fillRect(330, 700, 1260, 120); drakkar(ctx, t, 600, 700, 0.3, { vela: 1 }); TRIP.slice(0, 3).forEach((sp, i) => P(ctx, t, sp, 900 + i * 180, 760, 0.45, { mood: 'enfado', boca: 'grito', anda: t * 12 + i, lado: 1, sostieneD: hacha(-0.3, 0.8) })); tinte(ctx, '#000000', 0.08 + 0.06 * Math.sin(t * 20)); ctx.restore();
    ctx.save(); ctx.globalAlpha = 0.6; for (let i = 0; i < 10; i++) { rr(ctx, 320 + i * 132, 205, 60, 20, 4); ctx.fillStyle = '#fff'; ctx.fill(); rr(ctx, 320 + i * 132, 815, 60, 20, 4); ctx.fill(); } ctx.restore();
    sello(ctx, t, a.d * 0.3, 'TRUE', 1500, 300, 90, '#3a8a3a'); etiqueta(ctx, t, a.d * 0.6, 'BUT THE MOVIES SKIP…', 960, 950, 66); }),
  32: (ctx, a) => escena(ctx, a, { barco: [200, 0.3, 0], casas: [[1700, 0.5]] }, () => { const t = a.t;
    rr(ctx, 760, 760, 420, 40, 10); volumen(ctx, '#8a5a32', 760, 760, 420, 40, 4); for (const x of [790, 1130]) { rr(ctx, x, 800, 20, 200, 6); volumen(ctx, '#6b4a2e', x, 800, 20, 200, 2); }
    balanza(ctx, t, 970, 762, 0.9, Math.sin(t * 1.3) * 0.12); saco(ctx, 1300, 1010, 0.8);
    P(ctx, t, ADU, 560, 1010, 1.0, { mood: 'feliz', habla: true, mira: [0.6, 0], manoD: [200, -300] }); P(ctx, t, VECINO, 1460, 1010, 1.0, { mood: 'neutral', mira: [-0.6, 0], manoI: [-200, -300] });
    etiqueta(ctx, t, 0.4, 'MOSTLY TRADING', 960, 150, 80); }),
  33: (ctx, a) => escena(ctx, a, { sinOrilla: true, z0: 1.05, z1: 1.12 }, () => { const t = a.t;
    drakkar(ctx, t, 960, 1040, 1.3, { vela: 0, escudos: false, carga: (cx) => { const items = [(c) => { c.beginPath(); c.ellipse(0, 0, 90, 40, 0, 0, 7); volumen(c, '#8a5a32', -90, -40, 180, 80, 4); }, (c) => { c.beginPath(); c.moveTo(-80, 20); c.quadraticCurveTo(0, -60, 90, -40); c.quadraticCurveTo(10, -20, -80, 40); c.closePath(); volumen(c, '#f4ecd8', -80, -60, 170, 100, 3); }, (c) => { c.beginPath(); c.arc(0, 0, 40, 0, 7); volumen(c, '#f0a030', -40, -40, 80, 80, 3); brillos(c, t, 0, 0, 50, '#fff0c0'); }];
      ['FURS', 'IVORY', 'AMBER'].forEach((n, i) => { const k = F(a, 0.1 + i * 0.15, 0.25 + i * 0.15); if (k <= 0) return; cx.save(); cx.translate(-300 + i * 300, -140 - (1 - ease(k)) * 200); items[i](cx); cx.restore(); plano(cx, n, -300 + i * 300, -230, 40, '#ffffff'); }); } });
    olas(ctx, t, 1030, '#2a6a98', 10); ['HEJ!', 'SALAAM!', 'ZDRAVO!', 'HALLO!'].forEach((w, i) => bocadillo(ctx, t, a.d * (0.5 + i * 0.1), 300 + i * 440, 260 + (i % 2) * 80, w, 48)); }),
  34: (ctx, a) => dato(ctx, a, () => { const t = a.t; mapa(ctx, t, 960, 560, 1400, 800, [[-500, -280, 220, 120], [-200, -150, 160, 80], [400, 260, 200, 120], [0, 300, 240, 60]], null, 1);
    const pts = [[560, 300], [760, 360], [900, 470], [1100, 560], [1240, 680], [1380, 760]]; const k = F(a, 0.15, 0.75); ctx.save(); ctx.strokeStyle = '#e8503a'; ctx.lineWidth = 10; ctx.setLineDash([22, 14]); ctx.beginPath(); const n = (pts.length - 1) * k; for (let i = 0; i <= Math.floor(n); i++) i ? ctx.lineTo(...pts[i]) : ctx.moveTo(...pts[i]); const fi = Math.floor(n); if (fi < pts.length - 1) { const f = n - fi; ctx.lineTo(lerp(pts[fi][0], pts[fi + 1][0], f), lerp(pts[fi][1], pts[fi + 1][1], f)); } ctx.stroke(); ctx.restore();
    etiqueta(ctx, t, 0.2, 'SCANDINAVIA', 560, 240, 44, '#ffffff'); etiqueta(ctx, t, a.d * 0.4, 'RUSSIAN RIVERS', 900, 400, 44, '#ffffff'); if (k >= 1) { ctx.beginPath(); ctx.arc(1380, 760, 26, 0, 7); volumen(ctx, '#e8503a', 1354, 734, 52, 52, 4); } etiqueta(ctx, t, a.d * 0.78, 'BAGHDAD', 1420, 860, 64); }),
  35: (ctx, a) => dato(ctx, a, () => { const t = a.t; ctx.save(); rr(ctx, 200, 300, 1520, 600, 40); volumen(ctx, '#8a6a42', 200, 300, 1520, 600, 6); ctx.restore(); olla(ctx, 960, 760, 1.6, 1);
    const n = Math.round(80 * ease(F(a, 0.15, 0.7))); for (let i = 0; i < n; i++) { ctx.beginPath(); ctx.ellipse(300 + hash(i) * 1320, 360 + hash(i + 7) * 500, 22, 12, hash(i + 3) * 3, 0, 7); volumen(ctx, '#d8dce4', 278 + hash(i) * 1320, 348 + hash(i + 7) * 500, 44, 24, 2); }
    lupa(ctx, 1500, 420, 0.9); etiqueta(ctx, t, a.d * 0.55, 'TENS OF THOUSANDS', 960, 180, 80); etiqueta(ctx, t, a.d * 0.75, 'ARAB SILVER COINS', 960, 970, 60, '#ffffff'); }),
  36: (ctx, a) => dato(ctx, a, () => { const t = a.t; moneda(ctx, t, 600, 520, 2.6, t * 0.2, 1);
    flecha(ctx, 1000, 520, 1600, 520, F(a, 0.3, 0.6), '#e8503a', -120, 10); etiqueta(ctx, t, a.d * 0.55, 'THOUSANDS OF MILES', 1300, 340, 56); etiqueta(ctx, t, a.d * 0.75, 'IN A FARMER’S WALLET', 1300, 720, 56, '#ffffff'); saco(ctx, 1650, 640, 0.9); }),
  37: (ctx, a) => dato(ctx, a, () => { const t = a.t; const nodos = [[400, 300], [700, 520], [1000, 360], [1300, 600], [1600, 340], [520, 760], [1200, 860], [1500, 780]]; const k = F(a, 0.05, 0.6);
    ctx.save(); ctx.strokeStyle = '#e8a040'; ctx.lineWidth = 6; [[0, 1], [1, 2], [2, 3], [3, 4], [1, 5], [3, 6], [6, 7], [2, 4], [5, 6]].forEach(([i, j], n) => { const kk = clamp(k * 9 - n, 0, 1); if (kk <= 0) return; ctx.beginPath(); ctx.moveTo(...nodos[i]); ctx.lineTo(lerp(nodos[i][0], nodos[j][0], kk), lerp(nodos[i][1], nodos[j][1], kk)); ctx.stroke(); }); ctx.restore();
    nodos.forEach(([x, y], i) => { ctx.beginPath(); ctx.arc(x, y, 30, 0, 7); volumen(ctx, i === 0 ? '#3a6fd6' : '#d8dce4', x - 30, y - 30, 60, 60, 4); });
    etiqueta(ctx, t, 0.3, 'A GLOBAL TRADE NETWORK', 960, 140, 74); sello(ctx, t, a.d * 0.7, 'MYTH 2 BUSTED', 1300, 960, 70); }),
  38: (ctx, a) => interior(ctx, a, { hogar: true }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.7));
    ctx.save(); ctx.beginPath(); ctx.ellipse(1360, 1000, 180, 40, 0, 0, 7); ctx.fillStyle = '#2a1a10'; ctx.fill(); ctx.restore(); olla(ctx, 1360, lerp(860, 1030, k), 0.8, 1);
    P(ctx, t, ADU, 1100, 1040, 1.0, { mood: 'neutral', mira: [0.6, 0.5], sentado: 0.6, manoD: [220, -160], incl: 0.15 }); signo(ctx, t, a.d * 0.4, 1600, 600, '🤫'.length ? 'SHH' : '', '#ffd93d');
    etiqueta(ctx, t, 0.3, 'NO BANKS YET', 600, 200, 72); }),
  39: (ctx, a) => escena(ctx, a, { hora: 'atardecer', sinOrilla: false, z0: 1.0, z1: 1.08, temblor: 3, nubes: [[400, 180, 0.8]] }, () => { const t = a.t;
    for (let i = 0; i < 8; i++) { const k = (t * 0.8 + i / 8) % 1; ctx.save(); ctx.translate(lerp(1900, 300, k), 300 + hash(i) * 200 + k * 120); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(70, -10); ctx.stroke(); ctx.restore(); }
    [TRIP[0], YOU, TRIP[2]].forEach((sp, i) => P(ctx, t, sp === YOU ? ADU : sp, 600 + i * 260, 1010, 0.9, { mood: sp === YOU ? 'miedo' : 'enfado', mira: [0.6, 0], manoI: [-60, -250], sostieneI: escudoF(110, ['#c8423a', '#3a6fd6', '#e8c040'][i], '#f4ece0') }));
    tumbado(ctx, t, TRIP[1], 1400, 1010, 0.8, { mood: 'triste', cierra: true }, Math.PI / 2); etiqueta(ctx, t, 0.5, 'A FOREIGN BEACH', 960, 150, 72, '#ffffff'); }),
  40: (ctx, a) => escena(ctx, a, { hora: 'atardecer', z0: 1.04, z1: 1.12, temblor: 4, barco: [400, 0.4, 0] }, () => { const t = a.t; const u = U(a); const lat = 1 + 0.08 * Math.max(0, Math.sin(t * 10));
    P(ctx, t, ADU, lerp(1500, 800, u), 1010, 1.0, { mood: 'miedo', anda: t * 14, lado: -1, incl: -0.12, manoI: [-160, -200], manoD: [160, -260] }); corazon(ctx, lerp(1500, 800, u) + 140, 420, 0.5 * lat); vaho(ctx, t, lerp(1500, 800, u) - 40, 620, -1); rachas(ctx, t, 2); }),
  41: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [960, 900, 800] }, () => { const t = a.t; fuego(ctx, t, 960, 990, 0.65); chispas(ctx, t, 960, 880, 6);
    P(ctx, t, SABIO, 1320, 1040, 1.0, { sentado: 1, mood: 'neutral', habla: true, mira: [-0.6, 0], manoI: [-200, -260] }); P(ctx, t, ADU, 600, 1040, 1.0, { sentado: 1, mood: 'triste', mira: [0.6, 0] });
    [['SILVER', (x, y) => moneda(ctx, t, x, y, 0.5)], ['LAND', (x, y) => { ctx.beginPath(); ctx.ellipse(x, y + 20, 70, 30, 0, 0, 7); volumen(ctx, '#7aae58', x - 70, y - 10, 140, 60, 3); }], ['A BETTER LIFE', (x, y) => casaLarga(ctx, t, x, y + 40, 0.18, false, false)]].forEach(([n, f], i) => { const k = F(a, 0.3 + i * 0.15, 0.45 + i * 0.15); pop(ctx, k, 560 + i * 400, 330, () => { ctx.beginPath(); ctx.ellipse(0, 0, 150, 110, 0, 0, 7); volumen(ctx, '#fbf6ea', -150, -110, 300, 220, 4); f(0, -20); plano(ctx, n, 0, 70, 30); }); }); }),
});

// ===================== CAP 4 · WINTER =====================
Object.assign(A, {
  42: (ctx, a) => escena(ctx, a, { casas: [[960, 0.9]], nubes: [[lerp(-300, 400, 0), 160, 1.1], [1500, 120, 1.2]], hora: 'tormenta', rachas: 2, nieve: 0.5 }, () => { const t = a.t; const k = F(a, 0.3, 0.6);
    pop(ctx, k, 960, 420, () => { ctx.save(); ctx.rotate(t * 0.4); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 18; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { ctx.rotate(Math.PI / 3); ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -160); ctx.moveTo(0, -100); ctx.lineTo(-40, -140); ctx.moveTo(0, -100); ctx.lineTo(40, -140); ctx.stroke(); } ctx.restore(); });
    etiqueta(ctx, t, a.d * 0.55, 'THE NORSE WINTER', 960, 150, 84, '#7fd0ff', '#ffffff'); }),
  43: (ctx, a) => escena(ctx, a, { hora: 'invierno', casas: [[700, 0.85]], nieve: 1.2, rachas: 1.5 }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.7));
    termometro(ctx, 1500, 900, 1.1, lerp(0.6, 0.12, k)); etiqueta(ctx, t, a.d * 0.6, '0°F', 1640, 420, 90, '#7fd0ff', '#ffffff'); etiqueta(ctx, t, 0.4, 'FJORD FROZEN SOLID', 700, 150, 66); etiqueta(ctx, t, a.d * 0.8, 'NO HEATING', 700, 280, 54, '#ffffff'); }),
  44: (ctx, a) => interior(ctx, a, { z0: 1.12, z1: 1.0 }, () => { const t = a.t;
    [['TURF WALLS', 300, 300], ['CENTRAL FIRE', 960, 760], ['ONE TINY WINDOW', 1445, 420]].forEach(([n, x, y], i) => { const k = F(a, 0.2 + i * 0.18, 0.35 + i * 0.18); if (k <= 0) return; etiqueta(ctx, t, a.d * (0.2 + i * 0.18), n, x, y - (i === 1 ? 40 : 0), 50, '#ffffff'); if (i === 2) rodea(ctx, 1445, 305, 100, 70, k); });
    P(ctx, t, ADU, 1500, 1060, 0.9, { sentado: 1, mood: 'neutral', mira: [-0.6, 0] }); etiqueta(ctx, t, 0.1, 'THE LONGHOUSE', 960, 150, 80); }),
  45: (ctx, a) => interior(ctx, a, {}, () => { const t = a.t; const k = ease(F(a, 0.1, 0.5));
    rr(ctx, 1250, 820, 700, 40, 8); volumen(ctx, '#6b4a2e', 1250, 820, 700, 40, 3); vaca(ctx, t, lerp(2200, 1400, k), 1000, 0.95, -1); oveja(ctx, t, lerp(2300, 1780, k), 1010, 0.7, -1);
    P(ctx, t, MADRE, 400, 1040, 0.9, { sentado: 1, mood: 'neutral', mira: [0.6, 0] }); P(ctx, t, ADU, 650, 1040, 0.9, { sentado: 1, mood: 'sorpresa', mira: [0.6, 0] }); P(ctx, t, { ...KID, hairCol: '#e8c070' }, 860, 1040, 0.6, { sentado: 1, mood: 'feliz', mira: [0.6, 0] });
    etiqueta(ctx, t, a.d * 0.5, 'SAME ROOF', 1600, 300, 80); }),
  46: (ctx, a) => interior(ctx, a, {}, () => { const t = a.t; const u = U(a);
    vaca(ctx, t, 1450, 1000, 0.95, -1); oveja(ctx, t, 1800, 1010, 0.7, -1); apesta(ctx, t, 1500, 800, 3);
    P(ctx, t, ADU, 620, 1040, 1.0, { mood: u < 0.5 ? 'enfado' : 'feliz', cierra: u < 0.5, manoD: u < 0.5 ? [70, -330] : undefined, mira: [0.6, 0] });
    if (u > 0.5) { for (let i = 0; i < 4; i++) { const k = (t * 0.8 + i / 4) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); ctx.strokeStyle = '#ff8a3a'; ctx.lineWidth = 8; ctx.beginPath(); for (let j = 0; j < 12; j++) { const xx = lerp(1300, 850, k) - j * 12, yy = 640 + i * 40 + Math.sin(j + t * 6) * 10; j ? ctx.lineTo(xx, yy) : ctx.moveTo(xx, yy); } ctx.stroke(); ctx.restore(); } etiqueta(ctx, t, a.d * 0.55, 'FREE FURNACE', 1100, 300, 76); } else etiqueta(ctx, t, 0.2, 'IT STINKS', 960, 200, 76, '#9ac84a', '#ffffff'); }),
  47: (ctx, a) => interior(ctx, a, { ventisca: true, hogar: true, frio: true }, () => { const t = a.t;
    rr(ctx, 300, 900, 900, 60, 12); volumen(ctx, '#6b4a2e', 300, 900, 900, 60, 4);
    [ADU, { ...KID, hairCol: '#e8c070' }, { ...KID, mujer: true, hairCol: '#c88a40' }].forEach((sp, i) => P(ctx, t, sp, 480 + i * 260, 920, i ? 0.62 : 0.85, { sentado: 1, mood: 'feliz', cierra: Math.sin(t + i) > 0.3, incl: (i - 1) * 0.08 }));
    ctx.beginPath(); ctx.moveTo(300, 960); ctx.quadraticCurveTo(320, 780, 760, 800); ctx.quadraticCurveTo(1200, 780, 1200, 960); ctx.closePath(); volumen(ctx, '#a07448', 300, 780, 900, 180, 5); ctx.strokeStyle = 'rgba(60,30,10,0.3)'; ctx.lineWidth = 4; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(360 + i * 100, 950); ctx.lineTo(380 + i * 100, 820); ctx.stroke(); }
    etiqueta(ctx, t, 0.5, 'BLIZZARD OUTSIDE', 1445, 460, 48, '#ffffff'); }),
  48: (ctx, a) => interior(ctx, a, {}, () => { const t = a.t; rr(ctx, 520, 760, 880, 40, 10); volumen(ctx, '#8a5a32', 520, 760, 880, 40, 4);
    pez(ctx, t, 700, 720, 0.8); ctx.beginPath(); ctx.ellipse(960, 730, 90, 40, 0, 0, 7); volumen(ctx, '#b84a3a', 870, 690, 180, 80, 4); ctx.beginPath(); ctx.ellipse(1220, 730, 80, 36, 0, 0, 7); volumen(ctx, '#c8a060', 1140, 694, 160, 72, 4);
    const n = Math.max(1, 9 - Math.floor(U(a) * 8)); P(ctx, t, ADU, 960, 1100, 1.1, { mood: 'triste', mira: [0, -0.3], manoD: [150 + Math.sin(t * 4) * 20, -330] }); etiqueta(ctx, t, 0.1, `${n} LEFT`, 1500, 300, 80, '#ffffff', '#2a2230'); etiqueta(ctx, t, 0.4, 'DRIED FISH · SALT MEAT · HARD BREAD', 800, 160, 50); }),
  49: (ctx, a) => interior(ctx, a, { hogar: true, frio: true }, () => { const t = a.t; relojArena(ctx, t, 1500, 640, 1.2, F(a, 0, 1));
    ctx.beginPath(); ctx.moveTo(380, 980); ctx.lineTo(380, 760); ctx.lineTo(640, 760); ctx.lineTo(640, 980); ctx.closePath(); volumen(ctx, '#7a5234', 380, 760, 260, 220, 4); pez(ctx, t, 510, 820, 0.35);
    P(ctx, t, ADU, 880, 1060, 1.0, { sentado: 1, mood: 'triste', mira: [0.6, -0.2] }); etiqueta(ctx, t, a.d * 0.4, 'UNTIL SPRING?', 1500, 260, 72, '#ffffff'); }),
});

// ===================== CAP 5 · CLEAN VIKINGS =====================
Object.assign(A, {
  50: (ctx, a) => dato(ctx, a, () => { const t = a.t; tarjeta(ctx, 760, 540, 700, 820, '#3a2a22', -0.02); plano(ctx, 'THE MOVIES', 760, 220, 56, '#ffd93d');
    P(ctx, t, { ...TRIP[0], ropa: '#5a4a3a', hairCol: '#5a4a30', barba: '#4a3a24' }, 760, 900, 1.05, { mood: 'enfado', boca: 'grito', manoD: [180, -300] }); ctx.save(); ctx.globalAlpha = 0.45; ctx.fillStyle = '#3a3020'; for (let i = 0; i < 18; i++) { ctx.beginPath(); ctx.arc(640 + hash(i) * 240, 380 + hash(i + 3) * 500, 10 + hash(i + 7) * 10, 0, 7); ctx.fill(); } ctx.restore(); apesta(ctx, t, 760, 520, 3, '#8aa03a');
    for (let i = 0; i < 3; i++) { ctx.fillStyle = '#1b1620'; ctx.beginPath(); ctx.arc(760 + Math.cos(t * 6 + i * 2) * 160, 420 + Math.sin(t * 7 + i) * 60, 8, 0, 7); ctx.fill(); }
    pop(ctx, F(a, 0.3, 0.45), 1400, 500, () => { texto(ctx, 'MYTH 3:', 0, -80, 80, '#ffffff'); texto(ctx, 'FILTHY?', 0, 40, 110, '#9ac84a'); }); }),
  51: (ctx, a) => dato(ctx, a, () => { const t = a.t; ctx.save(); rr(ctx, 200, 280, 1520, 600, 40); volumen(ctx, '#8a6a42', 200, 280, 1520, 600, 6); ctx.restore();
    const n = Math.floor(6 * F(a, 0.1, 0.7)) + 1; for (let i = 0; i < n; i++) peine(ctx, 420 + (i % 3) * 540, 460 + Math.floor(i / 3) * 260, 1.0, (hash(i) - 0.5) * 0.4); lupa(ctx, 1600, 420, 0.8);
    etiqueta(ctx, t, 0.4, 'COMBS IN GRAVE AFTER GRAVE', 960, 170, 70); etiqueta(ctx, t, a.d * 0.7, 'BONE & ANTLER', 960, 950, 56, '#ffffff'); }),
  52: (ctx, a) => dato(ctx, a, () => { const t = a.t; icono(ctx, t, 640, 520, F(a, 0.1, 0.3), () => pinzas(ctx, 0, -10, 0.7, 0.3), 'TWEEZERS'); icono(ctx, t, 1280, 520, F(a, 0.3, 0.5), () => cuchara(ctx, 0, 0, 0.7, 0.5), 'EAR CLEANER', '#d8f0ff', 0.03);
    P(ctx, t, ADU, 960, 1040, 0.6, { mood: 'feliz', boca: 'sonrisa', mira: [0, -0.4] }); brillos(ctx, t, 960, 720, 160); etiqueta(ctx, t, a.d * 0.6, 'LOOKING GOOD MATTERED', 960, 160, 70); }),
  53: (ctx, a) => dato(ctx, a, () => { const t = a.t; tarjeta(ctx, 960, 540, 1100, 680, '#fbf6ea', -0.01); rr(ctx, 410, 200, 1100, 130, 0); ctx.fillStyle = '#c8423a'; ctx.fillRect(410, 200, 1100, 130); plano(ctx, 'SATURDAY', 960, 266, 90, '#ffffff');
    pop(ctx, F(a, 0.2, 0.4), 960, 470, () => plano(ctx, 'LAUGARDAGR', 0, 0, 110, '#2a2230', 'center', 'Poppins')); pop(ctx, F(a, 0.45, 0.6), 960, 640, () => { plano(ctx, '= WASHING DAY', 0, 0, 80, '#3a7ad6'); }); for (let i = 0; i < 5; i++) { const k = (t * 0.6 + i / 5) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI) * F(a, 0.5, 0.6); ctx.beginPath(); ctx.arc(560 + i * 200, 820 - k * 120, 20 + i * 4, 0, 7); ctx.strokeStyle = '#7fd0ff'; ctx.lineWidth = 5; ctx.stroke(); ctx.restore(); }
    etiqueta(ctx, t, 0.1, 'OLD NORSE', 1500, 160, 50); }),
  54: (ctx, a) => interior(ctx, a, {}, () => { const t = a.t; const u = U(a);
    rr(ctx, 1100, 840, 300, 40, 10); volumen(ctx, '#6b4a2e', 1100, 840, 300, 40, 3); ctx.beginPath(); ctx.ellipse(1250, 830, 140, 40, 0, 0, 7); volumen(ctx, '#8a6a52', 1110, 790, 280, 80, 4); ctx.beginPath(); ctx.ellipse(1250, 820, 120, 24, 0, 0, 7); ctx.fillStyle = '#7ab8e0'; ctx.fill();
    P(ctx, t, ADU, 900, 1060, 1.15, { mood: 'feliz', boca: 'sonrisa', cierra: u < 0.5, mira: [0.3, 0], manoD: u < 0.5 ? [200, -160] : [120, -360 + Math.sin(t * 8) * 30], manoI: [-60, -300], sostieneD: u < 0.5 ? null : peineF(Math.PI / 2, 0.35) });
    if (u < 0.5) salpica(ctx, 1150, 600, (t * 1.6) % 1, '#7fd0ff', 8, 120); else brillos(ctx, t, 900, 520, 200);
    sello(ctx, t, a.d * 0.7, 'BUSTED', 1600, 300, 100); }),
});

// ===================== CAP 6 · THE THING =====================
Object.assign(A, {
  55: (ctx, a) => escena(ctx, a, { hora: 'dia', casas: [[300, 0.5], [1650, 0.5]], nubes: [[900, 160, 0.5]] }, () => { const t = a.t;
    vaca(ctx, t, 960 + Math.sin(t * 2) * 40, 1000, 0.7, Math.sin(t * 2) > 0 ? 1 : -1);
    P(ctx, t, ADU, 520, 1010, 1.0, { mood: 'enfado', boca: 'grito', mira: [0.6, 0], manoD: [240, -300] }); P(ctx, t, VECINO, 1420, 1010, 1.0, { mood: 'enfado', boca: 'grito', mira: [-0.6, 0], manoI: [-240, -300] });
    bocadillo(ctx, t, 0.4, 560, 360, 'MY COW!', 54); bocadillo(ctx, t, 0.9, 1380, 360, 'MY COW!', 54); etiqueta(ctx, t, 0.1, 'SPRING: A FEUD', 960, 150, 70); }),
  56: (ctx, a) => dato(ctx, a, () => { const t = a.t; [['POLICE', (x, y) => { ctx.beginPath(); for (let i = 0; i < 10; i++) { const an = i / 10 * 6.283 - 1.57, r = i % 2 ? 40 : 90; ctx.lineTo(x + Math.cos(an) * r, y + Math.sin(an) * r); } ctx.closePath(); volumen(ctx, '#e8c040', x - 90, y - 90, 180, 180, 4); }], ['SHERIFF', (x, y) => { rr(ctx, x - 70, y - 90, 140, 180, 40); volumen(ctx, '#8d95a3', x - 70, y - 90, 140, 180, 4); }], ['KING', (x, y) => { ctx.beginPath(); ctx.moveTo(x - 100, y + 50); ctx.lineTo(x - 100, y - 60); ctx.lineTo(x - 50, y - 10); ctx.lineTo(x, y - 80); ctx.lineTo(x + 50, y - 10); ctx.lineTo(x + 100, y - 60); ctx.lineTo(x + 100, y + 50); ctx.closePath(); volumen(ctx, '#e8c040', x - 100, y - 80, 200, 130, 4); }]].forEach(([n, f], i) => { const x = 480 + i * 480; const k = F(a, 0.1 + i * 0.2, 0.25 + i * 0.2); pop(ctx, k, x, 520, () => { tarjeta(ctx, 0, 0, 360, 400, '#fbf6ea', (i - 1) * 0.03); f(0, -20); plano(ctx, n, 0, 140, 50); }); if (k > 0) tachon(ctx, x, 500, 260, F(a, 0.2 + i * 0.2, 0.35 + i * 0.2)); });
    etiqueta(ctx, t, a.d * 0.8, 'NOBODY COMES TO FIX IT', 960, 900, 64); }),
  57: (ctx, a) => { const t = a.t; const u = U(a); const dn = 0.5 + 0.5 * Math.sin(u * Math.PI * 4); const c = cam(a, 1.0, 1.05);
    cieloG(ctx, c, '#7fb2e0', '#e4f0f8', { sol: [lerp(200, 1700, (u * 2) % 1), 200 + Math.sin(((u * 2) % 1) * Math.PI) * -60, 70] }); montes(ctx, c, '#6f8a7a', '#f4f8fc', 700, 0.2, 2); montes(ctx, c, '#86a088', '#f4f8fc', 820, 0.4, 7);
    capa(ctx, c, 1, () => { ctx.save(); ctx.translate(-((t * 120) % 600), 0); for (let i = 0; i < 6; i++) pino(ctx, i * 600 + 200, 960, 1.2, false); ctx.restore(); }); sueloG(ctx, c, '#8fbf6a', '#5f9a4a', 940); tinte(ctx, '#0a0f2a', 0.45 * (1 - dn));
    capa(ctx, c, 1, () => P(ctx, t, ADU, 900, 1010, 1.0, { mood: 'esfuerzo', anda: t * 8, lado: 1, manoD: [120, -280], sostieneD: lanza(-1.3, 420) }));
    etiqueta(ctx, t, 0.3, 'DAYS OF WALKING', 960, 150, 72); etiqueta(ctx, t, a.d * 0.6, 'TO THE THING', 960, 280, 64, '#ffffff'); vineta(ctx, 0.25); },
  58: (ctx, a) => escena(ctx, a, { z0: 1.12, z1: 1.0, fx: 960, fy: 640, nubes: [[1500, 160, 0.5]] }, () => { const t = a.t;
    piedra(ctx, 960, 900, 460, 150, '#8a8a90'); P(ctx, t, SABIO, 960, 780, 0.85, { mood: 'neutral', habla: true, manoI: [-200, -360], manoD: [200, -360], mira: [0, 0.2] });
    multitud(ctx, t, 100, 760, 1000, 5, 0.55, 1); multitud(ctx, t, 1160, 1820, 1000, 5, 0.55, 4); multitud(ctx, t, -40, 1960, 1120, 10, 0.75, 2);
    pop(ctx, F(a, 0.3, 0.5), 1400, 330, () => { tarjeta(ctx, 0, 0, 420, 240, '#fbf6ea', 0.04); ctx.fillStyle = '#c8c0b0'; for (let i = 0; i < 4; i++) ctx.fillRect(-160, -60 + i * 40, 320 - (i % 2) * 60, 16); plano(ctx, 'FROM MEMORY', 0, 100, 34, '#8a6a4a'); });
    etiqueta(ctx, t, 0.6, 'THE LAWSPEAKER', 600, 330, 60); }),
  59: (ctx, a) => escena(ctx, a, { nubes: [[300, 160, 0.5]] }, () => { const t = a.t; const k = F(a, 0.45, 0.75);
    P(ctx, t, ADU, 960, 1000, 1.0, { mood: 'enfado', habla: k <= 0, mira: [0, 0.2], manoD: [220, -330], manoI: [-180, -260] }); bocadillo(ctx, t, 0.2, 1100, 380, 'HE TOOK IT!', 50);
    multitud(ctx, t, -40, 1960, 1130, 10, 0.75, 3, (i) => ({ manoD: k > (i % 5) * 0.15 && i % 3 ? [140, -460] : undefined, mira: [0, -0.3] }));
    const n = Math.round(lerp(0, 7, k)); if (k > 0) { tarjeta(ctx, 1600, 330, 300, 220, '#fbf6ea', 0.04); plano(ctx, 'VOTES', 1600, 260, 40); plano(ctx, String(n), 1600, 360, 100, '#3a8a3a'); } }),
  60: (ctx, a) => dato(ctx, a, () => { const t = a.t; mapa(ctx, t, 960, 560, 1300, 760, [[0, 0, 480, 300, 0.1], [-420, -260, 120, 60], [400, 280, 160, 60]], [-120, 60], F(a, 0.2, 0.5));
    etiqueta(ctx, t, 0.8, 'ICELAND · THE ALTHING · 930', 960, 120, 66); etiqueta(ctx, t, a.d * 0.65, 'ONE OF THE OLDEST PARLIAMENTS', 960, 910, 56, '#ffffff'); }),
  61: (ctx, a) => dato(ctx, a, () => { const t = a.t; rr(ctx, 200, 560, 1520, 30, 15); volumen(ctx, '#8a5a32', 200, 560, 1520, 30, 4);
    pop(ctx, F(a, 0.1, 0.25), 420, 575, () => { ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); volumen(ctx, '#5a9a4a', -40, -40, 80, 80, 4); plano(ctx, '930', 0, 90, 60); plano(ctx, 'VIKING ASSEMBLY', 0, -110, 40, '#3a7a3a'); });
    const k = F(a, 0.3, 0.7); ctx.save(); ctx.strokeStyle = '#e8a040'; ctx.lineWidth = 12; ctx.setLineDash([20, 14]); ctx.beginPath(); ctx.moveTo(470, 575); ctx.lineTo(lerp(470, 1460, k), 575); ctx.stroke(); ctx.restore();
    pop(ctx, F(a, 0.7, 0.85), 1500, 575, () => { ctx.beginPath(); ctx.arc(0, 0, 40, 0, 7); volumen(ctx, '#8a8a90', -40, -40, 80, 80, 4); plano(ctx, 'MUCH LATER', 0, 90, 50); plano(ctx, 'MOST OF EUROPE', 0, -110, 40, '#6a6a70'); });
    tit(ctx, t, 0.1, 'LAWS BY ASSEMBLY', 960, 200, 86); }),
  62: (ctx, a) => escena(ctx, a, { casas: [[1700, 0.5]] }, () => { const t = a.t; const u = U(a); const k = ease(F(a, 0.1, 0.45));
    P(ctx, t, ADU, 660, 1010, 1.0, { mood: 'feliz', mira: [0.6, 0], manoD: [lerp(120, 260, k), -280] }); P(ctx, t, VECINO, 1260, 1010, 1.0, { mood: k > 0.8 ? 'feliz' : 'enfado', mira: [-0.6, 0], manoI: [-220, -280] });
    for (let i = 0; i < 4; i++) moneda(ctx, t, lerp(660 + 260, 1260 - 220, k) + i * 10, 1010 - 280 - i * 18, 0.25); if (u > 0.55) { corazon(ctx, 960, 420, 0.5); etiqueta(ctx, t, a.d * 0.55, 'FINE PAID · FEUD OVER', 960, 150, 66); } else etiqueta(ctx, t, 0.2, 'PAY A FINE', 960, 150, 66); }),
  63: (ctx, a) => escena(ctx, a, { hora: 'invierno', nieve: 1.2, rachas: 1.6, bosque: true, casas: [[1500, 0.6]] }, () => { const t = a.t;
    ojos(ctx, t, 260, 820, 2); P(ctx, t, { ...VECINO, ropa: '#5a5a5a' }, 900, 1010, 0.9, { mood: 'triste', anda: t * 4, lado: 1, aplasta: 0.2, manoI: [-60, -230], manoD: [60, -230] }); vaho(ctx, t, 960, 640, 1);
    ctx.save(); ctx.translate(1500, 940); rr(ctx, -40, -120 * 0.6, 80, 120 * 0.6, 8); ctx.restore(); signo(ctx, t, a.d * 0.5, 1500, 600, '✗', '#ff5a4a'); sello(ctx, t, 0.4, 'OUTLAW', 960, 230, 120); }),
  64: (ctx, a) => dato(ctx, a, () => { const t = a.t; ctx.save(); ctx.translate(560, 820); rr(ctx, -16, -460, 32, 460, 8); volumen(ctx, '#b08a40', -16, -460, 32, 460, 3); ctx.restore(); balanza(ctx, t, 560, 820, 1.6, 0);
    tarjeta(ctx, 1320, 520, 720, 520, '#fbf6ea', 0.02); plano(ctx, 'SURPRISINGLY', 1320, 380, 70); plano(ctx, 'FAIR', 1320, 490, 120, '#3a8a3a'); pop(ctx, F(a, 0.5, 0.7), 1320, 660, () => plano(ctx, '+ RIGHTS FOR WOMEN', 0, 0, 56, '#c8423a')); }),
  65: (ctx, a) => dato(ctx, a, () => { const t = a.t;
    icono(ctx, t, 420, 520, F(a, 0.1, 0.25), () => { P(ctx, t, ESPOSA, 0, 70, 0.3, { mood: 'feliz' }); ctx.beginPath(); ctx.ellipse(0, 72, 120, 14, 0, 0, 7); ctx.fillStyle = '#7aae58'; ctx.fill(); }, 'OWN LAND');
    icono(ctx, t, 960, 520, F(a, 0.3, 0.45), () => { P(ctx, t, ESPOSA, -50, 70, 0.3, { mood: 'feliz', manoD: [140, -200] }); oveja(ctx, t, 70, 70, 0.3); }, 'RUN THE FARM', '#e8f4d8', 0.03);
    icono(ctx, t, 1500, 520, F(a, 0.5, 0.65), () => { for (const k of [-1, 1]) { ctx.save(); ctx.translate(k * (40 + 20 * F(a, 0.65, 0.8)), -20); ctx.beginPath(); ctx.arc(0, 0, 50, 0, 7); ctx.strokeStyle = '#e8c040'; ctx.lineWidth = 14; ctx.stroke(); ctx.restore(); } }, 'DIVORCE', '#ffe0e8', -0.03);
    etiqueta(ctx, t, 0.2, 'A VIKING WOMAN COULD…', 960, 160, 72); }),
  66: (ctx, a) => escena(ctx, a, { nubes: [[1400, 160, 0.5]] }, () => { const t = a.t;
    multitud(ctx, t, -40, 1960, 940, 9, 0.45, 5);
    P(ctx, t, ADU, 760, 1040, 1.05, { mood: 'feliz', mira: [0.6, 0] }); P(ctx, t, ESPOSA, 1160, 1040, 1.05, { mood: 'feliz', boca: 'sonrisa', mira: [-0.4, 0], manoI: [-100, -160] });
    llaves(ctx, t, 1160 + 70, 1040 - 170, 0.6, F(a, 0.3, 1)); rodea(ctx, 1230, 940, 100, 110, F(a, 0.35, 0.55)); etiqueta(ctx, t, a.d * 0.5, 'THE KEYS TO THE FARM', 1460, 480, 54); }),
});

// ===================== CAP 7 · OLD AGE AND THE TWIST =====================
Object.assign(A, {
  67: (ctx, a) => escena(ctx, a, { hora: 'atardecer', casas: [[1650, 0.55]] }, () => { const t = a.t;
    P(ctx, t, OLD, 560, 1010, 1.0, { mood: 'feliz', aplasta: 0.15, incl: 0.08, manoD: [140, -50], sostieneD: (c) => { rr(c, -10, -20, 20, 300, 8); volumen(c, '#6b4a2e', -10, -20, 20, 300, 2); }, manoI: [-80, -120] });
    for (let i = 0; i < 3; i++) oveja(ctx, t, 1100 + i * 170 + Math.sin(t + i) * 10, 1000, 0.42, -1, t * 5 + i); P(ctx, t, { ...KID, hairCol: '#e8c070' }, 1700, 1010, 0.62, { mood: 'feliz', anda: t * 6, lado: -1 });
    etiqueta(ctx, t, 0.3, 'YEARS PASS', 960, 150, 80); }),
  68: (ctx, a) => dato(ctx, a, () => { const t = a.t; barra(ctx, 300, 560, 1320, 80, ease(F(a, 0.1, 0.6)) * 0.6, '#5a9a4a', '#e8a040');
    ['0', '20', '40', '60', '80', '100'].forEach((n, i) => plano(ctx, n, 300 + i * 264, 690, 44, '#6a4a2a'));
    pop(ctx, F(a, 0.55, 0.7), 1092, 450, () => { tarjeta(ctx, 0, 0, 320, 140, '#ffd93d', -0.03, null); plano(ctx, '50–60', 0, 4, 90); });
    P(ctx, t, OLD, 1500, 1060, 0.7, { mood: 'feliz' }); etiqueta(ctx, t, 0.2, 'IF YOU SURVIVE…', 700, 260, 72); }),
  69: (ctx, a) => dato(ctx, a, () => { const t = a.t; ctx.save(); rr(ctx, 240, 300, 1440, 560, 60); volumen(ctx, '#6a5a3e', 240, 300, 1440, 560, 6); ctx.restore();
    const it = [(x, y) => peine(ctx, x, y, 0.8, 0.1), (x, y) => { ctx.save(); ctx.translate(x, y + 120); hacha(1.4, 0.9)(ctx); ctx.restore(); }, (x, y) => { ctx.save(); ctx.translate(x - 60, y + 30); espadaJ(1.5, 0.6, '#c8ccd4')(ctx); ctx.restore(); }, (x, y) => { ctx.beginPath(); ctx.arc(x, y, 70, 0.2, 2.9); ctx.strokeStyle = '#e8c040'; ctx.lineWidth = 16; ctx.stroke(); ctx.beginPath(); ctx.arc(x, y + 66, 22, 0, 7); volumen(ctx, '#c8423a', x - 22, y + 44, 44, 44, 3); }];
    ['COMB', 'TOOLS', 'KNIFE', 'JEWELRY'].forEach((n, i) => { const k = F(a, 0.1 + i * 0.15, 0.25 + i * 0.15); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; it[i](440 + i * 350, 560 - (1 - ease(k)) * 200); plano(ctx, n, 440 + i * 350, 760, 44, '#ffffff'); ctx.restore(); });
    etiqueta(ctx, t, 0.2, 'BURIED WITH YOUR THINGS', 960, 170, 72); }),
  70: (ctx, a) => escena(ctx, a, { hora: 'invierno', nieve: 0.6, viento: 0.3, z0: 1.0, z1: 1.06 }, () => { const t = a.t; tumulo(ctx, 960, 960, 1.1, ease(F(a, 0, 0.9)));
    piedra(ctx, 960, 760, 90, 160, '#9a9aa2'); etiqueta(ctx, t, a.d * 0.5, 'QUIET', 960, 160, 80, '#ffffff', '#2a2230'); }),
  71: (ctx, a) => escena(ctx, a, { hora: 'dia', casas: [[1650, 0.5]], z0: 1.0, z1: 1.08, fx: 800, temblor: U(a) > 0.6 && U(a) < 0.7 ? 6 : 0 }, () => { const t = a.t; const u = U(a);
    ctx.beginPath(); ctx.ellipse(820, 1010, 260, 50, 0, 0, 7); ctx.fillStyle = '#6a4a2a'; ctx.fill();
    const cav = Math.sin(t * 5) > 0; P(ctx, t, OBRERO, 600, 1010, 1.0, { mood: u > 0.6 ? 'sorpresa' : 'esfuerzo', mira: [0.6, 0.4], manoD: [220, cav ? -120 : -300], manoI: [140, cav ? -160 : -340], sostieneD: (c) => { c.save(); c.rotate(cav ? 0.8 : 0.2); rr(c, -8, -40, 16, 240, 6); volumen(c, '#8a5a32', -8, -40, 16, 240, 2); c.beginPath(); c.moveTo(-36, 200); c.lineTo(36, 200); c.lineTo(28, 280); c.lineTo(-28, 280); c.closePath(); volumen(c, '#8d95a3', -36, 200, 72, 80, 3); c.restore(); } });
    P(ctx, t, { ...OBRERO, hairCol: '#a06a3a', ropa: '#7a6a4a' }, 1150, 1010, 0.95, { mood: u > 0.6 ? 'sorpresa' : 'neutral', mira: [-0.6, 0.4] });
    if (u > 0.62) { impacto(ctx, t, 860, 990, F(a, 0.62, 0.8), 120, '#ffd93d'); bocadillo(ctx, t, a.d * 0.62, 900, 560, 'CLANK!', 60); }
    etiqueta(ctx, t, 0.2, '1943 · GJERMUNDBU, NORWAY', 960, 150, 66); }),
  72: (ctx, a) => dato(ctx, a, () => { const t = a.t; ctx.save(); rr(ctx, 760, 760, 400, 220, 10); volumen(ctx, '#3a3a44', 760, 760, 400, 220, 5); ctx.restore(); const k = ease(F(a, 0, 0.4));
    cascoH(ctx, t, 960, 760 - 20 * Math.sin(t * 1.5), 1.6 * k + 0.01, false); brillos(ctx, t, 960, 560, 300);
    tachon(ctx, 1520, 380, 0, 0); pop(ctx, F(a, 0.45, 0.6), 1520, 380, () => { texto(ctx, 'NO HORNS', 0, 0, 90, '#5ec46a'); });
    etiqueta(ctx, t, a.d * 0.65, 'ROUND · IRON', 400, 380, 64); etiqueta(ctx, t, a.d * 0.8, 'THE ONLY NEARLY COMPLETE ONE', 960, 960, 54, '#ffffff'); }, '#1a2032', '#2a3448'),
  73: (ctx, a) => { const t = a.t; const c = cam(a, 1.0, 1.08, 960, 600); const k = ease(F(a, 0.2, 0.7));
    capa(ctx, c, 0.5, () => { ctx.fillStyle = '#2a1018'; ctx.fillRect(-300, -300, AW + 600, AH + 600); const g = ctx.createRadialGradient(960, 600, 40, 960, 600, 700); g.addColorStop(0, 'rgba(255,240,200,0.5)'); g.addColorStop(1, 'rgba(255,240,200,0)'); ctx.fillStyle = g; ctx.fillRect(-300, -300, AW + 600, AH + 600); });
    capa(ctx, c, 1, () => { rr(ctx, -200, 900, AW + 400, 300, 0); volumen(ctx, '#7a4a2a', -200, 900, AW + 400, 300, 5);
      P(ctx, t, CANTANTE, 960, 920, 1.1, { mood: 'feliz', boca: 'grito', mira: [0, -0.2], manoI: [-200, -420], manoD: [200, -380] }); cascoH(ctx, t, 960, 920 - 380 * 1.1 - 30, 0.82, true);
      for (const s of [-1, 1]) { ctx.save(); ctx.beginPath(); const x0 = s < 0 ? -200 : AW + 200, x1 = s < 0 ? lerp(960, 120, k) : lerp(960, 1800, k); ctx.moveTo(x0, -100); ctx.lineTo(x1, -100); ctx.quadraticCurveTo(x1 - s * 80, 500, x1 + s * 20, 1100); ctx.lineTo(x0, 1100); ctx.closePath(); volumen(ctx, '#a8202e', Math.min(x0, x1), -100, Math.abs(x1 - x0), 1200, 6); ctx.strokeStyle = 'rgba(60,0,10,0.35)'; ctx.lineWidth = 8; for (let i = 1; i < 5; i++) { const xx = lerp(x0, x1, i / 5); ctx.beginPath(); ctx.moveTo(xx, -100); ctx.lineTo(xx + s * 10, 1100); ctx.stroke(); } ctx.restore(); } });
    rr(ctx, -50, -50, AW + 100, 120, 0); ctx.fillStyle = '#7a1018'; ctx.fill(); etiqueta(ctx, t, a.d * 0.55, '1876 · AN OPERA ON STAGE', 960, 170, 64); vineta(ctx, 0.5); },
  74: (ctx, a) => { const t = a.t; const c = cam(a, 1.0, 1.06, 960, 600); const k = ease(F(a, 0.15, 0.45));
    capa(ctx, c, 0.5, () => { ctx.fillStyle = '#3a2a30'; ctx.fillRect(-300, -300, AW + 600, AH + 600); for (let i = 0; i < 4; i++) { rr(ctx, 1300 + i * 120, 300, 80, 300, 30); volumen(ctx, ['#a8202e', '#3a5a8a', '#e8c040', '#5a8a5a'][i], 1300 + i * 120, 300, 80, 300, 3); } });
    capa(ctx, c, 1, () => { sueloG(ctx, c, '#6a4a3a', '#4a3028', 960);
      P(ctx, t, CANTANTE, 760, 1020, 1.1, { mood: k > 0.8 ? 'feliz' : 'neutral', mira: [0.5, -0.2] }); const hy = 1020 - 380 * 1.1; cascoH(ctx, t, 760, hy - 30, 0.82, false); if (k > 0) { ctx.save(); ctx.globalAlpha = k; cuernos(ctx, 760, hy + 60 - (1 - k) * 80, 0.82); ctx.restore(); }
      P(ctx, t, { skin: '#e8bc96', hair: 'corto', hairCol: '#2a1e18', ropa: '#4a4a5a', pants: '#2a2a3a', shoes: '#1a1a1a', gafas: true }, 1240, 1020, 1.0, { mood: 'feliz', habla: true, mira: [-0.6, -0.2], manoI: [-220, -400] }); });
    bocadillo(ctx, t, a.d * 0.5, 1260, 420, 'DRAMATIC!', 54); etiqueta(ctx, t, a.d * 0.7, 'THE IMAGE STUCK', 960, 150, 74); vineta(ctx, 0.4); },
  75: (ctx, a) => escena(ctx, a, { hora: 'atardecer', casas: [[300, 0.5]], barco: [1500, 0.25, 0] }, () => { const t = a.t; const k = F(a, 0.25, 0.5);
    P(ctx, t, { ...ADU, casco: 'hierro' }, 760, 1010, 1.1, { mood: 'enfado', mira: [0.6, -0.3], manoI: [-170, -330], manoD: [170, -330] });
    pop(ctx, k, 1300, 420, () => { tarjeta(ctx, 0, 0, 440, 440, '#fbf6ea', 0.04); P(ctx, t, { ...ADU, ropa: '#8a3a2e' }, 0, 200, 0.45, { mood: 'feliz', boca: 'grito' }); cuernos(ctx, 0, 200 - 380 * 0.45 + 30, 0.45); plano(ctx, 'HOW YOU’RE REMEMBERED', 0, -170, 30); });
    signo(ctx, t, a.d * 0.6, 900, 380, '?!', '#ffd93d'); }),
  76: (ctx, a) => dato(ctx, a, () => { const t = a.t; ['HORNED HELMETS', 'CONSTANT WAR', 'JUST RAIDERS', 'FILTHY', 'NO LAWS'].forEach((m, i) => { const k = F(a, 0.05 + i * 0.1, 0.18 + i * 0.1); pop(ctx, k, 320 + i * 320, 480 + (i % 2) * 60, () => { tarjeta(ctx, 0, 0, 280, 300, ['#fff3c4', '#d8f0ff', '#ffe0e8', '#e8f4d8', '#efe0ff'][i], (i - 2) * 0.03); plano(ctx, m, 0, -20, 34); plano(ctx, '?', 0, 70, 80, '#e8503a'); }); });
    etiqueta(ctx, t, a.d * 0.6, 'WHICH ONE SURPRISED YOU?', 960, 160, 70); etiqueta(ctx, t, a.d * 0.75, 'TELL US IN THE COMMENTS', 960, 900, 64, '#ffffff'); }),
  77: (ctx, a) => dato(ctx, a, () => { const t = a.t; relojArena(ctx, t, 560, 560, 1.4, (t * 0.2) % 1);
    P(ctx, t, { ...OLD, barbaLarga: true, hairCol: '#f4f4f4', barba: '#f4f4f4' }, 1300, 1000, 1.0, { mood: 'feliz', boca: 'sonrisa', manoD: [120, -60], sostieneD: (c) => { rr(c, -10, -20, 20, 300, 8); volumen(c, '#6b4a2e', -10, -20, 20, 300, 2); } });
    pop(ctx, F(a, 0.3, 0.5), 1300, 330, () => texto(ctx, '1,000 YEARS?', 0, 0, 90, '#ffd93d')); etiqueta(ctx, t, 0.2, 'NEXT VIDEO', 560, 160, 70); }, '#1a2240', '#2a3460'),
});

// ---------- portada (miniatura) ----------
const PT = (ctx, s, x, y, size, col, rot = -0.04) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Anton`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#0d0a14'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
const PTAG = (ctx, s, x, y, size = 96) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.font = `${size}px Anton`; const w = ctx.measureText(s).width + 80; rr(ctx, 0, 0, w, size * 1.4, size * 0.7); ctx.fillStyle = '#e8132b'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#0d0a14'; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(s, 40, size * 0.72); ctx.restore(); };
const PGLOW = (ctx, fn, col = 'rgba(255,255,255,0.95)', blur = 45) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur; fn(); ctx.restore(); fn(); };
const PIZQ = (ctx, w = 980, col = '12,8,24') => { const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, `rgba(${col},0.9)`); g.addColorStop(0.7, `rgba(${col},0.5)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, w, AH); };
function cascoCuernos(ctx, x, y, s = 1, rot = 0) { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s);
  for (const k of [-1, 1]) { ctx.beginPath(); ctx.moveTo(k * 90, -40); ctx.quadraticCurveTo(k * 210, -60, k * 220, -230); ctx.quadraticCurveTo(k * 170, -110, k * 70, -90); ctx.closePath(); volumen(ctx, '#f4ead2', k > 0 ? 70 : -220, -230, 150, 190, 4); }
  ctx.beginPath(); ctx.moveTo(-130, 0); ctx.quadraticCurveTo(-130, -150, 0, -156); ctx.quadraticCurveTo(130, -150, 130, 0); ctx.closePath(); volumen(ctx, '#b8bec8', -130, -156, 260, 156, 5);
  rr(ctx, -136, -16, 272, 30, 10); volumen(ctx, '#c9a24a', -136, -16, 272, 30, 4); ctx.restore(); }
// etiqueta de neón estilo "What If": caja oscura con borde brillante y colita hacia lo que señala
const NEON = (ctx, s, x, y, size, col, cola = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.03); ctx.font = `${size}px Anton`; const w = ctx.measureText(s).width + size * 0.9, h = size * 1.45;
  ctx.beginPath(); rr(ctx, -w / 2, -h / 2, w, h, size * 0.35); if (cola) { ctx.moveTo(cola - 30, h / 2); ctx.lineTo(cola, h / 2 + 55); ctx.lineTo(cola + 30, h / 2); }
  ctx.fillStyle = 'rgba(14,10,24,0.82)'; ctx.fill(); ctx.shadowColor = col; ctx.shadowBlur = 40; ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); ctx.stroke(); ctx.shadowBlur = 0; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, size * 0.06); ctx.shadowBlur = 0; ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.strokeText(s, 0, size * 0.06); ctx.restore(); };
const ALERTA = (ctx, x, y, s = 1, col = '#ffd93d') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; for (const [a, l] of [[-2.2, 70], [-1.6, 90], [-1.0, 70]]) { ctx.beginPath(); ctx.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); ctx.lineTo(Math.cos(a) * (40 + l), Math.sin(a) * (40 + l)); ctx.stroke(); } ctx.restore(); };
export function portada(ctx) { const a = { t: 1.2, d: 4, params: {} }; const c = cam(a, 1, 1); const t = 1.2;
  fiordo(ctx, a, c, { hora: 'tormenta' });
  tinte(ctx, '#0a1830', 0.3);
  rayo(ctx, t, 760, -20, 640, 420, 1, 3);
  // el drakkar inclinado subiendo una ola gigante
  // ola gigante que se levanta por encima del barco
  ctx.save(); ctx.beginPath(); ctx.moveTo(300, 1100); ctx.bezierCurveTo(700, 1000, 1000, 600, 1150, 260); ctx.bezierCurveTo(1230, 120, 1420, 110, 1480, 220); ctx.bezierCurveTo(1400, 180, 1330, 230, 1340, 320); ctx.bezierCurveTo(1360, 600, 1700, 900, 2000, 1000); ctx.lineTo(2000, 1100); ctx.closePath();
  const gw = ctx.createLinearGradient(0, 200, 0, 1080); gw.addColorStop(0, '#3fa3c8'); gw.addColorStop(0.5, '#1d6a8e'); gw.addColorStop(1, '#0c3550'); ctx.fillStyle = gw; ctx.shadowColor = 'rgba(0,0,0,0.5)'; ctx.shadowBlur = 30; ctx.fill(); ctx.shadowBlur = 0; ctx.lineWidth = 8; ctx.strokeStyle = '#0d1a24'; ctx.stroke();
  ctx.beginPath(); ctx.moveTo(1150, 260); ctx.bezierCurveTo(1230, 120, 1420, 110, 1480, 220); ctx.bezierCurveTo(1400, 180, 1330, 230, 1340, 320); ctx.bezierCurveTo(1300, 250, 1220, 240, 1150, 260); ctx.fillStyle = '#eaf6ff'; ctx.fill(); ctx.stroke(); ctx.restore();
  drakkar(ctx, t, 820, 900, 0.62, { vela: 1, remos: 1, rot: -0.38 });
  olas(ctx, t, 960, 'rgba(20,64,96,0.97)', 50, 3); salpica(ctx, 980, 880, 0.35, '#e4f2ff', 14, 240);
  // tú, con 16 años, achicando agua muerto de miedo
  const TU = { ...YOU, ropa: '#6e5a3c', pieles: true };
  PGLOW(ctx, () => P(ctx, t, TU, 1560, 1330, 1.85, { mood: 'miedo', manoI: [-190, -340], manoD: [180, -330], mira: [-0.5, -0.4] }));
  ALERTA(ctx, 1560, 440, 1.1);
  PT(ctx, 'BORN A', 60, 280, 220, '#ffffff'); PT(ctx, 'VIKING?', 60, 520, 250, '#ffd93d');
  NEON(ctx, 'AGE 16', 1600, 200, 100, '#ff2a4a', -40);
  vineta(ctx, 0.45); }

// ---------- planos nuevos (rehecho: el doble de escenas, más interacción con el entorno) ----------
// N[i] = plano nuevo que acompaña al plano viejo i (el texto del beat i se parte en dos).
export const N = {};
const gotas = (ctx, t, x, y, n = 5, col = '#7ab8e8', alto = 120) => { for (let i = 0; i < n; i++) { const k = (t * 1.6 + i / n) % 1; ctx.save(); ctx.globalAlpha = 1 - k * 0.6; ctx.beginPath(); ctx.ellipse(x + (hash(i + 3) - 0.5) * 80, y + k * alto, 9, 13, 0, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.restore(); } };
const salpC = (ctx, t, x, y, col = '#e4f2ff', n = 9, r = 160, vel = 1.5) => salpica(ctx, x, y, (t * vel) % 1 * 0.9 + 0.05, col, n, r);
const lomaY = (x) => { const u = clamp((x + 100) / 2120); return (1 - u) * (1 - u) * 1040 + 2 * u * (1 - u) * 820 + u * u * 560; };
const loma = (ctx, c1 = '#8fbf6a') => { ctx.beginPath(); ctx.moveTo(-100, 1300); ctx.lineTo(-100, 1040); ctx.quadraticCurveTo(960, 820, 2020, 560); ctx.lineTo(2020, 1300); ctx.closePath(); volumen(ctx, c1, -100, 560, 2120, 740, 5); };
const cuchillo = (rot = 0) => (c) => { c.save(); c.rotate(rot); rr(c, -8, -10, 16, 60, 6); volumen(c, '#6b4a2e', -8, -10, 16, 60, 2); c.beginPath(); c.moveTo(-8, -10); c.lineTo(8, -10); c.lineTo(2, -90); c.closePath(); volumen(c, '#d0d4dc', -8, -90, 16, 80, 2); c.restore(); };
const rastrillo = (rot = 0, s = 1) => (c) => { c.save(); c.rotate(rot); c.scale(s, s); rr(c, -7, -260, 14, 320, 7); volumen(c, '#8a5a32', -7, -260, 14, 320, 2); rr(c, -70, -284, 140, 22, 8); volumen(c, '#6b4a2e', -70, -284, 140, 22, 2); c.fillStyle = '#6b4a2e'; for (let i = 0; i < 6; i++) c.fillRect(-64 + i * 25, -266, 8, 36); c.restore(); };
const remo = (rot = 0, s = 1) => (c) => { c.save(); c.rotate(rot); c.scale(s, s); rr(c, -8, -300, 16, 420, 8); volumen(c, '#8a5a32', -8, -300, 16, 420, 2); c.beginPath(); c.ellipse(0, 150, 26, 70, 0, 0, 7); volumen(c, '#a06a3a', -26, 80, 52, 140, 2); c.restore(); };
function lobo(ctx, t, x, y, s = 1, k = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); piedra(ctx, 0, 60, 420, 120, '#5a5560'); ctx.fillStyle = '#2a2633';
  ctx.beginPath(); ctx.moveTo(-150, 0); ctx.quadraticCurveTo(-160, -120, -40, -130); ctx.lineTo(60, -150); ctx.lineTo(90, -260); ctx.lineTo(110, -200); ctx.lineTo(150, -300); ctx.lineTo(160, -210); ctx.quadraticCurveTo(190, -150, 120, -80); ctx.lineTo(110, 0); ctx.lineTo(80, 0); ctx.lineTo(70, -70); ctx.lineTo(-90, -70); ctx.lineTo(-100, 0); ctx.lineTo(-130, 0); ctx.closePath(); ctx.fill();
  ctx.beginPath(); ctx.moveTo(-150, -60); ctx.quadraticCurveTo(-260, -40, -240, -140); ctx.quadraticCurveTo(-200, -80, -150, -100); ctx.fill();
  if (k > 0) for (let i = 0; i < 3; i++) { const kk = (t * 0.8 + i / 3) % 1; ctx.save(); ctx.globalAlpha = (1 - kk) * k; ctx.strokeStyle = '#f4ece0'; ctx.lineWidth = 8; ctx.lineCap = 'round'; ctx.beginPath(); ctx.arc(170, -300, 40 + kk * 120, -1.6, -0.6); ctx.stroke(); ctx.restore(); }
  ctx.restore(); }
// cubierta del barco vista de cerca (tablas + borda con escudos)
const cubierta = (ctx, t, y = 900, esc = true) => { rr(ctx, -200, y, 2320, 400, 20); volumen(ctx, '#8a5a32', -200, y, 2320, 400, 6); ctx.strokeStyle = 'rgba(40,20,10,0.35)'; ctx.lineWidth = 4; for (let i = 1; i < 5; i++) { ctx.beginPath(); ctx.moveTo(-200, y + i * 40); ctx.lineTo(2120, y + i * 40); ctx.stroke(); }
  if (esc) for (let i = 0; i < 11; i++) escudo(ctx, -40 + i * 200, y + 20, 70, ['#c8423a', '#e8c040', '#3a6fd6', '#f4ece0'][i % 4], '#2a2230'); };

N[2] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const sh = Math.sin(t * 18) * 0.05 * (U(a) > 0.4 ? 1 : 0.3); const tapa = -ease(F(a, 0.72, 0.86)) * 90;
  pop(ctx, F(a, 0.05, 0.3), 1060, 660, () => { ctx.rotate(sh); rr(ctx, -260, -200, 520, 340, 24); volumen(ctx, '#c8423a', -260, -200, 520, 340, 6); rr(ctx, -40, -200, 80, 340, 8); volumen(ctx, '#ffd93d', -40, -200, 80, 340, 3); rr(ctx, -290, -270 + tapa, 580, 90, 20); volumen(ctx, '#d8524a', -290, -270 + tapa, 580, 90, 5); texto(ctx, '?', 0, -20, 200, '#ffffff'); });
  P(ctx, t, ADU, 420, 1090, 1.0, { mood: U(a) > 0.72 ? 'sorpresa' : 'feliz', mira: [0.7, -0.1], manoD: [220, -300], manoI: [-60, -200] });
  etiqueta(ctx, t, 0.3, 'THE FINAL TWIST', 1060, 170, 84); if (U(a) > 0.75) brillos(ctx, t, 1060, 380, 220); });
N[3] = (ctx, a) => escena(ctx, a, { hora: 'alba', casas: [[1500, 0.55]], barco: [200, 0.2, 40], z0: 1.0, z1: 1.08 }, () => { const t = a.t; const k = ease(F(a, 0.05, 0.65)); const yr = Math.round(lerp(2026, 850, k));
  oveja(ctx, t, 1200, 980, 0.32, -1); P(ctx, t, PADRE, lerp(500, 820, U(a)), 1030, 0.7, { mood: 'esfuerzo', anda: t * 7, lado: 1, sostieneD: fardoF(0.5), manoD: [60, -300], manoI: [-60, -300] });
  ctx.save(); ctx.translate(960, 380); tarjeta(ctx, 0, 0, 640, 300, '#fbf6ea', -0.02); texto(ctx, String(yr), 0, 0, 190, '#2a2230'); plano(ctx, 'AD', 250, 105, 50, '#a85a2a'); ctx.restore();
  etiqueta(ctx, t, 0.9, 'NORWAY', 960, 600, 64); });
N[4] = (ctx, a) => interior(ctx, a, {}, () => { const t = a.t; const k = F(a, 0.3, 0.6);
  ctx.save(); ctx.translate(960, lerp(250, 560, ease(k))); ctx.rotate(k * 0.4); ctx.strokeStyle = '#8a5a32'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-300, 0); ctx.quadraticCurveTo(0, 80, 300, 0); ctx.stroke(); for (let i = 0; i < 7; i++) { const x = -270 + i * 90, y = 38 * Math.sin(i / 6 * Math.PI); ctx.beginPath(); ctx.moveTo(x - 30, y); ctx.lineTo(x + 30, y); ctx.lineTo(x, y + 70); ctx.closePath(); ctx.fillStyle = ['#e8503a', '#ffd93d', '#3a6fd6'][i % 3]; ctx.fill(); } ctx.restore();
  P(ctx, t, PADRE, 520, 1070, 1.0, { mood: 'aburrido', mira: [0.6, 0], sostieneD: hacha(-0.3, 0.8), manoD: [150, -230], manoI: [-120, -200] });
  P(ctx, t, MADRE, 1400, 1070, 1.0, { mood: 'neutral', mira: [-0.6, 0.3], sostieneI: bebe(0.8), manoI: [-40, -260], manoD: [60, -250] });
  tachon(ctx, 960, 470, 600, F(a, 0.6, 0.8)); etiqueta(ctx, t, 0.3, 'NO PARTY', 960, 160, 84); });
N[5] = (ctx, a) => escena(ctx, a, { z0: 1.06, z1: 1.14, fx: 900, fy: 700, sinOrilla: true }, () => { const t = a.t, u = U(a);
  loma(ctx); for (const [x, s] of [[1450, 0.42], [1720, 0.38]]) oveja(ctx, t, x, lomaY(x), s, 1);
  const x = lerp(560, 880, u), y = lomaY(x); const pat = Math.sin(t * 14);
  P(ctx, t, KID, x, y, 0.8, { mood: 'esfuerzo', anda: t * 8, incl: 0.14, mira: [0.3, 0.3], sostieneD: (c) => { c.save(); c.rotate(pat * 0.18); oveja(c, t, 40, 90, 0.42, 1, t * 22); c.restore(); }, manoD: [90, -230], manoI: [-60, -190] });
  etiqueta(ctx, t, 0.4, 'STUBBORN LAMB', 1150, 230, 72); bocadillo(ctx, t, 0.8, x + 300, y - 500, 'BAA!', 54); });
N[6] = (ctx, a) => escena(ctx, a, { z0: 1.15, z1: 1.25, fx: 960, fy: 820, casas: [[1650, 0.5]] }, () => { const t = a.t; const tb = Math.sin(t * 40) * 4; const k = F(a, 0.1, 1);
  ctx.beginPath(); ctx.ellipse(960, 1040, 120 + k * 180, 22 + k * 20, 0, 0, 7); ctx.fillStyle = 'rgba(90,150,210,0.75)'; ctx.fill();
  P(ctx, t, KID, 960 + tb, 1035, 0.95, { mood: 'esfuerzo', mira: [0, 0.5], manoI: [-80, -180], manoD: [80, -180], sostieneD: (c) => { c.save(); c.translate(-80, 20); cubo(1, Math.sin(t * 7) * 0.14)(c); c.restore(); } });
  gotas(ctx, t, 950, 940, 6, '#7ab8e8', 100); salpC(ctx, t, 960, 1040, '#cfe6ff', 8, 120, 2);
  etiqueta(ctx, t, 0.3, 'TRIP #14', 420, 200, 80); bocadillo(ctx, t, 0.9, 1400, 420, 'SPLOSH!', 60); });
N[7] = (ctx, a) => { const u = U(a); escena(ctx, a, { casas: [[1650, 0.55]], z0: 1.0, z1: 1.05 }, () => { const t = a.t;
  const an = Math.PI * (0.95 - u * 0.9); ctx.beginPath(); ctx.arc(960 + Math.cos(an) * 820, 860 - Math.sin(an) * 640, 64, 0, 7); ctx.fillStyle = '#ffd93d'; ctx.fill();
  vaca(ctx, t, 1250, 960, 0.42, -1); P(ctx, t, PADRE, 1430, 985, 0.6, { mood: 'esfuerzo', anda: t * 4, lado: -1, manoI: [-160, -200], manoD: [-140, -180] });
  const hp = 0.4 + u * 0.8; ctx.save(); ctx.translate(480, 1050); ctx.scale(hp, hp); ctx.beginPath(); ctx.moveTo(-200, 0); ctx.quadraticCurveTo(0, -260, 200, 0); ctx.closePath(); volumen(ctx, '#e8c060', -200, -260, 400, 260, 5); ctx.restore();
  const sw = Math.sin(t * 5); P(ctx, t, KID, 820, 1045, 0.85, { mood: 'esfuerzo', incl: sw * 0.06, mira: [-0.6, 0.3], manoI: [-110 + sw * 40, -170], manoD: [-30 + sw * 40, -260], sostieneD: rastrillo(-2.4 + sw * 0.2, 0.9) });
  etiqueta(ctx, t, 0.3, 'CHORES: DAWN TO DUSK', 960, 160, 76); }); tinte(ctx, '#ff8a40', 0.22 * (1 - Math.sin(Math.PI * u))); };
N[8] = (ctx, a) => escena(ctx, a, { casas: [[1550, 0.7]], z0: 1.08, z1: 1.16, fx: 900, fy: 760 }, () => { const t = a.t; const k = F(a, 0.1, 0.8); const cut = Math.sin(t * 9);
  rr(ctx, 560, 960, 170, 90, 20); volumen(ctx, '#8a5a32', 560, 960, 170, 90, 4);
  P(ctx, t, PADRE, 645, 1010, 0.95, { sentado: 1, mood: 'feliz', mira: [0.3, 0.5], manoI: [90, -200], manoD: [170 + cut * 20, -180 + cut * 15], sostieneI: espadaJ(-1.3, 0.3 + 0.25 * k), sostieneD: cuchillo(0.7) });
  for (let i = 0; i < 6; i++) { const kk = (t * 1.2 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - kk; ctx.translate(780 + kk * 140 * (hash(i) - 0.3), 820 + kk * 200); ctx.rotate(kk * 6 + i); rr(ctx, -12, -4, 24, 8, 4); ctx.fillStyle = '#e0b878'; ctx.fill(); ctx.restore(); }
  P(ctx, t, KID, 1080, 1045, 0.75, { mood: 'feliz', salto: Math.abs(Math.sin(t * 6)) * 20, mira: [-0.7, 0.1], manoI: [-140, -300], manoD: [-60, -320] });
  etiqueta(ctx, t, 0.4, 'MADE BY DAD', 960, 160, 80); });
N[9] = (ctx, a) => escena(ctx, a, { casas: [[400, 0.6]], z0: 1.1, z1: 1.18, fx: 1000, fy: 700 }, () => { const t = a.t; const k = ease(F(a, 0.05, 0.5));
  rr(ctx, 1150, 900, 420, 40, 10); volumen(ctx, '#8a5a32', 1150, 900, 420, 40, 4); for (const lx of [1180, 1520]) { rr(ctx, lx, 930, 26, 110, 6); volumen(ctx, '#6b4a2e', lx, 930, 26, 110, 2); }
  barquito(ctx, t, 1380, 880, 0.45, 0.2);
  P(ctx, t, PADRE, 1650, 1040, 0.9, { mood: 'feliz', mira: [-0.7, -0.2], manoI: [-160, -260], sostieneI: cuchillo(0.3) });
  P(ctx, t, KID, 860, 1040, 0.85, { mood: 'feliz', mira: [0.2, -0.6], manoD: [60, lerp(-250, -470, k)], manoI: [-40, lerp(-240, -460, k)], sostieneD: (c) => barquito(c, t, -50, -20, 0.6, Math.sin(t * 2) * 0.1) });
  if (k > 0.9) brillos(ctx, t, 820, 540, 150); etiqueta(ctx, t, 0.5, 'TOY BOATS', 960, 160, 80); });
N[10] = (ctx, a) => escena(ctx, a, { casas: [[1700, 0.5]], nubes: [[400, 180, 0.5]] }, () => { const t = a.t;
  const x1 = 620 + Math.sin(t * 1.5) * 220, x2 = x1 + 280; oveja(ctx, t, x2 + 320, 1010, 0.42, 1, t * 12);
  P(ctx, t, KID, x1, 1040, 0.75, { mood: 'feliz', anda: t * 10, lado: 1, sostieneD: espadaJ(-0.9, 0.5), manoD: [160, -300] });
  P(ctx, t, PRIMO, x2, 1040, 0.72, { mood: 'feliz', anda: t * 10 + 1, salto: Math.abs(Math.sin(t * 5)) * 30, manoI: [-120, -330], manoD: [120, -330] });
  pop(ctx, F(a, 0.15, 0.4), 1500, 330, () => { tarjeta(ctx, 0, 0, 520, 220, '#fbf6ea', 0.04); plano(ctx, 'CONSTANT WAR?', 0, 0, 64, '#2a2230'); }); tachon(ctx, 1500, 330, 460, F(a, 0.45, 0.65));
  sello(ctx, t, a.d * 0.7, 'BUSTED', 1500, 560, 100); });
N[11] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', barco: [1500, 0.18, -20], bosque: true, z0: 1.0, z1: 1.1, fx: 960, fy: 760 }, () => { const t = a.t;
  lobo(ctx, t, 360, 900, 0.6, F(a, 0.2, 0.4));
  P(ctx, t, KID, 960, 1045, 0.85, { mood: 'miedo', mira: [Math.sin(t * 2.5) * 0.8, -0.1], sostieneD: hacha(-0.3, 0.6), manoD: [140, -220] });
  signo(ctx, t, 0.3, 380, 560, '!', '#ff5a4a'); signo(ctx, t, 0.8, 1500, 560, '!', '#ff5a4a');
  etiqueta(ctx, t, 0.4, 'A DANGEROUS WORLD', 960, 160, 80); });
N[12] = (ctx, a) => escena(ctx, a, { sinOrilla: true, z0: 1.0, z1: 1.06 }, () => { const t = a.t;
  piedra(ctx, 1500, 880, 560, 200, '#7a7a84'); P(ctx, t, PRIMO, 1500, 700, 0.75, { mood: 'enfado', habla: true, mira: [-0.7, 0.4], manoI: [-200, -300 + Math.sin(t * 9) * 30], manoD: [100, -200] });
  tumbado(ctx, t, KID, 900, 840, 0.7, { mood: 'esfuerzo', anda: t * 18, manoI: [-180, -380], manoD: [180, -380] });
  olas(ctx, t, 820, 'rgba(40,96,146,0.72)', 10, 1.6); salpC(ctx, t, 920, 830, '#e4f2ff', 8, 120, 3);
  for (let i = 0; i < 6; i++) { const k = (t * 0.7 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(700 + hash(i) * 200, 1000 - k * 160, 10 + hash(i + 2) * 10, 0, 7); ctx.strokeStyle = '#e4f2ff'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  bocadillo(ctx, t, 0.3, 1300, 330, 'KICK HARDER!', 56); vaho(ctx, t, 820, 760, 1, 0.8); });
N[13] = (ctx, a) => escena(ctx, a, { hora: 'invierno', sinOrilla: true, nieve: 0.4, bosque: true }, () => { const t = a.t;
  ctx.beginPath(); ctx.moveTo(-100, 1300); ctx.lineTo(-100, 600); ctx.quadraticCurveTo(960, 780, 2020, 1040); ctx.lineTo(2020, 1300); ctx.closePath(); volumen(ctx, '#f6f9fc', -100, 600, 2120, 700, 5);
  const yS = (x) => { const v = clamp((x + 100) / 2120); return (1 - v) * (1 - v) * 600 + 2 * v * (1 - v) * 780 + v * v * 1040; };
  const kk = ease(F(a, 0.45, 1)); const x = lerp(420, 1500, kk), y = yS(x); const ang = Math.atan2(yS(x + 10) - yS(x - 10), 20);
  ctx.save(); ctx.translate(x, y); ctx.rotate(ang); rr(ctx, -170, -8, 340, 16, 8); volumen(ctx, '#a86a30', -170, -8, 340, 16, 2); ctx.restore();
  P(ctx, t, KID, x, y - 8, 0.8, kk > 0 ? { mood: 'feliz', incl: ang * 0.6 - 0.15, manoI: [-180, -200], manoD: [160, -220], sentado: 0.4, pieles: true } : { mood: 'esfuerzo', sentado: 1, mira: [0.2, 0.8], manoI: [-40, -60 + Math.sin(t * 8) * 10], manoD: [40, -60] });
  if (kk > 0) salpC(ctx, t, x - 140, y, '#ffffff', 10, 160, 3);
  etiqueta(ctx, t, 0.3, 'STRAP ON THE SKIS', 960, 160, 78); });
N[14] = (ctx, a) => escena(ctx, a, { casas: [[1700, 0.5]], hora: 'atardecer', z0: 1.1, z1: 1.18, fx: 800, fy: 760 }, () => { const t = a.t;
  diana(ctx, 1350, 1010, 1.0); for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(1140 + (hash(i) - 0.5) * 60, 800 + (hash(i + 9) - 0.5) * 150); lanza(0.1 + (hash(i + 3) - 0.5) * 0.3, 300)(ctx); ctx.restore(); }
  P(ctx, t, KID, 700, 1045, 0.9, { mood: 'esfuerzo', mira: [0.2, 0.2], manoD: [-30, -330], manoI: [100, -250], incl: -0.05 });
  const p = 0.5 + 0.5 * Math.sin(t * 6); ctx.save(); ctx.globalAlpha = 0.3 + 0.4 * p; const g = ctx.createRadialGradient(760, 820, 10, 760, 820, 110); g.addColorStop(0, '#ff5a2a'); g.addColorStop(1, 'rgba(255,90,40,0)'); ctx.fillStyle = g; ctx.beginPath(); ctx.arc(760, 820, 110, 0, 7); ctx.fill(); ctx.restore();
  etiqueta(ctx, t, 0.3, 'THROW #87', 400, 180, 80); etiqueta(ctx, t, 0.9, 'SHOULDERS BURNING', 1250, 300, 64, '#ff7a4a', '#ffffff'); });
N[15] = (ctx, a) => escena(ctx, a, { casas: [[300, 0.55]], z0: 1.1, z1: 1.2, fx: 1000, fy: 760 }, () => { const t = a.t; const k = F(a, 0.05, 0.85);
  rr(ctx, 1130, 900, 40, 140, 10); volumen(ctx, '#6b4a2e', 1130, 900, 40, 140, 2);
  ctx.save(); ctx.translate(1150, 720); ctx.beginPath(); ctx.arc(0, 0, 230, 0, 7); volumen(ctx, '#c8a070', -230, -230, 460, 460, 6);
  const cols = ['#c8423a', '#f4ece0', '#e8c040', '#3a6fd6']; for (let i = 0; i < 4; i++) { const a0 = -Math.PI / 2 + i * Math.PI / 2, a1 = Math.min(a0 + Math.PI / 2, -Math.PI / 2 + k * Math.PI * 2); if (a1 <= a0) continue; ctx.beginPath(); ctx.moveTo(0, 0); ctx.arc(0, 0, 222, a0, a1); ctx.closePath(); ctx.fillStyle = cols[i]; ctx.fill(); }
  ctx.beginPath(); ctx.arc(0, 0, 60, 0, 7); volumen(ctx, '#b8bcc8', -60, -60, 120, 120, 4); ctx.restore();
  const ab = -Math.PI / 2 + k * Math.PI * 2; const bx = 1150 + Math.cos(ab) * 160, by = 720 + Math.sin(ab) * 160;
  for (const [px, col] of [[760, '#c8423a'], [880, '#3a6fd6']]) { rr(ctx, px - 40, 980, 80, 60, 14); volumen(ctx, '#8a6a4a', px - 40, 980, 80, 60, 3); ctx.beginPath(); ctx.ellipse(px, 984, 34, 10, 0, 0, 7); ctx.fillStyle = col; ctx.fill(); }
  P(ctx, t, KID, 760, 1045, 0.85, { mood: 'feliz', mira: [0.8, -0.3], manoD: [(bx - 760) / 0.85, (by - 1045) / 0.85], sostieneD: (c) => { rr(c, -6, -10, 12, 70, 5); volumen(c, '#8a5a32', -6, -10, 12, 70, 2); c.beginPath(); c.ellipse(0, -18, 12, 18, 0, 0, 7); c.fillStyle = cols[Math.min(3, Math.floor(k * 4))]; c.fill(); } });
  etiqueta(ctx, t, 0.3, 'PAINTED BRIGHT', 960, 160, 80); });
N[16] = (ctx, a) => interior(ctx, a, { hogar: false }, () => { const t = a.t;
  ctx.save(); ctx.translate(960, 420); ctx.rotate(Math.PI / 2); espada(0, 1.3)(ctx); ctx.restore(); brillos(ctx, t, 960, 420, 230, '#fff4c0');
  P(ctx, t, KID, 720, 1045, 0.8, { mood: 'sorpresa', mira: [0.5, -0.8], manoD: [180, lerp(-300, -460, F(a, 0.1, 0.4))] });
  P(ctx, t, PADRE, 1250, 1045, 1.0, { mood: 'enfado', habla: true, mira: [-0.7, 0], manoI: [-180, -380 + Math.sin(t * 10) * 15], manoD: [100, -200] });
  etiqueta(ctx, t, 0.4, 'FAMILY HEIRLOOM', 960, 160, 80); bocadillo(ctx, t, 1.0, 1450, 330, 'DON’T TOUCH!', 52); });
N[17] = (ctx, a) => escena(ctx, a, { casas: [[1750, 0.45]] }, () => { const t = a.t;
  ctx.save(); ctx.translate(380, 640); ctx.rotate(-0.25); espada(0, 1.1)(ctx); ctx.restore(); brillos(ctx, t, 380, 560, 160, '#fff4c0'); texto(ctx, '=', 700, 640, 140, '#2a2230');
  for (let i = 0; i < 4; i++) pop(ctx, F(a, 0.15 + i * 0.12, 0.27 + i * 0.12), 980 + i * 260, 1000 - (i % 2) * 30, () => vaca(ctx, t, 0, 0, 0.32, -1));
  P(ctx, t, ADU, 520, 1050, 0.85, { mood: 'sorpresa', mira: [0.8, 0], manoI: [-160, -300], manoD: [140, -320] });
  etiqueta(ctx, t, 0.3, 'A SMALL FORTUNE', 1150, 200, 80); });
N[18] = (ctx, a) => escena(ctx, a, { hora: 'alba', z0: 1.0, z1: 1.08, fx: 1200 }, () => { const t = a.t, u = U(a);
  drakkar(ctx, t, 1500, 930, 0.5, { vela: 0, remos: 0 });
  P(ctx, t, MADRE, 320, 1045, 0.85, { mood: 'triste', mira: [0.7, 0], manoD: [120, -430 + Math.sin(t * 8) * 30] });
  P(ctx, t, YOU, lerp(620, 1000, u), 1045, 0.9, { mood: 'feliz', anda: t * 8, lado: 1, sostieneD: (c) => saco(c, 0, 90, 0.5), manoD: [80, -260] });
  etiqueta(ctx, t, 0.3, 'SETTING SAIL AT DAWN', 960, 160, 80); });
N[19] = (ctx, a) => escena(ctx, a, { hora: 'alba', z0: 1.0, z1: 1.1, fx: 1200, fy: 500, orilla: 990 }, () => { const t = a.t;
  drakkar(ctx, t, 260, 1090, 1.9, { vela: 0, remos: 0 });
  P(ctx, t, YOU, 1740, 1060, 0.8, { mood: 'sorpresa', mira: [-0.6, -0.8], manoI: [-120, -280] });
  etiqueta(ctx, t, 0.4, 'A SNARLING DRAGON', 900, 160, 80); signo(ctx, t, 0.9, 1740, 560, '!', '#ff5a4a'); });
N[20] = (ctx, a) => escena(ctx, a, { sinOrilla: true, z0: 1.05, z1: 1.12, fx: 960, fy: 760 }, () => { const t = a.t;
  drakkar(ctx, t, 760, 900, 0.8, { vela: 0, remos: 0 });
  P(ctx, t, YOU, 1480, 1060, 0.9, { mood: 'sorpresa', mira: [-0.7, 0.3], manoI: [-200, -260], manoD: [150, -280] });
  olas(ctx, t, 880, 'rgba(58,120,170,0.8)', 10, 1.4);
  etiqueta(ctx, t, 0.3, 'ONLY ~3 FT DEEP!', 960, 160, 84); flecha(ctx, 1700, 560, 1560, 860, F(a, 0.4, 0.7), '#ffd93d', -60); });
N[21] = (ctx, a) => escena(ctx, a, { bosque: true, z0: 1.0, z1: 1.06, orilla: 900 }, () => { const t = a.t, u = U(a); const sx = lerp(480, 720, u);
  for (let i = 0; i < 5; i++) { const lx = sx - 420 + i * 200; rr(ctx, lx - 22, 990, 44, 44, 22); volumen(ctx, '#8a5a32', lx - 22, 990, 44, 44, 3); ctx.beginPath(); ctx.arc(lx, 1012, 10, 0, 7); ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 3; ctx.stroke(); }
  drakkar(ctx, t, sx, 960, 0.55, { vela: 0, remos: 0 });
  ctx.strokeStyle = '#c8a878'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(sx + 360, 830); ctx.quadraticCurveTo(1150, 900, 1660, 860); ctx.stroke();
  for (let i = 0; i < 3; i++) P(ctx, t, TRIP[i], 1240 + i * 200, 1050, 0.72, { mood: 'esfuerzo', anda: t * 5 + i, lado: 1, incl: 0.25, manoI: [-130, -250], manoD: [-70, -265] });
  etiqueta(ctx, t, 0.3, 'HEAVE!', 1440, 260, 84); });
N[22] = (ctx, a) => escena(ctx, a, { sinOrilla: true, rachas: 1, z0: 1.0, z1: 1.05 }, () => { const t = a.t, u = U(a); const v = back(F(a, 0.05, 0.3));
  ctx.save(); ctx.translate(-u * 700, 0); ctx.beginPath(); ctx.moveTo(-400, 900); ctx.quadraticCurveTo(250, 720, 820, 900); ctx.closePath(); volumen(ctx, '#8fbf6a', -400, 760, 1220, 160, 4); casaLarga(ctx, t, 220, 830, 0.32); P(ctx, t, MADRE, 520, 850, 0.32, { manoD: [120, -430 + Math.sin(t * 8) * 30] }); ctx.restore();
  drakkar(ctx, t, 1250, 940, 0.7, { vela: v, remos: 1 });
  etiqueta(ctx, t, 0.3, 'SAIL UP!', 1250, 140, 84); });
N[23] = (ctx, a) => escena(ctx, a, { hora: 'tormenta', sinOrilla: true, nubes: [[lerp(-300, 500, U(a)), 160, 1.2], [lerp(200, 1100, U(a)), 110, 1.0]], z0: 1.0, z1: 1.1, temblor: 3 }, () => { const t = a.t; const k = Math.sin(F(a, 0.1, 0.9) * Math.PI);
  olas(ctx, t, 920 - k * 280, '#1d5a7e', 60, 2); drakkar(ctx, t, 960, 900 - k * 300, 0.5, { vela: 1, remos: 1, rot: -0.3 * k }); olas(ctx, t * 1.3, 980, 'rgba(20,64,96,0.95)', 30, 3); salpC(ctx, t, 760, 900 - k * 280, '#e4f2ff', 12, 220);
  etiqueta(ctx, t, 0.4, 'LIFTED LIKE A TOY', 960, 160, 80); });
N[24] = (ctx, a) => escena(ctx, a, { hora: 'tormenta', sinOrilla: true, lluvia: 1, temblor: 5, z0: 1.05, z1: 1.12 }, () => { const t = a.t; const sube = Math.sin(F(a, 0, 1) * Math.PI) * 90;
  ctx.save(); ctx.beginPath(); ctx.moveTo(-200, 1100); for (let x = -200; x <= 2120; x += 40) ctx.lineTo(x, 300 - sube + Math.sin(x * 0.006 + t) * 60); ctx.lineTo(2120, 1100); ctx.closePath(); const g = ctx.createLinearGradient(0, 200, 0, 1000); g.addColorStop(0, '#3fa3c8'); g.addColorStop(0.5, '#1d6a8e'); g.addColorStop(1, '#0c3550'); ctx.fillStyle = g; ctx.fill();
  ctx.strokeStyle = '#eaf6ff'; ctx.lineWidth = 14; ctx.beginPath(); for (let x = -200; x <= 2120; x += 40) { const y = 300 - sube + Math.sin(x * 0.006 + t) * 60; x === -200 ? ctx.moveTo(x, y) : ctx.lineTo(x, y); } ctx.stroke(); ctx.restore();
  cubierta(ctx, t, 900);
  P(ctx, t, TRIP[0], 420, 980, 0.9, { mood: 'miedo', incl: -0.12, mira: [0.3, -0.8], manoI: [-120, -140], manoD: [120, -150] });
  P(ctx, t, { ...YOU, pieles: true }, 960, 990, 1.0, { mood: 'miedo', mira: [0, -0.9], manoI: [-200, -300], manoD: [200, -300] });
  P(ctx, t, TRIP[2], 1500, 980, 0.9, { mood: 'miedo', incl: 0.12, mira: [-0.3, -0.8], manoI: [-120, -150], manoD: [120, -140] });
  etiqueta(ctx, t, 0.4, 'NO ONE TO CALL', 960, 130, 80); });
N[25] = (ctx, a) => escena(ctx, a, { hora: 'tormenta', sinOrilla: true, lluvia: 1.4, temblor: 3 }, () => { const t = a.t;
  P(ctx, t, { ...YOU, pieles: true }, 900, 1560, 2.1, { mood: 'miedo', mira: [0.4, 0.1], incl: Math.sin(t * 3) * 0.04 });
  for (let i = 0; i < 18; i++) { const k = (t * 1.6 + hash(i)) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(lerp(2000, 1100, k) + (hash(i + 5) - 0.5) * 200, lerp(400, 620, k) + (hash(i + 8) - 0.5) * 260, 10 + hash(i) * 12, 0, 7); ctx.fillStyle = '#e4f2ff'; ctx.fill(); ctx.restore(); }
  etiqueta(ctx, t, 0.4, 'SALT', 1560, 220, 84, '#e4f2ff'); etiqueta(ctx, t, 1.0, 'FEAR', 330, 220, 84, '#ff5a4a', '#ffffff'); });
N[26] = (ctx, a) => escena(ctx, a, { sinOrilla: true, z0: 1.08, z1: 1.0, nubes: [[1500, 160, 0.5]] }, () => { const t = a.t;
  cubierta(ctx, t, 940);
  P(ctx, t, TRIP[0], 520, 1060, 0.95, { mood: 'feliz', salto: Math.abs(Math.sin(t * 5)) * 30, manoI: [-140, -440], manoD: [140, -440], sostieneD: remo(0.2, 0.7) });
  P(ctx, t, YOU, 960, 1060, 0.95, { mood: 'feliz', mira: [0.4, -0.2], manoI: [-140, -300] });
  P(ctx, t, TRIP[3], 1360, 1060, 0.95, { mood: 'feliz', habla: true, mira: [-0.7, 0], manoI: [-260, -330 + Math.abs(Math.sin(t * 6)) * 40] });
  etiqueta(ctx, t, 0.4, 'ONE OF THE CREW', 960, 160, 84); });

const pala = (rot = 0, s = 1) => (c) => { c.save(); c.rotate(rot); c.scale(s, s); rr(c, -7, -260, 14, 300, 7); volumen(c, '#8a5a32', -7, -260, 14, 300, 2); c.beginPath(); c.moveTo(-50, 30); c.lineTo(50, 30); c.lineTo(40, 140); c.quadraticCurveTo(0, 170, -40, 140); c.closePath(); volumen(c, '#9aa0aa', -50, 30, 100, 140, 3); c.restore(); };
const barril = (ctx, x, y, s = 1, lleno = 0) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -90, -220, 180, 220, 40); volumen(ctx, '#9a6a3e', -90, -220, 180, 220, 4); ctx.fillStyle = '#5a5560'; ctx.fillRect(-90, -180, 180, 12); ctx.fillRect(-90, -50, 180, 12); ctx.beginPath(); ctx.ellipse(0, -220, 88, 22, 0, 0, 7); ctx.fillStyle = lleno ? '#c89060' : '#2a1e18'; ctx.fill(); ctx.restore(); };
const monje = (o = {}) => ({ ...MONJE, ...o });
N[27] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', barco: [300, 0.3, 0], z0: 1.06, z1: 1.0 }, () => { const t = a.t;
  P(ctx, t, YOU, 960, 1045, 0.95, { mood: 'feliz', mira: [0.3, -0.3], manoD: [60, -440], manoI: [-140, -200], incl: -0.04 }); gotas(ctx, t, 1010, 640, 3, '#7ab8e8', 90);
  etiqueta(ctx, t, 0.3, 'THE EASY PART', 960, 160, 84); bocadillo(ctx, t, 0.9, 1380, 420, 'PHEW!', 60); });
N[28] = (ctx, a) => escena(ctx, a, { nubes: [[500, 160, 0.6]], z0: 1.0, z1: 1.12, fx: 600, fy: 760 }, () => { const t = a.t; const k = ease(F(a, 0.05, 0.8));
  for (let i = 0; i < 3; i++) drakkar(ctx, t, lerp(-200, 300, k) + i * 260, 860 + i * 18, 0.18 + i * 0.03, { vela: 1, remos: 1 });
  iglesia(ctx, t, 1500, 1000, 0.6, 0); P(ctx, t, monje(), 1180, 1045, 0.75, { mood: 'miedo', mira: [-0.9, -0.1], manoI: [-140, -350], manoD: [100, -200] });
  signo(ctx, t, 0.6, 1180, 580, '!', '#ff5a4a'); etiqueta(ctx, t, 0.3, 'SAILS ON THE HORIZON', 960, 160, 76); });
N[29] = (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.08, nubes: [[1500, 160, 0.6]] }, () => { const t = a.t; const k = ease(F(a, 0, 0.7));
  iglesia(ctx, t, 1450, 1000, 0.75, Math.sin(t * 6) * 0.3); drakkar(ctx, t, lerp(-300, 520, k), 930, 0.45, { vela: 1, remos: 1 });
  pop(ctx, F(a, 0.1, 0.3), 380, 300, () => { tarjeta(ctx, 0, 0, 420, 200, '#fbf6ea', -0.03); plano(ctx, '793 AD', 0, 0, 96, '#c8423a'); });
  etiqueta(ctx, t, 0.6, 'LINDISFARNE', 1450, 320, 72); });
N[30] = (ctx, a) => escena(ctx, a, { temblor: 2, z0: 1.05, z1: 1.12 }, () => { const t = a.t, u = U(a);
  iglesia(ctx, t, 1700, 1000, 0.55, Math.sin(t * 8) * 0.4);
  for (let i = 0; i < 3; i++) P(ctx, t, monje(), lerp(700 + i * 220, 1400 + i * 220, u), 1045, 0.75, { mood: 'miedo', anda: t * 12 + i, lado: 1, incl: 0.12, mira: [-0.6, 0], manoI: [-160, -420], manoD: [160, -420] });
  for (let i = 0; i < 4; i++) { ctx.save(); ctx.globalAlpha = 0.7; texto(ctx, 'AAH!', 860 + i * 260 + Math.sin(t * 9 + i) * 10, 420 + (i % 2) * 70, 50, '#c8423a'); ctx.restore(); }
  etiqueta(ctx, t, 0.3, 'MONKS RUN', 960, 160, 84); });
N[31] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.2, 0.6));
  rr(ctx, 360, 200, 1200, 580, 20); volumen(ctx, '#1a1a22', 360, 200, 1200, 580, 6); ctx.save(); ctx.beginPath(); ctx.rect(390, 230, 1140, 520); ctx.clip(); ctx.fillStyle = '#c8423a'; ctx.fillRect(390, 230, 570 * (1 - k), 520); ctx.fillRect(960 + 570 * k, 230, 570 * (1 - k), 520); plano(ctx, 'WHAT MOVIES SKIP', 960, 490, 84, '#ffd93d'); ctx.restore();
  P(ctx, t, ADU, 1700, 1080, 0.75, { mood: 'feliz', habla: true, mira: [-0.8, -0.2], manoI: [-240, -300] }); });
N[32] = (ctx, a) => interior(ctx, a, { hogar: false }, () => { const t = a.t; const k = F(a, 0.05, 0.4), k2 = F(a, 0.5, 0.85);
  rr(ctx, 560, 460, 60, 24, 6); volumen(ctx, '#6b4a2e', 560, 460, 60, 24, 2); ctx.save(); ctx.translate(lerp(820, 600, ease(k)), lerp(700, 520, ease(k))); hacha(0.4, 0.9)(ctx); ctx.restore();
  saco(ctx, 1350, 1040, 0.9); P(ctx, t, YOU, lerp(800, 1150, ease(k2)), 1045, 0.95, { mood: 'feliz', anda: k2 > 0 && k2 < 1 ? t * 8 : null, lado: 1, mira: [k2 > 0 ? 0.6 : -0.7, -0.1], manoI: [-200, -360] });
  etiqueta(ctx, t, 0.3, 'NOT FIGHTING...', 960, 160, 84); tachon(ctx, 620, 560, 260, F(a, 0.4, 0.55)); });
N[33] = (ctx, a) => escena(ctx, a, { sinOrilla: false, barco: [300, 0.35, 0], z0: 1.08, z1: 1.14 }, () => { const t = a.t;
  balanza(ctx, t, 960, 1000, 0.8, Math.sin(t * 2) * 0.5);
  P(ctx, t, YOU, 620, 1045, 0.95, { mood: 'enfado', habla: Math.floor(t * 1.5) % 2 === 0, mira: [0.8, 0], manoD: [200, -330 + Math.sin(t * 8) * 30], manoI: [-80, -200] });
  P(ctx, t, MERCADER, 1320, 1045, 0.95, { mood: 'esfuerzo', habla: Math.floor(t * 1.5) % 2 === 1, mira: [-0.8, 0], manoI: [-200, -330 + Math.cos(t * 8) * 30] });
  const n = [10, 3, 8, 5, 6][Math.min(4, Math.floor(t * 1.5))]; texto(ctx, String(n), Math.floor(t * 1.5) % 2 ? 1500 : 440, 460, 120, '#c8423a');
  etiqueta(ctx, t, 0.3, 'THE HAGGLING', 960, 160, 84); });
N[34] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', sinOrilla: true, z0: 1.0, z1: 1.1 }, () => { const t = a.t, u = U(a);
  rr(ctx, -100, 940, 2120, 360, 0); volumen(ctx, '#e8c890', -100, 940, 2120, 360, 3);
  for (let i = 0; i < 4; i++) { const x = 200 + i * 470; rr(ctx, x - 160, 540, 320, 400, 10); volumen(ctx, ['#f4ece0', '#e8d8b8', '#f0e0c8', '#e0d0b0'][i], x - 160, 540, 320, 400, 4); ctx.beginPath(); ctx.arc(x, 560, 140, Math.PI, 0); volumen(ctx, ['#3a8a9a', '#e8c040', '#c8603a', '#3a6fd6'][i], x - 140, 420, 280, 140, 4); rr(ctx, x - 50, 820, 100, 120, 50); ctx.fillStyle = '#5a3a2a'; ctx.fill(); }
  for (let i = 0; i < 5; i++) brillos(ctx, t + i, 300 + i * 340, 500, 60, '#ffe080');
  P(ctx, t, MERCADER, 1450, 1060, 0.8, { mood: 'feliz', habla: true, mira: [-0.8, 0], manoI: [-200, -300] });
  P(ctx, t, YOU, lerp(300, 700, u), 1060, 0.85, { mood: 'sorpresa', anda: t * 7, lado: 1, mira: [0.3, -0.6], sostieneD: (c) => saco(c, 0, 90, 0.4) });
  etiqueta(ctx, t, 0.3, 'BAGHDAD', 960, 160, 90); });
N[35] = (ctx, a) => escena(ctx, a, { hora: 'dia', bosque: true, z0: 1.05, z1: 1.12 }, () => { const t = a.t; const d = Math.sin(t * 6);
  ctx.beginPath(); ctx.ellipse(1150, 1060, 300, 60, 0, 0, 7); ctx.fillStyle = '#5a3a22'; ctx.fill(); for (let i = 0; i < 6; i++) { const k = (t * 1.4 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(1050 - k * 300, 1000 - Math.sin(k * Math.PI) * 220, 14, 0, 7); ctx.fillStyle = '#6a4a2a'; ctx.fill(); ctx.restore(); }
  P(ctx, t, OBRERO, 900, 1045, 0.95, { mood: 'esfuerzo', incl: 0.15 + d * 0.06, mira: [0.6, 0.6], manoI: [120, -220 + d * 30], manoD: [200, -160 + d * 30], sostieneD: pala(2.6 + d * 0.15, 0.9) });
  signo(ctx, t, 0.4, 1350, 560, '?', '#3a6fd6'); etiqueta(ctx, t, 0.3, 'HOW DO WE KNOW?', 960, 160, 84); });
N[36] = (ctx, a) => escena(ctx, a, { casas: [[1650, 0.6]], z0: 1.1, z1: 1.18, fx: 900, fy: 720 }, () => { const t = a.t; const k = F(a, 0.35, 0.6);
  P(ctx, t, PADRE, 620, 1045, 1.0, { mood: 'feliz', mira: [0.8, -0.1], manoD: [200, -300], sostieneD: (c) => moneda(c, t, 0, -10, 0.35, 0, 1) });
  P(ctx, t, VECINO, 1200, 1045, 1.0, { mood: k > 0.5 ? 'sorpresa' : 'neutral', mira: [-0.8, 0], manoI: [-120, lerp(-200, -380, ease(k))], sostieneI: (c) => k > 0 ? moneda(c, t, 0, -10, 0.35, 0, 1) : null });
  if (k > 0.6) bocadillo(ctx, t, 0, 1450, 340, 'REAL SILVER!', 52); etiqueta(ctx, t, 0.3, 'PAID IN ARAB SILVER', 960, 160, 76); });
N[37] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.3, 0.7));
  for (const sg of [-1, 1]) { ctx.save(); ctx.translate(960 + sg * k * 260, 520 + k * 60); ctx.rotate(sg * k * 0.3); ctx.beginPath(); ctx.rect(sg < 0 ? -400 : 0, -220, 400, 440); ctx.clip(); tarjeta(ctx, 0, 0, 800, 440, '#fbf6ea', 0); plano(ctx, 'SAVAGE?', 0, 0, 150, '#2a2230'); ctx.restore(); }
  P(ctx, t, YOU, 960, 1080, 0.6, { mood: k > 0.5 ? 'feliz' : 'enfado', mira: [0, -0.8], manoI: [-200, -480], manoD: [200, -480] }); });
N[38] = (ctx, a) => interior(ctx, a, { hogar: false }, () => { const t = a.t; const st = Math.abs(Math.sin(t * 7));
  rr(ctx, 1260, 760, 360, 240, 14); volumen(ctx, '#fbf6ea', 1260, 760, 360, 240, 3); plano(ctx, 'BANK', 1440, 880, 80, '#2a2230'); tachon(ctx, 1440, 880, 320, F(a, 0.2, 0.4));
  P(ctx, t, YOU, 760, 1045 - st * 40, 0.95, { mood: 'esfuerzo', salto: 0, mira: [0, 0.7], manoI: [-180, -300], manoD: [180, -300] }); if (st < 0.2) salpica(ctx, 760, 1050, 0.5, '#8a6a4a', 8, 120);
  etiqueta(ctx, t, 0.3, 'STOMP IT FLAT', 760, 160, 84); });
N[39] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', barco: [300, 0.3, 0], z0: 1.1, z1: 1.18, fx: 960, fy: 760 }, () => { const t = a.t; const k = F(a, 0.2, 0.5);
  P(ctx, t, YOU, 960, 1045, 1.0, { mood: 'triste', mira: [0.3, 0.6], manoD: [150, -260], manoI: [-60, -260], sostieneD: (c) => { c.save(); c.rotate(Math.PI * ease(k)); saco(c, 0, 0, 0.5); c.restore(); } });
  if (k >= 1) { for (let i = 0; i < 3; i++) { const kk = (t * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - kk; ctx.beginPath(); ctx.ellipse(1110 + Math.sin(kk * 9) * 30, 760 - kk * 200, 14, 8, 0, 0, 7); ctx.fillStyle = '#8a7a6a'; ctx.fill(); ctx.restore(); } }
  etiqueta(ctx, t, 0.3, 'NO PROFIT', 960, 160, 84); });
N[40] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', sinOrilla: true, z0: 1.0, z1: 1.06 }, () => { const t = a.t, u = U(a);
  ctx.save(); ctx.translate(u * 300, 0); ctx.beginPath(); ctx.moveTo(-400, 900); ctx.quadraticCurveTo(200, 760, 700, 900); ctx.closePath(); volumen(ctx, '#c8a878', -400, 780, 1100, 120, 3); ctx.restore();
  cubierta(ctx, t, 940); P(ctx, t, { ...YOU, pieles: true }, 1200, 1060, 1.0, { mood: 'triste', lado: -1, mira: [-0.9, -0.1], manoD: [-40, -200], manoI: [-120, -220] });
  etiqueta(ctx, t, 0.3, 'NEVER FORGET', 1200, 160, 84); });
N[41] = (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [960, 900, 800], z0: 1.0, z1: 1.08 }, () => { const t = a.t; fuego(ctx, t, 960, 1000, 0.55); chispas(ctx, t, 960, 900, 5);
  P(ctx, t, TRIP[0], 560, 1050, 0.85, { sentado: 1, mood: 'feliz', mira: [0.7, 0], manoD: [150, -200] });
  P(ctx, t, { ...YOU, pieles: true }, 1360, 1050, 0.85, { sentado: 1, mood: 'feliz', mira: [-0.7, 0] });
  P(ctx, t, TRIP[2], 760, 1060, 0.85, { sentado: 1, mood: 'feliz', habla: true, mira: [0.6, -0.2], manoD: [120, -300 + Math.sin(t * 5) * 20] });
  etiqueta(ctx, t, 0.3, 'THAT NIGHT...', 960, 160, 84); });
N[42] = (ctx, a) => escena(ctx, a, { hora: 'tormenta', casas: [[1500, 0.6]], nubes: [[lerp(-300, 900, U(a)), 150, 1.2]], rachas: 1, z0: 1.0, z1: 1.1 }, () => { const t = a.t;
  ctx.save(); ctx.translate(560, 460); ctx.rotate(-0.6); espada(0, 1)(ctx); ctx.restore(); tachon(ctx, 560, 460, 380, F(a, 0.3, 0.5));
  P(ctx, t, { ...YOU, pieles: true }, lerp(900, 1200, U(a)), 1045, 0.85, { mood: 'miedo', anda: t * 6, lado: 1, mira: [0.3, -0.6] });
  etiqueta(ctx, t, 0.6, 'THE REAL DANGER', 1300, 160, 80); });
N[43] = (ctx, a) => escena(ctx, a, { hora: 'invierno', casas: [[1500, 0.75]], nieve: 1.0, z0: 1.05, z1: 1.12 }, () => { const t = a.t; const d = Math.sin(t * 5);
  const h = 60 + U(a) * 180; ctx.beginPath(); ctx.ellipse(500, 1060, 220, h, 0, Math.PI, 0); volumen(ctx, '#ffffff', 280, 1060 - h, 440, h, 4);
  P(ctx, t, { ...KID, pieles: true }, 900, 1045, 0.9, { mood: 'esfuerzo', incl: d * 0.08, mira: [-0.5, 0.4], manoI: [-120, -220 + d * 40], manoD: [-40, -150 + d * 40], sostieneD: pala(-2.4 + d * 0.3, 0.8) });
  for (let i = 0; i < 5; i++) { const k = (t * 1.3 + i / 5) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(760 - k * 220, 900 - Math.sin(k * Math.PI) * 200, 18, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); ctx.restore(); }
  vaho(ctx, t, 930, 660, 1, 0.8); etiqueta(ctx, t, 0.3, 'BURIED IN SNOW', 960, 160, 84); });
N[44] = (ctx, a) => interior(ctx, a, { ventana: true }, () => { const t = a.t; humo(ctx, t, 960, 820, 1.4);
  ctx.save(); ctx.globalAlpha = 0.35; ctx.beginPath(); ctx.moveTo(1500, 260); ctx.lineTo(1560, 260); ctx.lineTo(1300, 1050); ctx.lineTo(1150, 1050); ctx.closePath(); ctx.fillStyle = '#fff4c0'; ctx.fill(); ctx.restore();
  const tos = Math.sin(t * 9) > 0.5; P(ctx, t, KID, 600, 1045 + (tos ? 6 : 0), 0.9, { mood: 'esfuerzo', boca: tos ? 'o' : undefined, incl: tos ? 0.1 : 0, mira: [0.2, 0.3], manoD: [60, -360] });
  if (tos) texto(ctx, 'COUGH!', 820, 420, 64, '#5a4a3a'); etiqueta(ctx, t, 0.3, 'ONE TINY WINDOW', 1300, 160, 76); });
N[45] = (ctx, a) => interior(ctx, a, { hogar: false }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.8));
  rr(ctx, 1380, 400, 380, 650, 10); ctx.fillStyle = '#e8f2fa'; ctx.fill();
  vaca(ctx, t, lerp(1900, 1250, k), 1045, 0.9, -1);
  P(ctx, t, KID, 560, 1045, 0.95, { mood: k > 0.3 ? 'sorpresa' : 'neutral', mira: [0.9, 0], manoI: [-150, -360], manoD: [150, -360] });
  etiqueta(ctx, t, 0.3, 'SURPRISE GUEST', 960, 160, 84); bocadillo(ctx, t, 1.0, 1250, 520, 'MOO!', 60); });
N[46] = (ctx, a) => interior(ctx, a, { hogar: false }, () => { const t = a.t;
  vaca(ctx, t, 1060, 1045, 0.75, -1); P(ctx, t, { ...KID, pieles: true }, 720, 1045, 0.85, { sentado: 1, mood: 'feliz', incl: 0.15, mira: [0.6, 0], manoD: [200, -260] });
  for (let i = 0; i < 4; i++) { const k = (t * 0.8 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - k) * 0.8; ctx.strokeStyle = '#ff8a40'; ctx.lineWidth = 8; ctx.beginPath(); for (let y = 0; y < 120; y += 8) ctx.lineTo(900 + i * 70 + Math.sin(y * 0.1 + t * 4) * 12, 760 - k * 200 - y); ctx.stroke(); ctx.restore(); }
  etiqueta(ctx, t, 0.3, 'FREE HEATING', 960, 160, 84); });
N[47] = (ctx, a) => interior(ctx, a, { ventisca: true, hogar: true, frio: true }, () => { const t = a.t;
  rr(ctx, 420, 900, 1080, 150, 12); volumen(ctx, '#6b4a2e', 420, 900, 1080, 150, 4);
  for (let i = 0; i < 3; i++) P(ctx, t, [KID, PRIMO, { ...KID, mujer: true, hairCol: '#e0b050' }][i], 700 + i * 260, 930, 0.75, { sentado: 1, mood: i === 1 ? 'aburrido' : 'feliz', mira: [i === 0 ? 0.6 : -0.4, 0] });
  ctx.beginPath(); ctx.moveTo(480, 720); ctx.quadraticCurveTo(960, 640 + Math.sin(t * 2) * 10, 1440, 720); ctx.lineTo(1460, 940); ctx.lineTo(460, 940); ctx.closePath(); volumen(ctx, '#8a6a4a', 460, 640, 1000, 300, 5);
  zzz(ctx, t, 1350, 450); etiqueta(ctx, t, 0.3, 'ONE BED, THREE KIDS', 960, 160, 80); });
N[48] = (ctx, a) => interior(ctx, a, { hogar: false }, () => { const t = a.t;
  for (let i = 0; i < 3; i++) barril(ctx, 1150 + i * 220, 1045, 0.9, 0);
  P(ctx, t, KID, 760, 1045, 0.95, { mood: 'triste', incl: 0.2, mira: [0.8, 0.6], manoD: [200, -250] });
  texto(ctx, 'ECHO...', 1370, 600, 56, '#8a7a6a'); etiqueta(ctx, t, 0.3, 'FOOD RUNS LOW', 960, 160, 84); });
N[49] = (ctx, a) => interior(ctx, a, { hogar: false, frio: true }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.6));
  P(ctx, t, MADRE, 700, 1045, 1.0, { mood: 'triste', mira: [0.7, 0.3], manoD: [lerp(100, 300, k), -280], sostieneD: (c) => { c.beginPath(); c.ellipse(0, 0, 50, 16, 0, 0, 7); volumen(c, '#c89060', -50, -16, 100, 32, 2); } });
  P(ctx, t, KID, 1180, 1045, 0.75, { mood: k > 0.8 ? 'feliz' : 'triste', mira: [-0.7, -0.3] });
  pop(ctx, F(a, 0.6, 0.8), 940, 520, () => corazon(ctx, 0, 0, 0.8)); etiqueta(ctx, t, 0.3, 'HER SHARE', 960, 160, 84); });
N[50] = (ctx, a) => dato(ctx, a, () => { const t = a.t;
  pop(ctx, F(a, 0.05, 0.3), 960, 480, () => { tarjeta(ctx, 0, 0, 900, 420, '#fbf6ea', -0.02); plano(ctx, 'MYTH #2', 0, 0, 180, '#c8423a'); });
  P(ctx, t, ADU, 1650, 1080, 0.7, { mood: 'feliz', habla: true, mira: [-0.8, -0.3], manoI: [-200, -300] }); });
N[51] = (ctx, a) => escena(ctx, a, { bosque: true, z0: 1.08, z1: 1.16 }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.5));
  ctx.beginPath(); ctx.ellipse(1250, 1060, 260, 50, 0, 0, 7); ctx.fillStyle = '#5a3a22'; ctx.fill();
  P(ctx, t, OBRERO, 900, 1045, 1.0, { mood: 'sorpresa', mira: [0.3, -0.7], manoD: [120, lerp(-200, -480, k)], sostieneD: peineF(0, 0.5) }); if (k > 0.8) brillos(ctx, t, 1020, 520, 140);
  etiqueta(ctx, t, 0.6, 'A BONE COMB!', 1350, 300, 76); });
N[52] = (ctx, a) => escena(ctx, a, { casas: [[1650, 0.5]], z0: 1.1, z1: 1.18, fx: 960, fy: 760 }, () => { const t = a.t;
  ctx.save(); ctx.translate(960, 1050); cubo(1, 0)(ctx); ctx.restore();
  P(ctx, t, ADU, 760, 1045, 0.95, { mood: 'feliz', incl: 0.25, mira: [0.6, 0.8], manoD: [120, -380], sostieneD: peineF(-0.4, 0.4) });
  brillos(ctx, t, 760, 560, 160); etiqueta(ctx, t, 0.3, 'LOOKING GOOD', 960, 160, 84); });
N[53] = (ctx, a) => escena(ctx, a, { bosque: true }, () => { const t = a.t;
  piedra(ctx, 1150, 1050, 260, 520, '#8a8690'); ctx.save(); ctx.strokeStyle = '#c8423a'; ctx.lineWidth = 8; ctx.lineCap = 'round'; for (let i = 0; i < 6; i++) { const y = 650 + i * 60, x = 1120; ctx.beginPath(); ctx.moveTo(x, y); ctx.lineTo(x, y + 40); ctx.lineTo(x + 30, y + 15); ctx.stroke(); } ctx.restore();
  P(ctx, t, SABIO, 760, 1045, 0.95, { mood: 'feliz', habla: true, mira: [0.8, -0.2], manoD: [320, -400] });
  etiqueta(ctx, t, 0.3, 'OLD NORSE', 960, 160, 84); });
N[54] = (ctx, a) => interior(ctx, a, { hogar: false }, () => { const t = a.t; const c = Math.sin(t * 5);
  P(ctx, t, ADU, 760, 1045, 1.0, { mood: 'feliz', mira: [0.4, -0.2], manoD: [60, -300 + c * 60], sostieneD: peineF(1.4, 0.45) });
  P(ctx, t, MADRE, 1300, 1045, 0.95, { mood: 'feliz', mira: [-0.7, 0], manoI: [-160, -360] }); brillos(ctx, t, 760, 520, 180);
  etiqueta(ctx, t, 0.3, 'WEEKEND READY', 960, 160, 84); });

const flor = (ctx, x, y, k, col = '#ff7aa8') => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); ctx.scale(k, k); ctx.strokeStyle = '#4a8a3a'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(0, -50); ctx.stroke(); for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.arc(Math.cos(i * 1.256) * 14, -50 + Math.sin(i * 1.256) * 14, 11, 0, 7); ctx.fillStyle = col; ctx.fill(); } ctx.beginPath(); ctx.arc(0, -50, 8, 0, 7); ctx.fillStyle = '#ffd93d'; ctx.fill(); ctx.restore(); };
N[55] = (ctx, a) => escena(ctx, a, { casas: [[1550, 0.6]], z0: 1.0, z1: 1.08 }, () => { const t = a.t; const k = F(a, 0.05, 0.6);
  for (let i = 0; i < 6; i++) { const r = 1 - k; if (r <= 0) continue; ctx.beginPath(); ctx.ellipse(200 + i * 320, 1060, 120 * r, 30 * r, 0, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  for (let i = 0; i < 12; i++) flor(ctx, 120 + i * 150 + hash(i) * 60, 1080 + hash(i + 4) * 40, back(F(a, 0.2 + i * 0.03, 0.4 + i * 0.03)), ['#ff7aa8', '#ffd93d', '#9a7aff'][i % 3]);
  P(ctx, t, ADU, 900, 1045, 0.95, { mood: 'feliz', mira: [0, -0.5], manoI: [-240, -380], manoD: [240, -380] });
  etiqueta(ctx, t, 0.3, 'SPRING!', 960, 160, 90); });
N[56] = (ctx, a) => escena(ctx, a, { sinOrilla: false, nubes: [[600, 160, 0.5]], z0: 1.0, z1: 1.1 }, () => { const t = a.t;
  ctx.beginPath(); ctx.moveTo(760, 1300); ctx.lineTo(920, 940); ctx.lineTo(1000, 940); ctx.lineTo(1160, 1300); ctx.closePath(); ctx.fillStyle = '#c8a878'; ctx.fill();
  rr(ctx, 1280, 760, 20, 300, 6); volumen(ctx, '#6b4a2e', 1280, 760, 20, 300, 2); ctx.save(); ctx.translate(1290, 700); tarjeta(ctx, 0, 0, 380, 150, '#fbf6ea', 0.03); plano(ctx, 'POLICE', 0, 0, 72, '#3a6fd6'); ctx.restore(); tachon(ctx, 1290, 700, 340, F(a, 0.3, 0.5));
  for (let i = 0; i < 3; i++) { const k = (t * 0.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(lerp(400, 1500, k), 1000 + Math.sin(k * 20) * 10, 20, 0, 7); ctx.strokeStyle = '#a08a6a'; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
  etiqueta(ctx, t, 0.6, 'NO ONE IS COMING', 960, 160, 80); });
N[57] = (ctx, a) => escena(ctx, a, { nubes: [[400, 160, 0.5]], z0: 1.0, z1: 1.08 }, () => { const t = a.t, u = U(a);
  for (let i = 0; i < 6; i++) { const x = lerp(-200, 1400, u) - i * 230; P(ctx, t, i === 0 ? ADU : { ...TRIP[i % 4], casco: false }, x, 1045 - (i % 2) * 15, 0.65, { mood: 'feliz', anda: t * 8 + i, lado: 1 }); }
  flecha(ctx, 1450, 700, 1800, 700, F(a, 0.2, 0.5), '#e8503a', -40, 10); etiqueta(ctx, t, 0.3, 'TO THE THING', 960, 160, 84); });
N[58] = (ctx, a) => escena(ctx, a, { sinOrilla: false, z0: 1.15, z1: 1.0, fx: 960, fy: 900 }, () => { const t = a.t;
  multitud(ctx, t, 100, 1820, 1060, 16, 0.42, 3); multitud(ctx, t, 200, 1720, 1000, 14, 0.36, 7);
  etiqueta(ctx, t, 0.3, 'HUNDREDS OF PEOPLE', 960, 160, 84); });
N[59] = (ctx, a) => escena(ctx, a, { z0: 1.08, z1: 1.16, fx: 960, fy: 760 }, () => { const t = a.t; const turno = Math.floor(t * 1.4) % 2;
  P(ctx, t, ADU, 640, 1045, 1.0, { mood: 'enfado', habla: turno === 0, mira: [0.8, 0], manoD: [220, -360 + (turno ? 0 : Math.sin(t * 9) * 40)], manoI: [-120, -220] });
  P(ctx, t, VECINO, 1280, 1045, 1.0, { mood: 'enfado', habla: turno === 1, mira: [-0.8, 0], manoI: [-220, -360 + (turno ? Math.sin(t * 9) * 40 : 0)] });
  vaca(ctx, t, 960, 1060, 0.35, 1); signo(ctx, t, 0.2, 960, 700, '?', '#3a6fd6');
  bocadillo(ctx, t, 0.2, 420, 340, 'MY COW!', 56); bocadillo(ctx, t, 0.9, 1500, 340, 'NO, MINE!', 56); });
N[60] = (ctx, a) => escena(ctx, a, { sinOrilla: true, z0: 1.0, z1: 1.1 }, () => { const t = a.t;
  ctx.beginPath(); ctx.moveTo(-100, 1300); ctx.lineTo(-100, 520); ctx.lineTo(700, 560); ctx.lineTo(760, 1000); ctx.lineTo(2020, 1000); ctx.lineTo(2020, 1300); ctx.closePath(); volumen(ctx, '#5a5560', -100, 520, 2120, 780, 5); rr(ctx, 760, 990, 1300, 320, 0); volumen(ctx, '#8fbf6a', 760, 990, 1300, 320, 3);
  rr(ctx, 400, 300, 14, 240, 6); ctx.fillStyle = '#6b4a2e'; ctx.fill(); ctx.beginPath(); ctx.moveTo(414, 300); ctx.quadraticCurveTo(520, 320 + Math.sin(t * 4) * 15, 600, 300); ctx.lineTo(600, 400); ctx.quadraticCurveTo(520, 420 + Math.sin(t * 4) * 15, 414, 400); ctx.closePath(); ctx.fillStyle = '#c8423a'; ctx.fill();
  P(ctx, t, SABIO, 300, 540, 0.6, { mood: 'feliz', habla: true, manoD: [200, -300] }); multitud(ctx, t, 900, 1800, 1080, 9, 0.4, 2);
  pop(ctx, F(a, 0.1, 0.3), 1350, 330, () => { tarjeta(ctx, 0, 0, 560, 200, '#fbf6ea', 0.03); plano(ctx, 'ALTHING · 930', 0, 0, 72, '#2a2230'); }); });
N[61] = (ctx, a) => escena(ctx, a, { z0: 1.06, z1: 1.0 }, () => { const t = a.t; const k = ease(F(a, 0.15, 0.4));
  multitud(ctx, t, 100, 1820, 1060, 12, 0.6, 5, (i) => ({ mood: 'feliz', manoD: [60, lerp(-200, -520, k)], mira: [0, -0.4] }));
  etiqueta(ctx, t, 0.5, 'ALL IN FAVOR?', 960, 160, 84); });
N[62] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', z0: 1.04, z1: 1.1 }, () => { const t = a.t, u = U(a);
  P(ctx, t, VECINO, lerp(900, 1700, u), 1045, 0.95, { mood: 'enfado', anda: t * 9, lado: 1, mira: [-0.6, 0], manoI: [-140, -200] }); humo(ctx, t, lerp(900, 1700, u), 560, 0.6, '#5a5560');
  multitud(ctx, t, 100, 700, 1060, 5, 0.55, 1, () => ({ mood: 'sorpresa', mira: [0.8, 0] }));
  sello(ctx, t, a.d * 0.5, 'OUTLAW?', 1200, 380, 110); });
N[63] = (ctx, a) => escena(ctx, a, { hora: 'invierno', nieve: 0.8, rachas: 1, casas: [[1300, 0.9]], z0: 1.06, z1: 1.14 }, () => { const t = a.t;
  P(ctx, t, { ...VECINO, pieles: true }, 760, 1045, 0.9, { mood: 'triste', mira: [0.8, -0.2], manoD: [200, -300], incl: 0.05 }); vaho(ctx, t, 800, 650, 1, 0.8);
  sello(ctx, t, 0.3, 'NO SHELTER', 1300, 300, 100); etiqueta(ctx, t, 0.8, 'OUTLAW', 760, 420, 70, '#c8423a', '#ffffff'); });
N[64] = (ctx, a) => escena(ctx, a, { casas: [[1650, 0.5]], z0: 1.1, z1: 1.18, fx: 960, fy: 760 }, () => { const t = a.t; const sh = Math.sin(t * 10) * 14 * (U(a) > 0.3 ? 1 : 0);
  P(ctx, t, ADU, 760, 1045, 1.0, { mood: 'feliz', mira: [0.8, 0], manoD: [200, -260 + sh] }); P(ctx, t, VECINO, 1160, 1045, 1.0, { mood: 'feliz', mira: [-0.8, 0], manoI: [-200, -260 + sh] });
  balanza(ctx, t, 960, 600, 0.5, 0); etiqueta(ctx, t, 0.3, 'SURPRISINGLY FAIR', 960, 160, 80); });
N[65] = (ctx, a) => escena(ctx, a, { barco: [lerp(900, 1700, U(a)), 0.28, 0], casas: [[300, 0.6]], z0: 1.0, z1: 1.06 }, () => { const t = a.t;
  vaca(ctx, t, 1300, 1030, 0.45, -1); P(ctx, t, ESPOSA, 900, 1045, 0.95, { mood: 'feliz', anda: t * 6, lado: 1, mira: [0.6, -0.1], sostieneD: rastrillo(-0.3, 0.8), manoD: [140, -280] });
  etiqueta(ctx, t, 0.3, 'SHE RUNS THE FARM', 960, 160, 84); });
N[66] = (ctx, a) => interior(ctx, a, { hogar: false, z0: 1.1, z1: 1.2, fx: 960, fy: 760 }, () => { const t = a.t;
  P(ctx, t, ESPOSA, 960, 1045, 1.1, { mood: 'feliz', mira: [-0.3, 0.5], manoD: [120, -200] }); llaves(ctx, t, 1060, 880, 0.9, 1);
  etiqueta(ctx, t, 0.3, 'THE KEYS = THE BOSS', 960, 160, 80); bocadillo(ctx, t, 0.7, 1400, 440, 'JINGLE', 52); });
N[67] = (ctx, a) => { const u = U(a); const dia = 0.5 + 0.5 * Math.cos(u * Math.PI * 8); escena(ctx, a, { casas: [[1300, 0.8]], z0: 1.0, z1: 1.06 }, () => { const t = a.t;
  const an = (u * 4 % 1) * Math.PI; ctx.beginPath(); ctx.arc(960 - Math.cos(an) * 800, 860 - Math.sin(an) * 560, 56, 0, 7); ctx.fillStyle = '#ffd93d'; ctx.fill();
  pop(ctx, 1, 540, 380, () => { tarjeta(ctx, 0, 0, 360, 180, '#fbf6ea', -0.03); plano(ctx, '+' + Math.round(u * 30) + ' YEARS', 0, 0, 64, '#2a2230'); });
  P(ctx, t, u > 0.5 ? OLD : ADU, 760, 1045, 0.9, { mood: 'neutral', mira: [0.4, -0.3] }); }); tinte(ctx, '#1a2448', 0.45 * (1 - dia)); };
N[68] = (ctx, a) => interior(ctx, a, { hogar: true }, () => { const t = a.t;
  P(ctx, t, OLD, 640, 1045, 0.95, { sentado: 1, mood: 'feliz', habla: true, mira: [0.6, 0.2], manoD: [180, -320 + Math.sin(t * 4) * 20] });
  P(ctx, t, KID, 1250, 1050, 0.6, { sentado: 1, mood: 'sorpresa', mira: [-0.8, 0] }); P(ctx, t, { ...KID, mujer: true, hairCol: '#e0b050' }, 1450, 1050, 0.6, { sentado: 1, mood: 'feliz', mira: [-0.8, 0] });
  pop(ctx, F(a, 0.3, 0.5), 960, 380, () => { tarjeta(ctx, 0, 0, 420, 180, '#fbf6ea', 0.03); plano(ctx, 'AGE 50+?', 0, 0, 80, '#c8423a'); }); });
N[69] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', z0: 1.0, z1: 1.08 }, () => { const t = a.t, u = U(a);
  tumulo(ctx, 1550, 1040, 0.8, 0);
  for (let i = 0; i < 4; i++) P(ctx, t, [ESPOSA, PADRE, PRIMO, KID][i], lerp(200, 700, u) + i * 200, 1045, i === 3 ? 0.6 : 0.8, { mood: 'triste', anda: t * 4 + i, lado: 1, mira: [0.6, 0.3] });
  etiqueta(ctx, t, 0.3, 'THE LAST JOURNEY', 960, 160, 84); });
N[70] = (ctx, a) => escena(ctx, a, { hora: 'alba', casas: [[1100, 0.8]], z0: 1.0, z1: 1.1 }, () => { const t = a.t;
  P(ctx, t, MADRE, 700, 1045, 0.95, { mood: 'feliz', mira: [0.4, 0.4], sostieneI: bebe(0.8), manoI: [-40, -260], manoD: [60, -250] });
  etiqueta(ctx, t, 0.5, 'JUST LIKE THE DAY YOU WERE BORN', 960, 160, 64); });
N[71] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = F(a, 0, 0.7);
  ctx.save(); ctx.translate(960, 540); for (let i = 0; i < 14; i++) { ctx.rotate(t * 0.8 + i * 0.45); ctx.strokeStyle = i % 2 ? '#3a6fd6' : '#ffd93d'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 60 + i * 38, 0, 3); ctx.stroke(); } ctx.restore();
  pop(ctx, F(a, 0.2, 0.45), 960, 540, () => { tarjeta(ctx, 0, 0, 760, 260, '#fbf6ea', -0.02); plano(ctx, '+1000 YEARS', 0, 0, 120, '#c8423a'); });
  texto(ctx, String(Math.round(lerp(950, 1943, ease(k)))), 960, 880, 110, '#2a2230'); });
N[72] = (ctx, a) => dato(ctx, a, () => { const t = a.t;
  rr(ctx, 660, 700, 600, 340, 10); volumen(ctx, '#3a2a22', 660, 700, 600, 340, 5); rr(ctx, 700, 300, 520, 420, 10); ctx.save(); ctx.globalAlpha = 0.3; ctx.fillStyle = '#cfe6ff'; ctx.fill(); ctx.restore(); ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 6; ctx.stroke();
  cascoH(ctx, t, 960, 600, 1.1, false); brillos(ctx, t, 960, 520, 220);
  P(ctx, t, OBRERO, 360, 1080, 0.8, { mood: 'sorpresa', mira: [0.8, -0.3], manoD: [200, -300] }); P(ctx, t, ESPOSA, 1560, 1080, 0.8, { mood: 'feliz', mira: [-0.8, -0.3] });
  etiqueta(ctx, t, 0.4, 'NO HORNS', 960, 180, 84); });
N[73] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const by = Math.sin(t * 2) * 20;
  cascoH(ctx, t, 1200, 520 + by, 1.2, true); signo(ctx, t, 0.3, 1500, 300, '?', '#3a6fd6');
  P(ctx, t, ADU, 560, 1080, 0.95, { mood: 'sorpresa', mira: [0.8, -0.5], manoI: [-60, -460] });
  etiqueta(ctx, t, 0.3, 'WHERE DID THE HORNS COME FROM?', 960, 140, 64); });
N[74] = (ctx, a) => escena(ctx, a, { hora: 'noche', sinOrilla: true, z0: 1.12, z1: 1.0 }, () => { const t = a.t;
  rr(ctx, -100, 300, 2120, 1000, 0); ctx.fillStyle = '#2a1a22'; ctx.fill();
  for (let i = 0; i < 3; i++) { const x = 420 + i * 540; ctx.save(); ctx.translate(x, 560); tarjeta(ctx, 0, 0, 380, 500, '#f4e4c0', (i - 1) * 0.04); plano(ctx, 'OPERA', 0, -180, 56, '#8a2a3a'); cascoH(ctx, t, 0, 60, 0.6, true); ctx.restore(); brillos(ctx, t + i, x, 420, 100); }
  multitud(ctx, t, 100, 1820, 1220, 9, 0.6, 4, () => ({ mood: 'feliz', mira: [0, -0.5] }));
  etiqueta(ctx, t, 0.4, 'STUCK FOREVER', 960, 140, 84); });

// ---------- orden final: cada beat de narración = 2 planos (viejo + nuevo) ----------
export const nuevoPrimero = new Set([3, 4, 9, 10, 13, 15, 20, 24, 27, 29, 30, 32, 35, 37, 39, 41, 42, 43, 45, 48, 50, 53, 55, 56, 58, 59, 63, 64, 67, 68, 69, 71, 73]);
export const nuevos = N;
export const ancho = {};
{ let k = 0; for (let i = 0; i < 78; i++) { const v = VIEJO[i], n = N[i]; if (n && nuevoPrimero.has(i)) { ancho[k++] = n; ancho[k++] = v; } else { ancho[k++] = v; if (n) ancho[k++] = n; } } }
