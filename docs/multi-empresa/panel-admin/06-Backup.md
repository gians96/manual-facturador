# Backups

Las copias de seguridad se configuran una vez y a partir de ahí se hacen solas, subiéndose
fuera del servidor. Se administran desde **Administrador → Backup**.

:::info Cómo funciona
El panel no hace las copias: las **encarga**. Un servicio del servidor las recoge y las
ejecuta, porque el volcado necesita hablar con la base de datos y las herramientas de subida
viven en el servidor.

Si ves una copia **«En cola» que no avanza**, es que ese servicio no está recogiendo las
órdenes: o no se instaló, o se instaló y no llegó a arrancar. El propio panel te lo dirá
pasados unos minutos, con el comando. El detalle está en
[Configurar las copias](/devs/operacion/configurar-copias-drive#si-algo-no-va).
:::

## Los dos conceptos

**Destinos** — dónde se guardan las copias: Google Drive, un bucket S3 (Backblaze, Cloudflare
R2, AWS), otro servidor por SFTP o un disco montado. Se configura **una vez** y lo comparten
todos los trabajos.

**Trabajos** — qué se copia, cada cuánto y cuántas copias conservar. Puedes tener varios a la
vez: por ejemplo «bases de datos cada 6 h al Drive» y «todo completo, semanal, a otro
proveedor».

Se separan porque autorizar un destino cuesta (hay que pedir permiso a Google, pegar un token)
y no tendría sentido repetirlo en cada trabajo ni cambiarlo en varios sitios cuando caduque.

## Crear un destino

**Destinos → Añadir**. Según el tipo te pedirá unas credenciales u otras; cada campo tiene un
**?** que abre la guía de ese proveedor.

| Campo | Qué es |
|---|---|
| **Nombre** | Cómo lo llamarás. Es el que eligen los trabajos. |
| **Tipo** | Google Drive, S3 compatible, SFTP o disco del servidor. |
| **Carpeta base** | Dónde dejar las copias. Puedes anidar: `backup/mi-empresa.com`. |
| **Formato** | *Archivos normales* (los ves y descargas desde el destino) o *cifrado*. |

Al guardar, pulsa **Probar**: escribe un archivo y lo lee de vuelta. Comprobar solo que la
carpeta existe dejaría pasar una credencial de solo lectura, que fallaría en la primera copia
real y de madrugada.

:::warning Las credenciales no salen del servidor
Se guardan cifradas y nunca se muestran de vuelta. Un destino que el panel no deba conocer
puede definirse directamente en el servidor; el panel lo listará como *solo lectura*.
:::

## Crear un trabajo

**Trabajos de copia → Crear**.

| Campo | Qué es |
|---|---|
| **Nombre** | «Copia diaria», «Cliente X»… También da nombre a su carpeta en el destino. |
| **Destino** | Uno de los que hayas creado. |
| **Qué copiar** | Todo · Bases de datos · Archivos · Un cliente completo. |
| **Cuándo** | Desde cada hora hasta semanal, o una expresión cron propia. |
| **Subcarpeta** | Opcional, para separar proyectos dentro del mismo destino. |
| **Conservar las últimas** | Cuántas copias guardar. 0 = todas. |

El formulario muestra **la ruta final** donde acabarán las copias, para que no tengas que
imaginártela.

:::note Activar un trabajo no dispara una copia inmediata
La primera será a la siguiente hora programada. Para una ahora mismo, usa el botón de
ejecutar de su fila.
:::

## Los cuatro tipos de copia

| Tipo | Qué incluye |
|---|---|
| **Todo** | Bases + archivos + configuración |
| **Bases de datos** | Los volcados + configuración |
| **Archivos** | XML firmados, CDR, certificados, logos + configuración |
| **Un cliente completo** | La base de un cliente **y** sus archivos |

*Un cliente completo* es el que sirve para «un cliente se va y quiere sus datos» o para
restaurar solo a uno.

**Los PDF no se copian**: el sistema los vuelve a generar cuando alguien los pide, así que
guardarlos sería pagar espacio por algo reconstruible.

:::note La configuración va siempre
Aunque el tipo diga «bases de datos», el archivo de configuración se copia igual. Contiene la
clave de la que dependen las contraseñas de base de datos de cada cliente: sin ella, los
volcados no se pueden abrir. Ocupa unos pocos KB.
:::

## Cómo queda organizado

```
backup/mi-empresa.com/       ← Carpeta base del destino
  copia-diaria/              ← el trabajo
    2026-08-31_020000/       ← una carpeta por cada copia
      db/*.sql.gz
      config/
      COMO-RESTAURAR.txt
    2026-08-31_060000/
    files/                   ← archivos: solo sube lo que cambió
```

Cada trabajo tiene **su propia carpeta**, así dos trabajos nunca se mezclan las copias ni se
borran entre sí. Y cada copia tiene la suya, de modo que copiar varias veces al día conserva
todas.

## Historial y avisos

El **historial** muestra cada ejecución con su resultado: exitosa, parcial (por ejemplo, 54 de
56 bases), fallida o en curso. Si algo falla, al desplegar la fila verás **el motivo real**, no
un mensaje genérico.

Y puedes pedir que **te avise por correo** cuando una copia falle o cuando pasen demasiadas
horas sin una correcta. Se envía una vez por incidencia, no en cada comprobación.

## Archivos en este servidor

Aparte, el panel lista lo que ocupa disco **en el propio servidor**: los respaldos previos a
cada actualización y los volcados del sistema antiguo. Puedes borrarlos desde ahí.

:::warning Son dos cosas distintas
Borrar archivos locales **no** elimina las copias del destino remoto, y la retención remota
tampoco borra nada de aquí.
:::

## Restaurar

Cada copia lleva dentro un `COMO-RESTAURAR.txt` con las instrucciones. El procedimiento completo
está en [Configurar las copias](/devs/operacion/configurar-copias-drive).

:::danger Lo que más se falla al restaurar
Hay que usar el archivo de configuración **de la copia**. Si se instala el sistema nuevo y se
deja su clave recién generada, los volcados se importan bien pero el sistema no puede abrir
ninguna base de cliente. El script de restauración lo comprueba y se niega a seguir si no
coincide.
:::

## Mudanza a otro servidor

Para cambiar de proveedor sin bajar ni subir copias a mano, el servidor **nuevo** trae todo
del viejo en vivo: las bases de datos, los archivos (XML firmados, CDR, certificados, logos) y la
configuración. Se hace en la pestaña **Mudanza**, que solo ve el administrador principal, y se
abre en el servidor **nuevo**.

Antes de empezar:

- Instala el servidor nuevo con el **mismo dominio** que el viejo. No hace falta copiar su
  configuración: la mudanza la adopta.
- El viejo tiene que estar encendido y responder por SSH. No se instala nada en él. Si su
  firewall limita el SSH por IP, permite la IP del servidor nuevo.

![Pestaña «Mudanza» con sus seis pasos, antes de generar la llave](img/backup-mudanza-1.png)

### Dos servidores con el mismo dominio

No hay conflicto. Los servidores se conectan entre sí **por IP**, con SSH. El dominio no
interviene en la mudanza: sigue apuntando al viejo, y tus clientes siguen trabajando allí hasta
que tú cambies el DNS.

Para abrir el panel del servidor nuevo mientras el dominio apunta al viejo, haz que **solo tu
computadora** resuelva el dominio a la IP nueva. Agrega esta línea al archivo `hosts` y quítala
al terminar:

```text
IP-DEL-NUEVO   tu-dominio.com
```

En Windows, el archivo es `C:\Windows\System32\drivers\etc\hosts` (ábrelo con el Bloc de notas
como administrador). En Linux o macOS, `/etc/hosts`. Si quieres probar una empresa, agrega
también su subdominio (`empresa.tu-dominio.com`) en otra línea: el archivo `hosts` no admite
comodines.

### Lo que viaja además de los datos

- **Los usuarios de base de datos de cada empresa.** Cada empresa tiene su propio usuario en
  MariaDB, con una contraseña que se calcula a partir de la clave de la aplicación. La mudanza
  adopta esa clave y crea los mismos usuarios en el servidor nuevo, uno por empresa.
- **Los subdominios de las empresas.** Están en la base del panel, que viaja entera.
- **Los certificados SSL.** «Copiar archivos» trae también los certificados del proxy del viejo,
  sin pisar uno más nuevo, y reinicia el proxy del nuevo para que los cargue. Así, al cambiar el
  DNS, el nuevo ya responde por HTTPS. Si el nuevo no tiene proxy, la copia te avisa y los
  certificados se emiten allí aparte.

:::note Captura pendiente
Pantalla: Administrador → Backup, pestaña «Mudanza», después de «Conectar».
Debe verse: el resultado (bases, tamaño, espacio libre y el enlace para seguirla desde el viejo) y
la página de estado del viejo (`mudanza-<código>.html`) durante un ensayo.
:::

Los pasos, en orden:

1. **Llave.** Pulsa **Generar llave** y pega la línea que aparece en el servidor viejo, como el
   usuario con el que vas a entrar (normalmente `root`). Si no tienes SSH, usa la consola web de
   tu proveedor.
2. **Conectar.** Escribe la IP del viejo y pulsa **Conectar y medir**. Solo lee: dice cuántas
   bases tiene, cuánto ocupan, cuántos archivos hay y si caben aquí. Si en el viejo hay más de una
   instalación, te pedirá el prefijo (lo que va detrás de `fpm_` en sus contenedores).
3. **Copiar archivos.** Con el viejo atendiendo con normalidad. La primera vez tarda; después
   puedes repetirla tantas veces como quieras y solo trae lo que cambió. Puedes poner un límite de
   velocidad para no saturar la red del viejo.
4. **Ensayo.** Trae e importa todas las bases sin cerrar el viejo. Sirve para comprobar que
   todo entra y para saber cuánto durará el corte.
5. **Corte.** Escribe el dominio para confirmar. El viejo pasa a mantenimiento, se espera a que
   termine lo que tenía en cola, se trae lo último y se importa. **El viejo se queda en
   mantenimiento**, para que nadie siga facturando en él.
6. **Verificar y cambiar el DNS.** **Verificar** compara, base por base, el viejo con el nuevo,
   y revisa una muestra de archivos. Si todo coincide, cambia el registro A de tu dominio (y el
   comodín `*` de los subdominios) a la IP del servidor nuevo.

:::warning Después del ensayo, vuelve a entrar
El ensayo reemplaza las bases de este servidor por las del viejo, incluida la del panel. Al
terminar, el panel te pedirá entrar de nuevo, y lo harás con tu usuario y contraseña **del
servidor viejo**.
:::

:::tip Marcha atrás
Si algo no cuadra **antes** de cambiar el DNS, **Reabrir el viejo** lo devuelve al servicio. Un
corte posterior vuelve a traer todo.
:::

### Tareas automáticas: nunca en los dos a la vez

Después del ensayo, el servidor nuevo tiene todas las empresas del viejo. Si su planificador, sus
colas y su WhatsApp siguieran encendidos, los dos servidores harían lo mismo a la vez: enviarían
dos veces a SUNAT los resúmenes y las bajas, y repetirían correos y WhatsApp. Por eso:

- **El ensayo pausa** las tareas automáticas del nuevo antes de importar.
- **El corte las activa** al terminar, cuando el viejo ya está cerrado, y solo si la importación
  salió completa.
- **«Reabrir el viejo» las vuelve a pausar** en el nuevo.
- **Actualizar el sistema** mientras están en pausa no las enciende.
- **En el viejo, el corte también detiene WhatsApp**, para que la sesión no quede abierta en los
  dos servidores.

Arriba de los pasos, en la misma pestaña, ves si están **Activas** o **En pausa**, con un botón
para cambiarlo a mano. Si las activas antes del corte, el panel te pide confirmarlo, porque
duplicarías los envíos.

### Seguirla en vivo, desde los dos servidores

- **En el nuevo**, la pestaña Backup muestra el paso en curso, el detalle (por ejemplo, «base 12
  de 61») y la consola completa. Si algo falla, aparece el motivo en rojo.
- **En el viejo**, «Conectar» te da un enlace (`https://tu-dominio.com/mudanza-<código>.html`)
  con una página que se recarga sola cada 5 segundos. Muestra el mismo paso, el detalle, los
  errores y las últimas líneas de la consola, incluso durante el corte, con el viejo en
  mantenimiento. El código es largo y aleatorio: solo lo conoce quien abre el panel. Los nombres
  de las bases de datos aparecen tapados.
- **En una terminal del viejo**, la consola completa: `tail -f <carpeta>/storage/logs/mudanza.log`.
  La pestaña te da el comando exacto.

La página del viejo funciona mientras el dominio apunte al viejo. Una mudanza nueva la reemplaza
por otra con otro código.

La mudanza no pone en riesgo al servidor viejo: allí todo corre con prioridad baja, una base a la
vez y sin bloquear tablas. Si la conexión se corta a mitad, relanza el mismo paso: continúa con
lo que faltaba.

Lo que **no** viaja:

- las sesiones abiertas, que tendrán que volver a entrar;
- la sesión de WhatsApp, que puede pedir escanear el código QR otra vez;
- las tareas programadas del sistema operativo del viejo, que las instala el servidor nuevo al
  instalarse;
- los ajustes de capacidad hechos a mano en el viejo (más workers de PHP-FPM, más memoria para
  MariaDB): el nuevo arranca con los valores de fábrica de su instalador. Si el viejo estaba
  afinado, hay que repetirlo en el nuevo, a la medida de su RAM:
  [Servidor grande](../../devs/operacion/servicios-operativos.md#servidor-grande-más-workers-y-más-memoria).
