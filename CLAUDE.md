# WGYMADNSPORT — Archivos del gimnasio

## Reglas generales del dueño (regla permanente)

- **Identidad de marca en todo material de difusión.** Toda publicidad,
  flyer, tarjeta, estrategia de marketing y organización de eventos que
  se cree para el gimnasio debe estar totalmente alineada con la marca y
  el estilo visual de WGYMADNSPORT (ver la sección "Rutinas de
  entrenamiento" más abajo para la paleta e identidad de referencia, y
  las skills `wgymadnsport-plantillas` y `wgymadnsport-marketing` para
  piezas imprimibles y contenido de redes). No usar una identidad visual
  distinta a la ya aprobada.
- **Formatear transcripciones y textos extensos.** Cuando el usuario
  pegue una transcripción o un texto largo, convertirlo automáticamente
  a Markdown estructurado (títulos, listas, párrafos cortos) antes de
  trabajar con él, para ahorrar tokens de contexto.

### Tipografía de titulares: Rubik Distressed (regla permanente, desde 09/2026)

Desde septiembre de 2026, **Rubik Distressed** (Google Fonts, gratis) es la
tipografía oficial de titulares/headlines de WGYMADNSPORT — reemplaza a
Anton para títulos grandes (nombre de sección, frases motivacionales,
"HORARIOS", etc.). Mantiene el look de letra gruesa con borde
desgastado/pincel que el dueño aprobó.

- El archivo de la fuente vive en `assets/font-rubik-distressed.ttf`
  (descargado una vez de Google Fonts) — usarlo como fuente para generar
  el `@font-face` en base64 embebido, igual que se hace con Anton y
  Barlow Condensed en los carteles impresos existentes.
- **Sigue usándose en mayúsculas** (`text-transform:uppercase`) — en
  minúsculas pierde el efecto de letra rugosa/pincel.
- Anton se mantiene solo para textos numéricos grandes (horas, precios,
  cantidades) donde Rubik Distressed no calza tan bien; Barlow Condensed
  sigue siendo la fuente de cuerpo/etiquetas pequeñas.
- Paleta sin cambios: negro `#0A0A0B`/`#0D0D0F`, rojo `#E30613`, dorado
  `#D4AF37`, blanco.
- Ver `plantilla-post-horarios.html` como referencia de la plantilla ya
  actualizada a este estilo (fondo con textura sutil, franja de 4
  iconos de valores, franjas rojas de horario tipo pastilla, logo real
  grande arriba a la izquierda, bloque de contacto con ambos números).
- Al tocar otra pieza por otro motivo, aprovechar de migrarla a este
  estilo si es razonable — no hace falta salir a rehacer todo el sitio
  de una sola vez.

## Publicación en redes sociales vía Metricool (regla permanente)

La cuenta de Metricool del dueño (marca "Tienda WgymadnSport", brandId
`6700545`, zona horaria `America/Santiago`) tiene conectadas las tres
redes: **Instagram** (`wadnsport.tocopilla`, vía la página de Facebook
"Wadnsport Tocopilla Gimnasio"), **Facebook** (esa misma página) y
**TikTok** (`wadnsport.tocopil...`).

Siempre que se programe o publique una pieza de contenido (post, flyer,
aviso, video) para redes sociales del gimnasio, **publicarla en las
tres redes a la vez por defecto** (Instagram, Facebook y TikTok) usando
las herramientas de Metricool — no preguntar cada vez ni omitir TikTok
salvo que el usuario pida explícitamente lo contrario para esa pieza.
Adaptar el copy al tono de cada plataforma cuando haga falta, pero el
alcance (las tres redes) es siempre el mismo.

Antes de publicar contenido nuevo (no un ajuste de texto/hora a algo ya
creado), mostrarle al usuario una vista previa o el link del planificador
de Metricool y esperar su confirmación antes de dejarlo publicado — igual
que con cualquier acción visible públicamente.

**Idea diaria para redes (desde 26-12-2026, la dueña: "todos los días algo para las redes… si lo apruebo te digo sí y lo publicamos"):** tarea programada «Idea diaria redes WGYM», lunes a sábado a las 9:40 (Chile), en esta misma sesión. Propone una pieza por día (lun motivación · mar tip de musculación · mié tip de alimentación · jue dato curioso/mito · vie máquina o ejercicio · sáb comunidad), con imagen vertical 1080×1350 hecha SIEMPRE con `contenido/redes/plantilla-poster.html` (diseño aprobado por la dueña el 26-12-2026: «me encanta, guarda siempre ese diseño», copiado de su cartel «¿Ya te vas?»: logo oficial arriba, título Anton blanco con brillo rojo, cinta roja con bordes dorados en Rubik Distressed, ícono, 3 pasos numerados en dorado, cinta dorada y «DONDE HAY CALIDAD NO HAY COMPETENCIA», con los modelos de `maquinas-wgymadnsport/comun/` en rojo de fondo; se cambian solo los textos y el ícono; render con `node scripts/render-post.js`; con foto de fondo: `contenido/redes/plantilla-poster-foto.html` y las fotos que hace la dueña en ChatGPT en `contenido/redes/fondos/` (fondo-01 a 10 del 26-12-2026; 05-10 salieron de un collage y tienen menos resolución), cada día una distinta; letras iguales a su cartel «¿Ya te vas?» (26-12-2026, la dueña: "usa las mismas letras y todo de esta foto"): título Anton plateado con borde oscuro, cinta roja de bordes rotos con Anton blanco, pasos grandes en franjas oscuras inclinadas con borde dorado (Inter Black blanco 40 px, números Anton dorados 84 px, sin el cuadro negro chico que la dueña rechazó), cinta dorada con letra negra Inter Black y el lema en dorado; modelos a los lados con la cara despejada y el texto al centro), sin teléfonos, y hora 18:00 (hora pico de TikTok e Instagram según Metricool). **Nada se repite nunca** (la dueña: "no quiero se repita nada… todas diferentes siempre"): tema, tip, frase ni diseño; cada idea se revisa contra `contenido/redes/publicadas.md` y, al publicarla, se agrega ahí. Solo se publica en las 3 redes después de su «sí»; la imagen se sube en JPG a `contenido/redes/` de la rama de trabajo y Metricool la toma por su URL raw.

**Todo post va con música, y cada uno con una música distinta (02-01-2027, la dueña: "que quede como regla siempre con música todos los post… y diferentes"):** la imagen 1080×1350 se publica como reel de 12 s con `scripts/reel-post.sh <imagen.jpg> <salida.mp4> [semilla]` (fondo vertical difuminado + acercamiento suave). La música la hace `scripts/musica-post.py`: propia, sin canciones con derechos; la semilla (por defecto el nombre del archivo) elige estilo (house, trap, rock, hip hop, techno, reguetón), tempo, tonalidad, progresión y melodía. Anotar en `publicadas.md` el estilo que imprime y usar una semilla nueva si sale igual a uno reciente. En Metricool: Instagram y Facebook como `REEL`, TikTok como video. Las historias siguen como imagen.

### Números de contacto en toda publicación (regla permanente)

**Desde el 21-12-2026 (la dueña: "no coloques los teléfonos nunca, a no ser que te lo pida"): los avisos y posts para redes NO llevan los números de teléfono salvo que ella los pida para esa pieza.** Lo de abajo vale solo cuando ella pida los números.

El gimnasio usa **dos** números de contacto y ambos deben aparecer juntos
en todo post, flyer, cartel o pieza nueva que se cree para redes sociales
o para imprimir — nunca solo uno:

- **+56 9 9154 0156** — el que ya está en `index.html`, marcado ahí como
  "WhatsApp (solo WhatsApp)" y en el campo `telephone` del schema.org de
  la página.
- **+56 9 7519 6394** — el que ya usan `cartel-qr-whatsapp.html` y otras
  piezas impresas existentes.

**Única excepción, a pedido explícito de la dueña (10/2026):** el cartel
de pago (`cartel-pago-qr.html`/`.pdf`) y `pagar.html` llevan **solo el
WhatsApp de Sara (+56 9 7519 6394)**, en grande, porque los pagos y
comprobantes van a ella. No volver a poner los dos ahí.

## Planilla de socios (regla permanente)

`socios.json` (en la raíz del repo) es la **única planilla de socios** que
el dueño del gimnasio usa. La leen `tarjeta.html` (tarjeta virtual con QR
de ingreso) y todas las apps `entrenar-*.html` (rutinas de entrenamiento).

Sitio en vivo: https://encaladasara363-lang.github.io/wgymadnsport-archivos/

Siempre que el usuario pida **renovar, actualizar o cambiar la fecha de
vencimiento** de uno o varios socios (por ejemplo, pegando el JSON que
exporta el botón "Pasar la lista" de `control.html`, o el que copia el
botón "📋 Copiar" de la ficha de un solo socio — ver más abajo):

1. Editar `socios.json` fusionando los datos nuevos (nombre, apellido,
   plan, monto, fecha de vencimiento `fv`) con los existentes.
2. **Nunca escribir un RUT real en `socios.json` ni en ningún archivo que
   se publique en el sitio** (`tarjeta.html`, `entrenar-*.html`,
   `rutina-*.html`, `control.html`, `pantalla.html`). El campo `"rut"`
   siempre va como `"Sin Rut"`, aunque el dato que llegue (del botón
   "📋 Copiar", de "Pasar la lista" o de cualquier otro origen) traiga un
   RUT real — se descarta antes de guardar. Motivo: este repositorio es
   público y esos archivos se sirven tal cual en el sitio en vivo; en
   septiembre de 2026 se encontró que el RUT real de todos los socios
   estaba expuesto sin protección en 16 archivos y se limpió por completo
   (ver commit correspondiente). Si el dueño necesita llevar un registro
   de RUT para algún trámite, debe guardarlo aparte, fuera de este
   repositorio (papel, planilla privada, etc.), nunca en estos archivos.
3. Mantener el archivo ordenado alfabéticamente por apellido y sin
   duplicados.
4. Actualizar el campo `"actualizado"` con la fecha del día.
5. **Actualizar también `LISTA_BASE` en `control.html` Y `SOCIOS` en
   `pantalla.html`** (ver sección de abajo) — el usuario trabaja con LOS
   DOS aparatos (la compu de recepción con `control.html` y la tablet de
   la puerta con `pantalla.html`), así que TODO cambio de socios.json va
   siempre en los tres archivos juntos, nunca en uno solo.
6. **Publicar el cambio directamente en `main`** (además de guardarlo en
   cualquier rama de trabajo) para que quede reflejado en el link en vivo
   de arriba — el usuario espera que sus socios tengan acceso inmediato a
   su QR de ingreso y a sus rutinas, no un cambio pendiente de fusionar.
7. Confirmarle al usuario qué socios se agregaron, renovaron o cambiaron.

### `control.html` y `pantalla.html` — cómo se enteran de los cambios

La compu de recepción (`control.html`) y la tablet de la puerta
(`pantalla.html`) son DOS APARATOS FÍSICOS DISTINTOS, cada uno con su
propio navegador y su propio `localStorage` — nunca comparten
almacenamiento entre sí aunque abran la misma página. Por eso ningún
mecanismo del lado del cliente puede "avisarle" a uno lo que pasó en el
otro: la única forma de que los dos aparatos vean lo mismo es que cada
uno traiga su propia copia embebida y actualizada de la planilla, para
que se sincronice sola contra lo que está publicado en el sitio.

- `control.html` trae `const LISTA_BASE = [...]` + `const LISTA_VERSION`.
  Al abrirlo, compara `LISTA_VERSION` con la última que vio
  (`versionVista`, guardada en el `localStorage` de ESE equipo): si es
  más nueva, fusiona sola los cambios con la lista del mesón de esa
  compu (agrega socios nuevos, deja la fecha más adelantada de las dos)
  **sin borrar nada de lo que se cargó a mano ahí** — y avisa en pantalla
  cuántos socios agregó o actualizó.
- `pantalla.html` trae, por separado, `const SOCIOS = [...]` + `const
  SOCIOS_VERSION`, con el mismo mecanismo de fusión — independiente del
  de `control.html`, porque corre en otro aparato con otro
  `localStorage`.

**Por eso, cada vez que se edite `socios.json` (alta, renovación, cambio
de plan o de fecha), hay que regenerar LAS DOS copias — `LISTA_BASE` en
`control.html` y `SOCIOS` en `pantalla.html` — con los mismos datos,
subir `LISTA_VERSION` y `SOCIOS_VERSION`, y publicar los tres archivos
juntos en `main`.** Regenerar solo una de las dos deja al otro aparato
con la foto vieja: el socio nuevo o renovado aparece "Sin ficha de
socio" o "No está en la lista de socios" en ESE aparato, aunque
`socios.json` y el otro archivo estén perfectos.

Cómo regenerar cada copia:
- `LISTA_BASE` (control.html): recorrer `socios.json` en el mismo orden
  y armar cada línea como `{n:"...",a:"...",plan:"...",m:MONTO,v:"AAAA-MM-DD"}`
  (sin `rut`: `control.html` no maneja RUT). El campo `v` es la fecha ISO
  que sale de convertir el `fv` (serial tipo Excel) — no el serial mismo.
  Reemplazar todo el contenido entre `const LISTA_BASE = [` y `];`, y
  subir `LISTA_VERSION` a un número mayor (formato `AAAAMMDDNN`, ver el
  valor actual como ejemplo).
- `SOCIOS` (pantalla.html): mismo recorrido, pero cada línea como
  `{n:"...",a:"...",plan:"...",fv:SERIAL}` (con el `fv` serial tal cual,
  no la fecha ISO — `pantalla.html` convierte el serial internamente).
  Reemplazar el contenido entre `const SOCIOS = [` y `];`, y subir
  `SOCIOS_VERSION` al mismo número que `LISTA_VERSION` para no
  confundirse de cuál va con cuál.
- Validar que los dos arrays quedaron bien formados (por ejemplo
  cargándolos con Node: `eval()` del fragmento y contar cuántos socios
  trajo cada uno, comparando contra el total de `socios.json`) antes de
  publicar — un JSON/JS mal cerrado rompe toda la página para todos los
  que abran ese archivo.

Con esto, la próxima vez que el dueño abra o refresque `control.html` en
la compu Y `pantalla.html` en la tablet, cada uno se sincroniza solo con
lo publicado — no hace falta pedirle que cargue cada socio a mano en
ninguno de los dos aparatos.

Si el usuario manda el JSON que exporta el botón "📋 Copiar lista" de
`control.html` (la lista en vivo de la compu, con las fechas reales que
haya tocado directo ahí), tratarlo como la fuente de verdad para esa
fusión: comparar contra `socios.json` por nombre+apellido, aplicar a
`socios.json` cualquier `fv`/`plan`/`monto` que haya cambiado, y avisar
si aparece algún socio repetido (mismo nombre) en el export — eso es un
doble registro hecho sin querer en el mesón, no un socio nuevo: no
agregarlo solo, preguntar cuál de las dos fichas hay que borrar (esa
duplicación vive únicamente en el `localStorage` de esa compu, así que
el usuario tiene que borrar la fila de más él mismo con el ícono de
basurero de esa fila en `control.html` — no es algo que se arregle
editando los archivos).

### Renovar UN solo socio: el botón "📋 Copiar" de la ficha (regla permanente)

`control.html` tiene, dentro del cuadro "Editar ficha" de cada socio
(el que se abre con "Renovar / editar ficha"), un botón **"📋 Copiar"**
que copia SOLO esa ficha, ya en el formato exacto de `socios.json`:
```json
{ "n": "...", "a": "...", "rut": "...", "plan": "...", "monto": ..., "fv": ... }
```
Cuando el usuario pegue uno de estos objetos sueltos (no una lista con
`"socios": [...]`, sino un solo objeto `{n, a, rut, plan, monto, fv}`),
es exactamente lo mismo que pedir renovar/actualizar a esa persona: no
hace falta preguntarle la fecha ni nada más, el objeto ya trae todo
listo. Seguir el mismo proceso de siempre —
1. Buscar a ese socio en `socios.json` por nombre + apellido y
   actualizar `plan`/`monto`/`fv` con lo que llegó, dejando siempre el
   campo `"rut"` en `"Sin Rut"` (no se guarda RUT real en este archivo —
   ver regla permanente de arriba).
2. Regenerar `LISTA_BASE` (control.html) y `SOCIOS` (pantalla.html),
   subir versión, validar y publicar en `main`, igual que con
   cualquier otro cambio de `socios.json`.
3. Confirmarle a la usuaria el cambio (nombre, fecha nueva).

Esta es la forma preferida de avisar una renovación de UNA persona —
más simple que pegar la lista completa de "Pasar la lista" para un
solo cambio.

### Botón "Pagar mensualidad" en la tarjeta (desde 10/2026)

`tarjeta.html` muestra a cada socio "Tu mensualidad" con el precio de
su plan y un botón "Pagar mensualidad" con los datos de transferencia
(📋 Copiar datos + enviar comprobante por WhatsApp a Sara,
+56 9 7519 6394). Precios oficiales en `PRECIOS_PLANES` (Full Mensual
$33.000; 3 Veces por Semana, Funcionarios Públicos y Estudiante/Profesor
$28.000; Tercera Edad y Turno $23.000; Semanal $15.000; Pase Diario
$4.000); un plan que no esté ahí (ej. Plan Especial) usa el `monto` de
la ficha. Planes, precios y cuenta viven en **`pago-datos.js`** (un solo
lugar, lo leen `tarjeta.html` y `pagar.html`). `pagar.html` es la página
para clientes nuevos (eligen plan, escriben su nombre, Copiar datos,
WhatsApp); la abre el QR de `cartel-pago-qr.html`/`.pdf` (A4, fuentes
embebidas). **Si cambia un precio**: editar `pago-datos.js` y además
regenerar el cartel, que trae los precios impresos. La cuenta es la de la propia
dueña (Banco Falabella), publicada a propósito por ella para recibir
transferencias; la regla de "nunca escribir un RUT real" es para los
RUT de los socios, no para estos datos de cobro. El pago NO renueva
solo: la dueña registra la renovación en el mesón como siempre. Se
evaluó Mercado Pago (links de pago por plan) y se dejó para más
adelante; si se agrega, nunca poner claves/tokens en el repo, solo los
links públicos.

### Ingresos de hoy y MARCAR SALIDA (desde 10/2026)

**Mesón (`control.html`) y tablet (`pantalla.html`)** muestran el panel
completo **"Ingresos de hoy"** (`ingresos.js`), sin simplificar (pedido
explícito de la dueña, 10/2026): contadores **Ingresos / Personas /
Dentro ahora**, la lista de quienes siguen dentro con **MARCAR SALIDA**,
búsqueda, selector de fecha e historial del día (DENTRO / SALIDA
REGISTRADA, "Deshacer"), más el botón **"Marcar salida a todos"** para
cerrar el día o limpiar a quienes se fueron sin marcar. Desde 06-10-2026
el historial va en una "carpeta" (📁 Historial del día · ▼ Ver), cerrada
por defecto; cada equipo recuerda si quedó abierta
(`wgym_historial_abierto_v1`) y al buscar un nombre se abre sola. Desde
07-10-2026 la lista "Dentro del gimnasio" va del último que entró
(arriba) al primero. En la tablet,
MARCAR SALIDA pide la clave de administración una sola vez y la guarda en
ese equipo.

**Tarjeta virtual (`tarjeta.html`)**: muestra **solo** el contador verde
**"DENTRO AHORA"** (número de personas con ingreso hoy sin salida, que
`miIngreso` entrega como `dentroAhora`), nunca los contadores
Ingresos/Personas ni nombres de otros socios, más el botón **"Registrar
mi salida"** cuando el socio está dentro. Se refresca
mientras la tarjeta está a la vista (cada 30 s desde 05-10-2026, para no saturar la hoja; mientras carga muestra "Viendo cuánta gente hay…" y, si falla, "Reintentar"). Desde la casa (ícono o enlace de
siempre) el socio lo consulta sin registrar ingreso: ese es el objetivo,
ver cuándo el gym está más vacío.
- **"Ahora" del celular** cuenta solo ingresos sin salida de las últimas
  `VENTANA_DENTRO_H` (2) horas (05-10-2026: la tablet marcaba 7 y había 1; antes 3) — a quien olvidó marcar salida se le deja
  de contar. **Desde 11-10-2026 (la dueña: "las personas no se me salen en dos
  horas") mesón y tablet hacen lo mismo:** en `ingresos.js` (`salidaAuto`,
  `AUTO_SALIDA_MS`) quien no marcó salida sale solo de "Dentro" a las 2 h de su
  ingreso y el historial dice "SALIDA AUTOMÁTICA · HH:MM" (sin "Deshacer"). Es
  solo de pantalla: la hoja no se toca. Al cambiar `ingresos.js`, subir su `?v=`
  en `control.html` y `pantalla.html`.
- **"Elige tu horario"**: gráfico por hora y día con el promedio de
  personas, de `horarios.json` (solo promedios, sin nombres), generado con
  `scripts/generar-horarios.py` desde la hoja de ingresos descargada como
  CSV (el CSV no se sube: trae nombres). Regenerarlo cada tanto.
- **Cartel "TODO AL ALCANCE DE TU CELULAR"** (impreso por la dueña): su QR
  apunta a `prueba-tarjeta.html?ingreso=puerta`. Al publicar,
  `prueba-tarjeta.html` se reemplaza por un puente que redirige a
  `tarjeta.html` conservando `?ingreso=puerta` — no borrar ese archivo.

- **La fuente es la hoja de Google del check-in**, nunca un archivo del
  repo: el Apps Script (acciones `listarIngresos`, `registrarSalida`,
  `quitarSalida`, `miIngreso`, `ingresoTarjeta`, `salidaSocio`; código en
  `docs/apps-script/Ingresos.gs`)
  guarda la salida en las columnas E/F de la misma hoja de ingresos. La
  dueña lo instala siguiendo `docs/apps-script-ingresos-salidas.md`.
- Causa del problema original: la respuesta antigua del script trae solo
  los **últimos 20** ingresos; los demás nunca se borraron de la hoja.
- Mientras el script no tenga las acciones nuevas, las páginas siguen
  funcionando como antes (el panel guarda en el equipo lo que alcanzó a
  ver y desactiva MARCAR SALIDA con un aviso).
- Una salida cierra **todos** los ingresos abiertos de esa persona ese
  día.
- **Abrir la tarjeta no es ingresar (regla permanente):** el ingreso se
  registra SOLO cuando la tarjeta se abre con el QR de la puerta
  (`tarjeta.html?ingreso=puerta`, sticker en `qr-entrada-puerta.pdf`
  pegado sobre el QR antiguo del cartel "TARJETA VIRTUAL"). El socio
  hace lo mismo de siempre: escanea y escribe su nombre. Abierta por
  cualquier otro enlace solo consulta. La marca se borra de la dirección
  al cargar (un enlace guardado o compartido no registra). El QR antiguo
  del cartel abría `tarjeta.html` sin marca.
- **Botón "Registrar mi ingreso" en la tarjeta (03-10-2026, pedido de la
  dueña: la mayoría de los socios entra con su acceso directo, no con el
  QR):** abierta por cualquier vía, la tarjeta muestra este botón cuando
  el socio no está dentro; al llegar lo toca (mismo `ingresoTarjeta` con
  `forzar=1` que el QR de la puerta). Desde la casa no lo toca: abrir la
  tarjeta sigue sin registrar nada solo. Si está dentro hace más de 30
  min sin salida, aparece "Volví: registrar nuevo ingreso".
  **Desde 06-10-2026** (la dueña: "la gente se aburre esperando que cargue
  el botón y cree que ya está registrada") el botón aparece **al instante**
  (en `pintarCargando()`, sin esperar a la hoja) y el cuadro `#salidaCard`
  va **primero**, arriba de todo. Al registrarse se ve "✅ Tu ingreso está
  registrado (HH:MM)"; una lista atrasada de la hoja no vuelve a mostrar
  el botón durante 2 min (`ingresoHecho`).
- **Diseño de la tablet en la tarjeta (10-10-2026, pedido de la dueña: "ese
  diseño", mismo de `pantalla.html`, fondo oscuro):** `tarjeta-deportivo.css`
  va encima del CSS de `tarjeta.html` (solo apariencia): logo grande + franja
  roja/dorada, ficha del socio como el cuadro «Último ingreso» (degradado rojo
  con rayas doradas, borde verde/dorado/rojo según el estado), cuadros con
  borde dorado y títulos en Rubik Distressed amarillo, botones secundarios
  amarillos. Al cambiarlo, subir su `?v=` y `TARJETA_VERSION`.
- **Logo animado en la entrada (10-10-2026, pedido de la dueña):** en la
  pantalla donde se escribe el nombre, `#gateVideo` reproduce en bucle y sin
  sonido `assets/intro-tarjeta.mp4`/`.webm` (logo ADN Sport 3D) en vez del logo
  fijo; si no carga, vuelve `#gateLogoImg`. (Primero se puso como intro a
  pantalla completa y la dueña pidió moverla aquí.)
- **Entrada rápida (05-10-2026, la dueña: "sale Buscando... y se demora"):**
  la tarjeta guarda en el teléfono la lista de socios (`wgym_lista_socios_v1`,
  mismo dato público sin RUT) y el último nombre escrito
  (`wgym_ultimo_socio_v1`, aparece ya puesto). Busca primero ahí y abre al
  instante; la lista de la hoja llega por detrás y corrige fecha/plan.
- **Bienvenida a socios nuevos (05-10-2026, pedido de la dueña: "solo
  nuevos y solo una vez"):** al abrir su tarjeta, `revisarBienvenida()`
  consulta `asistenciaDesde` (75 días) y, si el socio tiene 2 días o menos
  con ingreso, muestra un saludo a pantalla completa ("¡Hola, NOMBRE!",
  3 pasos, lema, confeti rojo/dorado). Nunca a socios antiguos ni a pases
  diarios. El teléfono guarda en `wgym_bienvenida_v1` a quién ya revisó y
  no vuelve a consultar.
- **"🔥 Mis calorías del día" — SACADO de la tarjeta el 10-10-2026** (la dueña
  vende WGYMNUTRI aparte y no quiere que la tarjeta lo regale; `renderCalorias`
  ya no se llama y `#calCard` queda oculto; no volver a mostrarlo). Era un cuadro
  `#calCard` en la tarjeta (`renderCalorias()`). El socio elige sexo,
  edad, peso, estatura, actividad (×1,2 a ×1,9) y objetivo (bajar grasa /
  mantenerme / ganar músculo) y ve calorías, proteína, grasas y
  carbohidratos según la base técnica (Harris-Benedict corregida,
  déficit 250-500 kcal sin bajar del TMB, proteína 2,0 g/kg en déficit,
  2,0-2,2 para ganar, 1,2-2,0 para mantener, grasas ≥0,66 g/kg y ≤40 %).
  Para ganar músculo no se inventa un superávit: se muestra la mantención
  como base. Los datos son de salud: se guardan SOLO en el teléfono
  (`wgym_calorias_v1`), nunca en la hoja ni en el repo.
- **"🤖 Mi coach virtual" (07-10-2026, la dueña eligió la opción de preguntas
  para elegir, sin IA ni costo):** cuadro `#coachCard` en la tarjeta
  (`renderCoach()`, después de las calorías). Preguntas: ¿qué me toca hoy?
  (día de hoy en Chile según `weekday` de la rutina), ¿cómo hago un ejercicio?
  (foto/video, músculo, series, descanso y `tip` del JSON), 3 × 12, descanso,
  orden, progreso y dolor (siempre deriva al profesor/profesional). Lee
  `rutinas/<id>.json`; la rutina del socio sale de su clave de progreso en
  ese teléfono o la elige él (`wgym_coach_rutina_v1`). Si se agrega una
  rutina nueva al formato JSON, sumarla a `COACH_RUTINAS`.
  **"🔄 La máquina está ocupada" (07-10-2026):** propone hasta 4
  reemplazos sacados SOLO de ejercicios que ya están en alguna rutina del
  gimnasio (así existen las máquinas), con el mismo músculo principal
  (`COACH_GRUPOS`), primero los que comparten más músculos y usan otro
  equipo, sin repetir el mismo ejercicio con otro nombre. Se hacen las
  mismas series y repeticiones de la rutina.
  **Rutinas desde la tarjeta (07-10-2026, la dueña: "así mi gente no tiene
  que escanear su rutina a cada rato"):** se abren SOLO desde "📚 Ver todas
  las rutinas" (vista `rutinas`); el botón rojo "Abrir mi rutina" se sacó a
  pedido de ella ("no debería abrir nada").
  La lista muestra las rutinas y cada una abre su página al tocarla, guardando la elegida.
  Desde 07-10-2026 (la dueña) muestra solo las de mujer (7) o las de hombre (5)
  según el socio: 4.º campo "F"/"M" de `COACH_RUTINAS`. El sexo sale del
  PRIMER NOMBRE (`coachSexoNombre`: termina en "A" → mujer, si no → hombre,
  con las excepciones de `COACH_F`/`COACH_M`); solo los nombres de
  `COACH_DUDA` se preguntan una vez (`wgym_coach_sexo_v1`). Sin enlace para
  ver las del otro grupo (pedido de la dueña). Si llega un socio con nombre
  femenino que no termina en "A" (o al revés), sumarlo a la lista que toque.
- **Bloqueo por mensualidad vencida (07-10-2026, la dueña: "si se le vence
  la mensualidad se le bloquee y, si paga, yo se la activo del mesón"):**
  en la tarjeta, con el plan vencido el coach y "Ver todas las rutinas"
  muestran "🔒 Tus rutinas están bloqueadas" + "💳 Pagar mi mensualidad"
  (abre el cuadro de pago); al renovar en el mesón la tarjeta recibe la fecha
  nueva de la hoja (`actualizarTarjeta_` → `renderCoach`) y se desbloquea.
  En las rutinas (`motor-rutina.js`, `login()`) se consulta `socios.json` Y
  la hoja (`listarSocios`) y vale la fecha MÁS NUEVA: la renovación del mesón
  desbloquea al tiro y un socio cargado solo en el mesón también entra.
  Al cambiar el motor, subir `motor-rutina.js?v=` en las 12 páginas.
  **Tarjeta completa bloqueada (07-10-2026, la dueña: "los vencidos aún
  entran a su tarjeta virtual"):** con el plan vencido (`tarjetaBloqueada_`,
  pase diario vencido incluido) `unlockCardView` muestra solo `#bloqueoCard`
  ("🔒 Tarjeta bloqueada" + "💳 Pagar mi mensualidad"), la ficha
  (MEMBRESÍA VENCIDA) y el cuadro de pago: no registra ingreso (ni con el QR
  de la puerta), sin "en vivo", calorías, coach, evolución, bandas ni
  candados. Si la hoja trae otra fecha, `actualizarTarjeta_` vuelve a llamar
  a `unlockCardView` y la tarjeta se desbloquea (o bloquea) sola.
  **Nombre ya escrito (07-10-2026):** la tarjeta abre cada rutina con
  `?socio=Nombre Apellido`; `ponerNombre()` del motor lo pone en el casillero
  y lo borra de la dirección. Sin parámetro usa el último nombre que entró en
  ese teléfono (`wgym_rutina_nombre_v1`) o el de la tarjeta
  (`wgym_ultimo_socio_v1`). El socio solo toca "Ingresar a mi rutina".
- **🏆 Ranking del mes en la tarjeta (11-10-2026, la dueña: "pongámoslo en la tarjeta virtual
  de los socios"):** cuadro `#rankCard` (`renderRanking_`, oculto con tarjeta bloqueada y en
  pases diarios). Sin unirse muestra «Este mes llevas N días entrenando» (`asistenciaDesde`) y
  pide un APODO; unido muestra su lugar y el top 10 (solo apodo y días) con «Salir del
  ranking». Los puntos = días con ingreso en el mes, calculados por el Apps Script
  (`guardarReto` guarda mes, id al azar del teléfono, apodo y nombre en la hoja privada
  «Retos»; `listarRetos` cuenta los días con `diasDesde_` y entrega solo apodo + días, caché
  120 s). El teléfono recuerda su apodo e id en `wgym_ranking_v1`. **Versión 17 del Apps
  Script instalada por la dueña el 10-10-2026 a las 21:13** (misma implementación y enlace;
  INGRESOS.gs verificado idéntico al repo vía Drive; para volver atrás: lápiz → Versión 16).
  **Versión 18 (instalada por la dueña el 10-10-2026 a las 21:23, verificada idéntica al repo):** la planilla convertía el mes «2026-10» en fecha y el
  ranking salía vacío («Todavía nadie se une»); `mesDe_` lo lee como texto y se escribe con
  apóstrofo. Nunca guardar textos tipo «AAAA-MM» sin apóstrofo en la planilla.
  Con la Versión 17 quedaron filas repetidas de una misma persona («Sari» ×3). **Versión 19,
  instalada por la dueña el 10-10-2026 a las 21:31 y verificada idéntica al repo:** `guardarReto` actualiza la fila del mes por id O por
  nombre y `listarRetos` deja una sola entrada por persona (la fila más nueva).
  **Ranking en el mesón (11-10-2026, la dueña: "no veo en el mesón dónde está"; eligió con
  nombres):** panel «🏆 Ranking del mes» en `control.html` (antes de «Socios del gimnasio»),
  botón «Ver ranking del mes» → `rankingAdmin` (POST con `ADMIN_KEY` vía `llamarSocioApi_`)
  que entrega lugar, apodo, NOMBRE REAL y días de todos los unidos (`calcularRetos_` con
  nombre). Los nombres nunca salen por las acciones públicas. **Versión 20 instalada por la
  dueña el 10-10-2026 a las 21:45, verificada idéntica al repo** (volver atrás: Versión 19).
  **Solo planes mensuales desde el 08-12-2026 (la dueña: "que concursen solo los planes mensuales"):** `grupoRank_` devuelve "" para Turno y 3 veces por semana (igual que semanal y pase diario), así que no ven el cuadro; la tarjeta muestra solo filas con `g` mensual (o sin grupo) y el mesón una sola carpeta abierta «Planes mensuales». Lo de más abajo sobre los tres rankings por plan queda como historia.
  **🎡 Ruleta de desempate (17-11-2026, la dueña: dos socios van empatados y solo uno gana; eligió la ruleta):** `ruleta.html`
  (página aparte, botón «🎡 Ruleta de desempate» junto a «Ver ranking del mes» en `control.html`): la dueña escribe los nombres
  empatados (un nombre por línea; se guardan solo en ese equipo, `wgym_ruleta_nombres_v1`, nunca en el repo), «¡GIRAR!» gira
  7,5 s con tic-tac y frena al azar (`crypto.getRandomValues`), y sale «¡GANADOR!» con trofeo, fanfarria y confeti. Casilla
  opcional para sacar al ganador de la rueda e historial de giros en pantalla. Pensada para grabarla y subirla a redes.
  **Ranking por grupos (11-10-2026, la dueña: "los mensuales vienen casi todos los días, el
  turno solo 14 y el 3 veces por semana 12"; eligió tres rankings separados y dejar fuera
  semanal y pase diario):** `grupoRank_(plan)` en la tarjeta → `mensual` (Full, Funcionario,
  Estudiante, Tercera Edad, Especial…), `turno` o `tres`; Plan Semanal y Pase Diario no ven el
  cuadro. La tarjeta manda `g` en `guardarReto` (columna F «Grupo» de «Retos»; si el socio
  cambia de plan se vuelve a guardar sola) y muestra solo a los de su grupo. `listarRetos`
  entrega `g` por fila (hasta 30 por grupo) y `grupos:true`; el mesón muestra una tabla por
  grupo. Una fila sin grupo cuenta como mensual. **Un solo ranking desde el 13-10-2026 (la dueña: "quiero que aparezcan todos los planes en el celular de mis socios y yo solo ver qué plan corresponde a quién"):** la tarjeta muestra a todos juntos ordenados por días (top 15); el grupo se sigue guardando y **el mesón sigue con una tabla por grupo** (la dueña: "déjamelo separado para entregar el premio y no tener que contarlos"). Cada plan va en una carpeta cerrada (`.rank-carpeta`, «📁 … ▼ Ver») que muestra en el título al 🥇 del grupo, para que la lista no quede tan larga. **Versión 21 instalada por la dueña el
  11-10-2026 a las 2:27, verificada idéntica al repo vía Drive** (volver atrás: Versión 20).
  **Los inscritos siguen de un mes a otro (02-11-2026, la dueña: "que se reinicie mes a mes pero que sigan ahí todos los que ya se habían unido"; el 01-11 el ranking quedó casi vacío y no alcanzó a ver la ganadora de octubre: Laura Vera, 27 días):** Versión 30 del Apps Script: `calcularRetos_` cuenta solo los días del mes, pero incluye a todos los que alguna vez se unieron (fila más nueva por persona; «(salió)» no aparece). En el mesón, «📅 Ver ranking del mes pasado» (`rankingAdmin` con `mes=AAAA-MM`). Pendiente que la dueña la instale (volver atrás: Versión 29).
- **Actualización automática de la tarjeta (06-10-2026, la dueña: socios
  con "la app antigua" que no se registraban):** `tarjeta.html` trae
  `TARJETA_VERSION` y compara con `tarjeta-version.txt` al volver a estar a
  la vista; si el archivo es mayor, se recarga sola. **Cada vez que se
  cambie `tarjeta.html`, subir los dos números juntos (formato
  AAAAMMDDNN).** Además `unlockCardView` registra el ingreso y pinta el
  "en vivo" primero, y cada cuadro extra va en `seguro_()` para que una
  falla de un cuadro nunca impida registrarse.
- **Una sola consulta para el "en vivo" (06-10-2026):** la tarjeta ya no
  llama a `miIngreso`: con `listarIngresos` calcula ella misma el estado
  del socio (`estadoDesdeFilas_`, misma lógica que `estadoPersona_` del
  Apps Script) y el contador "Ahora". La mitad de consultas a la hoja.
- **"Poner en mi pantalla de inicio" (03-10-2026):** la tarjeta muestra
  este botón (cuadro `#instCard`, función `pintarInstalar()`) mientras
  no esté instalada. En Android/Chrome abre la ventana "Instalar" del
  teléfono (`beforeinstallprompt`, gracias a `sw-tarjeta.js`, un service
  worker mínimo con alcance `./tarjeta` que NO guarda caché: no
  agregarle caché sin pensarlo, porque dejaría a los socios con
  versiones viejas). En iPhone muestra los 3 toques de Compartir →
  Agregar a inicio (Apple no permite instalar por código); dentro de
  Instagram/Facebook/TikTok explica cómo abrirla en el navegador.
- **Cada visita cuenta (desde 03-10-2026, pedido de la dueña: hay socios
  que vienen 2 o 3 veces al día y necesita ver cada ingreso):** cada
  escaneo del QR de la puerta (y cada "Registrar ingreso" del mesón) es
  una visita nueva, aunque el socio no haya marcado su salida: el
  ingreso anterior que quedó abierto se cierra solo con origen
  "nueva visita". Solo un escaneo repetido antes de
  `MIN_NUEVA_VISITA_` (30) minutos desde su último ingreso no se duplica.
  En mesón y tablet, cada fila del historial dice qué ingreso del día es
  ("ingreso 2 de 3") y la lista "Dentro" muestra "· N ingresos".
- **Pase diario (03-10-2026, pedido de la dueña: "no saber quiénes
  son"):** cuadro "🎟 Pase diario" en el mesón (nombre y apellido →
  POST `registrarIngreso` con `venc:"PASE DIARIO"`, el script ya
  instalado lo guarda en la columna D). El panel (`ingresos.js`,
  `esPase()`) muestra la etiqueta dorada PASE DIARIO en vez de la nota
  de ficha, y el resumen "Pases diarios: N" con nombres y horas del día
  elegido, en mesón y tablet. El cobro se sigue anotando en la Caja
  (artifact "Caja WGYM", https://claude.ai/artifact/DgNKVW8XfuTFcnrtJCgQJq,
  creado de cero el 07-10-2026 con botón "Pase diario"; la Caja antigua se
  eliminó a pedido de la dueña). **Caja (27-10-2026, la dueña):** se sacó «Venta de productos» de Anotar (la tienda lleva esas ventas; lo anotado antes sigue sumando); los planes se ven todos como botones con su precio (sin lista desplegable). Se probó «📷 Escanear plan» con códigos 209… y `codigos-planes.html`, y se SACÓ el mismo día (la dueña: "es mejor anotarlo directo de mi celular"); no volver a ponerlo. Lo anotado en el celular aparece en el computador (base de datos de la Caja). No pedir ni guardar teléfonos ahí:
  `listarIngresos` es público.
  **Acceso todo el día (03-10-2026):** el mismo botón además guarda a la
  persona como socio (`guardarSocio`, hoja "Socios") con plan "Pase
  Diario", $4.000 y vencimiento HOY, salvo que ya sea socio con plan
  vigente (su ficha no se toca; solo se registra el ingreso y se avisa).
  Así abre su tarjeta, escanea el QR o toca "Registrar mi ingreso" y
  entra y sale todo el día (la tarjeta manda `venc:"PASE DIARIO"`).
  Mesón, tablet y tarjeta muestran "Pase diario · válido solo por hoy";
  al día siguiente, "Pase diario vencido". El resumen del panel cuenta
  una persona por pase ("· N ingresos"). Estas fichas caen solas con la
  regla de borrar a quien lleve 3 meses vencido.
- **Pruebas:** `prueba-*.html` (de `scripts/generar-pruebas-ingresos.js`)
  mandan `prueba=1` y todo queda en la hoja "Pruebas ingresos", nunca en
  la hoja real (no alteran pantallas ni estadísticas). Borrarlas al
  terminar las pruebas.
- **"Guardar" de la ficha sin esperar (06-10-2026, la dueña: "se demora
  la vida"):** en `control.html` la ficha se guarda al instante en el
  equipo y se cierra; `encolarGuardado()` envía `guardarSocio` a la hoja
  por detrás (cola `wgym_pendientes_guardar_v1`, reintento cada 30 s,
  aviso abajo a la derecha "⏳ Guardando…" / "✅ Guardado en el sitio" /
  "⚠️ … Reintentar"). Al recargar, lo pendiente se vuelve a aplicar sobre
  la lista del sitio y se reenvía: ningún cambio se pierde.
  **Una ficha incompleta ya no tranca la cola (19-10-2026, la dueña no podía guardar a NOCLE CHANDRA: «4 cambios…
  (faltan datos)»):** la cola reintentaba siempre la primera ficha y la hoja la rechazaba por falta de apellido, así que
  las de atrás nunca llegaban. Ahora `enviarPendientes` saca de la cola toda ficha sin nombre o sin apellido (y la que
  la hoja responda «faltan datos»), sigue con las demás y avisa al final cuál hay que abrir con el lápiz y completar.
  **Nombres siempre en MAYÚSCULAS (12-10-2026, la dueña: "lo edito pero no cambia a
  mayúscula"):** si al editar una ficha el nombre es el mismo pero estaba en minúsculas, se
  guarda en mayúsculas; el pendiente lleva `renAnt` y `enviarPendientes` primero borra en la
  hoja la fila antigua (`borrarSocio`) y después guarda la nueva, para que no quede repetida.
- **Menos consultas y tablet sin "0 socios" (06-10-2026, la tablet decía
  "Lista del sitio · 0 socios"):** mesón y tablet consultan ingresos cada
  6 s (antes 4), bandas y candados cada 15 s (antes 4) y la tablet la
  lista de socios cada 60 s (antes 10). La tablet guarda la última lista
  buena (`wgym_lista_tablet_v1`), arranca con ella sin esperar a la hoja y
  espera hasta 25 s por la lista nueva.
- **Caché de 15 s en `listarIngresos` (Versión 11 del Apps Script,
  06-10-2026, la tarjeta tardaba ~15 s en mostrar el "en vivo"):**
  `docs/apps-script/Ingresos.gs` guarda la lista del día en
  `CacheService` 15 s y `conCandado_` la borra después de cualquier
  escritura. La tarjeta muestra al instante el último número visto
  (`wgym_ultimo_ahora_v1`, si tiene menos de 15 min) mientras llega el
  nuevo. **Instalado por la dueña el 06-10-2026 a las 9:32 como
  Versión 11** (misma implementación y enlace; para volver atrás:
  lápiz → Versión 10).
- **Respaldo del mesón:** en "¿No alcanzó a escanear?", al buscar a un
  socio aparece **"Registrar ingreso"** (POST `registrarIngreso` con
  `ADMIN_KEY`; misma regla de visita nueva de 30 minutos).
- **Permisos:** marcar o deshacer la salida de otra persona es solo de
  recepción (POST con `ADMIN_KEY`). El socio marca la suya desde su
  tarjeta. Hasta el 03-10-2026 exigía el código privado que recibió su
  teléfono al registrar el ingreso (columna G, nunca se publica); como
  muchos Android escanean en un navegador y abren la tarjeta en otro, a
  pedido de la dueña el script nuevo (`salidaLibre:true` en
  `miIngreso`) ya no lo exige: basta el nombre, igual que para entrar, y
  la salida queda con origen "tarjeta sin codigo". La tarjeta muestra el
  botón solo si el script responde `salidaLibre`. **Instalado por la
  dueña el 03-10-2026 a las 20:41 como Versión 9** (misma implementación
  y enlace; INGRESOS.gs verificado idéntico al del repo vía Drive). Para
  volver atrás: Implementar → Administrar implementaciones → lápiz →
  Versión 8.
- Un equipo recién abierto muestra lo que trae la hoja; la copia del
  equipo solo se usa sin conexión o con el script antiguo.
- **Respaldo semanal (04-10-2026):** `docs/apps-script/Respaldos.gs`
  (archivo aparte del mismo proyecto de Apps Script; no requiere
  reimplementar) copia la planilla completa cada sábado a las 23:00 en la
  carpeta "Respaldos WGYMADNSPORT" del Drive de la dueña y le manda un
  correo con el enlace. Se activa una vez ejecutando
  `instalarRespaldoSemanal`. Solo copia: nunca borra ni modifica. Los
  respaldos traen nombres de socios: no subirlos al repo.

### `mediciones.json` — mediciones de composición corporal, nunca con nombre real (regla permanente)

`mediciones.json` (en la raíz del repo) guarda el historial de peso, %
de grasa e IMC de los socios que se miden (medición gratis, plus del
gimnasio). Lo lee `tarjeta.html` para mostrar "Tu evolución física" en
la tarjeta virtual de cada socio medido.

**Este archivo es público** (se sirve igual que `socios.json` en el
sitio en vivo), así que en septiembre de 2026 se encontró expuesto el
peso, % de grasa e IMC reales de 21 socios junto a su nombre completo —
datos de salud, más sensibles todavía que el RUT. Se corrigió así, sin
romper la función de "evolución física" para nadie:

- Cada socio medido tiene un campo **`"medId"`** en su registro de
  `socios.json` (un código random de 8 caracteres, ej. `"b72be41d"`).
  `mediciones.json` identifica a cada socio **solo por ese `id`**, nunca
  por `"n"`/`"a"` (nombre/apellido) — esos dos campos no deben volver a
  aparecer en `mediciones.json` bajo ninguna circunstancia.
- `tarjeta.html` arma su tabla de socios en vivo desde `socios.json` (ver
  el `fetch("socios.json...")` que reconstruye `sociosTbody`); ahí cada
  `<tr>` lleva un atributo `data-medid` cuando el socio tiene `medId`. La
  función `socioMedido()` matchea por ese atributo contra el `id` de
  `mediciones.json` — nunca por nombre.
- `control-fisico.html` (la herramienta de la báscula, en la compu de
  recepción) sigue buscando y guardando por nombre en su `localStorage`
  local — eso no cambia, ese dato nunca sale de ese equipo.

### Servicio de mediciones y PIN opcional (desde 10/2026)

Desde fines de 09/2026 las mediciones nuevas ya no pasan por Claude:
`control-fisico.html` las guarda directo en el servicio de la dueña
(`MEDICIONES_URL`, `...chatgpt.site/api/mediciones`) con la clave de
mediciones (`localStorage` `wgym_clave_mediciones_v1`), y
`tarjeta.html` las lee de ahí (más el archivo antiguo
`mediciones.json`). El código de ese servicio NO está en este
repositorio: los cambios los aplica la dueña.

- **PIN opcional por socio:** `tarjeta.html` ofrece "Proteger mis
  mediciones con PIN" y `control-fisico.html` tiene "Quitar PIN de este
  socio". Solo se activa cuando el servicio responde
  `pinSoportado:true`; mientras no, todo funciona como antes. Lo que
  el servicio debe implementar está en
  `docs/servicio-mediciones-pin.md`. La dueña ve cualquier tarjeta sin
  PIN gracias a su clave de mediciones guardada en sus equipos.
  Desde 06-10-2026 la tarjeta también trae **"🔓 Quitar PIN"** (bajo
  "Tus mediciones están protegidas con PIN" y en el cuadro bloqueado):
  en los equipos con la clave guardada basta confirmar; en otro celular
  pide la clave de recepción (el servicio solo acepta `DELETE` con ella).
- **Clave de mediciones en `control-fisico.html` (06-10-2026):** se pide con
  un cuadro propio (`pedirClaveMed_()`, sin mayúscula automática ni
  corrector; el `prompt()` del iPhone ponía mayúscula y la clave quedaba
  mal y se volvía a pedir a cada rato). Solo se guarda cuando el servicio
  la acepta; si la rechaza, el cuadro siguiente lo avisa.
- **Números de la báscula (12-10-2026, la dueña: "no me quiere mandar las mediciones"; había escrito
  % grasa «454» y estatura «1,59»):** los casilleros de `control-fisico.html` son de texto con
  `inputmode="decimal"` (aceptan coma o punto). Antes de enviar, `numMed_` revisa rangos (edad 5-110,
  peso 20-300, grasa 3-70, IMC 10-80, estatura 100-230 cm): si falta la coma y dividiendo por 10 calza,
  la corrige sola en pantalla (454 → 45,4); la estatura en metros pasa a cm (1,59 → 159); si no calza,
  dice qué casillero revisar en vez de mandar datos que el servicio rechaza.
- **Fecha de la medición y ↩ Deshacer (22-10-2026, la dueña borró sin querer la medición del 24-09 de Danae
  Neculpan):** `control-fisico.html` trae el casillero `#inFecha` (por defecto hoy, no acepta fechas futuras) para volver
  a cargar una medición antigua con su fecha; al guardar una fecha que estaba borrada, sale de la lista de borradas del
  equipo. Al borrar una medición aparece «↩ Deshacer», que devuelve sus datos al formulario para guardarla de nuevo.
  **Enlace de recuperación:** `control-fisico.html?restaurar=1&socio=…&fecha=…&sexo=…&edad=…&est=…&peso=…&grasa=…&imc=…`
  abre al socio con todo escrito (`restaurarDesdeEnlace_`, se borra de la dirección al cargar); la dueña solo toca
  Guardar. Los datos van solo en el enlace que se le manda por el chat, nunca en el archivo. Las mediciones antiguas
  se sacan del historial de git de `mediciones.json` (antes del commit 055e044) buscando el `medId` del socio.
  El servicio sigue listando la fecha recuperada en `fechasEliminadas`; por eso `leerMediciones_` ignora las fechas
  borradas que el servicio sí trae en sus registros y agrega al historial del equipo las que le falten (caso Danae:
  la tarjeta mostraba el 24-09 y Control Físico lo escondía).
- **`mediciones.json` (público) quedó vacío el 02-10-2026**: la dueña
  subió las 32 mediciones antiguas al servicio (confirmadas) y se
  vació el archivo. No volver a escribir mediciones ahí; el historial
  de git todavía conserva las versiones antiguas.

### El botón "📋 Copiar esta medición" — de a un socio por vez (regla permanente, desde 09/2026)

`control-fisico.html` copia **una sola medición a la vez** (la que se
acaba de guardar con "Guardar registro"), nunca un lote con todos los
socios medidos. Antes existía un botón "📋 Copiar mediciones" que
exportaba TODOS los socios medidos juntos y, para cualquiera sin
`medId` todavía, le generaba uno random en cada click — como el botón
no recuerda qué le mandó a Claude en la vuelta anterior, la MISMA
persona terminaba con un `medId` distinto cada vez que se apretaba el
botón antes de que ese `medId` se publicara en `socios.json`. Eso
causó mediciones cruzadas entre socias reales (ej. Valentina Hernandez
viendo en su celular los datos de Ximena Farfan). El botón de a uno
elimina el problema: cada texto copiado corresponde a un solo evento
de guardado, así que nunca hay ambigüedad de a quién pertenece.

El texto que copia el botón trae, antes del JSON, una primera línea
**"Socio: NOMBRE APELLIDO"** — es una ayuda para que Claude sepa a
quién pegarle el `medId` sin tener que preguntar, pero **nunca** se
traslada esa línea ni el nombre a `mediciones.json`: se usa solo para
identificar al socio al fusionar, y se descarta antes de guardar.

**Al fusionar un "📋 Copiar esta medición" nuevo (con su línea "Socio: ..."):**
1. Leer el nombre de la primera línea para saber a quién corresponde.
2. El JSON trae un solo socio con un solo registro y ya viene con
   `"id"` — pegarlo tal cual en `mediciones.json`, fusionando por `id`
   (agregando el registro nuevo al array `registros` de ese `id` si ya
   existía, o creando la entrada si es la primera medición de esa
   persona).
3. Si ese `id` **no existe todavía** en ningún socio de `socios.json`,
   buscar al socio nombrado en la línea "Socio: ..." por nombre +
   apellido y agregarle el campo `"medId"` con ese mismo código — sin
   este paso, `tarjeta.html` no va a poder mostrarle su evolución.
4. Publicar `mediciones.json` y `socios.json` juntos en `main`, igual
   que cualquier otro cambio de socios.
5. **Nunca** agregar `"n"`/`"a"` (nombre/apellido) a `mediciones.json`,
   sea cual sea el origen del dato — ni la línea "Socio: ..." del
   propio botón, ni pedido directo del dueño de "poner el nombre para
   que sea más fácil". El nombre real vive solo en
   `socios.json`/`tarjeta.html`.
6. Si alguna vez llega un JSON del formato viejo (un lote con varios
   socios y sin línea "Socio: ..."), tratarlo con la misma cautela de
   siempre: cada `id` sin nombre asociado es una identidad que hay que
   confirmar con el dueño antes de enlazarla en `socios.json` — nunca
   asumirla por descarte ni por parecido de edad/estatura.

### Borrar solo de la planilla a quien lleve 1 mes o más vencido (regla permanente, desde 02-12-2026; antes 3 meses)

Cada vez que se edite `socios.json` por cualquier motivo (renovación,
socio nuevo, corrección), aprovechar esa misma pasada para revisar la
fecha de vencimiento (`fv`) de TODOS los socios: a cualquiera cuya
fecha ya haya pasado hace **1 mes o más** contado desde hoy (la dueña, 02-12-2026: "durante un mes, no tres meses como antes"), sacarlo
de `socios.json` directamente, sin preguntar antes.

- El corte es por meses calendario, no por 90 días fijos: si hoy es
  11 de septiembre, el corte es el 11 de agosto — vencido antes de esa
  fecha se borra, vencido después se queda (aunque ya esté vencido).
- Es SOLO borrar, no una alerta ni un archivo aparte: la persona sale
  de `socios.json`, de `LISTA_BASE` y de `SOCIOS` en la misma tanda,
  como cualquier otro cambio de la planilla.
- Siempre avisar en la confirmación quién se borró por esta regla (
  nombre, apellido y hace cuánto estaba vencido) — nunca borrar en
  silencio, para que la usuaria pueda decir "no, a ese no, todavía me
  va a pagar" si corresponde.
- Si nadie cumple el mes, no hace falta decir nada al respecto.
- **La lista real del mesón y la tablet es la hoja «Socios» de la planilla** (ya no hay `LISTA_BASE`/`SOCIOS` en
  `control.html`/`pantalla.html`): Claude no puede borrar filas ahí, así que además de limpiar `socios.json` hay que
  decirle a la dueña que toque **«🧹 Borrar vencidos +1 mes (N)»** en el mesón (`control.html`, arriba junto a «Nuevo
  socio», 02-12-2026, la dueña: "qué enredado" ordenar la hoja): `limpiarVencidos_` borra de la hoja, uno por uno con
  `borrarSocio`, a todo socio con fecha anterior al corte (`corteVencidos_`, mismo día del mes anterior); aparece solo si hay alguno.

### Avisos por Gmail sobre vencidos (regla permanente)

Cuando el aviso al dueño del gimnasio sea por Gmail (correo) sobre
socios vencidos, el correo lleva **solo** a los que vencieron **en la
última semana** (los 7 días corridos hasta hoy) — nadie vencido de
antes, nadie por vencer todavía. Se listan **ordenados alfabéticamente
por nombre** (cambio pedido por la dueña el 04-10-2026; antes era por
apellido), y cada línea lleva **solo NOMBRE Y APELLIDO EN
MAYÚSCULAS — nada de fecha de vencimiento ni ningún otro dato** (ni
"venció el...", ni plan, ni monto). Sin agregar socios que no cumplan
ese corte.

Este correo sale solo cada domingo a las 11:55 (rutina "Vencidos de la
semana WGYM", con `scripts/vencidos-semana.py` sobre la planilla de
Google; sin pases diarios), queda en la etiqueta "Vencidos WGYM" de
Gmail y otra rutina lo manda a la papelera cada lunes a las 19:55.

**Correo diario "vencen hoy y mañana" (desde 07-10-2026, pedido de la dueña
para cobrar a tiempo):** rutina "Vencen hoy y mañana WGYM (diario)", cada día
a las 7:45 (Chile; el gym abre a las 8:00), con `scripts/vencen-pronto.py` sobre la planilla de
Google. Mismo formato: solo NOMBRE APELLIDO en mayúsculas, por nombre, sin
pases diarios, en dos grupos (HOY / MAÑANA). Si no hay nadie, no se manda.
Los correos de más de 2 días se van a la papelera solos.

**Borrar los correos y respaldos antiguos sin preguntar (28-12-2026, la dueña: "borra siempre los antiguos sin preguntarme"):** la limpieza de las tareas programadas (vencen hoy y mañana, vencidos, respaldos, resumen de la tienda) se hace siempre sin consultarle. Si la sesión pide permiso para mandar a la papelera, esa aprobación es de la dueña: no se vuelve a preguntar en el chat cada vez.

### El contador "día X de Y" es un dato aparte — también hay que sincronizarlo

`fv`/`plan`/`monto` no son los únicos datos que viven en dos aparatos:
el contador de días (Turno, 3 Veces por Semana) se arma con `asistencia`
(qué días marcó cada socio) y `ciclos` (desde cuándo le corre el mes),
que se guardan solo en el `localStorage` de cada equipo — **nunca se
sincronizan solos entre la compu y la tablet**, así que pueden mostrar
números distintos aunque las fechas ya estén iguales en los dos.

El export de "📋 Copiar lista" de `control.html` ya incluye `asistencia`
y `ciclos` además de `socios`. Cuando el usuario mande ese JSON (o pida
arreglar un contador que no coincide entre los dos aparatos):
- Tomar `asistencia` y `ciclos` del JSON tal cual y regenerar
  `ASISTENCIA_BASE`/`CICLOS_BASE` en `control.html` y `pantalla.html`
  (mismo bloque, mismos nombres de variable) con esos objetos completos.
- Subir `ASISTENCIA_VERSION` a un número mayor.
- Es un agregado puro: `ASISTENCIA_BASE` solo rellena los días que a
  cada aparato le falten, nunca borra uno. Para `CICLOS_BASE` (desde
  05-10-2026, caso Gloria López: tablet "día 1", mesón "día 9") el ciclo
  del mesón reemplaza al del equipo si este no lo tenía, si el del mesón
  es más nuevo (`v` mayor: renovó) o si es el mismo `v` pero empieza antes
  (el equipo lo había reiniciado solo). Así el contador solo sube hasta
  igualar al mesón, nunca baja.
- Publicar junto con cualquier otro cambio de `socios.json`/`LISTA_BASE`/
  `SOCIOS` de esa misma tanda.

**Desde 05-10-2026 los días salen también de la hoja de ingresos:**
`control.html` y `pantalla.html` llaman a la acción `asistenciaDesde` del
Apps Script (`docs/apps-script/Ingresos.gs`) al cargar y cada 5 minutos,
y agregan a su `asistencia` local los días con ingreso de los últimos 60
días que les falten (agregado puro, por nombre sin tildes). Así los dos
aparatos cuentan los mismos días aunque uno haya estado apagado. **Instalado por la
dueña el 05-10-2026 a las 12:41 como Versión 10** (misma implementación
y enlace; para volver atrás: lápiz → Versión 9). Con un script antiguo
no hace nada. Los ciclos (desde
cuándo corre el mes) siguen siendo locales: si un "día X" no calza por el
inicio del mes, se corrige con el export de "Copiar lista".

Si el usuario reclama que los contadores no coinciden y no mandó ese
export todavía, pedírselo (apretar de nuevo "📋 Copiar lista" y pegar el
resultado) — sin él no hay forma de saber los días reales que ya lleva
marcados cada socio en el equipo que el usuario toma como el bueno.

## Videos de máquinas para las rutinas con QR (regla permanente, desde 10/2026)

La dueña está armando un video por cada máquina del gimnasio, todos con el
mismo diseño, para usarlos en sus rutinas con QR. Todo vive en
`maquinas-wgymadnsport/` (ver su `README.md`), con dos carpetas paralelas:
`hombre/<maquina>/` y `mujer/<maquina>/`, cada una con `imagen.jpg`,
`fuentes/` (videos de Gemini/Grok sin editar), `config.json` y el
`.mp4`/`.gif` final, generados con
`python3 scripts/video-maquina.py maquinas-wgymadnsport/<hombre|mujer>/<maquina>`.
- **Nunca volver a pedirle una foto que ya mandó (17-10-2026, la dueña: "no me vuelvas a pedir las fotos que
  ya te mandé"):** antes de pedir la foto de una máquina, buscarla en `maquinas-wgymadnsport/*/*/fuentes/`
  (ej. polea doble n.º 20: `mujer/extension-triceps-polea/fuentes/maquina-20.jpg`) y en
  `impulso-total/AVANCE.md`. Solo se pide lo que de verdad no está.
- **Video de referencia de la dueña → imagen para Gemini (19-10-2026, regla de ella):** cuando manda un video
  suyo de un ejercicio, sacar el cuadro en máxima calidad y darle el texto para ChatGPT con la modelo de siempre, pidiendo
  SIEMPRE: mejorar la calidad del fondo, arreglar la luz y dejar las máquinas como nuevas, sin mover ni cambiar nada más.
  Mirar bien el equipo del video (barra, mancuernas, máquina) y ponerle al ejercicio el nombre que corresponde
  (ella: "fíjate bien… ponerle el nombre correspondiente"; se puso «mancuernas» a un remo con barra).
- **Siempre el mismo modelo** (pedido de la dueña): el mismo hombre en todas
  las máquinas de `hombre/` y la misma mujer en todas las de `mujer/`;
  referencias en `maquinas-wgymadnsport/comun/modelo-hombre.jpg` y
  `modelo-mujer.jpg`.
- Diseño fijo: vertical 720×1280, logo oficial (`maquinas-wgymadnsport/comun/logo.png`)
  arriba a la derecha, franja inferior con el nombre en Rubik Distressed y
  las series en Anton dorado, y el músculo trabajado parpadeando en rojo
  (pedido explícito de la dueña). Sin flechas ni textos sobre la máquina.
- El movimiento real lo generan Gemini (Video) o Grok (Imagine) desde la
  imagen; Remotion/código no puede hacer que la persona se mueva. Los
  créditos de ElevenLabs no incluyen video en su plan.
- `mujer/pantorrilla-sentado` completo desde 06-10-2026: el paso del seguro
  (`fuentes/seguro-gemini.mp4`, 0-3,4 s) se corta antes de que la palanca
  se devuelva; el ejercicio (`fuentes/ejercicio-palanca-abierta-gemini.mp4`)
  se generó desde el último cuadro del seguro, así la palanca sigue abierta
  todo el ejercicio (pedido de la dueña).
- `hombre/pantorrilla-sentado` (09-10-2026): Grok y Gemini no lograron el
  ejercicio con la palanca abierta (estiraban las piernas) y la dueña se quedó
  sin videos de Gemini; el ejercicio de `ejercicio-gemini.mp4` (palanca
  cerrada) se recorta con `recorte` + `encaje` (opción nueva del script) para
  que la palanca no se vea. Si se consigue un video bueno, usar
  `fuentes/para-gemini-ejercicio.jpg` o la foto de la mujer con el hombre.
- Listas: `hombre/pantorrilla-sentado` (04-10-2026) y `hombre/hip-thrust`
  (05-10-2026, glúteos marcados sobre el short con `solo_piel:false`).
- `mujer/elevacion-lateral-discos` (08-10-2026): video de Grok (Gemini cambiaba
  la cara por la de la chica de referencia y Grok la primera vez hizo un press;
  hubo que pedir "brazos estirados, como saltos de tijera, NOT a shoulder
  press"). Usa `encoger: 0.84` (opción nueva del script) para que el logo no
  tape los discos sobre la cabeza. Nunca subir al repo el video de referencia
  de otra persona: solo la imagen y el video generados con la modelo.
- `mujer/curl-biceps-discos` (09-10-2026, "CURL DE BÍCEPS CON DISCOS · 3 × 15"):
  video horizontal de Grok recortado al centro con `recorte`; bíceps en rojo.
- Gemini recorta lo vertical: subirle siempre la versión horizontal con
  costados difuminados y el modelo al 88 % del alto; luego `recorte` en el
  config saca solo la foto.

## Stickers QR en las máquinas (desde 21-12-2026)

La dueña vio en Instagram un gimnasio con un QR pegado en cada máquina que abre un video de cómo se usa, y pidió lo mismo.
`maquina.html?m=<id>` muestra el video de esa máquina (en bucle, sin sonido), músculo, equipo, series de referencia y la
alerta de postura; sin `m` muestra la lista de todas. Los datos están en `maquinas-datos.js` (una estación por sticker; la
«Polea» trae sus 8 ejercicios, la «Máquina Smith» 3 (sentadilla, press militar y, desde el 22-12-2026, press de banca con el modelo hombre, `vh` sin `v`, en `maquinas-wgymadnsport/hombre/press-banca-smith/`, cortado antes de que suelte la barra sin trabarla, a pedido de la dueña) y la «Máquina hack» 2: desde el 21-12-2026 primero la sentadilla hack
de frente, video de Gemini de la dueña en `maquinas-wgymadnsport/mujer/sentadilla-hack/`, y después la inversa; la «Máquina péndulo» (id `sentadilla-pendulo`) trae la sentadilla péndulo y la pantorrilla de pie, que se hacen en la
misma máquina (la dueña, 21-12-2026; el id antiguo `pantorrilla-pie` sigue abriéndola por `alias`); hip thrust y pantorrilla sentado tienen botón Mujer/Hombre; la «Remo sentado Hammer» (id `remo-hammer`, máquina n.º 22, 21-12-2026) tiene solo el video del modelo hombre, `vh` sin `v`, en `maquinas-wgymadnsport/hombre/remo-hammer/`; la «Remo sentado» es la máquina n.º 23, otra distinta); la «Abducción sentada» (id `abduccion-sentada`, alias `aduccion`, máquina n.º 3, 22-12-2026) usa el video de Gemini de la dueña con la modelo mujer (`maquinas-wgymadnsport/mujer/abduccion-maquina-3/`, hecho desde un cuadro de su propio video en la máquina; antes estuvo un rato con el video del profe, que es de aducción): se sienta con los cojines por fuera de las rodillas y abre las piernas; es otra máquina que la «Abducción de cadera». Los videos
salen de `assets/impulso-total/` y `assets/maquinas/` (540 px, sin audio, desde `maquinas-wgymadnsport/`). Los ejercicios sin
máquina (plancha, goblet, zancadas, peso muerto sumo, mancuernas, discos, barra) no llevan sticker. Para sumar una máquina:
agregar su bloque en `maquinas-datos.js`, comprimir su video a `assets/maquinas/` y generar su sticker (A4, 10 por hoja de
9 × 5 cm, fondo blanco y borde rojo, nunca fondo negro: QR a la izquierda, logo, nombre, QR a `maquina.html?m=<id>`, «ESCANEA Y MIRA CÓMO SE USA»; probar el QR antes de enviarlo). Nunca
cambiar un `id` ya impreso. Sin teléfonos.

## Publicidad en video con socios (desde 12-10-2026)

`scripts/video-promo-pro.py <video> <salida.mp4>` arma un aviso vertical 720×1280
(30 fps) desde un video de un socio entrenando: logo de entrada, frases en Rubik
Distressed con golpe de zoom (lista `FRASES`, con segundos de inicio y fin), barra
roja/dorada de avance y un cierre de 4 s con «ÚNETE AL EQUIPO WGYM», los dos
WhatsApp y la dirección. Variables opcionales: `FRASES` (JSON) y `COLOR=1` (colores vivos sin
oscurecer, 12-10-2026: a una socia no le gustó la versión oscura). **La música es propia (sintetizada en el script)**: el audio
original se descarta porque suele traer canciones con derechos. Nunca subir al repo
el video del socio ni el aviso final; se envían a la dueña. Al publicarlo, Metricool
en las 3 redes y solo después de que la dueña lo apruebe.

`scripts/video-ranking.py <salida.mp4>` (12-10-2026, pedido de la dueña, sin premio por ahora)
arma la publicidad animada del 🏆 Ranking del mes (logo, trofeo, «¿Quién entrena más?», contador
de días, podio con «¿TÚ?», los 3 rankings por plan, cómo unirse con apodo desde la tarjeta y
cierre con los dos WhatsApp). Sin video de fuente y sin apodos ni nombres reales.

**Avisos de la tienda con el mismo script (05-11-2026, la dueña quería su conjunto «publicitario, que venda»):** variables
`CIERRE1`/`CIERRE2` (en vez de «ÚNETE AL / EQUIPO WGYM»), `CIERRE_SUB` (precio en dorado), `CIERRE_DET` (línea chica) e
`INSET=<foto>` + `INSET_TXT` (cuadro arriba a la derecha durante el video, ej. «+ POLERA» cuando la modelo no la lleva).
Grok bloquea crear la modelo desde cero: usar una foto ya hecha de la tienda (versión sin logo ni cuadro, del historial
de git) y pedirle solo el video (girar de espaldas a frente y caminar).

## Rutinas: contenido en JSON, nunca editar a mano el HTML (regla permanente, desde 10/2026)

Las 12 rutinas de los carteles QR usan esta estructura (ver detalle
en la skill `plantilla-rutina-mujeres-en-movimiento`):
`rutinas/<id>.json` (contenido) + `img/rutinas/<id>/` (fotos; logos y
portadas compartidos en `img/rutinas/comun/`) + `motor-rutina.js` (app
compartida) + `validar-rutina.js`. Migradas en 10/2026:
`mujeres-en-movimiento` y los 11 `entrenar-*` de los carteles
(full-body-principiantes, hombre6, hombres, hombres3,
intermedio-mujeres, modo-musculo-hombres, mujeres, mujeres3, mujeres5,
mujeres-perdida-grasa, pulso-firme). Desde 18-10-2026 también `impulso-total` (Mujeres Intermedio, 5 días):
`visual: "video"`, con los 25 videos de máquinas de `maquinas-wgymadnsport/mujer/` comprimidos en
`assets/impulso-total/` (540 px, sin audio); clave `wgym_impulso_total_v1_`. Con `videoAuto: true` (opción nueva del
motor, 18-10-2026, la dueña: "que muestre el ejercicio de una sin tener que apretar play") el video parte solo,
en bucle y sin botón play; las demás rutinas con video siguen igual. Publicada para las socias el 18-10-2026: está en
`COACH_RUTINAS` de la tarjeta («Impulso Total · Enfocada en Glúteo · 5 días»). Desde el 18-10-2026 (la dueña) cada
nombre de `COACH_RUTINAS` termina en «· N días» (según los días del JSON) y la lista va ordenada por días: 3, 5 y 6
(mujeres primero, después hombres). Al sumar una rutina, ponerla en su lugar según sus días. **Vida Activa (30-11-2026, la dueña: rutina para la tercera edad, solo mujeres; desde el mismo día 5 días, lunes a viernes, a pedido de ella: "la señora viene toda la semana"):** `vida-activa.html` + `rutinas/vida-activa.json` = la rutina que la dueña ya tenía impresa («Rutina tercera edad · Mujer · Día 1/2/3 de 3»: calentamiento 10 min, ejercicios 4 × 15, cardio 10 min; sus mismos ejercicios repartidos en 5 días sin repetir un ejercicio dos días seguidos), con fotos de la señora mayor (inicio/final) que la dueña hizo una a una en ChatGPT el 30-11-2026 (imagen horizontal con las 2 escenas, cortada al medio; fondo blanco, misma señora en todas), en `img/rutinas/vida-activa/` (la dueña rechazó videos y fotos de modelos jóvenes: "esos monos no"). Cardio en bicicleta y calentamiento en trotadora (pedido de ella). Clave `wgym_vida_activa_v1_`, cartel `cartel-qr-vida-activa.html`/`.pdf` (foto: TRX en banca), en `COACH_RUTINAS` y `NUTRI_RUTINAS` como «Vida Activa · Tercera Edad · 5 días» (primera del grupo de 5 días de mujer). Los `entrenar-*` de clientes
(sara, milton, luisa, eymilee, principiante5, gluteos, hombre5) y las
`app_*` VIP siguen con el formato antiguo.
- Opciones del JSON (todas opcionales): `visual` (pares/imagen/video),
  `cardio` (elegir/texto), `cardioTitulo`, `diasSemana`, `letrasDia`,
  `nombreTam`, `videoAuto`; por ejercicio `img`/`video`, `formato`, `series` (cuando
  `sets` no empieza con la cantidad de series, ej. "30 seg").

- Cuando la dueña pida cambiar una rutina migrada (ejercicio, series,
  descanso, tip), se edita **solo su JSON**, nunca el HTML ni el motor.
- Antes de publicar, siempre `node scripts/validar-rutinas.js`; si
  marca algún problema, no publicar. GitHub corre la misma revisión
  ("Validar rutinas") en cada cambio.
- Nunca cambiar `claveProgreso` de una rutina publicada (se perdería el
  progreso guardado de los socios).
- Al migrar otra rutina: las fotos y textos se trasladan tal cual
  (mismos bytes), se mantiene el mismo nombre de página (los QR
  impresos no cambian) y la misma clave de progreso, y se prueba que el
  progreso guardado con la versión antigua aparezca igual en la nueva.
- Le recomendamos a la dueña no copiar y pegar directamente en GitHub:
  los cambios de rutina se los pide a Claude en palabras simples.

## Diseño único de app y cartel QR para toda rutina nueva de socias (regla permanente)

Desde 09/2026, **cualquier rutina nueva que el dueño mande o pida para
una socia** (no solo cuando lo pida explícitamente "con el mismo
diseño") se construye siempre con la plantilla ya pulida de "Mujeres en
Movimiento" — tanto la app (`entrenar-<nombre>.html`) como su cartel QR
para imprimir (`cartel-qr-<nombre>.html`). No es una opción a elegir
caso a caso: es el diseño único y obligatorio de ahora en adelante para
toda rutina de socia que no sea de un cliente VIP (los VIP siguen la
plantilla `app_milton.html` de la sección siguiente).

- Seguir al pie de la letra la skill `plantilla-rutina-mujeres-en-movimiento`
  (`.claude/skills/plantilla-rutina-mujeres-en-movimiento/SKILL.md`):
  copiar `mujeres-en-movimiento.html` tal cual para la app nueva, y
  `cartel-qr-perdida-grasa.html` tal cual para el cartel nuevo (es la
  referencia más reciente, ya con foto junto al QR y el banner de
  logros).
- El dueño manda el archivo con la rutina ya armada (ejercicios,
  series, descansos, tips e imágenes) y solo pide "adaptarla" a este
  diseño: **nunca tocar, reemplazar ni buscar otras imágenes de los
  ejercicios de esa rutina** — se transplantan tal cual del archivo
  que mandó al array de imágenes de la app nueva. Lo único que cambia
  es el diseño/estructura alrededor, nunca el contenido ni las fotos
  de cada ejercicio. (Esto es aparte de la foto del cartel QR impreso,
  que sí se elige por separado y debe variar — ver el punto siguiente.)
- El cartel QR incluye siempre, en una sola línea dentro de la franja
  roja/dorada "🔥 Dentro de tu app": "⚖️ Registra tu peso · 🏆 Mis
  récords · 🥇 Gana tu medalla" — mismo texto exacto, sin adaptarlo por
  rutina.
- La pastilla sobre el QR (`.qr-badge`) lleva **solo el nivel**
  ("Principiante", "Intermedia", etc.), nunca "N Días · Nivel" — el
  dueño pidió sacar la cantidad de días de ahí en ambos carteles
  existentes.
- La foto junto al QR (`.foto-frame`) **tiene que variar de un cartel a
  otro** — nunca repetir el mismo ejercicio/grupo muscular en dos
  carteles seguidos (a pedido explícito del dueño: "que valla
  variando"). Revisar qué ejercicio usaron los carteles ya publicados
  antes de elegir uno nuevo y preferir uno de otro grupo muscular.
- El pie de la app (`<footer>`) dice siempre "DONDE HAY CALIDAD NO HAY
  COMPETENCIA" en mayúsculas y color amarillo (`--yellow`) — no
  "La Administración" ni ningún otro texto.
- La app **no lleva** el bloque "MAPA DE TU ENTRENAMIENTO" (se sacó a
  pedido del dueño en ambas rutinas existentes — ver guard de
  `renderExerciseMap()` en la skill).
- Antes de publicar un cartel QR nuevo, verificar con captura que el
  banner de logros no empuje `.nota`/`.pie` fuera de la hoja (ya pasó
  una vez) — la skill documenta los tamaños de referencia que sí caben.

## Rutinas de entrenamiento para clientes exclusivos (regla permanente)

Cuando el usuario pida una app de entrenamiento personalizada para un
cliente VIP/exclusivo (normalmente adjuntando el PDF de su plan de
alimentación WGYMADNSPORT), seguir siempre este proceso:

1. **Leer el PDF de la dieta** y usarlo como fuente de la rutina: nombre
   del cliente, el split semanal y las kcal por día YA vienen definidos
   ahí (día alto/medio/bajo, grupo muscular de cada día) — la rutina de
   6 días debe calzar con ese split y esas calorías, no inventar uno
   distinto. Si la dieta indica explícitamente algo (por ejemplo "nada de
   cardio extra"), respetarlo salvo que el usuario pida lo contrario.
2. **Diseñar los 6 días** con ejercicios reales, series/reps objetivo,
   descanso sugerido y una explicación técnica detallada en MAYÚSCULAS
   por ejercicio (clara, no un one-liner).
3. **Construir la app en HTML + JavaScript puro, sin frameworks ni CDNs
   externos** (nada de React, Babel ni Tailwind vía `<script src>`).
   Esto no es una preferencia de estilo: los socios abren estas apps
   desde WhatsApp en el celular, y ahí un archivo o página que dependa de
   cargar librerías externas para recién entonces ejecutar JSX/Babel
   falla con pantalla negra — ya pasó y cuesta mucho diagnosticar a
   distancia. Los únicos recursos externos permitidos son las hojas de
   Google Fonts (fallan de forma segura si no hay internet: quedan las
   fuentes de reemplazo, nunca pantalla en blanco).
4. **Mantener siempre el mismo diseño WGYM ADN SPORT**: fondo casi negro,
   acento rojo/rosado, dorado para peso/PR, tipografía Bebas Neue
   (títulos) + Inter (texto) + JetBrains Mono (números), logo placeholder
   circular con "W" y etiqueta "ADN". No introducir una identidad visual
   distinta de una rutina a otra.
5. **Funcionalidad mínima esperada**: cronómetro general de sesión
   (iniciar/pausar/reiniciar, persistente), sets editables por ejercicio
   (peso, reps, check de completado, agregar/quitar serie), temporizador
   de descanso por ejercicio con beep sintetizado por Web Audio API +
   `navigator.vibrate` + aviso visual en pantalla (el `AudioContext` hay
   que crearlo/reanudarlo DENTRO del gesto del usuario —el clic en
   "Descanso"—, nunca solo dentro del `setInterval`, o el navegador lo
   deja suspendido y no suena), explicación técnica editable (textarea
   que fuerza MAYÚSCULAS), botón "Exportar" que intente
   `window.claude.use('downloads')` primero y si no está disponible caiga
   a una descarga por Blob y, como último recurso, a un modal para copiar
   el texto a mano. Todo el progreso se guarda en `localStorage` con una
   clave única por cliente.
6. **Publicar como página del sitio, no como archivo suelto ni como link
   de Claude Artifacts.** Nombrar el archivo `entrenar-<nombre-o-apodo
   -del-cliente>.html` en la raíz del repo (mismo patrón que los
   `entrenar-*.html` existentes) y **publicar el cambio directamente en
   `main`** (además de la rama de trabajo), igual que con `socios.json`,
   para que quede vivo de inmediato en
   https://encaladasara363-lang.github.io/wgymadnsport-archivos/entrenar-<nombre>.html
   — esa URL abre en cualquier navegador sin pedir cuenta ni depender de
   cómo WhatsApp maneje archivos o de que el link de Claude esté
   compartido como público.
7. Si ya existe un `entrenar-<nombre>.html` con contenido distinto de una
   sesión anterior, avisar antes de pisarlo — puede haber un QR o link ya
   impreso apuntando ahí — salvo que el usuario ya haya dejado claro que
   siempre hay que reemplazarlo.
8. Confirmarle al usuario la URL final en vivo.
9. **Límite que no tiene arreglo por código: ninguna página web puede
   sonar, vibrar ni avisar mientras el celular tiene OTRA APP nativa en
   primer plano** (por ejemplo TikTok, Instagram, WhatsApp). Es una regla
   de iOS/Android que corta la ejecución de cualquier pestaña de
   navegador en segundo plano — no es un bug de esta app ni algo que se
   arregle con más beeps, `Notification` API o trucos de audio. Si el
   usuario pide que la alarma de descanso "interrumpa" mientras ve un
   video en otra app, la respuesta correcta es explicarle este límite
   (no prometer un intento más de código) y sugerirle usar el
   temporizador/alarma NATIVO del celular (la app Reloj) para ese caso
   puntual, ya que esa sí tiene permiso del sistema para sonar por
   encima de cualquier app. El beep + vibración + aviso visual dentro de
   esta app siguen funcionando perfecto mientras la pestaña está abierta
   y visible — el límite es solo cuando el usuario se va a otra app.
10. **Nunca escribir datos de salud reales (peso, grasa corporal, cintura,
    cadera, o cualquier otra medida corporal) directo en el código del
    archivo**, aunque vengan del PDF de la dieta y el pedido sea justo
    "ponle todos sus datos". Este repositorio es público: ya pasó que
    esos números quedaron expuestos ahí por escribirlos fijos en el
    HTML. En vez de eso, esa parte de la "ficha" va como casilleros
    `<input>` vacíos (`placeholder="—"`, clase `finput`/`finput-meta`)
    que la clienta llena ella misma la primera vez desde su teléfono; el
    valor se guarda con `localStorage` (clave propia, ej.
    `wgym_ficha_<nombre>_v1`), nunca en el archivo que se sube al repo.
    El resto de la rutina (ejercicios, series, tips, fechas del corte)
    no es dato de salud y sí puede ir fijo en el código, igual que
    siempre.
11. **Pedir `navigator.storage.persist()`** al arrancar la app (dentro de
    un `try/catch`, sin bloquear nada si falla) para bajar el riesgo de
    que el navegador borre solo el progreso guardado por falta de uso o
    espacio. No es garantía absoluta — si la usuaria borra a mano los
    datos del sitio, eso sí se pierde— pero ayuda contra la limpieza
    automática del celular.
12. El beep de fin de descanso tiene que sonar como una alarma de
    verdad, no un timbrecito: onda `square` (no `sine`, que suena
    débil), volumen cerca del máximo (`gain` ~0.9), varias repeticiones
    alternando dos tonos agudos, más una vibración larga con
    `navigator.vibrate`. Ver `pitar()` en `entrenar-sara.html` como
    referencia ya probada.

### `entrenar-principiante5.html` — no tocar ejercicios ni usar los videos del gimnasio (regla permanente)

La rutina de 5 días para mujer principiante se mantiene con los ejercicios
y el orden que entregó la dueña. Desde 09/2026, por pedido de ella: sin
caminadora ni bicicleta reclinada (el gimnasio no las tiene; el cardio es
en **bicicleta de spinning**), **todos los ejercicios con 3 series**, y un
botón "🖨 Imprimir hoja A4" que imprime una hoja con logo y QR grande.
Cada tarjeta lleva un **video de YouTube incrustado** (`<iframe>` de
youtube-nocookie, tabla `VIDEOS` por clave `demo`, más un enlace "Ver en
YouTube" por si no carga) y la ficha técnica (músculo, equipo, pasos).
La dueña rechazó, en este orden: fotos de free-exercise-db (hombres),
videos `assets/*.mp4` del gimnasio, enlaces sueltos de texto y figuras
ilustradas/animadas ("monigotes"). No volver a usar ninguno. Desde la
sesión de Claude YouTube está bloqueado: los videos se eligieron por
título en buscadores y no se pudo comprobar quién aparece; si la dueña
pide cambiar uno, reemplazar solo su código en `VIDEOS`. No cambiar,
quitar ni reordenar ejercicios: aplicar solo lo que ella pida.

### Estándares de Fitness Profesional — inteligencia añadida a la app
### (regla permanente)

Además de la funcionalidad mínima del punto 5, toda app nueva de
`entrenar-<nombre>.html` (y, en la medida de lo posible, actualizar
también las existentes cuando se toquen por otro motivo) debe
incorporar estas tres capas de inteligencia, basadas en la fórmulas y
criterios reales de la sección "Base de conocimiento técnico" de más
abajo — nunca inventar un número o una clasificación que no salga de
ahí:

13. **Indicador automático de intensidad (%1RM).** Cuando la persona
    registra peso y repeticiones en una serie (idealmente cerca del
    fallo, para que el cálculo sea válido), estimar el %1RM de esa
    serie con la fórmula de Brzycki ya documentada
    (`%1RM = 102,78 − 2,78 × reps`, válida hasta ~10 reps) y, si hay
    peso registrado, el 1RM estimado (`1RM = peso ÷ (%1RM ÷ 100)`).
    Clasificar ese %1RM contra la escala de Martin (30-50% escasa,
    50-70% leve, 70-80% media, 80-90% submáxima, 90-100% máxima) y
    mostrarlo como una etiqueta de color junto a la serie — nunca un
    número aislado sin contexto. Si el campo de reps o peso está vacío,
    no mostrar ninguna intensidad calculada ni "rellenar" el dato.
14. **Orden de ejercicios estructurado por fatiga muscular.** Al armar
    o revisar el orden de los ejercicios de un día: primero los
    poliarticulares/compuestos (sentadilla, press banca, peso muerto,
    remo con barra), después los de aislamiento (extensiones, curl,
    elevaciones) — nunca un aislamiento pesado antes que el compuesto
    principal del día, porque la fatiga acumulada le resta rendimiento
    y seguridad a ese compuesto. Alternar cadena flexora/extensora
    (empuje/tracción) entre los días de la semana, siguiendo el
    principio de equilibrio estructural ya documentado (dorsales y
    aductores de escápula necesitan el doble o triple de volumen que
    pectorales para compensar el sedentarismo).
15. **Alertas biomecánicas visuales de postura correcta.** El campo
    `tip` de cada ejercicio (ver estructura JSON de los `entrenar-*.html`
    existentes) debe señalar explícitamente el punto de riesgo
    biomecánico del ejercicio cuando aplique (ej. "no dejes que la
    rodilla sobrepase la punta del pie" en sentadillas, "no arquees la
    zona lumbar" en press militar), priorizando las zonas de mayor
    incidencia real de lesión en sala documentadas (rodilla 30%,
    columna lumbosacra 18%, hombro 15%). En la interfaz, destacar este
    aviso de forma visual (ícono o color de alerta), no como texto
    plano perdido entre los demás campos, y mostrarlo al menos la
    primera vez que la persona ve ese ejercicio en la sesión.

Estas tres capas se **consolidan junto con el resto del sistema ya
construido** en cada app de cliente, sin reemplazar nada de lo
existente: acceso por QR (flyer o tarjeta que enlaza a la app), ficha
de IMC y % de grasa corporal (casilleros vacíos del punto 10, nunca
datos fijos en el código), asesoría de nutrición (del PDF de dieta del
cliente o de `rutinas_oficiales.md` si no hay uno específico),
cronómetro general de sesión y temporizador de descanso.

### Plantilla fija de app VIP: `app_milton.html` (regla permanente)

`app_milton.html` es la plantilla oficial y fija para cualquier cliente
VIP nuevo de ahora en adelante. Para un cliente VIP nuevo: **copiar
`app_milton.html` tal cual** y cambiar únicamente —

1. El nombre del archivo: `app_<nombre-o-apodo-del-cliente>.html` (esta
   plantilla usa el prefijo `app_`, no `entrenar-`, para no chocar con
   los `entrenar-*.html` más antiguos que ya existan de ese cliente).
2. El `<title>`, la meta descripción y el `<h1>` del encabezado, con el
   nombre del cliente nuevo.
3. La clave de `localStorage` del panel de IMC (`IMC_KEY`), cambiando
   `milton` por el nombre del cliente nuevo, para que no se mezcle con
   la ficha de otro cliente en el mismo teléfono.
4. El array `RUTINA`: la rutina de entrenamiento (días, ejercicios,
   series, descansos, alertas biomecánicas), diseñada según los datos
   reales del cliente — edad, biotipo, objetivo, nivel, días
   disponibles, estilo pedido (ej. Heavy Duty) — aplicando siempre la
   sección "Base de conocimiento técnico" de más abajo. **Nunca escribir
   el peso, la edad o el % de grasa real del cliente dentro de este
   array ni en ninguna otra parte del código** — esos datos siguen
   yendo solo en el panel de IMC vacío del punto 10.

Todo lo demás queda **idéntico entre clientes, sin rediseñar nada**: el
cronómetro de sesión, la calculadora de IMC, la duración estimada por
día, el sistema de pestañas por día, el temporizador de descanso con
beep, el estilo de las alertas biomecánicas y el diseño WGYM ADN SPORT
(negro `#000`, tarjetas `#1C1C1C`, acentos rojo/dorado).

Esta plantilla es exclusiva para clientes VIP — no usarla para apps
genéricas o de referencia sin nombre de cliente (esas quedan con la
estructura de `app_wgym_inteligente.html`, que sí puede variar).

La plantilla también incluye, junto a cada ejercicio, un registro
editable real de **peso (kg) y repeticiones al fallo** más un botón de
"hecho" (✓) — con eso el %1RM del punto 13 se calcula con el dato real
que la persona anotó, no solo con el rango objetivo. Cada ejercicio
trae además `repMin`/`repMax` (el rango de reps objetivo, ej. 6 y 10)
para que la sugerencia de abajo funcione — nunca dejar un ejercicio sin
esos dos campos (usar `null`/`null` solo en ejercicios sin reps
numéricas, como planchas por tiempo).

Todo se guarda en `localStorage` bajo `wgym_historial_<nombre>_v1`,
como un **historial completo por día + ejercicio** (no solo el último
dato) — cada vez que marca "hecho" se agrega una entrada nueva con la
fecha de ese día, sin pisar las sesiones anteriores. Con ese historial,
la app calcula sola una **sugerencia de peso para la próxima sesión**
(regla "5 y 10" de la base de conocimiento técnico): si la vez anterior
llegó al techo del rango de reps, sugiere subir ~5% (nunca más del
10%); si quedó bajo el rango, sugiere mantener el peso y priorizar
técnica; en el medio, sugiere mantener el peso e intentar una
repetición más antes de subir. Esta sugerencia se muestra siempre que
haya una sesión anterior registrada — nunca inventar una sugerencia sin
un dato real previo de esa persona en ese ejercicio.

También trae un botón **"Exportar sesión de hoy"** con los tres niveles
de respaldo del punto 5: intenta `window.claude.use('downloads')`, si
no está disponible cae a una descarga por Blob, y si el navegador la
bloquea (pasa en algunos WebView de WhatsApp/Instagram) muestra un
modal para copiar el texto a mano.

## Base de conocimiento técnico: entrenamiento, hipertrofia, nutrición
## y biomecánica (regla permanente)

Esta sección resume los conceptos clave de 23 manuales y libros técnicos
(entrenamiento de fuerza, hipertrofia, biomecánica, prevención de
lesiones, nutrición deportiva y fisiología) que el dueño subió a su
Google Drive. **Usar siempre esta base como referencia al diseñar
rutinas de entrenamiento, planes de alimentación y contenido educativo
de marketing para WGYMADNSPORT** — da rangos numéricos y criterios
concretos en vez de inventar cifras genéricas.

Si el cliente trae su propio PDF de dieta o indicación médica específica
(por ejemplo el plan de un cliente VIP, o una condición como diabetes),
esa indicación puntual siempre tiene prioridad sobre los rangos
generales de aquí. Algunos PDFs se leyeron de forma incompleta por su
tamaño (el manual del entrenador personal solo entregó el índice; el
capítulo de ajuste de insulina de "Diabetes y Ejercicio Físico", págs.
67-109, no se pudo leer) — no inventar cifras que no estén citadas
explícitamente en esta sección, especialmente en temas de salud
sensible como diabetes.

### Metodología del entrenamiento y periodización

- Seis variables de la carga de entrenamiento: frecuencia, volumen,
  intensidad, densidad, progresión y tipo de ejecución.
- Orden metodológico recomendado para subir la carga: 1) frecuencia
  semanal, 2) volumen por sesión, 3) densidad del estímulo, 4)
  intensidad — en ese orden, no todo a la vez.
- Clasificación de métodos de fuerza (Zatsiorski): esfuerzos máximos
  (90-100% 1RM, 3-5 series, 1-3 reps, 5-7 días de recuperación, solo
  alto rendimiento); esfuerzos repetidos (70-80% 1RM, 6x6, 2 días de
  recuperación, apto para principiantes); esfuerzos dinámicos (20-50%
  1RM, 1-8 reps, prioriza velocidad de ejecución).
- Tabla intensidad-objetivo (González-Badillo): 90-100% 1RM (4-8x1-3) =
  fuerza máxima, poca hipertrofia; 80-85% (3-5x5-7) = fuerza máxima con
  hipertrofia moderada; 70-80% (3-5x6-12) = hipertrofia muscular alta;
  60-75% (3-5x6-12, dejando 2-6 reps en reserva) = acondicionamiento
  general para principiantes — antecedente del concepto RIR actual.
- Escala de intensidad (Martin): 30-50% 1RM = escasa, 50-70% = leve,
  70-80% = media, 80-90% = submáxima, 90-100% = máxima.
- Fórmulas de %1RM desde repeticiones al fallo: Brzycki
  `%1RM = 102,78 − 2,78 × reps`; Lander `%1RM = 101,3 − 2,67123 × reps`
  (más precisas hasta 10 reps).
- Protocolo de test de 1RM: calentar 10-12 min + 2 series de 12-15 reps
  al 30-40% 1RM (1 min descanso), subir de a 2-10 kg con 2-3 reps y 1
  min de descanso hasta acercarse al máximo, luego 1 repetición por
  intento con 3 min de descanso hasta fallar.
- Ley de Henneman (reclutamiento de fibras): cargas ligeras reclutan
  solo fibras lentas tipo I; cargas medias suman fibras IIa; solo cargas
  máximas o movimientos explosivos reclutan también fibras rápidas IIb.
- Principio de continuidad: descansos muy largos no generan
  entrenamiento, muy cortos sobreentrenan; el período de transición
  entre bloques no debería superar 14-28 días.
- Calentamiento: eleva la FC a 120-140 ppm y tarda 1-2 min en generar
  régimen cardiorrespiratorio óptimo antes del bloque principal.
- Fórmulas de FC para prescribir cardio: FC máx. clásica = 220 − edad;
  FC máx. de Seals (más exacta) = 208 − (0,7 × edad); FC de
  entrenamiento por Karvonen = FC reposo + (FC máx. − FC reposo) × un
  factor de 0,50 (mínimo) a 0,85 (máximo) según intensidad buscada.
- Principio de multilateralidad: la flexibilidad mejora día a día, la
  fuerza semana a semana, la velocidad mes a mes y la resistencia año a
  año — programar la progresión de cada cualidad con su propio ritmo,
  sin esperar avances iguales en todas a la vez.
- Toda habilidad técnica nueva se enseña en tres mecanismos: percepción
  (leer la información relevante), decisión (elegir la respuesta) y
  ejecución (la técnica en sí) — explicar también el "cuándo y por qué"
  de un ejercicio, no solo el movimiento.

### Hipertrofia muscular

- Hipertrofia sarcoplásmica (más volumen, 12-15RM, agotar todas las
  series de un ejercicio antes de pasar al siguiente) vs. sarcomérica/
  miofibrilar (funcional, 8-10RM, 9 series por grupo repartidas en 3
  ejercicios, 1ª serie de cada ejercicio antes de repetir) — esta
  segunda es la que más aumenta la fuerza real.
- Rango general de hipertrofia: 6 a 20 repeticiones por serie, sin bajar
  del 80% de la potencia máxima testeada con esa carga.
- Descanso entre series (hipertrofia): principiante 1 min, intermedio
  1-2 min, avanzado 1-1:30 a 2 min. Entre sesiones del mismo músculo:
  36-72 h según nivel.
- Volumen semanal orientativo por biotipo: ectomorfo 12-21 series/sesión
  y 2-4 sesiones/semana; mesomorfo y endomorfo 12-24 series/sesión y
  3-6 sesiones/semana (hasta 8-10 series en avanzados). Alternar 6-9
  semanas intensas con 2-3 semanas de descarga.
- El trabajo excéntrico puro no debe superar 3 semanas seguidas ni
  usarse cerca de una competencia.
- Técnicas para romper estancamiento: repeticiones forzadas, series
  descendentes (bajar 10-20% de carga al fallo, máx. 2-3 veces por
  serie), superseries para el mismo grupo, amplitud creciente por
  tercios de rango de movimiento.
- Tipos de hipertrofia según objetivo del cliente: general, estructural,
  compensadora (corrige desequilibrios biomecánicos) y estética (masa +
  reducción de grasa) — cada una con fases de 3 a 5 semanas de
  adaptación y ejercicios distintos.

### Biomecánica, prevención de lesiones y poblaciones especiales

- Equilibrio estructural: la cadena extensora (espalda, dorsales,
  aductores de escápula) se debilita por sedentarismo mientras la
  flexora (pectoral, deltoides anterior) se acorta — causa directa del
  dorso redondo. Dar el doble o triple de volumen a dorsales/aductores
  de escápula que a pectorales para compensar.
- Relación de fuerza cuádriceps:isquiotibiales debe ser 3:2; si se
  desplaza hacia el cuádriceps aumenta la presión rotuliana y el riesgo
  de síndrome rotuliano — nunca entrenar extensores de rodilla sin la
  proporción correcta de flexores.
- Cuatro etapas de adaptación obligatorias y secuenciales (nunca
  saltarlas, sobre todo con principiantes): 1) neuroendocrina —
  movilidad + aeróbico suave 15-30 min 3x/semana, 3-5 semanas mínimo;
  2) cardiovascular — aeróbico 3-5x/semana, 6-15 semanas; 3) aparato
  motor pasivo — fuerza en máxima amplitud, técnica sobre intensidad,
  6-15 semanas; 4) aparato motor activo — recién aquí ejercicios
  poliarticulares e intensidad creciente.
- Regla de supercompensación: cada músculo se entrena cada 3-4 días; un
  principiante necesita 4-5 días de recuperación completa.
- Señales de recuperación insuficiente antes de subir carga: agujetas
  fuertes, falta de ímpetu, cansancio y tensión persistentes, falta de
  concentración, sudor en reposo, trastornos del movimiento.
- Lesiones en sala de pesas por frecuencia: rodillas 30%, columna
  lumbosacra 18%, hombros 15%, muñeca 13%, codos 10%, manos 6%.
- Protocolo RICE ante lesión aguda: reposo inmediato, hielo 15-20 min
  (nunca directo sobre la piel, repetible cada hora durante 24-48h),
  compresión con venda elástica, elevación a la altura del corazón. El
  calor está prohibido en fase aguda y hasta 48 h después.
- Señal de alarma para derivar a un profesional de salud: dolor intenso
  o que se prolonga más de unos días — nunca automedicar ni seguir
  entrenando la zona afectada.
- Regla "5 y 10" de progresión (aplicable también a cargas de sala):
  nunca subir volumen ni intensidad más del 10% (idealmente 5%) de una
  semana a la siguiente. Método duro-fácil: nunca dos sesiones intensas
  seguidas sobre el mismo patrón de movimiento.
- Toda sesión en 3 partes: inicial (calentamiento general y específico,
  10-20 min), medular (el objetivo planificado) y final (vuelta a la
  calma) — omitir la vuelta a la calma empeora la recuperación.
- Niños/adolescentes: sí pueden ganar fuerza real antes de la pubertad
  (por coordinación neuromuscular, no por testosterona) sin dañar el
  cartílago de crecimiento si el entrenamiento está bien supervisado.
  No iniciar cargas altas y específicas (ej. levantamientos olímpicos)
  antes de los 13 años. El entrenamiento con sobrecarga reduce hasta un
  33% las lesiones deportivas generales y un 50% el tiempo de
  rehabilitación en jóvenes deportistas (NSCA). Supervisión mínima: 1
  instructor cada 3 niños.
- Checklist de seguridad de sala válido para cualquier cliente: enseñar
  la técnica antes de cargar, calentamiento general + específico con
  estiramiento al inicio y al final, nunca ignorar el dolor articular,
  registrar cada sesión (ejercicio, volumen, duración, intensidad, si
  se completó o no y por qué).

### Nutrición deportiva: cálculo calórico, macros y timing

- Gasto calórico total (TEE) = metabolismo basal (TMB) + efecto térmico
  de los alimentos + gasto por actividad.
- TMB Harris-Benedict hombres: `66 + (13,7 × kg) + (5 × cm) − (6,8 × edad)`.
  Mujeres: `655,1 + (9,563 × kg) + (1,85 × cm) − (4,676 × edad)`
  (corregido el 05-10-2026: decía 65,5, un error de copia que restaba
  ~590 kcal).
- Factor de actividad sobre el TMB (corregido el 05-10-2026; los valores
  anteriores ×1/×1,5/×2,5/×5/×7 no son multiplicadores del TMB y daban
  más de 7.000 kcal): sedentario ×1,2 · ligera (1-3 días/semana) ×1,375 ·
  moderada (3-5 días) ×1,55 · intensa (6-7 días) ×1,725 · muy intensa
  (doble sesión o trabajo físico) ×1,9 — estimación orientativa, no
  reemplaza una medición real.
- Proteína según objetivo: 1,2-2,0 g/kg/día cubre a la mayoría de
  deportistas; subir a ≥2,0 g/kg/día en déficit calórico o lesión para
  proteger masa magra; rango deportivo amplio 1,8-4,4 g/kg, óptimo para
  fuerza/potencia ≈2,0-2,2 g/kg, y en superávit no hace falta superar
  ≈2,2 g/kg (más proteína no mejora más la ganancia muscular).
- Carbohidratos: fuerza/potencia 2,2-5,5 g/kg/día (promedio útil ≈3,3
  g/kg); deportes de equipo 3,3-6,6 g/kg/día.
- Grasas: mínimo 0,66 g/kg/día para soporte hormonal, techo práctico
  ~40% de las calorías totales; en déficit recortar primero grasas
  antes que proteína o carbohidratos.
- Pérdida de grasa: déficit moderado de 250-500 kcal/día, bajar menos
  del 1% del peso corporal por semana para preservar músculo y
  rendimiento; resultados esperables recién en 3-6 semanas. Bajar 1 kg
  de grasa exige un déficit acumulado de ≈7000 kcal.
- Timing: 4-8 comidas/día con 1/8-1/4 de la proteína diaria cada una,
  cada 3-6 h; comer entre 30 min y 4 h antes de entrenar, y entre
  inmediato y 1 h después. Post-entreno: 15-25 g (0,25-0,3 g/kg) de
  proteína de alto valor biológico en las primeras 0-2 h.
- Jerarquía real de importancia: 1) balance calórico, 2) macronutrientes,
  3) timing (un mal timing cuesta como máximo ~10% del resultado — nunca
  es lo primero a corregir en un plan que no está funcionando).
- El exceso de proteína no usada se convierte en grasa corporal y sube
  la carga renal — "más proteína siempre" no es ventaja automática.
- Para medir avance, priorizar composición corporal (pliegues cutáneos,
  perímetros) sobre el peso bruto en la balanza; pesar/medir siempre a
  la misma hora, idealmente en ayunas por la mañana.

### Suplementación deportiva (qué sí tiene evidencia y qué no)

- Creatina monohidrato: única forma con evidencia sólida. Carga 20-30
  g/día (o 0,25-0,35 g/kg/día) durante 5-7 días + mantenimiento de 3-5
  g/día (0,1 g/kg/día); también funciona ir directo a la dosis de
  mantenimiento sin fase de carga, solo tarda más en saturar. Requiere
  buena hidratación por su efecto osmótico.
- Cafeína: 3-6 mg/kg, 45-60 min antes del esfuerzo; usarla de forma
  puntual (no todos los días) para no generar tolerancia.
- Beta-alanina: 4,8-6,4 g/día fraccionados en dosis de 0,8-1,6 g cada
  4-6 h para evitar parestesias (hormigueo).
- BCAA's: evidencia débil — una proteína completa siempre es mejor
  opción que BCAA's aislados; no recomendarlos como suplemento
  prioritario.
- Vitaminas/minerales y picolinato de cromo: sin déficit diagnosticado y
  con dieta balanceada, no mejoran el rendimiento ni actúan como
  anabólicos — no venderlos como tal.
- Vitamina D3: 1000-2000 UI/día solo si hay insuficiencia o deficiencia
  confirmada por examen. Omega 3: 250-500 mg/día en dietas pobres en
  pescado azul.

### Metabolismo energético y composición corporal

- Sistemas energéticos según duración del esfuerzo: 0-30 seg → fosfágeno
  ATP-PC (sprints, saltos); 30 seg-1,5 min → ATP-PC + vía láctica;
  1,5-3 min → láctica + aeróbica; más de 3 min → predominio aeróbico. El
  aporte de las grasas gana peso recién pasados los ~30 min de
  ejercicio continuo.
- Reservas energéticas de un adulto de 70 kg: glucógeno muscular ≈350 g
  y hepático ≈150 g (se agotan en ayuno a las 24-36 h); grasa corporal
  ≈125.000 kcal — la reserva dominante frente a las ~2000 kcal de
  carbohidratos disponibles.
- Gasto energético diario: ~70% metabolismo de reposo, ~20% actividad
  física, ~10% termogénesis de la digestión (mayor con proteínas).
- Equivalencias: 1 g de carbohidrato o proteína = 4 kcal; 1 g de grasa =
  9 kcal.
- Hidratación: se pueden perder hasta 1,5 L de sudor por hora; tomar
  150-250 ml cada 10-15 min. Agua o hipotónica si el ejercicio dura
  menos de 1 h; isotónica entre 1-2 h; con carbohidratos añadidos si
  supera 2 h o hace frío. Electrolitos solo hacen falta si el ejercicio
  supera 3 h — la mayoría de los calambres se deben a deshidratación,
  no a falta de sales.
- Suma de 6 pliegues cutáneos (tríceps + subescapular + supraespinal +
  abdominal + muslo anterior + pantorrilla) como indicador rápido de
  grasa subcutánea: referencia de persona joven normal ≈65 mm en
  hombres y ≈91 mm en mujeres. Medir siempre con el mismo calibre y la
  misma fórmula en el tiempo — mezclar métodos invalida la comparación.
- La grasa abdominal/visceral es el principal factor de riesgo
  cardiovascular y de diabetes, más que la grasa subcutánea general.
  Hasta un 70% de la variación del IMC entre personas se explica por
  factores genéticos — útil para explicarle a un cliente por qué dos
  personas con la misma dieta no bajan de peso igual.

### Referencia antropométrica: CHIREF, sujetos físicamente activos (Chile)

- Estudio chileno (Rodríguez, Almagià, Yuing, Binvignat & Lizana, 2010,
  *Int. J. Morphol.* 28(4):1159-1165) que midió con protocolo ISAK a 100
  hombres y 79 mujeres de 20-29 años, sanos y físicamente activos (sin
  factores de riesgo cardiovascular, IMC normal), entregando tablas de
  referencia con promedio, desviación estándar y percentiles 5/15/25/
  50/75/85/95% de perímetros, pliegues cutáneos y somatotipo.
- Cintura mínima en mujeres activas: promedio 71,4 cm (DS 6,4), mediana
  70,8 cm. Percentiles — 5%: 63,4 cm · 15%: 66,0 cm · 25%: 67,0 cm ·
  50%: 70,8 cm · 75%: 75,1 cm · 85%: 77,5 cm · 95%: 84,2 cm.
- Cintura mínima en hombres activos: promedio 79,0 cm (DS 6,7), mediana
  78,3 cm. Percentiles — 5%: 71,1 cm · 15%: 73,3 cm · 25%: 75,1 cm ·
  50%: 78,3 cm · 75%: 83,3 cm · 85%: 85,6 cm · 95%: 88,0 cm.
- % de grasa corporal de referencia (método Kerr, 5 componentes):
  mujeres activas 29,6% (DS 4,2); hombres activos 21,6% (DS 4,1).
- IMC de referencia: hombres 23,0 kg/m² (DS 2,3), mujeres 22,5 kg/m²
  (DS 3,2) — ambos dentro del rango "normal" OMS (18,5-24,9).
- Somatotipo promedio (Heath-Carter): mujeres endo-mesomórfico (Endo
  4,1 · Meso 4,2 · Ecto 2,1); hombres meso-endomórfico (Endo 2,7 · Meso
  5,1 · Ecto 2,5) — en ambos predomina el componente mesomórfico
  (robustez músculo-esquelética).
- **Uso recomendado**: sirve para ubicar la cintura o el % de grasa de
  un cliente activo dentro de una distribución real de personas
  activas y sanas (no solo contra el umbral de riesgo OMS), y para
  fijar metas de cintura con base en percentiles de gente activa en
  vez de un número arbitrario — por ejemplo, moverse del percentil 50
  hacia el 25 o el 15 como meta realista, nunca hacia el 5% como
  objetivo por defecto.
- **Limitación importante**: la muestra tiene 20-29 años — es la mejor
  referencia de "persona físicamente activa" que tenemos, pero no está
  ajustada a otras edades. Usarla como referencia direccional en
  clientes fuera de ese rango etario, dejando claro que no es una
  medición hecha en su mismo grupo de edad.

### Salud y poblaciones especiales: sobrepeso, obesidad y diabetes

- Clasificación OMS por IMC: sobrepeso 25,0-29,9 kg/m²; obesidad ≥30
  kg/m². El riesgo metabólico (triglicéridos, insulina, presión
  arterial) ya sube de forma clara en el rango de sobrepeso, no solo en
  obesidad franca; 27 kg/m² es un umbral práctico de alerta temprana de
  insulinorresistencia.
- **Diabetes — nunca entrenar a un cliente diabético sin evaluación
  médica previa**, obligatoria en hombres mayores de 40 años y mujeres
  mayores de 50, o con factores de riesgo coronario (hipertensión,
  colesterol alto, tabaquismo, antecedentes familiares tempranos).
  Contraindicación absoluta de esfuerzo: presión arterial mayor a
  200/120 mmHg o arritmia ventricular no controlada.
- Ejercicio recomendado en diabetes: aeróbico de baja intensidad y
  larga duración (caminar, nadar, bici), con frecuencia cardíaca menor
  al 80% de la máxima. Progresión segura: inicio (4-6 semanas, 3
  veces/semana, menos de 45 min, menos del 50% FC máx.) → mejora (5-6
  meses, hasta 70-80% FC máx., 60 min) → mantenimiento (desde el 6º mes,
  de por vida).
- Un solo entrenamiento mejora la sensibilidad a la insulina durante
  12-24 h, pero el beneficio sobre el control glucémico se pierde a las
  72 h de la última sesión — con un cliente diabético la regularidad
  (mínimo 3 veces/semana) no es negociable, entrenar de forma
  esporádica no sirve.
- El miedo a la hipoglucemia es una de las principales barreras
  psicológicas que alejan a un cliente diabético del ejercicio —
  conviene conversarlo explícitamente al motivarlo, no solo entregarle
  la rutina.
- **No improvisar cifras de ajuste de insulina o de manejo de glucemia
  durante el ejercicio** — ese detalle no se pudo leer completo del
  manual fuente; para un cliente diabético, la pauta específica siempre
  debe venir de su propio equipo médico.

## Catálogo de recetas — Comidas Saludables (regla permanente)

`comidas-saludables.html` es el **catálogo único y oficial** de recetas nutritivas para WGYMADNSPORT.

Sitio en vivo: https://encaladasara363-lang.github.io/wgymadnsport-archivos/comidas-saludables.html

Siempre que el usuario pida agregar una nueva receta de comidas saludables (más allá de Empanadas de Carne Picada de Pino):

1. **Agregar como nuevo `<details class="product">` dentro del `.sections`** — antes del bloque `.next` (que dice "Tu próxima receta aparecerá acá").
2. **Estructura obligatoria por receta:**
   - `<summary>` con nombre, categoría (tag) y ícono de carpeta
   - `<p class="sub">` con descripción breve (1-2 líneas)
   - **Sin bloques de stats ni macros** — solo descripción
   - `<h3>Ingredientes</h3>` desglosado por grupos con funciones nutricionales
   - `<h3>Preparación</h3>` en pasos numerados con técnica detallada
   - `<div class="note">` con tip técnico o consejo final (opcional)
3. **Mantener el mismo diseño visual WGYM ADN SPORT** — fondo negro, acentos rojo/dorado, tipografía Fraunces + Inter
4. **Sin frameworks externos** — HTML + CSS puro, solo Google Fonts
5. **Actualizar el contador en status-bar** — cambiar `<span class="status-count">` al número total de recetas y el nombre de la `status-label` a la última receta agregada
6. **Publicar directamente en `main`** — no esperar PR ni rama de desarrollo, para que quede reflejada inmediatamente en el sitio en vivo
7. **Confirmarle al usuario el link en vivo** y la receta agregada al cierre

## Hojas de recetas para imprimir: conservante y duración (regla permanente, desde 30-11-2026)

La dueña pidió (30-11-2026: "la duración siempre haz lo mismo con todas mis recetas") que **toda hoja de receta para
imprimir** (galletas, queques, waffles, etc.) lleve siempre: **propionato de calcio** en los secos (0,1-0,3 % del peso
de harinas y polvos, máx. 1 g; ej. 0,5 g para ~165 g, 0,3 g para ~115 g), **sorbato** solo si la receta tiene relleno
húmedo (40 gotas de su solución, como en sus rellenos), y un recuadro verde «⏳ Duración» con: días con conservante en
frasco/bolsa cerrada y lugar fresco, «con calor, en el refrigerador», congeladas 2 meses, y días sin conservante.
Referencias: galleta New York normal 7-10 días (sin: 3-4); mini snickerdoodles 10-14 (sin: 5-6); rellenas 7-10 (sin: 3-4).
Las hojas se arman en HTML A4 de una sola página, se pasan a PDF y se le envían; no se suben al repo.
Los ingredientes van **siempre en este orden: Húmedos primero, después Secos** (y al final extras: relleno, baño, cobertura),
en las hojas y en las recetas del chat (la dueña, 02-12-2026).
**Toda receta lleva sus calorías y macros (01-01-2027, la dueña: "a todas mis recetas ponle sus macros"):** kcal, proteína, carbohidratos y grasa por porción (y cuántas porciones rinde), en el chat, en las hojas y en «Mis dulces»; si son aproximados, decirlo.

## Estilo deportivo del mesón y Control Físico (desde 07-10-2026)

A pedido de la dueña ("me encanta el diseño de la caja"), `control.html` y
`control-fisico.html` cargan `estilo-deportivo.css` (el mismo estilo de la
Caja nueva: logo grande, franja roja/dorada, títulos en Rubik Distressed con
barra roja inclinada, números en Anton, botones en Barlow Condensed cursiva).
Es solo una capa de apariencia encima de su CSS propio: no toca el
funcionamiento. Si se cambia, subir el `?v=` del enlace en los dos archivos.
Desde el 07-10-2026 (v=2) también da estilo a las tablas: la planilla de
socios (`table.socios`) y el historial de mediciones (`.hist table`).
Desde el 07-10-2026 (pedido de la dueña) el panel "Socios del gimnasio" de
`control.html` ya no trae "Planilla Excel" ni "Buscar lista nueva";
"Restaurar del sitio" y "Cargar respaldo" quedan chicos al final de la
tabla, bajo "Solo si algo falla:" (`.emergencia`). También se sacó "Ver
estado" del buscador "¿No alcanzó a escanear?": se elige tocando la
sugerencia o con Enter. Desde el 11-11-2026 (la dueña: "el no alcanzó a escanear lo puedes poner ahí") ese buscador va arriba del cuadro «Último ingreso», justo bajo la franja roja/dorada. A su lado va el botón rojo «＋ Nuevo socio» (`#bNuevoArriba`, abre la misma ficha que `#bNuevo` de «Socios del gimnasio», que quedó escondido porque la dueña usa solo el de arriba; al lado va también «🚪 Marcar salida a todos (N)» (`#bSalidaTodos`, aparece solo cuando el panel lo ofrece, copia su texto y lo aprieta; el `.ing-todos` del panel queda escondido en el mesón, la tablet sigue igual; la dueña: "ponlo arriba con un botón igual que el de nuevo socio"); la dueña: "agregar nuevo socio lo puedes poner más arriba"). Ese buscador de arriba sirve para todo (la dueña eligió juntarlo con «Buscar por nombre o apellido»): dice «¿No alcanzó a escanear? Busca aquí…» (la dueña quiso volver a ver «No alcanzó a escanear») y al elegir a alguien muestra «Registrar ingreso» y «Renovar / editar ficha»; el día del contador (`marcarDia`) se cuenta recién al tocar «Registrar ingreso», no al buscar. Desde el mismo día (la dueña mostró el buscador «Buscar por nombre o apellido»: "ese") el panel «Socios del gimnasio» completo va arriba, justo después de «Último ingreso» y antes de «Ingresos de hoy»; «Pase diario» bajó a después de «Ingresos de hoy», antes de los contadores de socios (la dueña: "no lo uso tanto"); **desde el 31-12-2026 el «🎟 Pase diario» va arriba, junto a «Marcar salida a todos» (`.pase-arriba` dentro del `.manual` de arriba), y se sacó el de abajo** (la dueña: "ponlo por ahí… y borra el otro que está más abajo"); su tabla se desliza dentro del cuadro (`.tscroll` máx. 420 px, encabezado fijo) para no empujar todo hacia abajo. Desde el 07-10-2026 la tablet (`pantalla.html`) también
carga `estilo-deportivo.css`: al cambiar el `?v=`, cambiarlo en los TRES archivos.
**📁 Ingresaron hoy (11-11-2026, la dueña: "una lista que se abra así como ver ranking… que vaya quedando abajo las personas que van ingresando"):** en `control.html`, bajo el cuadro «Último ingreso» (columna `.hero-col`), carpeta `#ultCarpeta` (clase `rank-carpeta`) con todos los ingresos de hoy del último al primero (hora, nombre y estado con `notaIngreso`; pase diario marcado), y en el título el total y el último que entró. Sale de `panelIngresos.filas()` (`pintarUltimos`, cada 3 s); tocar una fila la muestra en el cuadro. El equipo recuerda si quedó abierta (`wgym_ult_abierto_v1`).
**Mesón rosado como la tienda (11-11-2026, la dueña: "el mesón en este mismo diseño, letras y todo"):** `control.html`
carga además `meson-rosa.css` (mesón, tablet y, desde el mismo día, `control-fisico.html`, con su 🎨, el buscador `#qSocio` celeste y el botón Mujer/Hombre elegido en rosado `#F48FB1`, y las etiquetas «% grasa / IMC» bajo la fecha en 24 px con borde y colores fuertes (la dueña: "más visible"); la dueña: "también cambia el diseño en control físico"; al cambiar su `?v=`, cambiarlo en los TRES): con `<html class="rosa">` (por defecto) fondo rosado
pastel, cuadros claros sin fondos negros, letra Atkinson Hyperlegible en negrita, todo en MAYÚSCULAS y `zoom:1.2`. El botón 🎨
arriba a la derecha vuelve al negro solo en ese equipo (`wgym_meson_tema_v1`). **La tablet (`pantalla.html`) también lo carga desde el mismo día** (la dueña: "en la tablet no se cambió el diseño"); su 🎨 va arriba a la izquierda. El cuadro «Último ingreso» va con letras grandes (cuadro compacto, con poco espacio entre líneas y sin alto mínimo; nombre 52 px en el mesón, el resto 20-28 px; la dueña: "el cuadrado está muy grande"; con 80 px el nombre le pareció demasiado grande; la dueña: "eso está muy pequeño"); en la tablet (`html.tablet`) sin zoom y el nombre con `clamp(28px,4.4vw,52px)` sin cortar palabras (la dueña: "se pierde el nombre"); no usar `max(1em,…)` en `p`, porque achica los textos que traen su propio tamaño. Desde el mismo día (la dueña: "no se ve que es la misma tipografía")
los títulos de sección, nombres y casilleros también van en Atkinson (sin letra rugosa ni angosta, salvo «Control de Acceso»),
con letra mínima de 18 px en textos y botones. Las tablas del ranking y de ventas WGYMNUTRI (`.rank-tabla`) van con letra vino y los días en Anton fucsia de 28 px (la dueña: "esos números no se ven casi nada"; el dorado claro no se leía sobre el rosado). Encabezado chico (la dueña: "achicar esa parte"): logo de 150 px, sin «WGYMADNSPORT Tocopilla», título 24 px y el aviso vacío de «Copiar lista» escondido. Lo que se escribe en los casilleros va en vino con `!important` (`#qPuerta`/`#paseNombre` traían blanco de `estilo-deportivo.css` y la dueña creía que «no me deja escribir»). Cada buscador con su color pastel (la dueña: "diferencia con colores pasteles clarito"): «¿No alcanzó a escanear?» celeste, «Pase diario» menta y «Buscar por nombre» de Ingresos de hoy lila. Desde el mismo día (la dueña: "en todos los buscadores") también «Buscar por nombre o apellido» de Socios en durazno y, en `tienda.html`, «O busca por nombre» de Vender celeste, «Buscar producto» del Inventario lila y el de Armar pack menta. El panel «Ingresos de hoy» (`ingresos.js`) también va grande en rosado: «Marcar salida a todos» 20 px en fucsia, nombre 24 px, hora y vencimiento 19 px con verde/dorado/rojo oscuros, botón «Marcar salida» 18 px (la dueña: "las letras tan pequeñas"). En el celular (ancho ≤700 px) sin zoom y el «Último ingreso» más chico: nombre `clamp(24px,8vw,34px)`, nunca cortando palabras (la dueña: "no la quiero tan grande"; salía «CARVAJA / L»).
**La Caja (artifact «Caja WGYM») también en rosado (11-11-2026, la dueña: "también mismo diseño en la caja"):** mismo fondo
rosado pastel, cuadros claros, letra Atkinson en negrita y MAYÚSCULAS (variables de color redefinidas al final de su `<style>`);
los números siguen en Anton y «Caja del gym» en Rubik Distressed. Al cambiarlo, subir su `?v=`.

## 🛒 Tienda WGYM — ventas e inventario de productos (desde 24-10-2026)

La dueña volvió a vender productos en el gimnasio (bebidas, suplementos, accesorios, snacks y ropa deportiva;
empezó con $100.000 de inversión y quiere duplicarla). `tienda.html` es solo para ella: pide la clave de
administración (la misma del mesón, `wgym_clave_admin_v1`). Todo se guarda en la planilla (hojas «Tienda
productos» y «Tienda movimientos», acciones `tienda*` de `docs/apps-script/Ingresos.gs`, **Versión 25 desde el 26-10-2026** (ver «Cierre de caja» más abajo; antes Versión 24, instalada el 24-10-2026)). Celular y compu ven el mismo inventario.
- **🛒 Vender:** escanear (desde el 24-10-2026 una lectura por vez: suma 1 y se cierra solo; la dueña: "se queda ahí marcando
  todo el rato"; un código desconocido deja la cámara abierta con «Crear producto»); desde el 27-10-2026 (la dueña: "si alguien me compra 5 prendas… que vaya sumando") hay además el botón amarillo «📷 Escanear varias» (`abrirEscaner(…, true)`): la cámara queda abierta, cada código suma a la venta con bip y aviso, arriba dice «🧾 En la venta: N productos · $total» y se cierra con «✅ Listo», códigos parados (botellas de pie): el lector del iPhone prueba una vuelta acostada y otra girada, y bajo la cámara va «📸 ¿No lo lee? Saca una foto del código» (`leerFotoCodigo`, lee la foto acostada y parada; 24-10-2026, la dueña no podía escanear el Powerade de pie), buscar por nombre,
  cantidades, cambiar precio de una línea (descuento), medio de pago (efectivo, transferencia, tarjeta, fiado con
  nombre) y «Cobrar». La venta se descuenta al tiro en el teléfono y se envía a la planilla; sin señal queda en
  `wgym_tienda_pend_v1` y se reenvía sola (cada venta lleva un id: nunca se descuenta dos veces).
- **📦 Inventario:** producto nuevo (nombre, categoría, detalle/talla/sabor, código, costo, precio con sugeridos
  +50 %/+70 %/el doble redondeados a $100, stock inicial, aviso de stock bajo), «Llegó mercadería» (suma stock y
  actualiza el costo), «Ajustar stock», ocultar. Muestra cuánto gana por unidad y el valor de la bodega.
- **📊 Resumen:** hoy / semana / mes / todo: vendido, ganancia (precio − costo), unidades, por medio de pago,
  lo que más se vende, lista de ventas con 🗑 anular, «🧮 ¿Cómo repartir la plata?» (24-10-2026, la dueña: "la ganancia que me queda para mí y la que se debería invertir": el costo de lo vendido va «para reponer», la ganancia se parte en «para ti» 30/50/70 % —guardado en el equipo `wgym_tienda_reparto_v1`— y «para invertir», con un ejemplo con un producto real), cada categoría como caja aparte (24-10-2026, la dueña: "los snack son una recaudación aparte para seguir comprando más snack"): fila «📦 Toda la tienda / 🍫 Snacks / …» que filtra todo el Resumen; con una categoría elegida, «💼 Caja aparte de …» muestra lo gastado en esa mercadería, lo juntado con sus ventas y cuánto falta para recuperarlo; el reparto (0/30/50/70 %) se recuerda por categoría; **la dueña quiere el 30 % de la ganancia** (por defecto 30 %, 24-10-2026) y «📅 Tu parte, mes a mes» junta la ganancia de cada mes (cada categoría con su %) para que el día 1 saque su parte del mes anterior, mercadería que llegó, y «💰 Tu inversión»: invertido vs.
  ganado, con la barra para duplicar la plata.
- **Categorías del Inventario como botones grandes (08-11-2026, la dueña: "así como dice Armar pack"):** en vez de la fila deslizable de pastillas, `.grid2` de botones `.btn` con ícono, nombre y cantidad de productos («📦 Todos (N)»); la elegida va en rojo (`.btn.rojo`).
- **📅 Ventas de cada día (08-11-2026, la dueña: "un lado donde me aparezcan las ventas diarias que yo pueda ver"):** cuadro dorado arriba de 📊 Resumen (`htmlVentasDia`/`ventasPorDia`): los últimos 14 días con venta (hoy siempre, con ⭐), total en grande, cantidad de ventas y ganancia; respeta la categoría elegida. Al tocar un día, `verDia` muestra vendido, ganancia, medios de pago y cada venta con su hora.
- **🗑 Ocultar que no se deshace solo (10-12-2026, la dueña: "lo oculto y se vuelve a poner"):** «Guardar» de la ficha no mandaba
  `activo`, y el Apps Script lo guardaba como «sí»: cualquier Guardar volvía a activar un producto oculto. Ahora la ficha manda
  `activo:false` si el producto está oculto (también «Llegó mercadería»), el botón «🗑 Ya no lo vendo (ocultar)» va ANTES del
  «💾 Guardar» pegado abajo y el producto se esconde al tiro (si la planilla falla, vuelve a aparecer con el aviso).
- **🗑 Borrar productos de verdad (10-12-2026, la dueña: "quiero un botón donde pueda borrar las cosas que ya no vendo, no
  ocultar sino borrarlo"):** con la **Versión 31 del Apps Script** (`tiendaBorrar`, hoja «Tienda borrados»; pendiente que la
  dueña la instale, volver atrás: Versión 30) el botón de la ficha dice «🗑 Borrar producto (ya no lo vendo)» y saca la fila
  de la planilla (`borrarProducto`); en 📦 Inventario, «🗑 Borrar productos ocultos (N)» (`verOcultos`) borra los que ya
  estaban ocultos, de a uno o todos. Las ventas anteriores siguen en el resumen en su sección (`catDeMov` usa `S.borrados`).
  Sin la Versión 31, el botón sigue ocultando como antes.
- **📒 Fiados:** quién debe y cuánto; «Pagó» con el medio de pago. **«📒 Fiado» en cada venta de 📊 Resumen (27-10-2026, la dueña ya había cobrado una venta y no supo dejarla fiada):** `formAFiado` pide quién debe y cuánto pagó; anula la venta y la vuelve a anotar igual como fiado (lo pagado va como abono).
- **🏷 Códigos:** a lo que no trae código le crea un EAN-13 propio que empieza con 200 (rango de uso interno) e
  imprime etiquetas A4 de 3 × 8 con nombre, precio y código (`svgEAN`; probado: ZXing las lee). Desde el 26-10-2026 se elige el tipo de hoja: A4 de 3 × 8 (24) o la hoja adhesiva **chica de 5 × 7 cm, lisa** que usa la dueña (2 etiquetas de 5 × 3,5 cm por hoja con línea para recortar; clase `.fchica` y página 50 × 70 mm puesta al imprimir en `#pagEtq`); el equipo recuerda la elección (`wgym_tienda_etq_formato_v1`). El detalle (color · talla) va en una franja negra propia bajo el nombre, también en la lista para elegir (24-10-2026, la dueña: "a los short ponle el color en el código de barra"). La lista para elegir etiquetas muestra la foto de cada producto (`.etq-ph`; si no tiene foto, el ícono de su categoría).
- **Cargar productos que manda la dueña (24-10-2026, ella: "quiero que todos los productos que te empiece a mandar tengan
  su inventario solito… yo soy un desastre para administración"):** Claude NO puede escribir en la planilla (el script
  está bloqueado desde la sesión); por cada producto le manda un enlace
  `tienda.html?nuevo=1&n=…&cat=…&det=…&costo=…&precio=…&min=…&foto=img/tienda/<archivo>.jpg&cod=auto` (y `stock=` si
  dijo cuántos tiene) que abre «Producto nuevo» con todo escrito (`usarEnlace`); ella pone la cantidad y toca Guardar.
  `cod=auto` crea el código propio 200… si no trae código; si trae, poner el número en `cod`. Si ya existe ese nombre
  + detalle, abre ese producto para editar (no duplica). La foto se guarda achicada (≤500 px de alto) en `img/tienda/`.
  Productos cargados: Agua purificada WOL 500 ml (costo $750, venta $1.000; 22 unidades; código 2000000000015).
  Powerade Frozen Blast 1,1 L (24-10-2026, pack de 6 a $8.501 → costo $1.417 c/u; venta sugerida $2.000; foto
  `img/tienda/powerade-frozen-blast-1l.jpg`; trae código de barras propio: se escanea en la ficha).
  Trident Infinit Spearmint 14 unidades (24-10-2026, Snacks: costo $1.000, venta $1.500, 6 unidades, código 7622201677756,
  foto `img/tienda/trident-infinit-spearmint.jpg`). Trident Infinit Peppermint (mismo costo/precio, código 7622201678036, foto `img/tienda/trident-infinit-peppermint.jpg`).
  Barra En Línea Proteína relleno coco, 13 g de proteína (Snacks, código 7804000003237, foto
  `img/tienda/barra-enlinea-proteina-coco.jpg`; costo $1.000, venta $2.000).
  Barra En Línea Coco cubierta con cacao, sin azúcar añadida, 34 g (27-10-2026, Snacks; distinta de la «Proteína relleno coco»; costo $800, venta $1.500 sugerida, 5 unidades; código real 7804000002711; foto `img/tienda/barra-enlinea-coco-sin-azucar.jpg`: envoltorio y barra partida sobre el banco negro, ChatGPT + logo).
  Alfajor En Línea sin azúcar añadida, bañado en cacao, relleno con manjar, 45 g (27-10-2026, Snacks; caja de 4 a $3.500 → costo $875 c/u; venta $1.500 sugerida, 4 unidades; código real 7804000003404; foto `img/tienda/alfajor-enlinea-sin-azucar.jpg`: envoltorio y alfajor partido sobre el banco negro, ChatGPT + logo).
  Barra En Línea Energy + Proteína chocolate 40 g, 15 g de proteína, con cafeína y taurina (26-10-2026, Snacks; caja de 4 a $5.300 → costo $1.325 c/u; venta $2.000; 4 unidades; código real 7804000003589; foto `img/tienda/barra-enlinea-energy-proteina-chocolate.jpg`: barra sobre el banco negro, ChatGPT + logo).
  Power Mix frutos secos 50 g (26-10-2026, Snacks; nombre puesto por Claude a pedido de la dueña: "ponerle algún nombre, está muy fome así"; bolsita sin marca: nueces, almendras, avellanas, maní, pasas rubias y fruta deshidratada; costo $600, venta $1.000, 6 unidades, código propio 200…; foto `img/tienda/power-mix-frutos-secos.jpg`: bolsa sobre banco negro en el gimnasio (ChatGPT) + franja roja/dorada «POWER MIX» en Rubik Distressed y «FRUTOS SECOS · 50 G» en Anton amarillo, hecha con ffmpeg).
  Maní sin sal 50 g (26-10-2026, Snacks; costo $600, venta $1.000, 4 unidades, código propio 200…; foto `img/tienda/mani-sin-sal.jpg`: igual que el Power Mix, franja «MANÍ POWER» + «SIN SAL · 50 G»).
  Choco Rice Fit (27-10-2026, Snacks; nombre puesto por Claude: bolsita con 2 galletas de arroz cubiertas de chocolate sin azúcar, una con coco sin azúcar y otra con láminas de almendra; costo $500, venta $1.000, 4 unidades, código propio 200…; foto `img/tienda/choco-rice-fit.jpg`: bolsita sobre el banco negro (ChatGPT) + logo + etiquetas amarillas «COCO SIN AZÚCAR» y «CON ALMENDRAS» + franja roja/dorada «CHOCO RICE FIT» en Rubik Distressed y «GALLETAS DE ARROZ · CHOCOLATE SIN AZÚCAR» en Anton amarillo).
  Score Radical White sin azúcar, lata 473 ml (26-10-2026, Bebestibles; costo $1.200, venta $2.000, 3 unidades; código real 0798190273884; foto `img/tienda/score-radical-white.jpg`: lata con gotitas sobre el banco negro en el gimnasio, hecha en ChatGPT, + logo).
  Score Gorilla Zero libre de azúcar, lata 473 ml (26-10-2026, Bebestibles; costo $1.200, venta $2.000, 3 unidades; código real 0798190253787; foto `img/tienda/score-gorilla-zero.jpg`, igual que la Radical White).
  Monster Energy Ultra sin azúcar, lata 473 ml (27-10-2026, Bebestibles; costo $1.900, venta $2.500, 1 unidad; código real 0070847021964 (UPC 070847021964); foto `img/tienda/monster-ultra-sin-azucar.jpg`: lata con gotitas sobre el banco negro, ChatGPT + logo).
  Monster Energy Ultra Paradise sin azúcar, lata 473 ml (27-10-2026, Bebestibles; costo $1.900, venta $2.500, 1 unidad, igual que la Ultra blanca; código real 0070847035206; foto `img/tienda/monster-ultra-paradise.jpg`, igual que la Ultra blanca).
  Recarga de agua 1 litro (27-10-2026, Bebestibles; bidón Benedictino de 20 L con dispensador ≈$7.000 → 20 recargas de 1 L, costo $350, venta $500; cada recarga es 1 unidad del stock, al comprar otro bidón «Llegó mercadería» +20; código propio 200… pegado en el bidón; foto `img/tienda/recarga-agua-1-litro.jpg`: bidón sobre el banco negro llenando una botella, ChatGPT + logo).
  Suplementos por porción (24-10-2026): cada porción es 1 unidad del stock; costo = precio del tarro ÷ porciones; el
  tarro lleva una etiqueta 200… propia (cada escaneo vende 1 porción). Pre entreno Mr Hyde Signature Fruit Punch
  (tarro $21.400, 30 porciones → $713; venta $2.000; foto `img/tienda/pre-entreno-mr-hyde-signature.jpg`: tarro en el gimnasio con scoop lleno, shaker con el logo del gimnasio y franja roja/dorada «SE VENDE POR PORCIÓN» en Rubik Distressed, hecha con ffmpeg).
  Batido de proteína (26-10-2026): tarro Clear Protein Double Chocolate 2,3 kg, 65 porciones a $67.000 → $1.031 por porción;
  un solo producto «Batido de proteína» con stock 65 (cada batido descuenta 1 porción), costo $1.591 (proteína + 200 ml de
  leche + ½ plátano + vaso) y precio $4.000 (cremoso); el ganador de masa ($5.500) y «+ creatina» (+$1.000, Ostrovit ≈$110
  la dosis) se cobran cambiando el precio de la línea al vender. Foto `img/tienda/proteina-clear-double-chocolate.jpg`
  (ChatGPT: tarro sobre el banco con batido helado y scoop, + logo + franja «SE VENDE POR PORCIÓN»; FOTO_V 47). **Desde el 26-10-2026 el ganador de masa es un producto aparte** (la dueña: "tienen diferente valor"): «Batido ganador de masa» (costo ≈$2.200: el cremoso + ~$600 de plátano entero, avena y mantequilla de maní; precio $5.500, código propio 200…, misma foto); se carga con stock 0 y **descuenta solo del tarro** (la dueña eligió esa opción): `USA_PORCION`/`basePorcion` en `tienda.html` — cada venta del ganador anota además un «ajuste» de −1 porción en «Batido de proteína» (`ajustePorciones`), al anular la venta la porción vuelve, el inventario muestra «🥤 Sale del tarro · quedan N» y «🛍 Qué comprar» suma sus ventas al tarro. En la venta, los batidos traen el botón «💪 + Creatina $1.000» (`CREATINA_EXTRA`, suma al precio de esa línea). Para otro batido del mismo tarro, sumar su regla a `USA_PORCION`. En la vitrina de la tarjeta el ganador toma lo que quede del tarro de «Batido de proteína» (`renderTienda_`, 27-10-2026: salía SIN STOCK porque su stock propio es 0); si se suma otro batido a `USA_PORCION`, sumarlo también ahí. **Macros de los batidos para los socios (27-10-2026, la dueña: "ponle el cálculo de los macros en los batidos"):** `TIENDA_MACROS` en `tarjeta.html` (mismos valores por vaso de 500 ml que `letreros-batidos.html`: cremoso 315 kcal · 32 g P · 27 g C · 9 g G; ganador 670 · 44 · 74 · 24), sin cantidades de la receta: en la fila sale «🔥 kcal · 💪 g proteína» y en la ventanita el cuadro «Macros por vaso» con los 4 números, lo que lleva y los alérgenos. Si cambia la receta, cambiar los dos archivos. En la ventanita de los batidos va el botón «💪 + Creatina $1.000» (`tiendaVentanita_`, mismo valor que `CREATINA_EXTRA` de la tienda): al tocarlo queda verde «✔ Con creatina», el total suma $1.000 por vaso y el WhatsApp dice «+ creatina». El WhatsApp de «Lo quiero»/«Reservar» termina con el enlace de la foto del producto (`TIENDA_SITIO` + foto; en packs, una por prenda) para que la dueña vea al tiro qué piden (27-10-2026). Letreros de recepción en `letreros-batidos.html`/`.pdf`
  (2 por A4, sin cantidades a pedido de la dueña: "si no lo harán en su casa"); las recetas con cantidades NO se publican.
  Llegan el lunes 26-10-2026 (cargar ese día): Creatina Xtreme Boost en sachet (pack $19.990 con tabletas de pre entreno que
  son para la dueña → costo $1.000 c/u, venta $2.000; foto `img/tienda/creatina-xtreme-boost-sachet.jpg`: caja abierta y dos sobres en el gimnasio, shaker con el logo; franja roja/dorada abajo «VENTA POR SACHET», igual que la del pre entreno, pedida por la dueña) y Creatina Ostrovit 500 g mango por tarro (2 por $22.220 → $11.110 c/u; venta $30.000; foto `img/tienda/creatina-ostrovit-500g.jpg` en el gimnasio, shaker con el logo).
  **Logo del gimnasio en todas las fotos (25-10-2026, la dueña: "ponlo así mismo en todos mis productos, ropa, todo"):** cada foto de
  `img/tienda/` lleva `maquinas-wgymadnsport/comun/logo.png` arriba a la izquierda (34 % del ancho, margen 2,7 %, ffmpeg `overlay`).
  Las fotos actuales YA lo tienen: no volver a ponérselo encima. Toda foto nueva o rehecha lo lleva (el cuadro va a la derecha).
  **«SHAKER NO INCLUIDO» (25-10-2026, pedido de la dueña):** las fotos con shaker (Mr Hyde, Ostrovit, Xtreme Boost) llevan arriba a la derecha
  una etiqueta amarilla `#FFD400` con borde negro y letra negra Anton de 50 px (`contenido/fuentes/Anton.ttf`, ffmpeg `drawtext`; la dueña la pidió «más llamativa»; antes era negra con letra blanca). Toda foto nueva con shaker la lleva.
  Categorías de ropa (24-10-2026, la dueña: "esta es ropa de hombre"): «Ropa mujer» 👚 y «Ropa hombre» 👕 (`catNueva`: lo
  guardado como «Ropa deportiva» se muestra como «Ropa mujer»; en los enlaces usar `cat=Ropa%20mujer` o `cat=Ropa%20hombre`).
  Ropa deportiva de mujer (24-10-2026): cada talla y color es un producto aparte con su código 200… (la ropa no trae
  código). Conjunto Gym Work 3 piezas blanco/negro M ($13.609 → $22.000; desde el 01-11-2026 la foto es el afiche rosado que armó la dueña: «CONJUNTO DEPORTIVO · 3 piezas · polera + peto + short» con vista posterior; ya trae el logo arriba al centro, no se le puso otro; FOTO_V 50), Short scrunch M.Minute negro S (foto `img/tienda/short-scrunch-negro.jpg`, con modelo + cuadro de espalda) y azul oscuro S (foto `img/tienda/short-scrunch-azul.jpg`, igual)
  (pack de 2 por $7.512 → $3.756 c/u, venta $9.000), Conjunto Easithlete negro M ($8.568; foto con la modelo + cuadro de la espalda, 900 px), Leggings Yefecy negro M ($11.001 → $16.000; foto con modelo de frente + cuadro de espalda), Conjunto Easithlete a $15.000; short negro a $10.000. Ropa de hombre: Polera «Stronger every day» negra M ($7.204 → $13.000; modelo hombre de espaldas + cuadro de frente), Polera Rise LYT raglán negra M ($6.701 → $14.000; modelo hombre de espaldas + cuadro de frente; adelante el diseño de espinas ancho; atrás uno distinto, grande, con alas arriba y una punta larga por la columna), Polera Gym Rark «Never give up» negra M ($7.793 → $15.000; modelo de espaldas + cuadro de frente con el toro), Polera de compresión Gym Rark negra M ($7.051 → $13.000; modelo de espaldas: cuernos blancos grandes + franja roja larga por la columna; cuadro con el mismo modelo de frente con «AGILITY», hecho en ChatGPT), Polera «This is my therapy» negra L ($7.323 → $14.000; modelo de espaldas + cuadro de frente; adelante lleva el toro chico en el pecho izquierdo), Musculosa «//Strength» blanca y negra M ($8.000 → $11.000; foto con modelo hombre de ChatGPT), Musculosa «Boston EST.1997» gris M ($8.000 → $12.000), Musculosa Batman blanca M ($8.000 → $11.000). Short Jogging rojo M (25-10-2026, $7.000 → $13.000; foto `img/tienda/short-jogging-rojo.jpg`: modelo de frente con el logo + cuadro de lado con «JOGGING»; ChatGPT usó el modelo de las máquinas, no el de las poleras). Ropa mujer: Polera Cherry rosada crop S ($3.000 → $6.000) y Polera tie-dye negra y blanca crop S ($2.000 → $5.000), Calza flare camuflaje S-M ($7.000 → $10.000; modelo con el camuflaje verde oliva real + cuadro de espalda), Calza leopardo con malla S ($8.000 → $12.000; modelo de frente + cuadro de espalda hecho en ChatGPT), Calza tie-dye azul y amarilla M ($8.000 → $11.000; foto con modelo de lado + cuadro de frente), Calza tie-dye morada y negra con frunce M ($7.000 → $10.000; foto `img/tienda/calza-tie-dye-morada-negra.jpg`: modelo de espaldas + cuadro de frente); Calza tie-dye verde y negra con frunce M (26-10-2026, igual a la morada en otro color; $7.000 → $10.000 como la morada, por confirmar; foto `img/tienda/calza-tie-dye-verde-negra.jpg`: modelo de espaldas + cuadro de frente, ambos de ChatGPT desde la foto de la morada, + logo); Calza tie-dye azul rey y negra con frunce M (26-10-2026, igual a la verde; foto `img/tienda/calza-tie-dye-azul-negra.jpg`); Short tie-dye turquesa y azul petróleo con frunce, M (26-10-2026; $5.000 → $10.000; foto `img/tienda/short-tie-dye-turquesa.jpg`: modelo de frente + cuadro de espaldas, ambos de ChatGPT desde la foto del short negro, + logo); Polera crop deportiva sin costuras azul jaspeada con zonas caladas, M (26-10-2026; $5.000 → $8.500; foto `img/tienda/polera-crop-azul-jaspeada.jpg`: modelo de frente con calza negra + cuadro de espaldas, ChatGPT desde la foto del short turquesa, + logo); Calza estampada azul rey con verde y blanco, tiro alto, M (26-10-2026; $5.000 → $10.000; foto `img/tienda/calza-estampada-azul-verde.jpg`: modelo de frente con top negro + cuadro de espaldas, ChatGPT desde la foto de la polera crop, + logo); Calza sin costuras rosado coral, tiro alto, con paneles de puntitos a los costados, L (26-10-2026; $6.000 → $12.000; foto `img/tienda/calza-rosada-coral.jpg`: modelo de frente con top negro + cuadro de espaldas, ChatGPT desde la foto de la calza estampada, + logo); Top deportivo negro con ribete azul marino y abertura en gota en la espalda (racerback), XS (26-10-2026; $2.000 → $5.000; foto `img/tienda/top-deportivo-negro-gota.jpg`: modelo de frente con calza negra + cuadro de espaldas, ChatGPT desde la foto de la calza rosada, + logo); Top deportivo azul rey con banda elástica celeste (racerback; la banda trae letras de la marca, que no va en el nombre), XS (26-10-2026; $2.000 → $5.000; foto `img/tienda/top-deportivo-azul-celeste.jpg`: modelo de frente con calza negra + cuadro de espaldas, ChatGPT desde la foto del top negro, + logo); Top deportivo gris jaspeado con copas, tirantes regulables y broche atrás, S-M (27-10-2026; $1.500 → $3.500, 2 unidades; foto `img/tienda/top-deportivo-gris-copas.jpg`: modelo de frente con chaqueta negra abierta, calza negra y botella + cuadro con la espalda sobre el banco negro, ambas de ChatGPT, + logo; ChatGPT bloqueó la primera vez y resultó en un chat nuevo pidiendo «top deportivo» con chaqueta encima; FOTO_V 49); Top deportivo palo rosa con tiras cruzadas en la espalda, M, ropa americana (27-10-2026; $2.000 → $5.000, 1 unidad; foto `img/tienda/top-deportivo-palo-rosa-tiras.jpg`: modelo de frente con chaqueta negra abierta + cuadro de la espalda, armada por la dueña en ChatGPT, + logo); Top deportivo fucsia con tiras en la espalda, ropa americana (27-10-2026; $2.000 → $5.000, 1 unidad; talla por confirmar; foto `img/tienda/top-deportivo-fucsia-tiras.jpg`: modelo de frente con chaqueta negra abierta + cuadro de la espalda, armada por la dueña en ChatGPT, + logo); Top deportivo tie-dye pastel con tiras cruzadas en la espalda, M, nuevo (09-11-2026; $4.000 → $8.000, 1 unidad; foto `img/tienda/top-deportivo-tie-dye-pastel.jpg`: modelo de frente con calza negra + cuadro de espaldas, armada por la dueña en ChatGPT, + logo); Short scrunch verde jaspeado sin costuras, tiro alto, M (27-10-2026; misma marca que los shorts negro y azul; $6.000 → $9.000; foto `img/tienda/short-scrunch-verde.jpg`: modelo de frente con top negro + cuadro de perfil caminando, ChatGPT desde la foto del top azul, + logo); Short scrunch coral jaspeado sin costuras, L (28-10-2026; $8.000 → $12.000; foto `img/tienda/short-scrunch-coral.jpg`: modelo de frente con top negro + cuadro de espaldas con el frunce, armada por la dueña en ChatGPT, + logo; la dueña: "se ven de mala calidad las fotos, mejor hazlo tú": prefiere que Claude ponga el logo y cargue la foto, en vez de subirla desde el celular); Falda short lila con vuelos (dos vuelos, pretina cruzada), M (28-10-2026; $9.000 → $13.000; foto `img/tienda/falda-short-lila-vuelos.jpg`: modelo de frente con top negro + cuadro de la falda sobre el banco negro, armada por la dueña en ChatGPT, + logo); Polera crop blanca con estampado de auto rosado en la espalda, M (28-10-2026; $4.000 → $6.000; foto `img/tienda/polera-crop-blanca-auto-rosado.jpg`: modelo de frente con calza negra + cuadro de espaldas con el estampado, armada por la dueña en ChatGPT, + logo); Pantalón cargo LA negro, talla S oversize (25-10-2026, 1 unidad, ya lo tiene: $19.000 → $25.000; foto `img/tienda/pantalon-cargo-la-negro.jpg`: modelo de frente con el logo «LA» + cuadro de espaldas); Pantalón cargo jogger azul marino M (26-10-2026, $8.000 → $14.000; foto `img/tienda/pantalon-cargo-jogger-azul.jpg`: modelo de frente + cuadro de espaldas); Pantalón jogger blanco y rojo M (26-10-2026, $5.000 → $10.000; estampados tipo Jordan/Nike Air: se carga sin «Nike» ni «Jordan» en el nombre; foto `img/tienda/pantalon-jogger-blanco-rojo.jpg`, armada por la dueña con logo; el cuadro de espaldas se cambió el 26-10-2026 por uno fiel al pantalón real: atrás las dos piernas iguales, blanco arriba, panel rojo en V al medio y blanco abajo); Pantalón cargo con cordones gris azulado L (26-10-2026, $8.000 → $14.000; cordón cruzado con ojetillos junto a cada bolsillo; foto `img/tienda/pantalon-cargo-cordones-gris.jpg`, armada por la dueña con logo y cuadro de espaldas); Pantalón deportivo celeste con franjas, talla S oversize (26-10-2026, $15.000 → $20.000; dos franjas blancas a cada costado, «DIRECTION» en el muslo, tobillos con cordón; foto `img/tienda/pantalon-deportivo-celeste.jpg`, armada por la dueña con logo y cuadro de espaldas; ChatGPT bloqueó la vista de espaldas hasta que se pidió de perfil en un chat nuevo); Pantalón Wide Leg gris (de punto jaspeado, pierna ancha; nombre «Wide Leg» elegido como forma moderna de decir «patas anchas»), M (26-10-2026, $6.000 → $12.000; foto `img/tienda/pantalon-punto-gris.jpg`: modelo de frente + cuadro de perfil caminando); Pantalón Wide Leg de cotelé crema, M (26-10-2026, $8.000 → $13.000; etiqueta «CARGO PANTS» en el muslo; foto `img/tienda/pantalon-wide-leg-cotele-crema.jpg`: modelo de frente + cuadro de perfil caminando); Pantalón cargo jogger palo rosa, talla S-M (26-10-2026, $8.000 → $12.000; foto `img/tienda/pantalon-cargo-jogger-palo-rosa.jpg`: modelo de frente + cuadro de perfil caminando; se borró «La Administración» que traía la foto de ChatGPT); Polerón jersey 54 negro, M (26-10-2026, $10.000 → $17.500; cuello en V, «54» grande adelante y chico en cada hombro, dos franjas blancas por manga, escudo rojo «1999»; foto `img/tienda/poleron-jersey-54-negro.jpg`: modelo de frente + cuadro de perfil caminando; sin «La Administración»); Top deportivo negro con tiras en la espalda, M (26-10-2026, $5.000 → $9.000; foto `img/tienda/top-deportivo-tiras-negro.jpg`: modelo de espaldas hecha en ChatGPT con la polerón 54 como base, porque con la foto de la modelo de top negro ChatGPT no cambiaba la prenda; cuadro con el top por delante sobre fondo blanco, limpiado en ChatGPT); Visera deportiva blanca tejida (26-10-2026, Accesorios; $5.000 → $8.000; foto `img/tienda/visera-deportiva-blanca.jpg`: modelo con la visera hecha en ChatGPT (bloqueó la primera vez; resultó en chat nuevo) + cuadro con la foto real de la visera recortada sin la etiqueta rosada de otra marca); Cintillo deportivo ancho con nudo, color arena (26-10-2026, Accesorios; $1.000 → $2.500, 2 unidades; foto `img/tienda/cintillo-deportivo-arena.jpg`: modelo con el cintillo hecha en ChatGPT + cuadro con la foto real del cintillo sobre la silla negra); Muñequeras de levantamiento negras con franjas celestes, por par (26-10-2026, Accesorios; $4.000 → $8.000; foto `img/tienda/munequeras-negras-celestes.jpg`: modelo hombre con barra hecha en ChatGPT + logo + cuadro con las muñequeras sobre el banco negro, también de ChatGPT); fotos con modelo hechas por la dueña en ChatGPT. Suplementos en pausa.
  Bebestibles en pausa hasta que llegue más mercadería. Un enlace `?nuevo=1` con un código que ya existe abre ese producto (aunque cambie el nombre). **En los enlaces, todo carácter no ASCII va codificado (á → %C3%A1)**: el de la polera Rise LYT llevaba «raglán» sin codificar, el chat volvió a codificar el enlace y el producto quedó «Polera%20Rise…» en Bebestibles; desde el 24-10-2026 `sinPorcentajes` decodifica los parámetros y `repararCodificados` arregla y vuelve a guardar los nombres que quedaron con %XX.
  **Todo se actualiza solo (24-10-2026, la dueña: "si hago una modificación en el celular, que se cambie igual en el
  computador"):** los datos se piden a la planilla cada 30 s si la página está a la vista y sin ficha abierta, y cada
  minuto (y al volver a la pestaña) se revisa `tienda-version.txt`: si es mayor que `TIENDA_VERSION`, la página se
  recarga sola (no con una ficha abierta ni con productos en la venta actual). **Cada vez que se cambie `tienda.html`,
  subir `TIENDA_VERSION` y `tienda-version.txt` juntos (AAAAMMDDNN).** Desde el 11-11-2026 la recarga sola ocurre una sola vez por versión (`wgym_tienda_tv` en sessionStorage): mientras GitHub publicaba, la tienda se recargaba sin parar.
  **Stock editable en la ficha (25-10-2026, la dueña: "en el stock no puedo editar"):** al editar un producto, el casillero
  Stock se puede cambiar; al Guardar, la diferencia se anota en la planilla como «ajuste» (`tiendaEntrada`, nota «ajuste en la ficha»).
  **🛍 Qué comprar, ⏰ Por vencer y 🧾 Cierre de caja (25-10-2026, la dueña eligió las ideas 6, 7 y 8):**
  - En 📦 Inventario, botón «🛍 Qué comprar (N)» (`queComprar`/`verQueComprar`): con lo vendido en 30 días (`vendido30`)
    muestra lo que está bajo el aviso o alcanza para ≤10 días, sugiere comprar lo vendido en 30 días (mínimo el doble del
    aviso), el costo aproximado, «➕ Ya llegó» y «📋 Copiar lista (para WhatsApp)», sin costos en el texto copiado.
  - Fecha de vencimiento: casillero «⏰ Vence» en la ficha y en «Llegó mercadería» (si cambia, se guarda con
    `tiendaProducto`); bajo la fecha de la ficha, «✕ Quitar la fecha (no vence)» (10-11-2026, la dueña: en el iPhone no podía borrar la fecha; queda vacía y al Guardar se borra en la planilla); botón «⏰ Por vencer (N)» (`porVencer`, 30 días), pastilla «⏰ Vence dd/mm/aa» (amarilla ≤30 días,
    roja «⛔ Vencido») y aviso rojo arriba del inventario si hay algo vencido. El aviso amarillo «⚠️ Quedan pocos: …» se sacó el 26-10-2026 (la dueña: "me sacas ese aviso, no me gusta"); no volver a ponerlo.
  - En 📊 Resumen, arriba, «🧾 Cerrar la caja de hoy» (`formCierre`): esperado = sencillo con que partió (se recuerda en
    `wgym_tienda_fondo_v1`) + ventas en efectivo de hoy + fiados cobrados hoy en efectivo; ella escribe lo contado y ve
    «cuadra / sobran / faltan»; transferencias, tarjeta y fiados del día se muestran aparte. Lista de cierres anteriores.
  - Necesita la **Versión 25 del Apps Script** (columna M «Vence» en «Tienda productos», hoja nueva «Tienda cierres»,
    acción `tiendaCierre`; `tiendaListar` responde `v:25` y `cierres`). Con la Versión 24 la fecha no se guarda (la ficha lo
    avisa) y el cierre queda solo en el equipo (`wgym_tienda_cierres_v1`). **Instalada por la dueña el 26-10-2026 cerca de las 22:05, INGRESOS.gs verificado idéntico al repo vía Drive** (volver atrás: lápiz → Versión 24). La primera vez creó la versión sin pegar el código: revisar siempre en Drive que INGRESOS sea igual al del repo.
  **Casillero «⏰ Vence» SACADO de la ficha y de «Llegó mercadería» el 11-11-2026 (la dueña: "saca donde dice vence"; queda escondido y conserva la fecha ya guardada; no volver a mostrarlo).**
  **Botones «⏰ Por vencer» y «🐢 Ropa que no se vende» SACADOS del Inventario el 11-11-2026 (la dueña: "no lo ocupo"; no volver a ponerlos). También «📦 Mis pedidos» y el «📦 ¿De qué pedido vino?» de la ficha (lo guardado sigue en la planilla).**
  **🐢 No se venden y 📸 Publicación para redes (25-10-2026, la dueña eligió las ideas 2 y 3, sin cambiar el Apps Script):**
  - En 📦 Inventario, «🐢 Ropa que no se vende (N)» (`noSeMueven`/`verNoSeMueven`): SOLO ropa (la dueña: "que solo corran
    las ofertas por la ropa si no se vende en dos meses"; `esRopa`, `DIAS_SIN_VENTA = 60`), prendas con stock y 60 días o
    más sin venta (o sin ninguna desde que llegaron; lo recién llegado no sale; mira los 120 días de movimientos que trae la página),
    ordenados por plata parada a costo, con oferta sugerida (precio −15 % a $100, nunca bajo costo +15 %), «📸 Publicar
    oferta» y «✏️ Cambiar precio».
  - En la ficha de cada producto, «📸 Crear publicación para redes» (`crearPublicacion`/`dibujarPublicacion`, canvas en el
    teléfono): 1080×1350 (publicación) o 1080×1920 (historia/estado), «TIENDA WGYM» en Rubik Distressed, la foto (que ya
    trae el logo; costados con la misma foto borrosa) con borde dorado, etiqueta opcional abajo a la derecha (NUEVO,
    OFERTA, ÚLTIMAS UNIDADES, LLEGÓ), nombre, detalle, precio en Anton dorado (u oferta con el anterior tachado) y franja
    roja con «PÍDELO EN EL MESÓN DEL GIMNASIO» y los DOS WhatsApp. «📤 Compartir» (o descarga si el teléfono no comparte
    archivos) y «⬇️ Descargar». No se sube nada. Para publicarla con Metricool, sigue la regla de las 3 redes y su aprobación.
  El botón «💾 Guardar» de las fichas queda pegado abajo (sticky), siempre a la vista: la dueña cambió el precio del agua
  y no vio el Guardar, que estaba más abajo, y el cambio no se guardó.
  Foto del agua cambiada el 24-10-2026 por la que mandó la dueña (botella WOL con logo) y el 25-10-2026 por una de ChatGPT en el gimnasio, con el logo del gimnasio arriba a la izquierda (`maquinas-wgymadnsport/comun/logo.png`, 380 px, pedido de la dueña) (bebestibles y snacks se rehacen así, sobre un banco de pesas negro con el mismo gimnasio de los modelos); al reemplazar una foto en
  `img/tienda/` con el mismo nombre, subir `FOTO_V` en `tienda.html` (las fotos se piden con `?v=`). Al tocar la foto de un producto se abre en pantalla completa con su nombre (`#fotoGrande`; también en la lista de 🏷 Códigos; botón amarillo «← Volver» o tocar fuera de la foto para cerrar; 24-10-2026, pedido de la dueña). **Fotos con cuadro (25-10-2026, la dueña: "se ve borroso el cuadro"):** foto de la modelo a resolución completa (1402 px de alto) y cuadro arriba a la derecha de 300-400 px de ancho, con nitidez (`unsharp`) y borde dorado `#D4AF37`, sin tapar a la modelo; se arman con ffmpeg desde las fotos originales que manda la dueña. Las capturas de la tienda donde compra se ven mal en el cuadro (la dueña: "se ve la calidad horrible"): lo mejor es que el cuadro sea otra vista del mismo modelo hecha en ChatGPT (así quedó la Stronger: de espaldas + cuadro de frente). La foto del inventario se ve entera
  (`object-fit:contain`, cuadro de 78 × 104 px con fondo blanco), pedido de la dueña. Tarjeta del inventario: foto, nombre, detalle y
  precio arriba; debajo, fila `.pills` con Quedan / Costo / Ganas en letra de 20 px (la dueña: "un poco más grande").
  Si el enlace `?nuevo=1…` trae un producto que ya existe, abre su ficha con los datos nuevos del enlace (ej. otro
  precio) para que ella toque Guardar. La dueña vende el agua WOL a $1.000 (no a $1.200).
  Letras grandes (24-10-2026, la dueña: "haz el zoom más grande que puedas"): `body{zoom:1.22}` (sin zoom al imprimir) y
  pastillas del inventario con letra negra sobre color (Ganas = amarillo, Quedan = verde, poco stock = rojo).
  La categoría «Bebidas» se llama «Bebestibles» (24-10-2026, pedido de la dueña; lo guardado como «Bebidas» se muestra
  como «Bebestibles» y queda así al editarlo). En los enlaces de productos usar `cat=Bebestibles`.
- **🛍 Vitrina en la tarjeta de los socios (25-10-2026, la dueña eligió la idea 1 con la "ventanita"):** cuadro
  `#tiendaCard` en `tarjeta.html` (`renderTienda_`, después del aviso de WGYMNUTRI; oculto con la tarjeta bloqueada) con
  la acción pública `tiendaVitrina` (Versión 25: solo nombre, categoría, detalle, precio de venta, foto y cuántos quedan,
  tope 9; nunca costos). Botones por categoría, 6 productos y «Ver todos», «✔ Disponible» o «¡Quedan N!» (≤3); sin stock,
  foto gris con sello **AGOTADO** y «Pronto vuelve» (vuelve solo al cargar mercadería); «🗑 Ya no lo vendo (ocultar)» del
  inventario lo saca de la tarjeta. «💬 Lo quiero» abre la ventanita (`tiendaVentanita_`: foto grande, precio, cantidad
  −/+ hasta lo que queda, en ropa fija en 1, total) y «💬 Pedir por WhatsApp» (antes «Sí, avisarle a Sara»; la dueña lo cambió el 27-10-2026) abre WhatsApp a +56 9 7519 6394 con «Soy
  NOMBRE APELLIDO… Quiero: N × producto · detalle · $total». El stock solo baja cuando ella cobra en 🛒 Vender. Ropa por
  sexo (la dueña: "me conviene poner todo porque le sirve para regalar"): todos ven toda la ropa, pero primero la de su
  sexo (botón y lista; mismo `coachSexo` de las rutinas) y al final «🎁 ¿Buscas un regalo? Mira la ropa de hombre/mujer»;
  si el sexo no se sabe (nombre de `COACH_DUDA` sin responder), queda el orden normal. Al reemplazar una foto de `img/tienda/` con el mismo
  nombre, subir `TIENDA_FOTO_V` de `tarjeta.html` junto con `FOTO_V` de `tienda.html`. Sin la Versión 25 instalada, el
  cuadro no aparece. **Apagada con `TIENDA_VITRINA_ACTIVA = false` (25-10-2026, la dueña: "no quiero publicar la tienda
  el lunes porque compré ropa en Shein y no sé cuándo me llegaría"):** la Versión 25 se instala igual (vencimientos y
  cierre de caja); la tienda en la tarjeta se enciende (true + subir `TARJETA_VERSION`) solo cuando ella lo pida. **Encendida el 27-10-2026** (la dueña instaló la Versión 27 del Apps Script ese día; INGRESOS.gs verificado idéntico al repo vía Drive; volver atrás: lápiz → Versión 26), con lo que aún no llega marcado «⏳ Llega pronto». **Cerrada por defecto (27-10-2026, la dueña marcó el cuadro de WGYMNUTRI: "debería aparecer así"):** al abrir la tarjeta el cuadro muestra solo «Lo que vendemos en el gimnasio» (ropa nueva/americana, snacks y bebestibles, packs, N disponibles · N llegan pronto) y el botón rojo «🛍 Ver tienda WGYM» (`cerrada()` en `renderTienda_`); al tocarlo se despliega la vitrina, que termina con «▲ Cerrar tienda». **Una fila que se desliza de lado (27-10-2026, la dueña: "no una lista grande para abajo"):** `.tv-grid` es una fila horizontal con `scroll-snap` (2 productos a la vista, «N productos · desliza ➜» arriba), sin «Ver todos». **Sin el nombre de la dueña y letras grandes (27-10-2026, la dueña: "no quiero que aparezca mi nombre… y el llega pronto al lado de nueva… todas las letras más grandes"):** la vitrina dice «te lo guardamos», «Pídelos por WhatsApp» y el WhatsApp parte con «Hola 👋» (sin «Sara»); «✨ Nueva/♻️ Americana» y «⏳ Llega pronto» van juntos en una fila (`tvBadges_`): en la fila de productos el «⏳ LLEGA PRONTO» va una sola vez, en celeste bajo el detalle y sin etiqueta sobre la foto (la etiqueta tapaba el logo; la dueña lo marcó ahí) y en la ventanita va al lado de «Nueva», sin la frase larga de reserva; desde el mismo día (la dueña: "agrandar las letras lo que más puedas") cada producto ocupa el 72 % del ancho (se ve uno y el borde del siguiente) con nombre 26 px, detalle 20, precio 38, botón 23, categorías 21; ventanita con título 32, texto 22 y precio 42.
- **🏷 Ropa VENDIDA (26-10-2026, la dueña: "la ropa que traigo la mayoría es de un modelo cada uno… cuando se venda una
  prenda que se coloque vendido automático y que se quede en la tienda por 15 días y luego la eliminas"):** cada prenda
  se carga con stock 1. Al cobrarla, en 📦 Inventario sale con la foto gris, sello rojo «VENDIDO» y «✅ VENDIDO el dd/mm ·
  se quita en N días» (`ropaVendida`, `DIAS_VENDIDO = 15`); 15 días después de su última venta `activos()` ya no la
  muestra (`retirada`). Solo ropa (`esRopa`) con stock 0 y una venta no anulada; si se anula la venta, el stock vuelve y
  reaparece. No escribe en la planilla. «🛍 Qué comprar» no sugiere volver a comprar ropa agotada. En la vitrina de la
  tarjeta, `tiendaVitrina_` (Versión 25, `ultimaVentaTienda_`) manda `vendido:true` y la tarjeta muestra «VENDIDO» en vez
  de «AGOTADO»; pasados los 15 días la prenda ya no se envía.
- **⛔ SIN STOCK (27-10-2026, la dueña: "cuando se acaba el producto tendría que salir sin stock para que mis socios sepan"):** en 📦 Inventario, todo producto (no ropa vendida, no batido que sale del tarro, no apartado) con stock 0 sale con la foto gris, sello rojo «SIN STOCK» y pastilla «⛔ SIN STOCK · repón con «Llegó mercadería»»; en la búsqueda de 🛒 Vender dice «⛔ SIN STOCK». En la vitrina de la tarjeta el sello dice «SIN STOCK» (antes «AGOTADO») con «Pronto vuelve». Vuelve solo al cargar mercadería.
- **🍦 Categoría «Helados» (31-10-2026, la dueña mandó su catálogo de helados proteicos sin azúcar, endulzados con stevia y alulosa):** en `CATS` de `tienda.html`, `TIENDA_ICONOS` de `tarjeta.html` y `SIN_APARTAR` (no se apartan); la vitrina cerrada dice «🍦 Helados proteicos sin azúcar». 5 sabores con foto sacada de cada página del catálogo (ya traen el logo; no ponérselo encima): Manjarate (`img/tienda/helado-proteico-manjarate.jpg`, 125 g, 176 kcal · 11,9 P · 19,8 C · 5,8 G), Capuchino (110 g, 130 · 10 · 11 · 5), Tropical Coco (130 g, 143 · 9,8 · 14 · 5,3), Banana Choco Maní (130 g, 161 · 10,9 · 16,3 · 5,8; contiene maní) y Berry Cream (130 g, 126 · 9,9 · 12,3 · 3,9). Pistacho Dorado (01-11-2026, afiche aparte de la dueña; ya trae el logo: `img/tienda/helado-proteico-pistacho-dorado.jpg`; 125 g, 184 kcal · 12,5 P · 15,4 C · 8,0 G; costo $1.100, venta $2.000, 3 unidades; con proteína de vainilla; contiene leche y pistacho; el afiche no dice «sin azúcar», por eso no se puso). Pistacho Menta (02-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-pistacho-menta.jpg`; mismos macros que el Pistacho Dorado, 125 g, 184 kcal · 12,5 P · 15,4 C · 8,0 G; contiene leche y pistacho; 3 unidades; costo y precio como el Pistacho Dorado salvo que la dueña diga otro). Oreo proteico (02-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-oreo.jpg`; 130 g, 185 kcal · 12,6 P · 17,7 C · 7,1 G; con proteína de vainilla y 3 galletas tipo Oreo; contiene leche y trigo; 3 unidades; venta $1.500 como los otros). Coco Bombón proteico (02-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-coco-bombon.jpg`; 182 kcal · 10,0 P · 12,7 C · 10,4 G; coco, almendras y chocolate blanco; contiene leche y almendras; 3 unidades a $1.500). Moka White proteico (03-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-moka-white.jpg`; 154 kcal · 9,7 P · 14,3 C · 7,0 G; café y chocolate blanco; contiene leche; 3 unidades a $1.500). Avellana Manjar proteico (03-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-avellana-manjar.jpg`; 163 kcal · 10,0 P · 13,5 C · 7,8 G; avellanas y manjar; contiene leche y avellanas; 3 unidades a $1.500). Banana Split Nuez proteico (03-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-banana-split-nuez.jpg`; 137 kcal · 8,2 P · 12,3 C · 5,8 G; plátano, nueces y chocolate; contiene leche y nueces; 4 unidades a $1.500; en `TIENDA_MACROS` va antes de la regla de «banana» para no confundirse con Banana Choco Maní). Coco Vainilla proteico (04-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-coco-vainilla.jpg`; 140 kcal · 9,8 P · 9,4 C · 6,7 G; coco y vainilla; contiene leche; 3 unidades a $1.500; en `TIENDA_MACROS` va antes de la regla de «coco» para no confundirse con Coco Bombón). Alfajor Crunch proteico (04-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-alfajor-crunch.jpg`; 164 kcal · 9,4 P · 18,3 C · 6,4 G; galleta, manjar y chocolate; contiene leche, trigo y soya; 3 unidades a $1.500). Mango Chía proteico (05-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-mango-chia.jpg`; 111 kcal · 7,8 P · 10,7 C · 3,9 G; mango y chía; contiene leche; 5 unidades a $1.500). Selva Negra proteico (05-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-selva-negra.jpg`; 112 kcal · 8,6 P · 10,5 C · 3,9 G; cereza y cacao; contiene leche; 3 unidades a $1.500). Menta Chips proteico (05-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-menta-chips.jpg`; 140 kcal · 9,7 P · 10,6 C · 6,2 G; menta y chips de chocolate; contiene leche; 4 unidades a $1.500). Brownie Choco proteico (05-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-brownie-choco.jpg`; 165 kcal · 9,5 P · 14,8 C · 7,9 G; brownie y chocolate; contiene leche, trigo y huevo; 3 unidades a $1.500). Maní Bombón proteico (10-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-mani-bombon.jpg`; 175 kcal · 10,9 P · 11,6 C · 9,6 G; maní y chocolate; contiene leche y maní; $1.500). Sueño de Avellana proteico (13-11-2026, afiche de la dueña «Sueño de Nutella» con el logo: `img/tienda/helado-proteico-sueno-avellana.jpg`; en la tienda sin la marca Nutella en el nombre; 137 kcal · 9,4 P · 12,4 C · 5,8 G; hecho con crema En Línea; contiene leche y avellanas; 4 unidades a $1.500). Manjar Café Crunch proteico (13-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-manjar-cafe-crunch.jpg`; 155 kcal · 10,0 P · 15,9 C · 5,9 G; manjar, café y maní; contiene leche y maní; 5 unidades a $1.500). Tiramisú proteico (14-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-tiramisu.jpg`; 143 kcal · 9,7 P · 14,5 C · 4,9 G; café, cacao y bizcocho; contiene leche, trigo y soya; 5 unidades a $1.500). Banana Muss proteico (15-11-2026, afiche de la dueña con el logo: `img/tienda/helado-proteico-banana-muss.jpg`; 201 kcal · 12,2 P · 17,9 C · 7,4 G; plátano; contiene leche y maní; 6 unidades a $1.500; la dueña pidió borrar «con trozos de maní» del afiche (tapado con el fondo); en `TIENDA_MACROS` va antes de «banana split» y de «banana»). Manjarate Nuez proteico (15-11-2026, receta y afiche hechos por Claude a pedido de la dueña: su base + 40 g de manjar con alulosa, 10 g de cacao y 20 g de nueces tostadas; afiche de la dueña (reemplazó el armado por Claude el mismo día) con el logo: `img/tienda/helado-proteico-manjarate-nuez-2.jpg`, nombre nuevo porque el teléfono seguía mostrando la foto antigua guardada; 151 kcal · 8,1 P · 11,1 C · 8,3 G estimados; contiene leche y nueces; 3 unidades a $1.500; en `TIENDA_MACROS` va antes de «manjarate»). Confeti Choco proteico (15-11-2026, la dueña lo hace con M&M's reales, 8 por vaso; bolsa de 510,3 g ≈ 583 lentejas a $9.500 → ≈$130 por vaso; su base de vainilla sin cacao; 136 kcal · 6,8 P · 12,6 C · 6,1 G estimados por vaso, ≈4 g de azúcar añadida de las lentejas: el afiche dice «base sin azúcar», no «sin azúcar»; contiene leche y soya, puede contener maní; desde el mismo día (la dueña: "que sea llamativo al principio del nombre") se llama «Helado proteico M&M's Confeti Choco» (el regex de `TIENDA_MACROS` acepta los dos nombres) y el detalle «Vaso 100 ml»; los enlaces `?nuevo=1` aceptan `porfoto=1`, que busca el producto por su foto para cambiarle el nombre sin duplicarlo; a $2.000 (la dueña subió el precio el mismo día), sin stock por ahora; afiche de la dueña hecho en ChatGPT (con «4 g de azúcar añadida por vaso»), con los números de macros corregidos por Claude (traía los de la primera receta: 146 · 6,9 · 10,1 · 7,8) y el logo arriba a la izquierda: `img/tienda/helado-proteico-confeti-choco-2.jpg`; el afiche dice «con M&M's» porque lleva M&M's de verdad). Choco Balls Crunch proteico (15-11-2026, la dueña lo hace con Balls crocantes En Línea sin azúcar añadida, ≈10 g por vaso; afiche de la dueña hecho en ChatGPT + logo: `img/tienda/helado-proteico-choco-balls-crunch.jpg`; 148 kcal · 7,2 P · 12,1 C · 7,3 G **provisorios** (no se encontró la etiqueta de las Balls; corregir cuando la dueña la mande); $1.500, sin stock). Lúcuma Nuez proteico (15-11-2026, receta de Claude a pedido de la dueña: su base + 25 g de lúcuma en polvo Natplus 1 kg (compró la de $24.396 con envío gratis) + 20 g de nueces tostadas; 144 kcal · 7,3 P · 11,1 C · 7,5 G aproximados (corregir con la etiqueta de la lúcuma si la manda); contiene leche y nueces; $2.000, sin stock; afiche de la dueña hecho en ChatGPT, SIN logo a pedido de ella: `img/tienda/helado-proteico-lucuma-nuez-2.jpg`). Chocolate Dubái proteico (15-11-2026, receta de Claude a pedido de la dueña: base con cacao, centro de crema de pistacho aumentada (25 g de crema + 15 g de leche en polvo + 15 g de crema + 5 g de alulosa) y crujiente de 15 g de Zucaritas sin azúcar con 15 g de chocolate Carat; 182 kcal · 9,3 P · 12,8 C · 9,9 G; contiene leche, pistacho y soya, puede contener gluten; $2.000, sin stock; afiche de la dueña en ChatGPT, sin logo, con los macros corregidos por Claude (traía 161 · 8,2 · 11,1 · 8,8, de antes de aumentar la crema): `img/tienda/helado-proteico-chocolate-dubai.jpg`). Tres Leches proteico (15-11-2026, sabor en tendencia elegido por la dueña, costo $900, receta de Claude: su base + 15 g más de leche en polvo y canela, veta de 15 g de leche en polvo + 20 g de crema + 5 g de alulosa ; rinde 6 vasos; desde el 17-11-2026 SIN bizcocho (la dueña: "es muy rico pero no le viene el bizcocho"): 120 kcal · 6,8 P · 8,6 C · 6,3 G, sin azúcar añadida (antes, con 15 g de bizcocho: 130 · 7,0 · 10,2 · 6,6); contiene leche; afiche con los números nuevos (la foto aún muestra cubitos); $1.500, sin stock; afiche de la dueña en ChatGPT, sin logo: `img/tienda/helado-proteico-tres-leches.jpg`). Matcha Frutilla proteico (15-11-2026, sabor en tendencia elegido por la dueña, receta de Claude: su base + 6 g de matcha y veta de 100 g de frutillas cocidas con 5 g de alulosa y limón; rinde 6 vasos; 92 kcal · 5,9 P · 7,8 C · 4,1 G; ≈30 mg de cafeína por vaso; contiene leche; $1.500, sin stock; afiche de la dueña en ChatGPT, sin logo, con la proteína corregida por Claude (traía 8,1): `img/tienda/helado-proteico-matcha-frutilla.jpg`). **Todos los vasos son de 100 ml (02-11-2026, la dueña): en `TIENDA_MACROS` el campo `por` dice «100 ml» en todos los sabores (los gramos de los afiches eran el peso de la porción).** Los nombres de producto empiezan con «Helado proteico …» porque `TIENDA_MACROS` de la tarjeta los reconoce así (campo `por` = porción del vaso). Precio de venta $1.500 cada uno (la dueña, 31-10-2026); costo y stock por confirmar. **Un solo código para todos los sabores (31-10-2026, pedido de la dueña):** `CODIGOS_GRUPO` en `tienda.html` (`"2001500000000": "Helados"`); al escanearlo en 🛒 Vender (normal o «Escanear varias») se abre «🍦 ¿Qué sabor?» (`elegirDelGrupo`) con la foto y el stock de cada helado, y se suma el elegido (con «varias», la cámara vuelve a abrirse). No se guarda como código de ningún producto. Etiqueta impresa para el refrigerador: 2 por hoja chica de 5 × 7 cm (logo, «HELADOS · PROTEICOS SIN AZÚCAR», código, «TODOS LOS SABORES $1.500»), probada con ZXing.
- **🍦 Solo 14 helados desde el 01-12-2026 (la dueña: "tengo 4 de cada uno, los demás todos los borras"):** Berry Cream, Banana Split (Nuez), Manjarate, Banana Choco Maní, Avellana Manjar, Oreo, Mango Chía, Lúcuma Nuez, M&M's, Capuchino, Coco Vainilla, Pistacho Dorado, Pistacho Menta y Nutella. `HELADOS_SI`/`heladoFuera` en `tienda.html` (dentro de `esWaffle`) y el mismo listado en `renderTienda_` de `tarjeta.html` dejan fuera los demás sabores (siguen en la planilla). Clave = nombre sin «Helado proteico»; si el nombre es solo «HELADO PROTEICO», se usa el detalle (así quedaron Nutella «SUEÑO DE NUTELLA» y M&M's «M&M's CONFETI CHOCO»). Afiches nuevos de la dueña (ChatGPT, mismo diseño que el M&M's, vaso a medio comer con paleta de madera; ya traen el logo) en `img/tienda/helado-v2-<sabor>.jpg`. Precios de los afiches: $2.000 Nutella, M&M's, Lúcuma Nuez, Avellana Manjar (la dueña lo subió el mismo día; su afiche se corrigió a $2.000) y los dos pistachos; $1.500 el resto. Las fotos de estos productos estaban subidas desde el celular (`data:`), así que se cambian con enlaces `tienda.html?nuevo=1&id=<Id de la planilla>&foto=…&precio=…&stock=4`: `id` (nuevo) busca el producto exacto y `stock` (nuevo para productos ya cargados) deja escrito el stock en la ficha; al Guardar, la diferencia se anota como ajuste. Para volver a mostrar un sabor, sumarlo a las dos listas.
- **🥤 Smoothie proteico Choco Banana Cream (05-11-2026, reemplaza al «Batido de proteína» de Clear Protein, que la dueña ya no vende):** Smoothies, vaso de 450 ml, $4.500; receta de la dueña: 200 ml de leche entera sin lactosa, 30 g de proteína Dragon Pharma Protein Phorm chocolate milkshake (carne + whey; tarro 2.268 g a $74.000 → ≈75 smoothies, ≈$979 por 30 g), 70 g de plátano congelado, 60 g de yogur natural sin azúcar, 60 g de hielo, 0,3 g de xantana y stevia opcional; costo ≈$1.580. Foto `img/tienda/smoothie-choco-banana-cream.jpg` (afiche: foto de ChatGPT + logo + cuadro con el tarro Protein Phorm (sin «carne + whey»: a la dueña le pareció feo), para que los socios sepan qué proteína toman, + «SMOOTHIE» grande en dorado con sombra roja (pedido de la dueña) y el sabor en Rubik Distressed blanco, los 4 macros en Anton, $4.500 y la franja roja grande «💪 CREATINA + $1.000 ADICIONAL» a todo el ancho, abajo (texto y tamaño pedidos por la dueña); armado con HTML y Playwright; cada sabor nuevo, igual). Macros en `TIENDA_MACROS` (`/^smoothie proteico choco banana/`): ≈340 kcal · 31 P · 33 C · 10 G, contiene leche. Lleva «💪 + Creatina $1.000» (`esBatido` en la tienda; desde el 15-11-2026, la dueña: "no sale para anotarla", al buscar en 🛒 Vender cada batido/smoothie trae además una fila amarilla «💪 … CON CREATINA · $precio+1.000» que lo suma ya con creatina; en la tarjeta `conCrea` va solo para batidos, smoothies y el granizado: antes salía también en helados y waffle porque usaba `tvMacros_`). El ganador de masa ahora descuenta del tarro del smoothie (`USA_PORCION` base `/^(smoothie|batido de prote)/`; en la vitrina, primero el smoothie).
- **💪 Un solo código «Por porción» (10-11-2026, la dueña: "un solo QR como los helados… smoothie, pre entreno, creatina"):** `CODIGOS_GRUPO` `"2009000000001": "Por porción"`; al escanearlo en 🛒 Vender se abre «💪 ¿Qué lleva?» con todo lo que cumple `esPorPorcion` (smoothies, pre entrenos y granizado y, desde el 10-11-2026 (la dueña: "todo lo que es suplementos"), toda la categoría Suplementos, también los tarros enteros como la beta alanina y la creatina de 500 g), ordenado smoothies → pre entrenos → creatinas → proteínas. **La dueña usa la etiqueta ya impresa del pre entreno Mr Hyde (la del Fruit Punch):** en `alEscanear`, escanear un producto «Pre entreno Mr Hyde…» abre esta misma lista (reemplaza el «¿Qué sabor?» de `FAMILIAS` para el Mr Hyde). **Bebestibles igual (10-11-2026, la dueña tiene impresa la etiqueta del agua):** escanear «Agua purificada WOL…» o «Recarga de agua…» abre «¿Qué bebestible?» con toda la categoría Bebestibles (el agua incluida). **Un código por sección (10-11-2026):** `CODIGOS_GRUPO` suma `"2008000000004": "Bebestibles"` y `"2007000000007": "Snacks"` («¿Qué snack?»). Hoja de etiquetas de 5 × 7 pulgadas con 6 de cada uno de los 4 códigos (POR PORCIÓN 2009000000001, BEBESTIBLES, SNACKS, HELADOS 2001500000000), leídas con ZXing. En la lista «¿Qué…?» el detalle de cada producto (tamaño, ej. «500 ml» / «1 litro») va grande en amarillo (`.gdet`; la dueña: "específico en grande si es de medio o un litro"). La lista va ordenada de menor a mayor tamaño (ml, litros, «litro y medio», gramos; sin tamaño al final) y luego por nombre (`tam`/`porTam` en `elegirDelGrupo`). Etiquetas de 24 por hoja de 5 × 7 pulgadas «SUPLEMENTOS · POR PORCIÓN», leídas con ZXing.
- **🍹 Categoría «Smoothies» (05-11-2026, la dueña: "una sección de smoothies… unos 10 sabores", el primero el Choco Banana Cream):** en `CATS` de `tienda.html`, `TIENDA_ICONOS` de `tarjeta.html` y `SIN_APARTAR`; la vitrina cerrada dice «🍹 Smoothies proteicos». Todos los sabores salen de las porciones del producto «Tarro de proteína …» (Suplementos, stock = porciones de 30 g; `USA_PORCION` `/^smoothie/` → `/^tarro de prote/`); el tarro no se muestra a los socios (la tarjeta lo saca de la vitrina) y cada smoothie toma su stock. Los nombres empiezan con «Smoothie proteico …»; cada sabor lleva su línea en `TIENDA_MACROS`. Un solo código para todos: `CODIGOS_GRUPO` `"2004500000001": "Smoothies"` («🍹 ¿Qué sabor?» al escanear); etiquetas de 24 por hoja de 5 × 7 pulgadas con «SMOOTHIES $4.500», leídas con ZXing. El ganador de masa también sale del tarro (`/^(tarro de prote|batido de prote)/`).
- **🍫 Barrita Choco Maní — YA NO SE VENDE desde el 05-11-2026 (la dueña: "las barritas no las haré más"; se oculta en el inventario con «🗑 Ya no lo vendo»; no volver a ofrecerla). Era (03-11-2026, afiche de la dueña + logo arriba a la izquierda al 22 %, como la creatina: `img/tienda/barrita-choco-mani.jpg`):** Snacks, 28 g, chocolate sin azúcar con almendras y maní; costo $1.000, venta $2.000; código propio 200….
- **🧇 Waffle de arroz, avena y dátil (05-11-2026, receta casera de la dueña, sin topping):** Snacks, 1 waffle belga de su waflera giratoria (≈130 g de masa: harina de arroz, avena, dátil, leche sin lactosa, 12 g de leche en polvo y 30 g de yogur griego por media receta, huevo, aceite de coco); costo ≈$580, venta $1.000 (ella eligió ese precio para vender más), 10 unidades, código propio 200…; foto `img/tienda/waffle-arroz-avena-datil.jpg` (ChatGPT: plato blanco con borde dorado sobre el banco negro, + logo; cambiada el mismo día, FOTO_V 51). Macros en `TIENDA_MACROS` (`/^waffle/`): ≈355 kcal · 12 P · 48 C · 13,5 G; contiene huevo y leche.
- **🍭 Helados de palito FUERA de la tienda desde el 10-11-2026 (la dueña: "bórrame la sección de helados de palito"; no volver a ponerlos):** igual que los waffles, se sacó «Helados de palito» de `CATS`, `CODIGOS_GRUPO` y `SIN_APARTAR` de `tienda.html` y de `TIENDA_ICONOS` y la vitrina cerrada de `tarjeta.html`; `esWaffle` deja fuera de `activos()` todo producto de esa categoría (o «Paletas») o que empiece con «Helado de palito», la vitrina de la tarjeta tampoco los muestra y no salen en «💰 Mi plata». Siguen en la planilla. Antes:
- **🍭 Categoría «Helados de palito» (08-11-2026, la dueña: "hacer una sección de estos helados a $1.000"; primero se llamó «Paletas» y ella pidió «pon helados, no paletas»; eligió una sección aparte de los helados en vaso):** helados proteicos de palito, $1.000 cada una; en `CATS`, `SIN_APARTAR` y `CODIGOS_GRUPO` (`"2001000000005": "Helados de palito"`; `catNueva` y la tarjeta muestran lo guardado como «Paletas» con el nombre nuevo, «¿Qué sabor?» al escanear) de `tienda.html` y en `TIENDA_ICONOS` y la vitrina cerrada («🍭 Helados de palito proteicos sin azúcar a $1.000») de `tarjeta.html`. Los nombres empiezan con «Helado de palito …» (no «Helado proteico …», que es de los de vaso y trae sus macros). Berry Cream (08-11-2026, foto `img/tienda/paleta-berry-cream.jpg`, sticker de la dueña con fondo transparente puesto sobre negro) , Selva Negra (`img/tienda/paleta-selva-negra.jpg`) y Menta Chip (`img/tienda/paleta-menta-chip.jpg`) van con stock 0, como «SIN STOCK» (la dueña: "no le pongas llega pronto, solo sin stock"): los enlaces `?nuevo=1` aceptan `pronto=1`, que marca la casilla. La dueña los guardó con la tienda antigua y quedaron en Bebestibles: todo producto que empieza con «Helado de palito» se muestra en «Helados de palito» (tienda al cargar y vitrina de la tarjeta). Foto común de la sección: `img/tienda/paletas-proteicas.jpg` (afiche de la dueña con 3 paletas, «HELADOS PROTEICOS $1.000» y el logo; ya trae el logo). Banana Split (10-11-2026, sticker de la dueña con el logo: `img/tienda/paleta-banana-split.jpg`; cantidad la pone ella). Coco Vainilla (10-11-2026, sticker de la dueña con el logo, puesto sobre negro: `img/tienda/paleta-coco-vainilla.jpg`; cantidad la pone ella). Sabores al inicio: Banana Choco Maní (7; foto propia `img/tienda/paleta-banana-choco-mani.jpg`, sticker de la dueña con el logo) y Manjar Nuez (4; foto propia `img/tienda/paleta-manjar-nuez.jpg`, sticker de la dueña con el logo); costo y macros por confirmar.
- **🎟 Categoría «Pases diarios» (10-11-2026, la dueña: "que ese ingreso no cuente en la caja de las mensualidades… usarlo en mi tienda para seguir haciéndola crecer con más mercadería"):** producto «Pase diario» ($4.000, costo $0, stock 9999 para que nunca salga SIN STOCK) que se cobra en 🛒 Vender en vez de anotarlo en la Caja; así cuenta en «Mi plata»: 30 % para ella y 70 % a «Disponible para comprar» (sección propia). En `CATS` y `SIN_APARTAR` de `tienda.html`; la vitrina de la tarjeta lo saca (`renderTienda_`). El registro de la persona en el mesón («🎟 Pase diario») sigue igual. En 🛒 Vender, bajo los botones de escanear, va el botón rojo «🎟 Pase diario · $4.000» (`#bPase`) que lo suma a la venta de un toque. Ese mismo día se sacó el botón «Pase diario» de «Anotar» en la Caja (artifact «Caja WGYM»): solo quedan Mensualidad y Gasto; lo anotado antes sigue sumando en sus totales.
- **🧁 Un solo «Muffin proteico» desde el 19-11-2026 (la dueña: "como muffins no más, sin sabores"):** producto «Muffin proteico» (Snacks, $2.300, costo $700, foto `img/tienda/muffins-proteicos.jpg`), cargado con enlace `?nuevo=1`; «Muffin proteico chocolate» y «… frutilla» quedan fuera de la tienda (`esWaffle`; siguen en la planilla). Desde el mismo día los socios lo ven en la vitrina de la tarjeta (solo ese; los de sabor siguen escondidos). Antes:
- **🧁 Muffins en Snacks (11-11-2026, la dueña: "no quiero que lo vean los socios… que descuente material… y la proteína del tarro"; después: "ponlo en snack porque tengo el código listo"):** productos «Muffin proteico chocolate» y «Muffin proteico frutilla» (costo $700, venta $1.500; foto `img/tienda/muffins-proteicos.jpg`, los dos sabores sobre el banco negro, de la dueña + logo) en la categoría Snacks (todo producto que empieza con «Muffin» se muestra en Snacks, `esMuffin`), así salen al escanear el código de Snacks 2007000000007. La vitrina de `tarjeta.html` los saca (nombre que empieza con «Muffin»): solo los ve la dueña. Botón «🧁 Hice muffins» en 📦 Inventario (`formMuffins`): suma al stock lo hecho de cada sabor (ajuste «muffins hechos») y descuenta del tarro Prostar 1/9 de porción por muffin (`PORC_MUFFIN`: 10 g por tanda de 3). En «Mi plata» (`reinversion`), cada muffin vendido suma a «Compraste» de Snacks su costo menos la proteína (ya descontada del tarro). El stock se muestra con 1 decimal (`stockVer`), por las fracciones de porción.
- **Sabor grande en el inventario (13-11-2026, la dueña: "los sabores en letras más grandes"):** en cada tarjeta del 📦 Inventario el detalle (sabor, talla) va en su propia línea de 26 px (`.det-grande`) bajo el nombre, y la categoría queda chica debajo. Desde el mismo día (la dueña: "déjame todos los sabores así") `partirSabor` separa los nombres con prefijo (`PREFIJOS_SABOR`: Helado proteico, Smoothie proteico, Muffin proteico, Pre entreno Mr Hyde Signature, Creatina Xtreme Boost): «Helado proteico Alfajor Crunch» se ve «HELADO PROTEICO» + «ALFAJOR CRUNCH» grande, y el detalle va chico junto a la categoría. En la tarjeta, `tvMacros_` también busca los macros con nombre + detalle (la dueña cargó «Helado proteico» con el sabor en el detalle: Lemon Pai, 138 kcal · 9,4 P · 13,6 C · 5,0 G; Sueño de Nutella).
- **🔑 Categoría «Resina» (09-11-2026, cosas de resina que hace la dueña: "no quiero que salgan en la tienda… quiero anotar ese ingreso… no quiero que los socios lo vean"; primero se llamó «Llaveros», `catNueva` lo pasa a «Resina»):** en `CATS` de `tienda.html` (se venden y suman en Resumen, Ventas de cada día y Mi plata como cualquier producto) pero la vitrina de `tarjeta.html` saca todo producto de categoría «Resina»/«Llaveros» o con «Llavero»/«resina» en el nombre. No ponerla en `TIENDA_ICONOS` ni en la vitrina cerrada. Productos: Llavero de resina pequeño $1.000, Llavero de resina inicial $2.000, Placa de mascota de resina pequeña $1.000 y grande $2.000, Lapicero de resina $3.000 (costo y cantidad los pone ella).
- **🍪 Categoría «Dulces variados» (04-12-2026, la dueña: "un lado de dulces variados para poner lo que vendo y lo que me cuesta hacerlo"):** sus galletas, queques y dulces caseros; en `CATS`, `SIN_APARTAR` y `COLOR_FIJO` de `tienda.html` ; **solo la ve la dueña** (el mismo día: "solo yo"): la vitrina de `tarjeta.html` la saca, como «Resina». El costo de hacerlo va en «Costo» de cada producto, como siempre.
- **🧇 Waffles FUERA de la tienda desde el 07-11-2026 (la dueña: "elimina la sección de waffles"; no volver a ponerlos):** se sacó «Waffles» de `CATS`, `CODIGOS_GRUPO` y `SIN_APARTAR` de `tienda.html` y de `TIENDA_ICONOS` y el texto de la vitrina cerrada de `tarjeta.html`; `esWaffle` deja fuera de `activos()` todo producto de categoría Waffles o que empiece con «Waffle» (no sale en Inventario ni Vender) y la vitrina de la tarjeta tampoco los muestra. Siguen en la planilla; desde el 08-11-2026 (la dueña: "borra los waffles") la caja «Waffles» tampoco sale en «💰 Mi plata». Antes:
- **🧇 Categoría «Waffles» (06-11-2026, la dueña hizo waffles de berries, almendras y cacao y quiere un solo código):** en `CATS` de `tienda.html`, `TIENDA_ICONOS` de `tarjeta.html` y `SIN_APARTAR`; la vitrina cerrada dice «🧇 Waffles caseros sin azúcar añadida». Un solo código para todos los sabores: `CODIGOS_GRUPO` `"2000000100012": "Waffles"` (el mismo de la etiqueta ya impresa del waffle de arroz) → «¿Qué sabor?» al escanear. Los nombres empiezan con «Waffle de …» ($1.000 cada uno). Etiquetas 5 × 7 pulgadas: 8 por sabor con el nombre (WAFFLE BERRIES / ALMENDRAS / CACAO). Los macros de `TIENDA_MACROS` (`/^waffle de arroz/`) son solo del de arroz, avena y dátil; cada sabor nuevo necesita su línea cuando la dueña mande la receta. Fotos `img/tienda/waffle-berries.jpg`, `waffle-almendras.jpg` y `waffle-cacao.jpg` hechas en ChatGPT desde la de berries (06-11-2026, + logo + franja roja/dorada con el sabor; ya traen el logo). Berries 2 unidades, almendras y cacao 8.
- **💪 Creatina por porción en bolsita de 5 g (03-11-2026, afiche de la dueña + logo arriba a la izquierda, más chico (22 %) para no tapar «CREATINA»: `img/tienda/creatina-por-porcion-bolsita.jpg`):** Suplementos, venta $1.000; costo $104 (bolsa OstroVit 100 % Creatine Monohydrate natural de 1 kg a $20.840 ÷ 200 bolsitas de 5 g, sin contar la bolsita); 1 bolsita = 1 unidad del stock.
- **🧊 Pre entreno granizado Fruit Punch (03-11-2026, afiche de la dueña con el logo: `img/tienda/pre-entreno-granizado-fruit-punch.jpg`):** Bebestibles, costo $1.000 (porción + hielo + vaso), vaso a $3.000, «+ Creatina $1.000» (en 🛒 Vender y en la ventanita de la tarjeta). No lleva stock propio: cada vaso descuenta 1 porción del tarro «Pre entreno Mr Hyde Signature Fruit Punch» (`USA_PORCION` en `tienda.html`; la vitrina de la tarjeta toma el stock de ese tarro). Solo adultos, no apto en embarazo ni lactancia.
- **👖 Pantalón deportivo gris jaspeado con franjas negras (03-11-2026):** Ropa mujer, talla S, pierna ancha, «DIRECTION» en el muslo; costo $10.000, venta $15.000, 1 unidad; foto `img/tienda/pantalon-deportivo-gris-franjas-negras.jpg` (afiche rosado de la dueña, ya trae el logo).
- **👖 Pantalón deportivo azul marino corte recto (03-11-2026):** Ropa mujer, talla M, cordón crema y estampado blanco en el muslo; costo $13.000, venta $17.500, 1 unidad; foto `img/tienda/pantalon-deportivo-azul-marino-recto.jpg` (afiche rosado de la dueña, ya trae el logo).
- **📱 Carcasa iPhone 17 Pro con anillo (02-11-2026):** Accesorios, palo rosa, tapa deslizante para la cámara, anillo giratorio 360° y soporte plegable; costo $3.000, venta $10.000, 1 unidad; foto `img/tienda/carcasa-iphone-17-pro-anillo.jpg` (afiche de la dueña, ya trae el logo). El código de barras del paquete es la etiqueta de envío (Code 128 con letras, distinto por paquete): no sirve, se usa código propio 200….
- **📸 Ropa con foto de modelo (06-11-2026, la dueña: "a toda la ropa deja la foto de mujer, de hombre"):** casi toda la ropa tenía en la planilla un afiche rosado con maniquí subido desde el celular (foto `data:`). `fotosConModelo()` de `tienda.html` (lista `FOTOS_MODELO`, nombre o «nombre|comienzo del detalle» → `img/tienda/…`) vuelve a poner la foto con modelo, una vez por equipo y solo hasta el 09-11-2026, de a una prenda y reintentando las que fallen (`wgym_tienda_fotos_modelo_v2` guarda las que ya quedaron; mandadas todas juntas, algunas como la calza coral no se guardaron). El Conjunto Gym Work usa `conjunto-gym-work-modelo.jpg` (la versión con modelo del historial de git). Sin foto con modelo, quedan con su afiche: Short deportivo PUSH up, Short salmón PUSH UP, Tóp chicas super poderosas, Tóp deportivo blanco, Tóp cebra y Polerón hombre.
- **🎥 Videos de la ropa en la vitrina (05-11-2026, la dueña: "lo quiero para mi tienda, para que mis socios vean cómo es la ropa"; no como publicidad):** `TIENDA_VIDEOS` en `tarjeta.html` (comienzo del nombre del producto → `img/tienda/videos/<prenda>.mp4`): la fila muestra la etiqueta roja «▶ VIDEO» sobre la foto y la ventanita reproduce el video sin sonido, en bucle (`tiendaVideo_`, póster = la foto). Videos de 540 px, sin audio, con el logo arriba a la izquierda (30 %); el primero (Conjunto Gym Work, de Grok) se SACÓ el mismo día: Grok le puso rayas blancas a los costados al short, que no las tiene (la dueña: "esas rayas blancas no tiene la calza"); las listas quedaron vacías hasta que llegue un video fiel a la prenda. **Polera Rise LYT (06-11-2026):** `img/tienda/videos/polera-rise-lyt.mp4` = 1,25 s de espalda (video de Grok desde la foto sin logo, en cámara lenta ×1,6) + fundido al video de frente (Grok desde el cuadro de frente agrandado): el primer video de Grok inventó un diseño de pecho relleno que no es el real; con la foto de frente como inicio el diseño se mantuvo. Para prendas con diseño adelante y atrás, hacer un video desde cada lado y unirlos. **Musculosa Boston (06-11-2026):** `img/tienda/videos/musculosa-boston.mp4`, Grok desde la foto de frente sin logo (diseño solo adelante: se pidió que no se diera vuelta), camina y marca bíceps. **Musculosa Strength (06-11-2026):** `img/tienda/videos/musculosa-strength.mp4`, igual que la Boston. **Polera de compresión Gym Rark (06-11-2026):** `img/tienda/videos/polera-compresion.mp4`, UN solo video de Grok desde la foto de espalda que se da vuelta (la dueña: "me gasta crédito"; el frente solo dice AGILITY y salió bien), sin el primer 1,5 s quieto (pedido de ella). Si el frente sale mal, usar la espalda y terminar con la foto de frente con acercamiento, sin gastar otro crédito. **Polera Never Give Up (06-11-2026):** `img/tienda/videos/polera-never-give-up.mp4`: Grok dibujó mal el toro del frente (la dueña: "hizo mal el toro"), así que va 1,1 s de espalda en cámara lenta ×1,8 + fundido a la foto real de frente (cuadro agrandado) con acercamiento suave. **Polera Stronger Every Day (06-11-2026):** `img/tienda/videos/polera-stronger.mp4`, igual que la Never Give Up (Grok cambió el logo chico del pecho). **Polerón hombre negro con capucha (06-11-2026):** `img/tienda/videos/poleron-hombre.mp4`; no tenía foto con modelo: la dueña vistió al modelo de la Boston con el polerón en ChatGPT y luego hizo el video en Grok; se usan solo los primeros 3 s (después Grok volvió café el polerón y el short). **Calza deportiva fucsia (06-11-2026):** `img/tienda/videos/calza-fucsia.mp4`, un solo video de Grok desde la foto limpia (modelo de ChatGPT con la calza cambiada de coral a fucsia) que se da vuelta entera. **Calza estampada tiro alto (06-11-2026):** `img/tienda/videos/calza-estampada.mp4`, igual que la fucsia, desde la foto de la modelo del 26-10 sin logo ni cuadro. **Calza flare camuflaje (06-11-2026):** `img/tienda/videos/calza-flare-camuflaje.mp4`, igual, desde la foto con modelo sin logo del historial de git (commit aca2c56), con el cuadro tapado por fondo difuminado. **Conjunto Gym Work (06-11-2026, segundo intento):** `img/tienda/videos/conjunto-gym-work.mp4`; pidiendo a Grok «plain solid black shorts, NO white stripes on the sides» salió fiel; la dueña subió la foto con logo y cuadro; el cuadro SE DEJA porque muestra la polera blanca, la tercera pieza (la dueña: "ahí muestra la otra prenda"); solo se cambió el logo. **Calza leopardo con malla (06-11-2026):** `img/tienda/videos/calza-leopardo.mp4`, igual que la camuflaje (foto sin logo del commit a23e649). **Calza sin costuras rosado coral (06-11-2026):** `img/tienda/videos/calza-coral.mp4`: Grok inventó la espalda (la dueña: "por detrás no es así"), así que va 1,4 s de frente en cámara lenta ×1,5 + fundido a la espalda real (cuadro de la foto) con acercamiento. **Short scrunch M.Minute azul (06-11-2026):** `img/tienda/videos/short-scrunch-azul.mp4`; la dueña subió a Grok la foto con el cuadro y se tapó con fondo difuminado. Como el negro tiene el mismo nombre, `TIENDA_VIDEOS` acepta `det` (regex sobre el detalle) y `videoDe(n, det)`/`tiendaVideo_` lo revisan; en `tienda.html` la foto grande toma el video del `data-v` de «▶ VIDEO». **Conjunto Easithlete (06-11-2026):** `img/tienda/videos/conjunto-easithlete.mp4`. La dueña propuso subir a Grok la foto CON el cuadro de la espalda y pedirle que lo use de referencia y lo borre ("The small framed picture… shows the BACK… Use it only as a reference… then remove that framed picture"): Grok sí borró el cuadro, pero le inventó un hoyo en la espalda del top, así que se armó con el frente + la espalda real; ese mismo día un segundo video de Grok salió con la espalda fiel y lo reemplazó (cuadro tapado con fondo difuminado). **Calza tie-dye azul y amarilla (06-11-2026):** `img/tienda/videos/calza-tie-dye-azul-amarilla.mp4`; la dueña subió a Grok la captura de pantalla de la tienda (con hora y «Volver»): se recortó solo la foto, se borró el logo y el cuadro, y se puso el logo encima. **Falda short lila con vuelos (07-11-2026):** `img/tienda/videos/falda-short-lila.mp4`: Grok le puso vuelos atrás (la dueña: "atrás no es así… por detrás es lisa": los dos vuelos van solo adelante y la espalda es lisa), así que va el frente del final del video (4,4-6 s, cámara lenta ×1,5) + fundido a la foto real de la falda (el cuadro) con acercamiento. **Short Jogging rojo (06-11-2026):** `img/tienda/videos/short-jogging.mp4`; la dueña subió a Grok la foto de la tienda con logo y cuadro, y el video los trajo: se borró el logo viejo (`delogo`), se recortó el lado derecho sin el cuadro y se puso el logo encima. **Leggings Yefecy (07-11-2026):** `img/tienda/videos/leggings-yefecy.mp4`, Grok desde la foto con el cuadro de la espalda (commit aca2c56) usándolo de referencia; el cuadro, que se iba borrando, se tapó con fondo difuminado. **Pantalón cargo con cordones (07-11-2026):** `img/tienda/videos/pantalon-cargo-cordones.mp4`, Grok desde la foto sin logo (borrado con `delogo`) y con el cuadro de la espalda como referencia; Grok dejó el cuadro todo el video y se tapó con fondo difuminado. **Calza tie-dye verde con frunce (07-11-2026):** `img/tienda/videos/calza-tie-dye-verde.mp4` (`det:/^verde/`, la morada y la azul rey tienen el mismo nombre), Grok desde la foto sin logo con el cuadro del frente como referencia; el cuadro se tapó con fondo difuminado. **Calza tie-dye azul rey con frunce (07-11-2026):** `img/tienda/videos/calza-tie-dye-azul-rey.mp4` (`det:/^azul rey/`), igual que la verde. **Polerón jersey 54 (07-11-2026):** `img/tienda/videos/poleron-jersey-54.mp4`, recortado más cerca, de la cabeza a la cadera (la dueña: "mostrar más el polerón y no tanto el pantalón"); el cuadro de Grok se tapó solo el primer segundo (fundido). **Short scrunch verde jaspeado (07-11-2026):** `img/tienda/videos/short-scrunch-verde.mp4`, Grok dejó el cuadro todo el video: se recortó solo el lado izquierdo, de la cintura a las rodillas. El short jogging se recortó con encuadre que sigue al modelo cuando se pone de lado (la dueña: "perdió el enfoque, debería estar al medio"). **Polera crop blanca auto rosado (07-11-2026):** `img/tienda/videos/polera-crop-auto-rosado.mp4`, recortada en la polera (la dueña: "más enfoca la polera"); Grok hizo el estampado de atrás parecido pero con las letras cambiadas. **Top deportivo tie-dye pastel (09-11-2026):** `img/tienda/videos/top-tie-dye-pastel.mp4`, Grok desde la foto de espaldas: se da vuelta entera y las tiras cruzadas salieron fieles; recortado de la cabeza a la cintura. **Calza tie-dye morada y negra (09-11-2026):** `img/tienda/videos/calza-tie-dye-morada.mp4`, Grok desde la foto sin logo del commit 9bdfcca (con el cuadro del frente de referencia): se da vuelta y vuelve; Grok dejó el cuadro todo el video y se recortó de la cintura hacia abajo, sin el cuadro. **Acercamiento (07-11-2026, la dueña: "la modelo está muy lejos"):** todos los videos van con zoom de 1,25 (recorte del 80 % centrado, más abajo en calzas y shorts; el Gym Work corrido a la derecha para que no se corte el cuadro de la polera) y el logo puesto de nuevo encima; cada video nuevo, igual. **Foco en la prenda (07-11-2026, la dueña: "que se vea más la prenda que se vende"):** poleras, musculosas y polerones van recortados de la cabeza a la cintura; calzas, shorts, pantalones y falda de la cintura hacia abajo (recorte del 72 % desde el 27 % de alto; la falda solo la falda); los conjuntos (Gym Work, Easithlete) siguen de cuerpo entero. La falda lila se cambió por el segundo video de Grok, con la espalda lisa (recortado sin el cuadro). Al pedir el video a Grok, describir la prenda tal cual (ej. «short negro liso, sin líneas ni rayas»). En `tienda.html` (la dueña) la misma lista `TIENDA_VIDEOS`: «▶ VIDEO» sobre la foto del inventario y, al tocarla, el video en pantalla completa (`videoDe`). Al sumar uno, ponerlo en las dos listas y subir `TARJETA_VERSION` y `TIENDA_VERSION`.
- **👟 Categoría «Zapatillas» (27-10-2026, la dueña: zapatillas unisex, una por modelo):** en `CATS` de `tienda.html` y `TIENDA_ICONOS` de `tarjeta.html`; `esRopa` (y la vitrina/`tiendaVitrina_`) la tratan como ropa: prenda única, VENDIDO 15 días, ofertas a los 60 días, cantidad fija 1 en la ventanita. En los enlaces, `cat=Zapatillas`. Sus fotos son solo de la zapatilla (sin modelo), sobre el banco negro del gimnasio. Zapatillas de caña media blancas con lila grisáceo, con velcro, n.º 40, unisex, con caja, un solo uso (27-10-2026; $30.000 → $40.000; marca sin el nombre en el producto; foto `img/tienda/zapatillas-cana-media-lila.jpg`: par sobre su caja en el banco negro, ChatGPT + logo).
- **✨ Nueva / ♻️ Americana (27-10-2026, la dueña vende ropa nueva y ropa americana; eligió el sello y la ganancia por tipo):** en la ficha de ropa y zapatillas, «¿Es ropa nueva o americana?» (`ext.tipo`, Versión 26); `tipoRopa` toma `ext.tipo` o, si no lo tiene, «americana» en el detalle, y el resto cuenta como nueva. En 📦 Inventario sale la pastilla verde «✨ NUEVA» o dorada «♻️ AMERICANA» (`pillTipo`, junto a «Ganas», pedido de la dueña); en las etiquetas impresas la nueva lleva el recuadro «NUEVA» en grande al lado del precio (`.etq .tp`) y la americana va sin recuadro, con «ROPA AMERICANA» en la franja negra del detalle (`etiquetaHtml`; la dueña: "eliminar esa, con la de arriba está bien"), y en la lista de 🏷 Códigos también; en 📊 Resumen, «👕 Ropa: nueva y americana» con prendas, vendido, ganancia y % sobre el costo de cada una; «🐢 Ropa que no se vende» ofrece la americana a los 30 días (`DIAS_SIN_VENTA_AMERICANA`) y la nueva a los 60. En los enlaces de productos, `tipo=americana` o `tipo=nueva`. **Packs (27-10-2026, la dueña: "armar pack americana y packs de ropa nueva"):** en «🎁 Armar pack», filtros «✨ Ropa nueva» y «♻️ Ropa americana»; si todas las prendas son americanas el nombre sugerido es «Pack americano …»; un pack cuyas prendas son todas del mismo tipo (`tipoPack`/`tipoDe`) muestra «✨ PACK NUEVO» o «♻️ PACK AMERICANO», lo lleva en la etiqueta y cuenta en «Ropa: nueva y americana»; con la Versión 27 la vitrina también lo muestra. Para marcar una prenda ya cargada: enlace `tienda.html?nuevo=1&foto=img%2Ftienda%2F<archivo>.jpg&tipo=americana` (sin `n`, la busca por la foto y abre su ficha con Americana marcada; ella toca Guardar). Marcadas americanas el 27-10-2026: Top deportivo negro abertura en gota y Top deportivo azul rey banda celeste (más el top palo rosa con tiras). La dueña dice cuál es americana (tiene pocas): sin aviso suyo, la prenda va como nueva; solo poner `tipo=americana` cuando ella lo diga. En la vitrina de la tarjeta (Versión 27 del Apps Script, campo `tipo`) cada prenda muestra «✨ Nueva» o «♻️ Americana» y en la ventanita «♻️ Americana · seleccionada y lista para usar».
- **⏳ Llega pronto (27-10-2026, la dueña: "quiero activar la tienda pero aún falta que me lleguen productos… poner llegará pronto"):** en la ficha, casilla «⏳ Llega pronto» con fecha aproximada opcional (`ext.pronto = { f }`, `prontoDe`). En 📦 Inventario sale la pastilla celeste «⏳ LLEGA PRONTO · dd/mm» y no el sello SIN STOCK; al cargar «➕ Llegó mercadería» se quita sola. En la vitrina (Versión 27: `pronto`, `llega`) sale con la etiqueta celeste «⏳ LLEGA PRONTO», «🕒 Llega pronto · dd/mm» y el botón «🔔 Reservar», que abre la ventanita aunque no haya stock y manda por WhatsApp a Sara «¿me lo reservas y me avisas cuando llegue?».
- **📌 Reservado (27-10-2026, la dueña: "una persona me reservó una polera que aún no llega"):** en la ficha, casilla «📌 Ya me lo reservaron» + nombre (`ext.reserva = { n, f }`, `reservaDe`); el inventario muestra «📌 RESERVADO · NOMBRE». Con la **Versión 28 del Apps Script** (instalada por la dueña el 27-10-2026, INGRESOS.gs verificado idéntico al repo vía Drive; volver atrás: lápiz → Versión 27) la vitrina recibe `reservado:true` (nunca el nombre) y la tarjeta lo muestra en gris con sello «RESERVADO», «Ya está reservado», sin abrir la ventanita y sin contarlo como disponible ni «llega pronto». Sirve para lo que aún no llega (el «📌 Apartar» necesita stock). Se mantiene al cargar «Llegó mercadería»; al cobrarlo sale VENDIDO. Para liberarlo, desmarcar la casilla. En 📦 Inventario, botón «📌 Reservados (N)» junto a «Apartados» (`verReservados`, la dueña: "que me aparezca la foto del producto que me reservaron"): foto grande de cada reservado, para quién, desde cuándo, si ya llegó, precio, «✏️ Abrir ficha» y, con stock, «💵 Retiró y pagó» (lo pasa a la venta).
- **📌 Apartados (27-10-2026, la dueña eligió la idea 9):** en 📦 Inventario, «📌 Apartar» en cada producto con stock (nombre en mayúsculas + 24/48/72 h, por defecto 48) y el botón «📌 Apartados (N)». Sin cambiar el Apps Script: se guarda como ajuste −1 con nota «APARTADO #tok: NOMBRE · hasta AAAA-MM-DD HH:MM» (`formApartar`, `apartados()`); «↩ Liberar» o el vencimiento anotan +1 «LIBERADO #tok» (`revisarApartados` vuelve a pedir la planilla antes de liberar, para no sumar dos veces si el otro equipo ya lo hizo); «💵 Retiró y pagó» lo pasa a la venta y al cobrar anota +1 «RETIRADO #tok» antes de la venta. Mientras está apartado el stock queda en 0; con la **Versión 29 del Apps Script** (instalada por la dueña el 27-10-2026, INGRESOS.gs verificado idéntico al repo vía Drive; volver atrás: Versión 28; 27-10-2026, la dueña: que no diga «SIN STOCK») la vitrina lo muestra «RESERVADO» (`ultimaVentaTienda_(apartado)` lee las notas APARTADO/LIBERADO/RETIRADO; sin nombre). Snacks y Bebestibles no muestran «Apartar» (`SIN_APARTAR`, pedido de la dueña el 27-10-2026).
- **📧 Resumen semanal de la tienda por correo (27-10-2026, la dueña eligió la idea 7):** cada domingo a las 20:35 (Chile) la tarea programada «Resumen semanal Tienda WGYM (domingo)» exporta la planilla como xlsx y corre `python3 scripts/tienda-semana.py <xlsx> --html` (lunes a domingo: vendido y ganancia con ▲/▼ contra la semana anterior, su 30 %, medios de pago, top 5, por categoría, prendas vendidas, fiados, para reponer y por vencer) y se lo manda a su Gmail con la etiqueta «Tienda WGYM»; borra los resúmenes de más de 35 días. Nunca subir la salida al repo (trae costos y nombres de quienes deben). «Para reponer» y «🛍 Qué comprar» no incluyen ropa ni zapatillas (prendas únicas) ni el batido ganador (sale del tarro).
- **🧮 Calcular pedido (Shein) — SACADO el 27-10-2026 (la dueña: "no me gustó"; no volver a mostrarlo; `verCalcPedido` quedó sin botón). Los pedidos se crean con «➕ Nuevo pedido» dentro de «📦 Mis pedidos» (nombre + total pagado) y cada prenda se une en su ficha. Era (27-10-2026, la dueña eligió la idea 18):** botón en 📦 Inventario (`verCalcPedido`): ella escribe el total pagado (con envío e impuestos), el precio de cada prenda en la boleta y la cantidad; `calcCuentas` reparte el total en proporción al precio (costo real c/u) y sugiere la venta con +50 %/+70 %/el doble (por defecto)/+150 %, redondeada hacia arriba a $500. Muestra invertido, lo que entra y la ganancia si vende todo, y por prenda «➕ Crear producto con estos datos» (abre «Producto nuevo» con nombre, categoría elegida, costo, precio, stock y código 200…). El pedido se guarda solo en el equipo (`wgym_tienda_calc_v1`), nunca en el repo.
- **Versión 26 de la tienda (27-10-2026, la dueña eligió las ideas 23, 25, 26, 28 y 29; necesita la Versión 26 del Apps Script, **instalada por la dueña el 27-10-2026, INGRESOS.gs verificado idéntico al repo vía Drive**; volver atrás: lápiz → Versión 25):**
  - 💳 **Cuotas:** al vender con «📒 Fiado», cuadro «¿En cuotas?» con el pie (lo que paga ahora, con su medio) y la fecha de la próxima cuota (nota «CUOTAS · próxima AAAA-MM-DD»; el pie va como pendiente `tipo:"abono"` → `tiendaAbono`). En 📒 Fiados cada deuda muestra lo abonado, lo que debe, «📅 Próxima cuota» o «⚠️ Cuota atrasada», «💵 Abonar» y «Pagó todo» (con abonos, paga el saldo como abono). El cierre de caja suma los abonos en efectivo del día.
  - 🎁 **Packs:** «🎁 Armar pack» en 📦 Inventario (`formPack`): elige 2 o más productos, precio sugerido −10/−15/−20 % sobre la suma (a $500), categoría «Packs», código 200…, costo = suma de costos, `ext.pack`. Sin stock propio (`stockPack`: lo que alcancen las partes); al venderlo la planilla descuenta las partes («PACK <venta>»). Si todas las partes son ropa es prenda única (VENDIDO 15 días). No se aparta ni sale en «Qué comprar». La lista para elegir y la fila «Elegidos (N)» (con ✕ para quitar) muestran la foto de cada producto (`.pk-ph`, pedido de la dueña 27-10-2026). La lista muestra TODOS los productos con stock (sin tope), con filtro por categoría, y en «Elegidos» cada uno tiene ＋ para llevar varios del mismo (ej. 2 aguas; no en prendas únicas) y ✕ para bajar o quitar; los precios sugeridos con descuento van en amarillo con letra negra (`.chip.desc`). La foto de un pack en el inventario junta las fotos de sus partes (`phHtml`, `.ph-pack`: 2 lado a lado, 3-4 en cuadrícula) y al tocarla se ven todas en grande (la dueña: "solo me aparece la polera, no el short"). En la vitrina de la tarjeta el pack muestra las fotos de sus partes lado a lado (`tiendaFotos_`, campo `fotos` de la **Versión 27 del Apps Script, instalada por la dueña el 27-10-2026**). **🧩 Pack desarmado (27-10-2026, la dueña eligió la recomendación):** si una prenda única de un pack se vende por separado (`packDesarmado`), el pack sale en gris con sello «DESARMADO» y «🧩 Se desarmó: X se vendió por separado · se quita en N días», no se puede agregar a la venta ni sale en la búsqueda, y a los 15 días `retirada` lo quita; con la Versión 27 tampoco sale en la vitrina. Los packs de productos que se reponen solo quedan SIN STOCK. **🎁 Ahorro del pack (27-10-2026, la dueña: "que aparezca con un 15 % de descuento para que la gente se incentive"):** al armar el pack el precio viene puesto con −15 % (se puede cambiar); en el inventario el pack dice «Separado valen $X: el socio ahorra $Y (Z %)»; en la vitrina (Versión 27: `antes`/`ahorro`) sale la etiqueta «🎁 AHORRAS Z %», el precio por separado tachado y, en la ventanita, «Llevando el pack ahorras $Y…» (la dueña: "quiero que se pueda elegir más productos").
  - 🚀 **Precio de lanzamiento:** en la ficha, «🚀 Precio de lanzamiento» (precio especial, por defecto −10 %, hasta una fecha, por defecto 3 días; `ext.lanz`). Mientras dure se vende a ese precio (`precioVenta`), el inventario muestra «🚀 $X hasta el dd/mm» y la vitrina de la tarjeta «NUEVO» con el precio normal tachado. Lo creado desde «🧮 Calcular pedido» viene con el lanzamiento marcado.
  - 🧾 **Gastos:** en 📊 Resumen, cuadro «🧾 Gastos de la tienda» con «➕ Anotar gasto» (bolsas, etiquetas, hielo, envío, vasos…; categoría opcional; 🗑 borrar) y «= Ganancia real». El reparto «¿Cómo repartir la plata?» usa la ganancia real.
  - 📦 **Pedidos:** la calculadora pide el nombre del pedido; al crear el primer producto desde ahí, el pedido se guarda (hoja «Tienda gastos», tipo «pedido») y cada producto queda unido (`ext.ped`). En la ficha, «📦 ¿De qué pedido vino?» une productos ya cargados. «📦 Mis pedidos» muestra lo pagado, lo recuperado con las ventas, la barra y qué prendas se vendieron.
- **💰 Mi plata por categoría (07-11-2026, la dueña: "lo más importante para mí: mi ganancia, cuánto tengo para comprar y lo que he invertido en cada sección, y que cuando agregue mercadería me vaya descontando"; antes salía todo en rojo y la confundía):** `plataParaComprar` trata cada categoría como una caja: 📥 Invertiste (todas las entradas con costo, stock inicial incluido, más los gastos de esa categoría), 💵 Vendiste, 📦 Tienes en mercadería (stock × costo) y 💰 Para comprar = lo que dejaron las ventas sin la parte de la dueña (costo + 70 % de la ganancia; fiados sin pagar no cuentan, lo abonado sí) − lo invertido. Si da menos de 0 se muestra $0 en amarillo, con el aviso «todavía estás recuperando lo que invertiste… tu plata está en la mercadería» (nunca en rojo). El total de arriba suma solo las categorías con plata.
- **💰 La caja de la tienda (10-11-2026, la dueña: "cuando vendo compro mercadería para no quedar sin stock"; eligió esta cuenta, reemplaza el «Para comprar» por categoría):** `plataParaComprar` → `caja` = partiste con (`fondoInicial()`, $100.000 por defecto, «✏️ Cambiar» en «💰 Mi plata», guardado en cada equipo en `wgym_tienda_fondo_inicial_v1`) + lo que dejaron las ventas cobradas (costo + la ganancia que no es suya) − toda la mercadería comprada y los gastos. «💰 Para comprar» muestra esa caja (nunca bajo $0; si da negativo, explica que la diferencia la puso ella y está en la mercadería). Cada categoría muestra Compraste / Vendiste / Volvió a la caja / En mercadería, sin «para comprar» propio. Su 30 % se saca el día 1 de cada mes.
- **🔁 Para volver a invertir por sección (10-11-2026, la dueña: "solo quiero que me aparte el 30 % de la ganancia y que me muestre lo que tengo que volver a invertir en cada sección… cada vez que vendo"; reemplaza la «caja de la tienda»):** `reinversion(per)` recorre las ventas cobradas del período (fiados solo en la parte abonada): por cada venta, su % (`pctDe`, 30) de la ganancia es para ella y el resto (costo + 70 % de la ganancia) vuelve a esa misma sección. El botón amarillo de arriba dice «🔁 Para volver a invertir» (mes en curso) y el verde «💵 Tu 30 %». `verPlata` trae Hoy / Esta semana / Este mes / Todo (`plPer`) y una tarjeta por sección con Vendiste / 🔁 Para volver a invertir / Tu 30 %. Ya no muestra compras, fondo inicial ni «en mercadería» (`plataParaComprar`/`fondoInicial` quedaron sin usar). **Ropa y accesorios juntos (10-11-2026, la dueña: "ropa y accesorios va todo junto, no solo ropa de mujer"):** `GRUPO_PLATA` junta Ropa mujer, Ropa hombre, Accesorios y Zapatillas en una sola tarjeta «👕 Ropa y accesorios» (cada venta usa igual el % de su categoría).
- **💰 Darse vuelta con lo que hay, desde el 10-11-2026 (la dueña: "ya no quiero invertir más, solo darme vuelta con lo que tengo… cada vez que venda compro… semanal y que se vaya acumulando… tope todo el dinero que ya tengo invertido… solo desde hoy empezar a ver mi ganancia"; reemplaza «Para volver a invertir»):** `PLATA_DESDE = "2026-11-10"`, **reiniciado desde cero el mismo día a las 15:25** (`"2026-11-10 15:25"`, fecha y hora: se compara con los primeros 16 caracteres de `m.f`, `desdeTxt()` lo muestra; la dueña: "un reseteo desde cero… solo gastar plata si me entra dinero… mi 30 % de todo incluyendo los pases diarios"; lo de antes de esa hora queda en el tope). `reinversion()` cuenta solo desde esa fecha y por sección (`GRUPO_PLATA`: ropa, zapatillas y accesorios juntos): ➕ Entró para comprar (costo + 70 % de la ganancia de cada venta cobrada; fiados solo lo abonado; «esta semana» de lunes a domingo), ➖ Compraste (entradas con costo y gastos de esa sección desde esa fecha) y 💰 Disponible = entró − compró (si queda bajo 0, en rojo claro con «⚠️ Compraste $X más…»: ella avisa si gasta de más). Arriba, el botón amarillo «💰 Disponible para comprar · desde el 10/11» y el verde «💵 Tu 30 % · desde el 10/11 (va sumando)» con «esta semana»; `verMiParte` muestra su parte semana a semana (`miParteSemanas`). En «Mi plata», «🔒 Tu plata ya invertida (tope)» = `invertidoAntes()` (todo lo comprado antes de esa fecha, de los 120 días de movimientos que trae la página). **Desde el 10-11-2026 (la dueña: "en el tope quiero que sumes bien todo lo que he invertido")** `invertidoPorSeccion()` suma además lo cargado sin costo (cantidad × costo del producto) y el stock subido a mano en la ficha (ajustes positivos, sin apartados/packs/porciones), y «Mi plata» muestra el tope separado por sección. Arriba del tope, «💼 Toda tu inversión» (10-11-2026, pedido de la dueña) = tope + lo comprado desde el reseteo (compras de cada sección y gastos generales). Los tarros de `COMPRADO_ANTES` llevan `monto` (Blue Razz $24.990, Prostar $95.000, ISO100 $130.000) y cuentan siempre por ese precio si el producto existe, sin sumar sus movimientos aparte. **Desde el 10-11-2026 (la dueña: "quiero que sumes el total de todo lo que he comprado en costo real")** el monto fijo cuenta aunque el producto no esté cargado (ISO100 no lo estaba), el «Batido de proteína» (Clear) no suma (la dueña lo devolvió y le devolvieron la plata; `devuelto:true`) y lo que sale de un tarro (granizado, smoothies, ganador) no suma al tope. Revisado contra la planilla: tope ≈ $1.528.418 (ropa + accesorios + zapatillas $431.464, suplementos $352.400 —con la Beta alanina AS 200 g (100 porciones), tarro $18.000 en `COMPRADO_ANTES`; se vende el tarro entero a $27.000, no por porción (la dueña); foto `img/tienda/beta-alanina-as.jpg` (ChatGPT + logo + «SHAKER NO INCLUIDO» + franja «TARRO ENTERO · 100 PORCIONES»)—, resina $407.500 —100 llaveros pequeños, 200 iniciales, 30 lapiceros y 150 placas (75 grandes + 75 pequeñas) a costo, por `monto` en `COMPRADO_ANTES` con `cat:"Resina"`—, bebestibles $198.054, helados $80.400, snacks $51.600, helados de palito $4.000, waffles $3.000). `miParteMeses` quedó sin usar. **Pases diarios como fondo común (10-11-2026, la dueña):** en `reinversion()`, si una sección queda con disponible bajo 0, se cubre con el disponible de «Pases diarios» («🎟 Puesto por los pases diarios» en esa sección y «🎟 Usado en otras secciones» en la de pases); el total no cambia. La franja verde del fondo común y el botón rojo «🎟 Pase diario · $4.000» se quedan en la pantalla Vender (11-11-2026, la dueña: "de ahí no quiero que lo saques"). En «💰 Mi plata» cada sección lleva un borde grueso y el título en una franja de su propio color (`COLORES_SEC`; 11-11-2026, la dueña: "me pierdo y visualmente me confundo"); el fondo común va en verde. Lo «💰 Disponible» (el cuadro de arriba, el total y cada sección) va en **rosado**, el color de la suerte de la dueña (11-11-2026); el cuadro de arriba es fucsia oscuro `#C2185B` con letra blanca (la dueña: el negro sobre rosado no se veía bien). **Tema rosado claro completo, sin fondos negros (11-11-2026, la dueña: "no quiero que tenga fondos negros"):** con `html.rosa` las variables pasan a cuadros blanco/rosado (`--card`, `--card2`), bordes rosados y letra vino `#3A0A24`; casilleros blancos, barra de abajo rosada; los textos amarillos/verdes/rosados (también los puestos en el código) se oscurecen para leerse sobre claro; botones rojos y amarillos, el cuadro fucsia «Disponible» y el verde «Tu 30 %» quedan iguales; las ventanas (`.hoja`) también en rosado; ninguna sección usa rosado de borde. Toda categoría con productos sale en «Mi plata» aunque no tenga ventas desde el reinicio (11-11-2026, la dueña no veía Resina). **🔠 Toda la tienda en MAYÚSCULAS y letra grande (11-11-2026, la dueña es corta de vista):** CSS al final del `<style>` de `tienda.html` (letra Atkinson Hyperlegible en negrita, hecha para baja visión, sin cursiva en los botones; el logo «TIENDA WGYM» y los números en Anton se mantienen; en `#app` y `#velo`; letras de 12-15 px suben a 17 px, gris más claro; los casilleros y las etiquetas impresas no cambian). **Barra de abajo (11-11-2026, la dueña: letras muy chicas y no se notaba qué pestaña apretó):** letra 16 px, íconos 28 px, la pestaña elegida con el ícono más grande dentro de un cuadrito blanco con borde de color (12-11-2026, la dueña: el carrito no se veía sobre el fucsia), la palabra en ese color y una rayita arriba (rojo; fucsia en el tema rosado); el bloque de color completo no le gustó a la dueña. **🎨 Fondo rosita de prueba (11-11-2026, la dueña: "que sea solo para mí"):** botón 🎨 en la cabecera de la tienda; fondo rosado pastel (clase `html.rosa`); desde el mismo día es el fondo por defecto (la dueña no lo veía) y 🎨 vuelve al negro solo en ese equipo (`wgym_tienda_tema_v2`); los cuadros siguen oscuros. Colores fijos por sección en `COLOR_FIJO` (Bebestibles celeste suave: el rojo le pareció muy intenso a la dueña). Desde el 11-11-2026 esa tarjeta se llama «🎟 Fondo común · Pases diarios», va primera, con borde verde y aparece siempre (aunque aún no haya pases). Desde el mismo día (la dueña: "no lo veo en qué lado está") (la dueña guardó el producto «Pase diario» en Bebestibles: al cargar, todo producto que empieza con «Pase diario» cuenta en «Pases diarios») también va como franja verde «🎟 FONDO COMÚN · PASES DIARIOS: $X» bajo los dos cuadros de arriba de la tienda (`#bFondo`, abre «💰 Mi plata»). **Materiales de smoothies automáticos (11-11-2026, la dueña: "pensaba que con solo agregar un smoothie se descontaba el material"):** en `reinversion()`, cada smoothie vendido suma a «➖ Compraste» de Smoothies su costo menos la porción de proteína del tarro (`basePorcion`), y la fila dice «incluye $X de materiales… (automático)». Las compras de leche, fruta y vasos ya no se anotan como gasto de Smoothies (se contarían dos veces). Lo mismo para todo lo que sale de un tarro (`basePorcion`, ej. el granizado: vaso + hielo). **Vaso de las porciones (11-11-2026, la dueña: "los vasos me cuestan 120"):** cada porción vendida sola de pre entreno Mr Hyde, Prostar o ISO100 suma `VASO_PORCION` ($120) a «Compraste» de su sección; smoothies y granizado ya lo traen en su costo. El pre entreno por porción suma además `HIELO_PORCION` ($65: lleva 3 cubos, según la dueña; referencia: bolsa de 2 kg ≈ $1.600 ≈ 75 cubos → ≈$21 por cubo). Cada smoothie suma además la pajilla (`PAJILLA_SMOOTHIE` $60: 50 por $3.000, la dueña). Y el sticker «Smoothie proteico» del vaso (`STICKER_SMOOTHIE` $18: 50 hojas por $7.000 = $140 la hoja ÷ 8 stickers; 11-11-2026, la dueña: "también tiene que agregar el costo de esto en la tienda"). **Helados (los hace la dueña, 11-11-2026):** cada helado vendido suma su costo completo a «Compraste» de Helados, y las entradas de stock de Helados ya no cuentan ahí (se contarían dos veces). Lo que se compra con stock (bebestibles, snacks, ropa, tarros) ya entra a «Compraste» con «Llegó mercadería». **Entradas que no son compras (10-11-2026):** `NO_ES_COMPRA` (nombre + fecha y hora exactas) deja fuera de «➖ Compraste» una entrada que solo volvió a cargar algo que ya tenía (la polera «This is my therapy» de las 16:22, que estaba guardada para una clienta y se pagó ese día). **Compras antiguas cargadas después (10-11-2026):** `COMPRADO_ANTES` (comienzo del nombre + fecha `hasta`) hace que la carga de ese producto vaya al tope y no se descuente del disponible (`compraAntigua`). Primero: Pre entreno Mr Hyde Signature Blue Razz (tarro $24.990, 30 porciones → $833; venta $2.000 por porción; comprado antes del 10-11; foto `img/tienda/pre-entreno-mr-hyde-signature-blue-razz.jpg`: tarro, scoop y shaker sobre el banco negro (ChatGPT) + logo + «SHAKER NO INCLUIDO» + franja «SE VENDE POR PORCIÓN», igual que el Fruit Punch). **Mismo código para los dos sabores (10-11-2026, la dueña: "ponme el mismo código que uso del otro pre, solo cambia el sabor"):** `FAMILIAS` en `tienda.html` (`/^pre entreno mr hyde signature/i`): al escanear el código de un producto de la familia con 2 o más sabores activos, 🛒 Vender pregunta «¿Qué sabor?» (`familiaDe` → `elegirDelGrupo(cat, fn, lista)`). El Blue Razz se carga sin código propio y usa la etiqueta del Fruit Punch. Para otro producto con varios sabores, sumar su regex a `FAMILIAS`. Proteína Prostar 100% Whey Vanilla Créme (Ultimate Nutrition, 2,39 kg ≈ 80 porciones de 30 g; tarro $95.000 → $1.188 por porción; venta $3.000 por porción sola; **también para smoothies de vainilla a $4.500** (10-11-2026): en `USA_PORCION` de `tienda.html` y en la vitrina de `tarjeta.html`, todo smoothie con «vainilla», «vanilla» o «prostar» en el nombre descuenta 1 porción del tarro Prostar (los demás siguen saliendo del «Tarro de proteína …»); ese día el granizado quedó atado solo al Mr Hyde Fruit Punch (`/^pre ?entreno mr hyde signature fruit punch/i`, antes tomaba cualquier Mr Hyde); comprada antes del 10-11, en `COMPRADO_ANTES` con `/^prote[ií]na prostar/i`; foto `img/tienda/proteina-prostar-whey-vanilla.jpg`: tarro, scoop y shaker sobre el banco negro (ChatGPT) + logo + «SHAKER NO INCLUIDO» + franja «SE VENDE POR PORCIÓN»; nombre en la tienda «Proteína Prostar 100% Whey Vanilla Créme», 80 porciones, código propio 200…). **Única proteína desde el 10-11-2026 (la dueña devolvió la Clear por vencida: "la Prostar es nueva, con esa trabajaré"):** «Batido de proteína» (Clear) y «Tarro de proteína …» (Protein Phorm) quedan fuera de la tienda y la vitrina (`esWaffle` en `tienda.html`, filtro en `renderTienda_`; siguen en la planilla). En `USA_PORCION` todos los smoothies (también el Choco Banana Cream) y el batido ganador descuentan del tarro Prostar; en la vitrina toman su stock. Los macros del Choco Banana siguen siendo los de la receta con Protein Phorm hasta que la dueña mande la nueva. **Smoothies de chocolate con Dymatize ISO100 Gourmet Chocolate (10-11-2026, la dueña: "todos estos smoothies los haré ahora con esta proteína"; tarro 2,3 kg, 71 porciones):** Choco Banana Cream, Choco Maní, Choco Oreo y Choco Frutilla descuentan del producto «Proteína Dymatize ISO100 …» (`USA_PORCION` `/^smoothie.*(choco|cacao)/` antes de la regla general; en la vitrina, `tarro`); si todavía no está cargado, salen de la Prostar. Tarro $130.000 ÷ 71 = $1.831 por porción, comprado antes del 10-11 (en `COMPRADO_ANTES`). Venta $4.000 por porción sola y $5.500 los smoothies de chocolate (la dueña). Foto `img/tienda/proteina-iso100-gourmet-chocolate.jpg`: tarro, scoop y shaker sobre el banco negro (ChatGPT) + logo + «SHAKER NO INCLUIDO» + franja «SE VENDE POR PORCIÓN». **Smoothies por proteína (10-11-2026, la dueña: "que identifique los sabores con la proteína ISO y con la Prostar"):** en la vitrina de la tarjeta, la categoría Smoothies se divide en «🍫 Con proteína ISO100 Dymatize» (los de chocolate) y «🍦 Con proteína Prostar» (los demás), cada una con su fila (`tvProt_`/`tvProtGrupos_`), y cada smoothie lleva la etiqueta «🍫 ISO100» o «🍦 Prostar» (también en «Todos»); en el inventario de la tienda, «🥤 Sale del tarro 🍫 ISO100/🍦 Prostar». Afiches de los smoothies de chocolate (mismo diseño del Choco Banana, cuadro del tarro ISO100, $5.500; generados en el scratchpad con `smo/gen.py`): `img/tienda/smoothie-choco-banana-cream.jpg` (rehecho) `smoothie-choco-mani.jpg`, `smoothie-choco-oreo.jpg` y `smoothie-choco-frutilla.jpg`. Macros estimados con 30 g de ISO100 en `TIENDA_MACROS`: Banana 330 · 32 · 30 · 9; Maní 400 · 37 · 17 · 20 (maní); Oreo 375 · 33 · 29 · 14 (trigo, soya); Frutilla 295 · 33 · 19 · 10. **Solo el Choco Banana Cream desde el 10-11-2026 (la dueña: "quiero borrar todos los sabores del smoothie, solo me quedaré con el banana cream"):** Choco Frutilla, Choco Oreo y Choco Maní quedan fuera de la tienda (`esWaffle`) y de la vitrina (filtro de `renderTienda_`); siguen en la planilla y sus afiches en `img/tienda/`. No volver a mostrarlos salvo que ella lo pida. **Smoothie proteico Frutilla Cream (10-11-2026, receta de la dueña, con Prostar):** 150 ml de leche entera sin lactosa, 30 g de Prostar, 80 g de frutillas congeladas, 30 g de plátano congelado, 60 g de yogur natural sin azúcar, 2 cubos de hielo y 0,3 g de xantana; ≈305 kcal · 33 P · 26 C · 9 G (estimado, `TIENDA_MACROS`), contiene leche; costo ≈$2.000, venta $4.500; descuenta del tarro Prostar (`USA_PORCION`) y en la vitrina va bajo «🍦 Con proteína Prostar». Afiche `img/tienda/smoothie-frutilla-cream.jpg` (foto rosada de ChatGPT + cuadro del tarro Prostar, igual que los demás). **6 smoothies con el vaso real (18-11-2026, la dueña: fotos de ChatGPT con su vaso de 16 oz, tapa domo, pajilla amarilla y sticker «SMOOTHIE PROTEICO»):** receta cremosa (80 ml de leche, 60 g de yogur griego, 30 g de proteína, 0,5 g de xantana, fruta congelada, 3 cubos grandes de base de helado, sal; 5 pulsos + 20-30 s en la Ninja). Afiches nuevos (mismo diseño, tarro ISO100 o Prostar, armados en el scratchpad con `smo/gen2.py`): Choco Banana Cream $5.500 (405 · 38 · 39 · 11), Choco Maní $5.500 (460 · 42 · 33 · 19, contiene maní; vuelve a la tienda y la vitrina), Frutilla Cream $4.500 (385 · 38 · 32 · 12), Vainilla Latte $4.500 (380 · 38 · 31 · 12; café ½ cdta y canela), Tropical Mango $4.500 (445 · 39 · 41 · 15; mango, coco rallado) y Berry Cream $4.500 (400 · 38 · 36 · 12; arándanos, frambuesas, moras). Macros aproximados (el aporte de los cubos de base es estimado). Los nuevos se cargan con enlace `?nuevo=1` (cat Smoothies, stock del tarro). El mismo día la dueña reemplazó los 6 afiches por los suyos de ChatGPT (título del sabor, cinta «SMOOTHIE PROTEICO», precio en círculo amarillo y los 4 macros; el sticker del vaso ya lleva el logo, no se les puso otro; FOTO_V/TIENDA_FOTO_V 68). Pistacho Cream (18-11-2026, séptimo sabor, con la crema de pistacho de la dueña y Prostar; $5.500; 480 · 40 · 32 · 22 aproximados, contiene leche y pistacho; afiche de la dueña `img/tienda/smoothie-pistacho-cream.jpg`). Lúcuma Cream (18-11-2026, con 15 g de lúcuma en polvo Natplus y Prostar; $4.500; 425 · 38 · 44 · 12 aproximados, contiene leche; afiche de la dueña `img/tienda/smoothie-lucuma-cream.jpg`). Matcha Frutilla (18-11-2026, 4 g de matcha + 60 g de frutillas + 40 g de plátano, Prostar; $4.500; 375 · 39 · 28 · 12 aproximados, ≈70 mg de cafeína, contiene leche; afiche de la dueña `img/tienda/smoothie-matcha-frutilla.jpg`). Choco Avellana (18-11-2026, décimo sabor, 25 g de crema de avellanas En Línea + 5 g de avellanas picadas, ISO100; $5.500; 450 · 40 · 36 · 17 aproximados, contiene leche y avellanas; afiche de la dueña `img/tienda/smoothie-choco-avellana.jpg`). **Batido ganador de masa FUERA desde el 10-11-2026** (la dueña: "ganador de masa no"): mismo filtro (`/^batido ganador/i`) en la tienda y la vitrina; no volver a mostrarlo salvo que ella lo pida.
- **Dos cuadros arriba (07-11-2026, la dueña: "pon el total de toda la tienda, solo el dinero disponible para comprar, y mi ganancia para mí de mes a mes"):** `#plataBar` muestra lado a lado «💰 Para comprar · toda la tienda» (el total de `plataParaComprar`; al tocarlo, `verPlata` con el detalle por categoría) y «💵 Tu ganancia» (`miParteMeses`: su % de la ganancia del mes en curso, «va sumando», y debajo el mes anterior «para sacar»; al tocarlo, `verMiParte` con todos los meses).
- **📋 `copiar-codigo.html` (27-10-2026, la dueña: "me mandas el código para llegar y copiar"):** página con un botón «Copiar todo el código» que lee `docs/apps-script/Ingresos.gs` publicado y los pasos para instalarlo. Mandarle este enlace cada vez que haya una versión nueva del Apps Script.
- **«← Volver» siempre a la vista (27-10-2026, la dueña: "debería haber un botón volver"):** en todas las ventanas de `tienda.html` (Armar pack, fichas, Qué comprar, etc.) el título va pegado arriba (`.hoja .cab` sticky) con el botón amarillo «← Volver» (`.btn.chico.volver`; antes «Cerrar»). La ventana mide `calc(92vh / 1.22)` de alto: con `body{zoom:1.22}` medía más que la pantalla y su parte de arriba (con el botón) quedaba fuera.
- **💳 Cartel «Paga tu compra» (27-10-2026, la dueña eligió la idea 10):** `cartel-pago-tienda.html`/`.pdf` (A4, copia de `cartel-pago-qr.html`, fuentes embebidas) con QR a `pagar-tienda.html` (copia de `pagar.html`: el cliente escribe el total que le dicen en el mesón y, si quiere, qué lleva; «Copiar datos» con comentario «NOMBRE - Tienda WGYM» y WhatsApp a Sara con el monto). Solo el WhatsApp de Sara (+56 9 7519 6394), igual que el cartel de pago de mensualidades: los pagos van a ella. La venta se sigue cobrando en 🛒 Vender con medio «transferencia». El QR se generó con `qrcode` de Python (matriz → PNG propio, sin PIL).
- **En el mesón (24-10-2026, la dueña: "también hazlo en el mesón"):** panel «🛒 Tienda WGYM» en `control.html` (antes de
  «Socios del gimnasio»): «Abrir la tienda aquí» carga `tienda.html` en un cuadro (`#tiendaFrame`, con la clave del mesón ya
  guardada en ese equipo) y «Abrir en otra pestaña».
- Fotos de productos: campo `foto` (ruta dentro del repo, ej. `img/tienda/…`); se ponen cuando la dueña las mande.
  **📸 Foto desde el celular (27-10-2026, la dueña: "¿no lo puedo hacer todo sin depender de ti?"):** en la ficha de cada producto (nuevo o editar), botón «📸 Poner foto del producto / Cambiar la foto» (`prepararFotoTienda`): la achica a máx. 480 × 640, le pone el logo arriba a la izquierda (34 % del ancho) y la guarda como texto `data:image/jpeg` (< 45.000 letras, cabe en una celda) en el campo `foto` de la planilla. `fotoUrl` (tienda) y `tiendaFotoUrl_` (tarjeta) no le agregan `?v=`; el WhatsApp de la vitrina no manda enlace de esas fotos. Las fotos hechas por Claude siguen en `img/tienda/`. **28-10-2026 (la dueña: "no me deja poner la foto" en el iPhone):** `prepararFotoTienda` abre la foto de 3 formas (createImageBitmap, dirección temporal o lectura completa), prueba 5 tamaños (480 × 640 a 240 × 320) y calidades hasta 0,3, no borra el archivo elegido hasta terminar y el aviso dice el motivo. **«Mi foto ya trae el logo (no ponerle otro)» (01-11-2026, la dueña: "no dejes que se me sobrescriba el logo"):** casilla bajo el botón de la foto (`#fSinLogo`, el equipo la recuerda en `wgym_tienda_foto_sinlogo_v1`); marcada, `prepararFotoTienda(file, true)` solo achica la foto y no le pone el logo; si se marca o desmarca después de elegir la foto, se vuelve a preparar.
  Nunca escribir costos ni ventas en archivos del repo: viven solo en la planilla.

## WGYMNUTRI — contador de calorías aparte (desde 10/2026)

App propia para socios, al estilo Cal AI pero **gratis** (la dueña eligió
no pagar fotos con IA): `wgymnutri.html` + `nutri-alimentos.js` (lista de
alimentos con comidas chilenas; para sumar uno, agregar una línea) +
`wgymnutri.webmanifest` + `sw-wgymnutri.js` (sin caché, como el de la
tarjeta) + `assets/wgymnutri-*` (logo que mandó la dueña) +
`assets/wgymnutri-logo-animado.mp4`/`.webm` (logo animado sin sonido en la entrada y la carga, pedido de la dueña; desde el 10-10-2026 es su video nuevo del logo con el plato de comida, 15 s, `?v=2`, con `assets/wgymnutri-logo-inicio.webp` de imagen mientras carga) + `vendor/zxing-0.21.3.min.js` (lector de código de barras para iPhone; en
Android se usa `BarcodeDetector`). Se entra con el QR de
`cartel-qr-wgymnutri.html`/`.pdf`; la app no va dentro de la tarjeta (que ya
tiene "Mis calorías del día"), pero desde el 10-10-2026 la tarjeta muestra un
aviso `#nutriCard` (`renderNutriPromo_`; desde el 17-10-2026 también con la tarjeta bloqueada)
con el precio y «Ver WGYMNUTRI», para que todos sepan que existe (pedido de la
dueña). Se apagó unas horas y **volvió a mostrarse el 10-10-2026** cuando la dueña
instaló el cobro (Apps Script Versión 12, con `listarNutri`/`activarNutri`;
probado: ella se activó desde el mesón y entró a la app).
- Registro de comida: lista propia (`nutri-alimentos.js`, 520+ alimentos con
  marcas chilenas aproximadas) + **productos en línea** de Open Food Facts
  (gratis) que se buscan solos al escribir (0,7 s, con caché; primero Chile y
  luego el mundo) + código de barras, favoritas, recientes y manual.
- **Productos escaneados para todos (10-10-2026, la dueña: "escanear una vez y
  que quede para todos"):** hoja «Productos» de la planilla, acciones públicas
  `listarProductos`/`guardarProducto` en `docs/apps-script/Ingresos.gs` (solo
  datos de etiqueta, nada personal; nunca pisa un producto ya guardado, solo
  suma «Veces»). La app los carga al entrar (`cargarProductos`, copia en
  `wgymnutri_productos_v1`), los muestra en la búsqueda como «📷 Escaneados en
  WGYM», al escanear busca primero ahí y después en Open Food Facts (lo que
  encuentra se guarda solo), y si no existe en ningún lado ofrece «➕ Crear este
  producto para todos» con la tabla de la etiqueta (valores por 100 g).
  **Instalado por la dueña el 10-10-2026 a las 14:06 como Versión 13** (misma
  implementación y enlace; para volver atrás: lápiz → Versión 12).
  **Láminas y unidades (10-10-2026, la dueña):** si la porción dice unidades
  («2 láminas (34 g)», o «2 slices» de Open Food Facts) el detalle muestra
  «¿Cuántas láminas comiste?» con botones 1-6 (`unidadesPorcion`; queso, jamón y
  fiambres van en láminas). Si no lo dice, «🧀 ¿Viene en láminas…? Calcúlalo con
  el envase» pide el peso del envase y cuántas trae (números grandes del
  paquete; Open Food Facts rellena el peso si lo tiene) y lo guarda para todos.
  Si la etiqueta no dice unidades, la app las **estima sola** según el tipo de
  producto (`PESO_TIPICO`: queso laminado 17 g, jamón/pavo 12 g, salame 5 g, pan
  de molde 27 g, galleta de arroz 9 g, etc.), marcado «aproximado»; el pan de molde también se reconoce por marca aunque el nombre no diga «pan» (Ideal, Bimbo, Castaño, Fuchs, Nutra Bien; 13-10-2026, la dueña escaneó «Blanco Ideal» y no le salían las rebanadas); el chocolate de tableta escaneado va por **cuadraditos** de ≈5 g (17-10-2026, la dueña escaneó un chocolate 85 % cacao y le salía en gramos); con unidades, el cuadro de arriba dice «✅ Vas a anotar: 3 cuadraditos (15 g) · kcal» y cambia con lo elegido, y la porción de la etiqueta va aparte, abajo del casillero de gramos («📋 Porción sugerida/de la etiqueta…»; 17-10-2026, la dueña: "la porción recomendada se prestó para confusión entre mis socios"); el envase
  queda como «✏️ ¿No calza? Corrígelo» con la acción `porcionProducto` (solo llena la
  porción si todavía no tenía unidades). **Instalado por la dueña el
  10-10-2026 a las 15:13 como Versión 14** (las acciones de productos responden
  el motivo del error en vez de la página de Google; volver atrás: Versión 13).
  **Ojo: Google reserva el parámetro `c` en las URL del script** (elige la
  cuenta): con carbohidratos distintos de 0 la petición nunca llegaba (página
  «No se pudo abrir el archivo»). Desde 10-10-2026 la app manda los
  carbohidratos como `hc` (Versión 15 del script, que acepta `hc` y `c`;
  instalada por la dueña el 10-10-2026 a las 15:27, verificada idéntica al repo).
  Nunca usar `c` ni `sid` como nombre de parámetro en llamadas al script.
- **Energéticas (10-10-2026, pedido de la dueña: "para escanear bebidas energéticas o
  Powerade"; "no le pongas bebidas, pon energética"):** en «Hoy», después de las
  comidas, cuadro «⚡ Energéticas» (clave interna `bebidas`, sin hora:
  `COMIDAS_HORA` la deja fuera de horas y recordatorios) con «📷 Escanear
  energética» y «🔎 Buscar energética». Categoría «⚡ Energéticas» en
  `nutri-alimentos.js` (Monster, Score, Red Bull, Burn, Rockstar, Prime, Celsius,
  Bang, Powerade, Gatorade, Electrolit y sus versiones sin azúcar; valores
  aproximados), que sale primero al buscar desde ese cuadro.
- **Escáner más fuerte (10-10-2026, la dueña: una lata Monster no se leía):** video en
  alta resolución con enfoque continuo y, en iPhone (ZXing), `TRY_HARDER`, que
  también lee el código parado (en latas y botellas va vertical; probado con un
  código girado 90°). El texto pide acercar el código y girar el teléfono de lado.
- **Latas y botellas en ml (10-10-2026, la dueña escaneó una Score: "debe decir la
  lata"):** en el detalle, un líquido (porción en ml, cuadro Energéticas o categoría
  Energéticas; `esLiq`) muestra «✅ Contenido: 1 lata (473 ml)», botones ½ lata / 1
  lata / 2 latas / 100 ml (botella para Powerade, Gatorade, Electrolit, agua),
  «¿Cuántos ml tomaste?» y sin el cuadro de láminas; en «Hoy» se ve en ml (`it.ml`).
  **Envase según el producto (17-10-2026, la dueña escaneó una leche: "no debería aparecer lata si es leche"):**
  leche, jugo, néctar, batidos y bebibles → «caja»; agua e isotónicas → «botella»; energéticas y bebidas → «lata»;
  lo demás → «envase». Cajas grandes (≥400 ml, o leche/kéfir/bebida vegetal sin tamaño conocido) se cuentan por
  «vaso» (la porción de la etiqueta) y dicen «la caja trae 1 litro» (la dueña mostró su Protein+ Power de 1 L).
- **Cada comida en su propio cuadro (10-10-2026, pedido de la dueña: "así, como
  Energéticas"):** en «Hoy», desayuno, colaciones, almuerzo, snack y cena van en
  cuadros separados (`.comida-card`) con su hora, kcal, alimentos y dos botones:
  «📷 Escanear alimento» (abre la cámara para esa comida) y «＋ Agregar alimento»
  (abre la búsqueda). La dueña irá mandando fotos de referencia para dejar la app
  más profesional, de a un cambio.
- **Inicio al estilo Fitia (10-10-2026; la dueña revisó Fitia y eligió todas las partes
  ofrecidas):** 3 pantallas de bienvenida con frases (`SLIDES`, solo la primera vez),
  barra de avance, objetivo con «Bajar grasa y ganar músculo» (`recomp`: mantención
  −250, proteína 2,2 g/kg), peso meta (no bajo IMC 18,5), velocidad al bajar
  (`DEFICITS` 250/375/500, tope 1 % del peso por semana), comidas al día (3-6:
  `COMIDAS_POR_N`/`comidasVisibles`, solo esos cuadros en «Hoy»), tipo de dieta
  (normal, alta en proteína ≈2,2 g/kg, baja en carbohidratos con grasas al 40 %,
  vegetariana), lo que no come (`EVITAS`; `recetaPermitida` oculta esas recetas),
  «¿Cómo conociste WGYMNUTRI?» (acción `origenNutri` → hoja «Cómo nos conocieron»,
  solo fecha y respuesta; **Versión 16 del script, instalada por la dueña el
  10-10-2026 a las 16:49**, verificada idéntica al repo; si falla, queda pendiente en
  el teléfono y se reenvía) y «¡Tu plan está listo!» animado con fecha
  estimada de meta (≈7.000 kcal por kg) y gráfico. Ganar músculo no muestra fecha
  (sin superávit inventado). Todo se guarda solo en el teléfono (`D.perfil`).
- **Franja de la semana en «Hoy» (10-10-2026, como Fitia):** L a D de la semana con
  punto verde en los días con comidas registradas; tocar un día lo muestra; ‹ › cambian
  de semana. **Desde el 19-10-2026 (la dueña, un lunes: "se me bloqueó, se me perdió todo
  mi registro")** la franja muestra los **últimos 7 días hasta hoy** (con la letra real de cada día); con ‹ se ve
  la semana anterior de lunes a domingo y › vuelve hasta hoy. Antes, el lunes solo se veía hoy y el resto bloqueado.
  **Los días siguen corriendo (19-10-2026, la dueña: "que uno pueda pasar al día de mañana, a la otra semana"):** ‹ ›
  y deslizar el dedo sobre la franja mueven 7 días hacia atrás o adelante (bloques alineados a hoy); los días que vienen
  se ven más suaves (`.fut`) pero se abren para ver o planificar, la fecha dice «Mañana ·»/«Ayer ·» y aparece «↩ Volver
  a hoy». Lo anotado en días futuros no cuenta para los niveles (`diasUsados` solo hasta hoy).
  **«📅 Ver todos mis días» (19-10-2026, la dueña: "quiero que muestre todos los días, que no se borre nada"):** botón
  bajo la franja que abre un calendario por mes (`abrirCalendario`): días anotados en verde con sus kcal, 💪 si entrenó,
  total de días anotados; ‹ › cambian de mes hasta el primer mes con comidas; tocar un día lo abre en «Hoy».
- **Escáner confirma el código (10-10-2026, la dueña: "no me escanean"; en realidad leyó
  80725848 y ese producto no estaba en ninguna lista):** un código se acepta solo si se
  lee igual 2 veces seguidas (3 si tiene 8 dígitos), para que no se cuele una lectura a
  medias. Si no está en ninguna lista, se oculta la cámara y se muestra el número leído
  en grande para compararlo con el del envase: «Sí coincide: crear este producto» o
  «No coincide: escanear de nuevo».
  **Códigos de 12 dígitos (20-10-2026, la dueña escaneó 842814009424 y no aparecía):** un UPC de EE. UU. se guarda en
  Open Food Facts con un 0 adelante; `variantesCodigo` prueba el código tal cual, sin ceros y con uno o dos ceros
  adelante, tanto en la hoja «Productos» (`porCodigoLocal`) como en Open Food Facts (`productoOFF` → `productoOFF1`).
- **Foto del código (10-10-2026, la dueña: "pucha no me reconoce"; en iPhone el video en
  vivo sale borroso de cerca):** bajo la cámara, «📸 ¿No lo lee? Saca una foto del código»
  (`<input capture>`: la cámara del teléfono enfoca sola) y `leerFotoCodigo` lee la foto
  quieta, normal y girada 90°, con BarcodeDetector o ZXing (`TRY_HARDER`); probado con un
  EAN-8 borroso acostado y parado.
- **Lector en vivo del iPhone rehecho (10-10-2026, la dueña: "me funciona solo parada, no
  derecho"):** en vez de `decodeFromConstraints` + `TRY_HARDER` (lento), cada 150 ms se
  toma el cuadrado central del video (≤900 px) y se lee con `MultiFormatReader` tal cual y
  girado 90°. EAN-13 se acepta a la primera (trae dígito verificador); EAN-8 pide 2
  lecturas iguales. Probado con cámara simulada: EAN-8 y EAN-13, acostados y parados.
  **Más rápido (10-10-2026, "ahora se demora más"):** una sola lectura por vuelta cada 90 ms,
  alternando una franja acostada (2 de cada 3 vueltas) y una parada girada, en ≤720 px;
  en la prueba lee en menos de 1 s (incluye abrir la cámara).
- **Agua según el peso (10-10-2026, pedido de la dueña):** `aguaRecomendada` = ≈35 ml por
  kilo + 500 ml si entrena (actividad ≥ ligera), en vasos de 250 ml (6 a 16). Es la meta
  por defecto, se recalcula al cambiar el peso y se muestra en «Tu plan está listo». En
  «Mi perfil» se elige «Según mi peso» o un número fijo (`D.metas.aguaManual`).
- **Tanque de agua animado (10-10-2026, la dueña mandó un video de referencia de otra app):**
  en el cuadro «💧 Agua», sobre las botellas, un círculo (`.tanque`, `#aguaLiq`) con agua que
  ondea (dos olas SVG en movimiento) y burbujas que suben; el nivel sube con lo tomado
  (animado desde el valor anterior, `aguaPctPrev`), con litros, «de X L» y el %; borde verde
  y «¡Meta cumplida!» al llegar. Sin animación si el teléfono pide reducir movimiento. Los
  botones de unidad dicen solo «Botellas» / «Vasos» (con mayúsculas no cabían los ml).
- **Café en tazas (10-10-2026, pedido de la dueña):** cuadro «☕ Café» bajo el agua, con tazas
  de 250 ml que se tocan para llenar (`x.cafe` del día; siempre una taza vacía más). Café negro
  ≈2 kcal y 0,3 g de proteína por taza, sumados en `totales`. **No se suma al agua** (ni el
  café ni las energéticas ni la leche); la leche o el azúcar se anotan como alimento.
- **Cuadro de láminas solo donde corresponde (10-10-2026, la dueña escaneó un yogur: "no
  quiero ese aviso"):** «¿Viene en láminas…?» aparece solo en productos rebanables
  (`rebanable`: queso, jamón, pavo, fiambres, pan, galletas, tortillas…). Yogur, postres,
  flan, kéfir (`esPote`) se muestran como «1 pote (155 g)» con ½ pote / 1 pote / 2 potes.
- **Agua en botellas de 500 ml (10-10-2026, pedido de la dueña):** el cuadro «💧 Agua» de
  «Hoy» muestra por defecto botellas de 500 ml (una botella = 2 vasos; media botella si
  quedó un vaso suelto) y deja cambiar a «Vasos 250 ml» (`D.aguaUnidad`, solo en el
  teléfono). El total se ve en litros. Se sigue guardando en vasos (`x.agua`).
- **Alimentos que se cuentan, de a 1 (10-10-2026, la dueña: "aparece medio huevo, es
  tonto"):** si la porción es «N huevos/unidades/rebanadas/claras/galletas…» (`CONTABLES`,
  `porUnidad`), el detalle pasa a «1 huevo» y pregunta «¿Cuántos huevos comiste?» con
  botones 1 a 6 (o hasta el doble de la porción original, ej. claras hasta 8); en «Hoy» se
  ve «3 huevos». Se sacó «Huevos duros (2 huevos)»: queda solo «Huevo duro».
- **Cantidad escrita a mano (10-10-2026, la dueña: "quiero avellanas solas, siempre me como
  10"; "poner un rectángulo donde cada socio pueda poner la cantidad"):** los alimentos que se
  cuentan (huevos, avellanas, pistachos, castañas, maní en granos…) muestran un cuadro grande
  «¿Cuántas avellanas comiste?» (`#dCant`) y los de porción en gramos (avena 40 g, arroz, etc.)
  y los escaneados, «¿Cuántos gramos?» (`#dGr`, porción habitual como referencia); se escribe el
  número y las calorías se calculan solas. Sin filas de botones de gramos. Vale para toda porción
  que diga gramos en cualquier parte («150 g cocida», «1 taza (200 g)») y las de ml («1 vaso
  (200 ml)» → «¿Cuántos ml tomaste?»); solo «1 taza», «1 plato» o «1 scoop» siguen con ½/1/2. Frutos secos por
  unidad en Básicos fitness: Avellanas (10), Pistachos (10), Castañas de cajú (10), Maní (10
  granos), Almendras (20). Chocolate y Chocolate de leche van por **cuadraditos** («6 cuadraditos (30 g)»,
  ≈27 kcal cada uno; 11-10-2026, la dueña: "me como el chocolate por cuadraditos"); el amargo,
  «2 cuadraditos (20 g)». `CONTABLES` acepta «cuadraditos/cuadritos».
  Dulces saludables (11-10-2026, pedido de la dueña): manjar sin azúcar, harina de avena,
  dulce de maicena saludable, alfajor, galleta, panqueque, brownie, queque, muffin, torta,
  barrita y bolitas de avena con manjar sin azúcar (valores aproximados caseros).
  Crevet Light Vitamina C 500 mg (12-10-2026, la dueña mandó la etiqueta): categoría Suplementos, por unidad («1 unidad»,
  pedido de la dueña), 3,7 kcal, 1,2 g de carbohidratos, 500 mg de vitamina C; `CONTABLES` acepta «comprimidos/cápsulas».
  Creatina X-Gear con vitamina C, sabor frutilla arándanos (19-10-2026, la dueña mandó la etiqueta): Suplementos,
  «1 porción (5,5 g)»: 0 kcal, 5 g de creatina, 150 mg de vitamina C. Código 0798190281032 en `window.NUTRI_CODIGOS`
  (al final de `nutri-alimentos.js`, código sin ceros a la izquierda → nombre exacto; `leido` lo busca antes que la hoja
  y Open Food Facts) y `SUPL_ALIM` reconoce «x-gear» en «Mis suplementos». **Para dejar un producto con su código
  para todos, sumarlo a `NUTRI_CODIGOS`.**
  Beta alanina X-Gear 100 % pura (19-10-2026, misma dueña): «1 medida (2 g)», 0 kcal, código 7500010100019;
  `SUPL_ALIM` reconoce «beta alanina» antes que «x-gear» (que queda para la creatina).
  Yogur Protein natural endulzado Loncoleche (20-10-2026, la dueña mandó la etiqueta del pote de 800 g): Marcas,
  «1 taza (200 g)»: 130 kcal, 17,6 g de proteína, 11,8 g de carbohidratos, 1,4 g de grasa, 130 mg de sodio, azúcar
  añadida 0 (sin sacarosa). Sin código en `NUTRI_CODIGOS` (no se veía completo en la foto).
  Simi Fibra con Cacao (Similares) (24-10-2026, la dueña mandó la etiqueta del frasco de 300 g): Marcas, «1 cucharada
  (15 g)»: 61 kcal, 2,0 g de proteína, 11,0 g de carbohidratos, 1,0 g de grasa, 5,1 g de fibra, 5,0 g de azúcar (agave,
  cuenta como añadida), 27 mg de sodio (ingredientes: salvado de trigo, proteína aislada de soya, cacao, canela, fibra de agave y fructosa; contiene soya y gluten). El nombre «Simi Fibra» también aparece al buscar «mi fibra». Sin código en `NUTRI_CODIGOS` (no se confirmó el número).
  Chocolate blanco (12-10-2026, la dueña mandó foto de sus botones): «Chocolate blanco (botones)» por **discos** («20 discos (7 g)», ≈1,9 kcal cada uno; corregido el 24-10-2026: la dueña pesó sus 20 botones en 7 g, antes decía «10 discos (20 g)») y «Chocolate blanco» por cuadraditos; `CONTABLES` acepta «discos».
  Esencia de vainilla (12-10-2026, pedido de la dueña): «1 cucharadita» (12 kcal), se cuenta por cucharaditas; `CONTABLES` acepta «cucharaditas» solo si no traen gramos/ml entre paréntesis (azúcar, aceite, etc. siguen en gramos).
- **Botones sin la palabra «porción» (10-10-2026, pedido de la dueña):** en productos
  escaneados los botones muestran gramos (ej. 17 g · 34 g · 68 g · 100 g) en vez de
  «½ porción · 1 porción · 2 porciones».
- **✏️ Editar un alimento anotado (17-10-2026, la dueña: "tengo que borrar la comida y agregarla de nuevo"):** cada
  alimento de «Hoy» (comidas y energéticas) trae ✏️ junto al 🗑; `editarItem` abre una hoja con el cuadro grande de
  cantidad (gramos/ml si `it.gr`, si no unidades o porciones), muestra kcal y macros al escribir y guarda en `it.x`.
- **Casillero de búsqueda en amarillo (13-10-2026, la dueña: se confundía con «¿A qué comida?»):** `#agrQ` va con fondo amarillo y letra negra en los dos temas (al final de `nutri-claro.css` y `nutri-oscuro.css`).
- **Toda la app en MAYÚSCULAS, cursiva y negrita (10-10-2026, pedido de la dueña):** al
  final de `nutri-claro.css` (`text-transform:uppercase; font-style:italic;
  font-weight:800` en todo menos los SVG); la barra de abajo no se corta (`#nav`
  sin salto de línea, 13 px).
- **Gramos de 5 en 5 (10-10-2026, la dueña: "quiero poner 20 g y no hay"):** en productos
  escaneados, fila deslizable `#dGrs` con 10, 15, 20… 100 g más la porción de la etiqueta
  (marcada); tocar uno pone esos gramos.
- **Resumen ordenado y «Calorías restantes» (10-10-2026, pedido de la dueña):** el cuadro de
  «Hoy» muestra el anillo con el % comido, «Comidas» y «Meta» en cuadritos al lado y los 3
  macros en columnas abajo (nombre, número grande, «/ meta g», barra). La frase del día se
  sacó de «Hoy» y en su lugar va el cuadro grande «🔥 Calorías restantes» (`.restantes`;
  en rojo «Te pasaste de tu meta» si se pasa).
- **Proteína/carbohidratos/grasas más grandes (10-10-2026, pedido de la dueña):** en el
  cuadro de calorías de «Hoy», cada macro va con el nombre arriba (19 px) y «X / Y G»
  debajo (21 px), para que quepan grandes junto al anillo. Barra de grasas en **azul** (11-10-2026, la dueña: en gris no se veía en el tema oscuro).
- **Verduras en gramos y búsqueda con errores (10-10-2026, la dueña escribió «penino» y no
  salía nada):** si no hay coincidencia exacta, la búsqueda prueba palabras parecidas (1 letra
  distinta, 2 en palabras de 7+ letras) y las muestra como «¿Quisiste decir…?». Las verduras
  (categoría «Verduras») siempre se anotan en gramos, aunque su porción diga «1 unidad». Se
  sumaron 21 verduras por 100 g (brócoli y coliflor crudos, zanahoria cruda/cocida, tomate
  cherry, rúcula, kale, pimentones, choclo, palmitos, brotes de soya, etc.).
- **Vitamina C (10-10-2026, pedido de la dueña):** `window.NUTRI_VITC` al final de
  `nutri-alimentos.js` (mg por porción, por nombre exacto; aproximada de tablas USDA; 0 en
  carnes, lácteos, panes, grasas y endulzantes). Los productos de Open Food Facts la traen de
  `vitamin-c_100g` si la informan. El detalle muestra «🍊 Vitamina C: X mg (Y % de lo que
  necesitas al día)» o «sin dato» (nunca se inventa); «Hoy» suma el día contra 75 mg (mujer)
  o 90 mg (hombre) y avisa cuántos alimentos no traen el dato. Se guarda en cada alimento
  anotado (`it.vc`). Al agregar un alimento nuevo, sumarle su vitamina C a `NUTRI_VITC`.
  **Potasio y fibra (10-10-2026, pedido de la dueña):** mismo sistema con `window.NUTRI_POT`
  (mg) y `window.NUTRI_FIB` (g) por porción (tablas USDA aproximadas; ~314 alimentos), de Open
  Food Facts `potassium_100g`/`fiber_100g`, guardados como `it.po`/`it.fi`. `MICROS` y
  `metaMicro()`: potasio 2.600 mg mujer / 3.400 mg hombre, fibra 25 g / 38 g. El detalle y
  «Hoy» muestran los tres (vitamina C, potasio, fibra) con barra; cada taza de café suma 116 mg
  de potasio. Al agregar un alimento nuevo, sumarlo también a esas dos tablas.
  Lo anotado antes (o guardado en favoritas/recientes) sin esos datos se completa solo desde la
  lista por nombre (`microDe`/`completarMicros`, ajustado a 100 g o a la unidad), caso
  «tengo pimentón y no me marca» (10-10-2026).
  **Azúcar y sodio (16-10-2026, pedido de la dueña: "cuánta azúcar consumo y el tope"):** mismo
  sistema con `window.NUTRI_AZU` (g de azúcares totales) y `window.NUTRI_NA` (mg) por porción para
  toda la lista (aproximados USDA/etiquetas); los productos de Open Food Facts ya traían `az`/`na`
  por 100 g. En `MICROS` van marcados como **tope** (4.º campo `1`): «TOPE», barra roja y «⚠️ Te
  pasaste del máximo recomendado» al pasarse; el detalle dice «% del máximo». Topes OMS en
  `metaMicro`: azúcar 10 % de la meta de calorías ÷ 4 (≈50 g en 2.000 kcal, mínimo 25 g) y sodio
  2.000 mg. Al agregar un alimento nuevo, sumarlo también a esas dos tablas.
  **Azúcar LIBRE desde el mismo 16-10-2026 (la dueña: "aquí me dice que el tope es 25 g"; eligió
  la opción de contar solo el azúcar libre):** `NUTRI_AZU` ya no es azúcar total sino «🍬 Azúcar
  añadida» según la OMS: lo agregado, miel, siropes y jugos; fruta entera (también seca), verduras,
  legumbres, leche, yogur natural y queso cuentan 0, y en lácteos con sabor se resta la lactosa.
  Se muestran las dos cifras: ideal 5 % de las calorías (`azIdeal`, ≈25 g en 2.000 kcal; barra
  naranja y «Pasaste lo ideal…») y máximo 10 % (≈50 g; barra roja). Los productos escaneados usan
  el azúcar total de su etiqueta (la ley chilena no separa la añadida).
- **Pastillas de «¡Tu plan está listo!» en negro (16-10-2026, la dueña: letras blancas sobre crema
  no se leían):** en el tema oscuro `.plan-chips span` va amarillo con letra negra (`nutri-oscuro.css`,
  con `.plan-chips.plan-chips` para ganarle a la regla que pinta todo de blanco).
- **Tema oscuro por defecto (10-10-2026, la dueña vio la prueba y dijo «quiero todas»):**
  `nutri-oscuro.css` va después de `nutri-claro.css` y actúa con `<html class="oscuro">`; un
  script en el `<head>` lo pone antes de pintar según `wgymnutri_tema_v1` (por defecto
  «oscuro»). En «Mi perfil», cuadro «🎨 Fondo de la app» con 🌙 Oscuro / ☀️ Claro
  (`ponerTema`). Al cambiar estilos nuevos, revisar que se vean en los dos temas.
- **Ideas nuevas (10-10-2026, la dueña eligió todas):**
  - «🤔 ¿Qué como ahora?» — **SACADO de «Hoy» el 11-10-2026** (la dueña: "no me gusta, no tiene sentido"; `htmlSugerencias` ya no se llama, no volver a mostrarlo). Era, en «Hoy» (solo el día de hoy): `sugerencias()` mira lo que falta
    (proteína ≥15 g → más proteína por kcal; si no, fibra y vitamina C; si ya cumplió, verduras
    livianas), respeta dieta vegetariana y lo que no come (`alimPermitido`), 4 opciones con
    «＋» que abren el detalle, «🔄 Otras» rota.
  - «💊 Mis suplementos»: lista editable (`D.supl`, por defecto Creatina y Proteína), un check
    por día (`x.supl`) con racha; sin dosis (las indica el profesor o nutricionista).
    **Desde el 12-10-2026 lo marcado suma al día** (la dueña marcó «Vitamina C» y el cuadro seguía en 0):
    `suplAlim` busca el suplemento en la lista por nombre exacto o por palabra (`SUPL_ALIM`: vitamina C →
    Crevet Light 500 mg, proteína → Proteína whey, omega → Omega 3, creatina, colágeno, multivitamínico,
    glutamina, BCAA, cafeína, electrolitos, pre-entreno) y `totales` suma 1 unidad/porción de kcal, macros,
    vitamina C, potasio y fibra. Cada pastilla muestra lo que aporta (`aporteSupl`, ej. «+500 mg vit. C»).
  - «🔁 Repetir lo de ayer» en cada comida vacía si ayer tuvo esa comida.
  - Días de entrenamiento: `asistenciaDesde` (60 días) marca con 💪 los días con ingreso al
    gimnasio en la franja de la semana y muestra «Hoy entrenaste en WGYM» con el recordatorio
    de 15 a 25 g de proteína en las 2 horas siguientes (base técnica). Solo se guardan los días
    del propio socio (`wgymnutri_entreno_v1`).
  - «🎤 Voz» en Agregar comida: dictado del teléfono (`SpeechRecognition`, es-CL) o frase
    escrita («2 huevos, una marraqueta y 150 gramos de pollo»); `interpretarVoz` separa por
    comas/«y»/«con», entiende números en palabra y gramos, `mejorAlimento` busca en la lista y
    «Agregar todo» suma todo de una vez (`agregarVarios`). **Micrófono siempre visible (11-10-2026, la dueña: "no me
    aparece el micrófono"):** en iPhone (app en la pantalla de inicio o Chrome) la página no
    puede escuchar; el botón 🎤 abre el casillero con el teclado y explica usar el 🎤 del
    teclado (`porTeclado`), también si el dictado falla con `not-allowed`/`service-not-allowed`. Desde el
    11-10-2026 (pedido de la dueña) cada cuadro de comida traía además «🎤 Decir lo que comí»
    (`data-mv`); **se sacó de los cuadros el mismo día** (la dueña: "este ya no me gusta"). La Voz sigue
    como pestaña dentro de «Agregar comida».
  - «🛒 Mi lista de compras» arriba de las recetas: en cada receta «🛒 Agregar a mi lista de
    compras» suma sus ingredientes (`D.compras`, sin repetir), se marcan al comprar, «📋 Copiar
    lista» para WhatsApp/Notas y «🗑 Vaciar». Desde el 11-10-2026 el cuadro va en **amarillo** con letras negras en los
    dos temas (la dueña: "está en negro y no la veía").
  - «📲 Mi semana para Instagram» en Progreso: imagen 1080×1920 (`compartirSemana`) con logo,
    días en meta de los últimos 7, días entrenados, racha, proteína y agua promedio; se comparte
    o se descarga. El botón antiguo quedó como «Compartir mi racha y medallas».
  - «📷 Mis fotos de progreso» en Progreso: fotos achicadas a 1000 px guardadas SOLO en el
    teléfono (IndexedDB `wgymnutri_fotos`, por socio; nunca se suben); tocar 2 muestra
    ANTES/DESPUÉS con fecha; ✕ borra.
  - «🍔 Comer fuera»: al abrir Buscar sin escribir, Comida chilena y Comida rápida salen
    segundas. Si la dueña manda menús de locales de Tocopilla, se suman a esas categorías.
  - «🏆 Retos del mes» en Progreso: 3 retos automáticos y personales (días con meta de agua,
    con meta de proteína y con comidas anotadas; 1 punto por reto y día, `retosMes`). **Sin
    ranking** (la dueña, 10-10-2026: «el ranking no lo quiero aquí»): se sacó el apodo y la
    lista. El ranking se movió a la tarjeta virtual (ver «🏆 Ranking del mes» en la sección de
    la tarjeta).
  - «📸 Leer la etiqueta con la cámara» en «Crear este producto para todos» (valores por 100 g)
    y en «✍️ Manual» (por porción): Tesseract gratis dentro del repo
    (`vendor/tesseract-5.1.1/`, español `best_int`; ~6 MB que el teléfono baja solo la primera
    vez que se usa). `parseEtiqueta` busca Energía (kcal, ignora kJ), Proteínas, Grasas totales
    (no saturadas/trans) y H. de C. disponibles (no azúcares), elige la columna «100 g» según
    el encabezado y lee la porción. Siempre pide revisar los números antes de guardar. Probado
    con una etiqueta chilena: 4 de 4 valores correctos.
- **Cinco funciones nuevas (11-10-2026, la dueña eligió las opciones 1 a 5):**
  - «🍽 Mis platos»: en cada comida con alimentos, «⭐ Guardar como plato» (`guardarPlato`,
    `D.platos`); en «Agregar comida», pestaña «🍽 Mis platos» (`modoPlatos`) lo agrega de un toque. Desde el 11-10-2026 (la dueña: "está más enredado") cada plato es una tarjeta (`.plato-card`) con nombre, ingredientes, kcal y un ＋ rojo grande, y 🗑 aparte para borrar.
  - «📋 Copiar a otro día» en cada comida con alimentos (`copiarComida`): elige día (hoy y los
    14 anteriores) y comida.
  - Sellos «ALTO EN» en productos envasados (`sellosDe`/`pintarSellos`): calorías, azúcares,
    grasas saturadas y sodio con los límites de la ley chilena (100 g: 275 kcal, 10 g, 4 g,
    400 mg; 100 ml: 70 kcal, 5 g, 3 g, 100 mg), desde Open Food Facts (`az`, `sat`, `na` en
    `offAAlim`; si el producto viene de la hoja «Productos» se piden a Open Food Facts por el
    código). Sin dato, ese sello no se muestra; con los tres datos y sin sellos dice «Sin sellos».
  - «📏 Mis medidas» en Progreso (`htmlMedidas`, `D.medidas`, solo en el teléfono): cintura y
    cadera con gráfico y la cintura ubicada en los percentiles CHIREF (`CHIREF_CINTURA`), como
    referencia, no meta. Desde el 11-10-2026 (la dueña mandó su tabla de medidas) trae también abdomen bajo (casillero «Abdomen bajo (5 cm debajo del ombligo)», pedido de la dueña),
    muslo, brazo relajado y % de grasa de la Omron (casillero «Grasa corporal (Omron)», pedido de la dueña) (`MED_CAMPOS`; solo la cintura es obligatoria)
    y muestra el IMC calculado con el último peso y la estatura (`imcActual`, rangos OMS). Nunca
    escribir las medidas reales de nadie en el código: cada socio las anota en su teléfono.
    **Medidas mensuales y peso semanal (11-10-2026, la dueña: "la medición se la harán mensual y
    que las anteriores vayan quedando registradas, para comparar mes a mes"; "el peso que sea
    semanal"):** una medición por mes (si se guarda otra el mismo mes, corrige esa) y un peso por
    semana de lunes a domingo (ídem); los meses y semanas anteriores nunca se borran. Aviso verde
    «Ya registraste…» / dorado «Te toca…» (`.med-estado`), «📅 Mis avances mes a mes»
    (`htmlMesAMes`: total desde la primera medición y cada mes con ▼/▲ contra el anterior) y
    «📋 Mis pesos semana a semana». Todo sigue solo en el teléfono: si el socio borra los datos
    del navegador o cambia de teléfono, el historial no se recupera.
    **Cuadro ordenado con IMC (11-10-2026, la dueña: "quiero que me calcule el IMC… siento que
    está muy desordenado"):** orden fijo: aviso del mes → «⚖️ Mi IMC» (`htmlImc`: número grande,
    pastilla de color según OMS, barra 18,5/25/30 con marcador y el cálculo peso ÷ estatura²,
    con el último peso semanal y la estatura del perfil) → «Mis medidas de <mes>» → «✏️ Anotar /
    Corregir mis medidas» plegable (abierto si le toca, con los valores del mes ya puestos al
    corregir) → «📅 Mis avances mes a mes» plegable (gráfico de cintura por mes, IMC de cada mes
    guardado en `reg.imc` y la referencia CHIREF).
  - «🗓 Mi menú de la semana» en Recetas (`armarMenu`/`htmlMenu`, `D.menu`): 7 días con recetas
    de `nutri-recetas.js` según las comidas del socio (`MENU_CAT`, reparto `MENU_PESO`), lo que
    no come y sin repetir; «🛒 Pasar todo a mi lista de compras» y «🔄 Armar otro menú».
- **Etiqueta «⭐ Agregado por WGYM» (11-10-2026, la dueña: "las cosas que te digo ponles
  agregado por WGYM"):** en la búsqueda y el detalle, los alimentos pedidos por ella
  (`window.NUTRI_WGYM` al final de `nutri-alimentos.js`, por nombre exacto) y las categorías
  Básicos fitness, Energéticas y Endulzantes muestran esa etiqueta roja (`agregadoWgym`); los
  escaneados siguen con «📷 Escaneado en WGYM». Desde el 11-10-2026 la etiqueta también sale en los alimentos ya anotados en cada comida de «Hoy» (`tagWgym`; la dueña: "el maicena no sale, el chocolate tampoco"). **Al agregar un alimento a pedido de la dueña,
  sumar su nombre a `NUTRI_WGYM`.**
- **🔥 Racha, 🍗 íconos, 🥇 niveles y 🎉 festejo (11-10-2026, la dueña eligió las ideas 1, 4, 3 y 2):**
  - Cuadro de racha arriba de «Hoy» (`htmlRacha`): fueguito animado que crece con los días seguidos
    anotando comida (`racha()`), titila rápido con «⚠️ Anota algo hoy o tu racha se apaga» si hoy no
    anotó y queda gris en 0. El 🔥 de la cabecera brilla. Letras de color, nunca blancas (la dueña: "que no sea blanca, una que se
    note"): número dorado, «días seguidos» y «X días para…» naranja, mensaje amarillo (rojo si está en
    peligro), pastilla del nivel con letra negra. Van con `style` en línea porque el tema oscuro pinta
    de blanco todo texto sin color propio (`html.oscuro body *:not([style*="color"])`).
  - Niveles por días con comida anotada (`NIVELES`, `diasUsados`): 🌱 Novato, 🥉 Bronce (7),
    🥈 Plata (15), 🥇 Oro (30), 💎 Diamante (60), con barra hacia el siguiente. Al subir, confeti y
    «¡Subiste de nivel!» (`revisarNivel`, `D.nivelVisto`; la primera vez no festeja lo ya ganado).
  - Festejo (`revisarFestejo`, una vez por día en `x.fest`): confeti + vibración + aviso al llegar a la
    proteína (≥ meta) o a las calorías (90-100 % de la meta); el anillo brilla dorado (`.meta-ok`).
  - Íconos por alimento (`iconoAlim`: palabras del nombre en `ICONOS`, si no la categoría en
    `ICONO_CAT`) en la búsqueda y en lo anotado. Solo adorno.
- **💪 Cabecera roja los días de entrenamiento (11-10-2026, la dueña eligió la idea 2):** si hoy hay
  ingreso al gimnasio (`diasEntreno()`, de `asistenciaDesde`), `header.top` toma la clase `entreno`
  (degradado rojo con borde dorado que late) y aparece la pastilla «💪 Hoy entrenaste en WGYM»
  (`#entTag`). El aviso verde de abajo pasa a decir «Después de entrenar» (sin repetir el título).
- **🔊 «Bip» al escanear (11-10-2026, la dueña eligió la idea 5):** `bip()` (Web Audio, onda cuadrada
  1.900 Hz, 0,15 s, como caja de supermercado) suena junto a la vibración cuando se lee un código,
  en vivo o por foto. El audio se desbloquea al abrir «Escanear» (`prepararBip`), porque los
  teléfonos solo dejan sonar después de un toque. En iPhone no suena con el teléfono en silencio.
- **🌙 Resumen de la noche, 📸 foto de perfil y ⭐ receta del día (11-10-2026, la dueña eligió 6, 7 y 8):**
  - Desde las 21:00, «🌙 Resumen de tu día» arriba de «Hoy» (`htmlNoche`): kcal y proteína con % de la
    meta y un solo consejo (se pasó, le faltó proteína, comió muy poco, o felicitación).
  - Foto de perfil en «Mi perfil» (`guardarFotoPerfil`): recortada cuadrada a 240 px, guardada SOLO en el
    teléfono (`wgymnutri_foto_v1_<NOMBRE>`), aparece como circulito dorado sobre el logo (`#avatarTop`).
  - «⭐ Receta del día» arriba de Recetas (`htmlRecetaDia`): una distinta cada día entre las permitidas
    (`recetaPermitida`); se abre como cualquier receta.
- **📳 Vibración al anotar (11-10-2026, la dueña eligió la idea 6):** `vibrar(ms)` da un golpecito
  al agregar un alimento, un plato o varios por voz, y al tocar agua/café o leer un código. Android:
  `navigator.vibrate`; iPhone (no tiene esa función): un interruptor `<input switch>` escondido
  que iOS 18 o más nuevo acompaña con un golpecito del sistema (en iOS antiguos no vibra, sin error).
- **🏪 Tienda WGYM en la lista (23-11-2026, la dueña: "hay socios que cuentan sus calorías"):** categoría «🏪 Tienda WGYM» en `nutri-alimentos.js` con los 10 smoothies («1 porción (vaso de 450 ml)») y los 31 helados («1 porción (vaso de 100 ml)»), mismos macros que `TIENDA_MACROS` de `tarjeta.html`, azúcar añadida 0 (Confeti Choco 4 g), etiqueta «⭐ Agregado por WGYM» e íconos 🥤/🍦. Al sumar un sabor o cambiar una receta, cambiar los dos archivos.
- **Básicos fitness (10-10-2026, pedido de la dueña):** categoría «⭐ Básicos
  fitness» al comienzo de `nutri-alimentos.js` (pechuga, claras, atún, whey,
  avena, arroz, camote, cottage, etc., con porciones de gimnasio). La búsqueda
  acepta singular/plural, muestra primero los básicos fitness y lo que empieza
  con lo escrito, deja marcas y comida rápida al final y no repite nombres.
- Encuesta inicial paso a paso con la misma fórmula que la tarjeta
  (Harris-Benedict, base técnica); rellena con `wgym_calorias_v1` si existe.
- Extras: agua, peso con gráfico, racha, medallas con confeti, resumen
  semanal (verde/rojo), tarjeta para compartir, recordatorios al abrir,
  comidas por momento (la once se llama «Snack» desde el 10-10-2026, la clave interna sigue siendo `once`) y frase del día. Recetas: recetario
  propio en `nutri-recetas.js` (la dueña NO quiere sus recetas de
  `comidas-saludables.html` aquí), cada una con «Agregar a mi día».
  **🔎 Buscador de recetas (24-10-2026, pedido de la dueña):** casillero amarillo `#recQ` arriba de las categorías;
  `filtrarRecetas` busca por nombre, categoría o ingrediente (sin tildes, acepta plural) en todas las categorías y
  oculta las demás sin redibujar la lista; sin texto vuelve a la categoría elegida. Al buscar también salen las recetas
  ocultas por «lo que no como», con el aviso «🙈 Tiene algo que marcaste que no comes» (la dueña marcó lácteos y no veía
  sus recetas con queso sin lactosa).
  «Waffles alto en fibra» (24-10-2026, receta de la dueña, primera de Desayuno): 2 porciones, cada una ≈303 kcal,
  14 g de proteína, 26 g de carbohidratos y 16 g de grasa (calculado con sus ingredientes y la etiqueta de Simi Fibra).
  «Desayuno fit A» (sándwich masa madre con huevo, palta y pavo; 24-10-2026, nombre elegido por la dueña, armada con el desayuno que la dueña anotó en la app):
  1 porción ≈455 kcal, 26 g de proteína, 34 g de carbohidratos y 23 g de grasa. Tal como lo come ella: 1 lámina de
  queso y 1 de jamón de pavo, sin sal, pimienta ni orégano (no agregar extras a sus recetas).
  «Postre fit A» (24-10-2026, armado con la colación que anotó la dueña; primera de Postre): bowl de yogur proteico con
  batido whey, avena, chía, manzana verde, Cereal Balls, avellanas y botones de chocolate blanco (7 g): ≈453 kcal,
  29 g de proteína, 59 g de carbohidratos y 13 g de grasa. Con «Agregar a mi día» va al «Snack de la mañana» (campo `comida:"colacion1"` de la receta, pedido de la
  dueña; sin ese campo se usa `RECETA_COMIDA` según la categoría).
  **Nombres de comidas (24-10-2026, pedido de la dueña):** «Colación de la mañana» se llama «Snack de la mañana» y «Snack»
  se llama «Snack de la tarde» (claves internas `colacion1` y `once` sin cambio). «Colación de la noche» sigue igual. La hora de cada comida (`.hora-com`) va en
  amarillo con letra negra en los dos temas (pedido de la dueña, al final de `nutri-claro.css` y `nutri-oscuro.css`).
  **✏️ Editar cada ingrediente de una receta anotada (24-10-2026, la dueña: "a veces consumo menos gramos, sin que se
  cambie la receta, solo en este lado cada día"):** las recetas con `ingr` en `nutri-recetas.js` (por ahora sus 3:
  Waffles alto en fibra, Desayuno fit A y Postre fit A; formato `[nombre, cantidad, unidad, kcal, P, C, G]` por porción)
  guardan los ingredientes en el alimento anotado (`it.ing`, con `q0` base y `q` de ese día). El ✏️ de «Hoy» abre
  `editarReceta`: un casillero por ingrediente, total al instante, «Guardar cambio» (solo ese día, la porción dice
  «· ajustada hoy») y «↩ Volver a la receta original». Lo anotado antes sin `it.ing` toma los ingredientes de la receta
  por nombre. Al agregar otra receta de la dueña, ponerle `ingr` con valores que sumen sus totales. Waffles quedó en
  300 kcal, 15 g P, 24 g C y 16 g G por porción (suma exacta de sus ingredientes). El pan del Desayuno fit A va por láminas (2 láminas = 61 g), pedido de la dueña.
  **Fibra, potasio, azúcar, sodio y vitamina C de las recetas (24-10-2026, la dueña: "los waffles tienen fibra y no
  marca"):** 8.º campo de cada `ingr` = objeto `{fi, po, az, na, vc}` de esa cantidad (valores de las tablas NUTRI_*);
  `microReceta` los suma según lo comido (`microDe` lo usa para `cat:"Receta"`). Por porción: Waffles fibra 5,8 g ·
  Desayuno fit A 3,7 g · Postre fit A 9,8 g.
  **Recetas de varias porciones (27-10-2026, la dueña: "son dos porciones pero yo solo me comeré una"):** campo `rinde` en `nutri-recetas.js` (Waffles y Banana split: 2); el detalle muestra «🍽 Por 1 porción · la receta rinde N», «Receta entera (N porciones): X kcal» y el botón «+ Agregar 1 porción a mi día». Las calorías y `ingr` de la receta siempre van por 1 porción. Desde el 28-10-2026 (la dueña creyó que el banana split le anotaba la receta entera) la porción dice «1 porción = 1 taza (la receta rinde 2)» y la de los waffles «1 porción (la receta rinde 2)».
  «Banana split en taza» (27-10-2026, receta armada para la dueña con lo que tenía: sin proteína ni frutillas; leche en polvo, crema de avellanas En Línea sin azúcar al centro, láminas de almendra y gotas de chocolate Carat sin azúcar; Ninja y microondas de perillas): Postre, 2 tazas, por taza 484 kcal, 26 g P, 52 g C y 20 g G (sin plátano para decorar, pedido de la dueña; el mismo día la dueña cambió el centro: sin crema de avellanas, con 10 g de manjar con alulosa y 10 botones de chocolate blanco por taza; desde el 27-10-2026 lleva 60 ml de leche Surlat sin lactosa descremada líquida en la masa, porque le quedó muy espesa; suma exacta de su `ingr`, con las etiquetas de la crema de avellanas, 1 cucharada = 25 g, y de las gotas Carat). También se sumó «Gotas de chocolate Carat sin azúcar (Puratos)» a Marcas, que se anota **por porción** (pedido de la dueña; `CONTABLES` acepta «porción» desde ese día): 1 porción (2 cucharadas · 30 g) = 141 kcal, 0,9 g P, 1,8 g HC disponibles, 11,2 g G (casi toda saturada: manteca de palmiste), 5 g de maltitol; en la etiqueta los valores van corridos una fila respecto de los nombres. Ese día se sumó «Crema de avellanas con cacao En Línea sin azúcar» (Eckart) a Marcas: 1 cucharada (25 g) = 50 kcal, 1,6 g P, 5,8 g HC, 2,8 g G, 6,8 g de fibra, 22 mg de sodio, azúcar añadida 0. «Manjar con alulosa (Sí es dulce)» (27-10-2026, la dueña mandó la etiqueta) en Marcas: 2 cucharadas (30 g) = 73 kcal, 2,2 g P, 12 g HC disponibles, 2,2 g G, 2,4 g de fibra, 58 mg de sodio, azúcar añadida 0 (endulzado con alulosa, maltitol y sucralosa).
  Cereal En Línea Hojuela Choc con Balls sin azúcar (24-10-2026, la dueña mandó la etiqueta; es su «Cereal Balls»): Marcas,
  «3/4 taza (30 g)»: 96 kcal, 3,2 g P, 20 g HC, 1,6 g G, 3,7 g de fibra, 15 mg de sodio, azúcar añadida 0.
- **Se vende también a los vencidos (17-10-2026, la dueña: "quiero que los vencidos igual lo vean… tendría más
  posibilidades de vender esa app"):** la tarjeta bloqueada muestra igual el aviso `#nutriCard`, y en la app la
  mensualidad del gimnasio ya no bloquea: con WGYMNUTRI pagada se entra aunque el plan esté vencido; sin pagarla
  se ve la pantalla de pago de WGYMNUTRI. (Antes: plan vencido → app bloqueada con «Pagar mi mensualidad».)
- **Datos de salud solo en el teléfono** (`wgymnutri_v1_<NOMBRE>`): nunca en
  la hoja ni en el repo.
  **Recuperar datos con otro nombre (17-10-2026, Macarena Encalada perdió sus días):** `recuperarDatos()` (lo llama
  `leerDatos`): si la clave del nombre actual no tiene días, copia la clave `wgymnutri_v1_…` del teléfono con el mismo
  primer nombre y un apellido en común que tenga más días (no borra la antigua) y avisa «Recuperamos tus datos».
  Ojo: en iPhone el ícono de la pantalla de inicio y Safari guardan por separado; datos de otro teléfono no se recuperan.
- **GRATIS para los socios desde el 16-11-2026 (la dueña: "deja la app nutri abierta para todos los socios de mi gym, no les cobraré, y cuando se les venza su mensualidad se les bloquee"):** `NUTRI_GRATIS_SOCIOS = true` en `wgymnutri.html`: entra todo socio con su plan al día (`bloqueado(socio)`, fecha más nueva entre `socios.json`, la hoja y el teléfono) y con el plan vencido sale «App bloqueada» + «Pagar mi mensualidad»; al renovar en el mesón se desbloquea sola, y si vence con la app abierta se bloquea al volver a ella (`reevaluar`). No se consulta `listarNutri` ni se muestra la pantalla de pago ni el aviso «Tu WGYMNUTRI vence». El aviso `#nutriCard` de la tarjeta dice «GRATIS para ti mientras tu plan esté al día» (vencidos: «Renueva tu mensualidad y vuelve a usarla»). Todo lo de cobro (abajo) queda guardado: con `false` vuelve el cobro. La caja «🥗 WGYMNUTRI» del mesón sigue, pero ya no hace falta activar a nadie.
- **De pago: $3.000 al mes (desde el 22-10-2026, pedido de la dueña; antes $5.000).** Precio en
  `pago-datos.js` (`nutri`). Quien no la tiene activa ve la pantalla
  «Activa WGYMNUTRI» (`#vPago`: datos de transferencia, copiar, WhatsApp a
  Sara, «Ya pagué: revisar de nuevo»). La dueña la activa desde la **ficha
  del socio en el mesón** (`control.html`, caja «🥗 WGYMNUTRI»: «Activar 1
  mes ($3.000)» suma un mes desde hoy o desde la fecha vigente; «Quitar» la
  borra), que guarda en la hoja «WGYMNUTRI» con `activarNutri` (POST con la
  clave de administración); la app lee `listarNutri`. Ambas acciones viven en
  `docs/apps-script/Ingresos.gs` (instrucciones en
  `docs/apps-script-ingresos-salidas.md`). Nunca es gratis (la dueña, 10-10-2026): si el script no
  tiene `listarNutri`, nadie la tiene activa y todos ven la pantalla de pago. El teléfono
  guarda la última fecha vista (`wgymnutri_activa_v1`) para abrir al instante.
- **Ofertas (10-10-2026, pedido de la dueña):** en `pago-datos.js`
  (`nutriOfertas`): 1 mes $3.000 · 3 meses $8.000 · pack «Full Mensual +
  WGYMNUTRI» $35.000 (desde el 22-10-2026; antes $5.000 · $12.000 · $36.000). Al cambiar un
  precio, editar `pago-datos.js` y los textos/montos de la caja WGYMNUTRI en `control.html`. La pantalla de pago deja elegir la opción (cambia monto,
  comentario y el WhatsApp a Sara). En el mesón la caja «🥗 WGYMNUTRI» trae
  «Activar 1 mes» y «Activar 3 meses»; el pack se registra renovando el Full
  Mensual en la ficha como siempre + «Activar 1 mes».
  **Si la respuesta falla (22-10-2026, Matías Abello: salió «no se pudo guardar» tres veces y las tres
  quedaron en la hoja):** antes de avisar el error, `guardarNutri` vuelve a leer `listarNutri`; si ya
  trae la fecha nueva, lo da por guardado y borra el aviso.
  **🗑 Borrar ventas y sin repetidas (22-10-2026, Versión 23 del Apps Script, instalada por la dueña el 22-10-2026 a las 12:42, verificada idéntica al repo vía Drive; volver atrás: Versión 22):**
  cada venta de «💰 Ventas de este mes» trae 🗑 (`borrarVentaNutri`, POST con clave; verifica fila + nombre + fecha
  y solo borra la venta, no la fecha del socio), y `activarNutri` no anota otra venta si la fecha del socio ya era esa.
  Las ventas se van sumando (22-10-2026, la dueña): columna «Suma» con el acumulado del mes, fila «TOTAL DEL MES» y
  «Total vendido desde el comienzo» (`totalTodo` de `ventasNutri`, también de la Versión 23).
- **Actualización automática (10-10-2026):** `wgymnutri.html` trae `NUTRI_VERSION`
  y compara con `nutri-version.txt`; si el archivo es mayor, se recarga sola.
  **Cada vez que se cambie `wgymnutri.html`, subir los dos números juntos
  (AAAAMMDDNN).** Desde el 11-10-2026 la recarga usa `recargarFresco_` (dirección con `?nv=`,
  que se borra al cargar): `location.reload()` traía la copia guardada del teléfono y los socios
  no veían los alimentos nuevos (la dueña: "a mis socios no les aparece el dulce de maicena").
  La tarjeta usa lo mismo. Los números se escriben en casilleros de texto con
  `inputmode="decimal"` (los `type="number"` del iPhone borraban la coma: 63,1 → 631).
- **🏋️ Calorías según el tipo de entreno (18-10-2026, la dueña: "calcular mis calorías en los días más intensos,
  los de tren superior y los de descanso"; "hay socios que entrenan dos veces al día"):** en «Mi perfil», cuadro
  «🏋️ Mi semana de entrenamiento» (`htmlSemanaEntreno`): cada día de lunes a domingo se marca 🦵 Pierna / 💪 Superior /
  🔥 2 veces / 😴 Descanso (`D.semana`, solo en el teléfono). Con los 7 días marcados, `metaDia(iso)` da la meta de ese día
  (Hoy, recordatorios, resumen de la noche, festejo y días «en meta»): TMB × factor de la base técnica según el día
  (`FACTOR_TIPO`: descanso 1,2 · superior 1,55 · pierna 1,725 · 2 veces al día 1,9) menos el déficit del plan, nunca bajo
  el TMB. Proteína y grasas fijas; cambian los carbohidratos. «Hoy» muestra «Hoy: día de pierna · meta X kcal». Sin los 7
  días marcados, la meta es la misma todos los días (`D.metas`).
- **Cuatro ideas nuevas (18-10-2026, la dueña eligió las ideas 2, 3, 5, 6 y 8):**
  - 📉 Ajuste automático (`revisarAjuste`/`htmlAjuste`, arriba de «Hoy»): con el peso semanal, si en ≥3 semanas
    bajó menos de 0,1 kg por semana (solo «Bajar grasa») propone el siguiente déficit (velocidad tranquilo → normal →
    intenso, 250/375/500 kcal); si baja más del 1 % del peso por semana, el anterior. Solo propone («Sí, ajustar» /
    «Ahora no», `D.ajuste`); no vuelve a preguntar hasta 21 días y datos nuevos.
  - 🏋️ «Comidas de tu entreno» en «Hoy» los días de entreno (`htmlEntrenoComidas`): 3 opciones antes (30 min a 4 h,
    carbohidratos, `PRE_ENTRENO`) y 3 después (15-25 g de proteína en 2 h, `POST_ENTRENO`), rotan por día y respetan
    dieta/lo que no come; los días «2 veces» suma «Entre los dos entrenamientos».
  - 💧 Días «2 veces»: 2 vasos más de agua (en `metaDia`, salvo meta de agua fija).
  - 📋 Semana desde la rutina (`NUTRI_RUTINAS`, misma lista que `COACH_RUTINAS` de la tarjeta): reconoce la rutina
    elegida en la tarjeta (`wgym_coach_rutina_v1`) o con progreso en el teléfono y arma sola la semana una vez
    (`semanaAuto`): días de pierna/glúteo/femoral/cuádriceps/cuerpo completo → Pierna, el resto de la rutina → Superior,
    días sin rutina → Descanso. En Perfil, «📋 Armarla con mi rutina» la elige a mano. **Al sumar una rutina a
    `COACH_RUTINAS`, sumarla también a `NUTRI_RUTINAS`.**
- **⏳ Aviso de vencimiento (19-10-2026, la dueña eligió la idea 16):** desde 3 días antes de que venza WGYMNUTRI,
  «Hoy» muestra arriba «⏳ Tu WGYMNUTRI vence hoy/mañana/el <día>» (`htmlVence`) con «💳 Renovar ahora», que abre la
  pantalla de pago en modo renovación (`renovando`: «← Volver a la app» en vez de «No soy yo», texto «vence el…»). Con
  «Ya pagué» solo vuelve a la app cuando la hoja trae una fecha nueva («✅ ¡WGYMNUTRI renovada hasta…!»). El «Activar»
  del mesón ya suma el mes desde la fecha vigente, así que no se pierden días.
- **⭐ Lo de siempre y 💧 agua por horas (19-10-2026, la dueña eligió las ideas 18 y 24):** «⭐ Lo de siempre» se
  **SACÓ el mismo día** (la dueña: "sácamelo, no me gustó"; no volver a mostrarlo). Era, en cada comida de «Hoy»,
  «⭐ Lo de siempre: …» (`favComida`) agrega de un toque el alimento que el socio anotó más veces en esa comida en los
  últimos 30 días (mínimo 3), con la cantidad de la última vez; no aparece si ya está anotado. En «💧 Agua», línea
  `.agua-hora` con lo que debería llevar a esta hora (`aguaEsperada`: la meta repartida de 8:00 a 22:00): «⏰ Vas
  atrasado…» (rojo, si le faltan 2 vasos o más) o «✅ Vas al día…»; el recordatorio de agua usa la misma cuenta.
- **🟢 Nota WGYM del producto (19-10-2026, la dueña mandó un video de una app tipo Yuka):** en el detalle de los
  productos envasados (escaneados / Open Food Facts), arriba de los sellos, cuadro `.nota-card` (`notaProducto`/`pintarNota`)
  con nota 0-100 y calificación (Excelente ≥75 · Bueno ≥50 · Mediocre ≥25 · Malo), «Negativo»/«Positivo» por 100 g/ml
  (aditivos, calorías, azúcares, grasas saturadas, sodio, proteína ≥8 g, fibra ≥3 g) y «🧪 Ver aditivos» con el riesgo de
  cada uno (`ADITIVOS`: E-números con riesgo 0-3 según EFSA/IARC, orientativo; los que no están salen «Sin clasificar»).
  Cálculo: 60 puntos nutricionales (−12 por sello «ALTO EN», −6 si el azúcar duplica el límite, +6 proteína, +6 fibra) +
  40 de aditivos (−15 moderado, −5 limitado; uno alto deja 0 y la nota en máx. 49). Los aditivos vienen de Open Food
  Facts (`additives_tags`, campo `ad`); sin ese dato la nota sale solo de lo nutricional y lo dice.
  **Sin asustar (19-10-2026, la dueña: "para que gente como yo no nos asustemos"):** con aditivos, bajo la nota va un
  cuadro verde `.nt-calma`: los autorizados en Chile se usan bajo el máximo diario seguro (IDA); con la porción de la
  etiqueta no es peligroso, el cuidado es no comer mucho todos los días. Etiquetas suavizadas: Sin riesgo · Riesgo bajo ·
  Moderar el consumo · Evitar el exceso, y la fila dice «N para moderar».
  **Sin octógonos dibujados (19-10-2026, la dueña escaneó su cereal «En Línea Cereal Balls» sin azúcar añadida: "la caja
  no trae etiqueta"):** `htmlSellos` ya no dibuja el sello negro como si estuviera en el envase; muestra en texto
  `.aviso-limite` «Según su tabla nutricional, pasa el límite de: calorías (más de 275 kcal por 100 g)…» y explica que la
  ley chilena solo exige el sello si al producto le agregan azúcar, grasa o sal. En la nota dice «Sobre el límite (…)».
- **📋 Escanear menú (19-10-2026, la dueña vio «Escanear menú» en otra app y eligió la versión gratis):** pestaña
  «📋 Escanear menú» en «Agregar comida» (`modoMenu`): foto de la carta (`fotoMenu`: 1.800 px, gris y más contraste) →
  Tesseract (el mismo de las etiquetas) → cada línea sin precios se busca en la lista (`platoDeLinea`: el nombre del
  alimento debe calzar en ≥60 % con la línea; prefiere comida chilena/rápida) → lista de platos encontrados con kcal;
  tocar uno abre el detalle normal. Las líneas sin plato van en «¿No salió tu plato?» y abren 🔎 Buscar con ese texto.
  Sin IA pagada: solo reconoce platos de la lista. Probado con una carta de prueba: 8 de 10 platos. Los botones de «Agregar
  comida» van en una grilla de 4 × 2 con ícono arriba (`.tabs-agr`), todos a la vista sin deslizar (la dueña no encontraba
  «Escanear menú»; eligió la opción de dos líneas). Ese día se
  sumaron Ensalada César, Churrasco palta/solo, Lomito palta, As italiano, Ceviche, Milanesa de pollo y Fajitas de
  pollo. Si la dueña manda cartas de locales de Tocopilla, sumar sus platos a la lista.
- **🥗 Panel de ventas WGYMNUTRI en el mesón (18-10-2026, idea 8):** `control.html`, panel antes de «Socios del gimnasio»
  (`verVentasNutri_`): activas ahora, vencen en 7 días, vencidas hace menos de 30 días (para ofrecerla de nuevo) con
  `listarNutri`, y «Entró este mes» con `ventasNutri` (POST con clave). Cada «Activar» manda `meses` y `monto` y el
  script los anota en la hoja «Ventas WGYMNUTRI». **Versión 22 del Apps Script instalada por la dueña el 19-10-2026 cerca de las 9:30,
  verificada idéntica al repo vía Drive** (instrucciones en `docs/apps-script-ingresos-salidas.md`; volver atrás: lápiz →
  Versión 21). Las activaciones anteriores a esa fecha no quedan en «Ventas WGYMNUTRI».
- **Horas de comida (10-10-2026, pedido de la dueña):** en «Mi perfil», cuadro
  «🕒 Mis horas de comida» (una hora por comida, `D.horas`, solo en el teléfono;
  por defecto `HORAS_DEF`). La hora aparece junto a cada comida en «Hoy»,
  `comidaPorHora()` elige la comida según esas horas al tocar «+», y el
  recordatorio «Mis horas de comida» avisa si pasaron 30 min sin anotarla.
- **Recordatorios opcionales (10-10-2026):** en «Mi perfil», cuadro «🔔 Mis
  recordatorios» con interruptores (desayuno, agua, proteína, aviso al pasar la
  meta; `RECORDATORIOS`/`recOn`, guardado en `D.recordar` del teléfono). Son
  avisos al abrir la app: una página web no puede mandar notificaciones con la
  app cerrada sin un servicio de envío (push) aparte.
- **Logo de la cabecera que resalta (10-10-2026, la dueña mandó un video de su logo):**
  arriba a la izquierda de la app, `.logo-top` con `assets/wgymnutri-logo-cabecera.mp4`/`.webm`
  (los primeros 4,4 s del video, de frente, ida y vuelta para que el bucle no salte; sin
  sonido, 320 px), aro dorado/rojo que gira y brillo dorado que pulsa. Nombre y saludo en una
  sola línea (con «…» si no cabe).
- **Letra del mesón (16-11-2026, la dueña: "la tipografía que tengo en mi mesón"):** `<style>` después de `nutri-oscuro.css` en `wgymnutri.html`: `--display`, `--cond` y `--body` en Atkinson Hyperlegible, todo en negrita 700, MAYÚSCULAS y **sin cursiva** (reemplaza la cursiva 800 de `nutri-claro.css`); los números siguen en Anton.
- **🎨 Colores menta y coral (16-11-2026, la dueña eligió la opción 1 de 3: "un color más bonito que sea tanto para hombre como para mujer"):** en `nutri-claro.css`, `nutri-oscuro.css` y las variables `--red`/`--gold` de `wgymnutri.html` el rojo pasó a turquesa menta `#14B8A6` (`#2DD4BF`, sombras `#0E7C70`) y el dorado a coral `#FF7A59` (`#FFA587`); fondo claro `#F4FBF8`. Los avisos de «te pasaste»/tope/nota mala siguen en rojo, y los cuadros amarillos que pidió la dueña (buscador, horas de comida) siguen amarillos. Tema claro por defecto (clave nueva `wgymnutri_tema_v2`); el oscuro sigue en «Mi perfil».
- **Diseño (10-10-2026):** fondo blanco con el estilo de la tablet de la puerta
  (`nutri-claro.css`, va encima del CSS de la app; subir `?v=` al cambiarlo),
  letras grandes y negras a pedido de la dueña. Recetario solo saludable
  (438 recetas, sin pan blanco, frituras, embutidos ni postres con azúcar).
  Al abrir una receta se usa `history.pushState`: el gesto «atrás» del
  teléfono vuelve a la lista.

