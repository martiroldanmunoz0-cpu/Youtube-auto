"""Torneo de ganchos para los Shorts (plano 1).

Reglas condensadas y adaptadas a nuestro canal a partir de dos proyectos de código abierto (licencia MIT):
- vyralcontent/content-skills (skill viral-hooks: gancho de tres capas, lista de comprobación, errores típicos)
- rediumvex/viral-hooks-skill (100 fórmulas de gancho en 10 categorías)
Por encima de estas reglas mandan siempre las de CLAUDE.md y los datos de retención del canal.

Uso a mano (antes de dibujar las escenas, para que la imagen del plano 1 encaje con el gancho):
    python pipeline/ganchos.py data/guiones/<id>.json            # muestra los candidatos
    python pipeline/ganchos.py data/guiones/<id>.json --aplicar  # además escribe el ganador en el guion
"""
from __future__ import annotations

import json
import re
import sys
from pathlib import Path

REGLAS_GANCHO = """\
REGLAS DEL GANCHO (plano 1 de un Short; más de la mitad de la gente desliza en el primer segundo y ve el vídeo SIN título)
Tres capas que apuntan a la MISMA idea en el primer segundo:
- VOZ: 5-9 palabras, se dice en menos de 2 s. Una sola afirmación o amenaza, sin calentamiento.
- IMAGEN: el primer fotograma ya muestra el conflicto o el momento más fuerte, en plena acción (como un vídeo pausado
  a mitad de algo). Nada de personajes quietos esperando ni fondos vacíos. Tiene que entenderse sin sonido.
- TEXTO EN PANTALLA: 3-7 palabras que AFILAN la frase (comprimen, suben la apuesta o dicen lo que está en juego), no la
  repiten palabra por palabra. La palabra más llamativa, primero.

Lista de comprobación (si falla una de las 4 primeras, máximo 4 puntos):
1. Prueba del desconocido: quien SOLO oye la frase sabe de qué va el vídeo y quiere la respuesta.
2. Lleva sustantivo concreto, cifra o algo que se pueda imaginar (objeto, parte del cuerpo, lugar). Nada de jerga que el
   público general no entiende sin explicación (p. ej. «9 Gs», «Auto-GCAS», siglas): tradúcela a algo que se ve o se siente
   («tu cabeza pesa como una bola de bolos»).
3. Abre una duda con forma definida o dice una consecuencia que el espectador necesita resolver. La duda dice QUÉ TIPO
   de respuesta viene, sin darla (MAL: «No vas a creer lo que pasa». BIEN: «Tu sangre se va a los pies… y no vuelve»).
4. El vídeo cumple la promesa (nada de cebo) y no destripa el final.
5. Verbo fuerte y con movimiento («aplasta», «arranca», «se derrite»), no verbos de reunión («ocurre», «es», «tiene»).
6. Ritmo seco: sin «y», «entonces», «básicamente»; mejor dos golpes cortos que una frase larga.
7. Va directo a quien mira («tú», «tu cuerpo») cuando el tema lo permite.

Errores típicos que hunden la retención (si el gancho cae en uno, máximo 3 puntos):
- Introducción o ficha: fechas, lugares, «Imagina…», «Esta es la historia de…», presentar al personaje con nombre y edad.
- Provocación vaga («Esto lo cambió todo», «Lo que pasó después es increíble»).
- Pregunta que repite el título o la premisa (nuestros datos: pierde 16-35 % en el segundo 2-3).
- Ingenio que necesita explicación, fragmento de diálogo que necesita contexto, juego de palabras.
- Orden directa al espectador sin motivo («Mira esto», «Para»).
- Gancho de tres actos: si la idea necesita más de una frase para entenderse, empieza por la segunda.

Arquetipos para variar (cada candidato de uno distinto; no es variedad cambiar dos palabras):
- Amenaza a ti: lo que le pasaría a TU cuerpo / a ti, con un detalle físico («Tu cabeza pesaría como una bola de bolos»).
- Dato que choca: una cifra o comparación imposible de ignorar («Tu sangre pesaría como plomo»).
- Contradicción / mito: lo que todos creen, desmentido («Desmayarse no es lo peor de pilotar un caza»).
- En plena acción: empieza en el clímax («Tiras de la palanca y se te apaga la vista»).
- Cuenta atrás o apuesta: tiempo o límite concreto («Tienes cinco segundos antes de desmayarte»).
- Investigador: algo oculto en algo conocido («Tu cuerpo tiene un interruptor que apaga tus ojos»).
- Comparación absurda con algo cotidiano («Una montaña rusa es un juguete al lado de esto»).
- Mago: la imagen hace el trabajo y la voz señala la sorpresa («Mira su cara. Lleva 3 segundos inconsciente»).
Contradicción es el que más alto llega y el más arriesgado; Amenaza a ti y En plena acción son los más fiables en nuestro canal.
"""

