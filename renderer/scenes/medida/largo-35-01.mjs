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

const VIEJO = {};
const A = VIEJO;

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
  PGLOW(ctx, () => P(ctx, 1.4, NEA, 1450, 1400, 1.95, { mood: 'enfado', manoI: [-170, -240], manoD: [150, -230], mira: [-0.7, 0.1] }), 'rgba(255,190,110,0.9)');
  ctx.save(); ctx.translate(1130, 950); ctx.shadowColor = 'rgba(0,0,0,0.45)'; ctx.shadowBlur = 14; lanza(Math.PI + 0.1, 620)(ctx); ctx.restore();
  // tú, de hoy, con miedo junto al fuego
  PGLOW(ctx, () => P(ctx, 1.4, YOU, 520, 1400, 1.9, { mood: 'miedo', manoI: [-170, -330], manoD: [160, -340], mira: [0.6, 0] }));
  chispas(ctx, 1.4, 960, 1000, 18);
  PT(ctx, '24 HOURS WITH', 60, 190, 150, '#ffffff', -0.02); PT(ctx, 'NEANDERTHALS', 50, 420, 215, '#ffd93d', -0.02);
  vineta(ctx, 0.4); }

// ---------- planos nuevos (rehecho: el doble de escenas, más interacción con el entorno) ----------
// N[i] = plano nuevo que acompaña al plano viejo i (el texto del beat i se parte en dos).
export const N = {};
const pop = (ctx, k, x, y, fn) => { if (k <= 0) return; ctx.save(); ctx.translate(x, y); const s = back(k); ctx.scale(s, s); fn(); ctx.restore(); };
function piedra(ctx, x, y, w, h, col = '#8a8a90') { ctx.beginPath(); ctx.moveTo(x - w / 2, y); ctx.quadraticCurveTo(x - w / 2 - 10, y - h, x - w / 4, y - h - 10); ctx.quadraticCurveTo(x + w / 4, y - h - 30, x + w / 2, y - h * 0.6); ctx.quadraticCurveTo(x + w / 2 + 20, y - h * 0.2, x + w / 2, y); ctx.closePath(); volumen(ctx, col, x - w / 2, y - h, w, h, 4); }
const tronco = (ctx, x, y, w, h = 70, rot = 0) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); rr(ctx, -w / 2, -h / 2, w, h, h / 2); volumen(ctx, '#8a5a32', -w / 2, -h / 2, w, h, 4); ctx.beginPath(); ctx.ellipse(w / 2 - 6, 0, h * 0.28, h / 2 - 2, 0, 0, 7); volumen(ctx, '#d8b07a', w / 2 - 30, -h / 2, 50, h, 2); ctx.restore(); };
const huella = (ctx, x, y, k = 1, i = 0) => { ctx.save(); ctx.globalAlpha = 0.55 * k; ctx.fillStyle = '#9aaac4'; ctx.beginPath(); ctx.ellipse(x, y + (i % 2) * 14, 26, 10, 0, 0, 7); ctx.fill(); ctx.restore(); };
const gotas = (ctx, t, x, y, n = 3, col = '#9ad0ff') => { for (let i = 0; i < n; i++) { const k = (t * 1.4 + i / n) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.ellipse(x + (i - 1) * 30, y + k * 80, 8, 12, 0, 0, 7); ctx.fillStyle = col; ctx.fill(); ctx.restore(); } };
const palo = (rot = 0, len = 260) => (c) => { c.save(); c.rotate(rot); rr(c, -7, -len * 0.7, 14, len, 7); volumen(c, '#7a5030', -7, -len * 0.7, 14, len, 2); c.restore(); };
const piedraM = (rot = 0, s = 1) => (c) => { c.save(); c.rotate(rot); c.scale(s, s); c.beginPath(); c.ellipse(0, -20, 46, 36, 0.3, 0, 7); volumen(c, '#8a8a90', -46, -56, 92, 72, 3); c.restore(); };
const tira = (rot = 0) => (c) => { c.save(); c.rotate(rot); rr(c, -14, -110, 28, 120, 10); volumen(c, '#a8452e', -14, -110, 28, 120, 3); c.strokeStyle = '#f0c8a0'; c.lineWidth = 4; c.beginPath(); c.moveTo(-6, -100); c.lineTo(-6, 0); c.stroke(); c.restore(); };
const nube2 = (ctx, x, y, w, h, col = '#ffffff') => { ctx.beginPath(); ctx.ellipse(x, y, w, h, 0, 0, 7); volumen(ctx, col, x - w, y - h, w * 2, h * 2, 5); };
const telefono = (txt, sub) => (c) => { rr(c, -60, -120, 120, 220, 18); volumen(c, '#2a2a30', -60, -120, 120, 220, 3); rr(c, -50, -105, 100, 180, 10); c.fillStyle = '#e8f0ff'; c.fill(); plano(c, txt, 0, -40, 22, '#e8503a'); if (sub) plano(c, sub, 0, 0, 18, '#2a2230'); };
const check = (c, s = 1) => { c.save(); c.scale(s, s); c.strokeStyle = '#3aa04a'; c.lineWidth = 18; c.lineCap = 'round'; c.lineJoin = 'round'; c.beginPath(); c.moveTo(-40, 0); c.lineTo(-10, 32); c.lineTo(46, -36); c.stroke(); c.restore(); };
const HUM = { skin: '#c99068', hair: 'corto', hairCol: '#2a1a12', ropa: '#8a6a4a', pants: '#5a4a32', shoes: '#4a3020', pieles: true, correa: '#5a3a22' };

// CAP 1
N[2] = (ctx, a) => escena(ctx, a, { z0: 1.06, z1: 1.12, fx: 960, fy: 900, nieve: 0.8, rachas: 0.8 }, () => { const t = a.t; const x = lerp(420, 1500, U(a));
  for (let i = 0; i < 16; i++) { const hx = 300 + i * 70; if (hx < x - 40) huella(ctx, hx, 1000, 1, i); }
  P(ctx, t, YOU, x, 1000, 0.95, { mood: 'esfuerzo', anda: t * 6, lado: 1, mira: [0.5, 0.2], manoI: [-90, -210], manoD: [100, -210] });
  salpica(ctx, x + 60, 1000, (t * 1.9) % 1 * 0.9 + 0.05, '#ffffff', 7, 120); vaho(ctx, t, x + 60, 560, 1, 0.8);
  bocadillo(ctx, t, 0.3, 560, 360, 'CRUNCH', 60); bocadillo(ctx, t, 0.8, 1420, 300, 'CRUNCH', 52); });
N[3] = (ctx, a) => escena(ctx, a, { chozas: [[1250, 0.6], [1650, 0.5]], humos: [1250, 1650], nieve: 0.4, z0: 1.0, z1: 1.08, fx: 900 }, () => { const t = a.t; const k = ease(F(a, 0, 0.35));
  for (let i = 0; i < 4; i++) { const x = 1050 + i * 190; P(ctx, t, [NEA, MUJ, NEA2, NEA3][i], x, 990, 0.82, { mood: i % 2 ? 'neutral' : 'enfado', lado: -1, mira: [-0.7, 0], manoI: [-60, -230], manoD: [60, -230], sostieneD: i === 0 ? lanza(-1.5, 420) : null }); signo(ctx, t, 0.5 + i * 0.12, x, 520, '!', '#ffd93d'); }
  pino(ctx, 280, 1010, 1.6, true); P(ctx, t, YOU, lerp(260, 600, k), 1000, 0.95, { mood: 'miedo', anda: k < 1 ? t * 7 : null, mira: [0.7, 0], manoI: [-120, -260], manoD: [120, -280] });
  etiqueta(ctx, t, 1.0, 'NO SMILES', 960, 160, 80); });
N[4] = (ctx, a) => escena(ctx, a, { z0: 1.06, z1: 1.14, fx: 960, fy: 640 }, () => { const t = a.t; const k = ease(F(a, 0.15, 0.55));
  tronco(ctx, 1500, 960, 520, 90);
  P(ctx, t, NEA, 900, 1010, 1.15, { mood: 'esfuerzo', ancho: 1.3, mira: [0.3, -0.2], manoI: [-200, lerp(-220, -400, k)], manoD: [200, lerp(-220, -400, k)], sostieneD: (c) => { if (k > 0.1) tronco(c, -200, -40, 420, 80, 0); } });
  if (k < 0.1) tronco(ctx, 900, 980, 420, 80);
  etiqueta(ctx, t, 0.6, 'BARREL CHEST', 520, 300, 66); etiqueta(ctx, t, 1.0, 'ARMS = LOGS', 1420, 260, 66, '#ffffff'); });
N[5] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const bang = Math.abs(Math.sin(t * 6)); 
  piedra(ctx, 1080, 960, 380, 200, '#9a948a');
  P(ctx, t, { ...NEA, ropa: '#8a7a6a' }, 820, 1040, 1.0, { mood: 'enfado', boca: 'grito', mira: [0.6, 0.3], manoD: [200, -300 + bang * 140], manoI: [-60, -200], sostieneD: (c) => { c.save(); c.rotate(-0.9 + bang * 0.9); rr(c, -22, -160, 44, 200, 22); volumen(c, '#8a5a32', -22, -160, 44, 200, 3); c.restore(); } });
  impacto(ctx, t, 1080, 760, ((t * 6 / Math.PI + 0.5) % 1) * 1.5, 140, '#ffd93d'); bocadillo(ctx, t, 0.3, 560, 340, 'UGH! UGH!', 60);
  plano(ctx, 'THE CAVEMAN CLICHÉ', 960, 150, 70, '#6a4a2a'); sello(ctx, t, 1.4, 'RIGHT?', 1480, 420, 110); }, '#f3e6c8', '#e2cfa6');
N[6] = (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.06 }, () => { const t = a.t; const ico = [['SPEAR', (c) => lanza(-0.6, 200)(c)], ['TALK', (c) => texto(c, '?!', 0, 0, 80, '#2a2230')], ['HUNT', (c) => bisonte(c, t, 0, 40, 0.16, {})], ['FIRE', (c) => fuego(c, t, 0, 40, 0.3)], ['TOOTH', (c) => diente(c, t, 0, 10, 0.4, 0)], ['DNA', (c) => adn(c, t, 0, -30, 140, 60, { n: 6 })]];
  ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 10; ctx.setLineDash([20, 18]); ctx.beginPath(); ctx.arc(960, 900, 720, Math.PI * 1.05, Math.PI * 1.95); ctx.stroke(); ctx.setLineDash([]);
  ico.forEach(([n, f], i) => { const an = Math.PI * (1.08 + i * 0.168); const x = 960 + Math.cos(an) * 720, y = 900 + Math.sin(an) * 720; pop(ctx, F(a, 0.08 + i * 0.12, 0.2 + i * 0.12), x, y, () => { ctx.beginPath(); ctx.arc(0, 0, 90, 0, 7); volumen(ctx, '#fbf6ea', -90, -90, 180, 180, 4); f(ctx); plano(ctx, n, 0, 125, 40, '#ffffff'); }); });
  P(ctx, t, YOU, 960, 1020, 0.95, { mood: 'feliz', mira: [Math.sin(t) * 0.7, -0.5], manoD: [200, -380], manoI: [-80, -220] });
  etiqueta(ctx, t, 0.2, 'ONE STAGE AT A TIME', 960, 150, 70); });
