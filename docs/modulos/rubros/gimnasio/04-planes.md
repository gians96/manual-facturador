---
sidebar_position: 4
title: Planes
description: Crear los planes de membresía, los atajos Diario, Mensual, Trimestral y Anual, y cómo se calcula la fecha de vencimiento.
---

# Planes

Un **plan** es lo que vende el gimnasio: «Mensual», «Trimestral»… con su duración y su precio. Entre a **Gimnasio › Planes**. Solo lo ve un **administrador**.

![Lista de planes con nombre, duración, precio y el interruptor Activo](img/planes-1.png)

## Crear un plan

Pulse **Nuevo plan**. Si todavía no tiene planes, la pantalla ofrece los atajos:

| Atajo | Dura |
|---|---|
| **Diario** | 1 día |
| **Mensual** | 1 mes |
| **Trimestral** | 3 meses |
| **Anual** | 12 meses |

Elija uno y solo escriba el **precio**. Para otro tipo de plan, use **Otro plan**.

![Cuadro Nuevo plan con el nombre Mensual, dura 1 mes y el cursor en el precio](img/planes-2.png)

| Campo | Qué poner |
|---|---|
| **Nombre** | Cómo se llama el plan |
| **Dura** y **En** | La cantidad y la unidad: **Días** o **Meses** |
| **Precio (S/)** | Lo que cuesta |
| **Descripción (opcional)** | Una nota corta |

Pulse **Guardar**. El sistema avisa «Plan guardado.».

## Qué se crea por dentro

Cada plan crea un **servicio** llamado «Membresía» más el nombre del plan (por ejemplo, «Membresía Mensual») en la categoría **Membresías**. Es lo que usted vende en el POS. Si cambia el nombre o el precio del plan, el servicio se actualiza solo.

Los planes activos **siempre salen en el POS**, aunque su empresa tenga ocultos los servicios.

## Activar o desactivar

El interruptor **Activo** retira un plan de la venta **sin borrarlo**. Los socios que ya lo compraron lo conservan. Use **Editar** para cambiar el nombre, la duración o el precio.

## Cómo se calcula cuándo vence

El sistema cuenta desde el día que **empieza** la membresía.

- **Planes por días:** el primer día cuenta. Un plan de **1 día** vence **el mismo día**; uno de 10 días que empieza el 01/01 vence el 10/01.
- **Planes por meses:** vence **un día antes** del mismo día del mes siguiente.
- Si el mes final **no tiene ese día**, vence el **último día de ese mes**.

| Empieza | Plan | Vence |
|---|---|---|
| 01/01 | 1 mes | 31/01 |
| 15/01 | 1 mes | 14/02 |
| 31/01 | 1 mes | 28/02 |
| 31/03 | 1 mes | 30/04 |
| 01/01 | 3 meses | 31/03 |
| 01/03/2026 | 12 meses | 28/02/2027 |

Antes de cobrar, el POS muestra la fecha **Vence el** calculada así. Un administrador puede cambiarla después con **Corregir fechas** en la [ficha del socio](./02-socios.md#ficha-del-socio).
