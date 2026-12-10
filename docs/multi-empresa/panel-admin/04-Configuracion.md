# Configuración

Puedes realizar las siguiente configuraciones dentro del sistema de facturación:

Iniciamos entrando a nuestro sistema **Administrador** donde visualizaremos el módulo de **Configuración**:

![Alt text](img/config-1.png)

## Certificado PSE-datos SUNAT

Si usted posee algún convenio con una **PSE**, para poder brindarle servicio a sus clientes, debe subir el certificado, usuario y contraseña; todos estos datos les brindará la **PSE**.

![Alt text](img/3_config.png)

## IGV Ley 31556 (restaurantes y hoteles)

Aquí se fija la tasa que llevan los comprobantes de las sucursales marcadas como **Sujeto al IGV - Ley 31556**, para todas las empresas del sistema. Cada fila es un periodo (**Desde**, **Hasta**) con su **Tasa %**, que es IGV + IPM: lo que va en el comprobante.

![Tarjeta IGV Ley 31556 con los periodos 2022-2025 al 10%, 2026 al 10.5% y 2027 al 15%](img/igv-ley-31556-tasas.png)

- **Agregar año** suma el año siguiente al último, con la misma tasa: cámbiala por la que fije la ley y pulsa **Guardar**.
- **Fuera de todo periodo** se cobra el IGV general (18%). Por eso, cuando la ley deje de dar tasa reducida, basta con no agregar ese año.
- **Las empresas no hacen nada:** cada comprobante toma la tasa del periodo de su fecha de emisión. Una boleta con fecha 31/12/2026 sale al 10.5% aunque se registre el 2 de enero.
- No se pueden guardar periodos que se crucen, una fecha «hasta» anterior a «desde» ni una tasa mayor que 18%.

### Aviso a las empresas

**Avisar a las empresas … días antes de cada cambio de tasa** decide desde cuándo se avisa. Al administrador de cada empresa que tiene la ley marcada le sale una ventana al entrar y el aviso queda en la campana. El día del cambio le sale otra para confirmarlo, que sigue en la campana un mes. Los vendedores no la ven. Cada ventana sale una vez por usuario: se cierra con **Entendido**.

El recuadro naranja de la tarjeta muestra el aviso que están viendo hoy las empresas, si hay alguno. Cómo lo ve la empresa: [¿Cómo activar el IGV reducido de la Ley 31556?](../../guias-adicionales/Facturacion/Activar-el-IGV-para-turisticos.md#el-aviso-del-cambio-de-tasa).

## Culqi

Para integrar Culqi, es necesario colocar su usuario y contraseña para que los clientes hagan los pagos respectivos con tarjeta de crédito.

:::info NOTA:
Debe tener una cuenta de Culqi Activa. Puede crear una cuenta aquí: **[culqi.com](https://culqi.com/)**.

![Alt text](img/4_config.png)
:::

## Consulta RUC/DNIe

Al ser un cliente nuestro, esta sección ya está configurada y no necesita realizar ninguna acción. Usted puede hacer las consultas de manera gratuita.

![Alt text](img/5_config.png)

## URL de descarga de Aplicación móvil

El cliente final tiene la opción de usar la aplicación móvil que por el momento solo está disponible para la versión de Android; es un archivo APK, que se descarga y se instala en el teléfono.

:::info IMPORTANTE

Esta opción le da la ventaja de poder poner cualquier URL, para que su cliente solo haga click y pueda descargarlo.

:::

![Alt text](img/6_config.png)

## Configuración global

En esta sección,se configura el login del cliente.

![Alt text](img/2_config.jpg)

1. **Posición del formulario:** Puede ubicarlo hacia la izquierda o derecha.
2. **Tiene la opción de habilitar o deshabilitar el logo en el formulario**.
3. **Posición del logo de la empresa:** Puede elegir en qué parte estará ubicado.
4. **Tiene la opción de habilitar o deshabilitar los botones de las redes sociales**.
5. **En este campo puede ingresar el link de redes sociales**.
6. **Tiene la opción de cambiar la imagen de fondo:** Esta imagen aparece en el inicio de sesión de todos sus clientes.
7. **Botón Cambiar logo:** Tiene la opción de cambiar el logo por defecto que aparece en el inicio de sesión de todos sus clientes.

Finalmente presione en el botón **GUARDAR**.
