# PROCESO COMPLETO (léelo entero antes de hacer nada)

Canal: The Curio Lab (@thecuriolabfac), en inglés para EE. UU. Repo: martiroldanmunoz0-cpu/Youtube-auto.
Lanzar workflows: `gh api -X POST repos/martiroldanmunoz0-cpu/Youtube-auto/actions/workflows/<wf>.yml/dispatches -f ref=main -f "inputs[x]=y"`
(REST; GraphQL vía gh está bloqueado; no llames a youtubei/v1/browse). Estado de workflows, issues y cola: `python tools/estado.py`
(`run <id>`, `log <id>`, `issue <n>`) en vez de gh api a mano.
Guía de dibujo: `docs/ESCENAS_A_MEDIDA.md` (léela antes de dibujar). Funciones de dibujo y decorados `SET`: `docs/API_DIBUJO.md`
(consúltalo en vez de leer `renderer/lib/`; si cambias las libs, regenera con `python tools/indice_api.py`).
Al empezar un chat nuevo, lee `docs/PENDIENTE.md` y sigue con lo que quede.

## A. Short por encargo (el dueño pide un vídeo)
1. Explica en 2-3 líneas cómo será (tema, enfoque, gancho, momentos clave) y pide permiso UNA vez.
2. Con su sí, lanza `pedido.yml` con `inputs[pedido]=…`, `inputs[cantidad]=1`, `inputs[a_medida]=true`
   (historias reales: `historia.yml`). Solo escribe el guion (~5 min).
3. `git pull`; `python pipeline/medida.py pendientes` → ids. Lee `data/guiones/<id>.json`.
4. Repasa el guion: gancho (reglas abajo + `REGLAS_GANCHO` de `pipeline/ganchos.py`: 8 candidatos de arquetipos distintos, elige el mejor ANTES de dibujar el plano 1), bucle final, máx. 60 s (sin mínimo), frases claras, campo `ambiente` en cada plano.
5. Dibuja TODOS los planos en `renderer/scenes/medida/<id>.mjs` (vertical 1080×1920): escena propia por plano,
   personajes dentro del decorado interactuando, movimiento de principio a fin, la frase se ve literalmente.
   DETALLADOS como los largos (29-nov): ~2 escenas por frase (unas 25-30 por Short), cada una distinta,
   con mucha interacción con el ambiente (tocar, empujar, agarrarse, el entorno reacciona) y detalles animados de fondo.
6. `python pipeline/aplicar_medida.py <id> --lista` (marca los planos como medida y `medida_estado: lista`).
7. Comprueba: `python pipeline/borrador.py data/guiones/<id>.json /tmp/<id>.mp4` + hoja de fotogramas con ffmpeg
   (o `node tools/hoja_medida.mjs <id> <out.png>` desde renderer/). Nada vacío, quieto ni cortado. Corrige antes de seguir.
8. Commit + push a main. Monta con `rehacer.yml` (`inputs[id]`, `inputs[tanda]`). Sin volver a preguntar.
9. Cierra el issue «🎨 Escenas a medida» de ese vídeo con un comentario.
10. Al terminar sale su issue de revisión (etiqueta `revision`). Con `auto_publicar: true` se programa solo;
    si tiene ⚠️ menores, publícalo igual (cierra el issue con la casilla marcada, sin lanzar publicar.yml).

## B. Vídeo largo (8-10 min, horizontal)
1. Explica cómo será y pide permiso una vez. Lanza `largo.yml` con `inputs[tema]` y `inputs[a_medida]=true`.
   Escribe `data/guiones/largo-N-01.json` (~150 planos: unas 2 escenas por frase de narración; `capitulo` en el primero de cada capítulo).
2. Historia = un viaje. Estructura variada, nada de «día 1, hora 1».
3. Dibuja TODOS los planos con `export const ancho = { n: (ctx,a,K)=>… }` (1920×1080, estilo cine: `renderer/lib/cine.mjs`,
   decorados `SET`, `papel_ancho.mjs`). Cada plano distinto; mezcla planos generales/primeros/hombro/detalle/dato;
   nunca dos seguidos iguales. Pantalla completa, nada cortado.
   Los largos NUEVOS se escriben en trozos: `renderer/scenes/medida/<id>/00_comun.mjs` (imports, reparto, ayudas,
   `const A = {}; export const ancho = A;`), `01_cap1.mjs`… (`Object.assign(A, {…})` por capítulo), `99_portada.mjs`.
   `python pipeline/capitulos.py unir <id>` los pega en `<id>.mjs` (las herramientas, aplicar_medida y el montaje lo hacen
   solos). Nunca edites el `<id>.mjs` generado; si se edita a mano, unir se para para no perder nada.
   Arreglar un largo antiguo de un solo archivo: `capitulos.py partir <id>`.