ESQUEMA_TORNEO = {
    "type": "object", "additionalProperties": False,
    "required": ["actual", "candidatos", "elegido", "texto_pantalla", "imagen_plano1", "frase_bucle"],
    "properties": {
        "actual": {"type": "object", "additionalProperties": False, "required": ["puntuacion", "fallos"],
                   "properties": {"puntuacion": {"type": "integer"}, "fallos": {"type": "string"}}},
        "candidatos": {"type": "array", "items": {
            "type": "object", "additionalProperties": False,
            "required": ["texto", "arquetipo", "puntuacion", "fallos"],
            "properties": {"texto": {"type": "string"}, "arquetipo": {"type": "string"},
                           "puntuacion": {"type": "integer"}, "fallos": {"type": "string"}}}},
        "elegido": {"type": "string"},
        "texto_pantalla": {"type": "string"},
        "imagen_plano1": {"type": "string"},
        "frase_bucle": {"type": "string"},
    },
}


def prompt_torneo(story: dict, lengua: str, retencion: str = "") -> str:
    beats = story.get("beats") or []
    cuerpo = beats[:-1] if beats and beats[-1].get("bucle") else beats
    guion = "\n".join(f"{i + 1}. [{b.get('speaker', 'narrador')}] {b.get('text', '')}" for i, b in enumerate(cuerpo))
    b0 = cuerpo[0] if cuerpo else {}
    escena = {k: b0.get(k) for k in ("scene", "params", "composicion", "ambiente") if b0.get(k)}
    return (
        f"Eres el mejor guionista de ganchos de YouTube Shorts del mundo. Canal de curiosidades y «¿qué pasaría si…?» "
        f"en {lengua}, con escenas animadas en papel.\n\n{REGLAS_GANCHO}\n{retencion}"
        f"Título: {story.get('title', '')}\nTexto grande en pantalla al empezar: {story.get('cover_text', '')}\n"
        f"Lo que se ve en el plano 1 ahora: {json.dumps(escena, ensure_ascii=False)[:600]}\n"
        f"Guion (plano 1 = gancho actual):\n{guion}\n\n"
        "1) 'actual': puntúa el gancho actual de 1 a 10 con la lista de comprobación y di sus fallos.\n"
        f"2) 'candidatos': escribe 8 ganchos NUEVOS en {lengua}, cada uno de un arquetipo distinto, máximo 9 palabras, "
        "que cuenten algo que de verdad pasa en ESTE guion y dejen que el plano 2 siga encajando justo después. "
        "Si el plano 1 es una escena «medida» (ya dibujada a mano), el gancho tiene que encajar con lo que dice el "
        "gancho actual sobre esa imagen: mismo momento, mejor dicho. "
        "Puntúa cada uno de 1 a 10 con la lista (sé duro: un 9 es un gancho que haría parar a cualquiera) y apunta sus fallos.\n"
        "3) 'elegido': el mejor de todos (puede ser el actual si nada lo supera). Cópialo literal.\n"
        f"4) 'texto_pantalla': 3-7 palabras en {lengua}, en mayúsculas, que afilan el elegido sin repetirlo.\n"
        "5) 'imagen_plano1': en una frase, qué debe verse en el primer fotograma para que imagen, voz y texto cuenten lo mismo.\n"
        f"6) 'frase_bucle': la ÚLTIMA frase del vídeo, en {lengua}, máximo 14 palabras, SIN punto final, que sale de la "
        "propia historia y que, dicha justo antes del gancho elegido, suena como UNA sola frase natural (p. ej. 'And it all "
        "started the moment' + 'she fell 33,000 feet.'). Prohibido hablar del vídeo, de la pregunta, del principio o de 'otra vez'."
    )


