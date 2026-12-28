# AutoSelect

Comparador de automóviles nuevos para el mercado mexicano, con seguimiento de precios de compra de contado. Sitio estático sin dependencias (HTML, CSS, JavaScript y JSON), publicado con GitHub Pages.

- **Repositorio:** [JesusRiddle/AutoSelect](https://github.com/JesusRiddle/AutoSelect)
- **Sitio:** [Comparador](https://jesusriddle.github.io/AutoSelect/)
- **Análisis:** [Pros y contras](https://jesusriddle.github.io/AutoSelect/analisis.html)
- **Costo-beneficio:** [Costo-beneficio](https://jesusriddle.github.io/AutoSelect/costo-beneficio.html)
- **Histórico:** [Histórico de precios](https://jesusriddle.github.io/AutoSelect/historico.html)

## Principio rector: KEEP IT SIMPLE

AutoSelect existe para que el usuario y su familia comparen los autos seleccionados **de un solo vistazo**, en una tabla compacta y fácil de entender, y decidan cuál les conviene. La tabla comparativa principal es el único objetivo del proyecto; las vistas secundarias restantes se conservan, salvo ajustes expresamente autorizados. No crear nuevas páginas, secciones ni comparativas.

- No crear más páginas, controles, configuraciones, filtros ni cálculos por iniciativa propia. Si una función no mejora la decisión directamente, omitirla o plantear su eliminación antes de implementarla.
- Preferir cambios pequeños, datos en un solo lugar y cálculos derivados del catálogo. Incorporar o quitar un vehículo debe requerir editar lo mínimo indispensable, sin listas fijas de IDs ni duplicaciones nuevas. Las pruebas deben admitir cambios del catálogo cuando proceda.
- Antes de cada etapa, presentar al usuario el alcance concreto, qué cambia y qué no, y esperar su aprobación expresa antes de implementar. Si no aporta valor a la tabla principal, proponer omitirla. No cambiar lo ya publicado sin autorización.
- Pasos 19–20: una sola fila de puntos (un punto por ventaja verde) y ranking opcional en el ordenamiento existente; sin página ni configurador.

## Estado y punto de continuación

**Actualización:** 28/12/2026. **27 de 28 etapas resueltas (96%).** 26 completadas y una omitida por decisión del usuario. [Guía rápida del catálogo](#mantenimiento-del-catálogo).

### Punto de transferencia a un nuevo chat

**No iniciar de cero.** Este README y [AGENTS.md](AGENTS.md) contienen el contexto vigente. Los pasos 01–21 están implementados; las tarifas de mantenimiento que faltan o no identifican la versión exacta permanecen explícitamente pendientes de cotización. El paso 18 se simplificó por petición expresa: se retiró el simulador de costos y los servicios documentados se integraron en las fichas de Pros y contras. La antigua URL solo redirige. La batería vigente consta de **26 pruebas de regresión aprobadas**. Los pasos 19–20 cuentan las ventajas verdes y permiten ordenar la comparativa por esos puntos; el paso 21 añade favoritos locales mediante una estrella por tarjeta. El paso 22 (fichas individuales) se omitió con aprobación expresa por duplicar la tabla. El paso 23 añade validaciones simples de JSON a las pruebas existentes, sin dependencias ni cambios visuales. Los pasos 24 y 25 están verificados. El paso 26 documenta el catálogo y adapta las pruebas a sus cambios. Paso 27 completado. El paso 28 aprobado simplifica el README.

### Resumen operativo

- 11 versiones en igualdad de condiciones; **31 características** visibles (precio, motor y rendimiento, equipamiento, seguridad, dimensiones).
- Comparador funcional, filtro por marca, selección persistente, favoritos locales, ordenamiento, solo diferencias, CSV.
- Enlaces a ficha técnica y fuente del precio en la última fila de documentación de cada columna. Cabeceras compactas por marca/año, modelo y versión.
- Identidad visual azul noche/menta, fondos claros, monograma original y favicon; paleta definitiva aprobada: Chevrolet azul turquesa (#087D9C), Nissan coral (#BB513B), Kia violeta (#7053A2). Verde reservado a ventajas por rubro.
- Histórico de precios por marca/vehículo, con gráfica, variación en MXN y porcentaje, fechas, fuente y modalidad. Línea base: **11 observaciones reales del 27/12/2026**; aún no hay una segunda observación comparable. No se actualiza automáticamente.
- Registro de fuentes centralizado: 53 referencias, 50 recuperadas, 3 no recuperadas (incluye 16 fuentes del paso 18); 341 asociaciones de evidencia (290 documentadas, 23 parciales, 4 secundarias, 16 pendientes y 8 no aplicables).
- Hito anterior al paso 11: [`346e82e`](https://github.com/JesusRiddle/AutoSelect/commit/346e82ee6b1547c957f59e660725b377d32ff812), [despliegue correcto](https://github.com/JesusRiddle/AutoSelect/actions/runs/52177803336). Ocho pruebas de regresión aprobadas en ese hito. Tras incorporar las fotos, nueve pruebas locales aprobadas. [Commit funcional del paso 11](https://github.com/JesusRiddle/AutoSelect/commit/377d18051c83474bef28479e596605dc558b4034) y [despliegue correcto](https://github.com/JesusRiddle/AutoSelect/actions/runs/52179319937): ocho WebP publicados y verificados byte a byte; carga real de las nueve fotos, filtros y selección comprobados en navegador. Nueve pruebas locales aprobadas tras los pasos 11–13, incluida la alineación de enlaces del pie con las columnas y el CSV sin documentación. No es aún una versión 1.0.

### Pasos 11 y 12 completados

El usuario autorizó cerrar el paso 11 con imágenes dummy y suministrará después las fotografías definitivas. Las 11 versiones tienen un archivo WebP provisional independiente en `assets/vehicles/current/<id>.webp`, con etiqueta visible «Imagen provisional». Las imágenes anteriormente documentadas se conservan como referencias, sin mostrarse en las tarjetas. El reemplazo posterior no bloqueará el plan; requiere confirmar correspondencia y permiso de uso. Véase [Fotografías](docs/fotografias.md).

El paso 12 reorganiza las tarjetas con imagen superior, marca/año, modelo y versión, precio de contado o referencia de lista, potencia y rendimiento combinado, y control de selección con estado visible. Mantiene selección persistente, filtros, ordenamiento, CSV, enlaces por columna, histórico y las 31 filas de comparativa. No se modifican especificaciones ni precios. Véase [Tarjetas](docs/tarjetas-vehiculos.md). El paso 13 se autorizó posteriormente.

### Paso 13 completado: tablas comparativas compactas

Las cabeceras replican la jerarquía de las tarjetas (marca/año, modelo, versión en tres líneas); sus anchos intrínsecos determinan las columnas, con el texto largo del contenido adaptado sin ocultarlo. La última fila «Documentación» conserva los enlaces de cada vehículo, incluida la galería oficial cuando procede; no cuenta como característica ni se exporta al CSV. Se conservan las 31 filas, orden de vehículos, diferencias, modalidades de precio y primera columna fija durante el desplazamiento horizontal. Véase [Tablas comparativas](docs/tablas-comparativas.md).

### Ajuste de catálogo posterior al paso 13

Por decisión del usuario, los 11 vehículos forman parte del catálogo sin jerarquías ni exclusiones. Se retiró el filtro y el atributo de clasificación de los tres JSON. La selección inicial abarca los 11; se usa una nueva clave de almacenamiento para reiniciar una vez la selección anterior y conservar las selecciones posteriores. El paso 21 añadió únicamente la gestión de favoritos, sin excluir modelos del catálogo. Los precios, fichas, histórico e IDs no cambian.

### Paso 14 completado: navegación y filtros existentes

Se consolidan los controles de marca y ordenamiento en una sola barra, se mantiene el foco de teclado al cambiar de marca y se aclara el número de vehículos seleccionados visibles y de otras marcas. Los enlaces internos permiten ir directamente a la comparativa y volver al catálogo; el histórico facilita navegar al detalle y de regreso. No se agregan filtros, ni se altera la selección persistente, sus reglas, el catálogo o los precios. Véase [Navegación y filtros](docs/navegacion-filtros.md).

### Paso 15 completado: ventajas y desventajas

Página independiente [Pros y contras](analisis.html) para analizar las 11 versiones sin filtros ni ranking. Incluye 114 puntos: ventajas, desventajas y comprobaciones documentales o de agencia, con contexto de uso urbano, comodidad, seguridad, rendimiento, espacio y diferencias de precio por versión. Cada punto enlaza internamente a hechos del catálogo y se marca pendiente de revisar cuando cambian sus datos base. No se modifica la comparativa ni se recotizan vehículos. Véase [Metodología](docs/ventajas-desventajas.md).

### Paso 16 completado: precios e histórico

Reauditoría del 27/12/2026: las 11 versiones coinciden con los importes ya registrados (tres de contado Chevrolet y ocho de lista Nissan/Kia); se comprobaron las tablas oficiales por año, versión y modalidad, incluidas las tablas Chevrolet incrustadas. No se cambia ningún importe ni se añade una observación artificial del mismo día. El histórico distingue la variación acumulada del tramo comparable y el último cambio, muestra ambos en el detalle con sus fechas y evita calcular variaciones para referencias históricas sin verificación. Se endurece la validación de importes, fechas, URLs e IDs sin incorporar filtros ni promociones. Véase [Auditoría de precios (16)](docs/auditoria-precios.md).

### Ajustes visuales y ventajas por rubro posteriores al paso 16

Por solicitud del usuario, las tarjetas seleccionables y cabeceras de la comparativa usan acentos por marca: Chevrolet azul turquesa, Nissan coral y Kia violeta. Las ventajas por fila se destacan en verde con texto reforzado, calculadas de nuevo al modificar selección o marca. Se incluyen empates en ventaja, pero no se marca una fila si todos los datos comparables son iguales. Solo se comparan valores documentados y compatibles; criterios sin ventaja objetiva quedan neutrales. Los rines de aluminio y frenos traseros de disco representan preferencias de equipamiento, no superioridad universal. La página de pros y contras se conserva; en ese ajuste aún no se asignaban puntos ni ranking general. Véase [criterios de resaltado](docs/tablas-comparativas.md#ajuste-posterior-al-paso-16).

### Paso 17 completado: costo-beneficio

Página [Costo-beneficio](costo-beneficio.html) con las 11 versiones en orden de catálogo, diferencia en MXN frente al menor precio publicado y potencia/rendimiento combinado. Nueve contrastes concretos —versiones de la misma familia, carrocerías y alternativas de precio cercano o rendimiento— muestran qué cambia entre dos opciones, con diferencias de precio, cifras y equipamiento documentado. La base y los contrastes se calculan de los JSON vigentes, no de precios copiados; se excluyen precios sin evidencia e histórico congruentes, datos parciales y métodos incompatibles. No se agregan filtros, ni puntuación, ranking, financiamiento o estimaciones de costos de uso. Véase [metodología](docs/costo-beneficio.md).

### Paso 18 completado: servicios documentados de mantenimiento

Por decisión del usuario, se retiró el simulador de combustible y mantenimiento y se trasladaron los siete perfiles de servicios documentados a las 11 fichas de [Pros y contras](analisis.html), como un detalle desplegable por vehículo. Se conservan las tarifas oficiales, intervalos, notas y enlaces de origen sin duplicar los datos. Aveo HB tiene cobertura parcial; Aveo Sedán y Onix quedan por cotizar; Nissan y Kia conservan las limitaciones por modelo/año o motor. La antigua URL redirige a Pros y contras. Véase [fuentes de mantenimiento](docs/costos-uso.md).

### Paso 19 completado: puntuación simple

El usuario acordó una sola fila «Puntos (ventajas verdes)» debajo de las 31 características y antes de Documentación. Cada celda verde vale un punto, incluidos los empates; las filas sin ventaja comparativa no suman. Se reutiliza la lógica existente y se recalcula con los autos visibles seleccionados y las filas mostradas; el CSV incluye la misma fila. Sin ponderación, nueva página ni datos duplicados; el ranking opcional se añadió en el paso 20. Véase [regla de puntuación](docs/tablas-comparativas.md#paso-19--puntuación-simple).

### Paso 20 completado: ranking comparativo simple

En el control existente «Ordenar» se añade «Ranking (comparativa)». Ordena únicamente las columnas seleccionadas por puntos de mayor a menor, con empate de puesto (1, 1, 3). La misma fila cambia a «Puntos · puesto»; el CSV refleja ese orden y resultado. Las tarjetas conservan el orden por marca en ese modo, para que modificar la selección sea sencillo. No se asignan puestos si no hay ventajas documentadas o solo hay un vehículo. Sin nueva página, fila adicional ni ponderaciones. Véase [regla de ranking](docs/tablas-comparativas.md#paso-20--ranking-simple).

### Paso 21 completado: favoritos

Estrella en cada tarjeta, independiente de la casilla de comparación. «Comparar favoritos» selecciona exclusivamente los favoritos de todas las marcas (activa «Todas»); si no hay favoritos, está deshabilitado. Las estrellas se guardan por ID en el navegador, sin sincronización entre dispositivos; los autos retirados del catálogo se ignoran y los nuevos pueden marcarse sin modificar código. No hay nuevas páginas, filtros ni datos de catálogo. Véase [Tarjetas](docs/tarjetas-vehiculos.md#paso-21--favoritos).

### Paso 23 completado: validación de JSON

Dos pruebas adicionales en la batería existente: los 10 JSON son legibles; grupos, claves y formatos de filas son válidos; los catálogos tienen identidad, tipos, fechas, monedas e IDs únicos correctos. Se verifican casos inválidos y se admiten valores pendientes (`null` u omitidos), así como catálogos de distinto tamaño. Sin dependencias, nuevos esquemas, cambios de datos ni cambios al sitio.

Para validar los JSON tras editar un auto, ejecutar `node --test --test-name-pattern="^JSON:" tests/regression.test.cjs`. La batería completa (`node --test tests/regression.test.cjs`) también conserva auditorías y regresiones de los 11 prospectos actuales; al modificar el catálogo, ajustar las expectativas específicas y mantener la trazabilidad de las vistas existentes. Las pruebas comprueban estructura y coherencia, no sustituyen la verificación de fuentes oficiales.

### Paso 24 completado: tabla responsive

Cambios mínimos limitados a la tabla del comparador: la primera columna fija se adapta al ancho de pantalla (106–132 px en móvil); las cabeceras de vehículos pueden envolver textos largos en móvil y los nombres de grupos permanecen fijos al desplazarse horizontalmente. Se conservan las 31 características, enlaces, controles, colores y todos los datos. Sin nuevas vistas ni filtros. Las 25 pruebas de regresión pasan, incluida la estructura de grupos. Se verificó la tabla en Chromium a 320, 390, 768, 1024 y 1366 px. Véase [Tablas comparativas](docs/tablas-comparativas.md#paso-24--responsive).

### Paso 25 — Pruebas funcionales y visuales

El 28/12/2026 se probaron las cuatro páginas descargadas de GitHub Pages (revisión `1ba4353`) en Chromium con anchos emulados de 320, 390, 768 y 1366 px. Sin desbordamiento de página ni fallas en los casos revisados. Sin cambios en la interfaz ni en los datos.

- Pasaron las 25 pruebas de regresión. Se comprobaron selección, persistencia de favoritos, filtros por marca, ordenamiento, diferencias y conteo de ventajas. Los ocho CSV descargados coincidieron con las filas visibles y sus puntos.
- Se revisaron las 11 fichas con servicios, la redirección anterior, el desglose de costo-beneficio y los filtros del histórico. Los 15 destinos internos con ancla existen. Las 39 URL externas devolvieron HTTP 200, sin validar de nuevo precios ni vigencia del contenido.

### Paso 26 — Mantenimiento del catálogo

Las 25 pruebas calculan los totales a partir del catálogo. En copias temporales se probó retirar cada una de las 11 versiones por separado, agregar una por marca y cambiar el precio mínimo. Una discrepancia intencional de $1 entre catálogo e histórico hizo fallar la validación. Los datos publicados no cambiaron.

### Paso 27 — AutoSelect v1.0

[Auditoría de las 341 celdas](docs/fuentes-y-fechas.md). Pasaron las 26 pruebas automatizadas y las comprobaciones de las cuatro páginas en Chromium con cinco anchos emulados. Los ocho CSV coincidieron con la tabla.

## Plan de trabajo (28 pasos)

| Paso | Objetivo | Estado |
|---:|---|---|
| 01 | Crear el repositorio | ✅ Completado |
| 02 | Construir el comparador inicial | ✅ Completado |
| 03 | Habilitar GitHub Pages | ✅ Completado |
| 04 | Recuperar tablas previas de Chevrolet, Nissan y Kia | ✅ Completado |
| 05 | Auditar Chevrolet | ✅ Completado |
| 06 | Auditar Nissan | ✅ Completado |
| 07 | Auditar Kia | ✅ Completado |
| 08 | Homologar características, unidades y terminología | ✅ Completado |
| 09 | Consolidar fuentes oficiales y fechas de actualización | ✅ Completado |
| 10 | Diseñar la identidad visual | ✅ Completado |
| 11 | Incorporar fotografías de los vehículos | ✅ Completado (dummy; fotos definitivas por el usuario) |
| 12 | Rediseñar tarjetas de vehículos | ✅ Completado |
| 13 | Refinar tablas comparativas | ✅ Completado |
| 14 | Mejorar navegación y filtros existentes (sin agregar filtros) | ✅ Completado |
| 15 | Ventajas y desventajas de cada prospecto | ✅ Completado |
| 16 | Refinar y auditar precios de contado e histórico (sin financiamiento) | ✅ Completado |
| 17 | Análisis costo-beneficio | ✅ Completado |
| 18 | Servicios documentados de mantenimiento (simulador retirado por decisión del usuario) | ✅ Completado |
| 19 | Sistema de puntuación con criterios acordados | ✅ Completado |
| 20 | Ranking comparativo | ✅ Completado |
| 21 | Gestión de favoritos sin excluir vehículos del catálogo | ✅ Completado |
| 22 | Ficha individual de cada vehículo | ⏭️ Omitido por decisión del usuario |
| 23 | Validación simple de los JSON existentes, sin sobreingeniería | ✅ Completado |
| **24** | **Adaptación responsive de la tabla principal (móvil, tablet, escritorio)** | ✅ Completado |
| 25 | Pruebas funcionales y visuales de lo existente | ✅ Completado |
| 26 | Documentación sencilla para agregar, eliminar y actualizar vehículos | ✅ Completado |
| 27 | Auditoría integral y publicación de v1.0 | ✅ Completado |
| 28 | Simplificar el README | ⬜ Pendiente |

**Hitos adicionales completados:** auditoría transversal de pasos 1–8 y ajustes posteriores al paso 10 (retirar la página pública de fuentes, enlaces por columna e histórico). No incrementan la numeración. El paso 17 original consideraba financiamiento; fue reemplazado por el enfoque exclusivamente de contado indicado por el usuario. Con el reordenamiento del 27/12/2026, la adaptación responsive pasa del 15 al 24, inmediatamente después de la validación formal de los JSON (ahora 23); el refinamiento de precios e histórico pasa al 16. Se añadió el paso 28 con autorización del usuario.

## Catálogo inicial

Referencias consultadas el 27/12/2026; importes en MXN. Para cifras vigentes, consultar los JSON y el histórico, que son los datos de trabajo (no esta tabla de contexto).

| Marca | Versión / año | Precio inicial | Modalidad |
|---|---|---:|---|
| Chevrolet | Aveo Hatchback LT Plus CVT 2026 | $384,600 | Contado publicado |
| Chevrolet | Aveo Sedán LT Plus CVT 2026 | $395,900 | Contado publicado |
| Chevrolet | Onix LS TA 2026 | $391,300 | Contado publicado |
| Nissan | Versa Sense CVT 2027 | $373,990 | Lista oficial |
| Nissan | Versa Advance CVT 2027 | $410,990 | Lista oficial |
| Nissan | Magnite Advance CVT 2026 | $408,990 | Lista oficial |
| Kia | K3 Sedán L TA 2027 | $335,700 | Lista oficial |
| Kia | K3 Sedán LX TA 2027 | $372,800 | Lista oficial |
| Kia | K3 Sedán EX TA 2027 | $400,500 | Lista oficial |
| Kia | K3 Hatchback EX TA 2027 | $400,500 | Lista oficial |
| Kia | Sonet LX IVT 2027 | $411,900 | Lista oficial |

Los ocho precios de lista Nissan/Kia son referencias para compra de contado, no cotizaciones finales de distribuidor. Los tres Chevrolet tienen una columna oficial de contado confirmada. Ninguno representa un importe financiado. Los 11 precios tienen evidencia oficial documentada; la interfaz muestra únicamente el importe en MXN para todos, en tarjetas, comparativa, CSV y resumen histórico; la modalidad real se conserva en los JSON, notas de procedencia y registros detallados del histórico. Solo una referencia histórica no verificada lleva indicación de incertidumbre. No se cambian importes, modalidades ni fechas.

## Preferencias y decisiones que se deben preservar

- **Únicamente precios para compra de contado.** Excluir ofertas condicionadas a crédito, toma a cuenta, intereses, bonos financieros, etc. No confundir precio de lista con precio de contado cotizado. Mostrar los importes oficiales sin etiquetas añadidas ni asteriscos en la vista principal; distinguir la modalidad en datos, notas de procedencia e histórico detallado.
- Tablas concisas: conservar las 31 características, incluyendo largo y altura en metros. No agregar filas, banners ni advertencias generales innecesarias sin solicitud del usuario. Los atributos detallados y fuentes se conservan en los JSON.
- Los estados desconocidos no son ausencias confirmadas: `null` u omitido = pendiente; `false` = ausencia confirmada; «No aplica» es distinto.
- Diferenciar apertura por manija, proximidad automática y encendido por botón; conectividad cableada/inalámbrica; métodos VDA y SAE de medición de cajuela. No inferir equipamiento ni comparar volúmenes con métodos incompatibles como si fueran equivalentes.
- La página «Fuentes y fechas» fue retirada a petición del usuario. Se conserva `data/sources.json` como respaldo documental y los dos enlaces útiles por columna. `fuentes.html` solo redirige al histórico.
- El histórico contiene observaciones verificadas, nunca registros inventados. No mezclar modalidad de lista, referencia histórica o contado publicado al calcular variaciones. No iniciar automatizaciones o recotizaciones sin petición del usuario.
- No agregar filtros sin autorización; mantener marca, ordenamiento, selección y «Solo diferencias».
- Conservar las cuatro páginas públicas: comparador, pros y contras (incluye servicios documentados), costo-beneficio e histórico. Las ventajas por rubro se marcan en verde (empates incluidos cuando hay diferencias documentadas); ningún ganador por campos sin criterio objetivo o datos incompatibles. Mantener la paleta aprobada y el diseño compacto.
- Conservar el ID de cada versión mientras se actualiza; ningún vehículo se clasifica ni excluye por estatus. Se trabajan los pasos de uno en uno; pedir aprobación expresa del alcance antes de cada implementación, informar hallazgos, verificar cambios y no avanzar sin autorización.

## Archivos y arquitectura

| Ruta | Propósito |
|---|---|
| `index.html`, `js/app.js` | Comparador, filtros, selección y CSV |
| `historico.html`, `js/history.js` | Consulta y gráfica del histórico de precios |
| `fuentes.html` | Redirección de la página retirada al histórico |
| `css/styles.css`, `assets/mark.png` | Estilos, tokens de identidad y monograma/favicon |
| `data/chevrolet.json`, `data/nissan.json`, `data/kia.json` | Catálogos por marca (schemaVersion 2) |
| `data/comparison-fields.json` | Configuración de las 31 filas visibles y del CSV |
| `data/fields.json` | Diccionario amplio de atributos técnicos e históricos |
| `data/sources.json` | Registro único de enlaces, fuentes y evidencia por ID y característica |
| `data/price-history.json` | Observaciones fechadas de precios por ID, moneda, modalidad y fuente |
| `data/vehicle-photos.json`, `assets/vehicles/` | Registro de fotografías, archivos provisionales por ID y referencias WebP |
| `analisis.html`, `js/analysis.js`, `data/prospect-analysis.json` | Ventajas, desventajas, comprobaciones y datos de respaldo por ID de vehículo |
| `costo-beneficio.html`, `js/value.js` | Inversión, diferencia frente al precio mínimo y nueve contrastes de versión derivados de evidencia e histórico |
| `data/maintenance.json` | Perfiles y tarifas de servicios documentados, mostrados en Pros y contras |
| `costos-uso.html` | Redirección de la antigua página de costos a Pros y contras |
| `tests/regression.test.cjs` | Veintiséis pruebas automatizadas de regresión |
| `docs/` | Informes de recuperación, auditorías, homologación, fuentes, identidad e histórico |

## Uso y mantenimiento

- Selecciona marca, vehículos, ordenamiento, «Solo diferencias» o exportación CSV. Seleccionar/limpiar afecta solo a los vehículos visibles y conserva las demás selecciones. Marca estrellas y usa «Comparar favoritos» para reemplazar la selección por tus favoritos de todas las marcas.
- En la última fila «Documentación» de cada columna, consulta enlaces a ficha técnica y precio. En el histórico, selecciona una marca y vehículo para ver los registros y la gráfica.
- Para ejecutar localmente: `python -m http.server 8000` y abrir `http://localhost:8000/`. No abrir directamente mediante `file://`.
- Pruebas sin dependencias (Node 20+): `node --test tests/regression.test.cjs`. Las pruebas incluyen todas las celdas, selección y CSV con DOM simulado, integridad de fuentes, precio histórico, cambios de modalidad, fotografías, exclusión de créditos, los puntos de análisis, los contrastes activos de costo-beneficio, paleta y contraste de lectura y fallos de carga.

### Mantenimiento del catálogo

Para una marca existente, empieza en `data/chevrolet.json`, `data/nissan.json` o `data/kia.json`. Busca la versión por su `id` y actualiza `updatedAt` con la fecha real en formato `YYYY-MM-DD`.

**Agregar.** Copia la estructura de un objeto de `vehicles`, asigna un ID único como `marca-modelo-version` y sustituye los datos por los de la versión verificada. No heredes precios, promociones ni equipo sin confirmar. Usa el mismo ID en estos cinco archivos de `data/`.

| Archivo | Qué registrar |
|---|---|
| `sources.json` | En `vehicles`, vincula ficha técnica, precio y evidencia de las 31 características. Reutiliza fuentes existentes y marca lo pendiente. |
| `price-history.json` | En `observations`, agrega la primera observación real con fecha, importe, moneda, modalidad, ID y URL de la fuente. |
| `vehicle-photos.json` | En `vehicles`, registra la foto autorizada o usa `pending` con motivo y galería oficial. [Guía de fotos](docs/fotografias.md). |
| `prospect-analysis.json` | En `vehicles`, incluye el resumen, al menos 4 ventajas, 3 desventajas y 1 comprobación. Verifica cada dato de respaldo en `facts`. |
| `maintenance.json` | En `vehicles`, enlaza el perfil aplicable. Si faltan tarifas, usa un perfil `pending` con la fuente oficial y sin importes inventados. |

**Eliminar.** Quita el objeto de la marca y su ID de los cinco archivos. Busca también ese ID en los `facts` de otros autos y revisa los textos que lo citan. Retira el perfil de servicio y la imagen local solo si nadie más los usa. El historial anterior queda en Git. Los contrastes de costo-beneficio que pierden un vehículo se ocultan automáticamente.

**Actualizar.** Conserva el ID. Cambia la característica en el archivo de marca y su evidencia en `sources.json`, revisa las fichas que la citan y ajusta los datos derivados, como `range` si cambia el rendimiento. Para precio, usa `price` en MXN sin símbolos, `priceType` con valor `Contado` o `Precio de lista` y `priceCheckedAt`. Sincroniza la fecha y fuente en `sources.json` y añade la observación en `price-history.json`. Si ya existe una del mismo día, corrígela sin duplicarla. Conserva las anteriores.

**Comprobar.** Ejecuta `node --test tests/regression.test.cjs`. Revisa la tabla, Pros y contras y el histórico antes de publicar en `main`. Si una selección guardada oculta el auto nuevo, elige «Todas» y «Seleccionar visibles». Verifica el despliegue en GitHub Pages.

## Documentación

- [Recuperación de tablas (paso 04)](docs/recuperacion-tablas.md) — 258 valores recuperados.
- [Auditoría Chevrolet (05)](docs/auditoria-chevrolet.md) — datos, precio y matices pendientes.
- [Auditoría Nissan (06)](docs/auditoria-nissan.md).
- [Auditoría Kia (07)](docs/auditoria-kia.md).
- [Homologación (08)](docs/homologacion.md).
- [Auditoría transversal de pasos 01–08](docs/auditoria-pasos-01-08.md).
- [Fuentes y fechas (09)](docs/fuentes-y-fechas.md) — confirmación posterior del precio de contado de los dos Aveo.
- [Identidad visual (10)](docs/identidad-visual.md).
- [Fotografías (11)](docs/fotografias.md) — rutas de sustitución, créditos y referencias.
- [Tarjetas de vehículos (12)](docs/tarjetas-vehiculos.md).
- [Tablas comparativas (13)](docs/tablas-comparativas.md).
- [Navegación y filtros (14)](docs/navegacion-filtros.md).
- [Ventajas y desventajas (15)](docs/ventajas-desventajas.md).
- [Histórico de precios y mantenimiento](docs/historico-precios.md).
- [Auditoría de precios (16)](docs/auditoria-precios.md).
- [Costo-beneficio (17)](docs/costo-beneficio.md).
- [Servicios documentados de mantenimiento (18)](docs/costos-uso.md).

### Incertidumbres pendientes

Consultar cotizaciones finales con distribuidores; verificar atributos y métodos de medición pendientes sin convertir referencias parciales en hechos. La revisión técnica por campo se apoya en auditorías previas; no todos los valores constituyen una inspección física ni se volvieron a comprobar exhaustivamente en el paso 09. La validación simple de JSON está completada; la auditoría de v1.0 está documentada. La puntuación y el ranking opcional reflejan únicamente las ventajas visibles; no son una evaluación ponderada ni una recomendación absoluta.
