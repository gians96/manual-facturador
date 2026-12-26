---
sidebar_position: 1
title: Servicios operativos
description: Qué se está ejecutando en producción, cada cuánto, y cómo comprobar que sigue vivo.
---

# Servicios operativos

Registro de lo que corre solo en una instalación en producción. Una tarea programada que
falla no avisa: sigue apareciendo en el código y deja de hacer su trabajo. Esta página existe
para poder **comprobarlo**, no solo para saber que existe.

:::info Cómo se mantiene
Cuando un trabajo deja un servicio corriendo (comando programado, timer de systemd, demonio),
se añade aquí **con su comando de verificación** antes de darlo por cerrado. Está recogido en
el `AGENTS.md` de este repo y en el de `pro-8`.
:::

Los ejemplos usan el prefijo de contenedor `nt-suite_pro`; sustitúyelo por el de tu dominio
(`fpm_<dominio-con-guiones-bajos>`).

## Comprobación rápida

Sin entrar al servidor: en el panel del sistema, **Información**. Arriba hay una franja con
servicios, procesador, RAM, disco e inodes; si algo falla, esa cifra sale en rojo. Debajo, una
sección por tema:
- **Resumen:** gráficas y servicios;
- **Rendimiento;**
- **Almacenamiento;**
- **Consumo por tenant;**
- **PHP y versión:** incluye si OPcache está activo.

La franja solo lee lo que dejan las tareas de abajo. Si una cifra no se mueve, esa tarea es la
que hay que revisar.

Todo lo programado depende de un solo proceso: el `schedule:run` del contenedor
`scheduling_*`. Si ese contenedor está parado, **nada de la tabla de abajo se ejecuta** y no
hay ningún aviso.

```bash
# ¿Está vivo el scheduler?
docker ps --filter "name=scheduling_nt-suite_pro" --format "{{.Names}} {{.Status}}"

# ¿Qué tiene programado y cuándo toca?
docker exec fpm_nt-suite_pro sh -c "cd /var/www/html && CACHE_DRIVER=file php artisan schedule:list"

# ¿Una sola línea de scheduler? (debe salir exactamente una, y ninguna con tenancy:run)
docker exec scheduling_nt-suite_pro crontab -l | grep -v '^#'
```

