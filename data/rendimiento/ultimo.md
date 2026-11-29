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
{"frenos": [
{"freno": "Gancho 0-5 s: la segunda frase repite la premisa como pregunta y la primera ya pierde mucho. Ningún Short supera a sus parecidos (vs_parecidos entre 0,44 y 0,72).",
"prueba": "La pregunta-reformulación del segundo 2-3 es la mayor fuga en 4 de 7 Shorts: Tunguska \"What exploded over Siberia...?\" -35%, Yamaguchi -32,6%, sueño -21,1%, Bloop -20%, quicksand -15,6%. A eso se suma la frase del segundo 0, que pierde entre el 11,7% y el 22,7%. En el segundo 13-17 solo queda el 59% en Yamaguchi y el 61% en Bloop (\"queda\" 0,586 y 0,612).",
"solucion": "La pregunta va solo en el título. A los 0 s, consecuencia afirmada y corta, del tipo \"You stop sleeping. By day 3, you hallucinate.\". A los 2-3 s, el primer hecho nuevo con imagen. Mantenerlo aunque el informe de competencia pida pregunta hablada en el primer segundo: nuestros datos lo contradicen en todos los Shorts.",
"aplicar_en": "guion"},
{"freno": "Arranque de la historia con ficha (año, nombre, edad, cargo) entre los segundos 5 y 10.",
"prueba": "Bloop \"1997. You're a NOAA analyst...\" -26% (es su mayor fuga), Randy Gardner -19,1%, Yamaguchi -15,5%, Semyon -12,5%. En cambio, las entradas por acción sensorial solo pierden en torno al 6%: \"One night, a deep roar hits your headphones\" -5,8% y \"walking to work with a briefcase\" -5,5%.",
"solucion": "El personaje entra en plena acción, con el nombre dentro de la frase (\"A deep roar hits Semyon's porch\") y la fecha en un rótulo en pantalla, no en la locución. En escenas, el primer plano tras el gancho debe mostrar la acción física, no un retrato con datos.",
"aplicar_en": "escenas"},
{"freno": "Casi no hay conversión a suscriptores ni tráfico fuera del feed: el canal depende al 94% del feed Shorts.",
"prueba": "7 suscriptores en 7.522 vistas (0,93 por cada 1.000). El top en retención (Grand Canyon, 134% visto) y Yamaguchi (105%) suman 0 suscriptores en 2.666 vistas. Fuentes: feed Shorts 7.065, búsqueda 364, sugeridos 43. Comentarios 1 (0,013%) y compartidos 1.",
"solucion": "Formato de serie visible en título y vídeo (\"Human Body: ...\", \"What If...?\"), con una promesa del siguiente capítulo solo en pantalla para no romper el bucle. Cerrar con una elección binaria de 2-3 palabras y fijar un comentario con esa pregunta. Priorizar el cuerpo humano en segunda persona, que es lo que convierte.",
"aplicar_en": "guion"}
],
"resumen": "Primera semana completa medida: 7.522 vistas y 3.390 minutos con 7 Shorts y 1 largo. No hay datos del periodo anterior para comparar (canal_anterior vacío). La mediana de los Shorts ronda las 1.244 vistas, muy lejos de las 72.635 del nicho: el canal sigue en fase de arranque y el alcance depende del feed Shorts (94%). La retención media es buena en los mejores (Grand Canyon 134%, Yamaguchi 105%), pero todos los Shorts quedan por debajo de sus parecidos y pierden entre el 12% y el 35% en los primeros 3 s. Los suscriptores (7) llegan casi solo de los Shorts de cuerpo humano y de excavar. El largo tiene 1 vista: conviene comprobar que es público antes de sacar conclusiones.",
"patrones_exito": [
"Situación extrema en segunda persona sobre un lugar reconocible con formato Movies vs Reality: Grand Canyon con 1.422 vistas (1,14x la mediana) y 134% visto gracias al cierre en seco que provoca el bucle.",
"Historia real con rareza única y nombre buscable: Yamaguchi con 105% visto y 72 s de duración media, el mejor en tiempo absoluto (925 minutos).",
"Frases secas con remate (\"Second bomb. Same distance. Same man...\") y pistas numeradas a mitad de vídeo retienen al 100%.",
"Duración de 52-69 s: los dos mejores en porcentaje visto duran 52 y 69 s, así que no hay penalización por superar los 60 s.",
"El cuerpo humano y lo hipotético convierten: sueño 3,06 suscriptores por cada 1.000 vistas y excavar 2,27, con la interacción más alta (2,04-2,06%)."
],
"flojos": [
{"id": "pedido-28-01", "titulo": "The Bloop: The Ocean Sound Nobody Could Explain #shorts",
"que_falla": "Es el peor frente a sus parecidos (0,439) y en porcentaje visto (57%, 0,8x la mediana). Pierde el 20,5% en el segundo 0, el 20% con la pregunta-reformulación del segundo 2,5 y el 26% con la ficha \"1997. You're a NOAA analyst\". En el segundo 13 solo queda el 61%. Además, el cierre recapitulativo pierde el 6%. Aun así, es el que más búsqueda recibe del canal (163 vistas), lo que muestra que el tema tiene demanda.",
"mejora": "En misterios con nombre buscable, mantener la entidad en el título y abrir con el sonido en acción (\"A roar hits your headphones. No animal is that loud.\"). Revelar la explicación con pistas numeradas y cerrar en seco con el dato oficial, sin recapitular."},
{"id": "pedido-29-01", "titulo": "The Tunguska Explosion: What Blew Up Over Siberia? #shorts",
"que_falla": "Solo 231 vistas (0,19x la mediana), aunque retiene igual que la mediana (71%) y tiene la mejor interacción (2,6%). Repetir la pregunta en el segundo 2,6 pierde el 35%, la mayor fuga del canal. \"A thousand Hiroshimas\" pierde el 10,8% y la ficha de Semyon el 12,5%. Con tan pocas vistas, la distribución no es concluyente.",
"mejora": "Sustituir la cifra abstracta por una imagen concreta (\"windows shatter 60 km away\") y llevar a los 3 s las pistas (\"Clue one: no crater\"), que retienen al 100%."},
{"id": "pedido-27-01", "titulo": "What Actually Happens If You Step in Quicksand? #shorts",
"que_falla": "Visto al 64% (0,9x la mediana) e interacción del 1,09% (0,6x). Encadena el mito en el segundo 0 (-14,8%), la pregunta repetida (-15,6%) y el teaser \"But it can still kill you\" (-9%).",
"mejora": "En Movies vs Reality, abrir directamente con el giro concreto (\"Quicksand can't swallow you. The tide can.\") y pasar enseguida a la escena en segunda persona, sin teasers."}
],
"trafico": "Feed Shorts 7.065 (94%), búsqueda 364 (4,8%), sugeridos 43. La búsqueda la impulsan los temas con entidad conocida: Bloop 163, quicksand 56, Grand Canyon 52 y Yamaguchi 45. Hay que mantener en cada título una entidad buscable al principio (lugar, nombre o fenómeno). No existe un puente entre los Shorts y los largos: sin largos activos, los sugeridos no pueden crecer. Hay que vigilar la distribución: Tunguska recibió solo 218 vistas del feed.",
"suscriptores": "Convierten los Shorts en segunda persona sobre el propio cuerpo o una acción imaginable: sueño 4 suscriptores (3,06 por cada 1.000 vistas, con 1 comentario y 1 compartido), excavar 2 (2,27) y quicksand 1. Las historias de terceros y los misterios (Yamaguchi, Bloop, Tunguska) suman 0, aunque retengan mejor. El Grand Canyon retiene muchísimo pero también da 0. Mi hipótesis, con solo 7 suscriptores (poca muestra), es que suscribe el contenido útil y personal que promete más capítulos.",
"acciones": [
"Aplicar en todos los Shorts nuevos la regla \"pregunta solo en el título; a los 0 s una afirmación con consecuencia; a los 2-3 s un hecho nuevo\". Objetivo: menos del 10% de caída en el segundo 3 y más del 0,7 frente a los parecidos.",
"Lanzar la serie fija \"Human Body\" en segunda persona (sin agua, frío, hambre, sin parpadear) con 3 Shorts por semana. Objetivo: más de 2 suscriptores por cada 1.000 vistas.",
"Repetir el formato de Grand Canyon (lugar extremo, Movies vs Reality con el mito y su refutación en el mismo plano, cierre en seco) para mantener más del 100% visto. Probar a añadir la elección binaria en pantalla para convertir.",
"Mantener 6-8 Shorts por semana con un calendario fijo y títulos de 40-55 caracteres con entidad buscable al principio.",
"Verificar que el largo es público. Los largos siguen en pausa hasta que la mediana de los Shorts supere las 5.000 vistas."
],
"para_guiones": {
"largos": "En pausa: 1 vista y sin retención, así que no hay datos propios. Comprobar antes que es público.\nAl volver: 12-15 min con una sola premisa de cuerpo humano en segunda persona, desarrollada como escalada y no como lista.\nEn los primeros 15 s, giro afirmado. Nada de preguntas que repitan el título ni fichas de personaje.\nUna escalada cada 2-3 min, cerrada con una frase seca y un remate.\nTítulo de un solo gancho, menos de 55 caracteres y sin número salvo que sea la escala.\nEs una hipótesis trasladada desde los Shorts, pendiente de validar.",
"shorts": "0 s: consecuencia o giro afirmado y corto. La pregunta solo va en el título (repetirla pierde entre el 16% y el 35%).\n2-5 s: primer hecho nuevo con imagen. El personaje entra en acción y la fecha va en un rótulo, no en la locución.\n3-5 escaladas secas con remate y pistas numeradas a mitad. Sin teasers ni cifras abstractas.\nEn Movies vs Reality, el mito y su refutación van en el mismo plano, con la técnica en una sola frase.\nCierre: dato oficial o exclusivo, elección binaria de 2-3 palabras en pantalla y corte en seco. Sin \"next time\" ni \"likely\".\nDuración de 50-70 s. Probar 75-90 s solo en escaladas."}
},
"temas": {
"mas": [
"Cuerpo humano en segunda persona como serie (sueño: 3,06 suscriptores por cada 1.000 vistas y 2,06% de interacción).",
"Lugares extremos reconocibles con Movies vs Reality (Grand Canyon: 134% visto, 1,14x en vistas).",
"Hipotéticos físicos en segunda persona (excavar: 2,27 suscriptores por cada 1.000 vistas).",
"Historias reales con una rareza única y nombre buscable, contadas en acción (Yamaguchi: 105% visto). Aún hay que encontrar cómo convierten."
],
"menos": [
"Misterios contados con ficha y pregunta repetida (Bloop 57% visto, Tunguska -35%). Si se repiten, en acción y con pistas.",
"Pregunta hablada en los segundos 0-3 y reformulaciones de la premisa.",
"Cierres recapitulativos o \"the next time you...\" (-6% a -9%).",
"Cifras abstractas sin imagen (\"A thousand Hiroshimas\" -10,8%).",
"Largos hasta que los Shorts escalen."
]
}
}
```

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
| OutwardAnimates | parecido | 75.400 | 21.0 | 97% | 24.224 | 3.274 | 0.31 | 2.43% |
| House In Crisis | parecido | 15.400 | 6.3 | 100% | 121.519 | 0 | 7.89 | 1.9% |
| ConChaser | parecido | 36.200 | 7.8 | 0% | 0 | 72.635 | 2.01 | 0.57% |
| Silenthys | parecido | 34.500 | 15.0 | 100% | 57.584 | 0 | 1.67 | 2.56% |
| Mo and Coocoo | parecido | 175.000 | 1.9 | 100% | 277.070 | 0 | 1.58 | 2.24% |
| Unexplained Mysteries | referente | 2.010.000 | 5.4 | 0% | 0 | 23.851 | 0.01 | 1.82% |
| Beyond the Observable Universe | referente | 2.100.000 | 2.9 | 100% | 789.288 | 0 | 0.38 | 0.6% |
| Uncharted Mysteries | referente | 312.000 | 1.6 | 0% | 0 | 182.660 | 0.59 | 0.86% |

## Posición
Confirmo el diagnóstico y las cifras básicas: 12 suscriptores, mediana de 598 vistas (Shorts 1.204, largos 0) y 69% de Shorts. Frente a una mediana de 72.635 vistas en los parecidos (unas 121 veces más), el canal sigue en fase de arranque. Hay que corregir varios datos de la conclusión anterior: el rango de los parecidos es 23.646–277.070 (no 23.520), y 'Sun' va a 14,8x y 'Water' a 11,7x de su ritmo normal (no a 15,4x y 11,9x). Esas cifras se basan en solo 0,6–0,7 días y probablemente bajarán. 'Quicksand' (2,8x, 3,3 días) y 'The Bloop' (2,6x, 3,4 días) son señales más fiables, aunque modestas. Los datos siguen siendo incoherentes: 13 vídeos totales frente a 16 analizados, y 16 subidas por semana. Antes de dar por fallidos los dos largos con 0 vistas, conviene comprobar que son públicos y que no están programados.

## Diferencias
| Métrica | Nosotros | Ellos | Qué hacer |
|---|---|---|---|
| Vistas medianas por vídeo | 598 (Shorts 1.204; largos 0) | 72.635 (rango 23.646–277.070) | Concentrar la producción en Shorts. Pausar los largos hasta que la mediana de los Shorts supere 5.000 vistas. |
| % de Shorts | 69% | 100% (4 de 5 canales entre el 97 y el 100%; ConChaser 0%) | Publicar solo Shorts durante 4–6 semanas. |
| Subidas por semana | 16,0 (cifra poco fiable con 13–16 vídeos) | 7,8 (rango 1,9–21) | Estabilizar en 6–8 Shorts por semana con un calendario fijo. Hay que tener en cuenta que Mo and Coocoo llega a 277.070 de mediana con solo 1,9 subidas por semana: pesa más la calidad del ángulo que el volumen. |
| Duración mediana de los Shorts | 52 s | 71,5 s (los Shorts de los parecidos que se salen duran 42–116 s; en los referentes, 17–18 s) | Comparar Shorts de escalada de 70–90 s con Shorts de dato único de 20–30 s. |
| Duración de los largos | 498 s | 689 s (los largos de ConChaser que se salen duran 846–1.106 s) | Cuando se retomen, hacerlos de 12–15 min con una sola premisa. |
| % de títulos 'What if' | 50% | 38% (100% en OutwardAnimates, 70% en ConChaser, 0% en Silenthys y Mo and Coocoo) | Convertirlo en una serie con plantilla fija, porque nuestros dos Shorts más rápidos (11,7–14,8x) son 'What if'. |
| % de títulos en forma de pregunta | 69% | 70% | Estamos a la par. Mantener el gancho en forma de pregunta. |
| Longitud media del título | 54 caracteres | 55 caracteres (las cifras de 80–96 de Silenthys y Mo and Coocoo están infladas por los hashtags) | Mantener un solo gancho por título. 'Last Person on Earth: 5 Movie Myths…' mezcla dos ideas. |
| % de títulos con número | 38% | 10% | Usar un número solo si es la escala absurda en sí. Los dos largos flojos llevan número. |
| Vistas por suscriptor | 49,8 | 1,67 | No es una fortaleza: solo refleja que hay 12 suscriptores. Medir los suscriptores ganados por cada 1.000 vistas. |
| % de likes | 1,65% | 2,24% | Cerrar cada Short con un remate visual en lugar de cortar justo después del dato. |
| % de comentarios | 0,02% | 0,034% | Terminar con una elección binaria y fijar un comentario con esa misma pregunta. |

## Qué tienen los vídeos que se salen de la media
- Serie con una plantilla fija y una sola variable que cambia. Lo muestran House In Crisis (24,0–43,3x de su mediana), ConChaser (10,6–24,2x) y OutwardAnimates (4,2–16,5x).
- Escala absurda aplicada a algo reconocible: tamaño, velocidad o multiplicación llevados al extremo. OutwardAnimates llega a 16,5x de su mediana y a 14,0x de su ritmo normal.
- Premisa en segunda persona ('What If You…'), donde la situación le ocurre al espectador. Aparece en los tres largos de ConChaser que se salen y en los cuatro Shorts en auge de House In Crisis (18,7–58,7x).
- Intuición rota o explicación de un mecanismo ('menos de lo que crees', 'por qué es imposible'). Lo usan Beyond the Observable Universe (16,3–18,3x), Silenthys (7,8–13,8x) y Mo and Coocoo (3,5x).
- Un único gancho al principio del título. Los emojis, el '!?' y los hashtags van detrás del gancho y nunca lo sustituyen.
- La duración no decide el resultado: los vídeos que se salen duran entre 17 y 116 s. Dentro de un mismo canal, lo que separa a los vídeos que se salen de los flojos es el ángulo. Las variantes técnicas o de nicho fallan, como el 'Mariana Trench' de OutwardAnimates (4.781 vistas) o 'Sword Art Online' de Silenthys (4.131).

## Formatos nuevos que están empezando a funcionar
- ✅ se aplica — **Premisa hipotética visual que escala o se construye paso a paso a lo largo de 70–115 s.** (OutwardAnimates tiene 4 Shorts en auge (3,5–14,0x) y House In Crisis 4 (18,7–58,7x). Nuestros dos 'What if' van a 11,7–14,8x, aunque con menos de 1 día publicados.). Cómo: El muñeco sufre una premisa que crece en cada plano. Ejemplo: 'What if your hiccups got louder every hour?', con cristales que se rompen y vecinos que huyen.
- ✅ se aplica — **Explicación de un mecanismo con 'Why/How': una pregunta concreta respondida en 40–90 s con un giro inesperado.** (Silenthys (4,1–19,2x), Mo and Coocoo (2,6–4,3x) y nuestro Short de arenas movedizas (2,8x).). Cómo: El muñeco experimenta la causa en sí mismo. Ejemplo: 'Why do your fingers wrinkle in the bath?'
- 👀 en observación — **Recopilaciones de 1 a 4 horas.** (Solo aparecen en referentes: Unexplained Mysteries (3,5–3,6x) y Uncharted Mysteries (6,7–16,9x).). Cómo: No es aplicable con 13–16 vídeos. Reconsiderarlo cuando haya más de 100 Shorts y se puedan montar recopilaciones con ellos.

## Pruebas para las próximas semanas
1. Serie de 6 Shorts con la plantilla 'What if your [objeto cotidiano] could [capacidad]?' (por ejemplo, 'What if your shadow could walk away?'). Funciona si la mediana supera las 3.000 vistas, frente a las 1.204 actuales. Medir también los suscriptores ganados por cada 1.000 vistas.
2. Serie de 6 Shorts con la plantilla 'What actually happens if you…/Why…' (por ejemplo, 'What actually happens if you never blink?'). Funciona si 3 de los 6 superan 2x el ritmo normal del canal a las 48 h.
3. Prueba de duración: 4 Shorts de escalada de 75–90 s frente a 4 Shorts de dato único de 20–25 s. Comparar el porcentaje de visualización y las vistas a 7 días.
4. Cierre con elección binaria y comentario fijado durante 2 semanas. Funciona si los comentarios superan el 0,03% y los likes el 2%.

_Solo se toman patrones de formato y estilo; nunca temas, títulos ni contenido de otros canales._
