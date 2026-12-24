# Registro 2026-12-14 — Secciones Loble y Pagos, videos y archivo para el agente

Interno: no se publica (la carpeta `interno/` no la lee Docusaurus).

## Qué cambió

- **Dos secciones nuevas con su pestaña y su barra lateral**, en el mismo sitio y la misma búsqueda:
  - `loble/` → `/loble` (punto de venta: instalar, ingresar, actualizar, caja, vender, crédito, cotizaciones,
    sin internet, sincronización, numeración, giros, impresora, aviso de pago y bloqueo, problemas comunes y
    preguntas frecuentes). 14 páginas.
  - `pagos/` → `/pagos` (cuenta y prueba gratis, mis empresas, cada medio de pago, pago automático, estado de
    cuenta, vencimiento y suspensión, convenio en cuotas, planes, cambio de plan y pago anual, preguntas
    frecuentes). 16 páginas publicadas y 1 en borrador.
  - Instancias `loble` y `pagos` de `plugin-content-docs` en `docusaurus.config.ts`, con `sidebars-loble.ts` y
    `sidebars-pagos.ts`; búsqueda local con `docsDir: ['docs','loble','pagos']`; íconos de las categorías nuevas
    en `src/theme/DocSidebar/index.tsx`.
- **Lista de precios nueva en borrador** (`pagos/planes/precios-clientes-nuevos.md`, `draft: true`): no sale en
  el sitio publicado hasta que el dueño la confirme.
- **Componente `<VideoTutorial id="" titulo="…" />`** global (`src/theme/MDXComponents.tsx`): sin `id` muestra
  «Video próximamente»; con `id` incrusta YouTube sin cookies. Va en cada página de tarea.
- **`interno/videos-pendientes.md`**: 25 videos (L1–L13, P1–P12) con su guion de 60–90 s.
- **Archivo para el agente de WhatsApp**: `scripts/llms.mjs` junta las páginas públicas de las tres secciones en
  `static/llms.txt` (índice) y `static/llms-full.txt` (texto completo). `bun run build:llms` compila y lo
  regenera. Excluye borradores, ocultas, la referencia de la API y la parte de desarrolladores; quita
  comentarios, preguntas para el dueño, videos y capturas pendientes.
- **`AGENTS.md` del manual**: las tres secciones, la regla de no nombrar Pro-8 ni Facturador en `loble/`,
  `description` y `keywords` obligatorios, cómo marcar preguntas para el dueño, videos, el archivo para el
  agente (§2b) y la tabla de qué sección tocar cuando cambia cada repositorio (§4).

## Por qué

Pedido del dueño: documentar Loble y los pagos «en otro apartado», preparar los videos y dejar una base de
conocimiento para el agente de soporte por WhatsApp.

## De dónde salió el contenido

Leído del código de las ramas principales al 2026-12-14: `nubetec-api` (`1b1b0b4`), `nubetec-app` (`96e183f`) y
`vendemaster_app` (`f1f8be56`, incluye la versión estable +32), y de `.workspace/pro-8-puente.md`. Los textos de
pantalla se copiaron del código. Lo que el código no deja claro va marcado como
`{/* PREGUNTA PARA EL DUEÑO: … */}`, que no se publica.

## Cómo se verificó

- `bun run build`: compila sin errores (`onBrokenLinks: throw`). Los avisos que quedan ya estaban antes
  (anclas rotas en páginas `/mozo/…`).
- `build/loble` y `build/pagos` existen; la página en borrador no está en el build; la búsqueda encuentra las
  páginas nuevas.
- `bun run build:llms`: 342 páginas en `llms.txt` / `llms-full.txt`, sin restos de preguntas, videos ni
  capturas pendientes, con enlaces absolutos.
- Sitio servido en local y revisado en computadora (1366×768 y ancho del panel) y celular (375×812), incluido el
  menú del celular: pestañas, barras laterales y el recuadro «Video próximamente» se ven bien.

## Qué quedó sin verificar

- **No hay capturas reales**: cada página lleva un aviso «Captura pendiente».
- El contenido se leyó del código; no se recorrió cada pantalla en Loble ni en la web de pagos corriendo.
- No se miró en tablet (768×1024) ni en modo claro/oscuro uno por uno.
- El servidor local de Loble (rama `feat/l5-estable`) queda fuera: no está fusionado.
- El build del despliegue (Dockerfile) no corre `llms.mjs`: el archivo se regenera a mano y se sube con el commit.
- La pestaña del navegador dice «… | Facturador» también en Loble y Pagos (título del sitio).
- Los ítems de la barra lateral tienen «[object Object]» en su etiqueta accesible: viene del envoltorio de íconos
  que ya existía y afecta también a las secciones viejas.
- La página vieja `docs/guias-adicionales/Otros/aviso-de-cobro-y-mis-pagos` se superpone con la sección Pagos.

## Preguntas abiertas para el dueño

