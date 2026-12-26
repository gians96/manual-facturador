# Actualización

Desde aquí pones tu sistema en la última versión: primero ves qué cambios van a entrar y después
los aplicas. Hazlo de manera periódica, en un momento de poca venta.

:::info Antes de la primera vez hay que preparar el servidor
Hacen falta dos cosas, una sola vez:

1. **El ejecutor**, que es quien recoge lo que encargas desde el panel.
2. **Las credenciales de git para `root`**, que es el usuario que consulta y actualiza, no el
   tuyo. Que a ti te funcione un `git pull` a mano no significa que funcione desde aquí.

El botón **Ayuda** de esta pantalla trae los comandos exactos, ya con la ruta de tu instalación.
El detalle técnico está en [Servicios operativos](/devs/operacion/servicios-operativos).
:::

## 1. Mira qué va a entrar

Pulsa **Ver qué va a entrar**. El servidor consulta el repositorio, en menos de un minuto, y muestra
la lista de cambios pendientes. **No aplica nada.**

![Lista de cambios que van a entrar](img/actualizacion-1.jpg)

- Si dice **El servidor está al día**, no hay nada que actualizar.
- Si avisa de **cambios en las bases de datos**, la actualización puede tardar más.
- Si avisa de **archivos editados en el servidor**, resuélvelo antes: la actualización se detendría.

## 2. Actualiza

Pulsa **Iniciar actualización** y confirma. Verás el paso en el que va y la **salida en vivo**.

![Actualización en curso, con la salida en vivo](img/actualizacion-2.jpg)

- Antes de tocar nada se guarda una **copia completa de la base de datos**. Se conservan las últimas.
- **Puedes cerrar la página.** La actualización la ejecuta el servidor: al volver, sigue donde iba.
- Al final se reinician los servicios y el sistema puede dejar de responder unos segundos. Es normal.

## 3. Revisa la salida

Al terminar, la salida queda guardada en la misma pantalla, con el resultado: **Completada** o
**Falló**. Si hay varias, elige cuál ver. **Copiar** sirve para enviarla a soporte.

:::note Actualizaciones hechas por consola
Las que se lanzan desde la consola del servidor no aparecen en esta lista.
:::

## Si algo falla

| Mensaje | Qué hacer |
|---|---|
| **El ejecutor del servidor no responde** | Abre **Ayuda → Si algo falla** y comprueba el servicio |
| **El servidor no pudo entrar al repositorio** | Faltan las credenciales de `root` o el token venció: **Ayuda → Preparar**, paso 2 |
| **El servidor no pudo conectarse al repositorio** | Revisa la salida a internet del servidor y vuelve a consultar |
| **Falló** | Lee las últimas líneas de la salida: ahí está el motivo |
