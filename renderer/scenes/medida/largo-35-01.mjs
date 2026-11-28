// largo-35-01 — "What If You Spent One Day With Neanderthals?"
// 79 planos horizontales (export «ancho») en estilo papel: el protagonista y la tribu interactúan con el valle helado, la caza y la hoguera.
// Personas reales como personajes genéricos (científico sin parecido). Sin marcas.
import {
  AW, AH, GY, P, cam, capa, U, F, cieloG, montes, bosque, sueloG, nevada, rachas, luzFuego, vineta, tinte, vaho, humo, chispas, mareo,
  papelFondo, tarjeta, etiqueta, flecha, rodea, tachon, sello, lanza, fardo, fardoF, choza, asoma, fuego, bisonte, ciervo, craneo, cerebro,
  hioides, adn, abedul, alamo, corteza, aguja, carne, rayosX, cueva, lupa, microscopio, diente, medalla, barra, mapa, bombilla, corazon, relojArena,
  rr, volumen, texto, lerp, ease, back, ph, clamp, hash, tono, pino,
} from '../../lib/papel_ancho.mjs';
import { bocadillo } from '../../lib/papel2.mjs';
import { signo, impacto, salpica } from '../../lib/papel.mjs';

// ---------- reparto ----------
export const YOU = { skin: '#e0ac82', hair: 'corto', hairCol: '#5a3a22', ropa: '#3a6fd6', pants: '#3b4a5a', shoes: '#e9e4da' };
export const NEA = { skin: '#f2d6bc', hair: 'corto', mujer: true, hairCol: '#6a4224', ropa: '#8a5a32', pants: '#5a3a22', shoes: '#4a3020', barba: true, cejaN: true, pieles: true, ancho: 1.15 };
const NEA2 = { ...NEA, hairCol: '#8a5a30', ropa: '#7a5030', correa: '#3a2a1a' };
const NEA3 = { ...NEA, hairCol: '#4a2e1a', ropa: '#9a6a3e', barba: '#3a2414' };
export const MUJ = { skin: '#eccaa8', hair: 'corto', mujer: true, hairCol: '#7a4a2a', ropa: '#6a8a4a', pants: '#5a4a32', shoes: '#4a3020', cejaN: true, pieles: true, correa: '#4a3a22' };
const TEEN = { ...MUJ, hairCol: '#a0643a', ropa: '#9a7a4a' };
const NINA = { ...MUJ, hairCol: '#8a5a30', ropa: '#b0824a', cejaN: false };
const NINO = { ...NEA, barba: false, hairCol: '#6a4224', ropa: '#a06a3a', ancho: 1 };
export const ANC = { skin: '#e8c8a8', hair: 'corto', mujer: true, hairCol: '#b4b0aa', ropa: '#7a6a5a', pants: '#5a4a3a', shoes: '#4a3a2a', barba: '#c8c4be', barbaLarga: true, cejaN: true, pieles: true };
const SCI = { skin: '#f0cfae', hair: 'corto', hairCol: '#8a7a6a', ropa: '#e8eef4', pants: '#3b4a5a', shoes: '#2a2a2a', bata: true, gafas: true };

// ---------- fondos ----------
const HORAS = {
  dia: { c1: '#8fbde6', c2: '#eaf2fa', m: '#b4c6dc', m2: '#d0dcea', n: '#f4f8fc', g1: '#f6f9fc', g2: '#d4deec', sol: [1500, 200, 70] },
  atardecer: { c1: '#e7866a', c2: '#fbd3a4', m: '#b88a98', m2: '#d4a8ac', n: '#fbe4dc', g1: '#fbeee6', g2: '#e6c8c0', sol: [1400, 560, 90, '#ffb070'] },
  noche: { c1: '#0e132c', c2: '#2a365a', m: '#2e3a5c', m2: '#3a4870', n: '#9aa8c8', g1: '#a8b4d0', g2: '#6a7894' },
  alba: { c1: '#f2a2b8', c2: '#ffe6d4', m: '#c4a0bc', m2: '#e0c0d0', n: '#fff4f4', g1: '#fff0f2', g2: '#f0d0d8', sol: [400, 700, 80, '#ffd0b0'] },
};
function campo(ctx, a, c, o) { const h = HORAS[o.hora || 'dia'];
  cieloG(ctx, c, h.c1, h.c2, { sol: h.sol, estrellas: o.hora === 'noche' ? 1 : 0, luna: o.hora === 'noche' ? [1560, 170, 54] : null });
  montes(ctx, c, h.m, h.n, 620, 0.18, 0); montes(ctx, c, h.m2, h.n, 760, 0.32, 9);
  if (o.humos) capa(ctx, c, 0.45, () => o.humos.forEach((x) => humo(ctx, a.t, x, 800, 1.2)));
  if (!o.sinBosque) bosque(ctx, c, 16, 860, 0.5, true, o.seed || 3, true);
  if (o.chozas) capa(ctx, c, 0.7, () => o.chozas.forEach(([x, s]) => choza(ctx, a.t, x, 900, s)));
  sueloG(ctx, c, h.g1, h.g2); }
// escena completa: fondo + personajes en capa 1 + clima + luz
function escena(ctx, a, o, fn) { const c = cam(a, o.z0 ?? 1, o.z1 ?? 1.07, o.fx ?? AW / 2, o.fy ?? AH / 2, o.temblor || 0); const noche = o.hora === 'noche';
  campo(ctx, a, c, o); if (noche) tinte(ctx, '#0a0f2a', 0.25);
  capa(ctx, c, 1, () => fn(c));
  if (noche) tinte(ctx, '#0a0f2a', 0.1); if (o.fuego) luzFuego(ctx, a.t, o.fuego[0], o.fuego[1], o.fuego[2] || 800, 1);
  if (o.hora === 'atardecer') tinte(ctx, '#ff9a50', 0.06); if (o.hora === 'alba') tinte(ctx, '#ff80a0', 0.05);
  if (o.nieve) nevada(ctx, a.t, o.nieve, o.viento ?? 1); if (o.rachas) rachas(ctx, a.t, o.rachas);
  vineta(ctx, noche ? 0.6 : 0.22); }
// fondo de pizarra/papel para datos
function dato(ctx, a, fn, c1, c2) { const c = cam(a, 1, 1.05); capa(ctx, c, 0.3, () => papelFondo(ctx, c1, c2)); capa(ctx, c, 1, () => fn(c)); vineta(ctx, 0.25, '60,30,10'); }
const tit = (ctx, t, t0, txt, x, y, size = 92, col = '#ffffff') => { const k = ph(t, t0, t0 + 0.35); if (k <= 0) return; ctx.save(); ctx.globalAlpha = Math.min(1, k * 1.6); ctx.translate(x, y); const s = back(k); ctx.scale(s, s); texto(ctx, txt, 0, 0, size, col); ctx.restore(); };
const plano = (ctx, txt, x, y, size, col = '#2a2230', align = 'center', font = 'Anton') => { ctx.save(); ctx.font = `${size}px ${font}`; ctx.textAlign = align; ctx.textBaseline = 'middle'; ctx.fillStyle = col; ctx.fillText(txt, x, y); ctx.restore(); };
const tumbado = (ctx, t, sp, x, y, s, pose, ang = Math.PI / 2) => { ctx.save(); ctx.translate(x, y); ctx.rotate(ang); P(ctx, t, sp, 0, 0, s, pose); ctx.restore(); };
const piel = (ctx, x, y, w, h, col = '#9a6a3e') => { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w / 2 - 20, y - h, x, y - h - 10); ctx.quadraticCurveTo(x + w / 2 + 20, y - h, x + w / 2, y); ctx.closePath(); volumen(ctx, col, x - w / 2, y - h, w, h, 4); ctx.strokeStyle = 'rgba(60,30,10,0.3)'; ctx.lineWidth = 4; for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.moveTo(x - w / 2 + 30 + i * (w - 60) / 5, y - 10); ctx.lineTo(x - w / 2 + 40 + i * (w - 60) / 5, y - h + 20); ctx.stroke(); } };
const coche = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, -90, 300, 70, 24); volumen(ctx, '#e8503a', -150, -90, 300, 70, 4); ctx.beginPath(); ctx.moveTo(-80, -90); ctx.lineTo(-50, -150); ctx.lineTo(60, -150); ctx.lineTo(90, -90); ctx.closePath(); volumen(ctx, '#e8503a', -80, -150, 170, 60, 4); rr(ctx, -40, -140, 46, 42, 6); ctx.fillStyle = '#bfe4ff'; ctx.fill(); rr(ctx, 16, -140, 50, 42, 6); ctx.fill(); for (const k of [-90, 90]) { ctx.beginPath(); ctx.arc(k, -20, 34, 0, 7); volumen(ctx, '#2a2a30', k - 34, -54, 68, 68, 4); } ctx.restore(); };
const nota = (ctx, t, x, y, i) => { const k = (t * 0.5 + i * 0.25) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); ctx.translate(x + Math.sin(t * 2 + i) * 30 + k * 120, y - k * 260); ctx.rotate(Math.sin(t * 3 + i) * 0.3); texto(ctx, i % 2 ? '♪' : '♫', 0, 0, 80, ['#ffd93d', '#7fd0ff', '#ff9ad0'][i % 3]); ctx.restore(); };
const zzz = (ctx, t, x, y) => { for (let i = 0; i < 3; i++) { const k = (t * 0.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(k * Math.PI); texto(ctx, 'Z', x + k * 90 + i * 10, y - k * 200, 50 + k * 40, '#dfe6ff'); ctx.restore(); } };
const brillos = (ctx, t, x, y, r = 140, col = '#ffe9a0') => { for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + t; const k = 0.5 + 0.5 * Math.sin(t * 5 + i); ctx.save(); ctx.translate(x + Math.cos(an) * r, y + Math.sin(an) * r * 0.6); ctx.scale(k, k); ctx.fillStyle = col; ctx.beginPath(); for (let j = 0; j < 8; j++) { const a2 = j / 8 * 6.283, rr2 = j % 2 ? 6 : 22; ctx.lineTo(Math.cos(a2) * rr2, Math.sin(a2) * rr2); } ctx.fill(); ctx.restore(); } };
const huesos = (ctx, x, y, s = 1, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.scale(s, s); rr(ctx, -110, -14, 220, 28, 12); volumen(ctx, '#efe6cc', -110, -14, 220, 28, 3); for (const k of [-1, 1]) for (const j of [-1, 1]) { ctx.beginPath(); ctx.arc(k * 112, j * 16, 22, 0, 7); volumen(ctx, '#efe6cc', k * 112 - 22, j * 16 - 22, 44, 44, 3); } ctx.restore(); };
const cartel = (ctx, x, y, txt, col, rot = 0) => { ctx.save(); ctx.translate(x, y); rr(ctx, -10, -260, 20, 260, 6); volumen(ctx, '#8a5a32', -10, -260, 20, 260, 3); ctx.rotate(rot); rr(ctx, -150, -300, 300, 90, 14); volumen(ctx, col, -150, -300, 300, 90, 4); plano(ctx, txt, 0, -254, 58, '#2a2230'); ctx.restore(); };

export const ancho = {};
const A = ancho;