1. Efectivo: dónde y a quién paga el cliente.
2. Qué pasa al llegar al límite de comprobantes del plan.
3. Si el pago anual está encendido en producción y cuántos meses cobra.
4. Lista nueva: nombre del plan «Facturador», desde cuándo rige, cómo se cobran los S/15 por cada 1,000
   comprobantes extra y si Inicio emite solo notas de venta.
5. Si por el pago del plan se emite boleta o factura.
6. Si se publican los días de gracia antes de suspender.
7. Si Loble estará en iPhone o en el navegador.
8. Si Windows todavía muestra la advertencia de SmartScreen al instalar.
9. Si los recordatorios por correo llegan solo a empresas con avisos activos.

## Respuestas del dueño aplicadas (2026-12-14, tarde)

- **Efectivo:** se paga a tu proveedor (quien vendió el servicio); si no lo ubica, a soporte.
- **Límite de comprobantes:** se amplía solo el límite, pidiéndolo a soporte; el precio no se publica (propuesta
  de +1,000 por S/ 15 al mes solo en el borrador de precios).
- **Pago anual:** 10 meses pagados, 12 de uso; publicado.
- **Planes:** Inicio emite solo notas de venta. Queda abierto S/ 70 frente a S/ 75 del plan con facturación: el
  borrador sigue en `draft`.
- **Comprobante por el pago:** función futura (casilla con RUC, razón social y dirección). La página solo dice que
  se pide a soporte.
- **iPhone:** no disponible; la página lo dice así.
- **SmartScreen:** sigue saliendo; instalar.md lo explica y lleva captura pendiente del aviso.

### Lo que hace el código hoy (nubetec-api `1b1b0b4`), informado al dueño

- **Días antes de suspender:** ajuste global `billing.graceDaysSuspend` (Ajustes del panel; 30 de fábrica, 11 en
  producción) que solo actúa con el bloqueo automático encendido y con los avisos de la empresa activos. Se cuenta
  desde el vencimiento, o desde el día en que se activaron los avisos si fue después. Con 11: puede pagar hasta 9
  días después del vencimiento y se suspende el 10.º. La prueba gratis usa otro ajuste (`billing.trialGraceDays`,
  3 de fábrica: se bloquea 2 días después de terminar la prueba). El manual no publica el número: el aviso y el
  estado de cuenta dan la fecha exacta.
- **Correos:** los recordatorios, vencimiento y suspensión van al correo del usuario dueño de la empresa en NubeTec
  app (uno por empresa), pero **solo si la empresa tiene los avisos activos** (`noticesOn`). Las empresas creadas
  desde la web nacen con avisos; las importadas, sin avisos salvo que se encienda `billing.noticesOnImport`. Los
  comunicados también saltan a las empresas sin avisos, salvo que el comunicado marque «incluir a las silenciosas».
  Difiere de lo que quiere el dueño (que llegue a todas): cambiarlo es trabajo en nubetec-api, no en el manual.

## Planes nuevos publicados (2026-12-14, noche)

El dueño definió los planes para clientes nuevos y reemplazan la lista del 2026-12-09: **Básico** S/ 50 (solo
notas de venta, 1 sucursal), **Estándar** S/ 75 «Más popular» (SUNAT, 1 sucursal, 3 usuarios, hasta 1,000
comprobantes electrónicos al mes) y **Personalizado** a cotizar. `precios-clientes-nuevos.md` deja de ser borrador;
«Qué incluye cada plan» y las preguntas frecuentes de planes los nombran. Siguen como pregunta el nombre «Estándar» y
«1 usuario» en Básico (los propuso el asistente).

**El sistema todavía no los tiene.** Los planes no están en el código: se importan de cada servidor de facturación
y se muestran en la web desde la base de nubetec-api (tabla `plans`: nombre, precio, `limits` y `is_public`). En la
base local hay «Básico» S/ 50 (2 usuarios, 500 comprobantes) y «Pro» S/ 100 sin límites; producción no se revisó. La
web marca «Recomendado» al segundo plan público cuando hay tres o más (no dice «Más popular») y no tiene un plan «a
cotizar»: un plan siempre lleva precio. Cargar los planes nuevos es trabajo en el servidor de facturación y en el
panel de NubeTec, no en el manual.

## Capturas reales, planes de producción y despliegue (2026-12-18)

**Qué cambió**

- Se juntó la rama `docs/loble-caja-principal` (11 páginas de caja principal y mesas).
- `pagos/planes/*`: los cuatro planes que devuelve hoy la API pública de producción (Emprendedor S/ 50,
  Restaurante pequeño S/ 75, Estándar S/ 75, Restaurante y hotel S/ 100). Reemplaza la lista
  Básico/Estándar/Personalizado del 2026-12-14.
- `Dockerfile`, `nginx.conf` y `.dockerignore`: la imagen vuelve a generar `llms.txt` y `llms-full.txt` en cada
  despliegue, sirve texto en UTF-8 y deja `/videos/` en caché.
- Capturas reales en Pagos (Mis empresas, crear cuenta, estado de cuenta, la ventana Pagar con Yape, Plin y
  depósito, planes por negocio) y la página Descargas en Instalar Loble.
