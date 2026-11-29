// pedido-39-01 — "What If the Internet Died?" — estilo PAPEL, ~2 escenas por frase
import { lerp, ease, back, ph, clamp, personaje, capa, rr, texto, hash, signo, impacto, nube, W, H } from '../../lib/papel.mjs';
import { TU, VEC1, VEC2, rel, mezcla, cam, fondoPlano, calle, coche, taza } from './pedido-38-01.mjs';
const U = (a) => clamp(a.t / a.d);
const LN = '#2a2230';
const BARISTA = { skin: '#c68a5e', hair: 'mono', hairCol: '#2b1d14', ropa: '#6b4a2e', pants: '#2c2433', shoes: '#2c2433', mujer: true };
const CAMIONERO = { skin: '#e6b38e', hair: 'corto', hairCol: '#6b4a2e', ropa: '#3f6fb5', pants: '#4a3a2a', shoes: '#2c2433', sombrero: true };
const INGE = { skin: '#f1c7a0', hair: 'punta', hairCol: '#e0b040', ropa: '#5a6a7a', pants: '#2c2433', shoes: '#2c2433' };
const COLA = [VEC1, VEC2, INGE, { ...VEC1, ropa: '#43a35a' }, { ...VEC2, ropa: '#e2b43c' }, { ...INGE, ropa: '#c0392b' }];

// ---------- piezas ----------
function wifi(ctx, x, y, s, on, col = '#43c97a') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); ctx.lineCap = 'round';
  for (let i = 0; i < 3; i++) { ctx.strokeStyle = on > i / 3 ? col : 'rgba(80,80,90,0.35)'; ctx.lineWidth = 14; ctx.beginPath(); ctx.arc(0, 0, 30 + i * 30, -2.4, -0.74); ctx.stroke(); }
  ctx.fillStyle = on > 0 ? col : 'rgba(80,80,90,0.35)'; ctx.beginPath(); ctx.arc(0, 0, 10, 0, 7); ctx.fill();
  if (on <= 0) { ctx.strokeStyle = '#e74c3c'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(-90, -110); ctx.lineTo(90, 10); ctx.stroke(); } ctx.restore(); }
function movilP(ctx, x, y, s, pantalla) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -150, -290, 300, 580, 40); rel(ctx, '#2a2a33', 8);
  rr(ctx, -130, -250, 260, 500, 18); ctx.fillStyle = '#eef3f8'; ctx.fill(); ctx.save(); ctx.beginPath(); rr(ctx, -130, -250, 260, 500, 18); ctx.clip(); pantalla(ctx); ctx.restore();
  rr(ctx, -40, -278, 80, 12, 6); ctx.fillStyle = '#111'; ctx.fill(); ctx.restore(); }
const movilMano = (scr) => (ctx) => { ctx.save(); ctx.rotate(-0.1); rr(ctx, -22, -70, 44, 80, 8); rel(ctx, '#2a2a33', 3); rr(ctx, -17, -64, 34, 66, 4); ctx.fillStyle = scr || '#9fd8ff'; ctx.fill(); ctx.restore(); };
const tarjeta = (ctx) => { rr(ctx, -40, -56, 80, 52, 6); rel(ctx, '#2f66b3', 3); ctx.fillStyle = '#f2d24a'; ctx.fillRect(-28, -44, 18, 14); };
function datafono(ctx, t, x, y, s, est) { // est: 'listo' | 'gira' | 'error' | 'ok'
  ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -110, -200, 220, 360, 30); rel(ctx, '#3e4650', 6);
  rr(ctx, -84, -170, 168, 130, 12); ctx.fillStyle = est === 'error' ? '#3a0f14' : '#d8ecff'; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 4; ctx.stroke();
  if (est === 'gira') { for (let i = 0; i < 8; i++) { ctx.globalAlpha = ((i + Math.floor(t * 10)) % 8) / 8; ctx.beginPath(); ctx.arc(Math.cos(i / 8 * 6.28) * 36, -105 + Math.sin(i / 8 * 6.28) * 36, 9, 0, 7); ctx.fillStyle = '#2f66b3'; ctx.fill(); } ctx.globalAlpha = 1; }
  else if (est === 'error') { texto(ctx, 'ERROR', 0, -100, 44, '#ff4a5a'); }
  else if (est === 'ok') { texto(ctx, '✓', 0, -100, 70, '#43c97a'); } else texto(ctx, 'TAP', 0, -100, 44, '#2f66b3');
  for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rr(ctx, -70 + c * 50, -10 + r * 46, 40, 34, 8); rel(ctx, '#c8ced6', 3); }
  ctx.restore(); }