// ===================== CAP 1 · THE SPEAR =====================
Object.assign(A, {
  0: (ctx, a) => escena(ctx, a, { z0: 1.02, z1: 1.2, fx: 960, fy: 520, nieve: 0.8, rachas: 1 }, () => { const t = a.t; const k = F(a, 0, 0.35);
    P(ctx, t, YOU, 520, 1180, 1.55, { mood: 'miedo', manoI: [-170, -330], manoD: [170, -340], mira: [0.5, 0], incl: -0.05 * k });
    P(ctx, t, NEA, 1440, 1180, 1.6, { mood: 'enfado', mira: [-0.6, 0], lado: -1, manoD: [-60, -230], manoI: [-200, -260], sostieneI: lanza(Math.PI + 0.05 + Math.sin(t * 9) * 0.01, 300) });
    vaho(ctx, t, 1340, 520, -1); vaho(ctx, t, 600, 540, 1, 0.7); signo(ctx, t, 0.4, 520, 330, '!', '#ff5a4a'); }),
  1: (ctx, a) => escena(ctx, a, { chozas: [[1500, 0.7]], humos: [1500], nieve: 0.4 }, () => { const t = a.t;
    for (let i = 0; i < 4; i++) P(ctx, t, [NEA, MUJ, NEA2, TEEN][i], 1150 + i * 150, 900, 0.62, { mood: 'neutral', mira: [-0.6, 0] });
    P(ctx, t, YOU, 620, 1000, 1.15, { mood: 'triste', mira: [0.3, -0.3], manoD: [60, -330], manoI: [-120, -200], cabeza: Math.sin(t * 1.5) * 0.06 });
    signo(ctx, t, 0.5, 760, 360, '?', '#ffd93d'); etiqueta(ctx, t, 0.9, 'SURVIVE 1 DAY?', 960, 150, 84); }),
  2: (ctx, a) => escena(ctx, a, { z0: 1.12, z1: 1.0, nieve: 1, rachas: 1.2, sinBosque: false }, () => { const t = a.t; const p = lerp(300, 820, U(a));
    P(ctx, t, YOU, p, 940, 0.5, { mood: 'miedo', anda: t * 7, manoI: [-80, -190], manoD: [80, -190] }); vaho(ctx, t, p + 20, 760, 1, 0.6);
    for (let i = 0; i < 12; i++) { ctx.fillStyle = 'rgba(150,170,200,0.5)'; ctx.beginPath(); ctx.ellipse(300 + i * 44, 950 + (i % 2) * 10, 12, 5, 0, 0, 7); ctx.fill(); }
    etiqueta(ctx, t, 0.4, 'ICE AGE EUROPE', 960, 160, 80, '#ffffff'); etiqueta(ctx, t, 0.9, '45,000 YEARS AGO', 960, 290, 64, '#ffd93d'); }),
  3: (ctx, a) => escena(ctx, a, { humos: [900, 1150, 1350], seed: 7, nieve: 0.5 }, () => { const t = a.t; const x = lerp(200, 700, U(a));
    for (let i = 0; i < 5; i++) pino(ctx, 820 + i * 220, 1010 + (i % 2) * 30, 1.5, true);
    P(ctx, t, YOU, x, 1000, 1.0, { mood: 'miedo', anda: t * 6, lado: 1, mira: [0.6, -0.2], manoI: [-110, -210], manoD: [120, -230] });
    signo(ctx, t, 1.2, x + 60, 470, '!', '#ffd93d'); }),
  4: (ctx, a) => escena(ctx, a, { z0: 1, z1: 1.05 }, () => { const t = a.t;
    P(ctx, t, YOU, 700, 960, 1.05, { mood: 'sorpresa', mira: [0.5, 0.1] }); P(ctx, t, NEA, 1200, 960, 0.97, { mood: 'enfado', ancho: 1.3, mira: [-0.5, -0.1], manoI: [-180, -200], manoD: [180, -200] });
    const k = F(a, 0.1, 0.4); ctx.strokeStyle = '#e8503a'; ctx.lineWidth = 8; ctx.setLineDash([22, 16]);
    ctx.beginPath(); ctx.moveTo(560, 960 - 440 * 1.05); ctx.lineTo(560 + 240 * k, 960 - 440 * 1.05); ctx.moveTo(1060, 960 - 440 * 0.97); ctx.lineTo(1060 + 300 * k, 960 - 440 * 0.97); ctx.stroke(); ctx.setLineDash([]);
    etiqueta(ctx, t, 0.6, `5'5"`, 1520, 520, 80); etiqueta(ctx, t, 1.2, 'BUILT LIKE A WRESTLER', 960, 140, 76, '#ffffff'); }),
  5: (ctx, a) => escena(ctx, a, { chozas: [[1600, 0.6]] }, () => { const t = a.t;
    P(ctx, t, YOU, 500, 1000, 1.1, { mood: 'neutral', mira: [0.5, -0.5], manoD: [80, -380], manoI: [-80, -220] });
    const k = ph(t, 0.3, 0.7); ctx.save(); ctx.globalAlpha = k; for (const [x, y, r] of [[640, 470, 14], [690, 420, 22]]) { ctx.beginPath(); ctx.arc(x, y, r, 0, 7); volumen(ctx, '#ffffff', x - r, y - r, r * 2, r * 2, 3); }
    ctx.beginPath(); ctx.ellipse(1080, 320, 360, 230, 0, 0, 7); volumen(ctx, '#ffffff', 720, 90, 720, 460, 5); ctx.restore();
    if (k > 0.5) { ctx.save(); ctx.beginPath(); ctx.ellipse(1080, 320, 350, 220, 0, 0, 7); ctx.clip(); P(ctx, t, { ...NEA, ropa: '#8a7a6a' }, 1080, 620, 0.62, { mood: 'enfado', boca: 'grito', manoD: [160, -330], sostieneD: (c) => { c.save(); c.rotate(-0.6); rr(c, -20, -140, 40, 200, 20); volumen(c, '#8a5a32', -20, -140, 40, 200, 3); c.restore(); } }); bocadillo(ctx, t, 0.9, 1270, 210, 'UGH!', 56); ctx.restore(); }
    sello(ctx, t, 1.6, 'MYTH?', 1080, 520, 90); }),
  6: (ctx, a) => escena(ctx, a, { chozas: [[1700, 0.55]] }, () => { const t = a.t;
    ctx.save(); rr(ctx, 560, 180, 900, 520, 20); volumen(ctx, '#c9a26a', 560, 180, 900, 520, 6); ctx.restore();
    ['MYTH 1', 'MYTH 2', 'MYTH 3'].forEach((m, i) => { const k = ph(t, 0.3 + i * 0.4, 0.6 + i * 0.4); if (k <= 0) return; ctx.save(); ctx.translate(720 + i * 290, 420); ctx.scale(back(k), back(k)); tarjeta(ctx, 0, 0, 230, 300, ['#fff3c4', '#d8f0ff', '#ffe0e8'][i], (i - 1) * 0.05); plano(ctx, m, 0, -20, 50); plano(ctx, '?', 0, 70, 90, '#e8503a'); ctx.restore(); });
    P(ctx, t, YOU, 380, 1000, 1.0, { mood: 'feliz', habla: true, manoD: [220, -330], mira: [0.6, -0.2] }); P(ctx, t, NEA, 1600, 1000, 0.95, { mood: 'neutral', mira: [-0.6, -0.2], sostieneD: lanza(-1.5, 500) }); }),
  7: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0, 0.4));
    craneo(ctx, 640, 620, 1.5 * k + 0.01, 'neandertal'); ctx.save(); ctx.globalAlpha = F(a, 0.2, 0.45); cerebro(ctx, t, 610, 470, 0.9); ctx.restore();
    tarjeta(ctx, 1380, 520, 640, 420, '#fbf6ea', 0.03); plano(ctx, 'NEANDERTHAL BRAIN', 1380, 400, 52, '#6a4a2a'); const n = Math.round(1500 * ease(F(a, 0.3, 0.7))); plano(ctx, n.toLocaleString('en-US') + ' cc', 1380, 540, 150, '#e8503a');
    etiqueta(ctx, t, 1.0, 'MYTH 1: DUMB BRUTES', 960, 130, 70); }),
  8: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0, 0.4));
    cerebro(ctx, t, 600, 520, 1.15 * k + 0.01, '#f3a6b8'); cerebro(ctx, t, 1320, 520, 1.25 * k + 0.01, '#f0b088');
    plano(ctx, 'YOU', 600, 790, 70); plano(ctx, '~1,350 cc', 600, 870, 56, '#6a4a2a'); plano(ctx, 'NEANDERTHAL', 1320, 790, 70); plano(ctx, '~1,500 cc', 1320, 870, 56, '#6a4a2a');
    const k2 = F(a, 0.45, 0.6); if (k2 > 0) { ctx.save(); ctx.translate(960, 520); ctx.scale(back(k2), back(k2)); texto(ctx, '≤', 0, 0, 160, '#ffd93d'); ctx.restore(); } }),
  9: (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.15, fx: 1300 }, () => { const t = a.t; const mx = Math.sin(t * 1.1) * 0.7;
    P(ctx, t, YOU, 520, 980, 0.8, { mood: 'miedo', mira: [0.6, 0], manoI: [-100, -180], manoD: [100, -180] });
    P(ctx, t, NEA, 1380, 1500, 2.0, { mood: 'enfado', mira: [-0.7, mx * 0.4 + 0.2], cabeza: -0.08, sostieneD: lanza(-1.4, 600) });
    const ky = 940 - 380 * 0.8 + 380 * 0.8 * (0.5 + 0.5 * Math.sin(t * 1.1)); ctx.save(); ctx.globalAlpha = 0.5; ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 6; ctx.setLineDash([14, 12]); ctx.beginPath(); ctx.moveTo(380, ky); ctx.lineTo(660, ky); ctx.stroke(); ctx.restore(); }),
  10: (ctx, a) => escena(ctx, a, { humos: [600] }, () => { const t = a.t;
    choza(ctx, t, 960, 900, 1.15); asoma(ctx, t, 925, 900, 0.42, NINA, F(a, 0.1, 0.3), [0.5, 0.1]); asoma(ctx, t, 1000, 900, 0.36, NINO, F(a, 0.25, 0.45), [0.6, 0]);
    P(ctx, t, NEA, 1520, 1010, 1.0, { mood: 'neutral', lado: -1, mira: [0.6, 0], sostieneD: lanza(-1.4, 520) }); P(ctx, t, MUJ, 420, 1000, 0.95, { mood: 'neutral', mira: [0.6, 0], sostieneI: fardoF(0.5), manoI: [-90, -230] }); }),
  11: (ctx, a) => escena(ctx, a, { z0: 1.04, z1: 1.1 }, () => { const t = a.t; const k = ease(F(a, 0.35, 0.75));
    P(ctx, t, YOU, 650, 990, 1.15, { mood: k > 0.5 ? 'neutral' : 'miedo', manoI: [160, -300], manoD: [250, -280], mira: [0.6, 0] });
    for (const [x, y] of [[650 + 160 * 1.15, 990 - 300 * 1.15], [650 + 250 * 1.15, 990 - 280 * 1.15]]) brillos(ctx, t, x, y, 50, '#fff6c0');
    P(ctx, t, NEA, 1350, 990, 1.1, { mood: k > 0.6 ? 'neutral' : 'enfado', lado: -1, mira: [-0.6, 0.1], manoI: [-200, lerp(-260, -160, k)], sostieneI: lanza(Math.PI + lerp(0.02, 0.45, k), 330) }); }),
  12: (ctx, a) => escena(ctx, a, {}, () => { const t = a.t;
    P(ctx, t, YOU, 650, 990, 1.1, { mood: 'feliz', habla: true, mira: [0.6, 0], manoD: [160, -300] }); P(ctx, t, NEA, 1290, 990, 1.05, { mood: 'neutral', mira: [-0.6, 0], sostieneD: lanza(-1.45, 520) });
    bocadillo(ctx, t, 0.4, 760, 380, 'HI?', 64); bocadillo(ctx, t, 1.0, 1200, 380, '???', 64); etiqueta(ctx, t, 1.6, 'NOW YOU HAVE TO TALK', 960, 150, 70, '#ffffff'); }),
});

