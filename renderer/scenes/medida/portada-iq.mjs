// Portada provisional del largo «What If You Had Infinite IQ?» (se moverá al largo-42-01.mjs).
import { P, vineta, tinte, cerebro, rr, volumen, hash } from '../../lib/papel_ancho.mjs';

const PT = (ctx, s, x, y, size, col, rot = -0.04) => { ctx.save(); ctx.translate(x, y); ctx.rotate(rot); ctx.font = `${size}px Anton`; ctx.textAlign = 'left'; ctx.textBaseline = 'alphabetic'; ctx.lineJoin = 'round'; ctx.lineWidth = size * 0.2; ctx.strokeStyle = '#0d0a14'; ctx.strokeText(s, 0, 0); ctx.fillStyle = col; ctx.fillText(s, 0, 0); ctx.restore(); };
const PGLOW = (ctx, fn, col = 'rgba(255,255,255,0.95)', blur = 45) => { ctx.save(); ctx.shadowColor = col; ctx.shadowBlur = blur; fn(); ctx.restore(); fn(); };
const NEON = (ctx, s, x, y, size, col) => { ctx.save(); ctx.translate(x, y); ctx.rotate(0.04); ctx.font = `${size}px Anton`; const w = ctx.measureText(s).width + size * 0.9, h = size * 1.45;
  ctx.beginPath(); rr(ctx, -w / 2, -h / 2, w, h, size * 0.35); ctx.fillStyle = 'rgba(14,10,24,0.85)'; ctx.fill(); ctx.shadowColor = col; ctx.shadowBlur = 40; ctx.lineWidth = 12; ctx.strokeStyle = col; ctx.stroke(); ctx.stroke(); ctx.shadowBlur = 0; ctx.lineWidth = 4; ctx.strokeStyle = 'rgba(255,255,255,0.85)'; ctx.stroke();
  ctx.textAlign = 'center'; ctx.textBaseline = 'middle'; ctx.shadowColor = col; ctx.shadowBlur = 30; ctx.fillStyle = '#fff'; ctx.fillText(s, 0, size * 0.06); ctx.restore(); };

export const YOU = { skin: '#f2cfae', hair: 'punta', hairCol: '#7a4a2a', ropa: '#2f5fd0', pants: '#3a3f5a', shoes: '#2a2a3a' };
export const AGENTE = { skin: '#f0c9a8', hair: 'corto', hairCol: '#1a1a22', ropa: '#16161e', traje: true, corbata: '#111', camisa: '#f4f4f4', gafas: true, pants: '#14141a', shoes: '#0a0a0e' };

// todoterreno negro de cristales tintados con los faros encendidos (de frente)
export function suv(ctx, x, y, s = 1, faros = 1) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -300, -330, 600, 330, 46); volumen(ctx, '#1c1d24', -300, -330, 600, 330, 7);
  rr(ctx, -240, -300, 480, 120, 22); ctx.fillStyle = '#05060a'; ctx.fill(); ctx.strokeStyle = '#3a3c48'; ctx.lineWidth = 5; ctx.stroke();
  ctx.strokeStyle = 'rgba(160,190,255,0.25)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.moveTo(-180, -290); ctx.lineTo(-90, -190); ctx.stroke();
  rr(ctx, -150, -150, 300, 60, 12); ctx.fillStyle = '#0a0a10'; ctx.fill(); ctx.strokeStyle = '#555866'; ctx.lineWidth = 4; for (let i = 1; i < 6; i++) { ctx.beginPath(); ctx.moveTo(-150 + i * 50, -150); ctx.lineTo(-150 + i * 50, -90); ctx.stroke(); }
  for (const sx of [-1, 1]) { ctx.save(); ctx.shadowColor = '#fff6d0'; ctx.shadowBlur = 60 * faros; rr(ctx, sx * 230 - 55, -160, 110, 50, 16); ctx.fillStyle = '#fffbe8'; ctx.fill(); ctx.restore();
    const g = ctx.createRadialGradient(sx * 230, -135, 10, sx * 230, -135, 380); g.addColorStop(0, `rgba(255,250,220,${0.55 * faros})`); g.addColorStop(1, 'rgba(255,250,220,0)'); ctx.fillStyle = g; ctx.fillRect(sx * 230 - 400, -520, 800, 800); }
  rr(ctx, -310, -40, 620, 50, 16); volumen(ctx, '#2a2b33', -310, -40, 620, 50, 4);
  for (const sx of [-1, 1]) { rr(ctx, sx * 220 - 50, -10, 100, 70, 14); ctx.fillStyle = '#08080c'; ctx.fill(); }
  ctx.restore(); }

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
