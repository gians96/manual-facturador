# Órdenes de compra

En esta área te ayudaremos a crear la solicitud de orden de compra. Sigue estos pasos:

Ingresa al módulo de **Compras** y luego selecciona la subcategoría **Órdenes de compra.**

<VideoTutorial src="/videos/orden-compra.mp4" poster="/videos/orden-compra.jpg" vertical="/videos/vertical/orden-compra.mp4" titulo="Cómo hacer una orden de compra" />

## Crear orden de compra

Selecciona el botón **Nuevo** que está en la parte superior derecha de la página.

![Alt text](img/2_ordenes.jpg)

Se encontrará el formulario de la solicitud de orden compra y se completarán los siguientes datos.

![Alt text](img/3_ordenes.jpg)

## Orden de Compra  

### 1. Datos del proveedor  

- **Proveedor:** Escribe el **RUC**, el **DNI** o parte del **nombre** del proveedor. `[1]`
  - Con un nombre o parte del número, busca entre tus proveedores.
  - Con un RUC (11 dígitos) o DNI (8) que todavía no es tu proveedor, lo consulta en SUNAT o RENIEC y ofrece **Registrar proveedor** con su razón social, estado y condición. Al elegirlo queda registrado (con dirección y ubigeo) y seleccionado en la orden. Si el contribuyente no está ACTIVO, no se puede registrar.
  - Si el RUC no es válido (los dígitos no cuadran) o la consulta no responde, aparece **Registrar proveedor a mano**, que abre el formulario de nuevo proveedor.

  ![Campo Proveedor con el RUC 20131312955 (SUNAT) escrito y la opción «Registrar proveedor · SUNAT» con la razón social, ACTIVO y HABIDO](img/ordenes-de-compra-proveedor-ruc.png)

- **Fec Emisión:** Es la fecha en la que se expide un documento. `[2]`  
- **Fec Vencimiento:** Es la fecha en la que vence el pago al proveedor. Se calcula sola a partir de la fecha de emisión y la forma de pago, y puedes cambiarla. `[3]`  
- **Forma de pago:** Selecciona cómo le pagarás al proveedor. Si es a crédito («Factura a 30 días», «Factura a 60 días», «Factura a 90 días»), el vencimiento pasa a ser la fecha de emisión más esos días; la fecha de emisión no cambia. Sin días de crédito (por ejemplo «Efectivo»), el vencimiento queda a 15 días de la emisión. `[4]`  
- **Moneda:** Selecciona el tipo de moneda en dólares americanos o Soles. `[5]`  
- **Tipo de cambio:** Es el tipo de cambio del día, extraído de SUNAT. `[6]`  
- **Adjunto (opcional):** Pulsa **Adjuntar archivo** para guardar junto con la orden la cotización o proforma del proveedor. Acepta un solo archivo, PDF o imagen (JPG, PNG, WEBP, GIF o SVG); el **?** al lado del título lo recuerda. Una vez subido, en su lugar aparece el nombre del archivo, y puedes quitarlo para elegir otro. `[7]`  

![Forma de pago «Factura a 90 días» con el vencimiento 90 días después de la emisión, y el campo «Adjunto (opcional)» con un PDF ya subido](img/ordenes-de-compra-forma-de-pago.png)

:::tip Otros plazos de crédito
Si necesitas otro plazo (por ejemplo 45 días), créalo en **Configuración y más → Métodos de pago - ingreso / gastos** con el **Número de días** que corresponda. Aparecerá en **Forma de pago** y calculará el vencimiento de la misma manera.
:::

### 2. Agregar producto  

Posteriormente, selecciona el botón **Agregar producto** para encontrar el formulario de **Agregar producto o servicio.** `[8]`

![Alt text](img/3_ordenes.png)

Se deben añadir los siguientes campos:

