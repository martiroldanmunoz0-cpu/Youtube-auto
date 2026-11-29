# API de dibujo (generado, NO editar a mano)

Índice de `renderer/lib/*.mjs`: nombre, firma y comentario. Regenerar: `python tools/indice_api.py`.
Úsalo para saber qué existe; abre el archivo SOLO en la línea que necesites (`grep -n "function nombre" renderer/lib/<archivo>`).
Ejemplos de uso reales: los largos más recientes en `renderer/scenes/medida/` (p. ej. `largo-42-01.mjs`, cabecera con reparto y helpers).

## ambient.mjs (13 KB) — VIDA DE FONDO: elementos que se mueven todo el rato en cada lugar (coches que pasan, pájaros, peces,

- `ambientBack` (ctx, lugar, t, hora)
- `ambientFront` (ctx, lugar, t, hora)
- `livelyBg` (ctx, t, cols) — Fondo liso con vida: rayos que giran desde el centro, destellos y confeti que cae.
- `lifeOverlay` (ctx, t, dark) — Capa de vida genérica para escenas que se mueven poco por dentro (periódico, tele, personas, textos...): motas de luz que flotan y un brillo que respira. Discr…

## brightbg.mjs (2 KB) — Fondo luminoso común del estilo nuevo: degradado suave + formas pastel que flotan + trama de puntos.

- `INK` = '#1c1a2b'
- `BG_CONTEXT` = objeto — Contexto del plano: si el vídeo tiene un lugar (salón, calle, dormitorio...), las escenas de "objeto" (reloj, calendario, documento, móvil...) se dibujan sobre…
- `brightBg` (ctx, t, tone = 'crema')

## cine.mjs (19 KB) — LENGUAJE «CINE» para los planos en horizontal de los vídeos largos (export «ancho» de las escenas a medida).