4. Portada OBLIGATORIA: `export function portada(ctx, K)` (fórmula en «Miniaturas y títulos»).
   Prueba: `node renderer/tools/portada_medida.mjs <id> /tmp/p.jpg`.
5. Prueba desde renderer/ y MIRA la hoja: primero un repaso ligero
   `node tools/hoja_ancho.mjs <id> <out.png> --pagina=16 --momentos=1` (1 fotograma por plano, una imagen por 16 planos);
   después la hoja completa de 3 momentos (`node tools/hoja_ancho.mjs <id> <out.png> 5 <desde> <hasta>`) solo de los planos dudosos.
6. `python pipeline/aplicar_medida.py <id> --lista`, commit, push.
7. Monta SIEMPRE con `largo.yml` + `inputs[id]=<id>` + `inputs[a_medida]=true` (voz en 8 máquinas, ~1 h).
   NUNCA rehacer.yml (hace la voz en una sola máquina y se corta a las 2 h 30).
8. Si el dueño pidió ver la miniatura: enséñasela y NO publiques hasta su ok. OJO: la publicación automática
   programa el vídeo nada más terminar; si hay que esperar su ok, haz la portada y enséñasela ANTES de montar.
   Sin `export function portada` sale un fotograma cualquiera como miniatura (malo): nunca montes un largo sin ella.

## C. Solo vídeos por encargo (desde 29-nov)
- NO hay tanda automática: `semanal.yml` y `semanal_respaldo.yml` sin horario, `largos_por_semana: 0` y la tarea
  programada del lunes desactivada (ya no hay sesión del lunes). Solo se hacen los vídeos (Shorts o largos) que el
  dueño pida, en el momento; no esperan al lunes.
- `rendimiento.yml` y `retencion.yml` siguen (solo analizan).

## D. Publicación y calendario
- Publicar es automático. `publicar.yml` sube de uno en uno (NUNCA dos a la vez, cada uno en un hueco libre).
  Horas en config.yaml (`publicacion.horas`, hora de Nueva York).
- Máx. 2 Shorts + 1 largo al día, en horas buenas distintas; llena el día antes de pasar al siguiente (vale el mismo día si queda hueco).
- Calendario siempre sincronizado; los vídeos quitados salen de él. No retrases vídeos a otros días: mantén su hora.
- Cambiar hora: `reprogramar.yml` (`id`, `fecha`, `hora` en hora de España). Cambiar portada: `portada.yml`.
- Borrar: SIEMPRE con `eliminar.yml` (`id`, `aunque_publico`), UNO A UNO, esperando a que acabe cada uno. Borrar = quitarlo
  también del canal de YouTube (si ya está subido o publicado, `aunque_publico=true`), no solo de la cola o el calendario.
  Comprueba al acabar que ya no está en el canal. Duplicados: se borran tras subir y salen del calendario.
- Cada vídeo pasa a revisión en cuanto termina (no se esperan unos a otros). Para publicar uno en revisión, cierra su
  issue con la casilla marcada (no lances también publicar.yml). Los avisos menores se publican sin preguntar.
- Fallo importante en un vídeo en revisión: descártalo (cierra el issue sin casilla), corrígelo y vuelve a montarlo
  SIN preguntar; avisa al dueño solo cuando esté terminado (29-nov).
- No toques los Shorts ya subidos.

## E. Aprender de los datos
- `retencion.yml` (diario): dónde se va la gente → `lecciones.json` → entra en los guiones nuevos. Haz lo que le gusta al público.
- `rendimiento.yml` (lunes y día 3): revisión semanal/mensual. Solo mejoras para los próximos vídeos; nunca rehacer vídeos subidos.
- El dueño quiere saber qué impide llegar a más gente: la revisión abre con «🚧 Qué nos impide llegar a más gente»
  (top 3 frenos con cifras: dónde se va la gente y qué falta). Al abrir chat, si hay issue `rendimiento` nuevo, resúmeselo en 3 líneas.
- Cada freno trae su solución y se APLICA en los siguientes vídeos: va sola a los guiones (`frenos` en
  `data/rendimiento/para_guiones.json`), y tú la aplicas también al dibujar escenas, portadas y títulos. Léelo antes de cada vídeo.
- Vigila formatos de narración nuevos que estén funcionando y aplícalos si encajan.

# Cómo trabajar con el dueño

- Responde siempre en español y en pocas palabras. Todo vídeo que pida se hace en el momento.
- Solo se pide permiso ANTES de empezar, con una explicación corta de cómo será; con las escenas hechas, se monta solo.
- Ideas: incluye también historias FICTICIAS contadas como relato (no solo «¿y si…?» ni historias reales) (29-nov).
  Antes de proponer, comprueba que NO ESTÁN SUBIDAS al canal (ni algo parecido): vídeos públicos (vidIQ
  `vidiq_channel_videos` @thecuriolabfac, short y long) + programados de `data/queue.json`. Los guiones hechos pero no
  subidos NO cuentan (se pueden volver a proponer).
