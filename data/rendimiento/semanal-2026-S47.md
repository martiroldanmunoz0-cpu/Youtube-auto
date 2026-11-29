# Revisión semanal 2026-S47 (2026-11-21 → 2026-11-27)

## Canal
| Métrica | Valor | vs. periodo anterior |
|---|---|---|
| Vistas | 7.522 | — |
| Minutos vistos | 3.390 | — |
| Suscriptores netos | 7 | — |
| Likes | 125 | — |
| Comentarios | 1 | — |
| Compartidos | 1 | — |
| Subs / 1000 vistas | 0.93 | antes — |
| Interacción | 1.69% | antes —% |
| Ingresos estimados | no disponible (<HttpError 401 when requesting https://youtubeanalytics.googleapis.com/v2/reports?ids=channel%3D%3DMINE&startDate=2026-1) | |
| Impresiones / CTR | solo en YouTube Studio → Analytics → Alcance (la API no los da) | |

**Fuentes de tráfico:** feed Shorts 7.065, búsqueda 364, sugeridos 43, otras páginas YT 43, página del canal 18, directo/otros 2, externo 2

## 🚧 Qué nos impide llegar a más gente

## Resumen
```json
{
  "frenos": [
    {
      "freno": "Fuga en los 2-3 s: la segunda frase repite la premisa como pregunta",
      "prueba": "Es la frase que más audiencia pierde en 5 de los 7 Shorts. Tunguska pierde el 35% en el s 2,6 (\"What exploded over Siberia...?\"). Yamaguchi pierde el 32,6% en el s 2,5. Sueño pierde el 21,1% en el s 2,8. Bloop pierde el 20% en el s 2,5. Quicksand pierde el 15,6% en el s 3,2. Por eso todos quedan por debajo de sus parecidos (0,44-0,72). Al llegar al gancho (s 13-17) solo queda el 58,6% en Yamaguchi y el 61,2% en Bloop.",
      "solucion": "Prohibir cualquier reformulación en los primeros 5 s. Estructura: s 0, consecuencia o giro afirmado (\"This teenager stayed awake for 11 days.\" pierde solo el 11,7%, la cifra más baja entre los ganchos de 0 s). Del s 2 al 3, el primer hecho nuevo con imagen. La pregunta se queda solo en el título. Revisar cada guion buscando una segunda frase con '?' y quitarla.",
      "aplicar_en": "guion"
    },
    {
      "freno": "Arranque de la historia con ficha (año, nombre, edad, profesión)",
      "prueba": "\"1997. You're a NOAA analyst...\" pierde el 26% en el s 6,2. \"Randy Gardner, seventeen...\" pierde el 19,1% en el s 5,6. \"Tsutomu Yamaguchi. Twenty-nine-year-old engineer...\" pierde el 15,5% en el s 9,6. \"June 1908. You're Semyon...\" pierde el 12,5%. En cambio, la acción sensorial pierde mucho menos: \"One night, a deep roar hits your headphones.\" (-5,8%) y \"You're walking to work with a briefcase.\" (-5,5%).",
      "solucion": "Entrar en la historia por un estímulo físico en segunda persona (sonido, golpe, calor). El nombre y el año van incrustados más tarde dentro de una acción, nunca como presentación.",
      "aplicar_en": "guion"
    },
    {
      "freno": "La retención no se convierte en suscriptores y casi todo el tráfico depende del feed",
      "prueba": "Los dos Shorts con más visualización, Grand Canyon (134%) y Yamaguchi (105%), suman 2.666 vistas y 0 suscriptores. El canal gana 0,93 suscriptores por cada 1.000 vistas. El feed Shorts aporta el 94% de las vistas (7.065 de 7.522) y los sugeridos solo 43.",
      "solucion": "Agrupar cada Short en una serie fija con su nombre en el título y en un rótulo final (\"Human Body: Day X\" / \"Movies vs Reality\"), para que el espectador vea una razón para suscribirse. Priorizar el ángulo de cuerpo humano en segunda persona, que es el único que convierte. Terminar con una elección binaria y fijar un comentario con esa misma pregunta.",
      "aplicar_en": "titulo"
    }
  ],
  "resumen": "No hay métricas del periodo anterior (canal_anterior vacío), así que la comparación se hace con las conclusiones previas. El canal sumó 7.522 vistas, 7 suscriptores netos (0,93 por cada 1.000 vistas) y un 1,69% de interacción, por debajo del 2,24% de likes de la competencia. Los Shorts rinden de forma regular: entre 883 y 1.422 vistas, salvo Tunguska con 231, que es el más reciente y lleva menos días publicado. Se confirman los diagnósticos anteriores: la mayor fuga está en la pregunta repetida y en la ficha, y el cuerpo humano es lo único que convierte. Mientras tanto, se publicó un largo a pesar de la pausa acordada y solo tiene 1 vista.",
  "patrones_exito": [
    "Los que más se ven por completo duran entre 52 y 69 s y superan el 100% de visualización: Grand Canyon con 133,98% y Yamaguchi con 105,04%. Que pasen del 100% indica que se vuelven a ver en bucle, y eso se consigue cortando en seco tras el último dato.",
    "Usan premisas o situaciones extremas reconocibles con un nombre o entidad buscable en el título (Grand Canyon, Tsutomu Yamaguchi). Grand Canyon y Yamaguchi reciben 52 y 45 vistas desde búsqueda.",
    "Funcionan las frases secas con remate (\"Second bomb. Same distance. Same man. Somehow, he survives again.\" pierde el 0%) y los cierres con un dato oficial (\"Japan officially recognized only one: Yamaguchi.\" pierde el 0%).",
    "El ángulo de cuerpo humano en segunda persona (sueño) tiene la mejor conversión: 3,06 suscriptores por cada 1.000 vistas y 2,06% de interacción."
  ],
  "flojos": [
    {
      "id": "pedido-28-01",
      "titulo": "The Bloop: The Ocean Sound Nobody Could Explain #shorts",
      "que_falla": "Es el único del grupo 'flojo': 57,18% visto (0,8 veces la mediana) y 0,439 frente a sus parecidos. Encadena tres fugas seguidas: -20,5% en el s 0, -20% con la pregunta repetida en el s 2,5 y -26% con la ficha de NOAA en el s 6,2. En el s 13 solo queda el 61%. Además, el cierre \"And that's how... in 1997…\" pierde el 6%. Por otro lado, consigue 163 vistas desde búsqueda, el máximo del canal.",
      "mejora": "En los próximos misterios con nombre buscable, mantener la entidad en el título porque atrae búsqueda. Pasar directamente del gancho al estímulo sensorial (\"a deep roar hits your headphones\"), sin pregunta ni ficha, y cerrar con la explicación en una sola frase, sin recapitular."
    },
    {
      "id": "pedido-29-01",
      "titulo": "The Tunguska Explosion: What Blew Up Over Siberia? #shorts",
      "que_falla": "Tiene 231 vistas (0,19 veces la mediana), aunque es el más reciente y la cifra no es comparable todavía. Sufre la mayor fuga del canal: -35% en el s 2,6 con la pregunta repetida. Le siguen \"A thousand Hiroshimas of power.\" (-10,8%) y la ficha de Semyon (-12,5%). Por el contrario, las pistas numeradas (\"Clue one: no crater.\") retienen al 100%.",
      "mejora": "En los misterios, empezar directamente por la Pista 1 justo después del gancho. Usar cifras con imagen concreta (\"80 million trees flattened\") en lugar de comparaciones abstractas."
    },
    {
      "id": "largo-27-01",
      "titulo": "What If You Had to Spend $1 Billion in 30 Days?",
      "que_falla": "Tiene 1 vista y no hay datos de retención. Se publicó a pesar de la pausa acordada. No se puede diagnosticar nada.",
      "mejora": "Comprobar que es público. No publicar más largos hasta que la mediana de los Shorts supere 5.000 vistas."
    }
  ],
  "trafico": "El feed Shorts concentra el 94% de las vistas (7.065), la búsqueda el 4,8% (364) y los sugeridos solo 43. La búsqueda aparece donde hay una entidad concreta en el título: The Bloop (163, el 14% de sus vistas), Quicksand (56), Grand Canyon (52) y Yamaguchi (45). Para el feed, lo que más importa es arreglar los primeros 3 s. Para la búsqueda, conviene poner al principio del título la entidad o el fenómeno exacto que la gente busca (nombre propio o mito conocido). Con 43 vistas desde sugeridos todavía no hay base para sacar conclusiones sobre esa fuente.",
  "suscriptores": "Solo 3 Shorts consiguen suscriptores. Sueño gana 4 (3,06 por cada 1.000 vistas), excavar hacia abajo 2 (2,27) y Quicksand 1 (0,78). Los tres tratan algo que le pasa al cuerpo del espectador o a él mismo en segunda persona, con utilidad o riesgo personal. Las historias ajenas y las curiosidades espectaculares (Grand Canyon, Yamaguchi, Bloop, Tunguska) suman 0 suscriptores en 4.043 vistas, aunque retienen bien. Esto confirma la conclusión anterior, pero la muestra es muy pequeña (7 suscriptores).",
  "acciones": [
    "Revisar todos los guiones y eliminar la segunda frase si reformula la premisa o es una pregunta. Pasar al hecho nuevo antes del s 3.",
    "Lanzar la serie fija 'Human Body' en segunda persona (hambre, frío, deshidratación, sin agua) con 3 Shorts esta semana. Objetivo: más de 2 suscriptores por cada 1.000 vistas.",
    "Sustituir las fichas por una entrada sensorial y usar pistas numeradas a mitad del Short en misterios e historias.",
    "Cerrar con un dato oficial y cortar en seco, añadiendo una elección binaria corta y un comentario fijado. Objetivo: likes por encima del 2% y comentarios por encima del 0,03%.",
    "Poner al principio del título la entidad buscable y el nombre de la serie, y no publicar más largos hasta que la mediana de los Shorts supere 5.000 vistas."
  ],
  "para_guiones": {
    "largos": "En pausa hasta que la mediana de los Shorts supere 5.000 vistas, porque el único largo tiene 1 vista y ningún dato de retención.\nAl volver: 12-15 min con una sola premisa de cuerpo humano en segunda persona, desarrollada como escalada.\nEn los primeros 15 s, un giro afirmado, sin preguntas que repitan el título.\nPersonajes en acción sensorial, sin fichas ni transiciones del tipo 'here's the truth'.\nUna escalada cada 2-3 min, y cada bloque cerrado con una frase seca y un remate.\nEs una hipótesis trasladada desde los Shorts y está sin validar.",
    "shorts": "s 0: consecuencia afirmada y corta. La pregunta va solo en el título; las preguntas habladas en el s 0 pierden entre el 17,7% y el 22,7%.\ns 2-3: el primer hecho nuevo con imagen. Nunca repetir la premisa (pierde entre el 15,6% y el 35%) ni abrir con ficha (pierde entre el 12,5% y el 26%).\nDe 3 a 5 escaladas con frases secas y un remate; pistas numeradas a mitad; cifras siempre con una imagen concreta.\nEn Movies vs Reality, el mito y su refutación van en el mismo plano, con una explicación técnica de una sola frase.\nCierre: un dato oficial o exclusivo y corte en seco para favorecer el bucle (Grand Canyon llega al 134%), más una elección binaria corta, sin 'next time' ni 'likely'.\nDuración de 50-70 s, y una prueba con 2 Shorts de 75-90 s."
  },
  "temas": {
    "mas": [
      "Cuerpo humano en segunda persona como serie fija: sueño con 3,06 suscriptores por cada 1.000 vistas y 2,06% de interacción.",
      "Movies vs Reality en

## Vídeos (nota 0-100 frente a los de su tipo)
| | Vídeo | Tipo | Vistas | % visto | Media | Subs/1000 | Interacción | Fuente principal |
|---|---|---|---|---|---|---|---|---|
| 🟢 67 | What If You Fell Into the Grand Canyon? Movies vs Reality #s | short | 1.422 | 134% | 69s | 0.0 | 1.83% | feed Shorts |
| ⚪ 58 | The Man Who Survived Two Atomic Bombs: Tsutomu Yamaguchi #sh | short | 1.244 | 105% | 72s | 0.0 | 1.69% | feed Shorts |
| ⚪ 51 | What Happens If You Stop Sleeping? The 11-Day Record #shorts | short | 1.308 | 66% | 38s | 3.06 | 2.06% | feed Shorts |
| ⚪ 50 | What If You Had to Spend $1 Billion in 30 Days? | largo | 1 | 12% | 62s | 0.0 | 0.0% | sugeridos |
| ⚪ 48 | What If You Dug Straight Down? Where You'd Really Come Out # | short | 883 | 72% | 38s | 2.27 | 2.04% | feed Shorts |
| ⚪ 45 | What Actually Happens If You Step in Quicksand? #shorts | short | 1.287 | 64% | 33s | 0.78 | 1.09% | feed Shorts |
| ⚪ 44 | The Tunguska Explosion: What Blew Up Over Siberia? #shorts | short | 231 | 71% | 39s | 0.0 | 2.6% | feed Shorts |
| 🔴 43 | The Bloop: The Ocean Sound Nobody Could Explain #shorts | short | 1.146 | 57% | 30s | 0.0 | 1.31% | feed Shorts |

## Patrones de éxito

## Vídeos flojos: qué falla (no se rehacen)
## Tráfico


## Suscriptores


## Acciones para el próximo periodo

## Temas
- Más: —
- Menos / enfocar distinto: —

## Comparación con otros canales (2026-11-29)

| Canal | Tipo | Subs | Subidas/sem | % Shorts | Vistas med. Shorts | Vistas med. largos | Vistas/sub | Likes |
|---|---|---|---|---|---|---|---|---|
| The Curio Lab | **nosotros** | 12 | 16.0 | 69% | 1.204 | 0 | 49.83 | 1.65% |
| OutwardAnimates | parecido | 75.400 | 21.0 | 97% | 24.018 | 3.274 | 0.31 | 2.43% |
| House In Crisis | parecido | 15.400 | 6.3 | 100% | 121.510 | 0 | 7.89 | 1.9% |
| ConChaser | parecido | 36.200 | 7.8 | 0% | 0 | 72.635 | 2.01 | 0.57% |
| Silenthys | parecido | 34.500 | 15.0 | 100% | 57.537 | 0 | 1.67 | 2.55% |
| Mo and Coocoo | parecido | 175.000 | 1.9 | 100% | 277.070 | 0 | 1.58 | 2.24% |
| Unexplained Mysteries | referente | 2.010.000 | 5.4 | 0% | 0 | 23.849 | 0.01 | 1.82% |
| Beyond the Observable Universe | referente | 2.100.000 | 2.9 | 100% | 788.790 | 0 | 0.38 | 0.6% |
| Uncharted Mysteries | referente | 312.000 | 1.6 | 0% | 0 | 182.654 | 0.59 | 0.87% |

## Posición
Confirmo el diagnóstico de fondo, pero corrijo casi todas las cifras. The Curio Lab tiene 12 suscriptores (no 8), una mediana de 598 vistas (no 880) y 69% de Shorts (no 82%). Los Shorts sostienen el canal con 1.204 de mediana, y los dos largos están en 0 vistas. La mediana de los parecidos es 72.635 vistas (rango 23.520–277.070), unas 121 veces más. Las señales positivas son ahora más fuertes: 'Sun' va a 15,4x y 'Water' a 11,9x de su ritmo normal, aunque solo llevan 0,6–0,7 días y la cifra puede bajar mucho. 'Quicksand' (2,8x) y 'The Bloop' (2,6x) llevan unos 3,4 días. Los datos siguen siendo incoherentes (13 vídeos totales frente a 16 analizados), y conviene comprobar que los largos con 0 vistas son públicos antes de darlos por fallidos.

## Diferencias
| Métrica | Nosotros | Ellos | Qué hacer |
|---|---|---|---|
| Vistas medianas por vídeo | 598 (Shorts 1.204; largos 0) | 72.635 (rango 23.520–277.070) | Concentrar la producción en Shorts. Pausar los largos hasta que la mediana de los Shorts supere 5.000 vistas. |
| % de Shorts | 69% | 100% (4 de 5 entre el 97 y el 100%; ConChaser 0%) | Publicar solo Shorts durante 4–6 semanas. |
| Subidas por semana | 16,0 (inflada por la ráfaga inicial) | 7,8 (rango 1,9–21) | Estabilizar en 6–8 Shorts por semana con un calendario fijo. |
| Duración mediana de los Shorts | 52 s | 71,5 s (los que se salen van de 17 a 116 s) | Comparar Shorts de escalada de 70–90 s con Shorts de dato único de 20–30 s. |
| Duración de los largos | 498 s | 689 s (los largos de ConChaser que se salen duran 846–1.106 s) | Cuando se retomen, hacerlos de 12–15 min con una sola premisa. |
| % de títulos 'What if' | 50% (no 27%) | 38% (100% en OutwardAnimates, 70% en ConChaser) | Ya estamos por encima. Convertirlo en una serie con plantilla fija, porque los dos Shorts a 11,9–15,4x son 'What if'. |
| % de títulos en forma de pregunta | 69% (no 55%) | 70% | Ya estamos a la par. Mantener el gancho en forma de pregunta. |
| Longitud media del título | 54 caracteres | 55 caracteres | A la par. Mantener un solo gancho por título: 'Last Person on Earth: 5 Movie Myths…' mezcla dos ideas. |
| % de títulos con número | 38% | 10% | Usar el número solo si es la escala absurda en sí. Los dos largos flojos llevan número. |
| Vistas por suscriptor | 49,8 | 1,67 | No es una fortaleza: solo refleja que hay 12 suscriptores. Medir los suscriptores ganados por cada 1.000 vistas. |
| % de likes | 1,65% | 2,24% | Cerrar cada Short con un remate visual en lugar de cortar justo después del dato. |
| % de comentarios | 0,02% | 0,034% | Terminar con una elección binaria y fijar un comentario con esa misma pregunta. |

## Qué tienen los vídeos que se salen de la media
- Serie con una plantilla fija y una sola variable que cambia. Lo muestran House In Crisis (24–43x de su mediana), ConChaser (10,5–24,2x) y OutwardAnimates (4,3–16,6x).
- Escala absurda aplicada a algo reconocible (tamaño, velocidad o multiplicación llevados al extremo). OutwardAnimates llega a 16,6x de su mediana y a 14,0x de su ritmo normal.
- Premisa en segunda persona ('What If You…'), donde la situación le ocurre al espectador. Aparece en los tres largos de ConChaser que se salen y en los cuatro Shorts en auge de House In Crisis (18,7–58,5x).
- Intuición rota o explicación de un mecanismo ('menos de lo que crees', 'por qué es imposible'). Lo usan Beyond the Observable Universe (16,3–18,3x), Silenthys (7,8–13,8x) y Mo and Coocoo (3,5x).
- Un único gancho al principio del título. Emojis, '!?' y hashtags van detrás del gancho y nunca lo sustituyen.
- La duración no decide el resultado: los vídeos que se salen duran entre 17 y 116 s. Dentro de un mismo canal, lo que separa a los vídeos que se salen de los flojos es el ángulo, y las variantes técnicas o de nicho fallan.

## Formatos nuevos que están empezando a funcionar
- ✅ se aplica — **Premisa hipotética visual que escala o se construye paso a paso a lo largo de 70–115 s.** (OutwardAnimates tiene 4 Shorts en auge (3,5–14,0x) y House In Crisis 4 (18,7–58,5x). Nuestros 'What if' van a 11,9–15,4x, aunque con menos de 1 día publicados.). Cómo: El muñeco sufre una premisa que crece en cada plano. Ejemplo: 'What if your hiccups got louder every hour?', con cristales que se rompen y vecinos que huyen.
- ✅ se aplica — **Explicación de un mecanismo con 'Why/How': una pregunta concreta respondida en 40–90 s con un giro inesperado.** (Silenthys (4,1–19,4x), Mo and Coocoo (2,6–4,4x) y nuestro Short de arenas movedizas (2,8x).). Cómo: El muñeco experimenta la causa en sí mismo. Ejemplo: 'Why do your fingers wrinkle in the bath?'
- 👀 en observación — **Recopilaciones de 1 a 4 horas.** (Solo aparecen en referentes: Unexplained Mysteries (3,5–3,6x) y Uncharted Mysteries (6,8–16,9x).). Cómo: No aplicable con 13–16 vídeos. Reconsiderarlo cuando haya más de 100 Shorts.

## Pruebas para las próximas semanas
1. Serie de 6 Shorts 'What if your [objeto cotidiano] could [capacidad]?' (por ejemplo, 'What if your shadow could walk away?'). Funciona si la mediana supera 3.000 vistas frente a las 1.204 actuales. Medir también los suscriptores por cada 1.000 vistas.
2. Serie de 6 Shorts 'What actually happens if you…/Why…' (por ejemplo, 'What Actually Happens If You Sneeze in Space?'). Funciona si 3 de los 6 superan 2x el ritmo normal del canal a las 48 h.
3. Prueba de duración: 4 Shorts de escalada de 75–90 s frente a 4 de dato único de 20–25 s. Comparar el porcentaje de visualización y las vistas a 7 días.
4. Cierre con elección binaria y comentario fijado durante 2 semanas. Funciona si los comentarios superan el 0,03% y los likes el 2%.

_Solo se toman patrones de formato y estilo; nunca temas, títulos ni contenido de otros canales._
