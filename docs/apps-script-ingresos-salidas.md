# Ingresos completos y MARCAR SALIDA: cambio para el Apps Script del check-in

Este cambio es para el proyecto de Apps Script que recibe los ingresos del
QR (el que guarda en la hoja **"WGYMADNSPORT - Ingresos por Tarjeta QR"**).
Las páginas del sitio (`control.html`, `pantalla.html` y `tarjeta.html`)
**ya están preparadas**: mientras no hagas este cambio, siguen funcionando
como hoy.

## Por qué desaparecían los primeros ingresos

El script, al responder la lista de ingresos, entrega **solo los últimos
20** (`Math.min(20, …)` dentro de `doGet`). Cuando entra la persona número
21 del día, la primera deja de aparecer en pantalla. **Los ingresos nunca
se borraron**: todos siguen guardados en la hoja (al 03-10-2026 había
2.565 ingresos registrados desde el 20-08-2026).

Con este cambio, las pantallas piden **todos los ingresos del día** (fecha
de Chile), y la salida de cada socio queda guardada en la misma hoja
(columnas E "Salida", F "Origen salida" y G "Código tarjeta", que hoy están vacías).

## Pasos (unos 10 minutos, desde el computador)

El proyecto correcto es el que tiene `listarSocios` y empieza con
`var SHEET_ID = "1CST4GI31…"`:
<https://script.google.com/d/1qDGKxf4tAqw4WkMnAdE2d48MKtMiL7MYe-fMq04MBoMzEsSe25_nKoAH/edit>

1. **Archivo nuevo `Ingresos`:** a la izquierda, junto a "Archivos", toca
   **＋ → Secuencia de comandos**, ponle de nombre `Ingresos`, borra el
   `function myFunction() {}` que aparece y pega **todo** el contenido de
   [`docs/apps-script/Ingresos.gs`](apps-script/Ingresos.gs). Guarda (💾).
2. **Línea 1 en `Código.gs` (dentro de `doGet`):** busca (Ctrl + F)
   `/* guardarSocio y borrarSocio NO se atienden` y, **justo en la línea de
   arriba**, pega:

   ```js
   var respIngresos_ = accionIngresos_(e); if (respIngresos_) return respIngresos_;
   ```
3. **Línea 2 en `Código.gs` (dentro de `doPost`):** busca
   `if (p.action === "guardarSocio") {` y, **justo en la línea de arriba**,
   pega:

   ```js
   var respIngresosPost_ = accionIngresosPost_(e); if (respIngresosPost_) return respIngresosPost_;
   ```

   No borres ni cambies nada más. Guarda (💾).
4. **Publicar sin cambiar el link:** **Implementar → Administrar
   implementaciones** → lápiz ✏️ de la implementación activa → "Versión":
   **Nueva versión** → **Implementar**. **No uses "Nueva implementación"**
   (crea otro link y las páginas dejarían de recibir los ingresos).
5. Si Google pide permisos, acéptalos.

## Cómo comprobar que quedó bien

Abre en el navegador el link del script terminado en
`/exec?action=listarIngresos`. Debe mostrar un texto que empieza con
`{"ok":true,"ingresos":true,"dia":"…` con los ingresos de hoy. Si muestra
`{"rows":[…` sin `"ingresos":true`, la versión nueva todavía no está
publicada (repite el paso 4).

## Quién puede hacer qué

