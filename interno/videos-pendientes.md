# Videos pendientes del manual (interno)

> **No se publica.** Esta carpeta (`interno/`) está fuera de `docs/`, `loble/` y `pagos/`: Docusaurus no la
> sirve y el script del agente (`scripts/llms.mjs`) no la lee.

Cada página de tarea tiene un `<VideoTutorial id="" titulo="…" />`. Mientras `id` esté vacío, la página muestra
«Video próximamente». Al subir el video a YouTube, se pega su id (lo que va después de `v=` en la URL) en esa
página y se marca aquí como hecho.

**Cómo se graban (estándar desde el 2026-12-21):** guiones de Playwright con el Edge instalado, sobre datos de prueba
en local, grabados a 2560×1440 y montados después (Python con PIL y ffmpeg). Cada video lleva:

1. **Portada** de 2 s con el título y el logo de NubeTec, y **cierre** de 2 s: «¿Dudas? Pregúntale al manual o
   escríbenos por WhatsApp». Pasan a la imagen con un fundido.
2. **Zoom suave** (1,6 a 2,2×, entrada y salida de 0,7 s) hacia donde ocurre cada acción, y vuelta a la vista completa
   después del clic y al empezar cada paso.
3. **Cursor resaltado** que se mueve con suavidad y una **onda** en cada clic; después de cada acción, una pausa de 1 a
   1,5 s para que se vea el resultado.
4. **Subtítulo en una barra fija abajo**, fuera de la pantalla grabada, con «Paso n de N» y un texto corto. Al cambiar,
   el texto sale y entra con un fundido de 0,4 s.
5. **Fundido corto** (medio segundo como máximo) al cambiar de página, en vez de un corte.
6. Dos salidas: **16:9** (1920×1080) para el manual y **9:16** (1080×1920) para el celular y WhatsApp, recortada con el
   mismo zoom. La vertical va en `static/videos/vertical/<nombre>.mp4` y se pasa en `vertical="…"`: en una pantalla de
   menos de 600 px el manual reproduce esa, y debajo del video queda el enlace a la otra.

H.264 sin sonido, de 2 a 3 MB por video. La portada (`poster`) es la del título. Sin voz por ahora. Lo que podría verse
y es una llave (el token de la API de un usuario) se difumina en el guion. El grabador y los guiones quedaron fuera del
repositorio (usan direcciones y cuentas de prueba locales); para rehacer un video hay que volver a escribir su guion.

**Reglas para grabar**

- Datos de prueba, nunca de un cliente: empresa demo, RUC de prueba, montos de ejemplo.
- En Loble se dice «la nube» y «Panel de administración»; nunca el nombre interno del servidor.
- 60 a 90 segundos. Una sola tarea por video. Primero el resultado («al final tendrás…»), después los pasos.
- Celular para lo que se hace en celular (pagar con Yape, instalar en Android); computadora para caja y venta.
- Voz en español neutro, frases cortas. Subtítulos incrustados.

## Loble

| # | Página | Título | Estado |
|---|---|---|---|
| L1 | `loble/primeros-pasos/instalar.md` | Cómo instalar Loble en Windows y en Android | Pendiente |
| L2 | `loble/primeros-pasos/ingresar.md` | Cómo ingresar a Loble por primera vez | Pendiente |
| L3 | `loble/primeros-pasos/actualizar.md` | Cómo actualizar Loble | Pendiente |
| L4 | `loble/caja/abrir-y-cerrar-caja.md` | Cómo abrir y cerrar la caja en Loble | Pendiente |
| L5 | `loble/vender/hacer-una-venta.md` | Cómo hacer una venta en Loble | Pendiente |
| L6 | `loble/vender/credito-y-deudas.md` | Cómo vender al crédito y cobrar una deuda en Loble | Pendiente |
| L7 | `loble/vender/cotizaciones.md` | Cómo hacer una cotización y convertirla en venta en Loble | Pendiente |
| L8 | `loble/sin-internet/vender-sin-internet.md` | Qué hace Loble cuando se cae el internet | Pendiente |
| L9 | `loble/sin-internet/sincronizacion.md` | Cómo revisar y subir las ventas pendientes en Loble | Pendiente |
| L10 | `loble/sin-internet/numeracion-y-series.md` | Cómo se numeran los comprobantes con y sin internet | Pendiente |
| L11 | `loble/giros/funciones-por-giro.md` | Loble según tu tipo de negocio | Pendiente |
| L12 | `loble/impresion/configurar-impresora.md` | Cómo conectar la ticketera a Loble | Pendiente |
| L13 | `loble/mi-plan/aviso-de-pago-y-bloqueo.md` | Cómo pagar tu plan desde Loble | Pendiente |

