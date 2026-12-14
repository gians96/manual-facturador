---
sidebar_position: 2
title: Sincronización
description: Cómo ver y subir a la nube las ventas guardadas en el equipo, qué significa cada estado (por subir, recibida en proceso, rechazada) y qué hacer con una venta con problema.
keywords: [sincronización, sincronizar, por subir, con problema, rechazados, ventas pendientes, recibida en proceso, subir ventas, número duplicado, caja cerrada]
---

# Sincronización

<VideoTutorial id="" titulo="Cómo revisar y subir las ventas pendientes en Loble" />

**Sincronización** muestra lo que el equipo todavía no subió a la nube. Se abre desde el menú o tocando el
contador de la barra superior.

## Subir a mano

Las ventas suben solas. Si quieres forzarlo (por ejemplo, antes de cerrar la caja o de apagar el equipo),
pulsa **Sincronizar … pendientes**.

## Estados de una venta

| Estado | Qué significa | Qué hacer |
|---|---|---|
| **Pendiente** | Guardada en el equipo, esperando conexión | Nada: sube sola |
| **Sincronizando** / **Reintentando** | Está subiendo, o se volverá a intentar | Nada |
| **Recibida, en proceso** | La nube ya la recibió y la está registrando | Nada: espera unos segundos |
| **Emitido · caja pendiente** | El comprobante ya está emitido; falta anotarlo en la caja | Nada: se reintenta solo esa parte, sin emitir dos veces |
| **Sincronizado** | Ya está en la nube | Nada |
| **Conflicto** o **Fallido** | La nube no la aceptó | Revisa el motivo (abajo) |

El filtro **Rechazados** reúne lo que **requiere atención**, con su motivo.

## Motivos de rechazo más comunes

| Mensaje | Qué pasó | Qué hacer |
|---|---|---|
| **Conflicto · duplicado** («El número … ya fue usado por otra venta.») | Otro equipo emitió con la misma serie y número | Escríbenos por WhatsApp: se revisa cuál vale |
| **La serie de esta venta está asignada a otro usuario.** | Se vendió con una serie que no es tuya | Avisa al administrador; no se reintenta |
| **Conflicto · caja cerrada** | La caja de esa venta ya estaba cerrada en la nube | Escríbenos por WhatsApp |
| **Datos inválidos** | La nube rechazó un dato (DNI, stock, precio) | Lee el detalle y corrige en el Panel de administración |

:::danger No borres ventas pendientes
En **Sincronización** hay opciones para **Descartar venta local** o **Eliminar datos locales**. Úsalas solo
si soporte te lo indica: una venta descartada que no subió **no llega a SUNAT**.
:::

## Al cerrar sesión con ventas por subir

Loble te avisa: **«Tienes … ventas por subir.»** No se pierden: se suben cuando alguien de esta empresa
vuelva a entrar en este equipo con conexión.
