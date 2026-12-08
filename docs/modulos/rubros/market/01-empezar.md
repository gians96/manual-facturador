---
sidebar_position: 1
title: Empieza a vender
---

# Market: empieza a vender

Para minimarkets y autoservicios: muchos productos, cobro rápido con lector y venta por peso. Al elegir este giro **no hay nada que activar**.

## Carga tus productos

Con muchos productos conviene [importarlos desde Excel](../../esenciales/productos-servicios/05-Productos-Importar-masivamente.md), con su **código de barras** y su stock. Ordénalos en [categorías](../../esenciales/productos-servicios/10-Gestionar-mis-categorias.md): así aparecen agrupados en el punto de venta.

## Cobrar con lector de código de barras

1. En **Ventas › Punto de venta**, activa **Buscar con escáner**.
2. Pasa los productos. El mismo producto dos veces suma uno a la cantidad.
3. Pulsa **Pagar**.

## Vender por peso con balanza

Sirve con balanzas que **imprimen una etiqueta con código de barras de 16 dígitos**.

1. Activa **Buscar con escáner** y marca **Balanza**.
2. Pasa la etiqueta por el lector: entran el producto, el peso y el precio.

La etiqueta debe tener esta forma. Ejemplo: `1000314964299280`

| Dígitos | En el ejemplo | Qué es |
|---|---|---|
| 5 primeros | `10003` | El código de barras del producto en el sistema |
| 5 siguientes | `14964` | El peso: 14.964 |
| 6 últimos | `299280` | El importe: S/ 2992.80 |

El producto debe tener ese código de 5 dígitos en su **código de barras**.

:::note Solo en la web
La lectura de etiquetas de balanza está en el punto de venta web. En la aplicación, escribe el peso como cantidad.
:::

## Que no te falte stock

Registra tus [compras](../../esenciales/compras/01-nueva-compra.md): el stock sube solo, y baja con cada venta. Lo ves en el [reporte de inventario](../../esenciales/inventario/05-Reporte-inventario.md).
