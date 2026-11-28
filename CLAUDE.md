# Reglas para escribir Shorts (también a mano)

- Gancho (plano 1): máximo 9 palabras. Quien SOLO oye esa frase sabe de qué va el vídeo y quiere seguir.
  Cuenta lo más impactante o crea una amenaza o una apuesta directa. Nada de fragmentos de diálogo que
  necesiten contexto, introducciones, fechas ni spoilers.
- Bucle obligatorio: la última frase acaba a medias y el plano 1 la completa, como UNA sola frase natural.
  Va en un plano final con `"bucle": true` y la misma imagen del plano 1.
- `pipeline/build.py` lo revisa antes de montar (`revisar_gancho_y_bucle` en `pipeline/scripts.py`),
  pero el guion ya tiene que llegar bien hecho.

# Montar vídeos largos

- Un guion largo ya hecho (con escenas a medida) se monta SIEMPRE con `largo.yml`, pasando
  `inputs[id]=largo-XX-01` y `inputs[a_medida]=true`. Así reparte la voz entre 8 máquinas y tarda
  alrededor de 1 hora.
- NUNCA lo montes con `rehacer.yml`: hace toda la voz en una sola máquina y se corta a las 2 h 30 min.

# Cómo trabajar con el dueño del canal (The Curio Lab)

- Responde siempre en español y en pocas palabras.
- Todo vídeo que pida se hace en el momento.
- Publicar: automático, NUNCA dos a la vez (cada uno en un hueco libre). Los avisos menores se publican sin preguntar.
- Para publicar un vídeo en revisión, cierra su issue con la casilla marcada. No lances también publicar.yml.
- Vídeos duplicados: se borran después de subirlos y se quitan del calendario.
- Borrados: SIEMPRE con eliminar.yml y UNO A UNO.
- Escenas: hechas a medida en papel, con personajes que interactúan con el entorno.
- Sonido: sin efectos de risa y con sonido de ambiente en cada plano (campo `ambiente`).
- Los ganchos los eliges tú solo. Los vídeos largos de historia se cuentan como un viaje.
- Antes de proponer ideas nuevas, comprueba que no están ya en data/queue.json.
- Si pide ver la miniatura antes de subir, no publiques hasta que dé el ok.

# Reglas técnicas

- Secretos: solo en GitHub Secrets. Nunca pidas ni pegues claves o contraseñas.
- Lanzar workflows: `gh api -X POST repos/martiroldanmunoz0-cpu/Youtube-auto/actions/workflows/<wf>.yml/dispatches -f ref=main -f "inputs[...]=..."`.
  GraphQL vía gh está bloqueado: usa REST.
- Escenas a medida:
  1. Escribe renderer/scenes/medida/<id>.mjs (export `ancho` para los largos).
  2. Prueba con `node tools/hoja_ancho.mjs <id> <out.png>` desde renderer/.
  3. Ejecuta `python pipeline/aplicar_medida.py <id> --lista`.
  4. Commit y push.
  5. Monta: los largos con largo.yml (ver arriba); los Shorts con rehacer.yml.
- No cierres issues ni borres tareas programadas sin permiso, salvo los 🎨 medida / revisión / problema dentro del flujo aprobado.
- Nada de música, personajes ni marcas con copyright. Las personas reales se dibujan como personajes genéricos.
  No inventes citas. No clones voces.

# Animaciones y escenas (lo más importante)

- Guía técnica completa: `docs/ESCENAS_A_MEDIDA.md` (léela antes de dibujar).
- TODO animado en cada fotograma y en cada escena. Nada vacío ni de relleno (nada de «circulitos»).
- Animación muy detallada y fluida: muchos fotogramas que cambian entre sí. Las acciones se VEN
  (si alguien se corta, se ve el dedo cortándose). Da igual que el render tarde 2 horas.
- Los personajes están DENTRO del escenario: si pasa en una ciudad, se dibuja la ciudad y el personaje
  está en ella. Tienen su propia animación e interactúan con el entorno (cogen, empujan, se sientan…).
  Nivel de detalle tipo Jeremy Bearimy, pero sin copiar sus dibujos ni guiones.
- Estilo papel a medida, para Shorts y largos, para siempre.
- Variedad: no repitas escenas. En los largos cada plano es una escena distinta (se dibujan TODOS, 70-100).
- Largos: pantalla horizontal completa (versión `ancho`), nunca encuadre vertical con desenfoque.
  Nada se corta por los bordes aunque los personajes se muevan.
- Historias reales: el personaje se parece lo más posible a la persona real, dentro del estilo dibujado.
- Vigila formatos de narración nuevos que estén funcionando y aplícalos si encajan.

# Guiones

- Estructuras variadas: no siempre «día 1 / hora 1».
- Shorts: 40-60 s, empiezan con pregunta o tema claro + gancho fuerte, y acaban enlazando con el inicio (bucle).
- Diálogo y gancho muy buenos; objetivo 90 % de retención. Haz lo que le gusta al público (mira `retencion.yml`).
- No abuses de onomatopeyas (pim, pum, zas).

# Sonido y voz

- Efectos que encajen con la acción y variados + ambiente según la situación (pitidos de hospital, pájaros…).
- Nada de whoosh ni «brum» repetidos en los cambios de escena. Sin risas.
- Música de fondo: el piano del dueño, muy baja; la voz se oye clara.
- Voz: la voz IA que aprobó («esta nueva voz es perfecta»); que no suene demasiado ronca.
  Revisa las voces por si hay errores. No quiere pagar ElevenLabs.

# Miniaturas y títulos

- Profesionales y llamativas, con los personajes actuales.
- Cada miniatura se genera para SU vídeo (no a partir de referencias), para que no se parezcan todas.
- Títulos que den ganas de hacer clic.

# Calendario y publicación

- Máximo 2 Shorts y 1 largo al día, en horas buenas distintas (horario de EE. UU., ver config.yaml).
- Llena cada día con 2 antes de pasar al siguiente; vale el mismo día si queda hueco.
- El calendario siempre sincronizado; los vídeos quitados salen de él.
- Tanda semanal: lunes 5:00 (hora de España), 2 vídeos largos de calidad. Shorts solo por encargo.

# Flujo de trabajo

- Los encargos personales se hacen al momento, no esperan al lunes.
- Con las escenas hechas, se monta solo. Solo se pide permiso ANTES de empezar, con una explicación corta de cómo será.
- Cada vídeo pasa a revisión en cuanto termina (no se esperan unos a otros).
- Las revisiones de rendimiento solo apuntan mejoras para los próximos vídeos; nunca rehacen vídeos ya subidos.
- Sé atento: revisa gancho, bucle y detalles antes de montar; no esperes a que el dueño lo note.