function cafeteria(ctx, t, c, o = {}) {
  capa(ctx, c, 0.5, () => { const g = ctx.createLinearGradient(0, 0, 0, 1500); g.addColorStop(0, '#f6e2c0'); g.addColorStop(1, '#e8c89a'); ctx.fillStyle = g; ctx.fillRect(-500, -400, W + 1000, 2000);
    for (let i = 0; i < 6; i++) { ctx.fillStyle = i % 2 ? '#efd6ae' : '#f6e2c0'; ctx.fillRect(-300 + i * 300, 0, 150, 1500); }
    rr(ctx, 180, 520, 720, 260, 14); rel(ctx, '#2f3a2f', 6); ['LATTE  $5', 'MOCHA  $6', 'TEA    $3'].forEach((s, i) => texto(ctx, s, 540, 580 + i * 70, 44, '#f4efe2'));
    for (let i = 0; i < 4; i++) { const x = 240 + i * 200, sw = Math.sin(t * 1.5 + i) * 0.05; ctx.save(); ctx.translate(x, 380); ctx.rotate(sw); ctx.strokeStyle = LN; ctx.lineWidth = 3; ctx.beginPath(); ctx.moveTo(0, -400); ctx.lineTo(0, 0); ctx.stroke(); ctx.beginPath(); ctx.moveTo(-40, 40); ctx.lineTo(40, 40); ctx.lineTo(20, 0); ctx.lineTo(-20, 0); ctx.closePath(); rel(ctx, '#e2b43c', 3);
      ctx.fillStyle = 'rgba(255,240,170,0.35)'; ctx.beginPath(); ctx.moveTo(-40, 40); ctx.lineTo(-120, 300); ctx.lineTo(120, 300); ctx.lineTo(40, 40); ctx.fill(); ctx.restore(); }
    rr(ctx, 120, 840, 260, 200, 10); rel(ctx, '#9aa4b0', 5); for (let i = 0; i < 3; i++) { const k = (t * 0.7 + i / 3) % 1; ctx.globalAlpha = 1 - k; ctx.beginPath(); ctx.arc(200 + i * 40, 830 - k * 140, 14 + k * 16, 0, 7); ctx.fillStyle = '#fff'; ctx.fill(); } ctx.globalAlpha = 1;
    if (o.fondo) o.fondo(); });
  capa(ctx, c, 0.8, () => { if (o.medio) o.medio(); rr(ctx, -200, 1180, 1500, 260, 10); rel(ctx, '#8a5a3a', 6); rr(ctx, -220, 1160, 1540, 36, 8); rel(ctx, '#c9a27a', 4);
    for (let i = 0; i < 5; i++) { ctx.save(); ctx.translate(520 + i * 70, 1160); taza(ctx); ctx.restore(); } });
  capa(ctx, c, 1, () => { if (o.frente) o.frente(); });
}
function supermercado(ctx, t, c, vacio = 0, o = {}) {
  capa(ctx, c, 0.6, () => { fondoPlano(ctx, '#eef1f4', '#d4dbe2'); ctx.fillStyle = '#f6f8fa'; for (let i = 0; i < 5; i++) { ctx.fillRect(100 + i * 200, 160, 120, 24); }
    for (const [x, w] of [[-60, 560], [560, 560]]) { rr(ctx, x, 560, w, 860, 8); rel(ctx, '#b8c2cc', 6);
      for (let r = 0; r < 5; r++) { rr(ctx, x + 10, 680 + r * 150, w - 20, 16, 4); rel(ctx, '#7a8692', 3);
        for (let j = 0; j < 7; j++) { const id = r * 7 + j + x; if (hash(id) < vacio * 1.1) continue; const col = ['#e74c3c', '#f2d24a', '#43a35a', '#2f66b3', '#f4efe2', '#e2683c'][(r + j) % 6];
          rr(ctx, x + 22 + j * (w - 44) / 7, 680 + r * 150 - 90, (w - 44) / 7 - 12, 90, 6); rel(ctx, col, 3); } } }
    texto(ctx, 'MILK', 220, 620, 44, LN); texto(ctx, 'BREAD', 840, 620, 44, LN); });
  capa(ctx, c, 1, () => { ctx.fillStyle = '#c9d1d8'; ctx.fillRect(-400, 1420, 2000, 400); ctx.strokeStyle = 'rgba(0,0,0,0.08)'; ctx.lineWidth = 4; for (let i = -4; i < 14; i++) { ctx.beginPath(); ctx.moveTo(i * 120, 1420); ctx.lineTo(i * 160 - 300, 1820); ctx.stroke(); } if (o.frente) o.frente(); });
}
function carretera(ctx, t, c, vel, o = {}) {
  capa(ctx, c, 0.3, () => { const g = ctx.createLinearGradient(0, 0, 0, 1200); g.addColorStop(0, '#f3b46b'); g.addColorStop(1, '#ffe2b0'); ctx.fillStyle = g; ctx.fillRect(-500, -400, 2000, 1800);
    ctx.fillStyle = '#c98a5a'; ctx.beginPath(); ctx.moveTo(-500, 1150); for (let x = -500; x <= 1600; x += 100) ctx.lineTo(x, 1000 + Math.sin(x * 0.01) * 80 + hash(x) * 40); ctx.lineTo(1600, 1300); ctx.lineTo(-500, 1300); ctx.fill();
    for (let i = 0; i < 3; i++) nube(ctx, t, ((hash(i + 8) * 1400 + t * 15) % 1400) - 200, 300 + i * 100, 0.5, { col: '#fff4e0' }); });
  capa(ctx, c, 1, () => { ctx.fillStyle = '#d9b47a'; ctx.fillRect(-400, 1200, 2000, 160); ctx.fillStyle = '#4a4a52'; ctx.fillRect(-400, 1320, 2000, 500);
    ctx.fillStyle = '#f2d24a'; const off = (t * vel * 700) % 220; for (let i = -4; i < 14; i++) ctx.fillRect(i * 220 - off, 1500, 110, 14);
    for (let i = 0; i < 4; i++) { const x = ((i * 380 - t * vel * 200) % 1520 + 1520) % 1520 - 200; ctx.save(); ctx.translate(x, 1250); rr(ctx, -6, -140, 12, 140, 3); rel(ctx, '#6b4a2e', 3); ctx.beginPath(); ctx.ellipse(0, -150, 60, 30, 0, 0, 7); rel(ctx, '#5f9a4c', 3); ctx.restore(); }
    if (o.frente) o.frente(); });
}
function camion(ctx, t, x, y, s, { vel = 0, luz = 0 } = {}) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  rr(ctx, -380, -300, 470, 270, 10); rel(ctx, '#f4efe2', 6); texto(ctx, 'FREIGHT', -145, -165, 60, '#c0392b');
  ctx.beginPath(); ctx.moveTo(100, -30); ctx.lineTo(100, -240); ctx.lineTo(230, -240); ctx.lineTo(290, -140); ctx.lineTo(290, -30); ctx.closePath(); rel(ctx, '#c0392b', 6);
  ctx.beginPath(); ctx.moveTo(130, -150); ctx.lineTo(130, -215); ctx.lineTo(215, -215); ctx.lineTo(255, -150); ctx.closePath(); rel(ctx, '#bfe3f7', 4);
  if (luz > 0) { ctx.fillStyle = `rgba(255,60,40,${0.5 + 0.5 * Math.sin(t * 12)})`; ctx.beginPath(); ctx.arc(-376, -60, 16, 0, 7); ctx.fill(); }
  for (const wx of [-300, -180, 200]) { ctx.save(); ctx.translate(wx, -20); ctx.rotate(t * vel * 8); ctx.beginPath(); ctx.arc(0, 0, 44, 0, 7); rel(ctx, '#2c2433', 5); ctx.beginPath(); ctx.arc(0, 0, 16, 0, 7); rel(ctx, '#b0b0b0', 3); ctx.fillStyle = '#777'; ctx.fillRect(-4, -38, 8, 20); ctx.restore(); }
  ctx.restore(); }