- pro-8: sección «Serie propia de cada usuario» en Sucursales y series, con captura. App Android y VendeYA con
  aviso de «antigua» que lleva a `/loble`.

**De dónde salen las capturas**

- Web y API de pagos de `main` corriendo en local (`:3031` y `:3021`, base `nubetec_compra`), con un pro-8
  falso, una cuenta de prueba y dos empresas de ejemplo. Los medios de pago son valores de ejemplo
  («999 999 999», «Banco de ejemplo»).
- pro-8 local (Docker de WSL), empresa de prueba `g1restaurant`. El nombre del equipo se cambió en la captura
  por «CAJA-1».
- Edge sin ventana manejado por CDP (sin instalar nada).

**Cómo se verificó:** `bun run build:llms` sin errores (354 páginas) y las páginas servidas, revisadas a ojo en
computadora y en 390 px.

**Qué quedó sin verificar o pendiente**

- Orden de compra: el pro-8 local no tiene la versión nueva (IGV por línea, «Precio incluye IGV», proveedor
  por RUC); se capturará cuando esté desplegada. Tienda Virtual: sin capturas todavía.
- Loble: capturas pendientes (se compila la app de Windows de `estable/1.0.1`).
- Las preguntas de pago sobre la factura del plan: la función existe en la API pero está apagada en producción;
  la página sigue diciendo «pídela a soporte».
- Videos: sin grabar hasta que el dueño apruebe instalar ffmpeg y Playwright.

**Datos de prueba que se cambiaron en local** (y cómo quedan): ver `.workspace/hub-pruebas-local.md`,
sección «Cuenta de prueba del manual en nubetec-app local (2026-12-18)».

## Separación, chat y videos del panel (2026-12-18)

- Loble y Pagos se mudaron a `gians96/manual-nubetec`; aquí queda el Panel de administración y la barra enlaza allá.
  Las carpetas `loble/` y `pagos/` siguen en el árbol pero ya no se compilan: se borran al fusionar.
- Botón «Pregúntale al manual», igual que en el otro manual (solo aparece si se compila con `DOCS_CHAT_URL`).
- `VideoTutorial` acepta `src` (MP4 en `static/videos/`). Cuatro videos grabados con datos de prueba en local, sin
  voz y con texto en pantalla: crear un producto (Creación básica), nota de crédito (sección nueva en Lista de
  comprobantes), reporte de ventas (Ventas: Documentos) y usuarios con su serie propia (Agregar usuarios).
- Verificado: `bun run build` sin enlaces rotos; cada video revisado cuadro por cuadro contra su página. La nota de
  crédito y el reporte se grabaron en una empresa local en SUNAT demo (las de giro están en modo interno y no emiten).
- Sin verificar: el despliegue, y que la pantalla de la nota de crédito sea igual en producción (se grabó con el
  servidor local).

## Videos con zoom, pasos y versión vertical (2026-12-21)

Pedido del dueño (2026-12-21): mejorar cómo se ven las transiciones de las acciones para que el cliente las siga.
Se rehicieron los siete videos con un estándar nuevo, escrito en `interno/videos-pendientes.md`: portada y cierre,
zoom suave a cada acción, cursor con onda en el clic, barra de subtítulo abajo con «Paso n de N», fundidos cortos y
una versión vertical 9:16 para el celular.

**Qué cambió**

- Los cuatro videos del panel (producto, nota de crédito, reporte de ventas y usuarios), rehechos con el estándar nuevo (16:9 en `static/videos/`, 9:16 en
  `static/videos/vertical/`), y su portada, que ahora es la del título.
- `VideoTutorial` acepta `vertical`: en una pantalla de menos de 600 px reproduce esa versión (sin portada, que es
  16:9) y debajo deja el enlace «Ver en horizontal» o «Versión para celular». CSS `.video-tutorial__video--vertical`
  (9:16, alto máximo de 80 % de la pantalla).
- `interno/videos-pendientes.md`: el estándar de grabación.

**Cómo se verificó**

- Cada video se revisó con una hoja de cuadros (ocho cuadros del 16:9 y cuatro del 9:16): textos, pasos, zoom y
  que no se vea ninguna llave. En «Usuarios» se vio el token de la API de un usuario de prueba en la ventana de
  edición y se volvió a grabar difuminado.
- `bun run build` sin errores. La página de Yape, servida desde `build`, en 390×844 reproduce
  `videos/vertical/pagar-con-yape.mp4` (1080×1920, 34,3 s) y en 1366×768 el 16:9 (1920×1080), con su enlace a la otra
  versión.

**Qué quedó sin verificar**

- Las otras páginas con video se comprobaron solo por el build, no abiertas una por una.
- Tablet (768 px) y modo oscuro: el reproductor es el del navegador; no se miraron.
- Los videos de Loble siguen pendientes: hace falta la app instalada y control de la pantalla.

Datos de prueba en la empresa demo local: una boleta más (BB01-5), su nota de crédito (BC01-3) y un producto «Galleta
de chocolate 6 unid.» repetido.