## Pagos y planes

| # | Página | Título | Estado |
|---|---|---|---|
| P1 | `pagos/empezar/cuenta-y-prueba-gratis.md` | Cómo crear tu cuenta y tu empresa en NubeTec | Pendiente |
| P2 | `pagos/empezar/mis-empresas.md` | Recorrido por Mis empresas | Pendiente |
| P3 | `pagos/como-pagar/elegir-medio-de-pago.md` | Cómo pagar tu plan: elige tu medio de pago | Pendiente |
| P4 | `pagos/como-pagar/yape.md` | Cómo pagar tu plan con Yape | Pendiente |
| P5 | `pagos/como-pagar/plin.md` | Cómo pagar tu plan con Plin | Pendiente |
| P6 | `pagos/como-pagar/tarjeta.md` | Cómo pagar tu plan con tarjeta | Pendiente |
| P7 | `pagos/como-pagar/deposito.md` | Cómo pagar tu plan por depósito o transferencia | Pendiente |
| P8 | `pagos/como-pagar/pago-automatico.md` | Cómo activar el pago automático con tarjeta | Pendiente |
| P9 | `pagos/tu-cuenta/estado-de-cuenta.md` | Cómo leer tu estado de cuenta | Pendiente |
| P10 | `pagos/tu-cuenta/vencimiento-y-suspension.md` | Qué pasa si no pago a tiempo y cómo reactivar | Pendiente |
| P11 | `pagos/tu-cuenta/convenio-en-cuotas.md` | Cómo funciona el convenio en cuotas | Pendiente |
| P12 | `pagos/planes/cambiar-de-plan-y-pago-anual.md` | Cómo cambiar de plan o pagar el año | Pendiente |

---

## Guiones (60 a 90 s)

Formato: **[segundos] lo que se ve** — lo que se dice.

### L1 · Cómo instalar Loble en Windows y en Android

- **[0–8] Loble abierto en una PC y en un celular** — «En un minuto tienes Loble instalado en tu computadora o en tu celular.»
- **[8–25] Navegador en la página Descargas, clic en Descargar para Windows** — «Entra a la página de descargas de NubeTec. Reconoce tu equipo y te ofrece la descarga correcta.»
- **[25–40] Instalador; aviso de SmartScreen, Más información → Ejecutar de todas formas** — «Abre el archivo. Si Windows te avisa, pulsa Más información y Ejecutar de todas formas. No pide permisos de administrador.»
- **[40–65] Celular: Descargar para Android, abrir el APK, activar Permitir de esta fuente, Instalar** — «En Android descarga el APK y ábrelo. Si te pide permiso para instalar apps de este origen, actívalo y vuelve. Pulsa Instalar.»
- **[65–80] Loble abierto en la pantalla de ingreso** — «Listo. Ahora ten a mano la dirección de tu sistema, tu usuario y tu contraseña para ingresar.»

### L2 · Cómo ingresar a Loble por primera vez

- **[0–8] Pantalla de ingreso** — «Para entrar a Loble necesitas tres datos.»
- **[8–30] Escribir el dominio sin https, usuario y contraseña** — «El dominio es la dirección de tu sistema, sin http. Luego tu usuario y tu contraseña.»
- **[30–50] Pulsar Iniciar sesión; pasos de carga** — «La primera vez Loble descarga tu empresa, tus productos, tus series y tus clientes. Así queda listo aunque luego se caiga el internet.»
- **[50–70] Aviso «Este usuario está activo en…» y Usar este equipo** — «Si tu usuario estaba abierto en otro equipo, Loble te pregunta. Al aceptar, el otro se cierra y tu numeración continúa aquí.»
- **[70–85] Pantalla de venta** — «Ya estás dentro. El siguiente paso: abrir tu caja.»

### L3 · Cómo actualizar Loble

