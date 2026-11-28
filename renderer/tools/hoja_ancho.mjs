// Hoja de prueba de escenas a medida HORIZONTALES (export «ancho»): node tools/hoja_ancho.mjs <id> <salida.png> [duracion=5] [desde] [hasta]
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontDir = path.join(R, '..', 'assets', 'fonts');
for (const f of fs.readdirSync(fontDir).filter((f) => f.endsWith('.ttf'))) GlobalFonts.registerFromPath(path.join(fontDir, f), 'Poppins');
GlobalFonts.registerFromPath(path.join(R, '..', 'assets', 'branding', 'fonts', 'Anton-Regular.ttf'), 'Anton');
const [id, out, durS, d0, d1] = process.argv.slice(2); const dur = Number(durS || 5);
const { ancho } = await import(pathToFileURL(path.join(R, 'scenes', 'medida', id + '.mjs')).href);
const keys = Object.keys(ancho).map(Number).sort((a, b) => a - b).filter((k) => k >= Number(d0 ?? 0) && k <= Number(d1 ?? 1e9));
const W = 1920, H = 1080, S = 0.2, cw = W * S, ch = H * S;
const sheet = createCanvas(6 * cw, Math.ceil(keys.length / 2) * ch), sx = sheet.getContext('2d'); sx.fillStyle = '#333'; sx.fillRect(0, 0, sheet.width, sheet.height);
const c = createCanvas(W, H), x = c.getContext('2d');
keys.forEach((k, i) => {
  [0.1, 0.5, 0.92].forEach((f, j) => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.fillStyle = '#ff00ff'; x.fillRect(0, 0, W, H);
    const t = dur * f; x.save();
    try { ancho[k](x, { t, d: dur, dur, params: {}, who: {}, WW: W, WH: H }, {}); } catch (e) { console.log(`plano ${k}: ERROR ${e.stack.split('\n').slice(0, 2).join(' ')}`); }
    x.restore(); x.setTransform(1, 0, 0, 1, 0, 0);
    sx.drawImage(c, ((i % 2) * 3 + j) * cw, Math.floor(i / 2) * ch, cw, ch);
  });
  sx.fillStyle = '#fff'; sx.font = '28px Poppins'; sx.fillText(String(k), (i % 2) * 3 * cw + 8, Math.floor(i / 2) * ch + 30);
});
fs.writeFileSync(out, sheet.toBuffer('image/png')); console.log('ok', keys.length, 'planos');
