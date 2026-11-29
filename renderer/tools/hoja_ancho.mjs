// Hoja de prueba de escenas a medida HORIZONTALES (export «ancho»): node tools/hoja_ancho.mjs <id> <salida.png> [duracion=5] [desde] [hasta]
// Opcionales (para gastar menos al mirarla; sin ellas sale igual que siempre):
//   --pagina=N    parte la hoja en páginas de N planos: <salida>_1.png, <salida>_2.png… (cada página se ve nítida)
//   --momentos=1  solo el fotograma del medio de cada plano (repaso rápido); 3 = inicio, mitad y final (por defecto)
import { createCanvas, GlobalFonts } from '@napi-rs/canvas';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { unirCapitulos } from './capitulos.mjs';
const R = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const fontDir = path.join(R, '..', 'assets', 'fonts');
for (const f of fs.readdirSync(fontDir).filter((f) => f.endsWith('.ttf'))) GlobalFonts.registerFromPath(path.join(fontDir, f), 'Poppins');
GlobalFonts.registerFromPath(path.join(R, '..', 'assets', 'branding', 'fonts', 'Anton-Regular.ttf'), 'Anton');
const flags = Object.fromEntries(process.argv.slice(2).filter((a) => a.startsWith('--')).map((a) => a.slice(2).split('=')));
const [id, out, durS, d0, d1] = process.argv.slice(2).filter((a) => !a.startsWith('--')); const dur = Number(durS || 5);
unirCapitulos(id);
const MOM = Number(flags.momentos) === 1 ? [0.5] : [0.1, 0.5, 0.92], NC = MOM.length, PAR = NC === 1 ? 4 : 2; // planos por fila
const { ancho } = await import(pathToFileURL(path.join(R, 'scenes', 'medida', id + '.mjs')).href);
const keys = Object.keys(ancho).map(Number).sort((a, b) => a - b).filter((k) => k >= Number(d0 ?? 0) && k <= Number(d1 ?? 1e9));
const W = 1920, H = 1080, S = 0.2, cw = W * S, ch = H * S;
const c = createCanvas(W, H), x = c.getContext('2d');
const porPag = Number(flags.pagina) > 0 ? Number(flags.pagina) : keys.length;
const paginas = []; for (let p = 0; p < keys.length; p += porPag) paginas.push(keys.slice(p, p + porPag));
paginas.forEach((pag, np) => {
const sheet = createCanvas(PAR * NC * cw, Math.ceil(pag.length / PAR) * ch), sx = sheet.getContext('2d'); sx.fillStyle = '#333'; sx.fillRect(0, 0, sheet.width, sheet.height);
pag.forEach((k, i) => {
  MOM.forEach((f, j) => {
    x.setTransform(1, 0, 0, 1, 0, 0); x.globalAlpha = 1; x.globalCompositeOperation = 'source-over'; x.fillStyle = '#ff00ff'; x.fillRect(0, 0, W, H);
    const t = dur * f; x.save();
    try { ancho[k](x, { t, d: dur, dur, params: {}, who: {}, WW: W, WH: H }, {}); } catch (e) { console.log(`plano ${k}: ERROR ${e.stack.split('\n').slice(0, 2).join(' ')}`); }
    x.restore(); x.setTransform(1, 0, 0, 1, 0, 0);
    sx.drawImage(c, ((i % PAR) * NC + j) * cw, Math.floor(i / PAR) * ch, cw, ch);
  });
  sx.fillStyle = '#fff'; sx.font = '28px Poppins'; sx.fillText(String(k), (i % PAR) * NC * cw + 8, Math.floor(i / PAR) * ch + 30);
});
const nombre = paginas.length > 1 ? out.replace(/(\.png)?$/i, `_${np + 1}.png`) : out;
fs.writeFileSync(nombre, sheet.toBuffer('image/png')); if (paginas.length > 1) console.log(nombre, pag[0] + '-' + pag[pag.length - 1]);
});
console.log('ok', keys.length, 'planos');