- **[0–10] Panel «Hay una nueva versión de Loble»** — «Cuando hay una versión nueva, Loble te avisa solo.»
- **[10–30] Novedades; Actualizar ahora o Más tarde** — «Puedes actualizar ahora o más tarde. Si es obligatoria, la pantalla no se cierra hasta actualizar.»
- **[30–55] Descarga con barra de progreso e instalador (Android y Windows)** — «Loble descarga, verifica e instala. En Android confirma Instalar; en Windows sigue el instalador.»
- **[55–75] Configuración › Sistema › Buscar actualizaciones** — «También puedes buscarla a mano en Configuración, Sistema.»
- **[75–85] Loble abierto con la sesión intacta** — «Actualizar no borra nada: tu caja y tus ventas siguen ahí.»

### L4 · Cómo abrir y cerrar la caja en Loble

- **[0–8] Caja cerrada** — «Para vender necesitas una caja abierta. Cada usuario tiene la suya.»
- **[8–30] Abrir caja; «¿Con cuánto efectivo empiezas?»; Caja abierta; Ir a vender** — «Pulsa Abrir caja, escribe el efectivo con el que empiezas y confirma.»
- **[30–55] Al final del día: Cerrar caja; reporte con métodos de pago** — «Al terminar, Cerrar caja. Revisa el reporte: efectivo, Yape, tarjeta y los comprobantes emitidos.»
- **[55–70] Imprimir el reporte en la ticketera** — «Imprímelo si tienes ticketera.»
- **[70–85] Contador «Todo guardado en la nube»** — «Antes de cerrar, fíjate que todo esté guardado en la nube. Sin internet también puedes abrir y cerrar: se sube solo, en orden.»

### L5 · Cómo hacer una venta en Loble

- **[0–8] Pantalla de venta en la PC** — «Así se hace una venta completa en Loble.»
- **[8–25] Buscar producto por palabras y con lector; cambiar cantidad** — «Busca el producto o pásalo por el lector. Toca la línea para cambiar cantidad, precio o descuento.»
- **[25–40] Elegir comprobante y cliente (boleta, factura con RUC)** — «Elige boleta, factura o nota de venta. Para factura, un cliente con RUC.»
- **[40–60] Cobrar (F9): método de pago, «El cliente te paga», vuelto, Finalizar Venta** — «Pulsa Cobrar o F9. Elige cómo te paga, escribe cuánto te entrega y Loble calcula el vuelto.»
- **[60–80] Ticket impreso; Enviar comprobante por WhatsApp; Nueva Venta** — «Imprime el ticket o envíalo por WhatsApp. Y a la siguiente venta.»

### L6 · Cómo vender al crédito y cobrar una deuda en Loble

- **[0–8] Carrito con cliente con DNI** — «Si tu cliente te paga después, véndele al crédito.»
- **[8–35] Cobrar › Al crédito; cuotas y fechas; Finalizar Venta** — «En el cobro elige Al crédito, define las cuotas y cada cuánto vencen.»
- **[35–65] Cobrar deudas: buscar cliente, tocar la venta, monto, método, Cobrar** — «Cuando vuelva a pagar, entra a Cobrar deudas, busca al cliente, escribe cuánto te da y cobra.»
- **[65–80] «Cobro registrado. Queda S/ …»; recordatorio por WhatsApp** — «Loble te dice cuánto queda y puedes recordarle su saldo por WhatsApp.»

### L7 · Cómo hacer una cotización y convertirla en venta en Loble

- **[0–8] Carrito armado** — «¿Te piden precio antes de comprar? Haz una cotización.»
- **[8–30] Guardar como cotización; PDF o ticket** — «Arma el carrito y elige Guardar como cotización. Compártela en PDF o imprímela.»
- **[30–60] Cotizaciones: buscar, abrir, Vender** — «Cuando el cliente acepta, búscala en Cotizaciones y pulsa Vender: el carrito se llena solo.»
- **[60–75] Cobro normal; «Ya se convirtió en venta»** — «Cobras como siempre y la cotización queda marcada como vendida.»

### L8 · Qué hace Loble cuando se cae el internet