// ===================== CAP 2 · CAN HE TALK? =====================
Object.assign(A, {
  13: (ctx, a) => escena(ctx, a, { chozas: [[1700, 0.6]] }, () => { const t = a.t; const k = F(a, 0.45, 0.6);
    P(ctx, t, YOU, 620, 990, 1.1, { mood: 'feliz', habla: U(a) < 0.5, manoD: [200, -320], manoI: [-180, -300], mira: [0.6, 0] });
    P(ctx, t, NEA, 1300, 990, 1.1, { mood: 'neutral', mira: [-0.5, -0.2], cabeza: lerp(0, -0.32, ease(k)), sostieneD: lanza(-1.45, 520) });
    bocadillo(ctx, t, 0.2, 720, 330, 'HELLO!', 56); bocadillo(ctx, t, 0.7, 520, 220, 'FRIEND!', 56); bocadillo(ctx, t, 1.2, 760, 150, 'PEACE!', 56); signo(ctx, t, 1.8, 1310, 340, '?', '#ffd93d'); }),
  14: (ctx, a) => escena(ctx, a, {}, () => { const t = a.t;
    P(ctx, t, NEA, 1150, 1080, 1.4, { mood: 'feliz', habla: true, mira: [-0.4, -0.1], manoI: [-200, -360], manoD: [180, -300] });
    for (let i = 0; i < 5; i++) nota(ctx, t, 1000, 520, i); P(ctx, t, YOU, 520, 990, 1.0, { mood: 'sorpresa', mira: [0.6, -0.1], manoD: [60, -360] }); signo(ctx, t, 1.0, 560, 450, '?', '#ffd93d'); }),
  15: (ctx, a) => dato(ctx, a, () => { const t = a.t; mapa(ctx, t, 960, 560, 1300, 760, [[-500, -120, 380, 220], [100, -260, 520, 160], [-100, 200, 260, 160, 0.4], [420, 120, 200, 260], [330, -30, 120, 160]], [300, 60], F(a, 0.2, 0.5));
    etiqueta(ctx, t, 0.8, 'KEBARA CAVE, ISRAEL', 960, 120, 70); etiqueta(ctx, t, 1.3, 'KEBARA 2 SKELETON', 1300, 900, 54, '#ffffff'); }),
  16: (ctx, a) => dato(ctx, a, () => { const t = a.t; const c1 = '#7a5a3a';
    ctx.save(); rr(ctx, 200, 260, 1520, 620, 40); volumen(ctx, '#9a7a52', 200, 260, 1520, 620, 6); ctx.fillStyle = '#86683f'; for (let i = 0; i < 30; i++) { ctx.beginPath(); ctx.arc(240 + hash(i) * 1440, 300 + hash(i + 9) * 540, 6 + hash(i + 3) * 10, 0, 7); ctx.fill(); } ctx.restore();
    ctx.save(); ctx.strokeStyle = '#efe6cc'; ctx.lineWidth = 22; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(760, 560); ctx.lineTo(1260, 560); for (let i = 0; i < 6; i++) { ctx.moveTo(900 + i * 40, 560); ctx.quadraticCurveTo(910 + i * 40, 480, 940 + i * 40, 470); ctx.moveTo(900 + i * 40, 560); ctx.quadraticCurveTo(910 + i * 40, 640, 940 + i * 40, 650); } ctx.moveTo(1260, 560); ctx.lineTo(1500, 500); ctx.moveTo(1260, 560); ctx.lineTo(1500, 640); ctx.moveTo(900, 520); ctx.lineTo(1080, 380); ctx.moveTo(900, 600); ctx.lineTo(1080, 760); ctx.stroke(); ctx.restore();
    craneo(ctx, 600, 560, 0.75, 'neandertal'); hioides(ctx, 735, 600, 0.18 + 0.02 * Math.sin(t * 5), '#fff6c8'); rodea(ctx, 735, 600, 70, 56, F(a, 0.35, 0.6), '#ffd93d');
    flecha(ctx, 600, 920, 720, 650, F(a, 0.5, 0.7), '#ffd93d', -60); etiqueta(ctx, t, 1.4, 'HYOID BONE', 560, 960, 56); etiqueta(ctx, t, 0.6, '~60,000 YEARS OLD', 960, 150, 66, '#ffffff'); lupa(ctx, 1500 + Math.sin(t) * 20, 330, 0.9); }),
  17: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0, 0.35));
    hioides(ctx, lerp(200, 560, k), 500, 1.4); hioides(ctx, lerp(1720, 1360, k), 500, 1.4, '#f6efdc'); plano(ctx, 'NEANDERTHAL', 560, 700, 64); plano(ctx, 'YOU', 1360, 700, 64);
    const k2 = F(a, 0.4, 0.55); if (k2 > 0) { ctx.save(); ctx.translate(960, 500); ctx.scale(back(k2), back(k2)); texto(ctx, '≈', 0, 0, 220, '#5ec46a'); ctx.restore(); }
    P(ctx, t, YOU, 960, 1180, 0.7, { mood: 'sorpresa', mira: [0, -0.5] }); etiqueta(ctx, t, 1.2, 'ALMOST IDENTICAL', 960, 150, 74); }),
  18: (ctx, a) => dato(ctx, a, () => { const t = a.t; adn(ctx, t, 960, 520, 1500, 260, { n: 26, resalta: F(a, 0.3, 0.4) > 0 ? [10, 15] : null });
    const k = F(a, 0.35, 0.5); if (k > 0) rodea(ctx, 1020, 520, 280, 200, k, '#e8503a'); etiqueta(ctx, t, 1.0, 'FOXP2', 1020, 820, 100, '#ffd93d'); etiqueta(ctx, t, 0.4, 'A GENE LINKED TO SPEECH', 960, 150, 64, '#ffffff'); }, '#1a2240', '#2a3460'),
  19: (ctx, a) => dato(ctx, a, () => { const t = a.t;
    tarjeta(ctx, 960, 540, 1300, 700, '#fbf6ea', -0.01); plano(ctx, 'THE HARDWARE WAS THERE', 960, 280, 78, '#2a2230');
    const items = [['HYOID BONE', (x, y) => hioides(ctx, x, y, 0.45)], ['FOXP2 GENE', (x, y) => adn(ctx, t, x, y, 220, 90, { n: 10 })], ['BIG BRAIN', (x, y) => cerebro(ctx, t, x, y, 0.5)]];
    items.forEach(([n, f], i) => { const k = F(a, 0.15 + i * 0.18, 0.3 + i * 0.18); if (k <= 0) return; const x = 560 + i * 400; ctx.save(); ctx.globalAlpha = k; f(x, 510); plano(ctx, n, x, 650, 44, '#6a4a2a'); ctx.restore(); ctx.save(); ctx.translate(x + 120, 420); ctx.scale(back(k), back(k)); texto(ctx, '✓', 0, 0, 90, '#5ec46a'); ctx.restore(); });
    const k = F(a, 0.7, 0.85); if (k > 0) { ctx.save(); ctx.globalAlpha = k; plano(ctx, 'WORDS? SONGS? BOTH?', 960, 780, 56, '#e8503a'); ctx.restore(); } }),
  20: (ctx, a) => escena(ctx, a, { fuego: [960, 860, 600] }, () => { const t = a.t; const u = U(a);
    fuego(ctx, t, 960, 940, 0.9); chispas(ctx, t, 960, 820, 8);
    const ap = u < 0.35 ? [260, -260] : [40, -420];
    P(ctx, t, YOU, 520, 1000, 1.1, { mood: u < 0.5 ? 'neutral' : 'feliz', manoD: ap, mira: u < 0.35 ? [0.6, 0.3] : [0.5, 0], boca: u > 0.35 && u < 0.5 ? 'o' : undefined });
    const k = F(a, 0.55, 0.8); P(ctx, t, NEA, 1420, 1000, 1.05, { mood: k > 0.5 ? 'feliz' : 'neutral', mira: [-0.6, 0], manoI: [-180, lerp(-200, -440, k)], sostieneI: carne(0.2) }); if (k > 0.9) signo(ctx, t, a.d * 0.8, 1240, 360, '!', '#ffd93d'); }),
  21: (ctx, a) => escena(ctx, a, { fuego: [960, 860, 600] }, () => { const t = a.t;
    fuego(ctx, t, 960, 940, 0.8); P(ctx, t, YOU, 600, 1000, 1.1, { mood: 'feliz', cabeza: Math.sin(t * 8) * 0.12 * (U(a) < 0.6 ? 1 : 0), sostieneD: carne(0), manoD: [150, -300], mira: [0.5, 0] });
    P(ctx, t, NEA, 1330, 1000, 1.1, { mood: 'feliz', boca: 'sonrisa', mira: [-0.6, 0], manoD: [160, -380] }); brillos(ctx, t, 960, 400, 220); etiqueta(ctx, t, 0.9, 'GESTURES WORK', 960, 150, 72); }),
  22: (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.08, fx: 1300, nieve: 0.5, chozas: [[300, 0.6]] }, () => { const t = a.t; const u = U(a);
    P(ctx, t, NEA, lerp(1000, 1700, u), 990, 1.0, { mood: 'neutral', anda: t * 8, lado: 1, manoI: [-60, -360], sostieneD: lanza(-1.3, 520) }); if (u < 0.3) bocadillo(ctx, t, 0.1, lerp(1000, 1700, u), 420, 'GRAH!', 50);
    P(ctx, t, YOU, lerp(500, 1300, Math.max(0, u - 0.15)), 1000, 1.0, { mood: 'sorpresa', anda: u > 0.15 ? t * 9 : null, lado: 1, mira: [0.6, 0] }); }),
});