N[7] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.15, 0.85));
  rr(ctx, 300, 880, 1320, 50, 10); volumen(ctx, '#8a5a32', 300, 880, 1320, 50, 4);
  craneo(ctx, 760, 760, 1.0, 'neandertal'); P(ctx, t, SCI, 460, 1120, 0.9, { mood: 'feliz', mira: [0.7, -0.2], manoD: [240, -420], sostieneD: (c) => { c.save(); c.rotate(1.9); rr(c, -40, -90, 80, 110, 10); volumen(c, '#d8a860', -40, -90, 80, 110, 3); c.restore(); } });
  for (let i = 0; i < 10; i++) { const kk = (t * 1.6 + i / 10) % 1; ctx.beginPath(); ctx.arc(700 + kk * 20, 520 + kk * 160, 7, 0, 7); ctx.fillStyle = '#f0d890'; ctx.fill(); }
  rr(ctx, 1260, 420, 160, 460, 16); ctx.fillStyle = 'rgba(220,240,255,0.6)'; ctx.fill(); ctx.strokeStyle = '#6a7a8a'; ctx.lineWidth = 6; ctx.stroke(); rr(ctx, 1266, 870 - 440 * k, 148, 440 * k, 10); ctx.fillStyle = '#f0d890'; ctx.fill();
  for (let i = 1; i < 6; i++) { ctx.fillStyle = '#6a7a8a'; ctx.fillRect(1260, 880 - i * 80, 40, 5); }
  plano(ctx, Math.round(1500 * k).toLocaleString('en-US') + ' cc', 1560, 380, 90, '#e8503a'); plano(ctx, 'FILL THE SKULL, MEASURE THE SEEDS', 960, 150, 56, '#6a4a2a'); }, '#eef3f6', '#d4dde4');
N[8] = (ctx, a) => escena(ctx, a, { z0: 1.12, z1: 1.2, fx: 960, fy: 560, chozas: [[1650, 0.5]] }, () => { const t = a.t; const kn = Math.abs(Math.sin(t * 7)); const on = U(a) > 0.5;
  P(ctx, t, NEA, 960, 1120, 1.4, { mood: on ? 'feliz' : 'neutral', mira: [0, -0.6], manoD: [110 + kn * 20, -560], manoI: [-60, -230] });
  if (!on) { bocadillo(ctx, t, 0.15, 1300, 240, 'KNOCK KNOCK', 52); } else bombilla(ctx, t, 960, 160, 0.9, ease(F(a, 0.5, 0.65)));
  etiqueta(ctx, t, 1.4, 'NOT EMPTY', 480, 260, 80); });
N[9] = (ctx, a) => escena(ctx, a, { z0: 1.02, z1: 1.08, nieve: 0.3 }, () => { const t = a.t; const an = U(a) * Math.PI * 1.4 - 0.3; const nx = 960 + Math.cos(an) * 480, front = Math.sin(an) > 0;
  const dib = () => P(ctx, t, NEA, nx, 1000 + Math.sin(an) * 40, 0.95 + Math.sin(an) * 0.08, { mood: 'neutral', anda: t * 4, lado: Math.cos(an) > 0 ? -1 : 1, mira: [Math.cos(an) > 0 ? -0.7 : 0.7, 0], manoD: [160, -360], manoI: [-80, -200] });
  ctx.save(); ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 8; ctx.setLineDash([18, 16]); ctx.beginPath(); ctx.ellipse(960, 1000, 480, 50, 0, 0, 7); ctx.stroke(); ctx.restore();
  if (!front) dib(); P(ctx, t, YOU, 960, 1000, 1.0, { mood: 'miedo', mira: [Math.cos(an) * 0.7, 0], manoI: [-60, -180], manoD: [60, -180], incl: Math.sin(t * 20) * 0.01 }); if (front) dib();
  etiqueta(ctx, t, 0.6, 'SIZING YOU UP', 960, 150, 80); });
N[10] = (ctx, a) => escena(ctx, a, { chozas: [[1600, 0.6]], humos: [1600] }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.5)); const poke = Math.max(0, Math.sin(t * 6)) * 40;
  P(ctx, t, YOU, 600, 1000, 1.0, { mood: 'sorpresa', mira: [0.5, 0.5], manoI: [-110, -260], manoD: [110, -270] });
  P(ctx, t, NINO, lerp(1300, 900, k), 1010, 0.6, { mood: 'feliz', mira: [-0.6, 0.4], lado: -1, manoI: [-180 - poke, -120], sostieneI: palo(-1.9, 240) });
  P(ctx, t, NINA, lerp(1450, 1060, k), 1010, 0.55, { mood: 'feliz', mira: [-0.6, 0.2], lado: -1, manoI: [-80, -300], manoD: [80, -300] });
  signo(ctx, t, 0.7, 1060, 600, '?', '#ffd93d'); etiqueta(ctx, t, 0.9, 'JUST CURIOUS', 960, 160, 80); });
N[11] = (ctx, a) => escena(ctx, a, { z0: 1.12, z1: 1.18, fx: 700, fy: 560 }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.6));
  P(ctx, t, YOU, 700, 1060, 1.3, { mood: k > 0.5 ? 'feliz' : 'miedo', cierra: k > 0.5, mira: [0.3, 0], manoI: [-140, -230], manoD: [120, -380 + 160 * k], incl: -0.05 * k });
  if (k > 0.4) { for (let i = 0; i < 4; i++) { const kk = (t * 0.7 + i / 4) % 1; ctx.save(); ctx.globalAlpha = (1 - kk) * 0.8; nube2(ctx, 900 + kk * 360, 560 - kk * 60, 60 + kk * 80, 36 + kk * 40, '#ffffff'); ctx.restore(); } }
  gotas(ctx, t, 640, 420, 3); ctx.save(); ctx.translate(1500, 980); lanza(Math.PI + lerp(0.05, 0.55, k), 520)(ctx); ctx.restore();
  etiqueta(ctx, t, 0.9, 'PHEW', 1260, 260, 110); });
N[12] = (ctx, a) => escena(ctx, a, {}, () => { const t = a.t; const k = F(a, 0.1, 0.9);
  for (let i = 0; i < 6; i++) { const kk = clamp(k * 6 - i); if (kk <= 0) continue; ctx.save(); ctx.globalAlpha = kk; ctx.translate(620 + Math.cos(i * 2.1) * 260, 380 + Math.sin(i * 1.7) * 120); ctx.rotate(Math.sin(i) * 0.3); nube2(ctx, 0, 0, 120, 60, '#ffffff'); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 5; ctx.beginPath(); for (let j = 0; j < 20; j++) ctx.lineTo(-80 + j * 8, Math.sin(j * 1.7 + i) * 20); ctx.stroke(); ctx.restore(); }
  P(ctx, t, YOU, 640, 1000, 1.05, { mood: 'triste', mira: [0, -0.6], manoD: [80, -440 + Math.sin(t * 8) * 20], manoI: [-140, -260] });
  P(ctx, t, NEA, 1350, 1000, 1.05, { mood: 'neutral', lado: -1, mira: [-0.6, 0], sostieneD: lanza(-1.45, 520) });
  etiqueta(ctx, t, 0.9, 'COMPLICATED', 1350, 260, 80); });
// CAP 2
N[13] = (ctx, a) => escena(ctx, a, { z0: 1.2, z1: 1.3, fx: 1100, fy: 520 }, () => { const t = a.t; const k = ease(F(a, 0.05, 0.4));
  P(ctx, t, YOU, 600, 1120, 1.25, { mood: 'sorpresa', boca: 'o', mira: [0.6, 0], manoI: [-130, -220], manoD: [130, -220] });
  P(ctx, t, NEA, 1340, 1240, 1.6, { mood: 'neutral', lado: -1, cabeza: -0.42 * k, mira: [-0.8, 0.3], manoI: [-80, -240] });
  lupa(ctx, 840, 460, 0.6, 0.4); signo(ctx, t, 0.8, 1300, 150, '?', '#ffd93d'); etiqueta(ctx, t, 1.2, 'HEAD TILT', 1500, 860, 70); });
N[14] = (ctx, a) => escena(ctx, a, { chozas: [[1650, 0.55]] }, () => { const t = a.t; const k = F(a, 0.3, 0.5); const sh = Math.sin(t * 6) * 0.2;
  P(ctx, t, YOU, 760, 1000, 1.1, { mood: 'triste', mira: [0, 0.4], manoD: [100, -330], manoI: [-100, -330], sostieneD: (c) => { c.save(); c.rotate(sh); telefono('NO SIGNAL', 'LANGUAGE ?')(c); c.restore(); } });
  P(ctx, t, NEA, 1350, 1000, 1.0, { mood: 'feliz', habla: true, lado: -1, mira: [-0.6, 0], manoI: [-180, -300] });
  for (let i = 0; i < 3; i++) nota(ctx, t, 1250, 500, i);
  pop(ctx, k, 760, 290, () => texto(ctx, '???', 0, 0, 120, '#ffd93d')); });
N[15] = (ctx, a) => escena(ctx, a, { hora: 'dia', sinBosque: true, z0: 1.0, z1: 1.08 }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.9)); const br = Math.sin(t * 10) * 30;
  ctx.beginPath(); ctx.ellipse(1000, 1010, 520, 90, 0, 0, 7); ctx.fillStyle = '#b09068'; ctx.fill(); ctx.beginPath(); ctx.ellipse(1000, 1010, 470, 70, 0, 0, 7); ctx.fillStyle = '#8a6a48'; ctx.fill();
  ctx.save(); ctx.globalAlpha = k; ctx.translate(1000, 1000); ctx.scale(0.5, 0.25); huesos(ctx, -260, 0, 1); huesos(ctx, 180, 40, 0.8, 0.3); craneo(ctx, 520, 0, 0.5, 'neandertal'); ctx.restore();
  P(ctx, t, SCI, 700, 1000, 0.85, { mood: 'esfuerzo', incl: 0.3, mira: [0.6, 0.6], manoD: [220 + br, -180], sostieneD: (c) => { rr(c, -6, -50, 12, 80, 6); volumen(c, '#c89a5a', -6, -50, 12, 80, 2); rr(c, -14, 26, 28, 30, 8); volumen(c, '#5a4a3a', -14, 26, 28, 30, 2); } });
  mapa(ctx, t, 1580, 360, 420, 300, [[-60, -10, 140, 110], [100, 60, 90, 70]], null); ctx.beginPath(); ctx.arc(1610, 380, 16, 0, 7); ctx.fillStyle = '#e8503a'; ctx.fill();
  etiqueta(ctx, t, 0.6, 'ISRAEL', 1580, 560, 60); etiqueta(ctx, t, 1.0, 'A SPECIAL DIG', 640, 180, 80); });