- **[0–10] Se desconecta el wifi; el contador cambia a «1 por subir»** — «Se cayó el internet. Loble sigue vendiendo.»
- **[10–35] Venta con boleta; ticket con número y QR** — «El comprobante sale con su número definitivo y el QR de SUNAT. Es válido.»
- **[35–55] Lista: qué funciona y qué espera** — «Puedes vender, imprimir y abrir o cerrar caja. Las guías, los envíos por WhatsApp y las consultas de DNI esperan a la conexión.»
- **[55–75] Vuelve el wifi; contador a «Todo guardado en la nube»** — «Cuando vuelve el internet, todo sube solo.»
- **[75–90] Aviso de los 30 días** — «Ojo: Loble necesita conectarse al menos una vez cada 30 días.»

### L9 · Cómo revisar y subir las ventas pendientes en Loble

- **[0–10] Tocar el contador «3 por subir»** — «¿Quieres ver qué falta subir? Toca el contador.»
- **[10–35] Pantalla Sincronización con estados** — «Aquí ves cada venta: pendiente, sincronizando, recibida o sincronizada.»
- **[35–55] Sincronizar … pendientes** — «Para subir ya, pulsa Sincronizar.»
- **[55–80] Filtro Rechazados y su motivo** — «Si algo tiene problema, aparece en Rechazados con su motivo. No lo borres: escríbenos.»

### L10 · Cómo se numeran los comprobantes con y sin internet

- **[0–10] Dos cajas lado a lado** — «¿Cómo evita Loble que dos cajas repitan un número?»
- **[10–35] Series distintas por usuario** — «Cada usuario tiene su propia serie. Nadie más puede usarla.»
- **[35–55] Venta sin internet; mismo número al subir** — «Sin internet el número lo pone el equipo, y es el definitivo: la nube lo respeta.»
- **[55–75] Entrar con el mismo usuario en otro equipo** — «Un usuario, un equipo: si entras en otro, el anterior se cierra y la numeración sigue.»
- **[75–85] Guía de remisión pidiendo internet** — «Las guías y retenciones siempre necesitan internet.»

### L11 · Loble según tu tipo de negocio

- **[0–10] Menús de varios giros** — «Loble se arma según tu negocio.»
- **[10–30] Restaurante: Mesas, comanda a cocina, precuenta** — «Un restaurante ve sus mesas, envía la comanda a cocina y saca la precuenta.»
- **[30–45] Hotel: Recepción por piso; Cobrar y dar salida** — «Un hotel tiene Recepción, con las habitaciones por piso.»
- **[45–60] Farmacia: lotes y receta; Grifo: galones y placa** — «Una farmacia controla lotes y recetas; un grifo vende por galones y pide la placa.»
- **[60–75] Ferretería por metros; gimnasio Ingreso con QR** — «Ferretería por metros, gimnasio con ingreso por QR.»
- **[75–85] Configuración › Actualizar configuración de tienda** — «¿No ves una función? Actualiza la configuración de tienda.»

### L12 · Cómo conectar la ticketera a Loble

- **[0–8] Ticketera y PC** — «Conecta tu ticketera en menos de un minuto.»
- **[8–30] Configuración › Impresora; Por red; Buscar en la red** — «Elige cómo está conectada. Si es por red, pulsa Buscar en la red.»
- **[30–45] USB en Windows: Es una ticketera** — «Si es USB en Windows, elige la impresora y marca Es una ticketera.»
- **[45–65] Papel 80/58; Imprimir al vender; Abrir la gaveta** — «Elige el ancho del papel y si quieres que imprima al vender y abra la gaveta.»
- **[65–80] Probar; ticket de prueba; Guardar** — «Pulsa Probar, revisa el ticket y guarda.»

### L13 · Cómo pagar tu plan desde Loble

- **[0–10] Tarjeta de aviso de pago bajo la campana** — «Cuando se acerca tu fecha de pago, Loble te avisa una vez al día.»
- **[10–30] Mi plan y pagos: plan, próximo pago, Pagar** — «En Mi plan y pagos ves tu plan y cuánto toca pagar.»
- **[30–60] Pagar abre la página de pago en el navegador; pago con Yape** — «Pagar abre tu página de pago, sin iniciar sesión. Paga con el medio que prefieras.»
- **[60–80] Pantalla Servicio suspendido con Pagar** — «Si el servicio se suspende, paga desde la misma pantalla y vuelve apenas se aprueba.»

### P1 · Cómo crear tu cuenta y tu empresa en NubeTec

