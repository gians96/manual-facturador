---
sidebar_position: 4
description: Qué hacen las opciones de inventario del Panel de administración — venta con restricción de stock, código interno automático, revisión de inventario y regularizar stock — y cómo se comporta el stock con varios vendedores a la vez.
keywords: [inventarios, venta con restricción de stock, vender sin stock, stock negativo, stock en tiempo real, varios vendedores, regularizar stock, código interno]
---
# Inventarios

Aquí eliges cómo cuida tu sistema el stock al vender.

Entra a **Configuración y más** y, en **Inventarios**, elige la subcategoría **Inventarios**.

![Menú Configuración y más con la subcategoría Inventarios](img/Configuracin-inventario1.jpg)

![Opciones de inventario: venta con restricción de stock, código interno automático, revisión de inventario y Regularizar stock](img/Configuracion-inventario-opciones.png)

| Opción | Qué hace |
|---|---|
| **Venta con restricción de stock** | Encendida, no deja vender más de lo que hay. Apagada, se puede vender sin stock y queda en negativo |
| **Generar automáticamente código interno del producto** | Pone el código interno al crear el producto |
| **Revisión de inventario** | Activa la revisión del inventario con escaneo o registro manual, en el módulo Inventario |
| **Regularizar stock** | Vuelve a calcular el stock de todos los productos con los movimientos del kardex. Úsalo si el stock que ves no cuadra |

## Venta con restricción de stock

**Enciéndela** si cuidas tu inventario: farmacia, ferretería, market. **Déjala apagada** si vendes servicios o platos, o si no
cuentas cada unidad.

### Varios vendedores a la vez

- Con la restricción encendida, si dos personas venden la última unidad al mismo tiempo, **se la lleva la primera que emite**. La otra
  ve **«El producto … no tiene suficiente stock!»** y no se emite nada.
- En el **punto de venta del Panel**, el sistema comprueba el stock al agregar el producto y otra vez al emitir. El número en
  pantalla no se mueve solo: vuelve a buscar el producto para verlo al día.
- En **Loble**, el stock de los demás equipos se actualiza en segundos con la restricción encendida, y cada 5 minutos como máximo si
  está apagada. Los precios y los productos nuevos llegan siempre al momento. Ver
  [El stock con varias cajas](https://manual.nube-tec.com/loble/vender/el-stock-con-varias-cajas).

### Ventas hechas sin internet

Una venta que Loble hizo sin internet **siempre se registra** al volver la conexión, aunque ya no haya stock: el cliente ya se
llevó el producto. El stock queda en negativo y lo corriges en el módulo **Inventario**.