function avion(ctx, x, y, s, col = '#f4f7fb') { ctx.save(); ctx.translate(x, y); ctx.scale(s, s);
  ctx.beginPath(); ctx.ellipse(0, 0, 260, 46, 0, 0, 7); rel(ctx, col, 6); ctx.beginPath(); ctx.moveTo(-40, 0); ctx.lineTo(60, 0); ctx.lineTo(-60, 150); ctx.lineTo(-120, 150); ctx.closePath(); rel(ctx, '#c8d2dc', 5);
  ctx.beginPath(); ctx.moveTo(-200, -20); ctx.lineTo(-250, -140); ctx.lineTo(-200, -140); ctx.lineTo(-150, -30); ctx.closePath(); rel(ctx, '#2f66b3', 5);
  for (let i = 0; i < 7; i++) { ctx.beginPath(); ctx.arc(-120 + i * 40, -10, 9, 0, 7); ctx.fillStyle = '#5a7a9a'; ctx.fill(); } ctx.beginPath(); ctx.arc(230, -6, 20, -1.2, 0.4); ctx.strokeStyle = LN; ctx.lineWidth = 4; ctx.stroke(); ctx.restore(); }
function surtidor(ctx, t, x, y, s, pant) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -110, -520, 220, 520, 16); rel(ctx, '#e74c3c', 6); rr(ctx, -80, -480, 160, 110, 10); ctx.fillStyle = pant === 'error' ? '#3a0f14' : '#d8ecff'; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 4; ctx.stroke();
  texto(ctx, pant === 'error' ? 'ERROR' : '$0.00', 0, -425, 36, pant === 'error' ? '#ff4a5a' : LN); rr(ctx, -70, -330, 140, 70, 8); rel(ctx, '#f4efe2', 4); texto(ctx, 'CARD ONLY', 0, -296, 22, '#c0392b');
  ctx.strokeStyle = '#2c2433'; ctx.lineWidth = 12; ctx.beginPath(); ctx.moveTo(100, -250); ctx.quadraticCurveTo(200, -100, 140, -40); ctx.stroke(); ctx.restore(); }
function cajero(ctx, t, x, y, s, on) { ctx.save(); ctx.translate(x, y); ctx.scale(s, s); rr(ctx, -200, -700, 400, 700, 14); rel(ctx, '#8fa3c0', 6); rr(ctx, -150, -620, 300, 220, 12);
  ctx.fillStyle = on > 0.5 ? '#2f66b3' : '#0d0d12'; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 5; ctx.stroke(); if (on > 0.5) { texto(ctx, 'WELCOME', 0, -540, 44, '#fff'); texto(ctx, 'INSERT CARD', 0, -470, 30, '#d8ecff'); }
  else if (Math.sin(t * 30) > 0.6 && on > 0.3) { ctx.fillStyle = 'rgba(255,255,255,0.3)'; ctx.fillRect(-150, -520, 300, 6); }
  rr(ctx, -90, -360, 180, 20, 6); rel(ctx, '#2c2433', 3); for (let r = 0; r < 3; r++) for (let c = 0; c < 3; c++) { rr(ctx, -70 + c * 50, -310 + r * 44, 40, 32, 6); rel(ctx, '#d8dde3', 3); }
  rr(ctx, -120, -140, 240, 24, 6); rel(ctx, '#2c2433', 3); texto(ctx, 'ATM', 0, -650, 34, '#fff'); ctx.restore(); }

// ---------- gancho: la red cae y el dinero se esfuma ----------
function gancho(ctx, t, k) {
  if (k < 0.55) { const kk = k / 0.55, cae = ease(ph(kk, 0.15, 0.6));
    calle(ctx, t, cam(t, lerp(1, 1.12, kk), 540, 1150, cae > 0.2 && cae < 0.9 ? 6 : 0), { luz: 1 - cae, medio: () => {
      for (let i = 0; i < 5; i++) wifi(ctx, 160 + i * 190, 520 + hash(i) * 200, 0.7, cae > hash(i) * 0.6 + 0.2 ? 0 : 1 - ((t * 2 + i) % 1) * 0.3);
      ctx.strokeStyle = LN; ctx.lineWidth = 6; for (let i = 0; i < 3; i++) { const sag = 30 + cae * 260 * (i % 2 ? 1 : 0.7); ctx.beginPath(); ctx.moveTo(-100, 800 + i * 40); ctx.quadraticCurveTo(540, 800 + i * 40 + sag, 1200, 790 + i * 40); ctx.stroke(); }
      if (cae > 0.4) for (let i = 0; i < 6; i++) { const ch = (t * 3 + i / 6) % 1; ctx.fillStyle = `rgba(255,220,80,${1 - ch})`; ctx.beginPath(); ctx.arc(540 + Math.cos(i) * ch * 120, 880 + ch * 120, 8, 0, 7); ctx.fill(); } },
      frente: () => { personaje(ctx, t, VEC2, 790, 1410, 0.72, { mood: cae > 0.5 ? 'miedo' : 'neutral', mira: [-0.3, -0.4], sostieneD: movilMano(cae > 0.5 ? '#333' : '#9fd8ff'), manoD: [110, -330] });
        personaje(ctx, t, TU, 380, 1410, 0.85, { mood: cae > 0.5 ? 'miedo' : 'sorpresa', mira: [0.1, -0.5], sostieneD: movilMano(cae > 0.5 ? '#333' : '#9fd8ff'), manoD: [120, -360 + Math.sin(t * 9) * 30 * cae] }); } });
    texto(ctx, cae > 0.5 ? 'NO SIGNAL' : 'ONLINE', 540, 760, 130, cae > 0.5 ? '#ff4a5a' : '#43c97a'); }
  else { const kk = (k - 0.55) / 0.45, va = ease(ph(kk, 0.1, 0.8)); fondoPlano(ctx, '#1d2b3a', '#0e1620'); // la app del banco: el saldo se deshace
    movilP(ctx, 540, 1150, 1.6, (cx) => { cx.fillStyle = '#2f66b3'; cx.fillRect(-130, -250, 260, 90); texto(cx, 'MY BANK', 0, -200, 30, '#fff'); texto(cx, 'BALANCE', 0, -100, 26, '#5a6a7a');
      const n = '$2,480.00'; for (let i = 0; i < n.length; i++) { const d = clamp(va * 1.6 - i * 0.07); cx.save(); cx.globalAlpha = 1 - d; cx.translate(-104 + i * 26, -40 + d * d * 300); cx.rotate(d * 3); texto(cx, d > 0.3 ? '-' : n[i], 0, 0, 40, LN); cx.restore(); }
      if (va > 0.6) texto(cx, 'UNAVAILABLE', 0, 60, 28, '#e74c3c'); });
    for (let i = 0; i < 10; i++) { const d = clamp(va * 1.5 - hash(i) * 0.5); if (d <= 0) continue; ctx.save(); ctx.globalAlpha = 1 - d; ctx.translate(540 + (hash(i + 2) - 0.5) * 900 * d, 1100 - d * 600 + d * d * 900); ctx.rotate(d * 6 + i);
      rr(ctx, -60, -30, 120, 60, 6); rel(ctx, '#7fbf6a', 3); texto(ctx, '$', 0, 4, 34, '#2f5a2a'); ctx.restore(); }
    texto(ctx, 'MONEY: GONE', 540, 760, 130, '#ffd93d'); }
}