// ===================== CAP 3 · THE HUNT =====================
Object.assign(A, {
  23: (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.06, nieve: 0.6, rachas: 1, sinBosque: true }, () => { const t = a.t;
    [NEA, NEA2, NEA3, MUJ, NEA2, NEA].forEach((sp, i) => { const x = 300 + i * 230, y = 940 + (i % 2) * 20; P(ctx, t, sp, x, y, 0.82, { mood: 'enfado', mira: [0.6, 0], sostieneD: lanza(-1.35 + i * 0.03, 480) }); vaho(ctx, t + i, x + 30, y - 300, 1, 0.7); });
    P(ctx, t, YOU, 1700, 980, 0.86, { mood: 'miedo', mira: [-0.6, 0], manoI: [-90, -200], manoD: [90, -200] }); }),
  24: (ctx, a) => dato(ctx, a, () => { const t = a.t;
    tarjeta(ctx, 560, 540, 700, 640, '#fbf6ea', -0.02); tarjeta(ctx, 1360, 540, 700, 640, '#fbf6ea', 0.02);
    ctx.save(); ctx.translate(560, 560); lanza(-0.0, 600)(ctx); ctx.restore(); ctx.save(); ctx.translate(1360, 560); ctx.scale(0.75, 0.6); lanza(0, 600)(ctx); ctx.restore();
    plano(ctx, 'THRUSTING SPEAR', 560, 330, 56); plano(ctx, 'HEAVY · STAB UP CLOSE', 560, 760, 40, '#6a4a2a'); plano(ctx, 'LIGHT JAVELIN', 1360, 330, 56); plano(ctx, 'THROWN FROM AFAR', 1360, 760, 40, '#6a4a2a');
    tachon(ctx, 1360, 560, 420, F(a, 0.4, 0.6)); const k = F(a, 0.6, 0.75); if (k > 0) { ctx.save(); ctx.translate(820, 330); ctx.scale(back(k), back(k)); texto(ctx, '✓', 0, 0, 120, '#5ec46a'); ctx.restore(); } }),
  25: (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.12, fx: 1100, fy: 800, sinBosque: true }, () => { const t = a.t;
    for (let i = 0; i < 7; i++) bisonte(ctx, t + i, 700 + i * 170 + hash(i) * 60, 860 + hash(i + 2) * 40, 0.32 + hash(i + 5) * 0.05, { dir: i % 3 ? 1 : -1, pasta: 1 });
    const k = F(a, 0.4, 0.6); if (k > 0) { ctx.save(); ctx.globalAlpha = k; coche(ctx, 1500, 520, 0.8); texto(ctx, '<', 1290, 470, 120, '#ffd93d'); bisonte(ctx, t, 1080, 560, 0.42, {}); ctx.restore(); }
    etiqueta(ctx, t, 1.4, 'HEAVIER THAN A SMALL CAR', 960, 150, 70); }),
  26: (ctx, a) => escena(ctx, a, { sinBosque: true }, () => { const t = a.t;
    bisonte(ctx, t, 1600, 900, 0.34, { pasta: 1 }); const k = F(a, 0.2, 0.7); ctx.save(); ctx.strokeStyle = '#e8503a'; ctx.lineWidth = 10; ctx.setLineDash([24, 18]); ctx.beginPath(); const N = 40; for (let i = 0; i <= N * k; i++) { const u = i / N; const x = lerp(700, 1480, u), y = 980 - Math.sin(u * 3.14) * 40 + Math.sin(u * 14) * 10; i ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); ctx.restore();
    P(ctx, t, NEA, 720, 1000, 1.05, { mood: 'enfado', habla: true, manoD: [200, -280], mira: [0.6, 0.1], sostieneI: lanza(-1.4, 480) }); P(ctx, t, YOU, 280, 1010, 1.0, { mood: 'miedo', mira: [0.7, 0], manoD: [40, -330] });
    etiqueta(ctx, t, 1.2, "ARM'S REACH", 1450, 620, 60, '#ffffff'); }),
  27: (ctx, a) => escena(ctx, a, { z0: 1.1, z1: 1.22, fx: 700, fy: 640, sinBosque: true, nieve: 0.3 }, () => { const t = a.t; const lat = 1 + 0.06 * Math.max(0, Math.sin(t * 9));
    for (let i = 0; i < 5; i++) bisonte(ctx, t + i, 1250 + i * 130, 880 + (i % 2) * 20, 0.24, { pasta: 1 });
    ctx.save(); ctx.translate(640, 1080); ctx.scale(lat, lat); ctx.translate(-640, -1080); P(ctx, t, YOU, 640, 1080, 1.2, { sentado: 1, mood: 'miedo', mira: [0.7, 0], manoI: [-120, -150], manoD: [140, -150], incl: 0.1 }); ctx.restore();
    vaho(ctx, t, 700, 600, 1, 1.2); corazon(ctx, 980, 380, 0.7 * lat); P(ctx, t, NEA2, 300, 1080, 1.1, { sentado: 1, mood: 'enfado', mira: [0.7, 0], sostieneD: lanza(-1.2, 420) }); }),
  28: (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.12, temblor: 6, sinBosque: true, rachas: 2 }, () => { const t = a.t; const off = U(a) * 300;
    for (let i = 0; i < 4; i++) bisonte(ctx, t, 1500 + i * 160 - off * 0.3, 880, 0.3, { corre: t * 10 + i, dir: 1 });
    [NEA, NEA2, MUJ, NEA3].forEach((sp, i) => P(ctx, t, sp, 260 + i * 260 + off * 0.5, 980 + (i % 2) * 20, 0.8, { mood: 'enfado', anda: t * 14 + i, lado: 1, sostieneD: lanza(-0.25, 480) }));
    P(ctx, t, YOU, 160 + off * 0.4, 1040, 1.0, { mood: 'esfuerzo', anda: t * 15, lado: 1, manoI: [-120, -240], manoD: [120, -240] }); vaho(ctx, t, 220 + off * 0.4, 640, 1); }),
  29: (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.15, fx: 900, sinBosque: true, nieve: 0.4 }, () => { const t = a.t; const k = F(a, 0.25, 0.45);
    bisonte(ctx, t, 1000, 960, 0.85, { ira: k > 0.5, corre: k > 0.5 ? t * 8 : null });
    P(ctx, t, NEA, lerp(380, 640, ease(k)), 960, 1.0, { mood: 'enfado', boca: 'grito', salto: Math.sin(k * Math.PI) * 160, incl: 0.2, manoD: [220, -260], manoI: [120, -280], sostieneD: lanza(-0.25 + k * 0.3, 520) });
    impacto(ctx, t, 900, 720, F(a, 0.45, 0.7), 150, '#ffd93d'); }),
  30: (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.2, fx: 700, temblor: 4, sinBosque: true }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.9));
    bisonte(ctx, t, lerp(1500, 1050, k), 990, lerp(0.8, 1.0, k), { dir: -1, ira: true, embiste: 0.8, corre: t * 9 });
    P(ctx, t, YOU, 520, 1010, 1.1, { mood: 'miedo', boca: 'grito', manoI: [-180, -420], manoD: [180, -420], mira: [0.7, 0] }); signo(ctx, t, 0.3, 520, 380, '!!', '#ff5a4a'); }),
  31: (ctx, a) => escena(ctx, a, { z0: 1.12, z1: 1.2, fx: 900, fy: 800, sinBosque: true, temblor: U(a) < 0.15 ? 12 : 0 }, () => { const t = a.t;
    tumbado(ctx, t, YOU, 1120, 960, 1.05, { mood: 'miedo', cierra: true, manoI: [-180, -120], manoD: [180, -140] }, -Math.PI / 2);
    mareo(ctx, t, 1120 - 380 * 1.05 + 20, 900, 100); impacto(ctx, t, 900, 920, F(a, 0, 0.25), 220);
    salpica(ctx, 1000, 950, F(a, 0, 0.3), '#ffffff', 12, 240); etiqueta(ctx, t, 0.6, 'KNOCKED FLAT', 960, 160, 90, '#ff5a4a', '#ffffff'); }),
  32: (ctx, a) => escena(ctx, a, { sinBosque: true }, () => { const t = a.t; const k = F(a, 0.2, 0.6);
    bisonte(ctx, t, lerp(1300, 2300, F(a, 0.3, 1)), 880, 0.5, { corre: t * 10 });
    tumbado(ctx, t, YOU, 420, 1020, 0.75, { mood: 'triste', manoI: [-160, -100] }, -Math.PI / 2); mareo(ctx, t, 140, 980, 60);
    P(ctx, t, NEA, 1000, 1000, 1.1, { mood: 'neutral', manoD: [lerp(60, 140, Math.sin(t * 10) * 0.5 + 0.5), -320], manoI: [-180, -200], incl: lerp(0.3, 0, ease(k)), mira: [0.3, 0], sostieneI: lanza(-1.4, 500) });
    salpica(ctx, 1080, 640, F(a, 0.25, 0.5), '#ffffff', 8, 120); etiqueta(ctx, t, 1.2, 'SHRUGS IT OFF', 1000, 160, 72); }),
  33: (ctx, a) => dato(ctx, a, () => { const t = a.t; tarjeta(ctx, 760, 540, 900, 740, '#fbf6ea', -0.02);
    plano(ctx, 'FOSSIL INJURY REPORT', 760, 250, 64, '#2a2230'); ['Broken ribs', 'Head injuries', 'Crushed arms'].forEach((l, i) => { const k = F(a, 0.15 + i * 0.15, 0.3 + i * 0.15); if (k <= 0) return; ctx.save(); ctx.globalAlpha = k; plano(ctx, '✗', 430, 420 + i * 130, 70, '#e8503a'); plano(ctx, l, 500, 420 + i * 130, 66, '#2a2230', 'left', 'Poppins'); ctx.restore(); });
    const k = F(a, 0.6, 0.8); if (k > 0) { ctx.save(); ctx.globalAlpha = k; tarjeta(ctx, 1480, 520, 520, 520, '#ffe9c4', 0.05); bisonte(ctx, t, 1480, 680, 0.45, { ira: true, embiste: 0.6, dir: -1 }); P(ctx, t, { ...YOU, sombrero: 'gorra' }, 1430, 460, 0.38, { mood: 'miedo', salto: 40 }); plano(ctx, 'LIKE RODEO RIDERS', 1480, 740, 40, '#6a4a2a'); ctx.restore(); } }),
  34: (ctx, a) => dato(ctx, a, () => { const t = a.t; rayosX(ctx, t, 760, 540, 1.1, F(a, 0.1, 0.7)); craneo(ctx, 1400, 460, 0.9, 'neandertal'); const k = F(a, 0.4, 0.6); ctx.save(); ctx.strokeStyle = '#e8503a'; ctx.lineWidth = 7; ctx.beginPath(); ctx.moveTo(1340, 340); ctx.lineTo(1370 * 1, 340 + 60 * k); ctx.lineTo(1350, 340 + 110 * k); ctx.stroke(); ctx.restore();
    etiqueta(ctx, t, 0.9, 'SCARS OF THE HUNT', 1400, 760, 68); }, '#1a2032', '#2a3448'),
  35: (ctx, a) => escena(ctx, a, { hora: 'atardecer', z0: 1.0, z1: 1.06, sinBosque: false, humos: [1600] }, () => { const t = a.t; const u = U(a);
    ciervo(ctx, t, lerp(1300, 2200, u), 900, 0.55, { corre: t * 9 }); ciervo(ctx, t + 1, lerp(1500, 2400, u), 920, 0.5, { corre: t * 9 + 1 });
    P(ctx, t, NEA, 760, 990, 1.0, { mood: 'feliz', anda: t * 7, lado: 1, manoI: [-80, -400], sostieneI: (c) => ciervo(c, t, 0, 140, 0.32, { dir: -1 }) }); P(ctx, t, NEA2, 420, 1000, 0.95, { mood: 'feliz', anda: t * 7 + 1, lado: 1, sostieneD: lanza(-1.2, 480) });
    P(ctx, t, YOU, 1100, 1010, 0.95, { mood: 'feliz', anda: t * 8, lado: 1 }); }),
});

