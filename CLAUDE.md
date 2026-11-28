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
