---
sidebar_position: 2
title: Conéctate con SUNAT
---

# Conéctate con SUNAT

Tu empresa nace en **modo interno**: puedes vender con **Nota de venta** desde el primer día, pero todavía no emites facturas ni boletas válidas. Para emitirlas necesitas dos cosas que solo tú puedes obtener en SUNAT:

1. Un **certificado digital**.
2. Un **usuario secundario** de tu Clave SOL.

:::danger Nunca compartas tu Clave SOL principal
Nadie de soporte necesita tu Clave SOL. El sistema trabaja con un **usuario secundario**, que tú creas y puedes anular cuando quieras.
:::

## 1. Consigue tu certificado digital

SUNAT entrega uno **gratuito** a las micro y pequeñas empresas. Se pide en [cpe.sunat.gob.pe › Certificado Digital Tributario](https://cpe.sunat.gob.pe/certificado-digital-tributario). Ahí mismo están los requisitos vigentes.

- [¿Cómo sé si me corresponde el gratuito?](../guias-adicionales/certificados/Certificado-gratuito.md)
- [Cómo solicitarlo paso a paso](../guias-adicionales/certificados/Certificado-Sunat.md)

Al final tendrás un archivo **.pfx** (o **.p12**) y su **contraseña**. Guarda los dos.

## 2. Crea un usuario secundario

En **SUNAT Operaciones en Línea**, con tu Clave SOL, crea un usuario secundario y dale los permisos de **comprobantes de pago electrónicos**. No uses el nombre de tu empresa como usuario ni como contraseña.

## 3. Cárgalos en el sistema

1. Ve a **Configuraciones Globales › Empresa › Empresa**.

![Datos de la empresa](../guias-adicionales/img/configuracion-empresa.png)

2. En **Entorno de sistema**:
   - **SOAP tipo:** Producción.
   - **SOAP envío:** SUNAT.
   - **Usuario:** tu RUC seguido del usuario secundario, sin espacios.
   - **Contraseña:** la del usuario secundario.

![Entorno de sistema](../guias-adicionales/img/configuracion-empresa-demo-prod.png)

3. Sube tu **certificado digital** con su contraseña.

![Certificado digital](../guias-adicionales/img/certificado-digital-empresa.png)

4. Guarda.

## 4. Comprueba que funciona

Emite una boleta de un monto pequeño y míralo en la lista de comprobantes: debe quedar **Aceptado**. Desde ese momento la pantalla de pago ofrece Factura y Boleta.

¿Necesitas guías de remisión, el validador o el envío automático? Sigue la [guía de configuración esencial](../guias-adicionales/Configuracion/01-Configuracion-esencial-para-tu-cuenta-de-facturacion.md).