// ===================== CAP 4 · BRAINS VS BRAWN =====================
Object.assign(A, {
  36: (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[400, 0.6], [1600, 0.7]], humos: [1000] }, () => { const t = a.t;
    P(ctx, t, NEA, 1250, 1000, 1.05, { mood: 'feliz', anda: t * 6, lado: -1, manoI: [-120, -470], manoD: [120, -470], sostieneI: (c) => { c.save(); c.translate(120, -40); c.beginPath(); c.ellipse(0, 0, 180, 70, 0, 0, 7); volumen(c, '#a8452e', -180, -70, 360, 140, 4); c.restore(); } });
    P(ctx, t, YOU, 650, 1000, 1.05, { mood: 'esfuerzo', aplasta: 0.6 + 0.4 * Math.sin(t * 6), manoI: [-90, -150], manoD: [90, -150], sostieneD: (c) => { c.beginPath(); c.ellipse(-60, 40, 70, 40, 0, 0, 7); volumen(c, '#a8452e', -130, 0, 140, 80, 3); } });
    etiqueta(ctx, t, 1.0, 'THE WEAKEST ONE HERE', 960, 150, 70); }),
  37: (ctx, a) => escena(ctx, a, { hora: 'atardecer', z0: 1.05, z1: 1.15, fx: 900 }, () => { const t = a.t; const k = F(a, 0.3, 0.6);
    P(ctx, t, NEA, 900, 1100, 1.35, { mood: 'esfuerzo', ancho: 1.35, manoD: [200, -400], manoI: [-200, -280], sostieneD: (c) => { if (k < 0.8) { c.beginPath(); c.arc(0, -20, 70, 0, 7); volumen(c, '#9a948c', -70, -90, 140, 140, 4); } } });
    salpica(ctx, 900 + 270, 1100 - 560, F(a, 0.55, 0.85), '#9a948c', 10, 220); impacto(ctx, t, 1170, 540, F(a, 0.55, 0.8), 120);
    etiqueta(ctx, t, 0.4, 'THICKER BONES', 400, 300, 60, '#ffffff'); etiqueta(ctx, t, 0.9, 'MASSIVE GRIP', 1500, 300, 60); }),
  38: (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[1600, 0.65]] }, () => { const t = a.t; const k = ease(F(a, 0.35, 0.65));
    P(ctx, t, YOU, 650, 1000, 1.05, { mood: k < 0.5 ? 'esfuerzo' : 'sorpresa', aplasta: k < 0.5 ? 0.5 : 0, manoI: [-110, k < 0.5 ? -180 : -300], manoD: [110, k < 0.5 ? -180 : -300] });
    if (k < 0.5) fardo(ctx, 650, 1000 - 180 * 1.05 + 70, 0.75); P(ctx, t, TEEN, lerp(1300, 900, k), 1000, 0.92, { mood: 'feliz', boca: 'sonrisa', mira: [-0.6, 0], manoD: [0, -460], sostieneD: k >= 0.5 ? fardoF(0.8) : null }); }),
  39: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.3, 0.8)); const ang = lerp(-0.2, 0.18, k);
    ctx.save(); ctx.translate(960, 820); rr(ctx, -20, -380, 40, 380, 10); volumen(ctx, '#8a5a32', -20, -380, 40, 380, 4); rr(ctx, -160, -10, 320, 40, 12); volumen(ctx, '#6b4a2e', -160, -10, 320, 40, 4);
    ctx.translate(0, -380); ctx.rotate(ang); rr(ctx, -500, -14, 1000, 28, 12); volumen(ctx, '#8a5a32', -500, -14, 1000, 28, 4);
    for (const s of [-1, 1]) { ctx.save(); ctx.translate(s * 460, 0); ctx.rotate(-ang); ctx.strokeStyle = '#5a3a22'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(-120, 180); ctx.moveTo(0, 0); ctx.lineTo(120, 180); ctx.stroke(); rr(ctx, -150, 180, 300, 30, 12); volumen(ctx, '#c9a26a', -150, 180, 300, 30, 4);
      if (s < 0) { ctx.beginPath(); ctx.arc(0, 120, 70, 0, 7); volumen(ctx, '#9a948c', -70, 50, 140, 140, 4); plano(ctx, 'BRAWN', 0, 290, 50); } else { cerebro(ctx, t, 0, 110, 0.45); plano(ctx, 'BRAINS', 0, 290, 50); } ctx.restore(); }
    ctx.restore(); etiqueta(ctx, t, 0.3, 'BRAINS VS BRAWN?', 960, 140, 76); }),
  40: (ctx, a) => escena(ctx, a, { hora: 'atardecer', fuego: [1100, 860, 600] }, () => { const t = a.t;
    abedul(ctx, t, 320, 960, 1.1); abedul(ctx, t + 2, 520, 980, 0.8); fuego(ctx, t, 1150, 960, 0.75); chispas(ctx, t, 1150, 860, 6);
    P(ctx, t, MUJ, 860, 1020, 1.1, { sentado: 1, mood: 'neutral', mira: [0.6, 0.4], manoD: [200, -170], sostieneD: corteza('#f4f1ea', 0.2 + Math.sin(t * 2) * 0.1) });
    P(ctx, t, YOU, 1560, 1000, 0.95, { mood: 'sorpresa', mira: [-0.6, 0.2] }); etiqueta(ctx, t, 1.0, 'BIRCH BARK', 400, 200, 60); }),
  41: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = F(a, 0.2, 0.7);
    ctx.save(); ctx.translate(960, 560); rr(ctx, -700, -24, 900, 48, 22); volumen(ctx, '#8a5a32', -700, -24, 900, 48, 4);
    ctx.beginPath(); ctx.moveTo(150, -80); ctx.lineTo(560, 0); ctx.lineTo(150, 80); ctx.quadraticCurveTo(100, 0, 150, -80); ctx.closePath(); volumen(ctx, '#8f8a84', 100, -80, 460, 160, 5);
    ctx.save(); ctx.beginPath(); ctx.rect(60, -120, 260 * k, 240); ctx.clip(); rr(ctx, 60, -64, 220, 128, 50); volumen(ctx, '#1e1a1a', 60, -64, 220, 128, 4); ctx.strokeStyle = '#a07448'; ctx.lineWidth = 8; for (let i = 0; i < 5; i++) { ctx.beginPath(); ctx.moveTo(80 + i * 40, -66); ctx.lineTo(110 + i * 40, 66); ctx.stroke(); } ctx.restore();
    for (let i = 0; i < 3; i++) { const kk = (t * 0.5 + i / 3) % 1; ctx.beginPath(); ctx.ellipse(120 + i * 60, 64 + kk * 120, 10, 16 + kk * 10, 0, 0, 7); ctx.fillStyle = `rgba(30,26,26,${1 - kk})`; ctx.fill(); } ctx.restore();
    etiqueta(ctx, t, 0.5, 'BIRCH TAR = GLUE', 960, 200, 80); plano(ctx, 'STONE POINT + TAR + WOODEN SHAFT', 960, 860, 50, '#6a4a2a'); }),
  42: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [960, 860, 700] }, () => { const t = a.t; const u = U(a);
    ctx.save(); ctx.beginPath(); ctx.ellipse(960, 960, 240, 50, 0, 0, 7); ctx.fillStyle = '#2a1e18'; ctx.fill(); ctx.restore(); rr(ctx, 860, 900, 200, 60, 20); volumen(ctx, '#f4f1ea', 860, 900, 200, 60, 3);
    ctx.save(); ctx.fillStyle = '#6a6060'; ctx.beginPath(); ctx.ellipse(960, 905, 230, 46, 0, Math.PI, 0); ctx.fill(); ctx.restore(); for (let i = 0; i < 6; i++) { const kk = (t * 0.7 + i / 6) % 1; ctx.save(); ctx.globalAlpha = 0.8 * (1 - kk); ctx.fillStyle = '#ff7a2a'; ctx.beginPath(); ctx.arc(800 + i * 64, 890 - kk * 40, 8, 0, 7); ctx.fill(); ctx.restore(); }
    humo(ctx, t, 960, 880, 0.7, '#8a8090'); P(ctx, t, MUJ, 1380, 1020, 1.1, { sentado: 1, mood: 'esfuerzo', mira: [-0.6, 0.4], manoI: [-200, -150] });
    etiqueta(ctx, t, 0.5, 'HEAT · LITTLE AIR · NEVER BURN', 960, 150, 64, '#ffffff'); const k = F(a, 0.6, 0.75); if (k > 0) { ctx.save(); ctx.translate(560, 500); ctx.scale(back(k), back(k)); texto(ctx, 'REAL CHEMISTRY', 0, 0, 70, '#7fd0ff'); ctx.restore(); } }),
  43: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0, 0.3)); ctx.save(); ctx.translate(960, 560); ctx.rotate(lerp(-0.6, -0.03, k)); ctx.scale(lerp(0.2, 1, k), lerp(0.2, 1, k));
    rr(ctx, -560, -360, 1120, 720, 8); volumen(ctx, '#f4efe2', -560, -360, 1120, 720, 4); plano(ctx, 'THE ICE AGE TIMES', 0, -290, 52, '#2a2230', 'center', 'Poppins'); ctx.fillStyle = '#2a2230'; ctx.fillRect(-520, -250, 1040, 6); ctx.fillRect(-520, -236, 1040, 2);
    plano(ctx, 'NEANDERTHALS MADE GLUE', 0, -150, 92); ctx.save(); ctx.translate(-260, 90); ctx.scale(0.5, 0.5); lanza(0, 600)(ctx); ctx.restore(); rr(ctx, -380, 30, 0, 0, 0);
    ctx.fillStyle = '#c8c0b0'; for (let i = 0; i < 7; i++) ctx.fillRect(40, -40 + i * 46, 460 - (i % 3) * 40, 18); plano(ctx, '~200,000 YEARS AGO', -240, 260, 50, '#e8503a'); ctx.restore(); }),
  44: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1400, 860, 700] }, () => { const t = a.t; fuego(ctx, t, 1400, 960, 0.8);
    P(ctx, t, YOU, 800, 1060, 1.3, { mood: 'feliz', boca: 'o', mira: [0, -0.6], manoD: [80, -470] }); bombilla(ctx, t, 800, 330, 1, F(a, 0.15, 0.35)); }),
  45: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1500, 860, 700], chozas: [[1700, 0.55]] }, () => { const t = a.t; fuego(ctx, t, 1500, 960, 0.6);
    piel(ctx, 820, 980, 520, 180); P(ctx, t, NEA3, 560, 1020, 1.05, { sentado: 1, mood: 'esfuerzo', mira: [0.6, 0.4], manoD: [200 + Math.sin(t * 6) * 60, -80], sostieneD: (c) => huesos(c, 0, 0, 0.45, 0.4) });
    tarjeta(ctx, 1170, 370, 440, 300, '#fbf6ea', 0.04); huesos(ctx, 1110, 360, 0.6, -0.3); huesos(ctx, 1230, 400, 0.5, 0.4); plano(ctx, 'BONE TOOLS', 1170, 470, 44); etiqueta(ctx, t, 1.0, 'TO SOFTEN LEATHER', 820, 160, 60, '#ffffff'); }),
  46: (ctx, a) => dato(ctx, a, () => { const t = a.t; tarjeta(ctx, 960, 560, 1240, 560, '#fbf6ea', -0.015);
    plano(ctx, '“Strong and clever,', 960, 460, 78, '#2a2230', 'center', 'Poppins'); plano(ctx, 'not one or the other.”', 960, 570, 78, '#2a2230', 'center', 'Poppins'); plano(ctx, '— THE EVIDENCE', 960, 700, 44, '#8a6a4a');
    const k = ph(t, 0.2, 0.5); if (k > 0) { ctx.save(); ctx.globalAlpha = k; texto(ctx, 'MYTH 2', 960, 170, 90, '#ffffff'); ctx.restore(); } tachon(ctx, 960, 170, 380, F(a, 0.25, 0.5)); sello(ctx, t, a.d * 0.55, 'BUSTED', 1400, 820, 100); }),
  47: (ctx, a) => { const u = U(a); const c = cam(a, 1.0, 1.06); const k = ease(F(a, 0, 0.8));
    cieloG(ctx, c, '#e7866a', '#fbd3a4', { sol: [1400, lerp(560, 1100, k), 90, '#ffb070'] }); ctx.save(); ctx.globalAlpha = k; cieloG(ctx, c, '#0e132c', '#2a365a', { estrellas: k, luna: [1560, 170, 54] }); ctx.restore();
    montes(ctx, c, '#6a5a7a', '#c8c0d8', 620, 0.18, 0); montes(ctx, c, '#5a5a80', '#b0b0cc', 760, 0.32, 9); bosque(ctx, c, 16, 860, 0.5, true, 3, true);
    capa(ctx, c, 0.7, () => { choza(ctx, a.t, 400, 900, 0.6); choza(ctx, a.t, 1560, 900, 0.7); }); sueloG(ctx, c, '#c8c4d8', '#8a8aa8'); tinte(ctx, '#0a0f2a', 0.3 * k);
    capa(ctx, c, 1, () => { fuego(ctx, a.t, 960, 960, 0.7, ease(F(a, 0.3, 0.6))); [[NEA, 600], [MUJ, 760], [ANC, 1180], [NEA2, 1330]].forEach(([sp, x], i) => P(ctx, a.t, sp, lerp(i < 2 ? x - 300 : x + 300, x, ease(F(a, 0.2, 0.8))), 1000, 0.7, { mood: 'neutral', anda: u < 0.8 ? a.t * 7 + i : null, lado: i < 2 ? 1 : -1 })); });
    luzFuego(ctx, a.t, 960, 860, 700, F(a, 0.4, 0.7)); rachas(ctx, a.t, 1.5); etiqueta(ctx, a.t, 0.6, 'NIGHT FALLS', 960, 150, 72, '#ffffff'); vineta(ctx, 0.5); },
});