- Si pide ver la miniatura antes de subir, no publiques hasta que dé el ok.
- Sé atento: revisa gancho, bucle y detalles antes de montar; no esperes a que el dueño lo note.
- MEMORIA (el dueño lo repite, 29-nov): TODAS sus instrucciones, preferencias y reglas (o las que quite) se guardan EN EL MOMENTO
  en este CLAUDE.md, sin esperar a que lo pida, con commit + push a main. `docs/PENDIENTE.md` solo para tareas a medio hacer.
  Si quita algo, se borra de aquí. Así cualquier chat nuevo lo sabe todo.
- Los largos están muy bien así; los cambios de ganchos de Shorts no los tocan (29-nov).

# Optimización y calidad (orden del dueño, siempre)

- Contexto: lee solo las partes necesarias de cada archivo (API_DIBUJO.md, trozos de capítulo, hojas ligeras, estado.py);
  no repitas lo ya dicho; explicaciones cortas. Si el contexto se está llenando, avisa ANTES de compactar. Al resumir,
  conserva objetivos, decisiones, archivos, errores y tareas pendientes.
- Hábitos que ahorran: un chat nuevo por vídeo. Modelo según la tarea (orden del dueño, 29-nov): el chat lo abre el
  dueño en Sonnet (Claude no puede cambiar el modelo del chat), y Claude reparte con los ayudantes de `.claude/agents/`:
  - `rapido` (Haiku, el más barato): estado, logs, lanzar workflows ya decididos, comprobar canal/cola, buscar en el código.
  - `medio` (Sonnet): dibujar las escenas, revisar guiones, arreglos, cambios en el código, títulos/descripciones, rendimiento.
  - `maestro` (Fable): SOLO el gancho final y la portada de los largos. Nada más.
  Una orden de una línea se hace directamente (un ayudante arranca de cero y costaría más). Si el chat va en otro modelo,
  igual: escenas con `medio`, gancho y portada con `maestro`. Nunca se baja la calidad por ahorrar.
  Los workflows ya alternan solos (config.yaml: `modelo_analisis` Opus, `modelo_guiones` Sonnet).
- Antes de modificar algo, analiza qué puede verse afectado. No inventes funciones, librerías ni datos;
  si dudas, mira el código o la documentación. Soluciones sencillas, robustas y mantenibles.
  No sacrifiques calidad por ahorrar tokens.
- Verifica: comprueba cada cambio, ejecuta las pruebas pertinentes, revisa errores y casos límite.
  No digas que algo funciona sin comprobarlo; si no se puede verificar, dilo claramente.
- Comunicación clara y directa; explica las decisiones técnicas importantes; pregunta antes de cambios
  importantes que no se hayan pedido.

# Skills externos (elegidos por el dueño, 29-nov, MIT, de Jakeschincariol/youtube-agent-skill, en `.claude/skills/`)

- Ganchos: el torneo de `pipeline/ganchos.py` (reglas de vyralcontent/content-skills y rediumvex/viral-hooks-skill, MIT, adaptadas)
  los elige con el modelo bueno al montar; a mano, `python pipeline/ganchos.py data/guiones/<id>.json [--aplicar]`
  (necesita ANTHROPIC_API_KEY) o aplica sus reglas tú. Los ganchos los eliges tú solo.
- `yt-script`: SOLO como segunda opinión del gancho (`python3 .claude/skills/yt-script/hookscore.py --hook "..."`).
  Son reglas genéricas: manda lo que dicen nuestros datos (lecciones, frenos) y las reglas de gancho de este archivo.
- `yt-package`: revisa título + texto de miniatura juntos antes de publicar (`title.py --title "..." --thumb "..."`).
- `yt-seo`: descripción y etiquetas pensadas en lo que la gente busca (ayuda al freno de búsquedas).
- Nuestras reglas mandan siempre. Su `voice.md` = lo que dice este archivo. El dueño quitó el resto (no añadir más sin preguntar).
  Tampoco se cambia el motor de vídeo (HyperFrames u otros): se queda el nuestro (29-nov).

# Reglas técnicas

- Secretos: solo en GitHub Secrets. Nunca pidas ni pegues claves o contraseñas.
- No cierres issues ni borres tareas programadas sin permiso, salvo los 🎨 medida / revisión / problema dentro del flujo aprobado.
- Nada de música, personajes ni marcas con copyright. Las personas reales se dibujan como personajes genéricos.
  No inventes citas. No clones voces.