- **Producto/Servicio:** Selecciona el producto creado previamente,si no está creado, seleccione [+Nuevo]. Al pasar el cursor por un producto de la lista verás su **Precio de compra** (y si incluye IGV) y su **Precio de venta**; la orden usa el de compra.
- **Cantidad:** Ingresa la cantidad de producto/servicio.
- **Afectación Igv:** Toma la afectación de compra del producto. Para cambiarla, marca **Editar**. Este campo solo aparece si la empresa tiene más de una afectación activa (**Configuración y más → Listado de afectación por producto**); con una sola, el diálogo no lo muestra y se usa esa.
- **Precio unitario:** El precio de una unidad, tal como viene en la factura del proveedor. Se llena con el **precio de compra** del producto (no con el de venta). Si el producto no tiene precio de compra registrado, el campo queda vacío y no se puede agregar hasta escribirlo: una línea en 0.00 no suma nada a la orden.

  ![Aviso «Escribe el precio unitario: este producto no tiene precio de compra registrado» bajo el campo Precio Unitario vacío](img/ordenes-de-compra-sin-precio.png)
- **Precio incluye IGV:** Indica si el precio que escribiste ya trae el IGV. Arranca como está configurado el producto.
  - **Marcado:** el precio ya incluye el IGV. Por ejemplo, 10.00 se registra como 8.47 + 1.53 de IGV = 10.00.
  - **Desmarcado:** el precio es sin IGV y la orden se lo suma. Por ejemplo, 10.00 se registra como 10.00 + 1.80 de IGV = 11.80.

  En la misma franja verás el desglose de una unidad (valor sin IGV, IGV y precio con IGV) para comprobarlo antes de agregar. Si cambias la casilla, los siguientes productos de la misma orden arrancan igual, porque una factura suele venir toda con IGV o toda sin IGV. La casilla no aparece en productos exonerados o inafectos.
- **Almacén destino:** Es la ubicación del producto/servicio.

![Diálogo «Agregar Producto o Servicio» con «Precio incluye IGV» desmarcado: 10.00 sin IGV + 1.80 de IGV = 11.80](img/ordenes-de-compra-precio-sin-igv.png)

Después selecciona el botón **Agregar**, donde visualizará la descripción de la orden de compra.

Cada línea de la tabla muestra el **V. unit.** (valor unitario sin IGV), el **P. unit.** (precio unitario con IGV), el **Subtotal** sin IGV, el **IGV** y el **Total** de la línea. Las columnas **Descuento** y **Cargo** aparecen solo si alguna línea los tiene. Debajo, el resumen suma las operaciones gravadas (y las exoneradas o inafectas, si hay), el **IGV** y el **Total compras**.

![Tabla de productos de la orden con V. unit. sin IGV, P. unit. con IGV, Subtotal, IGV y Total por línea, y el resumen con Op. gravadas, IGV y Total compras](img/ordenes-de-compra-tabla.png)

Asimismo, completados estos pasos, proceda a seleccionar el botón **Generar** y se creará la orden de compra.

Por consiguiente, aparecerá una ventana de la orden de compra registrada, donde tendrá la opción de **imprimir** en formato A4, **ir al listado** o crear una nueva **Orden de compra**.

![Alt text](img/5_ordenes.png)

El PDF de la orden muestra, por cada producto, el **V.UNIT** (valor unitario sin IGV) y el **P.UNIT** (precio unitario con IGV). Abajo van los totales por tipo de operación (gravadas, exoneradas, inafectas), el **IGV** y el **TOTAL A PAGAR**. La forma de pago sale en **T. Pago**.

![PDF de la orden de compra con las columnas V.UNIT sin IGV y P.UNIT con IGV, y los totales con OP. GRAVADAS e IGV](img/ordenes-de-compra-pdf.png)

Finalmente, en **Compras › Ord. de compra** ves la **lista de órdenes de compra**, cada una con su fecha de emisión y vencimiento, proveedor, número, estado y totales, y la descargas en **PDF**.

![Listado de órdenes de compra](img/oc-listado.png)

Con el botón **⋮** de cada fila puedes:

- **Editar** la orden, mientras no se haya convertido en compra ni esté anulada.
- **Generar compra:** cuando llega la mercadería, crea la compra con los mismos productos, precios y proveedor. También solo mientras no se haya convertido en compra ni esté anulada.
- **Anular** la orden, con la misma condición.
- **Opciones:** imprimirla o descargarla otra vez.

Para aprender a crear una nueva compra, te invitamos a leer el siguiente **[artículo](./01-nueva-compra.md)**.