// ===================== CAP 5 · FIRE AND NIGHT =====================
Object.assign(A, {
  48: (ctx, a) => { const c = cam(a, 1.15, 1.3, 960, 760); cieloG(ctx, c, '#0e0a14', '#2a1810'); capa(ctx, c, 1, () => { sueloG(ctx, c, '#4a3020', '#2a1a10', 860); fuego(ctx, a.t, 960, 900, 1.6); chispas(ctx, a.t, 960, 700, 16); }); luzFuego(ctx, a.t, 960, 760, 1000, 1.3);
    etiqueta(ctx, a.t, 0.5, 'CONTROLLED HEARTHS', 960, 150, 76); vineta(ctx, 0.6); },
  49: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1250, 860, 800], z0: 1.06, z1: 1.14, fx: 800 }, () => { const t = a.t; fuego(ctx, t, 1250, 980, 0.7);
    const mord = Math.sin(t * 5) > 0.5; P(ctx, t, YOU, 760, 1120, 1.4, { sentado: 1, mood: 'feliz', cierra: mord, boca: mord ? 'abierta' : 'sonrisa', manoD: [60, -330 - (mord ? 20 : 0)], sostieneD: carne(-0.3) });
    P(ctx, t, MUJ, 1600, 1040, 1.0, { sentado: 1, mood: 'feliz', mira: [-0.6, 0] }); for (let i = 0; i < 3; i++) humo(ctx, t + i, 820, 600, 0.25, '#f0e0d0'); }),
  50: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [700, 860, 800], z0: 1.02, z1: 1.12, fx: 1200 }, () => { const t = a.t; fuego(ctx, t, 700, 980, 0.75);
    P(ctx, t, ANC, 1180, 1060, 1.25, { sentado: 1, mood: 'triste', mira: [-0.5, 0.2], manoI: [-160, -160], manoD: [60, -60], incl: -0.04 });
    const hy = 1060 - 340 * 1.25; ctx.save(); ctx.globalAlpha = 0.85; ctx.fillStyle = '#e8eef4'; ctx.beginPath(); ctx.ellipse(1180 + 40 * 1.25, hy - 10 * 1.25, 20, 18, 0, 0, 7); ctx.fill(); ctx.restore();
    rodea(ctx, 1180 + 40 * 1.25, hy - 10, 70, 60, F(a, 0.3, 0.5), '#ffd93d'); rodea(ctx, 1180 + 80 * 1.25, 1060 - 120 * 1.25, 120, 140, F(a, 0.55, 0.75), '#ffd93d');
    etiqueta(ctx, t, 1.0, 'HALF-BLIND', 1600, 300, 54, '#ffffff'); etiqueta(ctx, t, a.d * 0.6, 'WITHERED ARM', 1640, 760, 54, '#ffffff'); }),
  51: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [960, 860, 800] }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.6)); fuego(ctx, t, 960, 980, 0.6);
    P(ctx, t, ANC, 960, 1060, 0.95, { sentado: 1, mood: k > 0.7 ? 'feliz' : 'neutral', manoD: [120, -240] });
    P(ctx, t, MUJ, lerp(1500, 1230, k), 1020, 0.95, { mood: 'feliz', mira: [-0.6, 0.2], manoI: [-200, -240], sostieneI: carne(0) }); P(ctx, t, NEA2, lerp(400, 690, k), 1020, 0.95, { mood: 'feliz', mira: [0.6, 0.2], manoD: [200, -260], sostieneD: (c) => piel(c, 0, 40, 160, 80) });
    if (k > 0.8) { corazon(ctx, 960, 500 - Math.sin(t * 3) * 10, 0.6); } etiqueta(ctx, t, 0.4, 'THEY FEED HIM', 960, 150, 70, '#ffffff'); }),
  52: (ctx, a) => dato(ctx, a, () => { const t = a.t; mapa(ctx, t, 960, 560, 1300, 760, [[-480, -180, 420, 200], [120, -200, 560, 200], [0, 160, 520, 200, 0.2], [460, 260, 180, 160]], [140, -20], F(a, 0.2, 0.5));
    etiqueta(ctx, t, 0.8, 'SHANIDAR CAVE, IRAQ', 960, 120, 70); etiqueta(ctx, t, 1.3, 'SHANIDAR 1', 1340, 900, 56, '#ffffff'); }),
  53: (ctx, a) => dato(ctx, a, () => { const t = a.t; craneo(ctx, 700, 560, 1.6, 'neandertal');
    [['HEAD INJURY', 640, 360, 1300, 260], ['WITHERED ARM', 1300, 470, 1300, 470], ['HEARING LOSS', 520, 600, 1300, 680]].forEach(([l, x, y, lx, ly], i) => { const k = F(a, 0.15 + i * 0.18, 0.32 + i * 0.18); if (k <= 0) return; if (i !== 1) rodea(ctx, x, y, 70, 56, k); flecha(ctx, lx - 40, ly, i === 1 ? 1000 : x + 60, i === 1 ? 560 : y, k, '#e8503a', -30, 8); etiqueta(ctx, t, a.d * (0.2 + i * 0.18), l, lx + 180, ly, 50, '#ffffff'); });
    etiqueta(ctx, t, a.d * 0.75, '…AND LIVED FOR YEARS', 960, 960, 70); }),
  54: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1400, 860, 700] }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.6)); fuego(ctx, t, 1400, 980, 0.6);
    P(ctx, t, ANC, 820, 1050, 1.05, { sentado: 1, mood: k > 0.8 ? 'feliz' : 'neutral', cierra: k > 0.8 });
    ctx.save(); ctx.globalAlpha = k; piel(ctx, 820, 1050 - 100, 300, lerp(60, 300, k), '#a07448'); ctx.restore();
    P(ctx, t, MUJ, 560, 1030, 1.05, { mood: 'feliz', mira: [0.6, 0.3], manoD: [220, lerp(-200, -360, k)] }); for (let i = 0; i < 3; i++) { const kk = (t * 0.4 + i / 3) % 1; ctx.save(); ctx.globalAlpha = Math.sin(kk * Math.PI) * k; corazon(ctx, 700 + i * 80, 560 - kk * 200, 0.35); ctx.restore(); }
    etiqueta(ctx, t, 1.4, 'YEAR AFTER YEAR', 960, 150, 70, '#ffffff'); }),
  55: (ctx, a) => dato(ctx, a, () => { const t = a.t; tarjeta(ctx, 960, 560, 1300, 560, '#fbf6ea', 0.015);
    plano(ctx, '“Someone took care', 960, 460, 80, '#2a2230', 'center', 'Poppins'); plano(ctx, 'of him for years.”', 960, 570, 80, '#2a2230', 'center', 'Poppins'); plano(ctx, '— WHAT THE FOSSILS SHOW', 960, 700, 44, '#8a6a4a');
    const k = ph(t, 0.2, 0.5); if (k > 0) { ctx.save(); ctx.globalAlpha = k; texto(ctx, 'MYTH 3', 960, 170, 90, '#ffffff'); ctx.restore(); } tachon(ctx, 960, 170, 380, F(a, 0.25, 0.5)); sello(ctx, t, a.d * 0.55, 'BUSTED', 1420, 820, 100); }),
  56: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1500, 900, 600], z0: 1.0, z1: 1.08, fy: 700 }, () => { const t = a.t; fuego(ctx, t, 1500, 980, 0.45, 0.7);
    tumbado(ctx, t, YOU, 980, 980, 0.8, { mood: 'feliz', cierra: U(a) > 0.6, mira: [0, -0.6] }, -Math.PI / 2); tumbado(ctx, t, NINA, 900, 1010, 0.5, { mood: 'feliz', cierra: true }, -Math.PI / 2);
    piel(ctx, 840, 1040, 520, 120, '#a07448'); if (U(a) > 0.6) zzz(ctx, t, 720, 860); for (const x of [300, 1750]) { tumbado(ctx, t, NEA2, x, 1000, 0.5, { cierra: true }, x < 900 ? -Math.PI / 2 : Math.PI / 2); } }),
  57: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1400, 900, 600], z0: 1.1, z1: 1.25, fx: 800, fy: 600, temblor: U(a) > 0.55 ? 3 : 0 }, () => { const t = a.t; const u = U(a); fuego(ctx, t, 1400, 980, 0.45);
    P(ctx, t, YOU, 800, 1120, 1.35, { sentado: 1, mood: u < 0.5 ? 'feliz' : 'miedo', cierra: u < 0.5, manoD: u < 0.5 ? undefined : [70, -330] });
    if (u > 0.5) { diente(ctx, t, 1150, 420, 0.7, 1); signo(ctx, t, a.d * 0.55, 700, 400, '!', '#ff5a4a'); } }),
});

