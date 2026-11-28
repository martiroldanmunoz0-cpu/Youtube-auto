# Reglas para escribir Shorts (también a mano)

- Gancho (plano 1): máximo 9 palabras. Quien SOLO oye esa frase sabe de qué va el vídeo y quiere seguir.
  Cuenta lo más impactante o crea una amenaza o una apuesta directa. Nada de fragmentos de diálogo que
  necesiten contexto, introducciones, fechas ni spoilers.
- Bucle obligatorio: la última frase acaba a medias y el plano 1 la completa, como UNA sola frase natural.
  Va en un plano final con `"bucle": true` y la misma imagen del plano 1.
- `pipeline/build.py` lo revisa antes de montar (`revisar_gancho_y_bucle` en `pipeline/scripts.py`),
  pero el guion ya tiene que llegar bien hecho.