| Acción | Quién | Cómo se protege |
| --- | --- | --- |
| `listarIngresos&dia=AAAA-MM-DD` | control.html, pantalla.html | Pública, igual que la lista de ingresos de hoy (nombres y horas, nunca el código de la tarjeta). |
| `miIngreso&nombre&apellido` | tarjeta.html | Solo el estado de esa persona hoy. |
| `ingresoTarjeta&nombre&apellido&forzar=1` | tarjeta.html, **solo** abierta con el QR de la puerta (`?ingreso=puerta`) | Cada escaneo es una visita nueva: si quedó abierto un ingreso anterior sin salida, se cierra solo (origen "nueva visita") y se agrega el nuevo. Solo si vuelve a escanear antes de 30 minutos desde su último ingreso, no se duplica. Abierta por cualquier otro enlace, la tarjeta solo consulta (`miIngreso`). |
| `salidaSocio&nombre&apellido&codigo` | El socio, desde su tarjeta | Desde el 03-10-2026 basta con su nombre, igual que para entrar (muchos Android escanean en un navegador y abren la tarjeta en otro, y el código no estaba). Solo cierra los ingresos de esa persona; sin el código queda con origen "tarjeta sin codigo" y recepción puede deshacerlo. |
| `registrarIngreso` (POST) | Recepción: botón "Registrar ingreso" de "¿No alcanzó a escanear?" | Clave de administración. Misma regla de visita nueva (no duplica antes de 30 minutos). |
| `registrarSalida` (POST) | Recepción (control.html) | Clave de administración (`ADMIN_KEY`), la misma de guardar socios. |
| `quitarSalida` (POST) | Recepción ("Deshacer") | Clave de administración, más la fila y la hora de ingreso exactas. |

**Modo prueba:** las páginas `prueba-control.html`, `prueba-pantalla.html`
y `prueba-tarjeta.html` (generadas con `node scripts/generar-pruebas-ingresos.js`)
mandan `prueba=1` en todas las llamadas: todo se guarda en la hoja
**"Pruebas ingresos"** (se crea sola), nunca en la hoja real, así que no
aparecen en las pantallas reales ni alteran estadísticas. Al terminar las
pruebas se borran esas páginas y esa hoja.

Ninguna borra ni mueve filas de la hoja. La respuesta antigua (sin
`action`, los últimos 20) y la acción `checkin` siguen iguales.

## Actualización WGYMNUTRI de pago (10-10-2026)

`Ingresos.gs` trae dos acciones nuevas: `listarNutri` (la app WGYMNUTRI
pregunta quién la tiene activa) y `activarNutri` (el botón «Activar 1 mes
($5.000)» de la ficha del socio en el mesón, con la clave de
administración). Guardan todo en una hoja nueva, **«WGYMNUTRI»**, que se crea
sola la primera vez. No hay que tocar `Código.gs`.

1. Abre el proyecto del script (enlace de arriba) y entra al archivo
   **Ingresos**.
2. Selecciona todo (Ctrl + A), bórralo y pega **todo** el contenido nuevo de
   [`docs/apps-script/Ingresos.gs`](apps-script/Ingresos.gs). Guarda (💾).
3. **Implementar → Administrar implementaciones** → lápiz ✏️ → "Versión":
   **Nueva versión** → **Implementar** (no "Nueva implementación").

Comprobar: el link del script terminado en `/exec?action=listarNutri` debe
mostrar `{"ok":true,"nutri":true,...`. Mientras no se instale, nadie puede
usar WGYMNUTRI (todos ven la pantalla de pago) y la ficha del mesón dice
«falta instalar».

## Actualización productos escaneados de WGYMNUTRI (10-10-2026)

`Ingresos.gs` trae dos acciones nuevas más: `listarProductos` y
`guardarProducto`. Cuando alguien escanea un producto en WGYMNUTRI (o lo crea
con la etiqueta), queda guardado en una hoja nueva, **«Productos»**, que se
crea sola, y desde ahí lo ven todos los socios en la búsqueda. Solo guarda
datos de etiquetas (nombre, marca, calorías y macros por 100 g), nada
personal. Para corregir o borrar un producto, se edita o borra su fila en esa
hoja.

Se instala igual que la vez anterior: pegar **todo** el `Ingresos.gs` nuevo en
el archivo **Ingresos**, guardar y **Implementar → Administrar
implementaciones → lápiz ✏️ → Nueva versión → Implementar**.

Comprobar: el link del script terminado en `/exec?action=listarProductos`
debe mostrar `{"ok":true,"productos":[...]}`. Mientras no se instale, la app
funciona igual que antes (cada teléfono recuerda lo que escaneó él mismo).

## Actualización ranking del mes en la tarjeta (Versión 17, 11-10-2026)