N[16] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.1, 0.55));
  craneo(ctx, 620, 560, 1.4, 'neandertal'); ctx.strokeStyle = '#efe6cc'; ctx.lineWidth = 26; ctx.lineCap = 'round'; ctx.beginPath(); ctx.moveTo(640, 760); ctx.lineTo(660, 1000); ctx.stroke();
  const hx = lerp(700, 1300, k), hy = lerp(820, 520, k); hioides(ctx, hx, hy, 0.4 + k * 0.9, '#fff6c8'); brillos(ctx, t, hx, hy, 90 + k * 60);
  ctx.save(); ctx.strokeStyle = '#8a8a90'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(hx + 40, hy - 10); ctx.lineTo(hx + 320, hy - 140); ctx.moveTo(hx + 40, hy + 10); ctx.lineTo(hx + 320, hy - 110); ctx.stroke(); ctx.restore();
  lupa(ctx, 1300, 520, 1.1 * k + 0.01, 0.5); plano(ctx, 'TINY. DELICATE.', 1360, 880, 70, '#6a4a2a'); etiqueta(ctx, t, 0.7, 'HYOID BONE', 960, 140, 84); }, '#f3e6c8', '#e2cfa6');
N[17] = (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.12 }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.5));
  P(ctx, t, YOU, 700, 1020, 1.15, { mood: 'sorpresa', mira: [0.5, -0.2], manoD: [90, -310], manoI: [200, -300], sostieneI: (c) => hioides(c, 20, -20, 0.28, '#fff6c8') });
  rayosX(ctx, t, 1350, 560, 0.75, k); hioides(ctx, 1350, 560, 0.5, '#bfe4ff');
  texto(ctx, '=', 1040, 520, 140, '#ffd93d'); etiqueta(ctx, t, 0.8, 'ALMOST IDENTICAL', 960, 150, 80); });
N[18] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = F(a, 0.3, 0.45);
  microscopio(ctx, 380, 900, 1.0); P(ctx, t, SCI, 620, 1080, 0.8, { mood: 'feliz', mira: [-0.6, 0.3], manoI: [-200, -300] });
  adn(ctx, t, 1250, 520, 1000, 200, { n: 20, resalta: k > 0 ? [9, 12] : null }); etiqueta(ctx, t, 0.4, 'FOXP2', 1250, 300, 90);
  P(ctx, t, YOU, 1050, 1050, 0.5, { mood: 'feliz', mira: [0.3, -0.4] }); P(ctx, t, NEA, 1450, 1050, 0.5, { mood: 'feliz', mira: [-0.3, -0.4] });
  pop(ctx, F(a, 0.55, 0.7), 1050, 760, () => check(ctx)); pop(ctx, F(a, 0.65, 0.8), 1450, 760, () => check(ctx)); }, '#eef3f6', '#d4dde4');
N[19] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[1700, 0.5]], fuego: [960, 950, 700] }, () => { const t = a.t;
  fuego(ctx, t, 960, 980, 0.6);
  P(ctx, t, NEA, 680, 1000, 0.95, { mood: 'feliz', habla: true, cierra: true, mira: [0, -0.5], manoD: [160, -360], manoI: [-160, -360] });
  for (let i = 0; i < 4; i++) nota(ctx, t, 640, 520, i);
  P(ctx, t, NINA, 1250, 1010, 0.55, { mood: 'feliz', manoD: [40 + Math.sin(t * 9) * 30, -260], manoI: [-40 - Math.sin(t * 9) * 30, -260], lado: -1, mira: [-0.6, 0] });
  P(ctx, t, MUJ, 1450, 1000, 0.85, { mood: 'feliz', lado: -1, mira: [-0.6, 0] });
  etiqueta(ctx, t, 0.4, 'WORDS? SONGS?', 960, 160, 76); etiqueta(ctx, t, 1.1, 'HARDWARE: YES', 1400, 300, 64, '#ffffff'); });
N[20] = (ctx, a) => escena(ctx, a, { humos: [1150], fuego: [1150, 950, 600], z0: 1.06, z1: 1.12, fx: 1100 }, () => { const t = a.t; const k = ease(F(a, 0.35, 0.7));
  for (const x of [980, 1320]) { rr(ctx, x - 8, 620, 16, 380, 6); volumen(ctx, '#7a5030', x - 8, 620, 16, 380, 2); } rr(ctx, 960, 620, 380, 14, 6); volumen(ctx, '#7a5030', 960, 620, 380, 14, 2);
  for (let i = 0; i < 4; i++) { if (i === 1 && k > 0.2) continue; ctx.save(); ctx.translate(1020 + i * 90, 640); tira(Math.PI)(ctx); ctx.restore(); }
  fuego(ctx, t, 1150, 990, 0.5);
  P(ctx, t, NEA, 1500, 1010, 1.0, { mood: 'neutral', lado: -1, mira: [-0.7, -0.1], manoI: [lerp(-300, -120, k), lerp(-380, -560, k)], sostieneI: k > 0.2 ? tira(0.2) : null });
  P(ctx, t, YOU, 560, 1010, 1.0, { mood: 'feliz', mira: [0.6, 0], manoD: [80, -380], manoI: [200, -320] });
  etiqueta(ctx, t, 0.3, 'STARE…', 1500, 300, 66, '#ffffff'); });
N[21] = (ctx, a) => escena(ctx, a, { chozas: [[1700, 0.5]], humos: [1700] }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.4)); const ch = Math.abs(Math.sin(t * 8)) * 0.4;
  const mx = lerp(1150, 900, k); P(ctx, t, NEA, 1250, 1010, 1.0, { mood: 'feliz', lado: -1, mira: [-0.7, 0], manoI: [-(1250 - mx), -330], sostieneI: k < 0.9 ? tira(0.3) : null });
  P(ctx, t, YOU, 650, 1010, 1.0, { mood: 'feliz', mira: [0.6, 0], boca: k >= 0.9 ? (ch > 0.2 ? 'o' : 'sonrisa') : 'sonrisa', manoD: [k >= 0.9 ? 90 : 250, k >= 0.9 ? -380 : -330], sostieneD: k >= 0.9 ? tira(-0.4) : null });
  pop(ctx, F(a, 0.5, 0.65), 960, 300, () => { tarjeta(ctx, 0, 0, 720, 170, '#fbf6ea', -0.02); plano(ctx, 'GESTURES = UNIVERSAL', 0, 0, 60); }); });
N[22] = (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.06, nieve: 0.6, rachas: 0.6, chozas: [[200, 0.5]], humos: [200] }, () => { const t = a.t; const u = U(a);
  for (let i = 0; i < 3; i++) bisonte(ctx, t + i, 1500 + i * 120, 860 + (i % 2) * 14, 0.18, { pasta: 1 });
  P(ctx, t, NEA, lerp(800, 1200, u), 1000, 0.85, { mood: 'neutral', anda: t * 6, lado: 1, mira: [0.7, 0], sostieneD: lanza(-1.3, 460) });
  P(ctx, t, YOU, lerp(480, 860, u), 1010, 0.8, { mood: 'miedo', anda: t * 7, lado: 1, mira: [0.6, 0], sostieneD: fardoF(0.45), manoD: [60, -300], manoI: [-60, -300] });
  etiqueta(ctx, t, 0.5, 'HUNTING DAY', 960, 160, 80); signo(ctx, t, 1.2, lerp(480, 860, u), 560, '!', '#ff5a4a'); });
// CAP 3
N[23] = (ctx, a) => escena(ctx, a, { z0: 1.25, z1: 1.32, fx: 960, fy: 520, nieve: 0.6, rachas: 0.8 }, () => { const t = a.t;
  [NEA, NEA2, NEA3, NEA].forEach((sp, i) => { const x = 420 + i * 360; P(ctx, t, sp, x, 1240, 1.25, { mood: 'neutral', mira: [0.3 - i * 0.2, 0], sostieneD: lanza(-1.45, 600) }); vaho(ctx, t + i, x + 30, 640, 1, 0.6);
    for (let j = 0; j < 5; j++) { const k = 0.5 + 0.5 * Math.sin(t * 4 + i * 2 + j); ctx.save(); ctx.globalAlpha = k; ctx.fillStyle = '#ffffff'; ctx.beginPath(); ctx.arc(x - 70 + j * 35, 700 + (j % 2) * 30, 6, 0, 7); ctx.fill(); ctx.restore(); } });
  etiqueta(ctx, t, 0.6, 'FROST ON THEIR BEARDS', 960, 140, 76); });
N[24] = (ctx, a) => escena(ctx, a, { z0: 1.02, z1: 1.08 }, () => { const t = a.t; const th = Math.max(0, Math.sin(t * 4)) * 120; const k = F(a, 0.2, 0.4);
  piel(ctx, 1450, 990, 280, 300, '#c8a870'); for (let i = 0; i < 3; i++) { rr(ctx, 1290 + i * 140, 680, 14, 320, 6); volumen(ctx, '#7a5030', 1290 + i * 140, 680, 14, 320, 2); }
  P(ctx, t, NEA, 1060 + th * 0.3, 1010, 1.0, { mood: 'esfuerzo', incl: 0.08, mira: [0.7, 0], manoD: [160 + th, -260], manoI: [40 + th, -270], sostieneD: lanza(-0.05, 520) });
  impacto(ctx, t, 1380, 760, ((t * 4 / (2 * Math.PI) + 0.75) % 1) * 2, 120, '#ffd93d');
  ctx.save(); ctx.globalAlpha = 0.9; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 8; ctx.setLineDash([16, 14]); ctx.beginPath(); ctx.moveTo(220, 500); ctx.quadraticCurveTo(500, 160, 780, 460); ctx.stroke(); ctx.restore(); tachon(ctx, 500, 360, 520, k);
  etiqueta(ctx, t, 0.1, 'THROW? NO', 500, 560, 56, '#ffffff'); etiqueta(ctx, t, 0.6, 'STAB UP CLOSE', 1250, 200, 76); });
N[25] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.2, 0.6)); const tilt = 0.12 * k;
  ctx.save(); ctx.translate(960, 760); rr(ctx, -20, 0, 40, 260, 10); volumen(ctx, '#6b4a2e', -20, 0, 40, 260, 3); ctx.rotate(tilt); rr(ctx, -640, -16, 1280, 32, 12); volumen(ctx, '#8a5a32', -640, -16, 1280, 32, 3);
  coche(ctx, 420, -20, 0.95); bisonte(ctx, t, -420, -20, 0.55, {}); ctx.restore();
  plano(ctx, '~900 kg', 540, 480, 70, '#e8503a'); plano(ctx, 'SMALL CAR', 1400, 560, 54, '#6a4a2a'); etiqueta(ctx, t, 0.9, 'HEAVIER THAN A CAR', 960, 150, 80); }, '#f3e6c8', '#e2cfa6');
N[26] = (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.14, fx: 1100, nieve: 0.3 }, () => { const t = a.t; const k = ease(F(a, 0, 0.7)); const x = lerp(400, 980, k);
  bisonte(ctx, t, 1400, 990, 0.7, { pasta: 1, dir: -1 });
  P(ctx, t, NEA, x, 1000, 0.95, { mood: 'esfuerzo', anda: k < 1 ? t * 3 : null, incl: 0.25, mira: [0.7, 0], sostieneD: lanza(-0.25, 520), manoD: [180, -240] });
  ctx.save(); ctx.strokeStyle = '#ffd93d'; ctx.lineWidth = 8; ctx.setLineDash([16, 12]); ctx.beginPath(); ctx.moveTo(x + 160, 700); ctx.lineTo(1200, 700); ctx.stroke(); ctx.restore();
  etiqueta(ctx, t, 0.4, "ARM'S REACH", (x + 1360) / 2, 380, 60); if (k >= 1) etiqueta(ctx, t, 1.6, 'STRIKE!', 960, 180, 110, '#ff5a4a', '#ffffff'); });