// ===================== CAP 6 · THE EXCHANGE =====================
Object.assign(A, {
  58: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [960, 900, 700], temblor: 3 }, () => { const t = a.t; fuego(ctx, t, 960, 980, 0.5, 0.7);
    P(ctx, t, YOU, 960, 1050, 1.15, { sentado: 1, mood: 'triste', boca: 'grito', manoD: [80, -330], manoI: [-90, -340], incl: Math.sin(t * 6) * 0.04 });
    [[NEA, 380, 1], [MUJ, 600, 1], [NEA2, 1340, -1], [TEEN, 1560, -1]].forEach(([sp, x, d], i) => { const k = F(a, 0.2 + i * 0.1, 0.35 + i * 0.1); if (k <= 0) tumbado(ctx, t, sp, x, 1000, 0.6, { cierra: true }, d > 0 ? -Math.PI / 2 : Math.PI / 2); else P(ctx, t, sp, x, 1020, 0.75, { sentado: 1, mood: 'sorpresa', mira: [d * 0.6, 0] }); });
    impacto(ctx, t, 960, 560, (t * 1.2) % 1, 140, '#ff8a8a'); }),
  59: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1500, 900, 700] }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.6)); fuego(ctx, t, 1500, 980, 0.55);
    P(ctx, t, YOU, 600, 1050, 1.1, { sentado: 1, mood: 'triste', manoD: [80, -330], manoI: [-160, -260], mira: [0.6, -0.1] });
    P(ctx, t, ANC, lerp(1300, 950, k), 1030, 1.05, { mood: 'neutral', anda: k < 0.98 ? t * 5 : null, lado: -1, mira: [-0.6, 0.2], manoI: [-200, -250], sostieneI: corteza('#b8a88a', 0.1) }); }),
  60: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1300, 900, 700], z0: 1.08, z1: 1.18, fx: 800, fy: 560 }, () => { const t = a.t; const u = U(a); fuego(ctx, t, 1300, 980, 0.5);
    const ch = Math.sin(t * 8) > 0; P(ctx, t, YOU, 820, 1120, 1.4, { sentado: 1, mood: u < 0.6 ? 'esfuerzo' : 'feliz', boca: u < 0.6 ? (ch ? 'apretada' : 'abierta') : 'sonrisa', manoD: [60, -330], sostieneD: corteza('#b8a88a', 0.6) });
    if (u < 0.6) { ctx.save(); ctx.strokeStyle = '#7ad04a'; ctx.lineWidth = 7; for (let i = 0; i < 3; i++) { ctx.beginPath(); for (let j = 0; j < 20; j++) { const x = 1040 + j * 10, y = 380 + i * 40 + Math.sin(j * 0.9 + t * 8) * 10; j ? ctx.lineTo(x, y) : ctx.moveTo(x, y); } ctx.stroke(); } ctx.restore(); etiqueta(ctx, t, 0.3, 'BITTER!', 1150, 280, 60, '#9ae06a'); } }),
  61: (ctx, a) => dato(ctx, a, () => { const t = a.t; alamo(ctx, t, 420, 1000, 1.0);
    flecha(ctx, 600, 520, 1100, 520, F(a, 0.2, 0.45), '#e8503a', -80); const k = F(a, 0.45, 0.6);
    if (k > 0) { ctx.save(); ctx.translate(1400, 520); ctx.scale(back(k), back(k)); ctx.beginPath(); for (let i = 0; i < 6; i++) { const an = i / 6 * 6.283 + 0.52; ctx.lineTo(Math.cos(an) * 110, Math.sin(an) * 110); } ctx.closePath(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 12; ctx.stroke(); ctx.beginPath(); ctx.moveTo(95, -55); ctx.lineTo(190, -110); ctx.moveTo(95, 55); ctx.lineTo(190, 110); ctx.stroke(); texto(ctx, 'OH', 230, -120, 44, '#e8503a'); texto(ctx, 'COOH', 260, 120, 44, '#e8503a'); ctx.restore(); }
    etiqueta(ctx, t, a.d * 0.5, 'SALICYLIC ACID', 1400, 800, 64); etiqueta(ctx, t, a.d * 0.7, 'NATURE’S ASPIRIN', 1400, 920, 56, '#ffffff'); etiqueta(ctx, t, 0.2, 'POPLAR', 420, 160, 60, '#9ae06a'); }),
  62: (ctx, a) => dato(ctx, a, () => { const t = a.t; mapa(ctx, t, 960, 560, 1300, 760, [[-120, -60, 380, 260], [200, -300, 520, 160], [-500, -260, 160, 120], [380, 80, 260, 140]], [-120, -150], F(a, 0.2, 0.5));
    etiqueta(ctx, t, 0.8, 'EL SIDRÓN, SPAIN', 960, 120, 70); etiqueta(ctx, t, 1.3, 'A TOOTH ABSCESS', 1360, 900, 56, '#ffffff'); }),
  63: (ctx, a) => dato(ctx, a, () => { const t = a.t; diente(ctx, t, 520, 560, 1.5, 1); ctx.save(); ctx.fillStyle = '#c8b46a'; for (let i = 0; i < 9; i++) { ctx.beginPath(); ctx.arc(420 + i * 24, 590 + Math.sin(i) * 14, 16, 0, 7); ctx.fill(); } ctx.restore();
    microscopio(ctx, 1000, 900, 1.2); flecha(ctx, 640, 640, 900, 620, F(a, 0.2, 0.4), '#e8503a', -60, 10); const k = F(a, 0.45, 0.65);
    if (k > 0) { ctx.save(); ctx.globalAlpha = k; ctx.beginPath(); ctx.arc(1460, 480, 260, 0, 7); ctx.fillStyle = '#1a2240'; ctx.fill(); ctx.save(); ctx.clip(); adn(ctx, t, 1460, 480, 460, 140, { n: 12, col: '#7ad04a' }); ctx.restore(); ctx.lineWidth = 14; ctx.strokeStyle = '#2a2230'; ctx.stroke(); ctx.restore(); }
    etiqueta(ctx, t, a.d * 0.6, 'POPLAR DNA IN THE TARTAR', 1300, 870, 56); }),
  64: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1400, 900, 700] }, () => { const t = a.t; const u = U(a); fuego(ctx, t, 1400, 980, 0.55);
    P(ctx, t, YOU, 800, 1060, 1.15, { mood: 'feliz', mira: [0.4, 0.5], manoD: [110 + Math.sin(t * 9) * 16, -130], manoI: [-140, -260], incl: 0.05 });
    P(ctx, t, ANC, 1150, 1040, 0.95, { sentado: 1, mood: 'feliz', mira: [-0.6, 0] }); if (u < 0.5) { ctx.save(); ctx.globalAlpha = 1 - u * 2; diente(ctx, t, 1100, 360, 0.45, 0); ctx.restore(); } signo(ctx, t, a.d * 0.5, 960, 420, '?', '#ffd93d'); }),
  65: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1300, 900, 900], z0: 1.05, z1: 1.2, fx: 900, fy: 420 }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.5)); fuego(ctx, t, 1300, 1000, 0.6);
    P(ctx, t, YOU, 760, 1200, 1.5, { mood: 'feliz', mira: [0.5, -0.4], manoD: [180, lerp(-150, -470, k)] }); aguja(ctx, 760 + 180 * 1.5, 1200 - lerp(150, 470, k) * 1.5 - 20, 0.8, -0.4, k); brillos(ctx, t, 1030, 480, 120);
    etiqueta(ctx, t, a.d * 0.6, 'AN EYED BONE NEEDLE', 960, 150, 70); }),
  66: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [960, 900, 800] }, () => { const t = a.t; fuego(ctx, t, 960, 1000, 0.55);
    const gente = [[NEA, 420], [MUJ, 700], [NEA2, 1220], [TEEN, 1500]]; const u = U(a); const idx = Math.min(3, Math.floor(u * 4));
    gente.forEach(([sp, x], i) => P(ctx, t, sp, x, 1030, 0.95, { sentado: 1, mood: i === idx ? 'sorpresa' : 'neutral', mira: [i === idx ? 0 : (x < 960 ? 0.6 : -0.6), i === idx ? 0.5 : 0], manoD: i === idx ? [120, -330] : undefined }));
    const [, x] = gente[idx]; aguja(ctx, x + 120 * 0.95, 1030 - 330 * 0.95 - 10, 0.5, -0.5, 0.8); etiqueta(ctx, t, 0.6, 'NEVER FOUND AT THEIR SITES', 960, 150, 64, '#ffffff'); }),
  67: (ctx, a) => escena(ctx, a, { hora: 'dia', nieve: 1.1, rachas: 1.4 }, () => { const t = a.t;
    P(ctx, t, { ...NEA, ropa: '#8a5a32' }, 640, 1000, 1.05, { mood: 'triste', manoI: [-60, -260], manoD: [60, -260], incl: Math.sin(t * 20) * 0.015 }); ctx.save(); ctx.globalAlpha = 0.9; piel(ctx, 640, 1000 - 120, 300, 260, '#9a6a3e'); ctx.restore(); vaho(ctx, t, 700, 560, 1);
    P(ctx, t, { ...MUJ, ropa: '#7a5236', pants: '#6a4a2a' }, 1280, 1000, 1.05, { mood: 'feliz', manoI: [-120, -220] }); for (let i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(40,20,10,0.6)'; ctx.lineWidth = 4; ctx.setLineDash([10, 8]); ctx.beginPath(); ctx.moveTo(1180, 1000 - (300 - i * 40) * 1.05); ctx.lineTo(1380, 1000 - (300 - i * 40) * 1.05); ctx.stroke(); } ctx.setLineDash([]);
    etiqueta(ctx, t, 0.4, 'DRAPED', 640, 360, 56, '#ffffff'); etiqueta(ctx, t, 0.9, 'FITTED & SEWN', 1280, 360, 56); }),
  68: (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1350, 900, 900], z0: 1.08, z1: 1.18, fx: 860, fy: 520 }, () => { const t = a.t; fuego(ctx, t, 1350, 1000, 0.6);
    P(ctx, t, MUJ, 860, 1180, 1.5, { mood: 'feliz', boca: 'sonrisa', mira: [0.5, -0.4], manoD: [190, -480] }); aguja(ctx, 860 + 190 * 1.5, 1180 - 480 * 1.5 - 10, 0.8, -0.2, 0.9); brillos(ctx, t, 1150, 460, 110);
    P(ctx, t, YOU, 1600, 1040, 0.95, { mood: 'feliz', mira: [-0.6, -0.2] }); }),
  69: (ctx, a) => dato(ctx, a, () => { const t = a.t; relojArena(ctx, t, 760, 540, 1.6, F(a, 0, 1)); const lu = 1 - F(a, 0, 1);
    ctx.save(); ctx.globalAlpha = 0.9; ctx.beginPath(); ctx.arc(1320, 420, 110, 0, 7); volumen(ctx, '#f2f0e6', 1210, 310, 220, 220, 4); ctx.beginPath(); ctx.arc(1320 + lerp(60, 220, 1 - lu), 400, 110, 0, 7); ctx.fillStyle = '#1a2240'; ctx.fill(); ctx.restore();
    etiqueta(ctx, t, 0.4, 'ONE NIGHT TOGETHER', 1320, 700, 70); etiqueta(ctx, t, 1.0, 'HOW CLOSE DID THEY GET?', 960, 120, 64, '#ffffff'); }, '#1a2240', '#2a3460'),
  70: (ctx, a) => escena(ctx, a, { hora: 'alba', chozas: [[1700, 0.6]], humos: [1700] }, () => { const t = a.t;
    P(ctx, t, YOU, 960, 1060, 1.15, { mood: 'sorpresa', mira: [Math.sin(t * 0.8) * 0.7, 0] }); [[NEA, 420], [MUJ, 620], [ANC, 1320], [TEEN, 1520]].forEach(([sp, x]) => P(ctx, t, sp, x, 1000, 0.85, { mood: 'feliz', mira: [x < 960 ? 0.6 : -0.6, 0] }));
    brillos(ctx, t, 960, 300, 300, '#ffd0e0'); }),
  71: (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[400, 0.6]] }, () => { const t = a.t;
    P(ctx, t, { ...YOU, ropa: '#8a6a4a' }, 760, 1000, 1.0, { mood: 'feliz', manoD: [140, -230] }); P(ctx, t, MUJ, 1180, 1000, 0.98, { mood: 'feliz', manoI: [-140, -230] });
    P(ctx, t, { ...NINA, skin: '#e8bc96', ropa: '#3a6fd6' }, 900, 1000, 0.55, { mood: 'feliz', salto: Math.abs(Math.sin(t * 4)) * 40 }); P(ctx, t, { ...NINO, skin: '#e8bc96', hairCol: '#5a3a22' }, 1040, 1000, 0.6, { mood: 'feliz' });
    corazon(ctx, 960, 400 + Math.sin(t * 3) * 10, 0.9); etiqueta(ctx, t, 0.8, 'THEY HAD CHILDREN TOGETHER', 960, 150, 66, '#ffffff'); }),
  72: (ctx, a) => dato(ctx, a, () => { const t = a.t; adn(ctx, t, 1160, 420, 1100, 220, { n: 20, resalta: [8, 11] });
    microscopio(ctx, 520, 960, 1.0); P(ctx, t, SCI, 760, 1000, 1.0, { mood: 'sorpresa', mira: [-0.5, 0.3], manoI: [-180, -260] });
    const n = Math.round(lerp(1990, 2010, ease(F(a, 0.1, 0.5)))); etiqueta(ctx, t, 0.2, String(n), 1200, 760, 110); etiqueta(ctx, t, a.d * 0.6, 'NEANDERTHAL GENOME', 1200, 900, 56, '#ffffff'); }, '#1a2240', '#2a3460'),
  73: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.2, 0.6));
    ctx.save(); P(ctx, t, YOU, 520, 1000, 1.25, { mood: 'sorpresa', mira: [0.5, -0.2] }); ctx.restore();
    barra(ctx, 900, 480, 900, 90, 0.02 * k * 3.5); plano(ctx, 'NEANDERTHAL', 1700, 420, 40, '#e8a040', 'right'); plano(ctx, 'MODERN HUMAN', 900, 620, 40, '#5a6fd6', 'left');
    const n = (2 * ease(F(a, 0.2, 0.6))).toFixed(0); texto(ctx, `1–${Math.max(1, n)}%`, 1350, 300, 150, '#ffd93d'); etiqueta(ctx, t, a.d * 0.6, 'NEANDERTHAL DNA IN YOU', 1350, 820, 60); }),
  74: (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = F(a, 0, 0.3); ctx.save(); ctx.translate(560, 560 - lerp(300, 0, ease(k))); medalla(ctx, t, 0, 0, 1.5, '2022'); ctx.restore();
    [['IMMUNE SYSTEM', '#5a6fd6'], ['SKIN', '#e8a040']].forEach(([l, col], i) => { const kk = F(a, 0.35 + i * 0.2, 0.5 + i * 0.2); if (kk <= 0) return; ctx.save(); ctx.translate(1330, 400 + i * 260); ctx.scale(back(kk), back(kk)); tarjeta(ctx, 0, 0, 620, 200, '#fbf6ea', (i ? 0.02 : -0.02), null); ctx.beginPath(); if (i === 0) { ctx.moveTo(-230, -60); ctx.lineTo(-150, -80); ctx.lineTo(-70, -60); ctx.quadraticCurveTo(-70, 30, -150, 70); ctx.quadraticCurveTo(-230, 30, -230, -60); } else { ctx.arc(-150, 0, 60, 0, 7); } ctx.closePath(); volumen(ctx, col, -230, -80, 160, 150, 4); plano(ctx, l, 70, 0, 52); ctx.restore(); });
    etiqueta(ctx, t, 0.3, 'NOBEL PRIZE', 560, 150, 70); }),
  75: (ctx, a) => escena(ctx, a, { hora: 'atardecer', z0: 1.0, z1: 1.06, fx: 900 }, () => { const t = a.t; const u = U(a);
    for (let i = 0; i < 14; i++) { ctx.fillStyle = 'rgba(150,120,130,0.45)'; const x = 200 + i * 60; if (x > lerp(400, 1400, u)) break; ctx.beginPath(); ctx.ellipse(x, 1010 + (i % 2) * 22, 16, 6, 0, 0, 7); ctx.fill(); }
    P(ctx, t, NEA, lerp(560, 1400, u), 990, 1.0, { mood: 'feliz', anda: t * 7, lado: 1, manoI: [-180, -230] }); P(ctx, t, YOU, lerp(200, 1000, u), 1020, 1.0, { mood: 'feliz', anda: t * 7 + 1, lado: 1, manoD: [180, -230] });
    ctx.save(); ctx.globalAlpha = 0.5; adn(ctx, t, 960, 300, 900, 80, { n: 16, alpha: 0.7 }); ctx.restore(); etiqueta(ctx, t, a.d * 0.5, 'STILL HERE', 960, 160, 76); }),
  76: (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[350, 0.6], [1650, 0.6]], humos: [1000] }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.5)); const nod = F(a, 0.55, 0.85);
    P(ctx, t, YOU, 760, 1010, 1.1, { mood: 'feliz', mira: [0.6, -0.1] });
    P(ctx, t, NEA, 1180, 1010, 1.1, { mood: 'feliz', boca: 'sonrisa', mira: [-0.6, 0.1], cabeza: Math.sin(nod * Math.PI * 2) * 0.12, manoD: [130, lerp(-300, -120, k)], sostieneD: lanza(lerp(-1.4, -1.57, k), 520) }); if (nod > 0.5) corazon(ctx, 970, 480, 0.5); }),
  77: (ctx, a) => escena(ctx, a, { hora: 'atardecer', nieve: 0.5, chozas: [[350, 0.6]], humos: [350] }, () => { const t = a.t;
    cartel(ctx, 600, 1000, 'STAY', '#ffd93d', -0.04); cartel(ctx, 1350, 1000, 'RUN', '#7fd0ff', 0.05);
    P(ctx, t, YOU, 960, 1050, 1.1, { mood: 'neutral', mira: [Math.sin(t * 1.4) * 0.7, -0.2], manoD: [80, -380] }); signo(ctx, t, 0.6, 960, 370, '?', '#ffd93d'); etiqueta(ctx, t, 1.0, 'TELL ME IN THE COMMENTS', 960, 140, 64, '#ffffff'); }),
  78: (ctx, a) => { const t = a.t; const c = cam(a, 1.0, 1.08, 960, 600); cieloG(ctx, c, '#141a36', '#2a3058'); capa(ctx, c, 0.9, () => {
    rr(ctx, -200, 0, AW + 400, AH, 0); ctx.fillStyle = '#3a3a66'; ctx.fill(); rr(ctx, 1240, 180, 460, 380, 16); volumen(ctx, '#141a36', 1240, 180, 460, 380, 8); ctx.save(); rr(ctx, 1250, 190, 440, 360, 12); ctx.clip(); cieloG(ctx, c, '#0e132c', '#2a365a', { estrellas: 1, luna: [1560, 300, 50] }); ctx.restore(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(1470, 180); ctx.lineTo(1470, 560); ctx.moveTo(1240, 370); ctx.lineTo(1700, 370); ctx.stroke(); });
    capa(ctx, c, 1, () => { rr(ctx, 260, 760, 1100, 220, 30); volumen(ctx, '#6a5a9a', 260, 760, 1100, 220, 5); rr(ctx, 260, 640, 60, 340, 16); volumen(ctx, '#5a4a8a', 260, 640, 60, 340, 4);
      tumbado(ctx, t, YOU, 900, 780, 0.9, { mood: 'feliz', cierra: true }, -Math.PI / 2); rr(ctx, 320, 690, 220, 90, 40); volumen(ctx, '#f4f0ff', 320, 690, 220, 90, 4); rr(ctx, 560, 740, 800, 130, 40); volumen(ctx, '#e8503a', 560, 740, 800, 130, 5); zzz(ctx, t, 520, 580); });
    etiqueta(ctx, t, 0.5, 'NEXT: WHAT HAPPENS WHEN YOU SLEEP', 960, 140, 60); vineta(ctx, 0.5); },
});