`Ingresos.gs` trae dos acciones nuevas: `guardarReto` y `listarRetos`. En la
**tarjeta virtual** aparece «🏆 Ranking del mes»: el socio se une con un
**apodo** y el ranking muestra solo apodos y **días con ingreso al gimnasio en
el mes**. Los días los cuenta el script desde la hoja de ingresos (nadie puede
inventarlos). Se crea sola una hoja nueva, **«Retos»** (mes, código del
teléfono, apodo y nombre para contar sus días; la hoja es privada). Para sacar a
alguien del ranking, se borra su fila en esa hoja.

Se instala igual que las veces anteriores: pegar **todo** el `Ingresos.gs`
nuevo en el archivo **Ingresos**, guardar y **Implementar → Administrar
implementaciones → lápiz ✏️ → Nueva versión → Implementar**.

Comprobar: el link del script terminado en `/exec?action=listarRetos` debe
mostrar `{"ok":true,"retos":true,...`. Mientras no se instale, la tarjeta dice
«El ranking se activa cuando el gimnasio actualice su sistema».

### Versión 20 (11-10-2026): ranking con nombres en el mesón

Acción nueva `rankingAdmin` (POST con la clave de administración): el mesón
(`control.html`) muestra el ranking del mes con el apodo, el **nombre real** y
los días de cada socio, para saber a quién premiar. Se instala igual: pegar todo
`Ingresos.gs` en **INGRESOS.gs**, guardar, **Implementar → Administrar
implementaciones → lápiz ✏️ → Nueva versión → Implementar**.

## Versión 21 (11-10-2026): ranking por grupos

`guardarReto` guarda el grupo del plan (`g`: mensual, turno o tres) en la columna F
«Grupo» de la hoja «Retos», y `listarRetos`/`rankingAdmin` lo devuelven en cada fila
para que la tarjeta y el mesón muestren un ranking por grupo. Se instala igual que las
anteriores: pegar `Ingresos.gs` completo en INGRESOS.gs, guardar, Implementar →
Administrar implementaciones → lápiz → Versión nueva → Implementar.

## Versión 22 (18-10-2026): ventas de WGYMNUTRI en el mesón

Cada «Activar 1 mes» / «Activar 3 meses» de la ficha del mesón queda anotado en la hoja
nueva «Ventas WGYMNUTRI» (fecha, nombre, apellido, meses y monto; la hoja se crea sola).
Acción nueva `ventasNutri` (POST con la clave de administración): el panel «🥗 Ventas
WGYMNUTRI» de `control.html` muestra lo que entró en el mes. Las activaciones hechas antes
de instalar esta versión no quedan anotadas. Se instala igual que las anteriores: pegar
`Ingresos.gs` completo en INGRESOS.gs, guardar, Implementar → Administrar implementaciones →
lápiz → Versión nueva → Implementar (para volver atrás: Versión 21).

## Versión 23 (22-10-2026): borrar ventas de WGYMNUTRI y sin ventas repetidas

- Acción nueva `borrarVentaNutri` (POST con la clave de administración): cada venta del panel
  «💰 Ventas de este mes» del mesón trae un 🗑 para borrarla. Solo borra la fila de «Ventas
  WGYMNUTRI»; la fecha de WGYMNUTRI del socio no cambia.
- `activarNutri` ya no anota otra venta si la fecha guardada del socio era la misma (el mismo
  «Activar» tocado de nuevo cuando al mesón no le llegaba la respuesta).
- `ventasNutri` entrega además `totalTodo`: lo vendido desde que se anotan las ventas, para el
  «Total vendido desde el comienzo» del mesón.

Se instala igual que las anteriores: pegar `Ingresos.gs` completo en INGRESOS.gs, guardar,
Implementar → Administrar implementaciones → lápiz → Versión nueva → Implementar (para volver
atrás: Versión 22).

## Versión 24 (24-10-2026): 🛒 Tienda WGYM (ventas e inventario)

Para la página nueva `tienda.html` (ventas, inventario, resumen, fiados y códigos de barra de los productos
que vende el gimnasio). Seis acciones nuevas, **todas solo con la clave de administración** (POST), porque
traen costos y ganancias:

- `tiendaListar`: productos + movimientos de los últimos 120 días + fiados pendientes + totales.
- `tiendaProducto`: crea o edita un producto (el stock inicial de un producto nuevo queda como «entrada»).
- `tiendaVenta`: anota una venta y descuenta el stock. Cada venta trae un id: si llega dos veces, no se
  descuenta dos veces.
- `tiendaEntrada`: llegó mercadería (suma stock y actualiza el costo) o ajuste de inventario.
- `tiendaAnular`: anula una venta y devuelve el stock.
- `tiendaFiadoPagado`: marca un fiado como pagado.

Las hojas «Tienda productos» y «Tienda movimientos» se crean solas la primera vez. Se instala igual que las
anteriores: pegar `Ingresos.gs` completo en INGRESOS.gs, guardar, Implementar → Administrar implementaciones →
lápiz → Versión nueva → Implementar (para volver atrás: Versión 23).

## Versión 25 (25-10-2026): 🛒 Tienda — fecha de vencimiento, cierre de caja y vitrina en la tarjeta

- La hoja «Tienda productos» suma la columna M «Vence» (fecha de vencimiento de cada producto, AAAA-MM-DD).
  Si una página antigua edita un producto sin mandar la fecha, se deja la que tenía.
- Acción nueva `tiendaCierre` (solo con la clave): guarda el cierre de caja del día en la hoja nueva
  «Tienda cierres» (fondo, efectivo de ventas, fiados cobrados en efectivo, esperado, contado, diferencia y
  nota). Un cierre por día: si se cierra de nuevo, se corrige el de ese día.
- `tiendaListar` entrega además los cierres de los últimos 120 días y `v: 25`.
- Acción pública nueva `tiendaVitrina` (para la tarjeta de los socios): entrega solo nombre, categoría,
  detalle, precio de venta, foto y cuántos quedan (tope 9) de los productos activos. Nunca costos, códigos
  ni ventas. Caché de 60 s. Mientras no esté instalada, la tarjeta no muestra la tienda.

Se instala igual que las anteriores: pegar `Ingresos.gs` completo en INGRESOS.gs, guardar, Implementar →
Administrar implementaciones → lápiz → Versión nueva → Implementar (para volver atrás: Versión 24).

## Versión 26 (27-10-2026): 🛒 Tienda — cuotas, packs, precio de lanzamiento, gastos y pedidos

- La hoja «Tienda productos» suma la columna N «Extra» (JSON): `pack` (partes de un pack), `ped` (pedido del que
  vino) y `lanz` (precio de lanzamiento hasta una fecha). Si una página antigua edita un producto sin mandarlo, se
  deja el que tenía.
- `tiendaVenta`: un pack no tiene stock propio; descuenta cada parte y lo anota como ajuste «PACK <venta>: …».
  `tiendaAnular` devuelve también esas partes.
- Acción nueva `tiendaAbono` (solo con la clave): abono de un fiado en cuotas (fila «abono» en «Tienda
  movimientos»). Cuando los abonos llegan al total, el fiado queda «pagado cuotas <fecha>».
- Acción nueva `tiendaGasto` (solo con la clave): gastos de la tienda y pedidos (hoja nueva «Tienda gastos»:
  Fecha · Tipo · Id · Detalle · Monto · Categoría). `tiendaListar` entrega `gastos` y `v: 26`, y siempre trae los
  abonos de los fiados pendientes.
- `tiendaVitrina`: los packs muestran cuántos alcanzan sus partes y el precio de lanzamiento sale con `nuevo` y
  el precio anterior (`antes`).

Se instala igual que las anteriores: pegar `Ingresos.gs` completo en INGRESOS.gs, guardar, Implementar →
Administrar implementaciones → lápiz → Versión nueva → Implementar (para volver atrás: Versión 25).

## Versión 27 (27-10-2026): 🛒 Tienda — packs en la vitrina

- `tiendaVitrina`: un pack de prendas únicas al que le vendieron una parte por separado ya no sale en la tarjeta
  de los socios, y cada pack manda `fotos` (las fotos de sus partes) para mostrarlas juntas.
