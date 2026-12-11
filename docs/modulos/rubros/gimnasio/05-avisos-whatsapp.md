---
sidebar_position: 5
title: Avisos por WhatsApp
description: Avisar solos a los socios cuando su membresía está por vencer, con el WhatsApp conectado del negocio.
---

# Avisos por WhatsApp

El sistema puede escribir solo a cada socio cuando su membresía está por vencer. Sale por el **WhatsApp del negocio**. Entre a **Gimnasio › Avisos por WhatsApp**. Solo lo ve un **administrador**.

![Pantalla Avisos por WhatsApp con el interruptor, los días antes, el mensaje y el estado Conectado](img/avisos-1.png)

## 1. Conecte el WhatsApp del negocio

Los avisos salen por el número que usted vincula en **Configuración › WhatsApp**, con el mismo método que el [envío de comprobantes por WhatsApp](../../../guias-adicionales/Facturacion/Enviar-comprobantes-a-whatsApp.md).

En esta pantalla, debajo del mensaje, el estado dice:

- **Conectado**: ya puede enviar avisos.
- «Conecta el WhatsApp del negocio en Configuración › WhatsApp»: falta vincularlo. Mientras tanto no salen avisos.

## 2. Encienda los avisos

Los avisos vienen **apagados**. Configure:

| Campo | Qué hace |
|---|---|
| **Avisar vencimientos automáticamente** | El interruptor. Encendido, el sistema envía los avisos |
| **Días antes** | Cuántos días antes del vencimiento se avisa. De 1 a 15. Por defecto, 3 |
| **Mensaje** | El texto. Si lo deja vacío, usa el de siempre |

Pulse **Guardar**.

## El mensaje

El mensaje de siempre es:

```text
Hola {nombre}, tu membresía {plan} en {negocio} vence el {vence}. Renuévala para seguir entrenando sin interrupciones. ¡Te esperamos!
```

Puede usar estas palabras entre llaves; el sistema las cambia por los datos de cada socio:

| Palabra | Se cambia por |
|---|---|
| `{nombre}` | El nombre de pila del socio |
| `{plan}` | El plan, por ejemplo «Mensual» |
| `{vence}` | La fecha de vencimiento, como 15/01/2027 |
| `{negocio}` | El nombre de su negocio |

## Enviar prueba

**Enviar prueba** manda un aviso de ejemplo, con datos inventados, al celular que usted escriba. Sirve para ver cómo llega el mensaje y comprobar que el WhatsApp funciona.

1. Pulse **Enviar prueba**.
2. Escriba su **celular** de 9 dígitos.
3. Pulse **Enviar**.

El botón está deshabilitado si el WhatsApp no está conectado. Si hay un problema, el sistema dice el motivo.

## Cuándo se envían

- **Todos los días a las 09:00**, hora de Lima.
- A cada membresía se le avisa **una sola vez** por momento: una vez los **días antes** que usted indicó y una vez **el día que vence**. Nunca se repite el mismo aviso. Si el día que tocaba el aviso de los días antes el WhatsApp no estaba conectado, sale al día siguiente, mientras la membresía no haya vencido.
- **No se avisa** a quien ya renovó.
- Si el socio **no tiene celular válido**, se salta.
- Entre un mensaje y otro hay una pausa de 1,5 segundos, para que no parezca un envío masivo.

:::info Para soporte
La tarea es `tenancy:run gym:send-reminders`. Cómo comprobar que corre está en [Servicios operativos](../../../devs/operacion/servicios-operativos.md).
:::
