# Crear cuenta

En este artículo veremos los pasos necesarios para crear una cuenta y así su cliente podrá acceder y empezar a usar el sistema de facturación. Puede crear un máximo de cuentas según su plan actual de reseller (Si usted compró el código fuente no tiene limites en la creación de cuentas).

Iniciamos entrando a nuestro sistema Administrador donde visualizaremos el **Dashboard**

Luego buscar la sección **Listado de Clientes** y dar click en el botón **nuevo**.

## Datos principales

Posteriormente aparecerá un formulario a llenar con los siguientes campos:

1. **RUC:** Al presionar el botón sunat se completará automáticamente el campo nombre de la empresa. También puede escribirlo manualmente.
2. **Nombre de la empresa:** Nombre de la empresa, se rellena automáticamente al ingresar el RUC y seleccioanr el boton de **SUNAT**.
3. **Nombre del subdominio:** Este sera la URL (link) de acceso de su cliente a su sistema.
4. **Correo de acceso:** Puede ser el correo de su cliente o un correo inventado. Este email solo sirve como dato de acceso, no se envía ningún tipo de información a este correo.
5. **Contraseña:** Recuerde proporcionar estos datos a su cliente para que pueda acceder.
6. **Plan:** Seleccionamos el plan y opción limitar emisión de documentos.
7. **Perfil:** Seleccionamos el perfil de usuario que tendrá su cliente.

![Alt text](img/crear-cuenta-1.png)

## Giro de negocio

Debajo de la información de contacto, elija el negocio de su cliente con una de las tarjetas. El sistema marca los módulos que le tocan y deja la cuenta lista: no hace falta entrar a activar nada.

![Tarjetas de giro de negocio con Hotel elegido, «Incluye restaurante» y «Sujeto al IGV - Ley 31556» marcados](img/crear-cuenta-giro.png)

Todos traen ventas, compras, inventario, finanzas, contabilidad, reportes y configuración; además:

| Giro | Qué trae de más |
|---|---|
| **Punto de venta** y **Market** | Solo lo común |
| **Restaurante** | El módulo Restaurante, un ambiente con 10 mesas y el usuario del **correo de acceso** como **Administrador** del restaurante |
| **Farmacia** | El módulo Farmacia y los [nombres de farmacia](../../modulos/rubros/farmacia/Configuración-Previa.md) en los productos |
| **Grifo** | Placas en la venta, la categoría **Combustibles** y la unidad Galón |
| **Hotel** | El módulo Hoteles |
| **Ferretería** | Venta por metros, kilos, cajas y cientos |
| **Encomiendas** | Órdenes, viajes y entregas de paquetes entre agencias, desde la app |
| **Gimnasio** | La categoría **Membresías** y el menú [Gimnasio](../../modulos/rubros/gimnasio/01-empezar.md): socios, ingresos, planes y avisos por WhatsApp |

### Si el cliente tiene más de un negocio

Un market que también es botica, o una bodega con comida para llevar, van en **un solo sistema**. Al elegir el giro principal salen debajo las casillas **Incluye…** con los que se le pueden sumar: marque los que tenga y la cuenta nace con las funciones de todos.

![Market elegido, con «Incluye restaurante» y «Incluye farmacia» marcados](img/crear-cuenta-varios-negocios.png)

- Market, ferretería, restaurante, farmacia, grifo y gimnasio se juntan entre sí. A **Punto de venta** se le suma cualquiera de ellos.
- A **Hotel** solo se le suma restaurante.
- **Encomiendas** va sola.

Según el giro aparece además:

- **Incluye restaurante**: suma el módulo Restaurante, sus mesas y el administrador del restaurante, igual que el giro Restaurante. Sirve para el hotel con restaurante propio o el market que vende comida.
- **Sujeto al IGV - Ley 31556**: la sucursal nace con el [IGV reducido](../../guias-adicionales/Facturacion/Activar-el-IGV-para-turisticos.md). Márquelo solo si la empresa cumple los requisitos de SUNAT; se puede cambiar después en la sucursal.

**Completo** marca todos los módulos y **NRUS**, los de ese régimen; ninguno de los dos activa un giro. Para cambiar el giro más adelante, edite al cliente y elija otro (o marque o desmarque las casillas **Incluye…**): se enciende lo nuevo y se apaga lo que ya no usa.

## Módulos

1. **Módulos y apps:** la lista ya viene marcada según el giro. Puede marcar o quitar módulos sueltos: el giro se mantiene.
2. **Habilitar listas de precios:** Si desea que su cliente pueda usar listas de precios, habilite esta opción.

:::info IMPORTANTE

Usted puede personalizar los módulos según las necesidades de su cliente o según los planes que usted ha establecido. Por ejemplo en el plan más básico usted decidió que los clientes no tendrían acceso al punto de Venta (POS) entonces usted puede desabilitar ese módulo.

:::

![Alt text](img/crear-cuenta-2.png)

## Entorno del sistema

En la sección entorno del sistema

Se encontrará los campos de:

- **SOAP envío:** Escoger según corresponda Sunat u Ose
- **SOAP tipo:** Este es el tipo de ambiente que usará su cliente. Puede ser Demo o Producción:
  - Al escoger Demo (Entorno de prueba): Los comprobantes NO son enviados a SUNAT y por lo tanto no tienen validez fiscal.
  - Al escoger Producción (Entorno real y funcional): Los comprobantes SI son enviados a SUNAT y son válidos.

:::danger IMPORTANTE:
Es posible que su cliente desee probar el sistema primero, para este caso le recomendamos que le habilite un entorno de prueba con un RUC inventado ya que si crea una cuenta con el RUC real y después quiera pasar al entorno de producción el sistema tendrá historial y registros de productos, inventarios, reportes etc. (estos datos no pueden ser eliminados).
:::

![Alt text](img/crear-cuenta-3.png)

## Configuración de correo

Esta configuración le ayudará a sus clientes a enviar los comprobantes electrónicos por correo. Para realizar la configuración puedes seguir estos pasos.

![Alt text](img/crear-cuenta-4.png)

Antes de finalizar usted puede permitir o no que la empresa pueda cambiar de demo a producción desde su cuenta.

![Alt text](img/crear-cuenta-5.png)

Luego de esto le da en el botón **Guardar** y su nueva cuenta estará lista para ser usada.
