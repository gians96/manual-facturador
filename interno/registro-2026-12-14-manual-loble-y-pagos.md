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
