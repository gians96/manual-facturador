# 42 — Gimnasio: socios, membresías, ingresos y avisos

> **Giro:** `gym` · detección en `features.gym_memberships` de `GET /api/offline/business-turns`  
> **Endpoints:** `/api/gym/*` (planes, socios, membresías, ingresos, ajustes de avisos) y el bloque `membresia{}` en la venta  
> **Auth:** `Bearer {token}`. La empresa debe tener el giro **Gimnasio** encendido.  
> **Para el usuario final:** [Gimnasio](../../../../modulos/rubros/gimnasio/01-empezar.md)

---

## En una línea

La membresía **nace de una venta normal**: la app agrega la línea del servicio del plan y el bloque `membresia{}`. El resto (socios, ingresos de la puerta y avisos) tiene sus propias rutas.

Esta página es una guía. La referencia completa de campos y ejemplos está en el contrato del servidor (`docs/08-api-reference/gimnasio-app.md` del repositorio del Facturador).

## Conceptos

- **Plan:** nombre, duración (`duration_unit` `day` o `month`, `duration_value` de 1 a 3650) y precio. Cada plan crea un **servicio** `ZZ` «Membresía Mensual» (por ejemplo) en la categoría **Membresías**, que es la línea que se vende. Va en `plan.item` con la forma del catálogo móvil.
- **Socio:** un cliente con un `access_code` de 10 caracteres. «Clientes - Varios» (`99999999`) no puede ser socio.
- **Membresía:** `start_date`, `end_date` y `price`. El **estado se calcula**, no se guarda: `active`, `pending` (empieza después de hoy), `expired` o `cancelled` (anulada a mano o con su venta anulada). `days_left` cuenta hoy: vence hoy → `0`.
- **Fin de la membresía:** por días `inicio + N − 1`; por meses, el mismo día `N` meses después menos un día, o el último día del mes final si ese día no existe (01/01 + 1 mes → 31/01; 31/01 → 28/02).
- **Ingreso:** uno por socio y día (hora de Lima). Sin membresía vigente responde **409**; solo un administrador lo fuerza con `force`.
- **Errores:** de negocio **422** `{ "success": false, "message": "…" }` con el texto listo para mostrar; **409** para el ingreso sin vigencia; **403** si la acción es de administrador y el usuario no lo es.

## Rutas

Prefijo `/api/gym`.

| Ruta | Qué hace |
|---|---|
| `GET summary` | Cifras del día y los socios que vencen en 0 a 7 días |
| `GET members` | Lista paginada. `status` (`all`, `active`, `expiring`, `expired`, `none`) y `search` por nombre, DNI, celular o código de acceso |
| `GET members/sync?since=` | Lista compacta para guardar en el teléfono y buscar **sin internet** |
| `GET members/{id}` · `POST members` · `PUT members/{id}` | La ficha, el alta (por `person_id` o por documento) y el celular o las notas |
| `GET plans` · `POST plans` · `PUT plans/{id}` | Planes. Crear y cambiar: administrador |
| `POST memberships/{id}/cancel` · `PUT memberships/{id}` | Anular y corregir fechas. Administrador |
| `POST check-ins` | Un ingreso en línea: `{member_id \| access_code, force?}` |
| `POST check-ins/batch` | Los ingresos guardados sin internet. Idempotente por `client_uuid` y por socio y día; **nunca rechaza** |
| `GET check-ins?date=` | Ingresos del día con quién los registró |
| `GET settings` · `PUT settings` · `POST settings/test` | Avisos: activar, `reminder_days_before` (1 a 15), mensaje, estado del WhatsApp y la prueba. Cambiar y probar: administrador |

## Vender una membresía

Con la línea del servicio del plan en `items`, la venta lleva:

```json
"membresia": { "plan_id": 141, "person_id": 240, "start_date": "2026-12-10" }
```

Solo `plan_id` es obligatorio. Sin `person_id` se usa el cliente de la venta, si no es «Clientes - Varios». Sin `start_date`, la membresía empieza al terminar la vigente (o hoy). Sirve para `POST /api/documents`, `POST /api/sale-note` y `offline/sync-batch`.

- Una membresía **por venta**: repetir la venta no la duplica.
- **Nunca rechaza la venta**: si algo del bloque no sirve, la venta se emite igual y no se crea la membresía.
- El precio de la membresía es el total de la línea del plan.

## Avisos por WhatsApp

Los envía el servidor con la tarea `tenancy:run gym:send-reminders` (09:00, hora de Lima), no la app. Está registrada en [Servicios operativos](../../../operacion/servicios-operativos.md) con su comando de verificación.

## Documentos relacionados

- [28 — Giros de negocio](28-giros-de-negocio.md): cómo la app detecta el giro.
- [15 — Sync batch](15-sync-batch.md) y [16 — Idempotencia](16-idempotencia.md): cómo viaja una venta guardada sin internet.
