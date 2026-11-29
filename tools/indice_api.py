"""Genera docs/API_DIBUJO.md: índice de todo lo que exportan las librerías de dibujo (renderer/lib/*.mjs)
y los decorados SET, con su firma y su comentario. Así Claude consulta el índice en vez de leer 424 KB de código.
Uso: python tools/indice_api.py   (vuelve a ejecutarlo tras cambiar una librería; --comprobar falla si está desfasado)."""
import json
import re
import subprocess
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
LIB = ROOT / "renderer" / "lib"
OUT = ROOT / "docs" / "API_DIBUJO.md"


def cierre(s, i):
    """Devuelve el texto entre el paréntesis que abre en s[i] y su pareja."""
    n = 0
    for j in range(i, len(s)):
        if s[j] == "(":
            n += 1
        elif s[j] == ")":
            n -= 1
            if n == 0:
                return s[i + 1:j]
    return s[i + 1:i + 120]


def corto(x, m=150):
    x = re.sub(r"\s+", " ", x).strip()
    return x if len(x) <= m else x[:m - 1] + "…"


def comentario(lineas, k):
    """Comentario // de las líneas justo encima de la k (o al final de la misma línea de cabecera)."""
    out = []
    j = k - 1
    while j >= 0 and lineas[j].strip().startswith("//"):
        out.insert(0, lineas[j].strip()[2:].strip())
        j -= 1
    return corto(" ".join(out), 160)


def exports(texto):
    lin = texto.split("\n")
    res = []
    for k, l in enumerate(lin):
        m = re.match(r"export (?:async )?function\s*\*?\s*(\w+)\s*\(", l)
        if m:
            res.append((m.group(1), "(" + corto(cierre(l, l.index("(", m.start(1))), 140) + ")", comentario(lin, k)))
            continue
        m = re.match(r"export const (\w+)\s*=\s*(?:async\s*)?(\(|\w+\s*=>)", l)
        if m and "=>" in l[:m.end() + 300]:
            args = "(" + corto(cierre(l, m.start(2)), 140) + ")" if m.group(2) == "(" else "(" + m.group(2).split("=>")[0].strip() + ")"
            res.append((m.group(1), args, comentario(lin, k)))
            continue
        m = re.match(r"export (?:const|let) (.+?)(?:;|$)", l)
        if m:
            for parte in re.split(r",\s*(?=\w+\s*=)", m.group(1)):
                nm = re.match(r"(\w+)\s*=\s*(.*)", parte.strip())
                if nm:
                    v = nm.group(2).strip()
                    tipo = "objeto" if v.startswith("{") else "lista" if v.startswith("[") else corto(v, 40)
                    res.append((nm.group(1), "= " + tipo, comentario(lin, k)))
            continue
        m = re.match(r"export \{(.+?)\}", l)
        if m:
            nombres = [x.strip() for x in m.group(1).split(",") if x.strip()]
            res.append(("{" + ", ".join(nombres) + "}", "reexporta", comentario(lin, k)))
    return res


def claves_set():
    """Nombres reales de SET (cargando sets.mjs + sets_mundo.mjs con node)."""
    js = ("const {SET}=await import('./renderer/lib/sets.mjs');await import('./renderer/lib/sets_mundo.mjs');"
          "console.log(JSON.stringify(Object.keys(SET)))")
    r = subprocess.run(["node", "--input-type=module", "-e", js], cwd=ROOT, capture_output=True, text=True)
    if r.returncode:
        sys.exit("No se pudo cargar SET con node:\n" + r.stderr[-800:])
    return json.loads(r.stdout.strip().split("\n")[-1])


def decorados(texto, claves, vistos):
    """Definición de cada decorado de SET («  nombre(ctx, …) {») con su comentario."""
    lin = texto.split("\n")
    res = []
    for k, l in enumerate(lin):
        m = re.match(r"\s{2,4}(\w+)\s*\(ctx", l)
        if m and m.group(1) in claves and m.group(1) not in vistos and re.search(r"\)\s*\{", l):
            vistos.add(m.group(1))
            res.append((m.group(1), "(" + corto(cierre(l, l.index("(", m.start(1))), 160) + ")", comentario(lin, k)))
    return res


def generar():
    md = ["# API de dibujo (generado, NO editar a mano)", "",
          "Índice de `renderer/lib/*.mjs`: nombre, firma y comentario. Regenerar: `python tools/indice_api.py`.",
          "Úsalo para saber qué existe; abre el archivo SOLO en la línea que necesites (`grep -n \"function nombre\" renderer/lib/<archivo>`).",
          "Ejemplos de uso reales: los largos más recientes en `renderer/scenes/medida/` (p. ej. `largo-42-01.mjs`, cabecera con reparto y helpers).", ""]
    sets, claves, vistos = [], set(claves_set()), set()
    for f in sorted(LIB.glob("*.mjs")):
        t = f.read_text(encoding="utf-8")
        ex = exports(t)
        cab = next((corto(x.strip()[2:], 200) for x in t.split("\n")[:3] if x.strip().startswith("//")), "")
        md += [f"## {f.name} ({len(t) // 1024} KB)" + (f" — {cab}" if cab else ""), ""]
        for n, sig, c in ex:
            md.append(f"- `{n}{'' if sig.startswith(('=', 'reexporta')) else ''}` {sig}" + (f" — {c}" if c else ""))
        md.append("")
        if f.name in ("sets.mjs", "sets_mundo.mjs"):
            sets += [(f.name, *d) for d in decorados(t, claves, vistos)]
    if sets:
        md += ["## Decorados `SET` (sets.mjs + sets_mundo.mjs): `SET.nombre(ctx, t, opciones)`", ""]
        md += [f"- `{n}` {sig}" + (f" — {c}" if c else "") + f" _({fn})_" for fn, n, sig, c in sets]
        faltan = sorted(claves - vistos)
        if faltan:
            md.append("- Otros (definidos de otra forma): " + ", ".join(f"`{x}`" for x in faltan))
        md.append("")
    return "\n".join(md)


if __name__ == "__main__":
    nuevo = generar()
    if "--comprobar" in sys.argv:
        viejo = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if viejo != nuevo:
            sys.exit("docs/API_DIBUJO.md está desfasado: ejecuta python tools/indice_api.py")
        print("API_DIBUJO.md al día")
    else:
        OUT.write_text(nuevo, encoding="utf-8")
        print(f"{OUT.relative_to(ROOT)}: {len(nuevo) // 1024} KB, {nuevo.count(chr(10) + '- ')} entradas")
