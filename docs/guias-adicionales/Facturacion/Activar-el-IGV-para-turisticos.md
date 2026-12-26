# ¿Cómo activar el IGV reducido de la Ley 31556?

Las micro y pequeñas empresas de **restaurantes, hoteles y alojamientos turísticos** pagan una tasa de IGV reducida (Ley 31556, ampliada por la Ley 32219). SUNAT exige que esa actividad sea la principal y represente al menos el 70% de los ingresos, y que la empresa no esté vinculada a otras empresas o grupos económicos. Revisa los requisitos con tu contador antes de activarla.

## Activarla en el establecimiento

Ingresa al módulo de **Configuraciones y más** selecciona el submodulo de **Sucursales & Serie**. Seguido selecciona **Editar** en el establecimiento al que le corresponde la tasa reducida.

![Alt text](../img/Igv102.jpg)

Seguido aparecerá la siguiente ventana emergente y tendrá que activar la casilla de selección: **Sujeto al IGV - Ley 31556**.

![Alt text](../img/Igv103.jpg)

Con la casilla marcada, debajo se lee la tasa que llevan hoy los comprobantes y la del próximo cambio:

![Editar Sucursal con la casilla Sujeto al IGV - Ley 31556 marcada y el texto: Hoy los comprobantes llevan 10.5%. Desde el 1 de enero de 2027, 15%](../img/igv-31556-sucursal.png)

## Qué tasa aplica cada año

La tasa cambia cada año. El sistema aplica sola la que corresponde, sin que cambies nada. La empresa no la puede editar: la fija el administrador del sistema, por año, según lo que diga la ley. Hoy está así:

| Año | IGV | IPM | Tasa del comprobante |
|---|---|---|---|
| Hasta 2025 | 8% | 2% | **10%** |
| 2026 | 8% | 2.5% | **10.5%** |
| 2027 | 12% | 3% | **15%** |
| Desde 2028 | — | — | **18%** (la tasa general) |

Manda la **fecha de emisión** del comprobante, no el día en que lo registras: una boleta con fecha 31 de diciembre de 2026 sale al 10.5% aunque la hagas el 2 de enero, y una con fecha de 2027 sale al 15%.

:::tip En la app
Desde la versión **1.0.1+38**, la app cambia sola la tasa: manda la fecha del comprobante, con internet y sin internet.

Con una versión anterior, actualízala antes del **1 de enero de 2027**. Si un equipo no se actualizó a tiempo, el sistema igual guarda la boleta, la factura o la nota de venta con la tasa correcta y el mismo total, pero el ticket que imprimió ese equipo muestra el IGV anterior.
:::

## El aviso del cambio de tasa

Si alguna sucursal de tu empresa tiene la casilla marcada, el sistema te avisa unos días antes de cada cambio de tasa. Al entrar te sale una ventana como esta, y el aviso queda en la campana de arriba:

![Ventana al entrar: Desde el 1 de enero de 2027 el IGV de la Ley 31556 será 15%, con las tasas hasta el 31 de diciembre de 2026 y desde el 1 de enero de 2027](../img/igv-31556-aviso.png)

- Solo la ve el **administrador** de la empresa, no los vendedores.
- Sale una vez: con **Entendido** no vuelve a aparecer, pero sigue en la campana.
- El día del cambio te sale otra ventana para confirmarlo.
- No tienes que activar nada: el cambio es automático.
