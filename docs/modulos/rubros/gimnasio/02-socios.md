---
sidebar_position: 2
title: Socios
description: La lista de socios, sus filtros, la ficha de cada uno, el botón de WhatsApp y Renovar.
---

# Socios

Entre a **Gimnasio › Socios**. Aquí ve a todos sus socios y quién necesita renovar.

![Lista de socios con las cuatro cifras de arriba, los filtros y la tabla con la pastilla de color de cada socio](img/socios-1.png)

## Las cifras de arriba

| Cifra | Cuenta |
|---|---|
| **Activos** | Socios con una membresía vigente hoy |
| **Por vencer en 7 días** | Activos a los que les quedan de 0 a 7 días y no han renovado |
| **Vencidos del mes** | Socios cuya membresía venció en los últimos 30 días |
| **Ingresos hoy** | Socios que ya entraron hoy |

## Filtros y búsqueda

- **Todos**, **Activos**, **Por vencer**, **Vencidos** y **Sin membresía**. El filtro **Por vencer** muestra a quienes vencen en los próximos 7 días y no han renovado.
- El buscador acepta **nombre, DNI o celular**.

Cada fila muestra el plan, la fecha de vencimiento con su [color](./01-empezar.md#el-semáforo-de-colores) y el último ingreso («Hoy 21:20», «Ayer 09:10» o la fecha).

Si no hay socios con ese filtro, el sistema dice «No hay socios con ese filtro.». Si todavía no registró a nadie: «Todavía no tienes socios. Registra el primero o vende una membresía.».

## Nuevo socio

Pulse **Nuevo socio** y complete **DNI**, **Nombre** y **Celular**. Si el DNI ya existe como cliente, se usa ese cliente.

«Clientes - Varios» no puede ser socio: la membresía necesita una persona con documento.

## Ficha del socio

El botón **Ficha** abre un panel con todo sobre el socio:

![Ficha de un socio con DNI, celular, código de acceso, membresías y últimos ingresos](img/socios-2.png)

- **DNI**, **Celular** y **Código de acceso**. Con el código también se le busca en [Ingresos de hoy](./03-ingresos.md).
- **Vigente**: su estado de hoy.
- **Membresías**: todas las que ha tenido, con las fechas, el precio y el estado (**Vigente**, **Por empezar**, **Vencida** o **Anulada**).
- **Últimos ingresos**: las últimas entradas. Si pasó sin membresía dice «pasó sin membresía»; si el ingreso se anotó sin internet, «sin internet».

Un **administrador** también ve, en cada membresía:

- **Corregir fechas**: cambia **Empieza el** y **Vence el**. La fecha de fin no puede ser anterior a la de inicio.
- **Anular**: el socio deja de estar vigente. Antes pide confirmar.

## Botón WhatsApp

Abre WhatsApp con el mensaje de aviso ya escrito para ese socio. **Usted decide si lo envía**: no sale nada hasta que pulse enviar en WhatsApp.

- El mensaje es el que escribió en [Avisos por WhatsApp](./05-avisos-whatsapp.md); si no escribió ninguno, el de siempre.
- El botón solo aparece si el socio tiene un **celular válido** de 9 dígitos.

## Renovar

**Renovar** abre el POS con el socio como cliente y su plan actual en el carrito. Revise la fecha de inicio y cobre. La nueva membresía **empieza al terminar la actual**, sin perder ningún día.

Si el plan ya no está activo, el sistema avisa «Ese plan ya no está activo. Elige otro.».