// ---------- portada (miniatura) ----------
const PT = (ctx, s, x, y, size, col, rot = -0.04) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Anton`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#0d0a14'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
const PTAG = (ctx, s, x, y, size = 96) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.04); ctx.font = `${size}px Anton`; const w = ctx.measureText(s).width + 80; rr(ctx, 0, 0, w, size * 1.4, size * 0.7); ctx.fillStyle = '#e8132b'; ctx.fill(); ctx.lineWidth = 10; ctx.strokeStyle = '#0d0a14'; ctx.stroke(); ctx.fillStyle = '#fff'; ctx.textBaseline = 'middle'; ctx.fillText(s, 40, size * 0.72); ctx.restore(); };
const PGLOW = (ctx, fn, col = 'rgba(255,255,255,0.95)', blur = 45) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur; fn(); ctx.restore(); fn(); };
const PIZQ = (ctx, w = 980, col = '12,8,24') => { const g = ctx.createLinearGradient(0, 0, w, 0); g.addColorStop(0, `rgba(${col},0.9)`); g.addColorStop(0.7, `rgba(${col},0.5)`); g.addColorStop(1, `rgba(${col},0)`); ctx.fillStyle = g; ctx.fillRect(0, 0, w, AH); };
// etiqueta de neón estilo "What If": caja oscura con borde brillante y colita hacia lo que señala
const NEON = (ctx, s, x, y, size, col, cola = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(-0.03); ctx.font = `${size}px Anton`; const w = ctx.measureText(s).width + size * 0.9, h = size * 1.45;
  ctx.beginPath(); rr(ctx, -w / 2, -h / 2, w, h, size * 0.35); if (cola) { ctx.moveTo(cola - 30, h / 2); ctx.lineTo(cola, h / 2 + 55); ctx.lineTo(cola + 30, h / 2); }
  ctx.fillStyle = 'rgba(14,10,24,0.82)'; ctx.fill(); ctx.shadowColor = col; ctx.shadowBlur = 40; ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); ctx.stroke(); ctx.shadowBlur = 0; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, size * 0.06); ctx.shadowBlur = 0; ctx.lineWidth = 3; ctx.strokeStyle = col; ctx.strokeText(s, 0, size * 0.06); ctx.restore(); };
const ALERTA = (ctx, x, y, s = 1, col = '#ffd93d') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.strokeStyle = col; ctx.lineCap = 'round'; ctx.lineWidth = 16; ctx.shadowColor = 'rgba(0,0,0,0.6)'; ctx.shadowBlur = 8; for (const [a, l] of [[-2.2, 70], [-1.6, 90], [-1.0, 70]]) { ctx.beginPath(); ctx.moveTo(Math.cos(a) * 40, Math.sin(a) * 40); ctx.lineTo(Math.cos(a) * (40 + l), Math.sin(a) * (40 + l)); ctx.stroke(); } ctx.restore(); };
export function portada(ctx) { const a = { t: 1.4, d: 4, params: {} }; const c = cam(a, 1, 1);
  campo(ctx, a, c, { hora: 'noche', chozas: [[260, 0.6]], humos: [260] });
  tinte(ctx, '#1a2a5a', 0.12);
  fuego(ctx, 1.4, 960, 1130, 1.3); luzFuego(ctx, 1.4, 960, 1000, 1100, 1.4);
  // el neandertal te mira de cerca con la lanza levantada
  PGLOW(ctx, () => P(ctx, 1.4, NEA, 1450, 1330, 1.95, { mood: 'enfado', manoI: [-170, -240], manoD: [150, -230], mira: [-0.7, 0.1] }), 'rgba(255,190,110,0.9)');
  ctx.save(); ctx.translate(1130, 880); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 14; lanza(Math.PI + 0.1, 620)(ctx); ctx.restore();
  // tú, de hoy, con miedo junto al fuego
  PGLOW(ctx, () => P(ctx, 1.4, YOU, 520, 1330, 1.9, { mood: 'miedo', manoI: [-170, -330], manoD: [160, -340], mira: [0.6, 0] }));
  chispas(ctx, 1.4, 960, 1000, 18);
  ALERTA(ctx, 520, 440, 1.1);
  NEON(ctx, '24 HOURS', 520, 170, 110, '#ffd93d', 0);
  NEON(ctx, 'FRIEND?', 1500, 200, 110, '#3dff6a', -50);
  vineta(ctx, 0.4); }
