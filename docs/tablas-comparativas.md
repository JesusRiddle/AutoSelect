# Tablas comparativas — paso 13

**Revisión: 27/12/2026.**

## Diseño

- Cabecera de vehículo en tres líneas: marca/año, modelo, versión (la misma jerarquía que las tarjetas). Sin enlaces ni imágenes.
- Las columnas de vehículos tienen un mínimo de 118 px y se ajustan a las palabras del contenido. El texto se reparte en líneas equilibradas sin cortar palabras ni separar los paréntesis de cierre. Sin truncamiento ni desplazamiento de toda la página. La primera columna de características permanece fija durante el desplazamiento horizontal.
- Los enlaces a ficha técnica, fuente del precio y galería oficial cuando corresponde se sitúan en una única última fila «Documentación» (elemento tfoot). Se conservan destino, etiqueta accesible y correspondencia por ID tras filtrar, ordenar o cambiar la selección.
- Se mantienen los grupos, las 31 características, unidades, precisión de los importes y valores, estados pendientes/ausencias/no aplicable, resaltados existentes y la lógica de solo diferencias.
- El CSV conserva las filas de características; no añade la documentación ni cambia su esquema. No se modifican los JSON de catálogos, campos, fuentes, fotografías ni histórico. El CSS nuevo se limita a la comparativa principal, no al histórico.

## Pruebas

- Nueve pruebas automatizadas de regresión aprobadas: 31 características, 341 valores, filtros, selección y CSV, fuentes y precios, y fotografías. Se verifican las tres líneas de cabecera, la fila final de fuentes por ID y su correspondencia al ordenar y activar Solo diferencias.
- La verificación de la tabla en distintos anchos se documenta en el paso 24.

El paso 14 fue completado posteriormente (véase [Navegación y filtros](navegacion-filtros.md)).

## Ajuste posterior al paso 16

- Las tarjetas y cabeceras presentan acentos de identidad por marca: Chevrolet azul turquesa, Nissan coral, Kia violeta. El estado seleccionado sigue siendo explícito mediante el checkbox y el texto. No se ensanchan columnas ni se cambia el pie documental.
- El verde indica una ventaja en una fila, **no** un ganador general. Solo se comparan vehículos seleccionados y visibles con evidencia de campo `documentado` en `data/sources.json`. Sin ese registro no se marca ventaja. Empates en el valor ganador se resaltan todos cuando existe un valor distinto comparable; si todos empatan, no se resalta ninguno. Con un solo dato disponible tampoco se marca.
- Criterios: menor precio publicado (contado/lista oficial, excluidas referencias históricas); mayor potencia, torque, rendimiento urbano/combinado, tamaño de pantalla y bolsas de aire; presencia confirmada de equipamiento o seguridad; acceso automático sobre manija sobre ausencia; ambos sistemas de conectividad inalámbricos sobre ambos cableados sobre ausencia; aire acondicionado automático sobre manual/electrónico.
- En rines se prefiere el aluminio como equipamiento, no se premia el diámetro; en frenos traseros se prefiere disco como equipamiento, no se afirma una distancia de frenado menor. Estas preferencias son decisiones de presentación revisables. Los valores parciales, secundarios y desconocidos no son candidatos. Por ello no se marcan descansabrazos actualmente, cuya evidencia es parcial. OnStar no compite con servicios de otras marcas.
- Cajuela: se compara exclusivamente dentro de grupos de medición VDA o SAE documentados; puede haber ganadores independientes por método. No se dan ganadores por cilindrada, número de cilindros, transmisión, largo o altura, que dependen del uso y no constituyen una ventaja universal.
- Una leyenda visible explica el significado del verde; la ayuda de celda y etiqueta accesible identifican la ventaja. Se conserva la página de análisis y todas sus ventajas/desventajas. No se agrega filtro, puntuación agregada, ni ranking; no cambia el CSV ni los JSON.
- 14 pruebas de regresión incluyen color de marca en tarjetas/cabeceras, ganador de precio, pantallas empatadas, otras ventajas, criterios neutrales, referencias de precios excluidas, datos parciales y recálculo de posiciones tras ordenar.

Paleta aprobada después del paso 17: Chevrolet azul turquesa (#087D9C / #E0F2F8), Nissan coral (#BB513B / #FCE9E2), Kia violeta (#7053A2 / #EEE8F9). Los tonos de texto y selección son variantes más oscuras para conservar contraste; el verde de ventajas no cambia. La misma paleta se aplica en costo-beneficio.


## Paso 19 — puntuación simple

Por acuerdo del usuario, una única fila «Puntos (ventajas verdes)» suma un punto por celda verde de cada auto en las características mostradas. Empates en una ventaja suman un punto por vehículo; si todos los valores comparables son iguales, no suman. Con un solo vehículo no hay ventajas comparativas (0 puntos); si el registro de fuentes no está disponible se muestra «—». El recuento usa `bestCells` y se actualiza con selección, marca, orden y diferencias; incluye la misma fila en el CSV. No hay listas fijas de vehículos, ponderaciones, clasificación, nuevos filtros ni nuevos JSON. Es un recuento, no una medida de seguridad, calidad o conveniencia absoluta. Las 31 características y la última fila de Documentación se conservan.

Validación: 21 pruebas de regresión (incluyen correspondencia con celdas verdes, empates, selección, datos ausentes y auto nuevo de prueba). El paso 20 requiere autorización.


## Paso 20 — ranking simple

La opción «Ranking (comparativa)» del selector existente ordena las columnas de los vehículos visibles seleccionados por puntos descendentes; las tarjetas permanecen por marca para no cambiar de lugar al seleccionar. El puesto está en la misma fila «Puntos · puesto» (ejemplo: 10 · 1.º). Empates conservan su orden de catálogo y comparten puesto de competición (1, 1, 3); no se desempata por precio ni otro criterio. Si todos tienen 0 puntos, falta el registro de fuentes o solo hay un vehículo, no se muestra ningún puesto. El CSV conserva el mismo orden y texto de la fila. No se agrega página, fila ni archivo de datos. Es un orden por ventajas documentadas, no una recomendación de compra. 22 pruebas de regresión cubren orden, empates, fuentes ausentes, selección, modo solo diferencias y exportación. Siguiente paso 21 únicamente con autorización.

## Paso 24 — responsive

- Primera columna fija de 164 px en escritorio y adaptable entre 106 y 132 px en pantallas de hasta 680 px, para no desperdiciar espacio en la lectura de vehículos.
- Las cabeceras de vehículos pueden envolver texto en móvil; no se oculta ni trunca información. Los títulos de grupo se mantienen anclados a la izquierda de la tabla al desplazarla horizontalmente.
- El desplazamiento sigue contenido en la tabla; se conservan las 31 características, el resumen, los enlaces y los controles existentes. No se modifican los datos ni las vistas secundarias.
- Las 25 pruebas de regresión pasan; la estructura de las filas de grupo queda cubierta. Se comprobó en Chromium a 320, 390, 768, 1024 y 1366 px, al inicio y al final del desplazamiento horizontal. La página no desborda y la primera columna permanece fija. Se ajustó el espacio lateral de los datos para evitar partir «velocidades» en tablet.

## Ajuste posterior: simplificación de la comparativa

Se retiraron el filtro «Solo diferencias», la exportación CSV y el enlace de regreso a vehículos. La tabla muestra todas las características y conserva las ventajas verdes, la puntuación y el ranking.
