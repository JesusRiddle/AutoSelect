# Histórico de precios — ajuste previo al paso 11 y refinamiento del paso 16

## Alcance

Se sustituyó la página de fuentes por el histórico, se conservó `data/sources.json` íntegro y se trasladaron los dos enlaces principales a cada columna de vehículo (desde el paso 13, en la última fila «Documentación»). La URL antigua `fuentes.html` redirige a `historico.html` para evitar enlaces rotos. No se agregan características a la comparativa.

## Datos

`data/price-history.json` tiene esquema 1, moneda MXN y `observations`, un objeto de listas indexado por ID del vehículo. Cada registro documenta fecha ISO (día de consulta local), importe numérico, moneda, modalidad, ID de fuente y URL de evidencia tal y como estaba registrada al consultar. Ejemplo real:

```json
{
  "date": "2026-12-27",
  "amount": 384600,
  "currency": "MXN",
  "priceType": "Contado",
  "sourceId": "gm-aveo-hb-contado",
  "sourceUrl": "https://www.chevrolet.com.mx/autos/auto-aveo-hatchback/precios-y-promociones"
}
```

La línea base tiene 11 observaciones, todas del 27/12/2026: tres precios de contado publicados y ocho precios de lista. No son cotizaciones finales y el registro no contiene precios financiados. Por decisión del usuario, el resumen muestra solo los importes oficiales; la modalidad se conserva en la columna separada «Modalidad» del detalle y en los JSON. No se modifica el histórico por el ajuste de etiqueta. No existe evidencia anterior comparable; se muestra «Sin comparación» (no 0%) con una sola observación. Si hay al menos dos observaciones del mismo tramo/modalidad se calcula última menos primera, en MXN y porcentaje sobre la primera. El último cambio, por separado, compara la última observación con la inmediatamente anterior del mismo tramo, usando esta última como denominador. El detalle indica fechas de ambas comparaciones. Una variación nula solo se muestra si hubo al menos dos observaciones comparables.

Los cambios de modalidad abren un tramo de comparación nuevo. Las referencias históricas sin verificación se conservan como puntos sin línea ni cálculo de variaciones, incluso si hay varias; no constituyen precios confirmados. La gráfica usa fechas reales y muestra solo el tramo actual; la tabla de detalle conserva todos los registros, modalidades y enlaces. Casos de precio financiado, moneda distinta de MXN, no entero positivo en MXN, URL HTTPS inválida, ID desconocido, fecha inválida o duplicada se rechazan. El histórico alerta si no coincide con el último precio/fecha/modalidad del catálogo.

## Mantenimiento

Este sitio es estático; no consulta automáticamente los precios de las marcas ni inventa registros. Para añadir una observación:

1. Verificar el precio por versión/año y modalidad sin financiación; registrar la fecha local real de consulta.
2. Actualizar `price`, `priceType`, `priceCheckedAt` y la fuente correspondiente en sus catálogos y registro de fuentes.
3. Añadir al array del ID una observación; conservar las observaciones anteriores. Si se vuelve a comprobar el mismo día, actualizar el registro de ese día y conservar el cambio en Git. Se acepta también un importe sin cambio, si fue efectivamente revisado en otra fecha; una revisión sin cambios del mismo día no añade otro registro.
4. Ejecutar `node --test tests/regression.test.cjs`. Las pruebas cubren acumulado vs último movimiento, cambios de modalidad incluso al regresar a una anterior, referencias no verificadas, selección y detalle con DOM simulado, congruencia entre histórico y catálogo, variaciones positivas, negativas y nulas, fechas inválidas, cambios de modalidad y exclusión de créditos. Los escenarios de prueba hipotéticos no se guardan en el histórico real.

La gráfica se genera en el navegador sin dependencias externas; la tabla de registros es su alternativa textual. No se ejecuta ninguna automatización de recotización.