- `LOOK` = objeto — ---------------- Luz y color ---------------- tint: multiplica (da el color de la hora); key: luz principal (color, x, y, radio, fuerza); sat: cuánto se apagan…
- `inicio` () — Antes de dibujar: contornos finos y tintados
- `acabado` (ctx, look = 'atardecer') — Al final del plano (en coordenadas de pantalla): color de la hora, luz principal, colores apagados, viñeta
- `camara` (ctx, a, z0 = 1, z1 = 1.06, fx = WW / 2, fy = WH / 2, dx = 0, dy = 0) — ---------------- Cámara ---------------- Acercamiento suave con un leve balanceo de cámara en mano. Hace ctx.save(): cerrar con ctx.restore()
- `fondo` (ctx, a, set, o = {}, { blur = 0, zoom = 1, fx = WW / 2, fy = WH / 2, oscuro = 0 } = {}) — ---------------- Fondo ---------------- Dibuja un decorado (nombre de SET o función propia (ctx,t,o)=>info) nítido o desenfocado; zoom > 1 lo acerca hacia (fx,…
- `actor` (ctx, a, who, x, gy, esc = 1, mood = 'neutral', o = {}) — ---------------- Personajes ---------------- Personaje de pie con los pies en (x, gy), con sombreado de volumen (luz de un lado, sombra del otro, pies más oscu…
- `busto` (ctx, a, who, x, y, esc = 1, mood = 'neutral', o = {}) — Busto grande (primeros planos): la cabeza en (x, y). esc 1 ≈ cabeza de 170 px de radio
- `primerTermino` (ctx, a, who, x, y, esc = 1.4, blur = 14) — Silueta borrosa en primer término (alguien de espaldas tapando un lado): da profundidad al plano
- `etiqueta` (ctx, a, txt, x = 110, y = 150, { size = 30, color = '#f6dcb4', k = null, align = 'left' } = {}) — Rótulo pequeño de letras espaciadas (como un subtítulo de documental), arriba a la izquierda por defecto
- `pastilla` (ctx, a, txt, x, y, { size = 40, k = null, color = '#ffe6c2' } = {}) — Pastilla oscura con borde dorado y una cifra o palabra (p. ej. «7 MIN», «$3,000,000») anclada a algo del plano
- `cifra` (ctx, a, txt, x, y, { size = 150, color = '#ffe6c2', k = null, glowCol = '#ffb27a' } = {}) — Cifra grande con brillo (para planos de dato)
- `bocadillo` (ctx, a, txt, x, y, { tx = null, ty = null, size = 40, p0 = 0.1, max = 620 } = {}) — Bocadillo de diálogo blanco con cola hacia (tx,ty); aparece con un pequeño salto
- `confeti` (ctx, a, n = 60) — Confeti cayendo
- `panel` (ctx, x, y, w, h, r = 28) — Panel de cristal oscuro (móvil, ficha, gráfico) centrado en (x,y)
- `haz` (ctx, x1, y1, x2, y2, ancho = 300, col = 'rgba(255,226,180,0.22)') — Haz de luz (ventana, linterna, foco) de (x1,y1) abriéndose hacia (x2,y2)
- `motas` (ctx, a, n = 26, col = '#ffe2b8', seed = 1) — Motas de polvo / bokeh flotando en la luz
- `plano` = objeto
- `{glow, people, sm, clamp, maleza}` reexporta

## corto.mjs (8 KB) — AYUDAS para escenas a medida VERTICALES (Shorts, 1080×1920) con el estilo nuevo (gente.mjs + escenario.mjs + SET).

- `W` = 1080
- `H` = 1920
- `INK` = '#1b1530'
- `V` = objeto
- `clamp` (v, a = 0, b = 1)
- `sm` (k)
- `lerp` (a, b, k)
- `fase` (a)
- `ph` (a, f0, f1)
- `hs` (i)
- `fondo` (ctx, a, set, o = {}, { cx = 960, zoom = 1, blur = 0 } = {}) — Un decorado horizontal de SET llenando la pantalla vertical (se amplía ×1.78 y se encuadra en cx, en coordenadas 1920). Devuelve gy (suelo) en coordenadas de p…
- `D` (K, ctx, a, p, x, gy, esc, o = {})
- `cielo` (ctx, c1, c2, y0 = 0, y1 = H)
- `ln` (ctx, pts, col = INK, w = 6)
- `circ` (ctx, x, y, r, fill, lw = 6, stroke = INK)
- `caja` (ctx, x, y, w, h, r, fill, lw = 6)
- `estrellas` (ctx, a, n = 120, y1 = 900, seed = 1)
- `titular` (ctx, a, txt, x, y, { size = 120, col = '#ffffff', p0 = 0, rot = 0, max = W - 80 } = {}) — Titular grande (Anton, borde grueso) que entra con rebote
- `sello` (ctx, a, txt, x, y, { p0 = 0.3, col = '#ff3b4e', size = 96, rot = -0.14 } = {}) — Sello que cae y se estampa
- `tacha` (ctx, a, x, y, r, p0 = 0.5) — Cruz roja que se dibuja sobre algo
- `peli` (ctx, a, dibujar) — Marco de película (sepia, perforaciones laterales en vertical)
- `temblor` (ctx, a, fuerza, dibujar) — Temblor de pantalla (envolver el dibujo)
- `anillos` (ctx, a, x, y, { n = 3, r1 = 600, col = 'rgba(255,255,255,0.8)', lw = 10, vel = 0.8 } = {}) — Onda expansiva / anillos de sonido
- `onda` (ctx, a, x, y, w, h, { amp = 1, col = '#4dff88', pico = null, lw = 6, vel = 6 } = {}) — Forma de onda de sonido animada (osciloscopio)
- `gotas` (ctx, a, x0, x1, y0, y1, n = 20, col = '#5ec8ff', vel = 400) — Gota / partículas de agua cayendo
- `flecha` (ctx, x0, y0, x1, y1, col = '#ffd93d', w = 26) — Flecha gruesa
- `arbol` (ctx, x, gy, s = 1, { ang = 0, pelado = false, col = '#3f7a45', tronco = '#7a4f2e', quemado = 0 } = {}) — Árbol de pie (o tumbado con ang) y pelado (sin copa)
- `{SET}` reexporta

## escenario.mjs (18 KB) — ESCENARIO: decorados, luz de cine, cámara y rótulos para escenas con varios personajes (gente.mjs).

- `luz` (ctx, a, { W = 1920, H = 1080, tono = 'interior', foco = null, r = null, vineta = 0.55 } = {}) — ---------- Luz de cine ---------- tono: 'noche' (azul-morado, foco cálido), 'atardecer' (naranja-lila), 'interior' (lámpara cálida), 'dia' (suave), 'tension' (…
- `camara` (ctx, a, dibujar, { de = 1, a: hasta = 1.15, foco = null, W = 1920, H = 1080, temblor = 0, f0 = 0, f1 = 1 } = {}) — ---------- Cámara ---------- Acerca/aleja y desplaza suavemente durante el plano. dibujar(ctx) pinta la escena entera en coordenadas normales. camara(ctx, a, (…
- `desenfocado` (ctx, px, dibujar) — Algo desenfocado (primer plano o fondo lejano): desenfocado(ctx, 8, () => K.dibuja(...))
- `hombro` (ctx, a, p, { W = 1920, H = 1080, lado = -1, esc = null, blur = 5 } = {}) — Plano "por encima del hombro": un personaje enorme, de espaldas y desenfocado en una esquina de abajo. Dibujarlo AL FINAL (encima de todo). lado -1 = esquina i…
- `pasillo` (ctx, a, { W = 1920, H = 1080, hora = 'dia' } = {}) — ---------- Decorados (fondo completo) ---------- Pasillo de instituto en perspectiva con taquillas de colores a los lados.
- `calle` (ctx, a, { W = 1920, H = 1080, hora = 'dia', suelo = 0.78, coche = false } = {}) — Calle de barrio: casas con valla blanca, farola, árboles. hora: dia | atardecer | noche (ventanas encendidas)
- `ciudad` (ctx, a, { W = 1920, H = 1080, hora = 'atardecer', suelo = 1 } = {}) — Ciudad: rascacielos con ventanas encendidas y depósitos de agua en las azoteas.
- `interior` (ctx, a, { W = 1920, H = 1080, tipo: tp = 'oficina', hora = 'dia', suelo = 0.8, texto = null } = {}) — Interior genérico con pared, suelo de tablas, ventana y lámpara. tipo: 'aula' (pizarra y pupitres), 'dormitorio' (cama y póster), 'restaurante' (cortinas rojas…
- `puerta` (ctx, a, { W = 1920, H = 1080, x = null, ancho = null, col = '#e2d6c2', abre = 1, pared = '#2a1d2e' } = {}) — Puerta iluminada en una pared oscura (encuadre estrecho dentro del plano: alguien aparece en la puerta). Devuelve el rectángulo de la puerta {x, y, w, h, gy} p…
- `contador` (ctx, a, txt, x, y, { icono = 'reloj', size = 40, col = '#1b1530', p0 = 0 } = {}) — ---------- Rótulos y contadores en pantalla ---------- Pastilla con icono: icono 'reloj' (⏱ 3:00), 'loop' (LOOP 12), 'rec' (● REC 02:43 AM, parpadea), 'dinero'…
- `rotulo` (ctx, a, txt, x, y, { size = 34, col = '#ffffff', fondo = 'rgba(20,12,30,0.8)', p0 = 0 } = {}) — Rótulo con el nombre de un personaje (debajo o encima de él). Útil en pantallas partidas: 'YOU' / 'THE BOSS'
- `fila` (ctx, a, personas, { x0 = 200, x1 = 1720, gy = 900, esc = 1, nombres = [], poses = [], moods = [], paso = 0.08, f0 = 0.05, mira = 0 } = {}) — Fila de personajes presentados uno a uno (entran de un saltito) con su nombre debajo. personas: [p, ...] de K.reparto; nombres: ['YOU', 'MOM', ...]; poses/mood…
- `ESCENARIO` = objeto

## fx.mjs (5 KB) — Efectos de "acabado" compartidos por todas las escenas: viñeta, grano,

- `grain` (ctx, frame, amount = 0.045)
- `vignette` (ctx, strength = 0.75)
- `topShade` (ctx, a = 0.55) — Degradado oscuro arriba para que los subtítulos se lean siempre.
- `makeBokeh` (r, n, opts = {}) — Luces desenfocadas (bokeh) a partir de una lista generada en setup.
- `drawBokeh` (ctx, list, t, opts = {})
- `makeStreaks` (r, n, yMin, yMax) — Estelas de luz horizontales (coche en movimiento).
- `drawStreaks` (ctx, list, t, dir = -1)
- `makeRain` (r, n = 160)
- `drawRain` (ctx, list, t)
- `drawFog` (ctx, t, y0, y1, color = '#8a96b8', alpha = 0.12) — Niebla: bandas de radiales grandes que se desplazan.
- `makeDust` (r, n = 60) — Partículas de polvo flotando en la luz.
- `drawDust` (ctx, list, t, color = '#ffd9a0', alpha = 0.5)

## gente.mjs (35 KB) — GENTE: reparto de monigotes «gorditos» (idea de estilo: cuerpo redondo y grande, brazos y piernas de palo,

- `tipo` (seed, o = {}) — Un personaje al azar (determinista con la semilla). o permite fijar rasgos: { pelo, sombrero, ropa, piel, ancho, ... }
- `reparto` (seed, n = 4, fijos = []) — n personajes distintos para un vídeo (variados a propósito: al menos un calvo, uno con sombrero, uno con pelo)
- `dibuja` (ctx, p, x, gy, esc = 1, o = {}) — Dibuja un monigote. o: { pose, mira (-1 izq, 0 frente, 1 der), mood, habla, t, alpha, escalaX (aplastar/estirar), objeto: (ctx, mx, my, s) => dibuja algo en la…
- `monigote` (ctx, a, p, x, gy, esc = 1, o = {}) — Versión cómoda para escenas: monigote(ctx, a, p, x, gy, esc, o) usa a.t
- `anda` (a, x0, x1, f0 = 0, f1 = 1, corre = false) — Moverse de x0 a x1 entre las fases f0 y f1 del plano (0..1). Devuelve { x, pose, mira }
- `globo` (ctx, a, txt, x, y, { tx = null, ty = null, size = 46, p0 = 0, max = 560, col = '#ffffff', grito = false } = {}) — Globo de diálogo que apunta a (tx, ty). Aparece en la fase p0.
- `multitud` (ctx, a, { n = 12, x0 = 0, x1 = 1080, gy = 1500, esc = 1, filas = 2, reaccion = 'mezcla', seed = 'gente', mood = null, mira = 0, habla = fal…) — Muchos monigotes a la vez (público, cola, ciudad...). reaccion: pose común o 'mezcla'. Los de atrás más pequeños y más claros.
- `apreton` (a, f0 = 0.2) — Acciones de dos: devuelven las poses listas para usar. apreton(a, f0) -> para dos personajes enfrentados: tienden la mano y la agitan
- `mareo` (ctx, a, cabeza, hr) — Estrellitas / mareo sobre la cabeza
- `simbolo` (ctx, a, cabeza, hr, s = '!', p0 = 0) — Símbolo sobre la cabeza: '!' '?' '♥' '💤' (dibujado) que rebota
- `publico` (ctx, a, { x0 = 0, x1 = 1920, y0 = 500, y1 = 1080, filas = 5, seed = 'gradas', reaccion = 'mezcla', tam = 70, mood = null } = {}) — Público en gradas: filas apretadas de cabezas + hombros que llenan una zona (auditorio, estadio, subasta, junta). Las filas de atrás más pequeñas. reaccion: 'q…
- `cartel` (ctx, a, txt, x, y, { tipo: tp = 'madera', size = 60, rot = 0, p0 = 0, colgado = false } = {}) — Cartel / letrero con texto (madera colgada, señal de tráfico verde, sello rojo, papel). Aparece en p0 con un pequeño rebote.
- `etiqueta` (ctx, a, txt, x, y, { size = 44, rot = -0.15, col = '#fff6c2', cx = null, cy = null, p0 = 0 } = {}) — Etiqueta de precio con agujero y cordel (p. ej. '$33', '-$9.1B'). (cx, cy) = punto donde se ata el cordel.
- `paneles` (ctx, a, fns, { W = 1920, H = 1080, borde = 10, paso = 0.15 } = {}) — Pantalla partida: fns = [(ctx, {x, w, h, i}) => ...] cada una dibuja SU viñeta en coordenadas locales (0..w, 0..h). Las viñetas entran una tras otra (escalonad…
- `caraObjeto` (ctx, a, x, y, r, { mood = 'feliz', mira = 0, habla = false, cejas = true } = {}) — Cara en un objeto (un chip, una manzana, un edificio, una moneda...): los objetos también son personajes.
- `mesa` (ctx, x, gy, w, { alto = 180, mantel = '#f4efe6', col = '#8a5a35' } = {}) — Mesa vista de frente (cena, reunión, mostrador). Dibujar DESPUÉS de los personajes sentados detrás.
- `GENTE` = objeto

## impact.mjs (5 KB) — EFECTOS DE IMPACTO (estilo cómic): palabras "¡PUM!", líneas de velocidad, destellos, humo, chispas y temblor.

- `starBurst` (ctx, x, y, r, color, k = 1, spikes = 14)
- `comicGate` = objeto — Palabra de cómic que aparece de golpe con estrella detrás Interruptor: el motor apaga las palabras de cómic en los planos que pasan del límite por vídeo.
- `comicWord` (ctx, word, x, y, t, { size = 130, color } = {})
- `speedLines` (ctx, cx, cy, t, alpha = 0.6)
- `sparkles` (ctx, cx, cy, t, n = 10, radius = 260)
- `smoke` (ctx, cx, cy, t, n = 8, color = 'rgba(220,220,225,0.95)')
- `flash` (ctx, t, at = 0, dur = 0.18, color = '255,255,255')
- `shakeAt` (t, at, strength = 22, dur = 0.45) — Temblor de cámara tras un impacto (devuelve desplazamiento)
- `drawEffect` (ctx, efecto, t, { x = W / 2, y = 560 } = {}) — Efecto sobre cualquier escena: params.efecto = pum|boom|ay|zas|wow|crac|... | velocidad | brillo | humo | impacto

## lang.mjs (0 KB) — Idioma de los textos fijos que dibuja el motor (el del canal: timeline.lang). T('español', 'English').

- `LANG` = objeto — Idioma de los textos fijos que dibuja el motor (el del canal: timeline.lang). T('español', 'English').
- `T` (es, en)

## papel.mjs (69 KB) — PAPEL: estilo «recortable» de la prueba nueva (referencia de calidad: personajes bajitos de cabeza grande,

- `W` = 1080 — PAPEL: estilo «recortable» de la prueba nueva (referencia de calidad: personajes bajitos de cabeza grande, caras muy expresivas, sombras suaves, contorno fino …
- `H` = 1920 — PAPEL: estilo «recortable» de la prueba nueva (referencia de calidad: personajes bajitos de cabeza grande, caras muy expresivas, sombras suaves, contorno fino …
- `clamp` (v, a = 0, b = 1)
- `lerp` (a, b, k)
- `ease` (k)
- `back` (k)
- `ph` (t, a, b)
- `tono` (hex, k)
- `REPARTO` = objeto — ---------------- PERSONAJES ----------------
- `personaje` (ctx, t, sp, x, y, s, pose = {}) — pose: { manoI:[x,y], manoD:[x,y] (relativas a los pies, sin escalar), mood, boca, habla, mira:[dx,dy], incl, salto, aplasta }
- `capa` (ctx, cam, prof, fn) — ---------------- ESCENARIO: laboratorio con capas ---------------- cam: { z, fx, fy } zoom y punto de foco; cada capa se desplaza según su profundidad (paralaj…
- `SUELO` = 1420
- `laboratorio` (ctx, t, cam, opt = {})
- `mesaLab` (ctx, x, y, w, comba = 0) — mesa de laboratorio delante (se dobla con comba)
- `cuchara` (ctx, t, x, y, s = 1, rot = 0) — cuchara con materia de estrella (brillo azul, chispas)
- `rotulo` (ctx, t0, t, txt, x, y, size = 120, col = '#ffffff') — Rótulo grande con contorno grueso y rebote
- `{rr, volumen, elipse, hash}` reexporta — ================= DECORADOS Y OBJETOS (todos con capas de profundidad) =================
- `suelo` (ctx, cam, tipo = 'baldosa') — Suelo genérico en perspectiva: baldosas, madera, cemento, hierba
- `pared` (ctx, t, cam, c1, c2, zocalo, deco) — Pared interior con paneles y zócalo; deco() dibuja encima en la misma capa
- `lamparas` (ctx, cam, xs = [300, 780], col = '#3f6b5c', luz = 'rgba(255,240,190,0.33)')
- `pantalla` (ctx, t, x, y, w, h, dibuja) — Pantalla grande colgada (infografías). dibuja(ctx, x, y, w, h) en coordenadas de la pantalla
- `texto` (ctx, txt, x, y, size, col = '#fff', align = 'center', font = 'Anton')
- `celda` (ctx, t, cam, opt = {}) — ---- Celda de comisaría (pared de bloques, ventanuco con barrotes, banco, gotas en la pared)
- `barrotes` (ctx, cam, abierta = 0) — Barrotes delante (capa más cercana)
- `salaLab` (ctx, t, cam, deco) — ---- Laboratorio sin pizarra de la estrella (para otras historias): pared + estanterías + reloj
- `consulta` (ctx, t, cam, deco) — ---- Consulta médica (pared verde menta, cartel de vista, camilla, monitor)
- `bascula` (ctx, t, x, y, cifra, col = '#fff') — Báscula de columna con aguja y cifra
- `tienda` (ctx, t, cam, deco) — ---- Tienda de fish & chips (azulejos, mostrador, freidora que burbujea, menú)
- `mostrador` (ctx, x, y, w)
- `pescado` (ctx, x, y, s = 1) — Pescado rebozado + patatas en papel
- `exterior` (ctx, t, cam, opt = {}) — ---- Exterior: cielo (día/tormenta/noche), montañas, pinos, río opcional
- `pino` (ctx, x, y, s = 1, oscuro = false)
- `nube` (ctx, t, x, y, s = 1, opt = {}) — Nube de tormenta (puede seguir a alguien); enfado = cara de nube
- `rayo` (ctx, t, x1, y1, x2, y2, k = 1, seed = 1) — Rayo en zigzag entre dos puntos, con resplandor; k = intensidad 0..1
- `fogonazo` (ctx, k, col = '255,255,240') — Destello de pantalla completa (fogonazo)
- `torre` (ctx, x, y, s = 1) — Torre de vigilancia de incendios
- `caseta` (ctx, x, y, s = 1, texto2 = 'RANGER STATION') — Caseta de guardabosques
- `casa` (ctx, x, y, s = 1) — Casa con porche
- `camioneta` (ctx, t, x, y, s = 1, mueve = 0) — Camioneta pick-up de guardabosques
- `oso` (ctx, t, x, y, s = 1, opt = {}) — Oso (pardo, de pie o a cuatro patas), con pez opcional en la boca
- `pez` (ctx, t, x, y, s = 1)
- `cana` (ctx, t, hx, hy, len = 420, ang = -0.9) — Caña de pescar con sedal desde la mano
- `rama` (ctx, x, y, ang, len = 300) — Rama
- `espacio` (ctx, t, cam) — ---- Espacio
- `estrellaN` (ctx, t, x, y, r)
- `sol` (ctx, t, x, y, r)
- `ciudad` (ctx, t, x, y, w, s = 1) — Silueta de ciudad (rascacielos con ventanas)
- `corteTierra` (ctx, t, x, y, R, k, dibujaObjeto) — Corte de la Tierra (capas) con algo bajando por el centro a profundidad k
- `grua` (ctx, t, x, y, s = 1, dobla = 0, cableY = 300) — Grúa intentando levantar algo (brazo + cable + gancho); dobla = 0..1 cuánto se dobla
- `signo` (ctx, t, t0, x, y, txt = '!', col = '#ffd93d') — Signo de exclamación / interrogación sobre una cabeza
- `impacto` (ctx, t, x, y, k, r = 120, col = '#ffffff') — Líneas de movimiento/impacto alrededor de un punto
- `paso` (t, t0, t1, x0, x1, vel = 9) — ---------------- ACCIÓN: andar, puertas, vasos, objetos que caen ---------------- paso(t, t0, t1, x0, x1): posición y fase de andar entre dos instantes (fase n…
- `alcance` (t, t0, t1, a, b) — alcance(t, t0, dur, desde, hasta): mano que va a coger algo y vuelve (0→1→0 si vuelve)
- `puerta` (ctx, x, y, w, h, abre = 0, col = '#8a5a36', cartel) — puerta con marco que se abre (abre 0..1), bisagra a la izquierda
- `vaso` (ctx, x, y, s = 1, nivel = 0.8, col = '#7fc8ff', rot = 0) — vaso con líquido (nivel 0..1), centrado en la base
- `silla` (ctx, x, y, s = 1, col = '#b0473a') — silla vista de frente; el personaje se sienta encima con pose.sentado
- `salpica` (ctx, x, y, k, col = '#7fc8ff', n = 9, r = 160) — salpicón (k 0..1) para líquidos o caídas
- `cae` (t, t0, y0, yS, dur = 0.5) — caída con rebote: devuelve y para un objeto soltado en t0 desde y0 hasta el suelo yS

## papel2.mjs (32 KB) — PAPEL 2: decorados y objetos nuevos del estilo papel (Guerra de los emús, ketchup medicinal, torre Eiffel, gamba mantis).

- `campo` (ctx, t, cam, opt = {}) — ---------- GUERRA DE LOS EMÚS ---------- Campo de trigo australiano (cielo, colinas ocres, valla, trigo que se mece)
- `emu` (ctx, t, x, y, s = 1, opt = {}) — Emú: x,y = pies; dir 1 mira a la derecha; corre = fase de carrera (null parado); picotea 0..1; susto 0..1
- `ametralladora` (ctx, t, x, y, s = 1, ang = 0, fuego = 0, dir = 1) — Ametralladora antigua sobre trípode; ang = inclinación; fuego 0..1 (fogonazo)
- `casquillos` (ctx, t, x, y, on) — Casquillos que saltan
- `polvo` (ctx, t, x, y, on, n = 5) — Polvo de balas en el suelo
- `camion` (ctx, t, x, y, s = 1, bote = 0) — Camión militar con caja descubierta
- `consultaAntigua` (ctx, t, cam, deco) — ---------- KETCHUP MEDICINAL (1834) ---------- Consulta antigua: papel pintado de rayas, estantería de frascos, título enmarcado, ventana
- `escritorio` (ctx, x, y, w = 520) — Escritorio de madera antiguo
- `ketchup` (ctx, x, y, s = 1, rot = 0, nivel = 0.8) — Bote de ketchup antiguo (botella de cristal con etiqueta); nivel 0..1
- `frascoPildoras` (ctx, x, y, s = 1, rot = 0, etiqueta = 'TOMATO PILLS', abierto = false) — Frasco de píldoras con etiqueta; abierto = sin tapa
- `pildora` (ctx, x, y, s = 1, rot = 0)
- `tomate` (ctx, x, y, s = 1, rot = 0)
- `periodico` (ctx, x, y, s, titular, sub = '', rot = 0) — Periódico / cartel antiguo
- `patatas` (ctx, x, y, s = 1) — Patatas fritas en cucurucho
- `torreEiffel` (ctx, x, y, s = 1, col = '#6b5a4a') — ---------- TORRE EIFFEL (París, 1925) ----------
- `salonHotel` (ctx, t, cam, deco) — Salón de hotel lujoso: papel pintado, molduras doradas, lámpara de araña, ventanal con la torre
- `mesita` (ctx, x, y, w = 300) — Mesita redonda con mantel
- `fajo` (ctx, x, y, s = 1, rot = 0) — Fajo de billetes / maleta de dinero
- `maletin` (ctx, x, y, s = 1, abre = 0, dinero = true)
- `calleParis` (ctx, t, cam, opt = {}) — Calle de París de noche / estación: farolas y adoquines
- `tren` (ctx, t, x, y, s = 1, humo = 1) — Tren de vapor (sale a la derecha con k 0..1)
- `salaAcuario` (ctx, t, cam, deco) — ---------- GAMBA MANTIS (acuario) ---------- Sala de acuario: pared azul oscura con luz ondulante; el tanque se dibuja aparte
- `tanque` (ctx, t, x, y, w, h, dentro, grieta = 0, grietaX = 0, grietaY = 0) — Tanque: x,y = centro de la base; w,h; grieta 0..1; temblor
- `grietas` (ctx, x, y, k, n = 9, r = 220)
- `mantis` (ctx, t, x, y, s = 1, opt = {}) — Gamba mantis: x,y = centro; dir; golpe 0..1 (extiende el puño); ojos que giran
- `cavitacion` (ctx, x, y, k, r = 90) — Burbuja de cavitación que colapsa con destello (k 0..1)
- `cangrejo` (ctx, t, x, y, s = 1, roto = 0) — Cangrejo (se rompe con roto 0..1)
- `bocadillo` (ctx, t, t0, x, y, txt, size = 60) — Bocadillo de diálogo pequeño encima de una cabeza (para onomatopeyas cortas)

## papel3.mjs (23 KB) — Accesorios y fondos PAPEL — tanda "qué pasaría si" + supervivencia (agua, Sol, caída, balsa)

- `cielo` (ctx, cam, c1, c2, prof = 0.3) — ---------- CIELO / MAR ----------
- `mar` (ctx, t, cam, { horizonte = 900, cielo: cs = ['#7cc4ef', '#d9f0fa'], seco = 0, noche = false, tormenta = false } = {}) — Mar abierto: nivel = altura del horizonte (world y); seco 0..1 = el agua desaparece
- `olasDelante` (ctx, t, cam, y = SUELO - 40, col = '#2a80c4') — Olas en primer plano (pantalla, por delante de una balsa)
- `barco` (ctx, t, x, y, s = 1, rot = 0) — ---------- AGUA ---------- Barco de carga: x,y = quilla; rot
- `botella` (ctx, x, y, s = 1, nivel = 1, rot = 0) — Botella de agua (nivel 0..1)
- `planta` (ctx, t, x, y, s = 1, seca = 0) — Planta en maceta; seca 0..1
- `grifo` (ctx, t, x, y, s = 1, gota = 0) — Grifo que no echa agua (gota opcional)
- `fosa` (ctx, t, x, y, s = 1, k = 0) — Corte de fosa oceánica con Everest dentro (k 0..1 = aparece el Everest)
- `tierra` (ctx, t, x, y, r, luz = 1) — ---------- ESPACIO ----------
- `luna` (ctx, x, y, r, luz = 1)
- `termometro` (ctx, x, y, h, k, col = '#e8503a') — Termómetro: k 0..1 nivel de mercurio
- `fumarola` (ctx, t, x, y, s = 1) — Chimenea hidrotermal con gusanos tubo
- `gusanoTubo` (ctx, t, x, y, s = 1, i = 0)
- `avion` (ctx, t, x, y, s = 1, rot = 0, roto = 0) — ---------- AVIÓN / CAÍDA ----------
- `explosion` (ctx, x, y, k, r = 220) — Explosión de dibujo (k 0..1)
- `fuselaje` (ctx, t, x, y, s = 1, rot = 0, dentro) — Trozo de fuselaje (tubo roto) visto de lado; dentro: fn para dibujar a alguien
- `carrito` (ctx, x, y, s = 1, rot = 0)
- `monteNevado` (ctx, t, cam, { noche = false } = {}) — Monte nevado con árboles
- `hospital` (ctx, t, cam) — Habitación de hospital
- `camilla` (ctx, x, y, w = 560)
- `yeso` (ctx, x, y, w, h, rot = 0) — Escayola (pierna/brazo enyesado) — se dibuja encima
- `balsa` (ctx, t, x, y, s = 1, rot = 0) — ---------- BALSA ----------
- `gaviota` (ctx, t, x, y, s = 1, dir = 1)
- `tiburon` (ctx, t, x, y, s = 1, dir = 1, boca = 0)
- `jarra` (ctx, x, y, s = 1, rot = 0) — Jarra de agua (la del náufrago)
- `anzuelo` (ctx, x, y, s = 1, rot = 0) — Anzuelo hecho con un clavo
- `barca` (ctx, t, x, y, s = 1, dir = 1) — Barca de pesca
- `hoguera` (ctx, t, x, y, s = 1) — Hoguera (para la escena de "tú" escuchando la historia)
- `contador` (ctx, x, y, n, s = 1) — Contador de días grande (tarjeta)

## papel_ancho.mjs (38 KB) — PAPEL ANCHO: el estilo papel (personajes con volumen y contorno fino) para escenas a medida HORIZONTALES (1920×1080).

- `{personaje, rotulo, texto, rr, volumen, elipse, hash, tono, lerp, ease, back, ph, clamp, pino}` reexporta
- `AW` = 1920
- `AH` = 1080
- `GY` = 940
- `U` (a)
- `F` (a, f0, f1) — fase relativa a la duración del plano
- `cam` (a, z0 = 1, z1 = 1.06, fx = AW / 2, fy = AH / 2, temblor = 0) — ---------- cámara: z (zoom), fx/fy (foco), temblor; prof = profundidad de la capa (paralaje) ----------
- `capa` (ctx, c, prof, fn)
- `P` (ctx, t, sp, x, y, s, pose = {}) — ---------- personajes (personaje de papel + barba, ceja marcada, pieles, casco) ---------- sp extra: barba (color o true), cejaN (ceja de neandertal), pieles (…
- `cieloG` (ctx, c, c1, c2, opt = {}) — ---------- cielos, suelo, nieve, luz ----------
- `montes` (ctx, c, col = '#c8d4e4', nieve = '#f4f8fc', y0 = 700, prof = 0.3, seed = 0)
- `bosque` (ctx, c, n = 18, y = 800, prof = 0.55, oscuro = true, seed = 3, nevado = true)
- `sueloG` (ctx, c, c1 = '#f4f8fc', c2 = '#d6e0ee', y = GY - 60)
- `nevada` (ctx, t, k = 1, viento = 1) — nieve que cae (pantalla); k = intensidad, viento = desplazamiento lateral
- `rachas` (ctx, t, k = 1) — rachas de viento (líneas blancas)
- `luzFuego` (ctx, t, x, y, r = 700, k = 1) — luz cálida de hoguera + viñeta oscura (noche)
- `vineta` (ctx, k = 0.5, col = '0,0,0')
- `tinte` (ctx, col, alpha)
- `fogon` (ctx, k, col = '255,255,255')
- `vaho` (ctx, t, x, y, dir = 1, k = 1) — vaho al respirar
- `humo` (ctx, t, x, y, s = 1, col = '#b8b4bc') — humo que sube
- `chispas` (ctx, t, x, y, n = 12) — chispas de hoguera
- `mareo` (ctx, t, x, y, r = 90) — estrellitas de golpe girando sobre una cabeza
- `papelFondo` (ctx, c1 = '#f3e6c8', c2 = '#e2cfa6') — ---------- tarjetas y paneles de dato ----------
- `tarjeta` (ctx, x, y, w, h, col = '#fbf6ea', rot = 0, chincheta = '#e8503a')
- `etiqueta` (ctx, t, t0, txt, x, y, size = 64, fondo = '#ffd93d', col = '#2a2230', rot = -0.03) — etiqueta con texto (cinta de papel)
- `flecha` (ctx, x0, y0, x1, y1, k = 1, col = '#e8503a', curva = -80, lw = 12) — flecha curva dibujándose
- `rodea` (ctx, x, y, rx, ry, k, col = '#e8503a') — círculo que se dibuja alrededor de algo
- `tachon` (ctx, x, y, w, k) — tachón en rojo (mito roto)
- `sello` (ctx, t, t0, txt, x, y, size = 120, col = '#d62f2f', rot = -0.18) — sello «MYTH» / «BUSTED»
- `lanza` (ang = -1.2, len = 520, punta = true) — ---------- prehistoria ---------- lanza: devuelve fn para sostieneI/D (ang en radianes; 0 = horizontal hacia la derecha)
- `fardo` (ctx, x, y, s = 1, col = '#9a6a3e') — piel (fardo de pieles)
- `fardoF` (s = 0.8)
- `choza` (ctx, t, x, y, s = 1, col = '#a07448', puerta = true) — choza de pieles con arcos de hueso (x,y = base centro)
- `asoma` (ctx, t, x, y, s, sp, k = 1, mira = [0.4, 0]) — niño asomando por la puerta de la choza (cara pequeña)
- `fuego` (ctx, t, x, y, s = 1, k = 1) — hoguera horizontal grande (troncos, llamas, brasas)
- `bisonte` (ctx, t, x, y, s = 1, o = {}) — bisonte (x,y = pies; dir 1 mira derecha; corre = fase o null; embiste 0..1 baja la cabeza)
- `ciervo` (ctx, t, x, y, s = 1, o = {}) — ciervo rojo
- `craneo` (ctx, x, y, s = 1, tipo = 'neandertal', col = '#efe6cc') — cráneo de perfil (tipo 'neandertal' alargado con ceja / 'moderno' redondo)
- `cerebro` (ctx, t, x, y, s = 1, col = '#f3a6b8') — cerebro (rosa, con circunvoluciones) — escala por volumen
- `hioides` (ctx, x, y, s = 1, col = '#efe6cc') — hioides (hueso en U)
- `adn` (ctx, t, x, y, w, h, o = {}) — ADN horizontal; resalta = [i0,i1] tramo de peldaños marcado
- `abedul` (ctx, t, x, y, s = 1) — árboles: abedul (corteza blanca) y álamo (alto y estrecho)
- `alamo` (ctx, t, x, y, s = 1)
- `corteza` (col = '#f4f1ea', rot = -0.4) — tira de corteza en la mano
- `aguja` (ctx, x, y, s = 1, rot = 0, brillo = 0) — aguja de hueso con ojo
- `carne` (rot = 0) — carne asada en tira
- `rayosX` (ctx, t, x, y, s = 1, k = 1) — rayos X de un cuerpo con fracturas (k = aparición de grietas)
- `cueva` (ctx, t, x, y, s = 1, roca = '#b49a7a') — cueva (boca) en una ladera; dentro oscuro
- `lupa` (ctx, x, y, s = 1, rot = 0.6) — lupa
- `microscopio` (ctx, x, y, s = 1) — microscopio
- `diente` (ctx, t, x, y, s = 1, dolor = 0) — diente (molar) con caries / absceso
- `medalla` (ctx, t, x, y, s = 1, txt = '') — medalla
- `barra` (ctx, x, y, w, h, k, c1 = '#5a6fd6', c2 = '#e8a040') — barra de porcentaje (dos colores)
- `mapa` (ctx, t, x, y, w, h, manchas, pin, k = 1, hielo = null) — mapa de papel con un pin (forma libre: lista de manchas [x,y,rx,ry])
- `bombilla` (ctx, t, x, y, s = 1, k = 1) — bombilla de idea
- `corazon` (ctx, x, y, s = 1, col = '#e8503a') — corazón
- `relojArena` (ctx, t, x, y, s = 1, k = 0.5) — reloj de arena

## parts.mjs (8 KB) — Piezas de dibujo reutilizables: ojos, manos, móvil, siluetas.

- `drawEyes` (ctx, cx, cy, size, { mood = 'calm', look = 0, lookY = 0, blink = 0, skin = P.skin, glow = 0 } = {}) — ---------- OJOS ---------- mood: calm | suspicious | wide | angry | sad look: -1..1 (izquierda/derecha), blink: 0..1 (1 = cerrado)
- `blinkAt` (t, seed = 0) — Parpadeo natural: devuelve 0..1 según el tiempo.
- `drawFinger` (ctx, x, y, w, h, angle, skin = P.skin) — ---------- MANOS + MÓVIL ----------
- `drawPhoneInHands` (ctx, cx, cy, { scale = 1, tilt = -0.04, drawScreen, screenGlow = P.ui, skin = P.skin } = {}) — Dibuja un móvil sujetado con las manos. `drawScreen(ctx, sx, sy, sw, sh)` pinta la pantalla.
- `drawFigure` (ctx, x, y, h, { color = '#020204', hood = false, rim = null, rimAlpha = 0.6 } = {}) — ---------- SILUETA HUMANA ---------- Silueta de pie (x = centro, y = pies, h = altura).
- `drawBust` (ctx, x, y, size, { color = '#030305', hood = false, rim = P.amber, rimAlpha = 0.7, eyes = 0 } = {}) — Busto (cabeza + hombros) a contraluz.
- `flicker` (t, seed = 0, bad = 0.5) — Luz parpadeante (fluorescente estropeado). Devuelve 0..1.

## persona.mjs (15 KB) — Persona del narrador / protagonista: distinta en cada vídeo (según su id) y la misma dentro del vídeo.

- `personaFor` (seed, override = {})
- `setLooks` (looks)
- `drawHairBack` (ctx, cx, cy, p) — Pelo de detrás (antes de dibujar la cabeza)
- `drawHairFront` (ctx, cx, cy, p) — Pelo de delante (después de la cabeza)
- `drawBeard` (ctx, cx, cy, p)
- `drawFaceDetails` (ctx, cx, cy, p)
- `drawExtras` (ctx, cx, cy, p)
- `drawHead` (ctx, cx, cy, who, { mood = 'neutral', t = 0, blinkSeed = 0, closed = false, neck = true } = {}) — Cabeza completa (pelo, cuello, cara, expresión). Centro de la cabeza en (cx, cy); cabeza de ~460x560 px. opts: { mood: neutral|happy|worried|shocked|angry|sad,…
- `personaWho` (seed, params = {}) — Persona según "who": "protagonista" (o vacío) = la misma del vídeo en todas las escenas; cualquier otro nombre ("madre", "medico", "hija") = otra persona fija …
- `drawFullBody` (ctx, x, y, s, who, opts = {}) — Cuerpo entero. (x, y) = centro de la cabeza; s = escala (1 = cabeza de 460 px). Mide ~2550*s de alto. opts: { mood, t, blinkSeed, arms: normal|none|up|cross, h…

## props.mjs (45 KB) — BIBLIOTECA DE PIEZAS (estilo luminoso con contorno). Cada pieza se dibuja con la base en (0, 0) y crece hacia

- `STYLE` = objeto — Contorno: los planos «cine» (vídeos largos) lo afinan y lo tiñen; los Shorts lo dejan como siempre
- `PROPS` = objeto
- `PROP_NAMES` = Object.keys(PROPS)
- `propName` (n)
- `PROP_ALIASES` = ALIAS
- `DRAW` = objeto — Ayudantes de dibujo (los usan también las acciones)

## sets.mjs (26 KB) — DECORADOS DETALLADOS para escenas a medida en horizontal (lienzo 1920×1080, export «ancho» de los archivos a medida).

- `WW` = 1920
- `WH` = 1080
- `grad` (ctx, c1, c2, y0 = 0, y1 = WH, x = 0, w = WW)
- `glow` (ctx, x, y, r, col, a = 0.5)
- `shade` (ctx, hora)
- `cam` (ctx, a, z0 = 1, z1 = 1.06, fx = WW / 2, fy = WH / 2, dx = 0) — Cámara: acercamiento suave hacia (fx,fy) durante el plano. Hace ctx.save(): cerrar con ctx.restore()
- `fig` (ctx, a, who, x, gy, esc = 1, mood = 'neutral', o = {}) — Personaje de pie con los pies en (x, gy). esc = 1 → unos 560 px de alto (plano medio-entero). Devuelve lo alto de la cabeza
- `close` (ctx, a, who, x, y, esc = 1, mood = 'neutral', o = {}) — Primer plano de cabeza/hombros a gran tamaño (para reacciones): lo pone dentro del decorado ya dibujado
- `{car, tree, plant, lamp, people, window_ as ventana, frame_ as cuadro}` reexporta
- `SET` = objeto
- `fg` = objeto — ---------------- PRIMER TÉRMINO (dibujar DESPUÉS de los personajes: da profundidad) ----------------

## sets_mundo.mjs (27 KB) — MÁS DECORADOS en horizontal (1920×1080) para el lenguaje «cine»: exteriores grandes, naturaleza y lugares técnicos.

- `maleza` (ctx, t, k = 0.6, gy = 960, seed = 1) — Plantas, grietas y suciedad encima de cualquier decorado (k 0..1). gy = línea del suelo
- `{maleza as _maleza}` reexporta

## subtitles.mjs (5 KB) — Subtítulos palabra por palabra, estilo "historias": arriba, centrados,

- `paginate` (ctx, words) — Agrupa las palabras en "páginas" de máx 2 líneas: por plano, luego por frase, y si no cabe, partiendo en mitades equilibradas (nunca queda una palabra suelta).
- `drawSubtitles` (ctx, pages, t)
- `drawWordSubtitles` (ctx, words, t, cast = {}) — Estilo "una palabra gigante" (sketches de comedia): la palabra que se dice, en mayúsculas, centrada, con borde negro grueso y un pequeño "pop" al aparecer. Las…

## toon.mjs (9 KB) — Personajes de dibujos animados (estilo plano, colores vivos) para los sketches de comedia.

- `SKINS` = objeto
- `normLook` (look = {})
- `mouthOpen` (t, talking, seed = 0) — Apertura de boca 0..1 mientras habla (aleteo natural con ruido).
- `drawToon` (ctx, x, y, s, lookIn, opts = {}) — Dibuja un busto centrado en (x, y) = centro de la cabeza. s = escala (1 ≈ cabeza de 300 px). opts: { mood: neutral|happy|angry|shocked|sad|smug|scared, talk: 0…

## util.mjs (3 KB) — Utilidades comunes: aleatoriedad determinista, easing, colores y formas.

- `W` = 1080
- `H` = 1920
- `PALETTE` = objeto
- `rng` (seed = 1) — RNG determinista (mulberry32) para que el mismo guion genere siempre el mismo vídeo.
- `hashStr` (s)
- `clamp` (v, a = 0, b = 1)
- `lerp` (a, b, t)
- `ease` = objeto
- `seg` (t, start, dur) — Progreso de una animación que empieza en `start` (s) y dura `dur` (s).
- `rr` (ctx, x, y, w, h, r)
- `radial` (ctx, x, y, r, color, alpha = 1)
- `linear` (ctx, x0, y0, x1, y1, stops)
- `rgba` (hex, a = 1) — '#rrggbb' + alpha -> 'rgba(...)'
- `mix` (hexA, hexB, t)
- `noise1` (x, seed = 0) — Ruido suave 1D (para parpadeos, temblores, luces).

## Decorados `SET` (sets.mjs + sets_mundo.mjs): `SET.nombre(ctx, t, opciones)`

- `calle` (ctx, t, { hora = 'dia', a = null, gente = 0, signs = ['CAFE', 'BOOKS', 'PIZZA', 'SHOES', 'DELI'] } = {}) — Calle de ciudad vista desde la acera de enfrente: tiendas con toldos y rótulos, pisos encima, acera, bordillo y calzada _(sets.mjs)_
- `avenida` (ctx, t, { hora = 'dia' } = {}) — Avenida en perspectiva (plano de situación): edificios a los lados que se pierden hacia el fondo _(sets.mjs)_
- `pasillo` (ctx, t, { a = null, gente = 0 } = {}) — Pasillo de instituto: taquillas a escala humana, puertas de aula, tablón, fluorescentes _(sets.mjs)_
- `aula` (ctx, t, { hora = 'dia' } = {}) — Aula: pizarra, ventanas, póster, reloj; pupitres por delante (usar fg.pupitres después de los personajes) _(sets.mjs)_
- `oficina` (ctx, t, { hora = 'dia' } = {}) — Oficina diáfana: ventanales con la ciudad, mesas con monitores, plantas, dispensador de agua _(sets.mjs)_
- `salon` (ctx, t, { hora = 'dia' } = {}) — Salón: sofá, estantería con libros, lámpara de pie, ventana con cortinas, cuadros, alfombra _(sets.mjs)_
- `dormitorio` (ctx, t, { hora = 'noche' } = {}) — Dormitorio: cama, mesilla con lámpara, pósteres, ventana _(sets.mjs)_
- `parque` (ctx, t, { hora = 'dia' } = {}) — Parque: árboles en tres capas, camino, banco, farola, estanque, edificios al fondo _(sets.mjs)_
- `metro` (ctx, t, { parpadeo = 0, vacio = true } = {}) — Vagón de metro por dentro: asientos al fondo, ventanas con luces del túnel pasando, barras, anuncios, luz amarilla _(sets.mjs)_
- `playa` (ctx, t, { hora = 'noche' } = {}) — Playa de noche/día: mar con oleaje, arena, luna o sol _(sets.mjs)_
- `despacho` (ctx, t, { hora = 'atardecer' } = {}) — Despacho: mesa grande con ordenador, ventanal con la ciudad, estantería, planta, diploma _(sets.mjs)_
- `cafeteria` (ctx, t, { hora = 'dia' } = {}) — Sala de descanso / cafetería de empresa: barra con cafetera, nevera, mesas redondas, ventanas, carteles _(sets.mjs)_
- `bano` (ctx, t) — Baño: espejo grande sobre el lavabo, azulejos, toalla _(sets.mjs)_
- `atico` (ctx, t) — Ático de lujo de noche: ventanal enorme con rascacielos iluminados, sofá blanco, lámpara de arco _(sets.mjs)_
- `noticias` (ctx, t) — Sala de redacción / plató de noticias: pantallas con titulares _(sets.mjs)_
- `plaza` (ctx, t, { hora = 'dia', luces = 1, ruina = 0, a = null } = {}) — Gran cruce de avenidas con pantallas gigantes (sin marcas): luces 0..1 apaga las pantallas _(sets_mundo.mjs)_
- `autopista` (ctx, t, { hora = 'dia', ruina = 0 } = {}) — Autopista en perspectiva con carriles, quitamiedos y farolas _(sets_mundo.mjs)_
- `control` (ctx, t, { alarma = 0, luces = 1 } = {}) — Sala de control de una central: pared de pantallas, consolas con botones, sillas vacías _(sets_mundo.mjs)_
- `anden` (ctx, t, { agua = 0, luces = 1, tren = true } = {}) — Andén de metro: pared de azulejos, nombre de estación, vías, tren con puertas abiertas; agua 0..1 sube desde las vías _(sets_mundo.mjs)_
- `cocina` (ctx, t, { hora = 'dia', nevera = false, oscuro = 0 } = {}) — Cocina: armarios, nevera (abierta opcional), encimera, ventana, mesa _(sets_mundo.mjs)_
- `bloques` (ctx, t, { hora = 'gris', ruina = 0.7 } = {}) — Bloques de pisos abandonados con un descampado (ciudad fantasma) _(sets_mundo.mjs)_
- `suburbio` (ctx, t, { hora = 'dia', ruina = 0 } = {}) — Urbanización de casas con jardín; ruina hunde los tejados y lo llena todo de plantas _(sets_mundo.mjs)_
- `puente` (ctx, t, { hora = 'dia', rust = 0, roto = 0 } = {}) — Río con un puente de acero; rust 0..1 lo oxida, roto 0..1 lo parte y lo hace caer _(sets_mundo.mjs)_
- `bosque` (ctx, t, { hora = 'dia', denso = 1 } = {}) — Bosque frondoso en capas con haces de luz entre los árboles _(sets_mundo.mjs)_
- `oceano` (ctx, t) — Bajo el mar: azul profundo, rayos de luz, burbujas _(sets_mundo.mjs)_
- `cielo` (ctx, t, { suelo = 'colinas' } = {}) — Cielo nocturno sin contaminación lumínica: vía láctea sobre un paisaje oscuro _(sets_mundo.mjs)_
- `espacio` (ctx, t) — Espacio profundo: estrellas y nebulosa _(sets_mundo.mjs)_
- `montes` (ctx, t, { hora = 'dia', caras = false, desgaste = 0 } = {}) — Montañas de granito con pinos (Black Hills); caras: un monumento de cuatro caras de piedra genéricas talladas en la roca _(sets_mundo.mjs)_
- `granja` (ctx, t, { hora = 'dia', valla = 0 } = {}) — Campos con valla y granero _(sets_mundo.mjs)_
- `monticulos` (ctx, t, { hora = 'dia' } = {}) — Montículos verdes donde hubo una ciudad, con un río que ha cambiado de curso _(sets_mundo.mjs)_
- `sabana` (ctx, t, { hora = 'noche' } = {}) — Sabana africana (de noche por defecto): hierba alta, acacias, colinas _(sets_mundo.mjs)_
- `rocas` (ctx, t, { hora = 'dia', marea = 0.3 } = {}) — Costa rocosa con charcas de marea; marea 0..1 sube el agua _(sets_mundo.mjs)_
- `marisma` (ctx, t, { hora = 'atardecer', agua = 0.3 } = {}) — Marisma con llanuras de barro, juncos y manglares _(sets_mundo.mjs)_
- `nieve` (ctx, t, { hora = 'noche' } = {}) — Paisaje nevado de invierno con casas con luz y pinos _(sets_mundo.mjs)_
- `marte` (ctx, t) — Superficie de Marte: desierto rojo, rocas, cielo polvoriento _(sets_mundo.mjs)_
- `observatorio` (ctx, t, { laser = 1 } = {}) — Observatorio: cúpula abierta al cielo nocturno con un telescopio que dispara un láser _(sets_mundo.mjs)_
- `arrecife` (ctx, t) — Arrecife de coral bajo el agua _(sets_mundo.mjs)_
