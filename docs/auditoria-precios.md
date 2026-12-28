# Paso 16 — auditoría de precios e histórico

Fecha local de revisión: **27/12/2026** (México). Alcance: 11 versiones del catálogo, precios públicos sin condicionamiento a crédito; no cotizaciones finales de distribuidores.

## Resultados de la segunda revisión del mismo día

| Versión | Año | Importe MXN | Modalidad | Evidencia |
|---|---:|---:|---|---|
| Chevrolet Aveo Hatchback LT Plus CVT | 2026 | $384,600 | Contado | [Tabla Chevrolet](https://www.chevrolet.com.mx/autos/auto-aveo-hatchback/precios-y-promociones) · [tabla incrustada](https://ppigmm.com.mx/servicios/html_gmds/2026/aveo-hatchback/CHAVE01/precios.html) |
| Chevrolet Aveo Sedán LT Plus CVT | 2026 | $395,900 | Contado | [Tabla Chevrolet](https://www.chevrolet.com.mx/autos/aveo-auto-tipo-sedan/precios-y-promociones) · [tabla incrustada](https://ppigmm.com.mx/servicios/html_gmds/2026/aveo-sedan/CHAVE02/precios.html) |
| Chevrolet Onix LS TA | 2026 | $391,300 | Contado | [Tabla GM](https://ppigmm.com.mx/servicios/html_gmds/2026/onix/CHONI01/precios.html) |
| Nissan Versa Sense CVT | 2027 | $373,990 | Lista oficial | [Versa](https://www.nissan.com.mx/vehiculos/todos/versa.html) |
| Nissan Versa Advance CVT | 2027 | $410,990 | Lista oficial | [Versa](https://www.nissan.com.mx/vehiculos/todos/versa.html) |
| Nissan Magnite Advance CVT | 2026 | $408,990 | Lista oficial | [Magnite](https://www.nissan.com.mx/vehiculos/todos/magnite.html) |
| Kia K3 Sedán L TA | 2027 | $335,700 | Lista oficial | [Sedán](https://www.kia.com/mx/showroom/k3-sedan/specification.html) |
| Kia K3 Sedán LX TA | 2027 | $372,800 | Lista oficial | [Sedán](https://www.kia.com/mx/showroom/k3-sedan/specification.html) |
| Kia K3 Sedán EX TA | 2027 | $400,500 | Lista oficial | [Sedán](https://www.kia.com/mx/showroom/k3-sedan/specification.html) |
| Kia K3 Hatchback EX TA | 2027 | $400,500 | Lista oficial | [Hatchback](https://www.kia.com/mx/showroom/k3-hatchback/specification.html) |
| Kia Sonet LX IVT | 2027 | $411,900 | Lista oficial | [Sonet](https://www.kia.com/mx/showroom/sonet/specification.html) |

Resultado: **11 coincidencias, 0 cambios, 0 pendientes de verificación de precio publicado**. Chevrolet: las dos tablas Aveo se observaron en los marcos incrustados del navegador, fila LT Plus; en Onix se verificó la fila LS automática. Nissan: se tomó únicamente la columna de lista de la versión y año indicados. Kia: se tomó el importe de la tabla por versión/transmisión, no el precio "desde" del modelo. No se adoptaron promociones, crédito ni bonos.

No se modifica ningún JSON de catálogo, evidencia, histórico o análisis porque ya coincide la fecha, fuente, modalidad e importe. Se preserva la línea base de 11 observaciones reales; no hay segunda fecha comparable y no se reporta una variación de cero. La evidencia de esta reauditoría queda aquí y en Git; no acredita cotizaciones finales de agencias ni futuras vigencias.

## Refinamiento funcional

- Resumen: precio base del tramo vigente, último precio, variación acumulada y último cambio (cuando existe).
- Detalle: último precio, variación acumulada y último cambio con sus respectivas fechas; se conservan gráfica, registros completos y enlaces.
- Cambios de modalidad reinician el tramo; una referencia histórica sin verificar no genera variaciones ni línea de tendencia.
- Se rechazan importes no enteros positivos, fechas duplicadas o inválidas, URLs no HTTPS válidas y registros con IDs ajenos al catálogo. Se comprueba la correspondencia de la última observación con el catálogo y las fuentes mediante pruebas.
- Se conservan filtros existentes, 31 filas, selección, CSV y pros/contras. No se realizan cálculos de créditos ni se incorpora nueva automatización.

Pruebas: `node --test tests/regression.test.cjs` (13 pruebas, incluidos escenarios ficticios solo en memoria de prueba). El procedimiento de mantenimiento se describe en [Histórico](historico-precios.md).
