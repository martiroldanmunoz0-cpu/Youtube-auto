"""Escenas de un largo repartidas en trozos (uno por capítulo), para leer y corregir solo el trozo que toca.

  renderer/scenes/medida/<id>/00_comun.mjs   imports, reparto y piezas comunes  (const A = {}; export const ancho = A;)
  renderer/scenes/medida/<id>/01_cap1.mjs    piezas del capítulo 1 + Object.assign(A, { 0: (ctx, a) => …, … });
  …
  renderer/scenes/medida/<id>/99_portada.mjs export function portada(ctx) {…}

Los trozos se pegan EN ORDEN (por nombre) en renderer/scenes/medida/<id>.mjs, que es el único archivo que usan el motor,
las hojas de prueba y la portada: el vídeo sale exactamente igual que con un archivo único. Ese archivo es GENERADO:
no se edita a mano (si se edita, «unir» se niega a pisarlo para no perder nada).

Uso:
  python pipeline/capitulos.py unir <id>      pega los trozos en <id>.mjs (aplicar_medida, build y las hojas lo hacen solos)
  python pipeline/capitulos.py partir <id>    trocea un <id>.mjs ya hecho por sus marcas «CAPÍTULO N» (no toca <id>.mjs)
  python pipeline/capitulos.py comprobar <id> falla si <id>.mjs no coincide con sus trozos
"""
import hashlib
import re
import sys
from pathlib import Path

MEDIDA = Path(__file__).resolve().parent.parent / "renderer" / "scenes" / "medida"
CAB = re.compile(r"^// GENERADO por pipeline/capitulos\.py desde \S+ \(sha (\w{12})\)\..*\n")


def _sha(txt):
    return hashlib.sha256(txt.encode("utf-8")).hexdigest()[:12]


def trozos(vid):
    d = MEDIDA / vid
    return sorted(d.glob("*.mjs")) if d.is_dir() else []


def cuerpo(vid):
    return "".join(f.read_text(encoding="utf-8") for f in trozos(vid))


def unir(vid):
    """Devuelve True si hay trozos (y <id>.mjs queda al día). Lanza ValueError si <id>.mjs tiene cambios a mano."""
    if not trozos(vid):
        return False
    nuevo = cuerpo(vid)
    out = MEDIDA / f"{vid}.mjs"
    if out.exists():
        viejo = out.read_text(encoding="utf-8")
        m = CAB.match(viejo)
        actual = viejo[m.end():] if m else viejo
        if actual == nuevo and m:
            return True
        editado = (m and _sha(actual) != m.group(1)) or (not m and actual != nuevo)
        if editado:
            raise ValueError(f"{out.name} tiene cambios hechos a mano que no están en {vid}/. No lo piso para no perderlos: "
                             f"pasa esos cambios al trozo que toque (o ejecuta «partir {vid} --forzar» para trocear este archivo) y vuelve a unir.")
    out.write_text(f"// GENERADO por pipeline/capitulos.py desde {vid}/ (sha {_sha(nuevo)}). NO edites aquí: edita los trozos "
                   f"y ejecuta  python pipeline/capitulos.py unir {vid}\n" + nuevo, encoding="utf-8")
    return True


def partir(vid, forzar=False):
    src = MEDIDA / f"{vid}.mjs"
    txt = src.read_text(encoding="utf-8")
    m = CAB.match(txt)
    if m:
        txt = txt[m.end():]
    d = MEDIDA / vid
    if trozos(vid) and not forzar:
        sys.exit(f"{d} ya tiene trozos: usa --forzar para rehacerlos desde {src.name}")
    lin = txt.splitlines(keepends=True)
    cortes = {}  # nº de capítulo -> primera línea (sus piezas o su marca CAPÍTULO)
    portada = None
    for k, l in enumerate(lin):
        c = re.match(r"//\s*[-=]{3,}\s*(?:piezas del capítulo|CAP[IÍ]TULO)\s*(\d+)", l, re.I)
        if c:
            cortes.setdefault(int(c.group(1)), k)
        if portada is None and re.match(r"export\s+function\s+portada\b", l):
            portada = k
    if not cortes:
        sys.exit(f"{src.name} no tiene marcas «// ===== CAPÍTULO N …»: no sé por dónde partirlo")
    bordes = sorted([(k, f"{n:02d}_cap{n}") for n, k in cortes.items()] + ([(portada, "99_portada")] if portada is not None else []))
    partes = [("00_comun", 0)] + [(nom, k) for k, nom in bordes]
    d.mkdir(exist_ok=True)
    for f in trozos(vid):
        f.unlink()
    for i, (nom, k) in enumerate(partes):
        fin = partes[i + 1][1] if i + 1 < len(partes) else len(lin)
        (d / f"{nom}.mjs").write_text("".join(lin[k:fin]), encoding="utf-8")
    assert cuerpo(vid) == txt, "los trozos no reproducen el archivo"
    for f in trozos(vid):
        print(f"{f.relative_to(MEDIDA.parent.parent.parent)}  {f.stat().st_size // 1024} KB")


if __name__ == "__main__":
    if len(sys.argv) < 3 or sys.argv[1] not in ("unir", "partir", "comprobar"):
        sys.exit(__doc__)
    accion, vid = sys.argv[1], sys.argv[2]
    if accion == "partir":
        partir(vid, "--forzar" in sys.argv)
    elif accion == "unir":
        try:
            print(f"{vid}.mjs unido desde {len(trozos(vid))} trozos" if unir(vid) else f"{vid}: sin trozos, nada que unir")
        except ValueError as e:
            sys.exit(str(e))
    else:
        t = (MEDIDA / f"{vid}.mjs").read_text(encoding="utf-8")
        m = CAB.match(t)
        ok = bool(trozos(vid)) and m and t[m.end():] == cuerpo(vid)
        print("al día" if ok else "DESFASADO o sin trozos")
        sys.exit(0 if ok else 1)