El crontab del contenedor viene del repositorio (`scripts/stack/scheduling/crontab`) y se
instala al arrancar. La imagen trae además `artisan tenancy:run schedule:run`, que ejecuta el
scheduler **completo una vez por empresa cada minuto**: puso la CPU al 95 % y volvía con cada
recreación del contenedor. Si reaparece, el contenedor no está usando el `command` del compose
(ver [Capacidad y visibilidad del stack](#capacidad-y-visibilidad-del-stack)).

## Tareas programadas (contenedor `scheduling_*`)

| Servicio | Qué hace | Frecuencia | Cómo verificar que está vivo | Log |
|---|---|---|---|---|
| `tenancy:run tenant:run` | Tareas por tenant: consultas a SUNAT y envíos automáticos. Ejecuta solo las que estén **activas** en la tabla `tasks` del tenant (interruptor de la pantalla *Tareas programadas*) | cada minuto | `docker exec fpm_… php artisan schedule:list \| grep tenant:run` | — |
| `tenancy:run online:send-all --option=mode=unavailable --option=limit=20` | Reintenta las facturas y notas que quedaron **Registrado** porque SUNAT no respondió (`HTTP`, `WSDL`, 0100/0109/0130–0138/0200), **solo dentro de «Días de plazo de envío»**: fuera de plazo SUNAT las rechaza y no se envían. Todas las empresas, tengan o no la tarea programada. Hasta 20 por empresa y pasada; corta una empresa tras 2 fallos seguidos. En segundo plano | cada 2 h (minuto 25) | `docker exec fpm_… php artisan schedule:list \| grep send-all`; `tail storage/logs/sunat_resend.log` (una línea por empresa **solo** si había algo pendiente: «enviados N · sin respuesta de SUNAT N · con error N»; vacío es lo normal) | `sunat_resend.log` |
| `capacity:meter` | Muestra por minuto del procesador, la memoria y el disco; cada hora cuenta las ventas y resume. Alimenta `/information` → *Capacidad*. Corre dentro del proceso del scheduler, por eso `schedule:list` lo muestra como «Closure» | cada minuto | Que aparezcan filas nuevas en `server_minute_samples`, o que la tarjeta «Ahora» marque el minuto actual. Errores: `[CAPACIDAD]` en el log | — |
| `status:server` | Muestra de CPU y RAM para las gráficas de `/information` | cada 5 min | Que aparezcan filas nuevas en `history_resources` | — |
| `system:check` | Comprueba que **Laravel alcanza** Redis, la base y el WebSocket, y deja el resultado para `/information` | cada 5 min | `docker exec fpm_… php artisan system:check` (tabla en verde y salida 0) | `system_check.log` |
| `storage:scan` | Mide disco, inodes y consumo por tenant para `/information` | cada hora | `stat -c %y storage/app/system/storage-usage.json` (debe ser de hace &lt; 1 h) | `storage_scan.log` |
| `tenants:clean-pdfs --older-than=90` | Libera disco e inodes borrando PDF regenerables de más de 90 días | domingos 04:30 | `tail storage/logs/clean_tenant_pdfs.log` | `clean_tenant_pdfs.log` |
| `telescope:prune --hours=12` | Poda `telescope_entries`, que si no crece sin límite. **Solo se programa con `TELESCOPE_ENABLED=true`**: con Telescope apagado la tabla no existe y la poda fallaba en cada pasada, duplicando el mismo stacktrace en `telescope_prune.log` y en `laravel-FECHA.log` | cada 6 h | `docker exec fpm_… php artisan schedule:list \| grep telescope` (no aparece si está apagado, y es lo correcto) | `telescope_prune.log` |
| `backup:tick` | Decide si toca copia y **encarga** la orden al runner del host | cada 15 min | `tail storage/logs/backup_tick.log` | `backup_tick.log` |
| `backup:watch` | Reconcilia el historial con lo que dejó el runner y **avisa por correo** si falla | cada 15 min | `tail storage/logs/backup_watch.log` | `backup_watch.log` |
| `tenants:usage --flush` | Vuelca el consumo por tenant y refresca tamaños de BD y disco. Cada pasada recorre `information_schema.TABLES` de **todas** las bases (miles de tablas), por eso no corre más a menudo. El panel no se queda atrás: *Consumo por tenant* vuelca los contadores al abrir su pestaña (sin volver a medir tamaños: `--skip-sizes`) y guarda el resultado 10 min; los contadores aguantan 3 días en caché | cada 6 h (minuto 7) | `php artisan schedule:list \| grep tenants:usage` → `7 */6 * * *`; `php artisan tenants:usage --days=7` | `tenant_usage.log` |
| `requests:flush` | Suma en `request_usage_daily` los tiempos por pantalla que anota cada petición (`storage/app/request-timings/`, un archivo por tramo de 10 min) para la tarjeta *Rendimiento por pantalla* de `/information`. Solo toma tramos cerrados; poda lo de más de 90 días (`--keep-days`) | cada 10 min (minuto 2 de cada decena) | `tail -3 storage/logs/requests_flush.log` (una línea «N tramo(s), M petición(es) volcadas» cada 10 min); en `storage/app/request-timings/` no debe haber tramos de hace más de 20 min | `requests_flush.log` |
| `backup:prune-runs --days=180` | Poda el historial de copias | lunes 05:30 | `SELECT COUNT(*) FROM backup_runs` | `backup_prune_runs.log` |
| `logs:prune --max-mb=20 --keep-mb=5` | Recorta los logs que Monolog **no** rota: la salida de estas mismas tareas, `laravel.log` del canal `single`, el log de acceso de nginx (`nginx-access.log`) y el slowlog de PHP-FPM (`php-fpm-slow.log`). Conserva la cola, no vacía. **Antes de recortar archiva lo que descarta** en `storage/logs/archive/<nombre>-<fecha>.log.gz` (8 semanas, `--archive-days`; tope total 500 MB, `--archive-max-mb`): el log de acceso es la única fuente de la IP de cada petición. Si no puede archivar, no recorta (salvo por encima de 200 MB, `--hard-max-mb`). Salta los enlaces simbólicos. Además **vacía `mysql.slow_log`** (el slow log de MariaDB), solo si la tabla existe y `log_output` es `TABLE` | lunes 05:45 | `docker exec -u www-data fpm_… php artisan logs:prune --dry-run` (lista lo que archivaría y recortaría, sin tocar nada); `ls storage/logs/archive` | `logs_prune.log` |
| `security:prune` | Borra del registro de seguridad (`security_events`) lo que pasa de `SECURITY_LOG_RETENTION_DAYS` (365 días), por lotes. Deja siempre un evento `sensitive_delete` (`reason` `security_log_purged`) como latido, aunque no borre nada | lunes 05:15 | `docker exec -u www-data fpm_… php artisan security:prune --dry-run`; el último `sensitive_delete` en `security_events` debe ser de esta semana | — |
| `tenancy:run print-orders:prune` | Borra órdenes de impresión ya impresas (`pdf_b64` es pesado) | diaria 04:00 | `tail storage/logs/print_orders_prune.log` | `print_orders_prune.log` |
| `order:payments` | Procesa pagos pendientes | cada 2 min | `tail storage/logs/order_create.log` | `order_create.log` |

:::danger `system:check` no es el healthcheck de Docker
Son cosas distintas y confundirlas ya costó meses. El healthcheck del contenedor hace
`redis-cli ping` **dentro del propio Redis**: prueba que Redis está vivo. `system:check`
pregunta **desde php-fpm y con la configuración de Laravel**: prueba que la aplicación
llega hasta él.

En `nt-suite.pro` el `.env` tenía `REDIS_HOST=127.0.0.1` —que dentro del contenedor de PHP
es el propio contenedor— y **todos los healthchecks del stack seguían en verde** mientras la
sincronización de catálogo con el app llevaba meses sin funcionar. Como la cola iba por
`database` y las sesiones por `file`, ninguna otra pieza tocaba Redis y nada más falló.

Si `system:check` marca Redis en rojo, mira el host que muestra: si dice `127.0.0.1`, esa
es la avería.

```bash
docker exec fpm_… php artisan system:check
grep REDIS_HOST .env   # debe ser el nombre del contenedor: redis_<prefijo>
```

Desde el 2026-09-09 `scripts/prod-update.sh` reafirma `REDIS_HOST` en cada despliegue y
ejecuta esta comprobación al terminar, devolviendo error si algo no se alcanza.
:::

> **Las tareas de cada empresa se ven y se apagan desde el panel del tenant**, en
> *Tareas programadas* (`/tasks`). Lo que se ofrece ahí es una lista blanca
> declarada en `app/Support/TaskCatalog.php`, no un escaneo del directorio de
> comandos: **añadir un comando nuevo al repo ya no lo publica en el panel de
> todas las empresas**; hay que declararlo en el catálogo.
>
> El conjunto recomendado (enviar a SUNAT → resumen diario → bajas → consultar
> resumen → verificar) se crea solo al dar de alta una empresa. Para las que ya
> existen, con `--dry-run` primero:
>
> ```bash
> docker exec fpm_… php artisan tenancy:run tasks:seed-stack --option="dry-run=true"
> docker exec fpm_… php artisan tenancy:run tasks:seed-stack --option="only-empty=true"
> ```
>
> Comprobar que una empresa las tiene y están encendidas:
> `SELECT class, execution_time, active FROM <bd_tenant>.tasks;`
>
> ⚠️ Nada de esto corre si `configurations.cron` está en 0 en ese tenant: los
> comandos salen en la primera línea de su `handle()`.
| `demodb:bktemporary` | Restaura los tenants demo a su snapshot | diaria 03:30 | Que un tenant demo aparezca limpio por la mañana | — |
| `nubetec:refresh-legal` | Versiones legales vigentes de la plataforma | cada hora | `tail storage/logs/nubetec_legal.log` | `nubetec_legal.log` |
| `nubetec:refresh-announcements` | Anuncios que muestra el navbar. Los marcados solo para administradores no les salen a los demás usuarios; uno retirado en la plataforma se quita aquí en la siguiente pasada | cada hora | `tail storage/logs/nubetec_announcements.log` (cada pasada deja «Descargados … · nuevos … · actualizados … · retirados …») | `nubetec_announcements.log` |
| `tenancy:run nubetec:notify-legal` | Avisa por correo de cambios en los documentos legales | diaria 09:00 | `tail storage/logs/nubetec_legal_notify.log` | `nubetec_legal_notify.log` |
| `tenancy:run gym:send-reminders` | Giro Gimnasio: avisa por el WhatsApp conectado del negocio a los socios cuya membresía vence (`días antes` y el día que vence; una sola vez cada aviso). Solo envía en empresas con el giro encendido **y** los avisos activados en *Gimnasio › Avisos por WhatsApp*; en las empresas sin el giro no hace nada ni escribe en el log. Ver [Avisos por WhatsApp](../../modulos/rubros/gimnasio/05-avisos-whatsapp.md) | diaria 09:00 (America/Lima) | `docker exec fpm_… php artisan tenancy:run gym:send-reminders --option=dry-run=1 --tenant=<id>` solo cuenta, **no envía ni escribe**: debe imprimir `[gym] {"status":"ok","due":N,…}` (`gym_off` no se imprime). `docker exec fpm_… php artisan schedule:list \| grep gym`; `tail storage/logs/gym_reminders.log` (una línea `[gym] {…}` por empresa con el giro encendido: `"status":"ok"` con `due`/`sent`/`failed`/`no_phone`; `disabled` = avisos apagados; `whatsapp_not_ready` = el WhatsApp del negocio no está conectado) | `gym_reminders.log` |

## Colas y WhatsApp (contenedor `supervisor_*`)

Supervisor mantiene vivos los procesos que vacían las colas. Si ese contenedor está parado, los
trabajos en cola —incluidos los WhatsApp de comprobantes— se quedan esperando sin avisar.

| Programa | Qué hace | Cómo verificar que está vivo |
|---|---|---|
| `laravel-worker` (2 procesos) | Cola `default`: correos, webhooks y demás trabajos. Al final de su lista va `security-alerts`, los avisos de seguridad: no atrasan la cola de negocio | `docker exec supervisor_nt-suite_pro supervisorctl status`; `grep -- '--queue' supervisor.conf` debe terminar en `security-alerts` |
| `laravel-whatsapp-worker` (1 proceso) | Cola `whatsapp`: envía los comprobantes por el WhatsApp conectado (arma el PDF, y el XML si se pidió) | `docker exec supervisor_nt-suite_pro supervisorctl status` → `laravel-whatsapp-worker … RUNNING` |
| `evolution_<prefijo>` (contenedor aparte) | El WhatsApp en sí (Evolution API), cuando el servidor usa el suyo propio en vez del proxy externo | `docker ps --filter name=evolution_nt-suite_pro` |

- **Los workers corren como `www-data`**, no como root: un job carga `vendor/`, y si corriera como root una
  webshell (que escribe como www-data) llegaría a root. La actualización lo ajusta en el `supervisor.conf` de cada
  instalación (`ensure_supervisor_user`) y al final imprime con qué usuario corren.
- **Un solo intento por envío:** reintentar mandaría el comprobante dos veces. Un envío sin respuesta
  queda como «no confirmado» y lo decide el cajero.
- **Si las entregas se quedan en cola:** comprueba que ese programa esté `RUNNING` y que el `.env`
  tenga `QUEUE_CONNECTION=redis`. El script de actualización agrega el programa si falta.
- **Qué servidor de WhatsApp se usa:** se elige en **Configuraciones → Servidor Evolution** del panel
  del superadmin. Al cambiar de servidor, cada negocio debe volver a escanear su QR.
- La API del envío está en
  [38 — Envío de comprobantes por WhatsApp](../api/offline/endpoints/38-envio-de-comprobantes-por-whatsapp.md).

## Capacidad y visibilidad del stack

`docker-compose.yml`, el `my.cnf` de MariaDB y el sitio de nginx **no llegan con `git pull`**:
los genera el instalador y están fuera del repositorio. Para que un servidor ya instalado quede
igual que uno nuevo, cada actualización (`scripts/prod-update.sh`, y también `onprem-update.sh` y
`local-update.sh`) los reconcilia con `ensure_stack_capacity` de `scripts/lib/update-common.sh`,
dentro del paso *Reiniciando contenedores PHP y nginx*:

- solo cambia lo que falta, y dos actualizaciones seguidas no cambian nada la segunda vez;
- antes de tocar un archivo lo respalda como `<archivo>.backup-before-<cambio>-<fecha>`;
- valida antes de aplicar (`docker compose config`, `php-fpm -tt`, `nginx -t` y `mysqld --help`
  en un contenedor desechable) y, si algo falla, restaura el original;
- **nunca aborta la actualización**: si algo no cuadra (un `command` propio en el scheduling, una
  línea desconocida en el crontab, una imagen distinta de la que corre…), avisa con ⚠️ y no toca
  esa pieza;
- recrea **solo** `fpm` y `scheduling` cuando hace falta (unos segundos sin PHP) y reinicia nginx
  después, porque nginx fija la IP de PHP-FPM al arrancar;
- **MariaDB no se reinicia ni se recrea nunca**: el `my.cnf` y el límite de archivos quedan
  listos y el script imprime el comando para aplicarlos (ver abajo).

| Pieza | Qué queda | Cómo verificar |
|---|---|---|
| PHP-FPM | Pool versionado `scripts/stack/php-fpm/zz-pool.conf`, montado en `/usr/local/etc/php-fpm.d/zz-pool.conf`: 15 workers (`pm = dynamic`), `pm.max_requests = 500`, `request_terminate_timeout = 3600s` y slowlog de peticiones de más de 10 s. Sube el tope de subida de PHP a 12 MB por archivo y 16 MB por petición (`upload_max_filesize`, `post_max_size`; la imagen trae 2 MB y 8 MB, y una foto de celular no pasaba). El contenedor lleva `cap_add: [SYS_PTRACE]` para poder sacar la traza | `docker exec fpm_… php-fpm -tt 2>&1 \| grep -E 'max_children\|slowlog\|upload_max'` → `pm.max_children = 15` (o más, si el servidor los sube con un archivo propio: [ver abajo](#servidor-grande-más-workers-y-más-memoria)) y `upload_max_filesize = 12M`. Ojo: `php -i` muestra el valor de la línea de comandos (2M), no el del pool |
| OPcache | Solo en servidores cuya imagen de PHP no lo trae activo (esquema de instalación viejo): la actualización monta `scripts/stack/php-fpm/zz-opcache.ini` en fpm (512 MB, revalida cada 60 s). Sin OPcache, PHP recompila todo el código en cada petición; con él, una página típica responde unas 2,5–3 veces más rápido. Las instalaciones nuevas ya lo traen en su imagen | `docker exec fpm_… php -m \| grep -i opcache` → `Zend OPcache` |
| Slowlog de PHP-FPM | Cada petición que pasa de 10 s deja su traza (qué función PHP estaba corriendo) en `storage/logs/php-fpm-slow.log` | `tail -50 storage/logs/php-fpm-slow.log` |
| Log de acceso de nginx | `storage/logs/nginx-access.log`, con formato `timed`: el **último campo es `$request_time`** (segundos) y el penúltimo, `$upstream_response_time` | `tail -3 storage/logs/nginx-access.log` |
| Tamaño de subida | `client_max_body_size` dentro de cada `server {}` del sitio de nginx (línea marcada `# pro8-body-size`), con el mismo valor que el `post_max_size` del pool de PHP: **16 MB**. Sin ella nginx corta en 1 MB y cualquier foto, Excel o imagen de la app que pese más recibe un **413** sin llegar a PHP. Un valor puesto a mano (en el sitio o en `nginx.conf`) se respeta. `NGINX_BODY_SIZE_ENSURE=false` en `.env` lo desactiva | `docker exec nginx_… nginx -T 2>/dev/null \| grep client_max_body_size` → `client_max_body_size 16m;` |
| Slow log de MariaDB | Consultas de más de 2 s en la tabla `mysql.slow_log` (`log_output = TABLE`). Se activa en caliente, sin reiniciar | `SHOW GLOBAL VARIABLES LIKE 'slow_query_log';` → `ON` |
| Cachés de MariaDB para muchas tablas | Bloque marcado `# >>> pro8-stack` **al final** del `my.cnf` montado (`/etc/mysql/conf.d/custom.cnf`): `table_definition_cache = 40000`, `table_open_cache = 10000`, `open_files_limit = 65535`, `innodb_open_files = 10000`, y `ulimits nofile 65535` en el compose | `SHOW GLOBAL VARIABLES LIKE 'table_definition_cache';` (vale 40000 tras el reinicio) |
| Scheduling | `command` que instala el crontab del repositorio, `exec php-fpm` e `init: true` (el contenedor se detiene en cuanto recibe la señal, sin acabar en `SIGKILL`) | `docker exec scheduling_… crontab -l` → una sola línea `schedule:run` |

:::note Por qué el bloque de MariaDB va al final y no reescribe lo afinado a mano
En MariaDB, dentro de las opciones leídas, **gana la última aparición**. El bloque se agrega al
final y deja intactas las líneas de arriba (en un servidor afinado a mano, por ejemplo
`table_open_cache = 3000`); un comentario del propio bloque dice sobre qué valores prevalece.
Nunca baja un valor: si arriba hay uno **mayor**, ese número no entra en el bloque. Y si el
operador ya definió `slow_query_log`, `log_output` o `long_query_time`, se respetan.
:::

**Aplicar lo de MariaDB.** La actualización termina con un aviso ⏳ que lista lo pendiente y el
comando exacto. Hazlo en una ventana tranquila (la base se corta unos 10-20 s):

```bash
cd /ruta/del/proyecto && docker compose up -d --no-deps mariadb_1
```

`docker restart mariadb_…` aplica el `my.cnf` pero **no** el límite de archivos del compose, y un
`docker compose up -d` sin nombre de servicio también recrea MariaDB.

**Para no tocar un servidor afinado a mano:** `STACK_CAPACITY_ENSURE=false` en el `.env`. Para ver
qué cambiaría, sin aplicar nada ni actualizar el código, desde la carpeta del proyecto:

```bash
bash -c '. scripts/lib/update-common.sh; ENSURE_DRY_RUN=1 ensure_stack_capacity "$PWD/docker-compose.yml" "$PWD"'
```

### Servidor grande: más workers y más memoria

Los valores del repositorio son un piso que cabe en un servidor chico: 15 workers de PHP-FPM y, en
MariaDB, un `innodb_buffer_pool_size` de 2 GB que pone el instalador y que ninguna actualización
toca. Con más núcleos y más RAM, lo que sobra se aprovecha **en ese servidor**, con archivos que
no están en el repositorio. Las actualizaciones **suben, nunca bajan**: un valor mayor puesto a
mano se respeta, y no hace falta `STACK_CAPACITY_ENSURE=false`.

**PHP-FPM.** No edites `zz-pool.conf`: es del repositorio. PHP-FPM lee `php-fpm.d/*.conf` en orden
alfabético y gana lo último, así que basta un archivo propio que ordene después. Se crea
`docker/php-fpm/zzz-server.conf` en la carpeta del proyecto:

```ini
; Ajuste propio de este servidor. Se lee despues de zz-pool.conf.
[www]
pm.max_children = 32
```

Se monta en `docker-compose.yml`, en los `volumes` de `fpm_1`, debajo de la línea de
`zz-pool.conf`:

```yaml
            - ./docker/php-fpm/zzz-server.conf:/usr/local/etc/php-fpm.d/zzz-server.conf:ro
```

Y se recrea PHP-FPM en una hora tranquila (unos segundos sin PHP). nginx se reinicia después
porque fija la IP de PHP-FPM al arrancar:

```bash
docker compose config >/dev/null && echo compose-ok
docker compose up -d --no-deps fpm_1 && docker restart nginx_…
docker exec fpm_… php-fpm -tt 2>&1 | grep -E 'max_children|slowlog'
```

- El archivo tiene que existir **antes** de recrear: si falta, Docker crea un directorio en su
  lugar y PHP-FPM no arranca.
- Un worker ocupa entre 60 y 150 MB (`docker top fpm_… -o pid,rss,cmd`, columna RSS en KB). Los
  workers por ese tamaño, más el buffer pool de MariaDB, más unos GB para el sistema, tienen que
  caber en la RAM.
- La actualización no toca el archivo ni su línea del compose. Comprueba que PHP-FPM corra con
  **al menos** los workers del repositorio y escribe el valor real:
  `✓ PHP-FPM: pm.max_children = 32 (ajuste propio del servidor; el repo pide 15 …)`. Solo avisa si
  corre con menos: `⚠️ PHP-FPM corre con pm.max_children = 8, menos que los 15 del repo`.

**MariaDB.** En `docker/mariadb/my.cnf`, **arriba** del bloque `# >>> pro8-stack` (ese bloque se
regenera en cada actualización):

```ini
innodb_buffer_pool_size = 12G
innodb_flush_method     = O_DIRECT
table_open_cache        = 20000
```

Como referencia, 12 GB en un servidor de 32 GB que corre todo el stack. Se aplica al recrear
MariaDB (`docker compose up -d --no-deps mariadb_1`, 10-20 s de corte). Una clave que también está
en el bloque, como `table_open_cache`, sale de él en la siguiente actualización al ver arriba un
valor mayor; hasta entonces gana la del bloque, que va al final.

:::warning Estos ajustes no viajan en una mudanza
`docker/` y `docker-compose.yml` están fuera del repositorio y la
[mudanza a otro servidor](../../multi-empresa/panel-admin/06-Backup.md#mudanza-a-otro-servidor) no
los copia: trae las bases, los archivos y la configuración de la aplicación, y la infraestructura
del servidor nuevo la crea su instalador con los valores de fábrica (15 workers, buffer pool de
2 GB). Después de una mudanza, o de reinstalar, hay que **repetir esta sección en el servidor
nuevo**, dimensionada para su RAM. Antes de apagar el viejo, guarda su `docker/mariadb/my.cnf`,
su `docker/php-fpm/zzz-*.conf` y su `docker-compose.yml` como referencia.
:::

### Leer los logs

```bash
# p95 del tiempo de respuesta de las últimas 20 000 peticiones (último campo = $request_time)
tail -n 20000 storage/logs/nginx-access.log | awk '{print $NF}' | sort -n \
  | awk '{a[NR]=$1} END {i=int(NR*0.95); if (i<1) i=1; if (NR) print "p95:", a[i], "s en", NR, "peticiones"}'

# Lo mismo, solo para una pantalla (por ejemplo, el dashboard)
grep '"GET /dashboard' storage/logs/nginx-access.log | awk '{print $NF}' | sort -n \
  | awk '{a[NR]=$1} END {i=int(NR*0.95); if (i<1) i=1; if (NR) print "p95:", a[i], "s en", NR, "peticiones"}'

# Las 20 peticiones más lentas
awk '{print $NF, $0}' storage/logs/nginx-access.log | sort -rn | head -20

# Consultas lentas de MariaDB (la contraseña se lee dentro del contenedor)
docker exec mariadb_… sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" -e "
  SELECT start_time, query_time, rows_examined, db, LEFT(sql_text, 200) AS consulta
  FROM mysql.slow_log ORDER BY query_time DESC LIMIT 20"'
```

**De qué empresa y cómo (desde 2026-10-12).** Cada línea de `laravel-FECHA.log` y de los canales
de texto (`facturalo`, `emails`, `offline_sync`, `restaurant_realtime`) termina con su origen, que
añade `App\Logging\AddLogOrigin`:

```text
[2026-10-12 18:03:04] production.WARNING: … {"request_id":"01M4…"} {"_origin":{"tenant":"garfacat.localhost","via":"POST /api/documents","user":"api:1","ip":"…"}}
```

`tenant` es el dominio en una petición y el `uuid` del website en un comando o un job (en el
dominio del panel no hay); `via` es `MÉTODO /ruta` sin query string, `artisan <comando>` o
`job <Clase>`. Para ver los errores de una empresa:
`grep '"tenant":"garfacat.localhost"' storage/logs/laravel-$(date +%F).log`. El visor `/logs` del
panel lo muestra en columnas y filtra por empresa. Las líneas anteriores no lo llevan.

:::warning Léelos antes del lunes
`logs:prune` recorta cada lunes el log de acceso y el slowlog de PHP-FPM a sus últimos 5 MB
(cuando pasan de 20 MB) y vacía `mysql.slow_log`. Para medir una semana entera, guarda lo que
necesites antes. El log de acceso incluye las URL con sus parámetros: trátalo como dato
interno.
:::

### Monitor externo y evidencia antes de reiniciar

- **`GET /health`** responde `200` si la base de datos contesta y `503` si no; en el cuerpo dice
  además si el scheduler sigue vivo. Lo vigila UptimeRobot cada 5 minutos y avisa por Telegram:
  [Monitoreo de disponibilidad](./monitoreo-uptime.md).
- **Si el servidor se satura, antes de reiniciar**, guarda la evidencia: es lo único que dice
  qué petición o qué consulta lo provocó, y un reinicio la borra. Solo lee, tarda unos segundos
  y se puede repetir:

  ```bash
  sudo bash scripts/prod-evidencia.sh
  ```

  Deja un archivo en `/var/log/pro8-evidencia/<fecha>.txt` (permisos `0600`, porque el
  processlist puede llevar datos de clientes) con la carga, `top`, el `SHOW FULL PROCESSLIST` y
  los hilos de MariaDB, `docker stats --no-stream`, la memoria, el OOM killer y las últimas
  líneas de Laravel, del log de acceso y del slowlog de PHP-FPM. El prefijo de los contenedores
  se detecta solo; `--prefix`, `--dir` y `--out` lo cambian.

## Registro de seguridad

Quién entró, desde dónde, cómo y qué cambió. Cada evento queda en tres sitios:
- una fila en `security_events` (BD system);
- una línea JSON en `storage/security-log/security-AAAA-MM-DD.log`;
- para las peticiones, una línea en el log `pro8sec` de nginx, en el host, fuera del proyecto.

Diseño completo: `pro-8/docs/04-arquitectura/registro-de-eventos-de-seguridad.md`. En un incidente:
`pro-8/docs/09-operacion/incidente-de-seguridad.md`.

```bash
# ¿Se está registrando? (el último evento debe ser reciente si hubo actividad)
docker exec mariadb_nt-suite_pro sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" -e "SELECT MAX(occurred_at), COUNT(*) FROM <bd_system>.security_events"'
ls -la storage/security-log/                     # el archivo del día, de www-data

# ¿La IP es la real? (detrás del proxy; nunca la subred de Docker)
grep -B1 '^TRUSTED_PROXIES' .env                 # con la marca «# pro8-sec» la escribe la actualización
docker exec nginx_nt-suite_pro nginx -T | grep -E 'set_real_ip_from|real_ip_recursive|REALIP_REMOTE_ADDR'
docker exec nginx_nt-suite_pro tail -3 /var/log/pro8/nginx/pro8sec.log

# ¿Alguien tocó el registro? (sin la copia de fuera dice «SIN ANCLA»)
docker exec -u www-data fpm_nt-suite_pro php artisan security:verify --from=$(date +%F)
```

**Avisos.** Van por Telegram y, si falla, por correo con el SMTP del panel. Se encienden en `.env`:
- `SECURITY_ALERT_TELEGRAM_TOKEN`
- `SECURITY_ALERT_TELEGRAM_CHAT_ID`
- `SECURITY_ALERT_EMAIL`

Después corre `config:cache` y `queue:restart`. Avisan de:
- login correcto después de fallos y fallos repetidos;
- uso y emisión del Acceso Maestro;
- cambio de nombre, RUC o logo de la empresa o de un establecimiento;
- un usuario nuevo admin y cambios de permisos;
- subidas peligrosas;
- clientes borrados;
- fallos del propio registro.

Topes: 20 por tenant y 60 por instalación cada 15 minutos.

:::warning Comandos artisan como `www-data`
`docker exec` entra como root. Los comandos que escriben en `storage/` (`security:evidence`, `logs:prune`) se
corren con `docker exec -u www-data`. El registro de seguridad ya se protege solo: escribe con los permisos
del dueño de la carpeta.
:::

## Servicios del host (fuera de Docker)

Estos **no** pueden vivir en el contenedor: `restic` está instalado en el host, el volcado
necesita `docker exec` a MariaDB, y la actualización reinicia los propios contenedores PHP —
un proceso que viviera dentro moriría a mitad.

| Servicio | Qué hace | Frecuencia | Cómo verificar que está vivo |
|---|---|---|---|
| `nt-suite-runner.service` / `.timer` | Recoge las órdenes que deja el panel (`/auto-update`, `/backup`) y las ejecuta | cada minuto | `systemctl status nt-suite-runner.timer` — debe decir `active (waiting)` y traer hora en `Trigger:` |
| Latido del ejecutor (`storage/app/system/host-status.json`) | En cada pasada, el ejecutor anota la hora, las versiones de rclone y restic y el disco libre. El panel de copias lo usa para su lista de revisión | cada minuto (no se escribe mientras ejecuta una orden) | `cat storage/app/system/host-status.json` — `checked_at` de hace menos de 3 min, o una orden en curso |
| rclone en el host | Lo usan **todas** las copias en modo archivos, también las de un disco del propio servidor. Desde 2026-09-27 la actualización lo instala si falta (`ensure_backup_tools`, con apt) | — | `rclone version \| head -1` |
| ~~`logrotate` de `storage/logs/*.log`~~ | **Ya no hace falta.** Lo sustituye `logs:prune` dentro del scheduler (tabla de arriba): viaja con el código, funciona igual en on-prem y corre donde los permisos de `storage/logs` son los correctos, que es dentro del contenedor | — | — |
| `logrotate` del log `pro8sec` de nginx (`/etc/logrotate.d/pro8-<prefijo>-nginx`) | Rota `/var/log/pro8/<prefijo>/nginx/pro8sec.log`, el log de seguridad de nginx (IP real, sin tokens): diario, 90 copias, comprimidas, con `copytruncate`. Lo instala la actualización si hay logrotate; avisa si nada lo ejecuta (sin cron ni `logrotate.timer`, como en WSL) | diario | `logrotate -d /etc/logrotate.d/pro8-<prefijo>-nginx`; `systemctl is-active logrotate.timer` o cron activo |
| `pro8-security-watch.timer` (solo si se instaló [`security-install.sh`](./seguridad-del-servidor.md)) | Vigilante: avisa por Telegram de un `.php` nuevo en `storage/` o `public/`, de código cambiado fuera de una actualización (por ctime, que no se falsifica) y de cada login SSH aceptado | cada 5 min | `systemctl list-timers 'pro8-*'`; `journalctl -u pro8-security-watch -n 20`; prueba: `touch storage/app/prueba-vigilante.php` → aviso en ≤ 5 min (y bórralo) |
| `pro8-seclog-collect.timer` (ídem) | Junta el registro de seguridad de la app, el log `pro8sec` de nginx y el journal de ssh/sudo/ejecutor en trozos inmutables en `/var/log/pro8-sec/outbox/` (con `MANIFEST` encadenado). Escribe un trozo en cada pasada, aunque no haya nada nuevo: es su latido | cada 5 min | `sudo ls -lt /var/log/pro8-sec/outbox \| head -3` (uno nuevo cada 5 min); `sudo tail -n 2 /var/log/pro8-sec/outbox/MANIFEST` |
| `pro8-seclog-pull@<alias>.timer` (**en la máquina recolectora**, no en el servidor) | Recoge los trozos por SSH de solo lectura, comprueba sha256, huecos y cadena, y avisa si un servidor deja de mandar | cada 5 min | `sudo bash scripts/seclog-pull-install.sh --status`; `journalctl -u pro8-seclog-pull@<alias> -n 20` |
| `docker system prune` | Libera las capas huérfanas que deja cada despliegue (suelen ser la causa real de quedarse sin inodes) | semanal | `docker system df` |

### Instalar el runner del host

Hay un instalador; no escribas las unidades a mano. Desde la carpeta del proyecto —sea
cual sea— detecta solo la ruta y el prefijo de los contenedores, y crea
`nt-suite-runner.service` y `nt-suite-runner.timer`:

```bash
sudo bash scripts/host-runner-install.sh
```

:::note No le indiques la ruta ni el prefijo
Los deduce: la carpeta, de dónde está el propio script; el prefijo, del primer contenedor
`fpm_*` que encuentre corriendo. Pasarlos a mano es la fuente de error más común —se
escribe el dominio con puntos donde van guiones bajos—. El panel muestra el comando con
la ruta real de tu instalación en el aviso y en su ayuda lateral.
:::

El script toma un `flock`, así que dos disparos solapados no ejecutan dos veces.

:::danger Instalar no es lo mismo que estar corriendo
El instalador puede terminar sin errores y el temporizador quedarse **caído**. Si eso
pasa, las órdenes del panel se acumulan en «En cola» y nada lo explica: el panel las
encargó y nadie las recoge. Comprueba **siempre** las dos cosas:

```bash
sudo bash scripts/host-runner-install.sh --status
systemctl status nt-suite-runner.timer
```

Tiene que decir `Active: active (waiting)` y una hora en `Trigger:`.
:::

#### `Failed to queue unit startup job: Unit docker.service not found`

El temporizador arranca y muere en el acto. Ocurre cuando **Docker no es un servicio de
systemd**: Docker Desktop con integración WSL, docker rootless (es una unidad de
usuario, no del sistema) o un `DOCKER_HOST` remoto.

Las versiones anteriores del instalador escribían `Requires=docker.service`, que es una
dependencia *dura*: si esa unidad no existe, systemd se niega a encolar el trabajo y
tumba el temporizador entero. Reinstalar lo arregla — ahora comprueba si
`docker.service` existe de verdad y solo lo referencia entonces, dejando la verificación
de que Docker responde al propio script, que da un error legible.

```bash
sudo bash scripts/host-runner-install.sh
```

**Desde 2026-08-31 esto se arregla solo al actualizar.** `prod-update.sh` ejecuta
`host-runner-install.sh --refresh` como último paso, que reescribe la unidad **solo si ya
estaba instalada** y sale sin error si no lo está o si falta permiso. Así un arreglo en la
plantilla llega a todos los servidores con el despliegue, en vez de tener que ir máquina
por máquina. La actualización **no** instala el ejecutor por su cuenta: montar un servicio
del sistema es decisión de quien administra el servidor.

## Copias de seguridad

La programación se edita desde `/backup` en el panel; las **credenciales del destino** viven
en el servidor y nunca en la aplicación.

### Dos modos

| | **Archivos normales** (`plain`) | **Cifrado** (`restic`) |
|---|---|---|
| ¿Se ven en el Drive? | **Sí**: carpetas por fecha, descargas un `.sql.gz` y ya | No: hace falta `restic` y la contraseña |
| Espacio | Cada copia ocupa entera (los volcados van con `gzip`) | Muchas copias apenas cuestan más que una |
| Retención | Borra carpetas con más de `KEEP_DAYS` días | `restic forget --keep-*` |
| Si el destino se compromete | Los datos son legibles | Los datos no se pueden leer |

**`plain` es el modo por defecto** y es lo razonable cuando el Drive es tuyo y quieres poder
entrar y descargarte un volcado sin herramientas.

Un dato medido, para dimensionar: una base de **567 MB en disco baja a 15 MB** comprimida
(ratio ~37×). Un servidor con 16 GB de bases cabe en unos **450 MB por copia completa**, así
que 30 días de copias diarias son ~14 GB.

### Destinos y trabajos

Se gestionan **desde el panel**, en `/backup`, con el mismo modelo que Dokploy:

- **Destinos**: el catálogo de sitios donde dejar copias (Google Drive, S3/B2/R2, SFTP, disco
  montado). Se crean una vez y los comparten todos los trabajos. La carpeta de un disco montado
  tiene que ser **absoluta** y estar fuera del proyecto (por ejemplo `/var/backups/copias`,
  creada con `sudo install -d -m 700 /var/backups/copias`): una ruta relativa acababa dentro de
  la carpeta del sistema, y el panel ya no la acepta. Sus credenciales se guardan
  **cifradas** con la `APP_KEY`, y hay un botón **Probar** que escribe un archivo y lo lee de
  vuelta: comprobar solo que la carpeta existe dejaría pasar un token de solo lectura, que
  fallaría en la primera copia real.
- **Trabajos**: N tareas independientes, cada una con su destino, alcance (todo / bases /
  archivos / una base concreta), horario, carpeta y retención. Se activan por separado y se
  pueden lanzar a mano sin tocar su horario.
  La carpeta de cada trabajo se fija al crearlo: renombrarlo no la mueve. Si esa carpeta
  desaparece (se movió o renombró en el servidor, cambió la carpeta del destino o se desmontó
  el disco) y ya tenía copias, la copia **se detiene** en vez de empezar de cero en una
  carpeta vacía. Se arregla corrigiendo el destino o, si se borraron a propósito, con
  «Empezar de cero» en «Copias guardadas».

Así se pueden tener a la vez «bases cada 6 h al Drive» y «todo completo, semanal, a otro
proveedor», que es lo que una sola programación no permitía.

:::tip Un destino que el panel no deba conocer
Quien administre el panel puede usar las credenciales guardadas ahí. Para un destino que deba
quedar fuera de su alcance, defínelo en el servidor con `scripts/backup-setup.sh`: el panel lo
lista como *solo lectura* y nunca ve sus claves.
:::

### Configurarlo desde el servidor

```bash
sudo bash scripts/backup-setup.sh          # asistente: pregunta el modo y guía Drive
sudo bash scripts/backup-setup.sh --check  # comprobar lo ya configurado
```

Como el servidor no tiene navegador, la autorización de Drive se hace en tu ordenador
(`rclone authorize "drive"`) y se pega el token en el asistente. Responde **`n`** a «usar el
navegador para autenticar»: es lo que corresponde en una máquina sin escritorio.

El perfil queda en `/etc/nt-suite/backup.d/<perfil>.env` con permisos `600` de root, y junto a
él un `.info` con permisos `644` que contiene **solo lo que no es secreto** (modo y destino).
El panel lee ese `.info` para saber cómo tratar el destino; el `.env` con las claves no lo
puede leer, porque corre como `www-data`.

```bash
# /etc/nt-suite/backup.d/gdrive.env   (600, root)
BACKUP_MODE=plain
REMOTE_PATH=gdrive:backup/mi-servidor
```

:::note Ya no lleva `KEEP_DAYS`
La retención vive **solo en el trabajo**, y se cuenta en copias, no en días. Tenerla en los
dos sitios obligaba a rellenar dos campos «Conservar» sin que se supiera cuál mandaba.
:::

:::warning El .env del servidor viaja en la copia
Se respalda a propósito: de su `APP_KEY` derivan las contraseñas de base de datos de cada
tenant, así que sin él los volcados no bastan para recuperar el acceso. Pero eso significa
que, en modo `plain`, **cualquiera que entre a esa cuenta de Drive tiene las claves de la
instalación y los datos fiscales de todos los clientes**. Protege esa cuenta con verificación
en dos pasos y no la compartas.
:::

### Cómo queda organizado en el destino (modo `plain`)

```
backup/mi-servidor/          <- carpeta base del destino
  copia-diaria/              <- una carpeta POR TRABAJO: es lo que los aísla
    2026-08-31_020000/       <- una carpeta POR EJECUCIÓN, con hora
      db/*.sql.gz            <- un volcado por empresa
      config/                <- .env, docker-compose.yml, supervisor.conf
      COMO-RESTAURAR.txt
    2026-08-31_060000/       <- copiar varias veces al día ya no se pisa
    files/                   <- espejo, sólo sube lo que cambió
    files-versiones/         <- lo que se borró o cambió, por ejecución
```

Cada trabajo tiene **su propia carpeta**, así dos trabajos sobre el mismo destino nunca se
sobrescriben ni se borran la retención entre ellos. Y cada ejecución tiene la suya, de modo
que copiar varias veces al día conserva todas.

`files/` se sincroniza, no se duplica: los XML firmados y los CDR ya subidos no se vuelven a
transferir. Restaurar un cliente es descargar su `.sql.gz` y su carpeta de `files/`.

Verificación:

```bash
# Estado del destino, sea cual sea el modo
sudo bash scripts/backup-setup.sh --check

# Modo archivos normales
rclone lsf gdrive:backup/mi-servidor --dirs-only          # trabajos
rclone lsf gdrive:backup/mi-servidor/copia-diaria --dirs-only | tail -5
rclone size gdrive:backup/mi-servidor

# Modo cifrado
restic snapshots --tag db | tail -5
restic check                      # integridad, semanal
restic stats --mode raw-data      # lo que ocupa de verdad, ya deduplicado
```

## Rendimiento por pantalla (qué optimizar)

En el panel: **Información → Rendimiento**. Dice qué pantallas consumen el
servidor, sin entrar por SSH:
- la parte del tiempo total que se lleva cada una (**peso**);
- cuántas pasan de 1 s;
- cuántas consultas a la base hace cada apertura y qué parte del tiempo espera a MariaDB;
- la memoria y los errores 5xx;
- al expandir la fila, a qué cliente le pesa.

La pestaña **Consultas lentas de la base** (solo el administrador maestro) agrupa
`mysql.slow_log` por consulta, con cada valor cambiado por `?`.

- **Qué se guarda:** solo el patrón de la ruta (`documents/records/{id}`). No se guardan IP, URL
  ni parámetros.
- **Cuándo se escribe:** en `terminate()`, con la respuesta ya enviada, y cuesta unos 0,01 ms
  por petición.
- **Cuándo se suma:** `requests:flush` lo suma cada 10 minutos. Si la tarjeta dice «Datos
  hasta» hace más de 20 minutos, revisa esa tarea.

:::tip Primero la tarjeta, después los logs
La tarjeta dice **dónde** mirar; los logs de [Leer los logs](#leer-los-logs) dicen **por qué** y
**cuándo** (la URL, la hora exacta, la traza de PHP, la consulta). Prioriza por **peso**, no por
el máximo: una pantalla de 300 ms abierta 20 000 veces cuesta más que un informe de 30 s que se
abre una vez al mes.
:::

### Cómo leer «Consultas lentas de la base»

- **«Filas leídas» muy por encima de lo que devuelve la consulta** (una búsqueda por un solo
  código que lee cien mil filas) es un índice que falta. Así se encontró que imprimir una nota de
  venta recorría la tabla entera: se buscaba por `external_id` y solo `documents` e `income` tenían
  índice. Desde 2026-11-19 lo tienen todas las tablas que se buscan por esa columna.
- **Un bloque de `SELECT … FROM tabla` sin `WHERE`, de madrugada, en todas las empresas a la vez y
  con «filas leídas» igual al tamaño de la tabla** es la copia de seguridad leyendo cada tabla. Es
  lo esperado; no hay nada que optimizar ahí.
- **`information_schema.TABLES`** es el propio panel midiendo el tamaño de las bases.

## Imágenes: optimizar las que ya estaban guardadas

Toda imagen que se sube se guarda reducida (1600 px en el lado mayor, recodificada). Las que se
subieron antes del 2026-11-19 quedaron como llegaron, y una foto de varios MB se sigue descargando
entera cada vez que se muestra. `images:optimize` les aplica lo mismo, **sin cambiar el nombre ni
el formato de ningún archivo** (no toca la base de datos).

No es una tarea programada: se corre a mano, una vez por servidor.

```bash
# 1. Cuánto se ahorraría (no escribe nada)
docker exec <fpm> php artisan images:optimize --dry-run

# 2. Aplicarlo, guardando los originales en una carpeta que no se sirve por web
docker exec <fpm> php artisan images:optimize --backup=/var/www/html/storage/app/respaldo-imagenes
```

- Por defecto recorre `uploads/items` y `uploads/promotions`. Otra carpeta: `--dir=categories`
  (se puede repetir).
- Solo mira las imágenes de más de 300 KB (`--min-kb=`) y solo reemplaza si quedan al menos un
  10 % más livianas. Una segunda pasada no cambia nada.
- `--limit=500` reemplaza como mucho ese número de imágenes por corrida.
- `-v` lista cada archivo con su peso antes y después.
- Recodificar pierde algo de calidad y **no se puede deshacer** sin el respaldo: la primera vez,
  siempre con `--backup`. Cuando se haya comprobado que el catálogo se ve bien, el respaldo se borra.
- Lo que no se pudo procesar queda en el log con la etiqueta `[IMAGENES]`.

## Consumo por tenant (para revisar planes)

```bash
docker exec fpm_nt-suite_pro sh -c "cd /var/www/html && CACHE_DRIVER=file php artisan tenants:usage --days=30"
```

También en el panel: **Información → Consumo por tenant**.

:::info Qué se mide y qué no
No hay aislamiento por tenant: todos comparten los mismos procesos PHP y la misma
instancia de MariaDB, así que el sistema operativo ve procesos, no clientes. «Cuánta RAM
usa el tenant X» **no tiene respuesta directa**.

Lo que sí se puede es **atribuir**: un middleware mide cada petición —en `terminate()`, con
la respuesta ya enviada, para no añadir latencia— y la suma al tenant que la provocó. Eso,
cruzado con el tamaño exacto de su base de datos (`information_schema`) y sus archivos en
disco, da un **índice de consumo** comparable entre clientes.
:::

El informe también dice **por qué** pesa cada uno (proceso, tráfico, base de datos o
archivos) y en qué proporción. No es lo mismo un cliente que consume por tráfico —muchos
usuarios trabajando— que uno que solo acumula datos: la conversación sobre su plan es
distinta, y esa columna es la que la orienta.

## Configurar el destino de las copias

Hay un asistente que instala `restic` y `rclone`, guía la autorización de Google Drive,
crea el perfil con permisos correctos e inicializa el repositorio:

```bash
sudo bash scripts/backup-setup.sh                 # asistente (Google Drive)
sudo bash scripts/backup-setup.sh --check         # comprobar lo ya configurado
```

Como el servidor no tiene navegador, la autorización de Drive se hace en tu ordenador
(`rclone authorize "drive"`) y se pega el token en el asistente. Éste responde `n` a
«usar el navegador para autenticar», que es lo que corresponde en una máquina sin escritorio.

## Restaurar en otro servidor

Cada copia lleva dentro un `COMO-RESTAURAR.txt` con sus propias instrucciones, para no tener
que buscar documentación el día peor.

```bash
# 1. Ver qué copias hay (una carpeta por ejecución)
rclone lsf gdrive:backup/mi-servidor/copia-diaria --dirs-only

# 2. Descargar una ejecución concreta, más los archivos
rclone copy gdrive:backup/mi-servidor/copia-diaria/2026-08-31_020000 ./restore
rclone copy gdrive:backup/mi-servidor/copia-diaria/files ./restore/files

# 3. Ver qué haría, sin tocar nada
bash scripts/backup-restore.sh --from ./restore --dry-run

# 4. Restaurar
bash scripts/backup-restore.sh --from ./restore
```

:::note El prefijo de los contenedores se detecta solo
Ya no hay que pasar `--prefix`: los scripts lo deducen del primer contenedor
`fpm_*` que encuentren. Si restauras donde todavía no corren, indícalo con
`--container-prefix <nombre>`.
:::

:::danger El error que más se comete al restaurar
De la `APP_KEY` del `.env` derivan las contraseñas de base de datos de **cada tenant**. Si se
instala el sistema nuevo y se deja su `APP_KEY` recién generada, los volcados se importan bien
pero el sistema **no puede abrir ninguna base de tenant**: da «Access denied» y parece que el
backup estaba mal. No lo estaba.

El script comprueba la `APP_KEY` antes de tocar nada y se niega a seguir si no coincide,
ofreciendo las dos salidas: usar el `.env` de la copia, o conservar la clave del servidor y
ejecutar después `php artisan tenancy:key:update`.
:::

El script además verifica cada `.sql.gz` con `gzip -t` **antes** de empezar: un volcado
truncado se detecta ahí y no a mitad de la importación.

**Verificado** en una restauración real: 329 tablas, mismos recuentos de documentos, ítems,
personas y usuarios, y `CHECKSUM TABLE` idéntico entre origen y destino.

:::info Qué queda fuera de la copia, y por qué
Solo los PDF y las bandejas de descarga, porque el sistema los regenera. **Las bases de
datos van completas**: ninguna tabla, ninguna fila y ninguna columna se omiten, de modo que
la comparación por `CHECKSUM TABLE` de arriba sigue siendo posible.
:::

## Telescope: la tabla que se come el disco

`telescope_entries` guarda una fila por petición, consulta, evento y acceso a caché. Sin
frenarla llega a cifras que sorprenden: en una instalación medida ocupaba **40,5 GB de
fichero conteniendo 169 MB de datos**, y generaba **3.477 filas por minuto** (≈5 millones al
día).

El desglose explica dónde está el ruido:

| Tipo de entrada | Filas en 41 min |
|---|---|
| `cache` | 72.089 |
| `event` | 63.042 |
| `query` | 5.167 |

**El 95 % es caché y eventos**, que no sirven para diagnosticar nada. Ningún código de
negocio consulta esas tablas.

### Cómo dejarla pequeña

**1 · Vaciarla.** Devuelve el espacio al instante, siempre que `innodb_file_per_table` esté
activo (lo está por defecto). Una clave foránea obliga a desactivar la comprobación un
momento:

```bash
docker exec mariadb_<prefijo> sh -c 'mysql -uroot -p"$MYSQL_ROOT_PASSWORD" -e "
SET FOREIGN_KEY_CHECKS=0;
TRUNCATE TABLE <base>.telescope_entries_tags;
TRUNCATE TABLE <base>.telescope_entries;
SET FOREIGN_KEY_CHECKS=1;"'
```

**2 · Callar los vigilantes ruidosos**, en el `.env`. No hace falta publicar la
configuración: el paquete lee una variable por vigilante.

```bash
TELESCOPE_CACHE_WATCHER=false
TELESCOPE_EVENT_WATCHER=false
```

Se conserva lo útil: excepciones, consultas, peticiones, correos, trabajos y comandos.

**3 · Podar más a menudo.** `telescope:prune --hours=12` cada 6 horas, no 48 h una vez al día.
Ya está en `app/Console/Kernel.php`.

:::danger Podar NO devuelve el espacio al disco
InnoDB no entrega al sistema de ficheros las páginas que libera un `DELETE`: quedan
reutilizables dentro de la tabla, pero el `.ibd` **solo crece**. Por eso una poda de 29
millones de filas dejó el fichero igual de grande, y hubo que vaciar la tabla.

Si algún día hay que recuperar espacio conservando el contenido, es `OPTIMIZE TABLE`, que
bloquea la tabla mientras reconstruye el fichero.
:::

:::note En producción, valora apagarlo del todo
`.env.example` trae `TELESCOPE_ENABLED=false`. Telescope es una herramienta de desarrollo; en
un servidor con tráfico real su coste es constante y su uso, ocasional.
:::

## El histórico de recursos: cuánto ocupa y cómo se limpia

Es la otra tabla que crece sola, pero **no tiene nada que ver con Telescope en escala**:

| | `history_resources` | `telescope_entries` sin frenar |
|---|---|---|
| Por fila | 154 bytes | ~600 bytes |
| Al día | ~168 muestras | ~5.000.000 filas |
| **Con la retención puesta** | **~2 MB (90 días)** | 40.960 MB |

Una muestra cada ~4 minutos, y **una sola fila por muestra pase lo que pase**: no crece con el
número de clientes, así que 2 MB son 2 MB con 5 tenants o con 55.

### Se poda sola, igual que Telescope

```bash
# Semanal, desde app/Console/Kernel.php
php artisan history:prune --days=90
```

90 días es el defecto porque es **el rango más largo que la pantalla permite consultar**:
guardar más es guardar lo que no se puede mirar. Se ajusta sin tocar código:

```bash
# .env
HISTORY_KEEP_DAYS=30
```

### Limpiarlo desde el panel

**Información → Almacenamiento → pestaña Mantenimiento**. Lista las tablas de diagnóstico con
su tamaño y filas reales, y ofrece las dos operaciones:

- **Podar** — borra las filas más antiguas del plazo que elijas. Pide confirmación.
- **Vaciar del todo** — recrea el fichero. Pide **escribir `VACIAR`**, porque se pierde todo
  el histórico y no se deshace.

Solo el administrador maestro puede usarlo: no basta con tener el módulo `information`
marcado, que es una casilla que un reseller puede activar desde su panel.

:::note Por qué dos botones y no uno
Podar y vaciar no son lo mismo, y ofrecer solo uno deja sin salida en la mitad de los casos.
Medido en esta instalación: podar 11.185 filas liberó **0 bytes** en el disco (InnoDB conserva
el fichero y reutiliza el hueco); vaciar Telescope liberó **13,59 MB** al instante.

El panel avisa cuando el hueco interno ya supera a los datos: ahí podar no va a devolver nada.
:::

### O a mano

```bash
docker exec fpm_<prefijo> php artisan history:prune --days=30
```

Cualquier valor sirve; `--days=1` deja solo el último día. El borrado va **por lotes de 5.000
filas** para no bloquear la tabla mientras `status:server` intenta escribir la muestra de ese
minuto.

:::note Podar no reduce el fichero, y aquí da igual
Como con Telescope, InnoDB no devuelve al disco las páginas liberadas: el `.ibd` mantiene su
tamaño y reutiliza el hueco. En una tabla que se estabiliza en 2 MB eso no es un problema —
justamente por eso aquí basta con podar, y en Telescope hubo que vaciar.
:::

## Actualizar: cómo se autentica y por qué el script se protege

### Un solo `git pull`, y lo hace el script

`prod-update.sh` hace **su propio** `git pull`. Hacerlo antes a mano no adelanta nada: git
contacta con el remoto siempre, así que el token se acaba tecleando dos veces.

### Las credenciales son del usuario que EJECUTA, no del que instala

Intervienen tres usuarios distintos y es fácil confundirlos:

| Quién | Qué hace |
|---|---|
| Tu usuario | El `git pull` a mano, en la terminal |
| **`root`** | Ejecuta la actualización (la unidad systemd no lleva `User=`) |
| **`www-data`** | El «Ver qué va a entrar» del panel |

Que funcione al ejecutarlo tú **no significa** que funcione desde el panel. Y bajo systemd no
hay terminal, así que git no puede preguntar: o falla, o se cuelga esperando.

```bash
sudo git config --global credential.helper store
sudo sh -c 'printf "https://%s:%s@gitlab.com\n" USUARIO TOKEN > /root/.git-credentials'
sudo chmod 600 /root/.git-credentials
```

:::warning Usa un Deploy Token, no tu token personal
*Settings → Repository → Deploy tokens*, permiso `read_repository`. Es de solo lectura, está
atado a ese proyecto y se revoca sin tocar tu cuenta. Si el servidor se ve comprometido, con
él no se puede empujar ni acceder a otros repositorios.
:::

Comprobar que ya no pide nada:

```bash
sudo GIT_TERMINAL_PROMPT=0 git -C /ruta/del/proyecto ls-remote origin
```

El script hace esa misma comprobación **antes** del respaldo: si faltan credenciales, avisa y
para, en vez de descubrirlo después de volcar toda la base.

### Por qué todo el script vive dentro de `main()`

Bash lee un script **por posición de byte a medida que lo ejecuta**. Como el script hace
`git pull` sobre el repositorio donde él mismo vive, se reescribe en marcha: todo lo posterior
se lee de un fichero que ya cambió debajo, y muere con `unexpected EOF` **después** del
respaldo y **antes** de migrar.

La solución es el idioma clásico de bash:

```bash
main() {
    ...todo el cuerpo...
}

main "$@"
exit $?
```

Dentro de una función, bash analiza el cuerpo entero antes de ejecutar nada.

:::danger El `exit $?` no es adorno
Sin él, bash sigue leyendo tras la llamada, choca con la cola del fichero nuevo y **termina
con código 2 aunque el trabajo haya salido bien** — y el panel lo marca como actualización
fallida. Medido: sin `exit`, código 2; con `exit`, código 0.
:::

Afecta a los scripts **versionados dentro del repositorio que actualizan**:
`prod-update.sh`, `local-update.sh` y `onprem-update.sh`. Los instaladores del manual se
descargan aparte, así que el `git pull` no los toca.

Además, si el `pull` trae una versión nueva del propio script o de
`scripts/lib/update-common.sh` (lo compartido, que el script carga en memoria antes de
descargar), se relanza con ella una sola vez, sin repetir la descarga ni el respaldo previo,
para que un arreglo del proceso de actualización surta efecto en **esa** actualización y no en
la siguiente. En la salida se lee «Continuando con la version nueva» y se repiten la cabecera
y los pasos previos a la descarga; en el panel, la barra de progreso vuelve un momento al
paso 1. Es lo esperado. Si lo que trajo el `pull` tiene un error de sintaxis no se relanza:
avisa con ⚠️ y la actualización termina con la versión anterior.

## Qué NO está automatizado (y debería revisarse a mano)

- **La restauración.** Un backup sin restauración probada no es un backup. Una vez al mes:
  restaurar un tenant en un entorno aparte y abrirlo.
- **`APP_DEBUG` y `DEBUGBAR_ENABLED`.** Con Debugbar activo se escribe un archivo JSON por
  cada petición en `storage/debugbar/`, para siempre. Suele agotar los inodes antes que
  cualquier otra cosa. En producción ambos deben estar en `false`.
- **Aplicar el ajuste de MariaDB.** La actualización lo deja listo pero no reinicia la base: hay
  que recrearla en una ventana tranquila (ver [Capacidad y visibilidad del
  stack](#capacidad-y-visibilidad-del-stack)).
- **El monitor externo.** UptimeRobot y el aviso por Telegram se configuran una vez, a mano:
  [Monitoreo de disponibilidad](./monitoreo-uptime.md).
- **La memoria de intercambio (swap).** Sin swap, un pico de memoria termina en el OOM killer.
  Se crea una vez, como root (4 GB es un margen razonable):

  ```bash
  fallocate -l 4G /swapfile && chmod 600 /swapfile && mkswap /swapfile && swapon /swapfile
  echo '/swapfile none swap sw 0 0' >> /etc/fstab
  swapon --show
  ```