// CAP 3 (sigue)
const latido = (ctx, t, x, y, s = 1) => { const b = 1 + 0.18 * Math.max(0, Math.sin(t * 14)); corazon(ctx, x, y, s * b); };
const pulmon = (ctx, t, x, y, s = 1) => { const b = 1 + 0.08 * Math.sin(t * 10); ctx.save(); ctx.translate(x, y); ctx.scale(s * b, s * b); for (const k of [-1, 1]) { ctx.beginPath(); ctx.ellipse(k * 50, 0, 44, 80, k * 0.15, 0, 7); volumen(ctx, '#e8604a', k * 50 - 44, -80, 88, 160, 3); } rr(ctx, -8, -120, 16, 70, 6); volumen(ctx, '#d0d4dc', -8, -120, 16, 70, 2); ctx.restore(); };
const trineo = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -260, -30, 520, 30, 10); volumen(ctx, '#8a5a32', -260, -30, 520, 30, 3); ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(-260, 0); ctx.quadraticCurveTo(-320, 0, -300, -50); ctx.stroke(); ctx.restore(); };
const marcas = (ctx, x, y, n, col = '#6a3a1a') => { ctx.strokeStyle = col; ctx.lineWidth = 10; ctx.lineCap = 'round'; for (let i = 0; i < n; i++) { const g = Math.floor(i / 5), j = i % 5; ctx.beginPath(); if (j < 4) { ctx.moveTo(x + g * 130 + j * 22, y); ctx.lineTo(x + g * 130 + j * 22, y + 90); } else { ctx.moveTo(x + g * 130 - 10, y + 70); ctx.lineTo(x + g * 130 + 80, y + 20); } ctx.stroke(); } };
const cueroMarco = (ctx, x, y, s = 1) => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); for (const k of [-1, 1]) { rr(ctx, k * 200 - 8, -420, 16, 440, 6); volumen(ctx, '#7a5030', k * 200 - 8, -420, 16, 440, 2); } rr(ctx, -210, -420, 420, 14, 6); volumen(ctx, '#7a5030', -210, -420, 420, 14, 2); rr(ctx, -170, -380, 340, 320, 30); volumen(ctx, '#d8b48a', -170, -380, 340, 320, 4); ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 3; for (let i = 0; i < 8; i++) { ctx.beginPath(); ctx.moveTo(-170 + i * 48, -380); ctx.lineTo(-190 + i * 54, -420); ctx.stroke(); } ctx.restore(); };
const hueso = (rot = 0) => (c) => { c.save(); c.rotate(rot); rr(c, -8, -90, 16, 110, 8); volumen(c, '#efe6cc', -8, -90, 16, 110, 2); c.restore(); };

N[27] = (ctx, a) => escena(ctx, a, { z0: 1.1, z1: 1.18, fx: 700, fy: 700, nieve: 0.3 }, () => { const t = a.t; const k = ease(F(a, 0, 1));
  for (let i = 0; i < 4; i++) bisonte(ctx, t + i, lerp(1800, 1300, k) + i * 150, 900 + (i % 2) * 20, lerp(0.26, 0.38, k), { pasta: 1, dir: -1 });
  P(ctx, t, YOU, 620, 1080, 1.1, { mood: 'miedo', sentado: 1, incl: 0.1, mira: [0.8, 0], manoI: [60, -220], manoD: [140, -230] });
  ctx.beginPath(); ctx.ellipse(700, 1080, 340, 90, 0, Math.PI, 0); volumen(ctx, '#f4f8fc', 360, 990, 680, 90, 4);
  vaho(ctx, t, 760, 560, 1, 1.2); latido(ctx, t, 420, 380, 0.9); etiqueta(ctx, t, 0.5, 'CLOSER…', 1450, 200, 80); });
N[28] = (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.12, nieve: 0.5, rachas: 1.4 }, () => { const t = a.t; const off = (t * 600) % 400;
  for (let i = 0; i < 8; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.7)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(2000 - ((i * 260 + t * 900) % 2200), 1000 + (i % 3) * 30); ctx.lineTo(2080 - ((i * 260 + t * 900) % 2200), 1000 + (i % 3) * 30); ctx.stroke(); }
  for (let i = 0; i < 3; i++) P(ctx, t + i, [NEA, NEA2, NEA3][i], 1100 + i * 240, 1000, 0.8, { mood: 'esfuerzo', anda: t * 11 + i, incl: 0.15, lado: 1, mira: [0.7, 0], sostieneD: lanza(-0.6, 460) });
  P(ctx, t, YOU, 560, 1010, 0.85, { mood: 'esfuerzo', anda: t * 12, incl: 0.2, lado: 1, mira: [0.7, 0], manoI: [-160, -200], manoD: [160, -240] });
  gotas(ctx, t, 520, 560, 3); pulmon(ctx, t, 300, 300, 0.9); etiqueta(ctx, t, 0.5, 'LUNGS BURNING', 640, 160, 70, '#ff5a4a', '#ffffff'); });
N[29] = (ctx, a) => escena(ctx, a, { z0: 1.25, z1: 1.35, fx: 960, fy: 640, temblor: 4 }, () => { const t = a.t; const k = ease(F(a, 0.1, 0.35));
  bisonte(ctx, t, 1150, 1080, 1.2, { ira: true, dir: -1 });
  ctx.save(); ctx.translate(lerp(500, 780, k), lerp(560, 720, k)); lanza(0.5, 700)(ctx); ctx.restore();
  P(ctx, t, NEA, lerp(260, 420, k), 1100, 1.1, { mood: 'esfuerzo', incl: 0.35, mira: [0.8, 0.3], manoD: [260, -260], manoI: [120, -280] });
  impacto(ctx, t, 1000, 800, F(a, 0.3, 0.7), 200, '#ffd93d'); etiqueta(ctx, t, 0.8, 'DEEP IN THE SHOULDER', 960, 140, 70); });
N[30] = (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.25, fx: 960, fy: 760, temblor: 7, nieve: 0.3 }, () => { const t = a.t; const k = ease(F(a, 0, 1));
  bisonte(ctx, t, 1250, 1000, lerp(0.5, 1.05, k), { ira: true, embiste: 0.8, corre: t * 9, dir: -1 });
  for (let i = 0; i < 5; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.8)'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1500 + i * 40, 700 + i * 60); ctx.lineTo(1700 + i * 40, 700 + i * 60); ctx.stroke(); }
  P(ctx, t, YOU, 500, 1010, 1.0, { mood: 'miedo', boca: 'grito', mira: [0.8, 0], manoI: [-180, -360], manoD: [200, -380], incl: Math.sin(t * 30) * 0.02 });
  signo(ctx, t, 0.2, 500, 470, '!!', '#ff5a4a'); etiqueta(ctx, t, 0.4, 'NOWHERE TO GO', 960, 150, 80); });
N[31] = (ctx, a) => escena(ctx, a, { z0: 1.15, z1: 1.2, fx: 960, fy: 820, nieve: 0.3 }, () => { const t = a.t;
  tumbado(ctx, t, YOU, 1300, 880, 0.85, { mood: 'triste', cierra: Math.sin(t * 2) > 0, manoI: [-160, -180], manoD: [160, -180] }, -Math.PI / 2);
  mareo(ctx, t, 560, 680, 120);
  salpica(ctx, 960, 980, F(a, 0, 0.4), '#ffffff', 10, 260); etiqueta(ctx, t, 0.5, "CAN'T BREATHE", 960, 200, 80, '#ffffff'); });
N[32] = (ctx, a) => escena(ctx, a, { z0: 1.04, z1: 1.1, nieve: 0.3 }, () => { const t = a.t; const k = F(a, 0.0, 0.35), k2 = ease(F(a, 0.45, 0.75)); const sh = k < 1 ? Math.sin(t * 30) * 0.25 : 0;
  bisonte(ctx, t, 1350, 1010, 0.7, { dir: -1, ira: k2 < 0.5 }); if (k2 > 0.5) { ctx.save(); ctx.translate(1300, 800); lanza(0.9, 520)(ctx); ctx.restore(); }
  P(ctx, t, NEA, lerp(800, 1000, k2), 1010, 1.0, { mood: k < 1 ? 'esfuerzo' : 'enfado', cabeza: sh, incl: k2 * 0.2, mira: [0.7, 0], manoD: [lerp(120, 260, k2), -260], manoI: [lerp(-120, 160, k2), -260], sostieneD: k2 < 0.5 ? lanza(-0.6, 500) : null });
  if (k < 1) for (let i = 0; i < 6; i++) { const kk = (t * 3 + i / 6) % 1; ctx.beginPath(); ctx.arc(800 + Math.cos(i) * 160 * kk, 520 + Math.sin(i) * 80 * kk, 8, 0, 7); ctx.fillStyle = '#ffffff'; ctx.fill(); }
  P(ctx, t, YOU, 380, 1030, 0.7, { mood: 'sorpresa', mira: [0.7, 0], sentado: 1 }); etiqueta(ctx, t, 0.3, 'BARELY FLINCHES', 960, 150, 76); });
N[33] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const buck = Math.sin(t * 6);
  rayosX(ctx, t, 520, 560, 0.75, 1); for (const [x, y] of [[480, 400], [600, 520], [440, 680]]) rodea(ctx, x, y, 60, 50, F(a, 0.2, 0.5));
  ctx.save(); ctx.translate(1340, 860); ctx.rotate(buck * 0.15); bisonte(ctx, t, 0, 0, 0.6, { ira: true }); P(ctx, t, { ...YOU, ropa: '#c8423a', sombrero: 'ranger' }, 0, -260, 0.6, { mood: 'miedo', manoD: [160, -380 + buck * 40], manoI: [-60, -120] }); ctx.restore();
  plano(ctx, 'NEANDERTHAL BONES', 520, 980, 50, '#6a4a2a'); plano(ctx, 'RODEO RIDER', 1340, 980, 50, '#6a4a2a'); texto(ctx, '≈', 930, 560, 140, '#e8503a'); }, '#f3e6c8', '#e2cfa6');
N[34] = (ctx, a) => escena(ctx, a, { z0: 1.0, z1: 1.06, sinBosque: true }, () => { const t = a.t; const n = Math.floor(lerp(3, 23, F(a, 0, 0.9)));
  cueva(ctx, t, 960, 1060, 1.35, '#8a7a6a'); ctx.save(); ctx.translate(960, 1060); ctx.beginPath(); ctx.ellipse(0, -200, 560, 340, 0, Math.PI, 0); ctx.fillStyle = '#3a2e26'; ctx.fill(); ctx.restore();
  marcas(ctx, 560, 660, n, '#e8c890');
  P(ctx, t, NEA, 1300, 1060, 1.0, { mood: 'neutral', lado: -1, mira: [-0.6, -0.3], manoI: [-200, -400 + Math.sin(t * 8) * 30], sostieneI: piedraM(0, 0.5) });
  etiqueta(ctx, t, 0.4, 'OVER AND OVER', 960, 150, 80); });
