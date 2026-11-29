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
Sacadas de los Shorts más vistos de nuestro nicho (29-nov: Zack D. Films, One Wild Story, Molli Kroni, Pastifact…,
de 2 a 33 M de vistas). Ninguno abre con un teaser corto ni con una pregunta seguida de pausa: TODOS dicen la premisa
entera Y su primera consecuencia rara en la primera frase, de un tirón, y siguen sin frenar.

FÓRMULA: PREMISA + PRIMERA CONSECUENCIA, en UNA frase de 12-22 palabras (4-6 s), sin pausa.
  "If your skeleton disappeared for 5 seconds, you'd drop like a wet towel." (2,8 M)
  "If every atom in your body lost its heat for 10 seconds, your skin would freeze solid." (17,9 M)
  "If every strand of your hair moved on its own, it could braid itself." (23 M)
  "If a whale swallowed you, you'd think you could light a fire inside. But most whales couldn't even fit you." (10 M)
  "The bear was tied to a tree, and the president was brought over so he could shoot it." (20 M)
  "A baby was born with skin so blue that doctors rushed him off for a blood transfusion." (5,5 M)
  "When the Nazis marched into Copenhagen, a chemist dropped two gold Nobel medals into a jar of acid." (6,4 M)
  "In old England, every window you had was taxed. So you bricked up your own sunlight." (8,3 M)
Comparado con los nuestros (1.000-1.400 vistas): "This man survived two atomic bombs." / "What if you fell into the
Grand Canyon?" + "Forget the movies. Here's the truth." → teaser que se queda en el aire, luego un plano vacío o una ficha.

Tres capas que apuntan a la MISMA idea en el primer segundo:
- VOZ: la frase de la fórmula. Empieza ya en la condición o en la escena ("If your…", "The bear was…", "A baby was…").
- IMAGEN: el primer fotograma ya muestra la consecuencia en plena acción (el cuerpo cayendo como una toalla, el oso
  atado, el bebé azul). Nada de personajes quietos ni fondos vacíos. Se entiende sin sonido.
- TEXTO EN PANTALLA: 3-7 palabras que AFILAN la frase (la cifra o lo que está en juego), no la repiten.

Lista de comprobación (si falla una de las 4 primeras, máximo 4 puntos):
1. Prueba del desconocido: quien SOLO oye la frase sabe de qué va el vídeo y quiere seguir.
2. Dice la premisa ENTERA y ya da la primera consecuencia: algo físico, raro y que se puede imaginar (toalla mojada,
   bola de bolos, piel que se congela). Nada de jerga ni siglas sin traducir a algo que se ve o se siente.
3. Deja claro que viene algo peor o más raro, sin decirlo (la consecuencia 1 es solo el principio).
4. El vídeo cumple la promesa (nada de cebo) y no destripa el final ni el giro.
5. Verbos con movimiento («se desploma», «se congela», «aplasta»), no «ocurre», «es», «tiene».
6. Va directo a quien mira («you», «your body») si el tema lo permite; en historias reales, empieza dentro de la escena.
7. Se dice de un tirón (12-22 palabras). Si son dos frases, la segunda empieza por "But"/"So" y es un golpe.

Errores que hunden la retención (si cae en uno, máximo 3 puntos):
- Teaser corto que se queda en el aire («This man survived two atomic bombs.», «The ocean made a sound no animal could.»).
- Pregunta sola seguida de pausa («What if you fell into the Grand Canyon?») o pregunta que repite el título.
- Introducción o ficha: fechas sueltas, «Imagine…», «This is the story of…», nombre y edad del personaje.
- Frase vacía en el plano 2 («Forget the movies. Here's the truth.», «Here's what really happens.»).
- Provocación vaga («Esto lo cambió todo»), juego de palabras, diálogo que necesita contexto.

Arquetipos para variar (cada candidato de uno distinto; todos con la fórmula):
- Si…, tu cuerpo…: condición + lo primero que le pasa a TU cuerpo («If your skeleton vanished, you'd drop like a wet towel»).
- Lo que creerías vs la realidad: la idea de película y el «But» que la rompe en la misma respiración.
- En plena escena (historias reales): empieza en el momento más visual y raro, en tercera persona.
- Hecho absurdo + consecuencia: una regla o situación real increíble y lo que provocó («…So you bricked up your own sunlight»).
- Comparación física con algo cotidiano: «a haircut would feel like chopping off fingers».
- Cuenta atrás: tiempo concreto + lo que pasa en él («For 5 seconds… in the first second you…»).
- Investigador: algo escondido en algo conocido, con la primera pista dicha.
- Mago: la imagen hace el trabajo; la voz dice la premisa y señala el detalle increíble.
"Si…, tu cuerpo…", "En plena escena" y "Lo que creerías vs la realidad" son los que más vistas tienen en el nicho.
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
        f"2) 'candidatos': escribe 8 ganchos NUEVOS en {lengua}, cada uno de un arquetipo distinto, 12-22 palabras con la FÓRMULA (premisa + primera consecuencia), "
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
    cands = [c for c in out.get("candidatos") or [] if (c.get("texto") or "").strip() and len(c["texto"].split()) <= 26]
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