# Guiones

- Estructuras variadas: no siempre «día 1 / hora 1». Los largos de historia se cuentan como un viaje.
- Shorts: máx. 60 s, sin mínimo (el dueño quitó los 40 s, 29-nov); empiezan con pregunta o tema claro + gancho fuerte.
- Gancho (plano 1), fórmula de los Shorts más vistos del nicho (29-nov, el dueño veía los nuestros flojos): PREMISA
  ENTERA + SU PRIMERA CONSECUENCIA RARA en una sola frase de 12-22 palabras, de un tirón («If your skeleton disappeared
  for 5 seconds, you'd drop like a wet towel.», «The bear was tied to a tree, and the president was brought over to
  shoot it.»). Nada de teasers cortos («This man survived two atomic bombs.»), preguntas sueltas con pausa, fichas del
  personaje, «Imagine…», fechas ni spoilers. Planos 2-3 siguen sin frenar («But…», «So…», «Meaning…») con la siguiente
  consecuencia o el giro de lo que creías; nunca repiten la premisa ni dicen «Here's the truth». Detalle: `REGLAS_GANCHO`.
- Bucle obligatorio: la última frase acaba a medias y el plano 1 la completa, como UNA sola frase natural.
  Va en un plano final con `"bucle": true` y la misma imagen del plano 1. `pipeline/build.py` lo revisa antes de montar
  (`revisar_gancho_y_bucle` en `pipeline/scripts.py`), pero el guion ya tiene que llegar bien hecho.
- La frase grande del inicio (`timeline.hook`) dura ~1,2 s y nunca pasa del primer plano (29-nov).
- Diálogo y gancho muy buenos; objetivo 90 % de retención. No abuses de onomatopeyas (pim, pum, zas).

# Animaciones y escenas (lo más importante)

- Estilo papel a medida, para Shorts y largos, para siempre. Nivel de detalle tipo Jeremy Bearimy, pero sin copiar sus dibujos ni guiones.
- TODO animado en cada fotograma y en cada escena. Nada vacío ni de relleno (nada de «circulitos»).
- Animación muy detallada y fluida: muchos fotogramas que cambian entre sí. Las acciones se VEN
  (si alguien se corta, se ve el dedo cortándose). Da igual que el render tarde 2 horas.
- Los personajes están DENTRO del escenario (si pasa en una ciudad, se dibuja la ciudad y el personaje está en ella),
  con su propia animación, e interactúan con el entorno y entre ellos (cogen, empujan, se sientan…).
- Variedad: no repitas escenas. En los largos cada plano es una escena distinta (se dibujan TODOS, ~150).
- Largos: pantalla horizontal completa (versión `ancho`), nunca encuadre vertical con desenfoque.
  Nada se corta por los bordes aunque los personajes se muevan.
- Historias reales: el personaje se parece lo más posible a la persona real, dentro del estilo dibujado.

# Sonido y voz

- Efectos que encajen con la acción y variados + ambiente en cada plano según la situación (campo `ambiente`: pitidos de hospital, pájaros…).
- Nada de whoosh ni «brum» repetidos en los cambios de escena. Sin risas.
- Música de fondo: el piano del dueño, muy baja; la voz se oye clara.
- Voz: la voz IA que aprobó («esta nueva voz es perfecta»); que no suene demasiado ronca.
  Revisa las voces por si hay errores. No quiere pagar ElevenLabs.

# Miniaturas y títulos

- Profesionales y llamativas, con los personajes actuales. Títulos que den ganas de hacer clic.
- Cada miniatura se genera para SU vídeo (no a partir de referencias), para que no se parezcan todas.
- Portada de largo, fórmula aprobada por el dueño (largo-35/36 v2, estilo ConChaser):
  1. Se entiende el tema de un vistazo: la premisa en 2 líneas grandes de Anton ("BORN A VIKING?", "24 HOURS WITH NEANDERTHALS"),
     blanco + amarillo, contorno negro grueso. Nunca etiquetas sueltas sin contexto ni frases que no sean de lo que va el vídeo.
  2. Peligro o conflicto: el momento más tenso del guion (ola gigante, lanza apuntándote, etc.). Nada de escenas tranquilas.
  3. "Tú" en primer plano con cara exagerada (miedo/sorpresa), grande y con brillo; si hay otro personaje, que choque con él.
     Un solo foco, mucho contraste, con nuestros personajes.
  4. Como mucho 1 etiqueta de neón extra (p. ej. "AGE 16"). Texto y objetos nunca tapan caras.
  5. Fondo del lugar concreto, contraste alto, sin contornos de nubes encima.
  Helpers en largo-35/36-01.mjs: PT, NEON, ALERTA, PGLOW.