N[35] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[1600, 0.6]], humos: [1600], z0: 1.0, z1: 1.06 }, () => { const t = a.t; const u = U(a); const x = lerp(400, 1050, u);
  trineo(ctx, x - 200, 1000, 1.0); bisonte(ctx, t, x - 200, 985, 0.4, { pasta: 1 });
  for (let i = 0; i < 2; i++) P(ctx, t, [NEA, NEA2][i], x + 180 + i * 150, 1010, 0.8, { mood: 'esfuerzo', anda: t * 5 + i, incl: 0.2, lado: 1, mira: [0.6, 0], manoI: [-200, -230] });
  for (let i = 0; i < 2; i++) P(ctx, t, [NINA, NINO][i], 1400 + i * 120, 1010, 0.5, { mood: 'feliz', salto: Math.abs(Math.sin(t * 6 + i)) * 30, lado: -1, mira: [-0.6, 0], manoI: [-100, -340], manoD: [100, -340] });
  etiqueta(ctx, t, 0.6, 'DINNER IS COMING', 960, 160, 80); });
// CAP 4
N[36] = (ctx, a) => escena(ctx, a, { chozas: [[1700, 0.55]], humos: [1700] }, () => { const t = a.t; const wob = Math.sin(t * 9) * 0.08;
  P(ctx, t, NEA, 1250, 1010, 1.05, { mood: 'feliz', anda: t * 4, lado: -1, mira: [-0.6, 0], manoI: [-150, -300], manoD: [150, -300], sostieneD: (c) => { c.save(); c.translate(-150, 0); c.beginPath(); c.ellipse(0, 0, 220, 90, 0.1, 0, 7); volumen(c, '#a8452e', -220, -90, 440, 180, 4); c.restore(); } });
  P(ctx, t, YOU, 620, 1010, 1.0, { mood: 'esfuerzo', incl: wob, mira: [0, 0.3], manoI: [-70, -160], manoD: [70, -160], sostieneD: (c) => { c.save(); c.translate(-70, 30); carne(0)(c); c.restore(); } });
  gotas(ctx, t, 560, 420, 3); etiqueta(ctx, t, 0.5, 'WEAKEST HERE', 620, 230, 80, '#ff5a4a', '#ffffff'); });
N[37] = (ctx, a) => escena(ctx, a, { z0: 1.1, z1: 1.16, fx: 960, fy: 700 }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.8)); const ang = lerp(-0.1, 1.2, k);
  tronco(ctx, 960, 920, 360, 110);
  P(ctx, t, YOU, 640, 1080, 0.95, { mood: 'esfuerzo', incl: 0.12, mira: [0.7, 0.2], manoD: [330, lerp(-260, -180, k)], manoI: [-80, -200] });
  P(ctx, t, TEEN, 1280, 1080, 0.95, { mood: 'feliz', incl: -0.08, lado: -1, mira: [-0.7, 0.2], manoI: [-330, lerp(-260, -180, k)], manoD: [80, -200] });
  ctx.save(); ctx.translate(960, 860); ctx.rotate(-ang); rr(ctx, -16, -100, 32, 100, 14); ctx.fillStyle = '#e0ac82'; ctx.fill(); ctx.restore(); for (const p of [[600, 900], [700, 980], [1240, 900], [1300, 980]]) {}
  gotas(ctx, t, 600, 500, 3); multitudPeq(ctx, t); etiqueta(ctx, t, 0.4, 'ARM WRESTLING', 960, 150, 80); });
const multitudPeq = (ctx, t) => { [NEA, MUJ, NINO, NEA2, NINA].forEach((sp, i) => P(ctx, t + i, sp, 320 + i * 320 + (i > 1 ? 160 : 0), 860, 0.42, { mood: 'feliz', salto: Math.abs(Math.sin(t * 5 + i)) * 16, manoD: [80, -380], manoI: [-80, -380] })); };
N[38] = (ctx, a) => escena(ctx, a, { chozas: [[1750, 0.5]] }, () => { const t = a.t; const k = ease(F(a, 0.15, 0.45)); const u = F(a, 0.45, 1);
  P(ctx, t, YOU, 600, 1010, 1.0, { mood: k > 0.5 ? 'triste' : 'esfuerzo', mira: [0.6, -0.2], manoI: [-80, -240], manoD: [80, -240], sostieneD: k < 0.5 ? (c) => fardo(c, -80, 60, 0.6) : null });
  P(ctx, t, TEEN, lerp(900, 1550, u), 1010, 0.9, { mood: 'feliz', anda: u > 0 ? t * 7 : null, lado: 1, mira: [-0.5, 0], manoI: [-60, -480], manoD: [60, -480], sostieneD: k >= 0.5 ? (c) => fardo(c, -60, -330, 0.7) : null });
  etiqueta(ctx, t, 0.9, 'SHE MAKES IT LOOK EASY', 960, 150, 70); });
N[39] = (ctx, a) => escena(ctx, a, { humos: [1350], fuego: [1350, 960, 600] }, () => { const t = a.t; const k = ease(F(a, 0.3, 0.6));
  fuego(ctx, t, 1350, 990, 0.55); P(ctx, t, MUJ, 1550, 1010, 0.9, { mood: 'neutral', sentado: 1, lado: -1, mira: [-0.6, 0.4], manoI: [-200, -200], sostieneI: corteza('#f4f1ea', 0.2) });
  P(ctx, t, YOU, lerp(500, 900, F(a, 0, 0.5)), 1010, 0.95, { mood: k > 0.5 ? 'sorpresa' : 'neutral', anda: F(a, 0, 0.5) < 1 ? t * 5 : null, lado: 1, mira: [0.7, 0], sostieneD: (c) => lupa(c, 60, -40, 0.4, 0.3), manoD: [180, -300] });
  pop(ctx, k, 1000, 400, () => bombilla(ctx, t, 0, 0, 0.7, 1)); etiqueta(ctx, t, 0.9, 'SURPRISE #2', 960, 150, 80); });
N[40] = (ctx, a) => escena(ctx, a, { z0: 1.3, z1: 1.4, fx: 960, fy: 880, fuego: [960, 950, 700] }, () => { const t = a.t; const k = F(a, 0, 1);
  for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(960, 990); ctx.rotate(-0.9 + i * 0.45); rr(ctx, -12, -150, 24, 150, 10); volumen(ctx, '#6b4a2e', -12, -150, 24, 150, 2); ctx.restore(); }
  fuego(ctx, t, 960, 1000, 0.7); ctx.save(); ctx.translate(960, 950); ctx.rotate(0.1); rr(ctx, -110, -30, 220, 60, 28); volumen(ctx, tono('#f4f1ea', -0.3 * k), -110, -30, 220, 60, 4); ctx.restore();
  for (let i = 0; i < Math.round(k * 4); i++) { ctx.beginPath(); ctx.ellipse(900 + i * 40, 990, 12, 18, 0, 0, 7); ctx.fillStyle = '#1a1412'; ctx.fill(); }
  relojArena(ctx, t, 1500, 700, 0.8, k); etiqueta(ctx, t, 0.4, 'SLOW HEAT', 960, 520, 80); });
N[41] = (ctx, a) => escena(ctx, a, { z0: 1.2, z1: 1.28, fx: 960, fy: 640, fuego: [700, 950, 600] }, () => { const t = a.t; const k = F(a, 0.2, 0.9); const wr = Math.sin(t * 8);
  P(ctx, t, MUJ, 760, 1160, 1.2, { mood: 'esfuerzo', mira: [0.6, 0.6], manoD: [260 + wr * 30, -300 + wr * 30], manoI: [200, -260] });
  ctx.save(); ctx.translate(1150, 780); lanza(-0.2, 500)(ctx); ctx.restore();
  ctx.save(); ctx.translate(1080 + 0, 750); ctx.strokeStyle = '#3a2a1a'; ctx.lineWidth = 7; for (let i = 0; i < Math.round(k * 7); i++) { ctx.beginPath(); ctx.moveTo(-20 + i * 14, -30); ctx.lineTo(-10 + i * 14, 30); ctx.stroke(); } ctx.restore();
  gotas(ctx, t, 1180, 760, 2, '#1a1412'); etiqueta(ctx, t, 0.4, 'GLUE + BIND', 960, 160, 80); });
N[42] = (ctx, a) => escena(ctx, a, { fuego: [1100, 950, 700] }, () => { const t = a.t; const k = F(a, 0.3, 0.45); const burn = k > 0;
  fuego(ctx, t, 1100, 990, burn ? 1.1 : 0.5);
  P(ctx, t, YOU, 760, 1010, 1.0, { mood: burn ? 'miedo' : 'esfuerzo', hollin: burn, mira: [0.6, 0.3], manoD: [260, -260], manoI: [180, -240], incl: burn ? -0.15 : 0.05, sostieneD: corteza('#3a2a20', 0.3) });
  if (burn) { humo(ctx, t, 1050, 600, 1.4, '#4a4448'); impacto(ctx, t, 1100, 800, F(a, 0.3, 0.6), 220, '#ff9a40'); }
  P(ctx, t, MUJ, 1500, 1010, 0.9, { mood: 'feliz', lado: -1, mira: [-0.7, 0], manoI: [-80, -260] });
  etiqueta(ctx, t, 0.6, 'HARDER THAN IT LOOKS', 960, 150, 76); });
N[43] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const it = [['POTTERY', (c) => { c.beginPath(); c.moveTo(-60, -60); c.quadraticCurveTo(-90, 60, 0, 70); c.quadraticCurveTo(90, 60, 60, -60); c.closePath(); volumen(c, '#c87a4a', -90, -60, 180, 130, 3); }, 0], ['MANUAL', (c) => { tarjeta(c, 0, 0, 130, 160, '#ffffff', 0, null); for (let i = 0; i < 5; i++) { c.fillStyle = '#9aa'; c.fillRect(-45, -50 + i * 24, 90, 8); } }, 0], ['FIRE', (c) => fuego(c, t, 0, 60, 0.4), 1], ['PATIENCE', (c) => relojArena(c, t, 0, 0, 0.45, (t * 0.3) % 1), 1]];
  it.forEach(([n, f, ok], i) => { const x = 360 + i * 400; pop(ctx, F(a, 0.05 + i * 0.15, 0.2 + i * 0.15), x, 520, () => { ctx.beginPath(); ctx.arc(0, 0, 140, 0, 7); volumen(ctx, '#fbf6ea', -140, -140, 280, 280, 4); f(ctx); plano(ctx, n, 0, 210, 50, '#2a2230'); }); if (!ok) tachon(ctx, x, 520, 260, F(a, 0.2 + i * 0.15, 0.35 + i * 0.15)); else pop(ctx, F(a, 0.4 + i * 0.12, 0.55 + i * 0.12), x + 110, 400, () => check(ctx, 1.2)); });
  plano(ctx, 'THE RECIPE', 960, 150, 80, '#6a4a2a'); }, '#f3e6c8', '#e2cfa6');