- **[0–8] Web de NubeTec** — «En pocos minutos tienes tu sistema listo.»
- **[8–25] Crear cuenta con Google o correo** — «Crea tu cuenta con tu correo o con Google.»
- **[25–55] Crear empresa: negocio, RUC (Buscar), plan, celular, dirección** — «Elige tu negocio, escribe tu RUC, elige tu plan, tu celular y la dirección de tu sistema.»
- **[55–75] «Estamos preparando tu sistema» → «Tu sistema está listo» → Activar mi acceso** — «En un par de minutos está listo. Pulsa Activar mi acceso y crea tu contraseña.»
- **[75–90] Primeros pasos y días de prueba** — «La prueba no pide tarjeta. Sigue los primeros pasos y empieza a vender.»

### P2 · Recorrido por Mis empresas

- **[0–10] Mis empresas con el resumen** — «Aquí ves todo lo que debes, de todas tus empresas.»
- **[10–35] Tarjeta de empresa: plan, próximo pago, plazo** — «Cada empresa muestra su plan, su próximo pago y hasta qué día puedes pagar.»
- **[35–65] Botones: Pagar, Cambiar plan, Historial, Compartir enlace de pago** — «Desde aquí pagas, cambias de plan, ves tu historial o compartes el enlace para que pague otra persona.»
- **[65–80] Entrar a mi sistema** — «Y entras a tu sistema con un clic.»

### P3 · Cómo pagar tu plan: elige tu medio de pago

- **[0–10] Página de pago con el monto** — «Esta es tu página de pago. El monto ya está puesto.»
- **[10–40] ¿Cómo vas a pagar? Yape, Tarjeta, Depósito** — «Elige cómo pagar: Yape o Plin, tarjeta o depósito.»
- **[40–65] Resultados: Pago aprobado / Recibimos tu pago** — «Con tarjeta se aprueba al instante. Con depósito lo revisamos, y tu sistema no se corta mientras tanto.»
- **[65–80] Correo de confirmación** — «Te avisamos por correo cuando queda listo.»

### P4 · Cómo pagar tu plan con Yape

- **[0–8] Pestaña Yape con QR** — «Pagar con Yape toma segundos.»
- **[8–30] Celular: escanear el QR, yapear el monto exacto** — «Escanea el QR o yapea al número, el monto exacto.»
- **[30–55] Constancia ¡Yapeaste! con el código de seguridad resaltado; escribirlo; Confirmar mi pago** — «En tu constancia está el código de seguridad de tres dígitos. Escríbelo y confirma.»
- **[55–70] «Esperando tu yape…» → ¡Pago aprobado!** — «Cuando llega tu yape, se aprueba solo.»
- **[70–90] Código de aprobación: Aprobar compras en Yape, 6 dígitos, Pagar** — «También puedes pagar con el código de aprobación de Yape, sin salir de la página.»

### P5 · Cómo pagar tu plan con Plin

- **[0–10] Pestaña Plin** — «¿Usas Plin? Así pagas.»
- **[10–35] Pagar al número o QR de Plin** — «Paga el monto exacto a este número.»
- **[35–60] Número de operación y captura opcional; Ya pagué, enviar** — «Escribe el número de operación de tu constancia, y si quieres sube la captura.»
- **[60–75] «Recibimos tu pago»** — «Lo revisamos y te avisamos. Tu sistema sigue funcionando.»

### P6 · Cómo pagar tu plan con tarjeta

- **[0–8] Pestaña Tarjeta** — «Paga con tarjeta de crédito o débito.»
- **[8–40] Completar número, vencimiento, código, nombre** — «Completa los datos. Los procesa Mercado Pago; nosotros no los vemos.»
- **[40–60] Pagar S/ … → ¡Pago aprobado!** — «Pulsa Pagar y tu sistema queda al día al instante.»
- **[60–75] Activar pago automático (mención)** — «Si quieres que se cobre solo cada mes, activa el pago automático.»

### P7 · Cómo pagar tu plan por depósito o transferencia

- **[0–10] Pestaña Depósito con las cuentas** — «Puedes pagar por depósito o transferencia.»
- **[10–35] Copiar cuenta o CCI** — «Copia la cuenta, o el CCI si transfieres desde otro banco.»
- **[35–60] Subir voucher y número de operación; Ya pagué, enviar** — «Sube el voucher y escribe el número de operación.»
- **[60–75] «Recibimos tu pago»** — «Lo revisamos y te avisamos por correo.»

