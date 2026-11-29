// Si las escenas de un vídeo están repartidas en trozos (renderer/scenes/medida/<id>/), las pega en <id>.mjs
// llamando a pipeline/capitulos.py antes de cargarlas. Sin trozos no hace nada. Si <id>.mjs tiene cambios a mano, para.
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
export function unirCapitulos(id) {
  if (!id || !fs.existsSync(path.join(ROOT, 'renderer', 'scenes', 'medida', id))) return;
  for (const py of ['python3', 'python']) {
    try { execFileSync(py, [path.join(ROOT, 'pipeline', 'capitulos.py'), 'unir', id], { stdio: ['ignore', 'ignore', 'inherit'] }); return; }
    catch (e) { if (e.code !== 'ENOENT') process.exit(1); }
  }
  console.error('AVISO: no hay python para unir los trozos de ' + id);
}
