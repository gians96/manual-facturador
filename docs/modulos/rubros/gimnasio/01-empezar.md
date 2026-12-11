---
sidebar_position: 1
title: Empezar con el giro Gimnasio
description: Qué trae el giro Gimnasio y los tres primeros pasos para cobrar membresías y controlar a sus socios.
---

# Empezar con el giro Gimnasio

El giro **Gimnasio** sirve para vender **membresías**, saber **quién está al día** y controlar **quién entra** cada día. No hay un sistema aparte: la membresía se cobra con una **venta normal** del Facturador y el resto sale solo de ahí.

Al elegir el giro Gimnasio al [crear la cuenta](../../../multi-empresa/panel-admin/02-Crear-cuenta.md#giro-de-negocio), el sistema deja lista la categoría **Membresías** y el menú **Gimnasio**. No trae planes: el precio lo pone usted.

## Qué incluye

| Pantalla | Para qué sirve |
|---|---|
| [Socios](./02-socios.md) | Ver a todos los socios, quién vence pronto y renovar |
| [Ingresos de hoy](./03-ingresos.md) | Registrar la entrada de cada socio en la puerta |
| [Planes](./04-planes.md) | Crear los planes que vende: Diario, Mensual, Trimestral, Anual |
| [Avisos por WhatsApp](./05-avisos-whatsapp.md) | Avisar solos al socio cuando su membresía está por vencer |

Todo esto sale en el menú **Gimnasio**. **Planes** y **Avisos por WhatsApp** solo los ve un **administrador**.

## Primeros pasos

### 1. Cree sus planes

Entre a **Gimnasio › Planes**. Si aún no hay ninguno, elija uno de los atajos: **Diario**, **Mensual**, **Trimestral** o **Anual**. Solo falta escribir el precio.

![Pantalla Planes sin planes, con los atajos Diario, Mensual, Trimestral y Anual](img/empezar-1.png)

Más detalles en [Planes](./04-planes.md).

### 2. Registre a sus socios

Entre a **Gimnasio › Socios** y pulse **Nuevo socio**. Escriba el DNI, el nombre y el celular. El celular sirve para el botón de WhatsApp y para los avisos automáticos.

No hace falta registrar al socio antes de venderle: si lo vende a un cliente con DNI, **pasa a ser socio solo**.

### 3. Venda una membresía en el POS

Abra el **POS** y agregue el plan, por ejemplo **Membresía Mensual**. Elija al socio como cliente y pulse **Pagar**. Antes de cobrar, la sección **Membresía** muestra desde cuándo empieza y cuándo vence.

![Pantalla de pago del POS con la sección Membresía: Mensual para el socio, empieza el 16/12/2026 y vence el 15/01/2027](img/empezar-3.png)

- Si el socio ya tiene una membresía vigente, la nueva **empieza el día siguiente** a que termine la anterior.
- Si no tiene, empieza **hoy**. Puede cambiar la fecha de inicio.
- La venta pide un **cliente con DNI**. Con **Clientes - Varios** no se puede: el sistema avisa «Elige al socio: la membresía necesita un cliente con DNI.».
- Venda **una membresía por venta**. Con dos planes en el carrito el sistema avisa «Vende una membresía por venta.».
- Funciona con nota de venta, boleta y factura. Si anula la venta, la membresía queda **anulada**.

:::tip Renovar más rápido
En **Socios**, el botón **Renovar** abre el POS con el socio y su plan ya puestos. Solo queda cobrar.
:::

## El semáforo de colores

En **Socios** y en **Ingresos de hoy**, cada socio lleva una pastilla de color según su membresía:

| Color | Qué dice | Qué significa |
|---|---|---|
| Verde | «Quedan 20 días» | Le quedan **más de 7 días** |
| Naranja | «Quedan 5 días» | Le quedan **de 4 a 7 días**: ya conviene avisarle |
| Rojo | «Quedan 3 días», «Vence mañana», «Vence hoy» | Le quedan **de 0 a 3 días** |
| Azul | «Empieza el 13/12» | Pagó, pero la membresía **todavía no empieza** |
| Gris | «Venció el 28/11», «Sin membresía», «Anulada» | **No está al día**: venció, nunca tuvo o la anularon |

![Lista de socios activos con las pastillas verde, naranja y roja en la columna Vence](img/empezar-2.png)

«Vence hoy» significa que **hoy todavía puede entrar**; mañana ya no.
