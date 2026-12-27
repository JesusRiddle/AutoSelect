# Paso 04 — Recuperación de las tablas previas

**Fecha de recuperación:** 27 de diciembre de 2026  
**Alcance:** los 11 vehículos evaluados en las conversaciones Autos Chevrolet, Autos Nissan y Autos Kia (27/12/2026), sin añadir modelos que no pertenecen a la selección. Las 9 versiones finalistas conservan su estado.

## Resultado

Las tablas se han ampliado de 49 a 87 características comparables. Se recuperaron 258 valores adicionales (incluye respuestas explícitas «No»), pasando de 283 a 541 celdas pobladas. Se precisaron 6 valores previamente existentes.

| Marca | Versión | Antes | Después | Recuperadas |
|---|---|---:|---:|---:|
| Chevrolet | Aveo Hatchback LT Plus automático | 29 | 36 | +7 |
| Chevrolet | Aveo Sedán LT Plus automático | 8 | 19 | +11 |
| Chevrolet | Onix LS automático | 20 | 33 | +13 |
| Nissan | Versa Sense CVT | 37 | 64 | +27 |
| Nissan | Versa Advance CVT | 37 | 65 | +28 |
| Nissan | Magnite Advance CVT | 37 | 64 | +27 |
| Kia | K3 Sedán L TA | 23 | 51 | +28 |
| Kia | K3 Sedán LX TA | 23 | 51 | +28 |
| Kia | K3 Sedán EX TA | 23 | 54 | +31 |
| Kia | K3 Hatchback EX TA | 23 | 54 | +31 |
| Kia | Sonet LX IVT | 23 | 50 | +27 |

Los recuentos incluyen las características visibles definidas en `data/fields.json`; no cuentan metadatos del vehículo. El incremento de filas no implica que todas sean aplicables a todos los autos.

## Cambios recuperados

- **Chevrolet:** motor 1.5 L, 98 hp y CVT del Aveo Sedán LT Plus, cámara, sensores, bolsas, pantalla y conectividad; detalles de frenos, volante, espejos y OnStar del Aveo HB y ausencias explícitas de equipamiento del Onix. Se precisa la transmisión del Onix como automática de 6 velocidades.
- **Nissan:** equipamiento de las tres versiones, cuadro de instrumentos, bocinas, faros, conectividad inalámbrica, elementos de confort, tecnologías de seguridad y tipo de frenos.
- **Kia:** precio de lista, cilindros, tracción, confort, conectividad, vestiduras, cámaras y sensores, cinco asistencias ADAS desglosadas y frenos de disco. La referencia Latin NCAP 2024 del K3 proviene de la comparación previa; no confirma la calificación individual de cada versión.

## Datos que requieren revisión posterior

- Chevrolet: no se recuperó el consumo del Aveo Sedán, sus restantes especificaciones de motor y seguridad específicas, ni todos los datos dimensionales del Onix. La conversación calificaba el equipamiento del Sedán como prácticamente idéntico al HB; no se han copiado valores de una carrocería a la otra sin atribución explícita. El Onix no incluía una pantalla táctil de 8″ según aquella tabla; no se afirma que carezca de cualquier pantalla.
- Nissan: algunos datos secundarios de equipamiento (por ejemplo, tipo de tapicería, USB y control crucero) y la cámara de reversa convencional del Versa Sense no constan en los fragmentos recuperados.
- Kia: dimensiones adicionales, consumo separado por ciudad/carretera y tipo de combustible no se recuperaron; la referencia histórica Latin NCAP y su aplicabilidad deben revisarse con la documentación oficial.
- Todas las marcas: verificar que las cifras correspondan al año-modelo y versión exactos. Los precios son de la comparativa del 27/12/2026, no precios vigentes verificados.

## Recomendación histórica (no ranking vigente)

En la comparativa Kia anterior se ordenaban K3 Sedán LX TA, K3 Sedán EX TA, K3 Sedán L TA, K3 Hatchback EX TA y Sonet LX IVT. Las diferencias de lista registradas eran +$37,100 L→LX, +$27,700 LX→EX, $0 EX Sedán→EX Hatchback y +$11,400 EX Sedán→Sonet LX.

Se conserva como antecedente; no constituye una puntuación ponderada ni una nueva recomendación.

## Criterio de recuperación

Se incluyeron valores explícitos de las tablas y sus resúmenes recuperables; no se generaron valores por similitud entre versiones ni se interpretaron los campos omitidos como `false`. Los valores numéricos y de equipamiento son **históricos y preliminares**, aún no cotejados contra fichas oficiales.

La recuperación no equivale a una transcripción íntegra de cada mensaje anterior: el acceso devolvió fragmentos resumidos. Cuando un atributo no apareció en ellos se conservó pendiente. Los pasos 05, 06 y 07 corresponden a las auditorías Chevrolet, Nissan y Kia, respectivamente.
