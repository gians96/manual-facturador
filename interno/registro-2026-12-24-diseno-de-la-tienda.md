# Registro 2026-12-24 — Diseño de la tienda

**Por qué:** la pantalla «Tienda Virtual › Diseño de la tienda» (desde el 10 de diciembre) no estaba en el manual.

**Qué cambió**

- Página nueva `docs/modulos/Complementarios/tienda-virtual/07-Diseno-de-la-tienda.md`: cuándo aparece, las cinco
  pestañas, el borrador y la publicación.
- Seis capturas reales `img/td-*.png` (las cinco pestañas en computadora y la vista en celular).
- `04-Configurar-mi-tienda-virtual.md` enlaza a la página nueva.

**Cómo se verificó**

- Capturas en el panel local con el código de `origin/gians96` (5242fcc6), empresa de prueba de giros. Cada texto se
  comparó con `store_design/index.vue` y `appearance.js` (plantillas, secciones, «Reservas en línea» solo en hotel,
  estados del borrador, aviso de enlaces de redes) y con el menú (`sidebar.blade.php`: la opción aparece solo con
  `store_public_url`).
- `bun run build:llms`: compila, 310 páginas.

**Datos de prueba que se cambiaron (local):** en la empresa de prueba de giros se dio el módulo de tienda virtual a sus
dos usuarios y se le puso una dirección de tienda de prueba (`store_public_url`), sin la cual la pantalla no abre.

**Sin verificar / pendiente:** la vista previa en vivo no se vio, porque necesita la tienda en línea corriendo y
enlazada a esa empresa; por eso las capturas muestran solo el editor y **el video queda pendiente**. Subir imágenes y
publicar tampoco se probaron.