### P8 · Cómo activar el pago automático con tarjeta

- **[0–10] Mis empresas, botón Activar pago automático** — «Olvídate de las fechas de pago.»
- **[10–35] Modal: cuánto y cuándo se cobra** — «Se cobra unos días antes de cada vencimiento. Si tienes algo pendiente, el primer cobro sale hoy.»
- **[35–60] Datos de tarjeta; Activar pago automático** — «Pon tu tarjeta y actívalo.»
- **[60–80] Tarjeta de la empresa con Cambiar y Quitar** — «Puedes cambiar la tarjeta o quitarlo cuando quieras.»

### P9 · Cómo leer tu estado de cuenta

- **[0–10] Estado de cuenta abierto desde un enlace** — «Tu estado de cuenta se abre sin iniciar sesión.»
- **[10–40] Plan, plazo «Tienes que pagar … hasta el …», Próximo pago** — «Aquí ves tu plan, cuánto debes y hasta qué día puedes pagar.»
- **[40–60] Por pagar con su botón; Historial de pagos** — «Los cobros pendientes con su botón, y tus pagos anteriores.»
- **[60–80] Compartir enlace de pago desde Mis empresas** — «Comparte este enlace con quien paga por ti.»

### P10 · Qué pasa si no pago a tiempo y cómo reactivar

- **[0–10] Calendario con la fecha de pago** — «¿Qué pasa si se pasa tu fecha de pago?»
- **[10–30] Aviso de pago con el plazo** — «Tu sistema sigue funcionando durante el plazo, y el aviso te dice hasta qué día.»
- **[30–45] Último día en rojo** — «El último día el aviso sale en rojo.»
- **[45–65] Servicio suspendido; información intacta** — «Si no pagas, el servicio se suspende, pero no se borra nada.»
- **[65–90] Para reactivar · Paga hoy → servicio vuelve** — «Paga desde la misma pantalla y vuelve apenas se aprueba. Tu periodo empieza el día que pagas.»

### P11 · Cómo funciona el convenio en cuotas

- **[0–10] Estado de cuenta con deuda** — «¿Debes varios meses? Ponte al día en cuotas.»
- **[10–30] Escribir por WhatsApp** — «Escríbenos y armamos tu convenio.»
- **[30–60] Dos renglones: Deuda · cuota 1 de 3 y Mensualidad** — «Cada mes pagas un solo monto: la cuota de la deuda y tu mensualidad.»
- **[60–80] «Te quedan 2 cuotas por pagar»** — «Siempre ves cuántas cuotas te quedan.»

### P12 · Cómo cambiar de plan o pagar el año

- **[0–10] Mis empresas › Cambiar plan** — «¿Necesitas más usuarios o comprobantes? Cambia de plan.»
- **[10–35] Subir: pagas la diferencia por los días que faltan** — «Si subes, pagas hoy solo la diferencia por los días que faltan.»
- **[35–55] Bajar: rige desde tu próxima fecha** — «Si bajas, sigues con tu plan hasta tu próxima fecha.»
- **[55–80] ¿Cómo quieres pagar? Mensual o anual y cuánto ahorras** — «Y si tu plan lo ofrece, paga el año y ahorra.»

## Panel de administración (este manual)

| Video | Página | Estado |
|---|---|---|
| Cómo crear un producto | `modulos/esenciales/productos-servicios/03-productos-creacion-basica.md` | Grabado (2026-12-21) |
| Cómo emitir una nota de crédito | `modulos/esenciales/ventas/2-lista-de-comprobantes.md` | Grabado (2026-12-21) |
| Reporte de ventas | `modulos/Complementarios/reportes/r-ventas/09-Ventas-Documentos.md` | Grabado (2026-12-21) |
| Usuarios y series | `modulos/configuracion-y-mas/usuarios/agregar-usuarios-a-mi-sistema.md` | Grabado (2026-12-21) |
| Cómo hacer una orden de compra | `modulos/esenciales/compras/03-Ordenes-de-compra.md` | Grabado (2026-12-24): proveedor desde SUNAT, crédito a 30 días, «Precio incluye IGV» |
| Diseño de la tienda | `modulos/Complementarios/tienda-virtual/07-Diseno-de-la-tienda.md` | Pendiente: la vista previa necesita la tienda en línea corriendo en local |