N[44] = (ctx, a) => escena(ctx, a, { chozas: [[1700, 0.5]], z0: 1.05, z1: 1.1 }, () => { const t = a.t;
  P(ctx, t, YOU, 700, 1010, 1.0, { mood: 'feliz', mira: [0.6, -0.2], manoD: [180, -360] }); P(ctx, t, MUJ, 1220, 1010, 1.0, { mood: 'feliz', lado: -1, mira: [-0.6, -0.2], manoI: [-180, -360] });
  bombilla(ctx, t, 700, 330, 0.7, 1); bombilla(ctx, t, 1220, 330, 0.7, 1); pop(ctx, F(a, 0.3, 0.5), 960, 460, () => texto(ctx, '=', 0, 0, 140, '#ffd93d'));
  etiqueta(ctx, t, 0.7, 'CLEVER, BOTH OF US', 960, 150, 76); });
N[45] = (ctx, a) => escena(ctx, a, { chozas: [[200, 0.5]], humos: [200] }, () => { const t = a.t; const sc = Math.sin(t * 7);
  cueroMarco(ctx, 1050, 1000, 1.0);
  P(ctx, t, MUJ, 1400, 1010, 0.95, { mood: 'esfuerzo', lado: -1, mira: [-0.7, -0.2], manoI: [-250, -440 + sc * 80], sostieneI: hueso(-0.8) });
  ctx.save(); ctx.translate(500, 1000); rr(ctx, -10, -420, 20, 420, 6); volumen(ctx, '#7a5030', -10, -420, 20, 420, 2); ctx.restore();
  P(ctx, t, { ...MUJ, ropa: '#a07a50', pants: '#7a5a3a' }, 500, 920, 0.6, { mood: 'neutral', mira: [0, 0] });
  etiqueta(ctx, t, 0.5, 'CRAFTED WITH CARE', 960, 150, 76); });
N[46] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0.1, 0.8));
  rr(ctx, 260, 640, 1400, 26, 13); volumen(ctx, '#8a5a32', 260, 640, 1400, 26, 3);
  for (const [x, l] of [[260, '400,000 YA'], [1660, '40,000 YA']]) { rr(ctx, x - 6, 600, 12, 100, 6); ctx.fillStyle = '#6b4a2e'; ctx.fill(); plano(ctx, l, x, 760, 48, '#6a4a2a'); }
  P(ctx, t, NEA, lerp(300, 1580, k), 630, 0.6, { mood: 'feliz', anda: k < 1 ? t * 7 : null, lado: 1, mira: [0.6, 0], sostieneD: lanza(-1.3, 340) });
  etiqueta(ctx, t, 0.3, 'STRONG + SMART', 960, 200, 90); plano(ctx, '≈ 360,000 YEARS', 960, 900, 70, '#e8503a'); }, '#f3e6c8', '#e2cfa6');
N[47] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[1700, 0.5]], fuego: [960, 960, 800], rachas: 0.8 }, () => { const t = a.t; const k = ease(F(a, 0, 0.7));
  fuego(ctx, t, 960, 990, 0.8); tronco(ctx, 640, 1010, 260, 60); tronco(ctx, 1280, 1010, 260, 60);
  P(ctx, t, NEA, lerp(200, 600, k), 1010, 0.8, { mood: 'feliz', anda: k < 1 ? t * 6 : null, sentado: k >= 1 ? 1 : 0, lado: 1, mira: [0.6, 0] });
  P(ctx, t, MUJ, lerp(1750, 1320, k), 1010, 0.8, { mood: 'feliz', anda: k < 1 ? t * 6 : null, sentado: k >= 1 ? 1 : 0, lado: -1, mira: [-0.6, 0] });
  P(ctx, t, NINA, lerp(1900, 1180, k), 1010, 0.5, { mood: 'feliz', anda: k < 1 ? t * 7 : null, lado: -1, mira: [-0.6, 0] });
  P(ctx, t, YOU, lerp(60, 760, k), 1010, 0.8, { mood: 'feliz', anda: k < 1 ? t * 6 : null, sentado: k >= 1 ? 1 : 0, lado: 1, mira: [0.6, 0] });
  chispas(ctx, t, 960, 900, 12); etiqueta(ctx, t, 0.6, 'GATHER ROUND', 960, 160, 80); });
// CAP 5
N[48] = (ctx, a) => dato(ctx, a, () => { const t = a.t;
  mapa(ctx, t, 960, 560, 1300, 720, [[-260, -80, 340, 200, 0.2], [180, 60, 260, 160], [400, 220, 200, 120]], null);
  [[-380, -120], [-200, -40], [-60, -160], [60, 20], [-280, 80], [260, 120], [420, 220], [140, -60]].forEach(([x, y], i) => pop(ctx, F(a, 0.08 + i * 0.09, 0.2 + i * 0.09), 960 + x, 560 + y, () => fuego(ctx, t + i, 0, 30, 0.28)));
  plano(ctx, 'EUROPE', 700, 380, 50, '#6a4a2a'); plano(ctx, 'MIDDLE EAST', 1380, 860, 44, '#6a4a2a'); etiqueta(ctx, t, 0.2, 'HEARTHS EVERYWHERE', 960, 140, 76); }, '#f3e6c8', '#e2cfa6');
N[49] = (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [1200, 950, 800], z0: 1.15, z1: 1.22, fx: 760, fy: 620 }, () => { const t = a.t; const ch = Math.abs(Math.sin(t * 7));
  fuego(ctx, t, 1250, 1000, 0.7);
  P(ctx, t, YOU, 760, 1080, 1.2, { mood: 'feliz', cierra: true, boca: ch > 0.5 ? 'o' : 'sonrisa', mira: [0.4, 0], manoD: [110, -330 + ch * 20], sostieneD: tira(-0.3) });
  for (let i = 0; i < 3; i++) { const kk = (t * 0.6 + i / 3) % 1; ctx.save(); ctx.globalAlpha = 1 - kk; corazon(ctx, 960 + i * 60, 520 - kk * 200, 0.4 + kk * 0.3); ctx.restore(); }
  humo(ctx, t, 900, 520, 0.6, '#f4f0ea'); gotas(ctx, t, 900, 720, 2, '#f0c060'); etiqueta(ctx, t, 0.6, 'BEST MEAL EVER', 1350, 260, 76); });
N[50] = (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [700, 950, 800], z0: 1.25, z1: 1.32, fx: 1050, fy: 560 }, () => { const t = a.t;
  fuego(ctx, t, 650, 1000, 0.6);
  P(ctx, t, ANC, 1050, 1180, 1.3, { mood: 'triste', mira: [-0.4, 0], manoI: [-180, -240], manoD: [60, -120] });
  ctx.save(); ctx.globalAlpha = 0.75; ctx.beginPath(); ctx.arc(1050 + 40 * 1.3, 1180 - 262 * 1.3 - 118 * 1.3 - 8, 26, 0, 7); ctx.fillStyle = '#e8ecf0'; ctx.fill(); ctx.restore();
  rodea(ctx, 1110, 640, 90, 80, F(a, 0.1, 0.4)); rodea(ctx, 1140, 1000, 90, 160, F(a, 0.45, 0.75));
  tarjeta(ctx, 1550, 420, 420, 220, '#fbf6ea', 0.03); plano(ctx, 'BLIND EYE', 1550, 380, 50); plano(ctx, 'WITHERED ARM', 1550, 460, 50, '#e8503a'); });
N[51] = (ctx, a) => escena(ctx, a, { hora: 'noche', fuego: [900, 950, 900] }, () => { const t = a.t; const k = ease(F(a, 0.05, 0.5)), k2 = ease(F(a, 0.5, 0.85));
  fuego(ctx, t, 900, 1000, 0.7); P(ctx, t, ANC, 1150, 1010, 0.9, { mood: k2 > 0.5 ? 'feliz' : 'neutral', sentado: 1, lado: -1, mira: [-0.5, 0] });
  P(ctx, t, NINO, lerp(1700, 1340, k), 1010, 0.55, { mood: 'feliz', anda: k < 1 ? t * 7 : null, lado: -1, mira: [-0.6, 0], manoI: [-180, -260], sostieneI: tira(0.4) });
  P(ctx, t, MUJ, lerp(1700, 1360, k2), 1010, 0.85, { mood: 'feliz', anda: k2 > 0 && k2 < 1 ? t * 6 : null, lado: -1, mira: [-0.6, 0.2], manoI: [-250, -330], manoD: [-160, -360] });
  if (k2 > 0.6) { ctx.save(); ctx.translate(1150, 820); piel(ctx, 0, 40, 220, 120, '#9a6a3e'); ctx.restore(); }
  etiqueta(ctx, t, 0.8, 'WARMEST SPOT', 960, 160, 80); });

// CAP 5 (sigue)
const escudo = (ctx, x, y, s = 1, col = '#4aa0e8') => { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, -150); ctx.quadraticCurveTo(130, -130, 130, -60); ctx.quadraticCurveTo(130, 90, 0, 160); ctx.quadraticCurveTo(-130, 90, -130, -60); ctx.quadraticCurveTo(-130, -130, 0, -150); ctx.closePath(); volumen(ctx, col, -130, -150, 260, 310, 5); ctx.restore(); };
const placa = (ctx, x, y, txt, col = '#ffd93d') => { ctx.save(); ctx.translate(x, y); rr(ctx, -60, -26, 120, 52, 20); ctx.fillStyle = col; ctx.fill(); ctx.strokeStyle = '#2a2230'; ctx.lineWidth = 4; ctx.stroke(); texto(ctx, txt, 0, 2, 30, '#2a2230'); ctx.restore(); };
const estrella = (ctx, t, x0, y0) => { const k = (t * 0.5) % 1; ctx.save(); ctx.globalAlpha = 1 - k; ctx.strokeStyle = '#ffffff'; ctx.lineWidth = 5; ctx.beginPath(); ctx.moveTo(x0 + k * 600, y0 + k * 200); ctx.lineTo(x0 + k * 600 - 120, y0 + k * 200 - 40); ctx.stroke(); ctx.restore(); };

N[52] = (ctx, a) => dato(ctx, a, () => { const t = a.t;
  mapa(ctx, t, 760, 560, 1000, 620, [[-100, 0, 320, 200], [200, 120, 220, 140]], [120, 60], F(a, 0.1, 0.5));
  pop(ctx, F(a, 0.3, 0.5), 880, 470, () => placa(ctx, 0, 0, 'IRAQ', '#ff5a4a'));
  pop(ctx, F(a, 0.45, 0.7), 1500, 600, () => { cueva(ctx, t, 0, 140, 0.7); plano(ctx, 'SHANIDAR', 0, 220, 50, '#6a4a2a'); });
  etiqueta(ctx, t, 0.2, 'A REAL SKELETON', 960, 140, 76); }, '#f3e6c8', '#e2cfa6');
N[53] = (ctx, a) => escena(ctx, a, { hora: ['dia', 'atardecer', 'noche', 'alba'][Math.floor(F(a, 0, 1) * 3.99)], nieve: 0.4, chozas: [[1500, 0.6]], humos: [1500] }, () => { const t = a.t; const n = Math.floor(lerp(1, 12, F(a, 0, 1)));
  P(ctx, t, ANC, 960, 1010, 1.0, { mood: 'feliz', sentado: 1, mira: [0, 0] }); P(ctx, t, NINO, 700, 1010, 0.55, { mood: 'feliz', lado: 1, mira: [0.6, 0] });
  relojArena(ctx, t, 400, 500, 0.7, (t * 0.5) % 1); plano(ctx, n + ' WINTERS', 400, 720, 60, '#ffffff'); etiqueta(ctx, t, 0.2, 'YEARS GO BY', 960, 150, 80); });
