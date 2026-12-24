# Registro 2026-12-24 — Órdenes de compra al día con el panel actual

**Por qué:** la página de órdenes de compra describía el formulario viejo (moneda, tipo de cambio, «Afectación IGV»,
«Seleccione un archivo»). Desde los cambios del 17 de diciembre el panel busca al proveedor por RUC o DNI en SUNAT,
tiene la casilla «Precio incluye IGV» con su desglose, el adjunto como un campo más y el vencimiento calculado según la
forma de pago.

**Qué cambió**

- `docs/modulos/esenciales/compras/03-Ordenes-de-compra.md` reescrita: proveedor, forma de pago y adjunto; agregar
  productos con «Precio incluye IGV»; revisar y generar; listado y acciones del botón ⋮.
- Cuatro capturas reales nuevas en `img/oc-*.png` (las viejas `*_ordenes.*` quedan sin usar en la carpeta).
- Video `static/videos/orden-compra.mp4` (66 s, 8 pasos), su portada y la versión vertical, con el estándar de
  `videos-pendientes.md`.
- `videos-pendientes.md`: nueva tabla del panel de administración.

**Cómo se verificó**

- Grabado y capturado en el panel local con el código de `origin/gians96` (5242fcc6), en la empresa de prueba de giros
  con el usuario de los videos. Cada afirmación de la página se comprobó en la pantalla o en el código
  (`partials/item.vue`: la elección manual de «Precio incluye IGV» se recuerda para los siguientes productos de la orden;
  `PurchaseOrder::getShowActionsRow`: Editar, Generar compra y Anular solo mientras no haya compra aceptada ni esté anulada).
- `bun run build:llms`: compila, 309 páginas.

**Datos de prueba que quedaron:** en la empresa de prueba, el proveedor de ejemplo registrado desde SUNAT y la orden
OC-1 (de la grabación).

**Sin verificar:** «Generar compra» desde la orden y la impresión en A4 no se volvieron a grabar; el texto de esas partes
sale del código y del listado.

**Pendiente del mismo aviso de `check-manual.sh`:** «Diseño de la tienda» (Tienda Virtual) y límites, eliminar planes y
extras en el panel multiempresa. La marca `interno/revisado-hasta.txt` se pone cuando esos queden revisados.