def torneo(story: dict) -> dict | None:
    """Pide al modelo bueno (no al barato) los candidatos y el ganador. None si no hay API."""
    import scripts  # noqa: PLC0415  (importa el cliente y la config solo cuando hace falta)
    from common import idioma, load_config  # noqa: PLC0415

    lengua = "inglés (American English)" if idioma() == "en" else "español"
    try:
        retencion = scripts.retention_block()
    except Exception:  # noqa: BLE001
        retencion = ""
    modelo = scripts.models(load_config())[0]
    try:
        r = scripts.client.messages.create(
            model=modelo, max_tokens=6000, messages=[{"role": "user", "content": prompt_torneo(story, lengua, retencion)}],
            output_config={"effort": "high", "format": {"type": "json_schema", "schema": ESQUEMA_TORNEO}})
        return scripts.parse_message(r)
    except Exception as e:  # noqa: BLE001
        print(f"  aviso: torneo de ganchos no disponible ({str(e)[:160]})")
        return None


def puntos(x) -> int:
    try:
        return int(x or 0)
    except (TypeError, ValueError):
        return 0


def ganador(out: dict, actual: str) -> tuple[str, int, int]:
    """(texto ganador, su puntuación, puntuación del actual). El actual se mantiene salvo que el mejor candidato
    lo supere: si el actual ya tiene 8 o más, hace falta +2 para cambiarlo (evita cambios a peor por ruido)."""
    p_actual = puntos((out.get("actual") or {}).get("puntuacion"))
    cands = [c for c in out.get("candidatos") or [] if (c.get("texto") or "").strip() and len(c["texto"].split()) <= 10]
    if not cands:
        return actual, p_actual, p_actual
    mejor = max(cands, key=lambda c: puntos(c.get("puntuacion")))
    texto, p = re.sub(r"\s+", " ", mejor["texto"]).strip(), puntos(mejor.get("puntuacion"))
    if texto == actual or p <= p_actual or (p_actual >= 8 and p < p_actual + 2):
        return actual, p_actual, p_actual
    return texto, p, p_actual


def main() -> None:
    sys.path.insert(0, str(Path(__file__).parent))
    if len(sys.argv) < 2:
        sys.exit(__doc__)
    ruta = Path(sys.argv[1])
    story = json.loads(ruta.read_text())
    out = torneo(story)
    if not out:
        sys.exit("No se pudo hacer el torneo (¿falta ANTHROPIC_API_KEY?). Aplica REGLAS_GANCHO a mano.")
    actual = story["beats"][0]["text"]
    print(f"Actual ({puntos(out['actual']['puntuacion'])}/10): {actual}\n  fallos: {out['actual']['fallos']}")
    for c in sorted(out["candidatos"], key=lambda c: -puntos(c["puntuacion"])):
        print(f"  {puntos(c['puntuacion']):>2} [{c['arquetipo']}] {c['texto']}  — {c['fallos']}")
    texto, p, pa = ganador(out, actual)
    print(f"\nGanador: {texto} ({p}/10)\nTexto en pantalla: {out['texto_pantalla']}\nImagen plano 1: {out['imagen_plano1']}"
          f"\nBucle: {out['frase_bucle']}…")
    if "--aplicar" in sys.argv and texto != actual:
        story["beats"][0]["text"] = texto
        if story["beats"][-1].get("bucle"):
            story["beats"][-1]["text"] = out["frase_bucle"].rstrip(".…") + "…"
        if out.get("texto_pantalla"):
            story["cover_text"] = out["texto_pantalla"]
        story["gancho_revisado"] = True
        ruta.write_text(json.dumps(story, ensure_ascii=False, indent=1))
        print(f"Aplicado en {ruta}")


if __name__ == "__main__":
    main()