N[54] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', fuego: [960, 960, 800] }, () => { const t = a.t;
  fuego(ctx, t, 960, 1000, 0.6); P(ctx, t, ANC, 960, 1060, 0.95, { mood: 'feliz', sentado: 1, mira: [0, 0] });
  [[NEA, 560, 1], [MUJ, 720, 1], [NINA, 1180, -1], [NEA2, 1360, -1]].forEach(([sp, x, l], i) => P(ctx, t + i, sp, x, 1010, sp === NINA ? 0.5 : 0.8, { mood: 'feliz', lado: l, mira: [l * 0.6, 0], manoD: l > 0 ? [180, -260] : undefined, manoI: l < 0 ? [-180, -260] : undefined }));
  tarjeta(ctx, 960, 260, 420, 120, '#fbf6ea', -0.03); plano(ctx, 'BRUTES?', 960, 262, 70, '#2a2230'); tachon(ctx, 960, 260, 380, F(a, 0.3, 0.55));
  pop(ctx, F(a, 0.6, 0.8), 1300, 330, () => corazon(ctx, 0, 0, 0.8)); });
N[55] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const b = 1 + 0.08 * Math.max(0, Math.sin(t * 6));
  craneo(ctx, 760, 560, 1.4, 'neandertal'); pop(ctx, F(a, 0.3, 0.55), 1280, 520, () => { ctx.scale(b, b); corazon(ctx, 0, 0, 1.6); });
  plano(ctx, 'HE WAS CARED FOR', 960, 920, 70, '#e8503a'); }, '#f3e6c8', '#e2cfa6');
N[56] = (ctx, a) => escena(ctx, a, { hora: 'noche', chozas: [[600, 0.7], [1300, 0.6]], fuego: [960, 960, 400] }, () => { const t = a.t;
  fuego(ctx, t, 960, 1000, 0.3); estrella(ctx, t, 300, 120); zzz(ctx, t, 640, 640); zzz(ctx, t + 1, 1330, 700);
  etiqueta(ctx, t, 0.4, 'ALL QUIET', 960, 150, 80); });
// CAP 6
N[57] = (ctx, a) => escena(ctx, a, { hora: 'noche', z0: 1.25, z1: 1.35, fx: 900, fy: 560 }, () => { const t = a.t; const pal = Math.sin(t * 16) > 0.3;
  P(ctx, t, YOU, 900, 1200, 1.3, { mood: 'triste', boca: pal ? 'grito' : null, mira: [0.3, 0], manoD: [150, -480], incl: Math.sin(t * 20) * 0.03 });
  diente(ctx, t, 1400, 520, 1.1, 1); for (let i = 0; i < 6; i++) { const an = i * 1.05 + t * 3; ctx.strokeStyle = '#ff5a4a'; ctx.lineWidth = 8; ctx.beginPath(); ctx.moveTo(1400 + Math.cos(an) * 160, 520 + Math.sin(an) * 160); ctx.lineTo(1400 + Math.cos(an) * 220, 520 + Math.sin(an) * 220); ctx.stroke(); }
  etiqueta(ctx, t, 0.3, 'TOOTHACHE', 960, 270, 80, '#ff5a4a', '#ffffff'); });
N[58] = (ctx, a) => escena(ctx, a, { hora: 'noche', chozas: [[400, 0.7], [1500, 0.7]] }, () => { const t = a.t;
  P(ctx, t, YOU, 960, 1010, 0.9, { mood: 'triste', boca: 'grito', mira: [0, -0.3], manoD: [120, -420], manoI: [-120, -420] });
  asoma(ctx, t, 400, 1000, 0.7, NEA, F(a, 0.2, 0.4), [0.8, 0]); asoma(ctx, t, 1500, 1000, 0.7, MUJ, F(a, 0.35, 0.55), [-0.8, 0]);
  signo(ctx, t, 0.1, 960, 440, 'OWWW', '#ff5a4a'); signo(ctx, t, 0.5, 420, 620, '?', '#ffd93d'); signo(ctx, t, 0.6, 1500, 620, '?', '#ffd93d'); });
N[59] = (ctx, a) => escena(ctx, a, { hora: 'noche', chozas: [[1700, 0.6]], fuego: [500, 950, 500] }, () => { const t = a.t; const k = ease(F(a, 0, 0.6));
  fuego(ctx, t, 400, 1000, 0.4);
  P(ctx, t, YOU, 760, 1010, 0.9, { mood: 'triste', sentado: 1, lado: 1, mira: [0.6, 0], manoD: [110, -330] });
  P(ctx, t, ANC, lerp(1700, 1080, k), 1010, 0.9, { mood: 'feliz', anda: k < 1 ? t * 4 : null, lado: -1, mira: [-0.6, 0], manoI: [-220, -320], sostieneI: corteza('#f4f1ea', 0.2) });
  etiqueta(ctx, t, 0.7, 'TRY THIS', 960, 150, 80); });
N[60] = (ctx, a) => escena(ctx, a, { hora: 'noche', z0: 1.25, z1: 1.32, fx: 960, fy: 560 }, () => { const t = a.t; const ch = Math.sin(t * 9);
  P(ctx, t, YOU, 960, 1200, 1.3, { mood: 'aburrido', cierra: ch > 0, boca: ch > 0 ? 'o' : null, mira: [0, 0], manoD: [90, -470], sostieneD: corteza('#f4f1ea', 1.3), incl: ch * 0.02 });
  for (let i = 0; i < 3; i++) { ctx.save(); ctx.globalAlpha = 0.8; ctx.fillStyle = '#9acd5a'; ctx.beginPath(); ctx.arc(1300 + i * 40, 420 - ((t * 60 + i * 50) % 150), 14, 0, 7); ctx.fill(); ctx.restore(); }
  etiqueta(ctx, t, 0.3, 'BITTER!', 1400, 260, 90, '#9acd5a'); });
N[61] = (ctx, a) => escena(ctx, a, { z0: 1.05, z1: 1.1, sinBosque: true }, () => { const t = a.t;
  alamo(ctx, t, 960, 1010, 1.3); P(ctx, t, ANC, 1300, 1010, 0.8, { mood: 'feliz', lado: -1, mira: [-0.6, -0.3], manoI: [-220, -320] });
  pop(ctx, F(a, 0.2, 0.45), 960, 300, () => { tarjeta(ctx, 0, 0, 440, 120, '#2fb36a', 0, null); texto(ctx, '+ PHARMACY', 0, 4, 56, '#ffffff'); });
  plano(ctx, 'POPLAR BARK = SALICYLIC ACID', 960, 1060, 46, '#2a2230'); });
N[62] = (ctx, a) => dato(ctx, a, () => { const t = a.t;
  mapa(ctx, t, 700, 560, 900, 620, [[-160, 40, 360, 220]], [-100, 0], F(a, 0.1, 0.5)); pop(ctx, F(a, 0.3, 0.5), 600, 470, () => placa(ctx, 0, 0, 'SPAIN', '#ff5a4a'));
  pop(ctx, F(a, 0.45, 0.7), 1450, 560, () => { craneo(ctx, 0, 0, 1.0, 'neandertal'); ctx.beginPath(); ctx.ellipse(70, 60, 60, 44, 0, 0, 7); ctx.fillStyle = 'rgba(255,90,74,0.55)'; ctx.fill(); });
  plano(ctx, 'EL SIDRÓN', 1450, 860, 56, '#6a4a2a'); plano(ctx, 'ABSCESS', 1450, 930, 44, '#e8503a'); }, '#f3e6c8', '#e2cfa6');
N[63] = (ctx, a) => escena(ctx, a, { sinBosque: true, z0: 1.15, z1: 1.2, fx: 960, fy: 700 }, () => { const t = a.t; const ch = Math.sin(t * 8);
  cueva(ctx, t, 960, 1080, 1.4, '#8a7a6a'); ctx.save(); ctx.translate(960, 1080); ctx.beginPath(); ctx.ellipse(0, -200, 560, 340, 0, Math.PI, 0); ctx.fillStyle = '#3a2e26'; ctx.fill(); ctx.restore();
  P(ctx, t, NEA, 960, 1080, 1.05, { mood: 'triste', sentado: 1, cierra: ch > 0, boca: ch > 0 ? 'o' : null, mira: [0, 0], manoD: [90, -460], sostieneD: corteza('#f4f1ea', 1.3) });
  etiqueta(ctx, t, 0.3, '50,000 YEARS AGO', 960, 260, 76); });
N[64] = (ctx, a) => escena(ctx, a, { chozas: [[1700, 0.5]], z0: 1.08, z1: 1.12 }, () => { const t = a.t; const k = F(a, 0.1, 0.8);
  P(ctx, t, YOU, 960, 1010, 1.0, { mood: 'sorpresa', mira: [0, 0.4], manoI: [-200, -260], manoD: [200, -260] });
  for (const s of [-1, 1]) { ctx.save(); ctx.translate(960 + s * 150, 820); rr(ctx, -40, 0, 80, 70, 14); volumen(ctx, '#f0f0f4', -40, 0, 80, 70, 2); ctx.restore(); }
  const it = [(c) => telefono(c, 0.5), (c) => { ctx.beginPath(); ctx.arc(0, 0, 18, 0, 7); ctx.fillStyle = '#c0c4cc'; ctx.fill(); }, (c) => { rr(c, -30, -8, 60, 16, 6); c.fillStyle = '#ffd93d'; c.fill(); }];
  it.forEach((f, i) => { const kk = F(a, 0.1 + i * 0.15, 0.4 + i * 0.15); if (kk <= 0) return; ctx.save(); ctx.translate(960 + (i - 1) * 180, 880 + kk * 120); ctx.rotate(kk * 3); f(ctx); ctx.restore(); });
  etiqueta(ctx, t, 0.5, 'NOTHING USEFUL', 960, 150, 80); });
N[65] = (ctx, a) => dato(ctx, a, () => { const t = a.t;
  pop(ctx, F(a, 0.05, 0.3), 960, 540, () => { aguja(ctx, 0, 0, 2.2, 0.5, 1); });
  brillos(ctx, t, 1150, 420, 100, '#ffd93d'); rodea(ctx, 1200, 420, 90, 90, F(a, 0.3, 0.6)); plano(ctx, 'THE EYE', 1380, 340, 54, '#e8503a');
  plano(ctx, 'BONE NEEDLE', 960, 920, 70, '#6a4a2a'); }, '#f3e6c8', '#e2cfa6');
N[66] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const sh = Math.sin(t * 9) * 30;
  ctx.save(); ctx.translate(760 + sh, 560); ctx.beginPath(); ctx.ellipse(0, 0, 260, 80, 0, 0, Math.PI); ctx.closePath(); volumen(ctx, '#b08a5a', -260, 0, 520, 80, 3);
  ctx.strokeStyle = '#6b4a2e'; ctx.lineWidth = 3; for (let i = -5; i <= 5; i++) { ctx.beginPath(); ctx.moveTo(i * 44, 0); ctx.lineTo(i * 36, 70); ctx.stroke(); } ctx.restore();
  for (let i = 0; i < 8; i++) { const yy = 660 + ((t * 300 + i * 70) % 400); ctx.beginPath(); ctx.arc(700 + (i % 4) * 40, yy, 8, 0, 7); ctx.fillStyle = '#9a8060'; ctx.fill(); }
  pop(ctx, F(a, 0.4, 0.6), 1400, 540, () => { tarjeta(ctx, 0, 0, 460, 150, '#ff5a4a', -0.05, null); texto(ctx, 'NOT FOUND', 0, 4, 70, '#ffffff'); });
  plano(ctx, 'NO NEANDERTHAL NEEDLE… YET', 960, 960, 50, '#6a4a2a'); }, '#f3e6c8', '#e2cfa6');
