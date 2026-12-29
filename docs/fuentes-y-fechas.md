# Paso 09 — Fuentes oficiales y fechas de actualización

**Revisión:** 27/12/2026. Mercado mexicano; 11 versiones. Se preservan las 31 características y los importes. No se incorporan precios sujetos a financiamiento.

## Auditoría v1.0 del 28/12/2026

El registro incluye 53 referencias contando mantenimiento. La comprobación HTTP obtuvo 48 respuestas 200 y cinco 403 (cuatro fichas secundarias de AutoCava y la referencia histórica de Mercado Libre). La disponibilidad de una URL no confirma la vigencia de un precio. Se conservaron las fechas originales y las limitaciones de las fuentes.

Se cotejaron las 341 celdas con el registro de evidencia. Hay 290 documentadas, 23 parciales, 16 pendientes, 8 no aplicables y 4 secundarias. Solo las documentadas pueden sumar puntos. La fila de descansabrazos no distingue entre asientos delanteros y traseros.

## Registro original del paso 09

- `data/sources.json`: registro central de 37 referencias (34 recuperadas; 3 no recuperadas) y 341 registros de evidencia por característica/versión.
- La antigua página `fuentes.html` redirige al histórico. Los enlaces a ficha técnica y precio están al pie de cada columna del comparador.
- Las 11 versiones disponen de ficha técnica oficial y precio publicado por fabricante cotejado. Se conservan las referencias secundarias y los registros históricos, sin equipararlos con documentación oficial.
- Se consultaron de nuevo las fichas y páginas de precio. La atribución técnica por atributo se basa en los informes de auditoría 05–08, no en una nueva revisión exhaustiva de todas las celdas. Para Chevrolet, se recuperaron las matrices de contado de los Aveo dentro de la página oficial mediante el navegador.

## Precios cotejados (MXN)

| Marca | Vehículo | Importe | Modalidad |
|---|---|---:|---|
| Chevrolet | Aveo HB LT Plus CVT 2026 | 384,600 | Contado publicado |
| Chevrolet | Aveo Sedán LT Plus CVT 2026 | 395,900 | Contado publicado |
| Chevrolet | Onix LS TA 2026 | 391,300 | Contado publicado |
| Nissan | Versa Sense CVT 2027 | 373,990 | Lista oficial |
| Nissan | Versa Advance CVT 2027 | 410,990 | Lista oficial |
| Nissan | Magnite Advance CVT 2026 | 408,990 | Lista oficial |
| Kia | K3 Sedán L TA 2027 | 335,700 | Lista oficial |
| Kia | K3 Sedán LX TA 2027 | 372,800 | Lista oficial |
| Kia | K3 Sedán EX TA 2027 | 400,500 | Lista oficial |
| Kia | K3 Hatchback EX TA 2027 | 400,500 | Lista oficial |
| Kia | Sonet LX IVT 2027 | 411,900 | Lista oficial |

Chevrolet distingue la columna de contado de las de financiamiento; Nissan y Kia muestran lista, no una cotización específica de contado de agencia. Los importes sugeridos/lista pueden variar. Fuentes comerciales actuales ligadas en el registro; para Chevrolet Aveo [HB](https://www.chevrolet.com.mx/autos/auto-aveo-hatchback/precios-y-promociones) y [Sedán](https://www.chevrolet.com.mx/autos/aveo-auto-tipo-sedan/precios-y-promociones), la tabla se carga dinámicamente. Se conserva también el URL de su iframe en `embeddedUrl`. El Onix usa [la matriz GM](https://ppigmm.com.mx/servicios/html_gmds/2026/onix/CHONI01/precios.html).

## Clasificación de evidencia

| Estado | Celdas | Interpretación |
|---|---:|---|
| Documentado | 290 | Datos registrados en auditorías oficiales previas o precio reconfirmado. |
| Parcial | 23 | Atributo disponible con detalle pendiente (por ejemplo, método de cajuela o ubicación del descansabrazos). |
| Secundario | 4 | Referencia externa para frenos/entrada sin llave. |
| Pendiente | 16 | No se acredita un valor. |
| No aplica | 8 | OnStar en marcas no GM. |
| Total | 341 | 11 × 31. |

La distinción parcial no agrega campos al comparador. En particular, el término descansabrazos central no acredita posición delantera/trasera idéntica entre marcas. `evidenceDate` indica fecha de auditoría técnica o cotejo de precio, no fecha de modificación del sitio del fabricante. `checkedAt` es fecha de revisión del enlace; esta fecha no implica acceso exitoso ni vigencia garantizada: véase `access`.

## Referencias no recuperadas

Se conservan dos manuales Chevrolet (Aveo y Onix) y la referencia histórica de la tienda de Chevrolet en Mercado Libre. La herramienta de consulta no recuperó estos enlaces; no se afirma que sean inexistentes o estén caídos. Las fichas oficiales principales y fuentes comerciales están recuperadas y las cifras permanecen trazables. El sitio de Aveo HB sí fue recuperado mediante nueva consulta, al igual que las tablas de precio incrustadas mediante navegador.

## Mantenimiento

1. Editar el catálogo de la marca y conservar el ID del vehículo. Mantener `priceType` y `priceCheckedAt` coherentes con la modalidad y fecha, no con promociones de crédito.
2. Si cambia algún dato, actualizar su objeto en `data/sources.json` → `vehicles[id].fields[clave]` con estado, fecha de evidencia y IDs de fuentes. En caso de datos sin corroborar, marcar pendiente y no producir un valor estimado.
3. Reutilizar un ID de `sources` para URLs compartidas. Si una fuente cambia, preservar su historial en Git y actualizar la referencia pertinente; usar nueva ID si es un documento de otro año-modelo.
4. `sourceRefs` conserva columnas/versión, páginas y alcance específico. Las URLs inline previas se trasladaron a este registro; `dimensionsSource` se conserva por compatibilidad con el historial.
5. Ejecutar `node --test tests/regression.test.cjs` antes de actualizar main. La suite actual valida que los JSON carguen, que los IDs del catálogo sean únicos y que los favoritos se actualicen y persistan. Verificar manualmente las fuentes, los estados de evidencia y las fechas antes de cambiar datos comerciales.

**Ajuste posterior a paso 10:** la vista pública de fuentes se sustituyó por el histórico de precios. El registro `data/sources.json` se conserva sin cambios, y la comparativa enlaza la ficha técnica y fuente comercial de cada vehículo desde su columna. Consulte [histórico](historico-precios.md).
