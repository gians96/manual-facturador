# Planes

Como reseller puedes crear los planes que vendes y ponerle a cada uno su precio y sus límites: usuarios, comprobantes,
sucursales, ventas al mes y mensajes de WhatsApp.

Entra a **Planes**. Cada plan se ve como una tarjeta con su precio y sus características. Para crear uno pulsa **Nuevo**,
arriba a la derecha.

![Lista de planes](img/planes-lista.png)

## Crear un plan

El formulario tiene tres partes.

![Formulario «Nuevo plan»](img/planes-formulario.png)

### Datos del plan

- **Nombre**, por ejemplo «Emprendedor».
- **Precio al mes (S/)**.
- **Días de prueba:** marca **Con prueba** y escribe los días gratis antes del primer cobro. Sin la marca, el plan no
  tiene prueba.

### Límites

Escribe el tope de cada uno o marca **Ilimitado** para no poner tope.

- **Usuarios**.
- **Comprobantes.** Con **Cuenta también las notas de venta**, las notas de venta suman al tope.
- **Sucursales**.
- **Ventas al mes (S/).** Suma solo comprobantes electrónicos; con **Cuenta también las notas de venta** suma ambos.
- **Mensajes de WhatsApp por ciclo:** se reinicia en cada ciclo de facturación.

### Qué pasa al llegar al tope de usuarios o sucursales

- **Las empresas que se crean desde la plataforma de cobro** nacen con el tope encendido: no pueden crear ni reactivar otro
  usuario, ni abrir otra sucursal, hasta ampliar su plan. El aviso dice cuánto incluye y trae el botón **Ampliar mi plan**.
- **Las que creas tú en este panel** nacen sin tope. Para ponérselo, enciende **Limitar Usuarios** en la lista de clientes.
- Cuentan todos los usuarios **activos**, también mozos y cajeros. Desactivar a uno libera su lugar.
- Lo que la empresa compró aparte se suma al tope de su plan.

Tu cliente lo ve así: [Si llegas al límite de usuarios](../../modulos/configuracion-y-mas/usuarios/agregar-usuarios-a-mi-sistema.md#si-llegas-al-límite-de-usuarios-de-tu-plan).

### Giro de negocio (opcional)

Elige el giro para que las empresas de este plan nazcan con sus módulos: punto de venta, market, ferretería,
restaurante, farmacia, grifo, hotel, gimnasio, encomiendas, **Completo** (todos los módulos, sin giro) o **NRUS**. Al crear la
empresa todavía se puede cambiar.

:::note Plan NRUS
Con **NRUS** (Nuevo RUS) la empresa emite solo boleta de venta electrónica y nota de venta (no factura), con **una
sucursal** y hasta **S/ 8,000 al mes**: el formulario fija esos límites. Para enviar boletas a SUNAT en producción la
empresa necesita su propio certificado digital (o un OSE/PSE); se carga al crear la empresa, en «Entorno del sistema».
:::

Pulsa **Guardar** y el plan aparece en la lista.

## Planes administrados desde la plataforma de cobro

Si tu instalación está conectada a una plataforma de cobro, esta puede cambiar el precio, los límites o eliminar un plan
que ninguna empresa usa, siempre que le hayas dado ese permiso. Los cambios de límites rigen al instante para todas las
empresas del plan. Ver [Integración con la plataforma de cobro](./11-Integracion-plataforma.md).