- Cada pack manda además `antes` (lo que valen sus partes por separado) y `ahorro` (el % que se ahorra), para que
  la tarjeta muestre «🎁 AHORRAS X %» con el precio suelto tachado.
- Cada prenda (ropa y zapatillas, no packs) manda `tipo`: `nueva` o `americana` (de `ext.tipo` de la ficha; si no lo
  tiene, «americana» en el detalle), para que la tarjeta muestre «✨ Nueva» o «♻️ Americana».
  Un pack de ropa manda `tipo` si todas sus prendas son del mismo tipo.
- Un producto con «⏳ Llega pronto» (`ext.pronto`) manda `pronto: true` y `llega` (fecha aproximada), para que la tarjeta
  muestre «LLEGA PRONTO» y deje reservarlo aunque todavía no haya stock.
- `tiendaListar` responde `v: 27`. Nada más cambia: solo hace falta instalarla antes de encender la tienda en la
  tarjeta de los socios.

Se instala igual que las anteriores (o con el botón de `copiar-codigo.html`): pegar `Ingresos.gs` completo en
INGRESOS.gs, guardar, Implementar → Administrar implementaciones → lápiz → Versión nueva → Implementar
(para volver atrás: Versión 26).

## Versión 28 (27-10-2026): 📌 Tienda — productos reservados

- `tiendaVitrina`: un producto marcado en su ficha con «📌 Ya me lo reservaron» (`ext.reserva`) manda
  `reservado: true` (sin el nombre de quien lo reservó) y deja de mandar `pronto`, para que la tarjeta lo muestre
  en gris con «RESERVADO» y nadie más lo pueda pedir. Si ya se vendió, sale como VENDIDO.
- `tiendaListar` responde `v: 28`.

Se instala igual que las anteriores (o con el botón de `copiar-codigo.html`): pegar `Ingresos.gs` completo en
INGRESOS.gs, guardar, Implementar → Administrar implementaciones → lápiz → Versión nueva → Implementar
(para volver atrás: Versión 27).

## Versión 29 (27-10-2026): 📌 Tienda — apartados como «RESERVADO»

- `tiendaVitrina`: un producto apartado desde el inventario («📌 Apartar», ajuste con nota «APARTADO #…» que todavía no
  tiene «LIBERADO» ni «RETIRADO») y sin stock manda `reservado: true`, para que la tarjeta lo muestre «RESERVADO» en vez
  de «SIN STOCK». Nunca se envía el nombre.
- `tiendaListar` responde `v: 29`.

Se instala igual que las anteriores (o con el botón de `copiar-codigo.html`); para volver atrás: Versión 28.

## Versión 30 (02-11-2026): 🏆 Ranking — los inscritos siguen de un mes a otro

- `listarRetos` / `rankingAdmin` (`calcularRetos_`): los días se siguen contando solo dentro del mes (el ranking parte
  de cero cada mes), pero participan todos los que alguna vez se unieron, no solo los del mes. Vale la fila más nueva
  de cada persona; si dice «(salió)», no aparece.
- `rankingAdmin` acepta `mes=AAAA-MM` para ver un mes anterior (botón «📅 Ver ranking del mes pasado» del mesón).
- Responden `v: 30` y `siguen: true`.

Se instala igual que las anteriores (o con el botón de `copiar-codigo.html`); para volver atrás: Versión 29.

## Versión 31 (10-12-2026): 🗑 Tienda — borrar productos de verdad

- Acción nueva `tiendaBorrar` (POST con la clave): saca la fila del producto de «Tienda productos» (la dueña: "no quiero
  ocultar, sino borrarlo"). Las ventas y movimientos anteriores se quedan.
- Hoja nueva «Tienda borrados» (fecha, id, nombre, categoría), para que el resumen siga sumando esas ventas en su sección.
- `tiendaListar` responde `v: 31` y `borrados`.
- Incluye también los cambios de la Versión 30 (ranking), por si no se había instalado.

Se instala igual que las anteriores (o con el botón de `copiar-codigo.html`); para volver atrás: Versión 30.