N[67] = (ctx, a) => escena(ctx, a, { nieve: 1, rachas: 2, viento: 1 }, () => { const t = a.t; const tr = Math.sin(t * 30) * 0.03;
  P(ctx, t, HUM, 620, 1010, 1.0, { mood: 'feliz', mira: [0.4, 0] }); P(ctx, t, NEA, 1300, 1010, 1.0, { mood: 'miedo', incl: tr, mira: [-0.4, 0], manoI: [-120, -300], manoD: [120, -300] });
  plano(ctx, 'FITTED', 620, 1080, 56, '#2fb36a'); plano(ctx, 'DRAPED', 1300, 1080, 56, '#e8503a');
  for (let i = 0; i < 4; i++) { ctx.strokeStyle = 'rgba(255,255,255,0.9)'; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(1500 - i * 30, 600 + i * 60 + Math.sin(t * 9 + i) * 10); ctx.lineTo(1380 - i * 30, 600 + i * 60); ctx.stroke(); }
  etiqueta(ctx, t, 0.3, 'BLIZZARD TEST', 960, 150, 80); });
N[68] = (ctx, a) => escena(ctx, a, { chozas: [[200, 0.5], [1750, 0.5]], humos: [200, 1750] }, () => { const t = a.t; const k = ease(F(a, 0, 0.5)), k2 = F(a, 0.5, 0.8);
  P(ctx, t, NEA, lerp(500, 820, k), 1010, 0.95, { mood: 'feliz', anda: k < 1 ? t * 5 : null, lado: 1, mira: [0.6, 0], manoD: [200, -300], sostieneD: k2 < 0.5 ? (c) => fardo(c, 40, 0, 0.5) : piedraM(0, 0.6) });
  P(ctx, t, HUM, lerp(1450, 1120, k), 1010, 0.95, { mood: 'feliz', anda: k < 1 ? t * 5 : null, lado: -1, mira: [-0.6, 0], manoI: [-200, -300], sostieneI: k2 < 0.5 ? piedraM(0, 0.6) : (c) => fardo(c, -40, 0, 0.5) });
  pop(ctx, F(a, 0.7, 0.9), 960, 420, () => corazon(ctx, 0, 0, 0.7)); etiqueta(ctx, t, 0.4, 'TRADE', 960, 150, 80); });
// CAP 7
N[69] = (ctx, a) => dato(ctx, a, () => { const t = a.t; const k = ease(F(a, 0, 0.6));
  ctx.save(); ctx.translate(960, 560); ctx.scale(lerp(1, 0.3, k), lerp(1, 0.3, k)); ctx.globalAlpha = 1 - k * 0.8; P(ctx, t, YOU, 0, 400, 1.1, { mood: 'sorpresa', mira: [0, 0] }); ctx.restore();
  ctx.save(); ctx.globalAlpha = k; adn(ctx, t, 960, 540, 1100, 400, { n: 16, resalta: [5, 11], col: '#4aa0e8' }); ctx.restore();
  etiqueta(ctx, t, 0.6, 'ZOOM INTO YOU', 960, 140, 76); }, '#f3e6c8', '#e2cfa6');
N[70] = (ctx, a) => escena(ctx, a, { hora: 'alba', chozas: [[1700, 0.6]], humos: [1700] }, () => { const t = a.t; const k = ease(F(a, 0.2, 0.6));
  [[NEA2, 1250], [NINA, 1450], [ANC, 1620]].forEach(([sp, x], i) => P(ctx, t + i, sp, x, 1010, sp === NINA ? 0.5 : 0.8, { mood: 'feliz', lado: -1, mira: [-0.6, 0] }));
  P(ctx, t, MUJ, 1050, 1010, 0.9, { mood: 'feliz', lado: -1, mira: [-0.6, 0], manoI: [-240, lerp(-300, -440, k)], manoD: [-180, lerp(-300, -440, k)] });
  P(ctx, t, k > 0.8 ? { ...YOU, pieles: true } : YOU, 720, 1010, 0.95, { mood: k > 0.8 ? 'feliz' : 'sorpresa', lado: 1, mira: [0.6, 0] });
  if (k < 0.8) { ctx.save(); ctx.translate(lerp(960, 760, k), lerp(600, 680, k)); piel(ctx, 0, 0, 240, 140, '#9a6a3e'); ctx.restore(); }
  etiqueta(ctx, t, 0.7, 'ONE OF US', 960, 150, 80); });
N[71] = (ctx, a) => escena(ctx, a, { chozas: [[1750, 0.5]], humos: [1750] }, () => { const t = a.t;
  P(ctx, t, NEA, 700, 1010, 0.95, { mood: 'feliz', lado: 1, mira: [0.6, 0], manoD: [200, -300] }); P(ctx, t, HUM, 1220, 1010, 0.95, { mood: 'feliz', lado: -1, mira: [-0.6, 0], manoI: [-200, -300] });
  P(ctx, t, NINO, 960, 1010, 0.5, { mood: 'feliz', salto: Math.abs(Math.sin(t * 5)) * 30, manoI: [-120, -360], manoD: [120, -360] });
  pop(ctx, F(a, 0.3, 0.5), 960, 400, () => corazon(ctx, 0, 0, 0.9)); etiqueta(ctx, t, 0.5, 'MIXED FAMILIES', 960, 150, 80); });
N[72] = (ctx, a) => escena(ctx, a, { sinBosque: true }, () => { const t = a.t;
  const sps = [YOU, HUM, MUJ, { ...YOU, ropa: '#c8423a' }, { ...HUM, ropa: '#2fb36a' }, { ...YOU, ropa: '#ffd93d' }, HUM];
  sps.forEach((sp, i) => { const x = 220 + i * 250; P(ctx, t + i, sp, x, 1010, 0.7, { mood: 'feliz', mira: [0, 0] }); pop(ctx, F(a, 0.1 + i * 0.08, 0.25 + i * 0.08), x, 860, () => placa(ctx, 0, 0, 'DNA ' + ['2%', '1.8%', '2.1%', '1.5%', '2%', '1.9%', '2.2%'][i])); });
  etiqueta(ctx, t, 0.2, 'MOST OF US', 960, 150, 80); });
N[73] = (ctx, a) => escena(ctx, a, { z0: 1.3, z1: 1.38, fx: 960, fy: 700, hora: 'noche' }, () => { const t = a.t; const g = 0.5 + 0.5 * Math.sin(t * 3);
  P(ctx, t, YOU, 960, 1300, 1.4, { mood: 'sorpresa', mira: [0, 0.5], manoI: [-110, -200], manoD: [110, -200] });
  ctx.save(); ctx.globalAlpha = 0.35 + 0.4 * g; ctx.beginPath(); ctx.arc(960, 1010, 130, 0, 7); ctx.fillStyle = '#ffd93d'; ctx.fill(); ctx.restore(); brillos(ctx, t, 960, 1010, 150, '#ffd93d');
  etiqueta(ctx, t, 0.3, '≈ 2% NEANDERTHAL', 960, 280, 80); });
N[74] = (ctx, a) => dato(ctx, a, () => { const t = a.t;
  pop(ctx, F(a, 0.05, 0.3), 620, 520, () => { escudo(ctx, 0, 0, 1.1); texto(ctx, '+', 0, 0, 160, '#ffffff'); }); plano(ctx, 'IMMUNE SYSTEM', 620, 780, 54, '#2a2230');
  for (let i = 0; i < 4; i++) { const an = t * 1.5 + i * 1.57; const r = 260 + Math.sin(t * 4 + i) * 20; ctx.save(); ctx.translate(620 + Math.cos(an) * r, 520 + Math.sin(an) * r); ctx.beginPath(); ctx.arc(0, 0, 26, 0, 7); ctx.fillStyle = '#9acd5a'; ctx.fill(); ctx.restore(); }
  pop(ctx, F(a, 0.35, 0.6), 1300, 520, () => { rr(ctx, -170, -130, 340, 260, 40); volumen(ctx, '#e0ac82', -170, -130, 340, 260, 4); for (let i = 0; i < 6; i++) { ctx.beginPath(); ctx.arc(-120 + i * 48, -60 + (i % 2) * 70, 10, 0, 7); ctx.fillStyle = '#c08a62'; ctx.fill(); } });
  plano(ctx, 'SKIN', 1300, 780, 54, '#2a2230'); etiqueta(ctx, t, 0.2, 'THEIR GIFTS', 960, 140, 76); }, '#f3e6c8', '#e2cfa6');
N[75] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', sinBosque: true }, () => { const t = a.t; const k = F(a, 0, 1); const pos = Math.min(4, Math.floor(k * 5));
  const sps = [NEA, MUJ, HUM, { ...HUM, ropa: '#4a6aa0' }, YOU];
  sps.forEach((sp, i) => P(ctx, t + i, sp, 220 + i * 370, 1010, 0.8, { mood: 'feliz', lado: 1, mira: [0.6, 0], manoD: [200, -300] }));
  const x = 220 + (pos + ((k * 5) % 1)) * 370 + 200; adn(ctx, t, Math.min(x, 1720), 640, 120, 160, { n: 5, col: '#ffd93d' }); brillos(ctx, t, Math.min(x, 1720), 640, 90, '#ffd93d');
  etiqueta(ctx, t, 0.2, 'PASSED DOWN', 960, 150, 80); });
N[76] = (ctx, a) => escena(ctx, a, { hora: 'atardecer', chozas: [[1700, 0.55]], humos: [1700], z0: 1.05, z1: 1.12 }, () => { const t = a.t;
  P(ctx, t, NEA, 1150, 1010, 1.0, { mood: 'feliz', lado: -1, mira: [-0.5, 0], manoI: [-300, -380] });
  P(ctx, t, { ...YOU, pieles: true }, 780, 1010, 1.0, { mood: 'feliz', lado: 1, mira: [0.5, -0.1] });
  for (let i = 0; i < 4; i++) { const kk = (t * 0.4 + i / 4) % 1; ctx.save(); ctx.globalAlpha = 1 - kk; corazon(ctx, 900 + i * 60, 460 - kk * 220, 0.5); ctx.restore(); }
  etiqueta(ctx, t, 0.5, 'FAMILY', 960, 150, 90); });

// ---------- orden final: cada beat de narración = 2 planos (viejo + nuevo) ----------
export const nuevoPrimero = new Set([]);
export const nuevos = N;
export const ancho = {};
{ let k = 0; for (let i = 0; i < 79; i++) { const v = VIEJO[i], n = N[i]; if (n && nuevoPrimero.has(i)) { ancho[k++] = n; ancho[k++] = v; } else { ancho[k++] = v; if (n) ancho[k++] = n; } } }