const PLANOS = {
  // 0 — "The internet dies. Your money dies with it."
  0: (ctx, a) => gancho(ctx, a.t, U(a)),
  // 1 — "Your morning coffee gets declined."
  1: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; cafeteria(ctx, t, cam(t, 1.0, 540, 1150), { frente: () => {
        personaje(ctx, t, BARISTA, 760, 1420, 0.82, { mood: 'feliz', mira: [-0.5, 0], sostieneI: taza, manoI: [-140, -330 + Math.sin(t * 3) * 10] });
        const tap = Math.sin(ph(k, 0.4, 0.8) * Math.PI); personaje(ctx, t, TU, lerp(220, 330, ease(ph(k, 0, 0.4))), 1420, 0.85, { mood: 'feliz', anda: k < 0.4 ? t * 8 : null, lado: 1, mira: [0.6, 0.2], sostieneD: tarjeta, manoD: [180 + tap * 50, -300 + tap * 40] });
        datafono(ctx, t, 560, 1180, 0.5, 'listo'); } });
      texto(ctx, '7:45 AM', 540, 760, 120, '#6b4a2e'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#f6e2c0', '#e8c89a'); // primer plano: la pantalla dice DECLINED, la taza se aparta
      datafono(ctx, t, 540, 1150, 2.2, k > 0.3 ? 'error' : 'gira');
      ctx.save(); ctx.translate(lerp(540, 380, ease(ph(k, 0.1, 0.4))), 860 - Math.sin(ph(k, 0.1, 0.4) * Math.PI) * 60); tarjeta(ctx); ctx.scale(2, 2); ctx.restore();
      ctx.save(); ctx.translate(lerp(900, 1180, ease(ph(k, 0.5, 0.9))), 1560); ctx.scale(2, 2); taza(ctx); ctx.restore();
      if (k > 0.3) { impacto(ctx, t, 540, 900, ph(k, 0.3, 0.6), 260, '#ff4a5a'); texto(ctx, 'DECLINED', 540, 760, 140, '#ff4a5a'); } } },
  // 2 — "The card reader spins. Then: ERROR."
  2: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; cafeteria(ctx, t, cam(t, lerp(1.2, 1.45, k), 540, 1100), { frente: () => { // tú y la barista miran el datáfono girar
        personaje(ctx, t, BARISTA, 770, 1420, 0.82, { mood: 'aburrido', mira: [-0.6, 0.4], manoI: [-120, -260] });
        personaje(ctx, t, TU, 320, 1420, 0.85, { mood: 'neutral', mira: [0.6, 0.4], manoD: [200, -250 + Math.sin(t * 6) * 8], incl: 0.08 });
        datafono(ctx, t, 545, 1180, 0.55, 'gira'); } });
      texto(ctx, 'LOADING…', 540, 1640, 100, '#2f66b3'); }
    else { const k = (u - 0.5) / 0.5; cafeteria(ctx, t, cam(t, 1.05, 540, 1150, k > 0.1 && k < 0.3 ? 8 : 0), { frente: () => {
        personaje(ctx, t, BARISTA, 770, 1420, 0.82, { mood: 'triste', mira: [-0.6, 0], manoI: [-200, -420], manoD: [200, -420] }); // se encoge de hombros
        personaje(ctx, t, TU, 320, 1420, 0.85, { mood: 'enfado', mira: [0.6, 0.2], manoD: [200, -320 + Math.abs(Math.sin(t * 8)) * 60], sostieneD: tarjeta });
        datafono(ctx, t, 545, 1180, 0.55, 'error'); signo(ctx, t, a.d * 0.55, 770, 1000, '?', '#ffd93d'); } });
      texto(ctx, 'ERROR', 540, 760, 160, '#ff4a5a'); } },
  // 3 — "Ten people behind you try their cards. Same error."
  3: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; cafeteria(ctx, t, cam(t, lerp(1.0, 0.92, k), 540, 1150), { medio: () => { // la cola entera prueba su tarjeta
        for (let i = 0; i < 6; i++) { const x = 160 + i * 150, tap = Math.max(0, Math.sin(t * 4 + i * 1.3)); personaje(ctx, t, COLA[i], x, 1170, 0.55, { mood: tap > 0.5 ? 'esfuerzo' : 'neutral', mira: [0.3, 0], sostieneD: tarjeta, manoD: [120 + tap * 40, -380 + tap * 60] });
          if (tap > 0.8) texto(ctx, '✗', x + 70, 820, 60, '#ff4a5a'); } } });
      texto(ctx, '10 CARDS', 540, 1640, 130, '#2a2230'); }
    else { const k = (u - 0.5) / 0.5; cafeteria(ctx, t, cam(t, 1.05, 540, 1150, 4), { frente: () => { // todos levantan las tarjetas, enfadados
        for (let i = 0; i < 5; i++) { const x = 160 + i * 190; personaje(ctx, t, COLA[i], x, 1420 + (i % 2) * 20, 0.7, { mood: i % 2 ? 'enfado' : 'sorpresa', mira: [0, -0.4], sostieneD: tarjeta, manoD: [80, -560 + Math.sin(t * 7 + i) * 30], manoI: [-140, -300] }); }
        for (let i = 0; i < 5; i++) { const d = ph(k, i * 0.12, i * 0.12 + 0.3); if (d > 0) { ctx.save(); ctx.globalAlpha = 1 - d * 0.3; texto(ctx, 'ERROR', 160 + i * 190, 1420 - 0.7 * 640 - d * 30, 34, '#ff4a5a'); ctx.restore(); } } } });
      texto(ctx, 'SAME ERROR', 540, 760, 130, '#ff4a5a'); } },
  // 4 — "Hour two. The ATM screen goes blank."
  4: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; calle(ctx, t, cam(t, 1.02, 540, 1150), { frente: () => { // fila en el cajero
        cajero(ctx, t, 300, 1330, 0.75, 1); for (let i = 0; i < 3; i++) personaje(ctx, t, COLA[i + 2], 580 + i * 150, 1410, 0.62, { mood: 'aburrido', mira: [-0.6, 0], manoI: i === 1 ? [-120, -250] : undefined });
        personaje(ctx, t, TU, 470, 1420, 0.8, { mood: 'neutral', anda: k < 0.5 ? t * 7 : null, lado: -1, mira: [-0.6, -0.3], sostieneI: tarjeta, manoI: [-150, -360] }); } });
      texto(ctx, 'HOUR 2', 540, 760, 140, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5, off = 1 - ease(ph(k, 0.15, 0.4)); fondoPlano(ctx, '#bcc6d2', '#8fa3c0'); // primer plano: la pantalla se apaga; tú golpeas el cajero
      cajero(ctx, t, 540, 1700, 1.9, off);
      const golpe = Math.max(0, Math.sin((k - 0.45) * 30)) * (k > 0.45 ? 1 : 0); ctx.save(); ctx.translate(830 - golpe * 60, 760 + golpe * 20); ctx.rotate(-0.4); rr(ctx, -50, -50, 100, 110, 40); rel(ctx, '#f2c9a5', 5); ctx.restore();
      if (golpe > 0.8) texto(ctx, 'KNOCK', 830, 620, 70, '#2a2230');
      texto(ctx, 'BLANK', 540, 1640, 140, '#ffffff'); } },
  // 5 — "Hour four. Your phone shows full bars. Calls won't connect."
  5: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#e8eef4', '#c8d6e4'); // el móvil: barras llenas, «Calling…» → «Call failed»
      movilP(ctx, 540, 1220, 1.25, (cx) => { for (let i = 0; i < 4; i++) { rr(cx, 50 + i * 18, -232 - i * 6, 12, 12 + i * 6, 2); cx.fillStyle = '#2a2230'; cx.fill(); }
        cx.beginPath(); cx.arc(0, -90, 60, 0, 7); cx.fillStyle = '#c8d2dc'; cx.fill(); texto(cx, 'MOM', 0, 10, 36, LN);
        texto(cx, k < 0.6 ? 'Calling' + '.'.repeat(1 + Math.floor(t * 3) % 3) : 'Call failed', 0, 60, 26, k < 0.6 ? '#5a6a7a' : '#e74c3c');
        cx.beginPath(); cx.arc(0, 180, 36, 0, 7); cx.fillStyle = '#e74c3c'; cx.fill(); });
      texto(ctx, 'FULL BARS', 540, 640, 110, '#2a2230'); if (k > 0.6) texto(ctx, 'NO CALL', 540, 1650, 120, '#e74c3c'); }
    else { const k = (u - 0.5) / 0.5; calle(ctx, t, cam(t, 1.03, 540, 1150), { frente: () => { // en la calle: todos sacuden el móvil en alto
        personaje(ctx, t, VEC1, 220, 1410, 0.7, { mood: 'enfado', sostieneD: movilMano(), manoD: [60, -600 + Math.sin(t * 12) * 40], mira: [0.2, -0.8] });
        personaje(ctx, t, TU, 540, 1420, 0.85, { mood: 'esfuerzo', sostieneD: movilMano(), manoD: [100 + Math.sin(t * 14) * 40, -560], mira: [0.2, -0.7] });
        personaje(ctx, t, VEC2, 850, 1410, 0.7, { mood: 'triste', sostieneI: movilMano(), manoI: [-80, -380], mira: [-0.2, 0.4], anda: t * 5, lado: -1 }); } });
      texto(ctx, 'HOUR 4', 540, 760, 140, '#ffd93d'); } },
  // 6 — "Hour six. Every flight on Earth is grounded."
  6: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#1d2430', '#0e1218'); // el panel de salidas pasa a CANCELLED fila a fila
      rr(ctx, 90, 560, 900, 1000, 14); rel(ctx, '#111318', 8); texto(ctx, 'DEPARTURES', 540, 630, 56, '#f2d24a');
      ['NEW YORK', 'LONDON', 'TOKYO', 'PARIS', 'DUBAI', 'SYDNEY', 'MIAMI', 'ROME'].forEach((c, i) => { const y = 720 + i * 100, can = k > 0.1 + i * 0.09, flip = clamp((k - 0.1 - i * 0.09) * 12);
        texto(ctx, c, 290, y, 50, '#e8e8e8'); ctx.save(); ctx.translate(770, y); ctx.scale(1, can ? Math.abs(Math.cos(flip * Math.PI)) * 0.0 + (flip >= 1 ? 1 : Math.abs(Math.cos(flip * Math.PI))) : 1); texto(ctx, can && flip > 0.5 ? 'CANCELLED' : 'ON TIME', 0, 0, 46, can && flip > 0.5 ? '#ff4a5a' : '#43c97a'); ctx.restore(); });
      personaje(ctx, t, TU, 880, 1920, 0.62, { mood: 'sorpresa', mira: [-0.6, -0.6], manoD: [60, -400] }); texto(ctx, 'HOUR 6', 540, 1700, 120, '#ffd93d'); }
    else { const k = (u - 0.5) / 0.5; capa(ctx, cam(t, lerp(1, 1.06, k), 540, 1150), 1, () => { // pista: aviones parados, la gente durmiendo en la terminal
        const g = ctx.createLinearGradient(0, 0, 0, 1300); g.addColorStop(0, '#8fb8d8'); g.addColorStop(1, '#e4eef6'); ctx.fillStyle = g; ctx.fillRect(-500, -400, 2000, 1800);
        for (let i = 0; i < 3; i++) nube(ctx, t, ((hash(i) * 1400 + t * 20) % 1400) - 200, 260 + i * 100, 0.5, { col: '#ffffff' });
        ctx.fillStyle = '#9aa4b0'; ctx.fillRect(-400, 1000, 2000, 500); ctx.fillStyle = '#fff'; for (let i = -2; i < 10; i++) ctx.fillRect(i * 180, 1200, 90, 12);
        avion(ctx, 300, 980, 0.9); avion(ctx, 800, 1060, 0.8, '#fbe9d0');
        rr(ctx, -200, 1260, 1500, 30, 4); rel(ctx, '#8fa3c0', 4); ctx.fillStyle = 'rgba(190,225,250,0.35)'; ctx.fillRect(-200, 400, 1500, 860);
        ctx.fillStyle = '#c9d1d8'; ctx.fillRect(-400, 1420, 2000, 400);
        personaje(ctx, t, VEC1, 260, 1430, 0.7, { mood: 'aburrido', sentado: 1, cierra: true, incl: -0.2 + Math.sin(t) * 0.03 });
        personaje(ctx, t, VEC2, 520, 1430, 0.66, { mood: 'triste', sentado: 1, mira: [0.6, -0.6], sostieneD: movilMano('#333'), manoD: [80, -260] });
        personaje(ctx, t, TU, 820, 1430, 0.8, { mood: 'triste', mira: [-0.4, -0.3], anda: t * 5, lado: -1, manoI: [-100, -250] });
        for (let i = 0; i < 3; i++) { const z = (t * 0.7 + i / 3) % 1; ctx.globalAlpha = 1 - z; texto(ctx, 'z', 300 + z * 40, 1060 - z * 100, 30 + z * 20, LN); } ctx.globalAlpha = 1; });
      texto(ctx, 'ALL FLIGHTS: GROUNDED', 540, 760, 86, '#c0392b'); } },
  // 7 — "Then the trucks stop."
  7: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, v = 1 - ease(ph(k, 0.2, 0.85)); carretera(ctx, t, cam(t, 1.0, 540, 1200), v, { frente: () => {
        camion(ctx, t, lerp(250, 520, ease(clamp(k * 1.2))), 1500, 0.8, { vel: v, luz: v < 0.4 ? 1 : 0 }); } });
      texto(ctx, 'TRUCKS…', 540, 760, 140, '#2a2230'); }
    else { const k = (u - 0.5) / 0.5; carretera(ctx, t, cam(t, 1.15, 600, 1250), 0, { frente: () => { // el camionero baja y mira la tablet muerta
        camion(ctx, t, 460, 1500, 0.8, { luz: 1 });
        personaje(ctx, t, CAMIONERO, lerp(760, 820, ease(ph(k, 0, 0.3))), 1500, 0.72, { mood: 'enfado', mira: [0, 0.5], sostieneD: (cx) => { rr(cx, -50, -70, 100, 80, 8); rel(cx, '#2a2a33', 3); rr(cx, -42, -62, 84, 64, 4); cx.fillStyle = '#111'; cx.fill(); texto(cx, '✗', 0, -26, 30, '#ff4a5a'); }, manoD: [80, -380], manoI: [-140, -500 + Math.sin(t * 6) * 30] }); } });
      texto(ctx, 'STOP', 540, 760, 160, '#ff4a5a'); } },
  // 8 — "Trucks carry 72% of America's freight. Dispatch runs online."
  8: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, para = ph(k, 0.55, 0.75); fondoPlano(ctx, '#e8eef4', '#c8d6e4'); // mapa de EE. UU. con camiones que se mueven y se congelan
      ctx.save(); ctx.translate(540, 1100); ctx.beginPath(); ctx.moveTo(-420, -160); ctx.lineTo(-200, -230); ctx.lineTo(200, -220); ctx.lineTo(330, -260); ctx.lineTo(420, -150); ctx.lineTo(380, 20); ctx.lineTo(260, 120); ctx.lineTo(300, 240); ctx.lineTo(200, 160); ctx.lineTo(0, 150); ctx.lineTo(-120, 230); ctx.lineTo(-240, 120); ctx.lineTo(-420, 60); ctx.closePath(); rel(ctx, '#bfe0b0', 6);
      ctx.strokeStyle = '#9aa4b0'; ctx.lineWidth = 6; ctx.setLineDash([16, 12]); const rutas = [[[-380, -80], [340, -120]], [[-300, 80], [260, 100]], [[-100, -200], [-40, 140]], [[150, -200], [220, 120]]]; rutas.forEach(([p, q]) => { ctx.beginPath(); ctx.moveTo(...p); ctx.lineTo(...q); ctx.stroke(); }); ctx.setLineDash([]);
      rutas.forEach(([p, q], i) => { const s = ((t * 0.15 * (1 - para) + i * 0.3) % 1); const tt = para >= 1 ? (0.5 + i * 0.1) % 1 : s; const x = lerp(p[0], q[0], tt), y = lerp(p[1], q[1], tt); rr(ctx, x - 22, y - 14, 44, 28, 5); rel(ctx, para >= 1 ? '#9a9a9a' : '#c0392b', 3); }); ctx.restore();
      const n = Math.round(72 * ease(ph(k, 0, 0.5))); rr(ctx, 190, 1450, 700, 60, 26); rel(ctx, '#fff', 5); rr(ctx, 196, 1456, 688 * n / 100, 48, 22); ctx.fillStyle = '#c0392b'; ctx.fill();
      texto(ctx, n + '% OF FREIGHT', 540, 1620, 100, '#c0392b'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#d8d2c4', '#b8ae9a'); const c = cam(t, 1.05, 540, 1150); capa(ctx, c, 1, () => { // oficina de despacho: pantallas negras
        for (let i = 0; i < 3; i++) { rr(ctx, 160 + i * 260, 780, 220, 160, 10); rel(ctx, '#2c2433', 5); rr(ctx, 172 + i * 260, 792, 196, 136, 6); ctx.fillStyle = i === 1 && Math.sin(t * 25) > 0.7 ? '#334' : '#0d0d12'; ctx.fill(); texto(ctx, 'OFFLINE', 270 + i * 260, 862, 26, '#ff4a5a'); }
        rr(ctx, 80, 1060, 920, 40, 8); rel(ctx, '#8a6a4a', 5); rr(ctx, 120, 1100, 30, 320, 4); rel(ctx, '#6b4a2e', 3); rr(ctx, 930, 1100, 30, 320, 4); rel(ctx, '#6b4a2e', 3);
        ctx.save(); ctx.translate(560, 1040); ctx.rotate(Math.sin(t * 2) * 0.05); rr(ctx, -200, -40, 400, 40, 4); rel(ctx, '#f4efe2', 3); ctx.strokeStyle = '#2f66b3'; ctx.lineWidth = 4; ctx.beginPath(); ctx.moveTo(-160, -20); ctx.quadraticCurveTo(0, -36, 150, -16); ctx.stroke(); ctx.restore();
        personaje(ctx, t, INGE, 380, 1420, 0.85, { mood: 'miedo', mira: [0.4, 0.6], manoD: [160, -330], manoI: [-60, -560] });
        personaje(ctx, t, VEC2, 760, 1420, 0.8, { mood: 'esfuerzo', mira: [-0.3, 0.6], sostieneD: (cx) => { rr(cx, -10, -70, 20, 70, 3); rel(cx, '#2c2433', 3); }, manoD: [-100, -320 + Math.sin(t * 9) * 20] }); });
      texto(ctx, 'DISPATCH: ONLINE ONLY', 540, 1640, 84, '#2a2230'); } },
  // 9 — "Gas pumps take cards only. Your tank stays empty."
  9: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; calle(ctx, t, cam(t, 1.05, 540, 1200), { frente: () => {
        rr(ctx, -100, 860, 1300, 60, 8); rel(ctx, '#e74c3c', 5); rr(ctx, 120, 920, 30, 420, 4); rel(ctx, '#d8dde3', 3); rr(ctx, 930, 920, 30, 420, 4); rel(ctx, '#d8dde3', 3);
        surtidor(ctx, t, 300, 1420, 0.85, k > 0.5 ? 'error' : 'ok'); coche(ctx, t, 700, 1560, 0.7, '#3f6fb5');
        const mete = Math.sin(ph(k, 0.2, 0.5) * Math.PI); personaje(ctx, t, TU, 480, 1420, 0.8, { mood: k > 0.5 ? 'enfado' : 'neutral', mira: [-0.6, -0.3], sostieneI: tarjeta, manoI: [-170 - mete * 30, -440] }); } });
      texto(ctx, 'CARD ONLY', 540, 760, 130, '#ff4a5a'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#2c2433', '#16121a'); // el indicador en E y tú empujando el coche
      ctx.save(); ctx.translate(540, 900); ctx.beginPath(); ctx.arc(0, 0, 220, Math.PI, 0); rel(ctx, '#f4efe2', 8); texto(ctx, 'E', -170, -30, 50, '#e74c3c'); texto(ctx, 'F', 170, -30, 50, LN);
      const an = Math.PI + 0.12 + Math.sin(t * 20) * 0.01 * (k < 0.3 ? 1 : 0); ctx.strokeStyle = '#e74c3c'; ctx.lineWidth = 10; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(an) * 180, Math.sin(an) * 180); ctx.stroke(); ctx.beginPath(); ctx.arc(0, 0, 20, 0, 7); rel(ctx, LN, 3);
      if (Math.sin(t * 8) > 0) { ctx.beginPath(); ctx.arc(150, 60, 24, 0, 7); ctx.fillStyle = '#ffb030'; ctx.fill(); } ctx.restore();
      ctx.fillStyle = '#4a4a52'; ctx.fillRect(0, 1560, W, 360); const x = lerp(700, 760, k); coche(ctx, t, x, 1700, 0.75, '#3f6fb5', { vel: 0.1 });
      personaje(ctx, t, TU, x - 220, 1720, 0.7, { mood: 'esfuerzo', incl: 0.35, manoI: [180, -300], manoD: [200, -320], anda: t * 3, lado: 1 });
      texto(ctx, 'EMPTY', 540, 1250, 140, '#ffb030'); } },
  // 10 — "By day three, the shelves are bare. Milk, bread, water. Gone."
  10: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5, v = ease(ph(k, 0, 1)); supermercado(ctx, t, cam(t, 1.0, 540, 1150, 3), v * 0.7, { frente: () => { // carritos y gente arrasando
        for (let i = 0; i < 4; i++) { const x = ((i * 300 + t * (i % 2 ? 380 : -380)) % 1500 + 1500) % 1500 - 200; personaje(ctx, t, COLA[i], x, 1430, 0.66, { mood: 'esfuerzo', anda: t * 14, lado: i % 2 ? 1 : -1, manoI: [-150, -320], manoD: [150, -320], sostieneD: (cx) => { rr(cx, -24, -40, 48, 40, 6); rel(cx, ['#e74c3c', '#f2d24a', '#43a35a', '#f4efe2'][i], 3); } }); } } });
      texto(ctx, 'DAY 3', 540, 760, 150, '#c0392b'); }
    else { const k = (u - 0.5) / 0.5; supermercado(ctx, t, cam(t, lerp(1.05, 1.15, k), 540, 1150), 1, { frente: () => { // estantes vacíos; tú con la última barra de pan
        personaje(ctx, t, TU, 540, 1430, 0.9, { mood: k > 0.5 ? 'triste' : 'sorpresa', mira: [Math.sin(t * 1.5) * 0.7, -0.2], sostieneD: (cx) => { cx.beginPath(); cx.ellipse(0, -20, 60, 26, -0.3, 0, 7); rel(cx, '#d9a05a', 3); }, manoD: [150, -330] });
         } });
      const lista = ['MILK', 'BREAD', 'WATER'].filter((_, i) => k > 0.1 + i * 0.22); texto(ctx, lista.join(' · ') || ' ', 540, 1640, 90, '#c0392b'); texto(ctx, 'GONE', 540, 760, 150, '#2a2230'); } },
  // 11 — "In 2021, Facebook's engineers got locked out. Their badges ran on the same network."
  11: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#cfd8e2', '#a9b6c4'); const c = cam(t, 1.0, 540, 1150); capa(ctx, c, 1, () => { // la tarjeta pita en rojo, la puerta no abre
        rr(ctx, 200, 500, 680, 920, 10); rel(ctx, '#8fa3c0', 8); ctx.fillStyle = 'rgba(200,235,255,0.55)'; ctx.fillRect(220, 520, 640, 880); ctx.strokeStyle = LN; ctx.lineWidth = 6; ctx.beginPath(); ctx.moveTo(540, 520); ctx.lineTo(540, 1400); ctx.stroke();
        rr(ctx, 900, 900, 70, 110, 10); rel(ctx, '#2c2433', 4); ctx.beginPath(); ctx.arc(935, 930, 14, 0, 7); ctx.fillStyle = k > 0.35 && Math.sin(t * 14) > -0.3 ? '#ff3b3b' : '#555'; ctx.fill();
        const tap = Math.sin(ph(k, 0.15, 0.5) * Math.PI); personaje(ctx, t, INGE, 720, 1420, 0.88, { mood: k > 0.4 ? 'sorpresa' : 'neutral', mira: [0.8, -0.2], sostieneD: (cx) => { rr(cx, -30, -50, 60, 44, 5); rel(cx, '#f4efe2', 3); cx.fillStyle = '#2f66b3'; cx.fillRect(-20, -42, 16, 16); }, manoD: [160 + tap * 30, -400] }); });
      texto(ctx, '2021', 540, 760, 160, '#2a2230'); if (k > 0.4) texto(ctx, 'ACCESS DENIED', 540, 1640, 100, '#ff3b3b'); }
    else { const k = (u - 0.5) / 0.5; fondoPlano(ctx, '#2c3e50', '#1b2836'); const c = cam(t, 1.05, 540, 1150, 3); capa(ctx, c, 1, () => { // varios ingenieros atrapados fuera golpeando el cristal; dentro, servidores
        rr(ctx, 120, 460, 840, 960, 10); rel(ctx, '#3e4650', 8); for (let i = 0; i < 4; i++) { rr(ctx, 180 + i * 200, 560, 150, 560, 8); rel(ctx, '#1d2430', 4); for (let j = 0; j < 9; j++) { ctx.fillStyle = Math.sin(t * 6 + i + j * 2) > 0.3 ? '#43c97a' : '#1f3a2a'; ctx.fillRect(200 + i * 200, 590 + j * 58, 18, 10); } }
        ctx.fillStyle = 'rgba(160,210,240,0.25)'; ctx.fillRect(140, 480, 800, 920);
        [[260, INGE], [540, { ...VEC1, ropa: '#5a6a7a' }], [810, { ...VEC2, ropa: '#5a6a7a' }]].forEach(([x, p], i) => { const g = Math.abs(Math.sin(t * 7 + i * 2)); personaje(ctx, t, p, x, 1440, 0.82, { mood: i === 1 ? 'enfado' : 'miedo', mira: [0, -0.4], manoI: [-80, -520 - g * 30], manoD: [80, -520 + g * 20] }); }); });
      texto(ctx, 'LOCKED OUT', 540, 760, 130, '#ffd93d'); } },
  // 12 — "Cash or barter: what would you use?"
  12: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; // pantalla partida: billetes contra trueque
      ctx.save(); ctx.beginPath(); ctx.rect(0, 0, W / 2, H); ctx.clip(); fondoPlano(ctx, '#dff0d8', '#b8dca8'); for (let i = 0; i < 8; i++) { const y = ((hash(i) * 1600 + t * 160) % 1600) + 200; ctx.save(); ctx.translate(80 + hash(i + 3) * 380, y); ctx.rotate(t + i); rr(ctx, -60, -30, 120, 60, 6); rel(ctx, '#7fbf6a', 3); texto(ctx, '$', 0, 4, 34, '#2f5a2a'); ctx.restore(); } ctx.restore();
      ctx.save(); ctx.beginPath(); ctx.rect(W / 2, 0, W / 2, H); ctx.clip(); fondoPlano(ctx, '#f6e2c0', '#e8c89a');
      ctx.save(); ctx.translate(810, 1050 + Math.sin(t * 3) * 20); for (let i = 0; i < 3; i++) { ctx.beginPath(); ctx.ellipse(-70 + i * 70, 0, 34, 44, 0, 0, 7); rel(ctx, '#f4efe2', 4); } ctx.restore();
      ctx.save(); ctx.translate(810, 1300); ctx.rotate(Math.sin(t * 4) * 0.2); rr(ctx, -40, -80, 80, 160, 10); rel(ctx, '#2c2433', 4); rr(ctx, -16, -96, 32, 18, 4); rel(ctx, '#c0392b', 3); ctx.restore(); ctx.restore();
      ctx.fillStyle = LN; ctx.fillRect(W / 2 - 8, 0, 16, H); texto(ctx, 'CASH', 270, 1640, 110, '#2f5a2a'); texto(ctx, 'BARTER', 810, 1640, 110, '#8a5a3a');
      ctx.save(); ctx.translate(540, 1150); const s = back(ph(k, 0.2, 0.5)); ctx.scale(s, s); ctx.beginPath(); ctx.arc(0, 0, 100, 0, 7); rel(ctx, '#ffd93d', 6); texto(ctx, 'OR', 0, 6, 80, LN); ctx.restore(); }
    else { const k = (u - 0.5) / 0.5; cafeteria(ctx, t, cam(t, 1.05, 540, 1150), { frente: () => { // tú ofreces huevos por un café; la barista se lo piensa
        personaje(ctx, t, BARISTA, 770, 1420, 0.82, { mood: k > 0.6 ? 'feliz' : 'aburrido', mira: [-0.6, 0.2], sostieneI: taza, manoI: [-150, -320], manoD: [k > 0.6 ? 60 : 120, k > 0.6 ? -560 : -250] });
        personaje(ctx, t, TU, 320, 1420, 0.85, { mood: 'esfuerzo', mira: [0.6, 0], sostieneD: (cx) => { for (let i = 0; i < 3; i++) { cx.beginPath(); cx.ellipse(-26 + i * 26, -24, 14, 18, 0, 0, 7); rel(cx, '#f4efe2', 3); } }, manoD: [200, -330 + Math.sin(t * 5) * 14] }); } });
      signo(ctx, t, a.d * 0.5, 540, 860, '?', '#ffd93d'); texto(ctx, 'WHAT WOULD YOU USE?', 540, 1640, 86, '#2a2230'); } },
  // 13 — bucle: "All of this, because one morning…" → acaba en el plano 0 (k=0)
  13: (ctx, a) => { const t = a.t, u = U(a);
    if (u < 0.5) { const k = u / 0.5; fondoPlano(ctx, '#ffe6c4', '#f6c890'); const c = cam(t, lerp(1.15, 1.0, k), 540, 1150); capa(ctx, c, 1, () => { // amanece; te despiertas y coges el móvil
        ctx.beginPath(); ctx.arc(800, 600, 200, 0, 7); ctx.fillStyle = '#bfe3f7'; ctx.fill(); ctx.strokeStyle = LN; ctx.lineWidth = 8; ctx.stroke(); ctx.beginPath(); ctx.arc(800, 640 - k * 60, 60, Math.PI, 0); ctx.fillStyle = '#ffd93d'; ctx.fill();
        rr(ctx, 80, 1180, 640, 120, 20); rel(ctx, '#f4efe2', 6); rr(ctx, 60, 1300, 680, 120, 10); rel(ctx, '#8a5a3a', 5); rr(ctx, 780, 1200, 200, 220, 8); rel(ctx, '#c9a27a', 5);
        wifi(ctx, 880, 1120, 0.5, 1); personaje(ctx, t, TU, 330, 1300, 0.8, { mood: k > 0.5 ? 'feliz' : 'aburrido', sentado: 1, cierra: k < 0.3, manoD: [lerp(100, 300, ease(ph(k, 0.3, 0.8))), -300], incl: -0.1, mira: [0.6, 0] }); });
      texto(ctx, '7:00 AM', 540, 760, 120, '#8a5a3a'); }
    else gancho(ctx, a.t, 0); },
};
const _p0 = PLANOS[0];
PLANOS[0] = (ctx, a, K) => (a.params && a.params.bucle ? PLANOS[13](ctx, a, K) : _p0(ctx, a, K));
export default PLANOS;
