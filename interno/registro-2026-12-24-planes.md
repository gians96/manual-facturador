# Registro 2026-12-24 — Planes del panel reseller y marca de revisión

**Por qué:** el formulario de planes se rehízo por secciones el 14 de diciembre (días de prueba, sucursales, mensajes de
WhatsApp, giro y NRUS con tope de ventas) y la integración sumó permisos para cambiar límites y eliminar planes. La página
de planes seguía con el formulario viejo.

**Qué cambió**

- `docs/multi-empresa/panel-admin/02-Planes.md` reescrita, con dos capturas nuevas (`img/planes-lista.png`,
  `img/planes-formulario.png`).
- `11-Integracion-plataforma.md`: los permisos separados sobre planes (cambiar plan, precio, límites y eliminar).
- `interno/revisado-hasta.txt` (nuevo): la marca de hasta qué commit de pro-8 se revisó el manual.

**Cómo se verificó**

- Capturas del panel reseller local con el código de `origin/gians96` (5242fcc6), con el usuario del seeder local.
  Textos comparados con `system/plans/form.vue` (NRUS: una sucursal y S/ 8,000 al mes) y
  `system/integration/credentials.vue` (descripciones de los permisos).
- Los 18 commits de pantallas que listó `check-manual.sh` desde el 2026-12-10 quedaron revisados: órdenes de compra,
  diseño de la tienda y planes en esta tanda; gimnasio, alta por giro y Ley 31556 ya estaban documentados el 10 de
  diciembre; el arreglo de íconos del menú y los de acomodo del editor de la tienda no cambian lo que dice el manual.
- `bun run build:llms`: compila.

**Sin verificar / sin documentar a propósito:** la línea «Extras de tu plan» de «Mi plan» solo aparece cuando la
plataforma de cobro vende ampliaciones, que todavía no están encendidas; se documentará al encenderlas.
