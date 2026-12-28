# Tablas comparativas — paso 13

**Revisión: 27/12/2026.**

## Diseño

- Cabecera de vehículo en tres líneas: marca/año, modelo, versión (la misma jerarquía que las tarjetas). Sin enlaces ni imágenes.
- Tabla de ancho intrínseco mínimo: cada columna de vehículo se ajusta al texto de cabecera, respetando un mínimo legible y permitiendo que los valores largos se envuelvan. Sin truncamiento ni desplazamiento de toda la página. La primera columna de características permanece fija durante el desplazamiento horizontal.
- Los enlaces a ficha técnica, fuente del precio y galería oficial cuando corresponde se sitúan en una única última fila «Documentación» (elemento tfoot). Se conservan destino, etiqueta accesible y correspondencia por ID tras filtrar, ordenar o cambiar la selección.
- Se mantienen los grupos, las 31 características, unidades, precisión de los importes y valores, estados pendientes/ausencias/no aplicable, resaltados existentes y la lógica de solo diferencias.
- El CSV conserva las filas de características; no añade la documentación ni cambia su esquema. No se modifican los JSON de catálogos, campos, fuentes, fotografías ni histórico. El CSS nuevo se limita a la comparativa principal, no al histórico.

## Pruebas

- Nueve pruebas automatizadas de regresión aprobadas: 31 características, 341 valores, filtros, selección y CSV, fuentes y precios, y fotografías. Se verifican las tres líneas de cabecera, la fila final de fuentes por ID y su correspondencia al ordenar y activar Solo diferencias.
- La auditoría integral de dispositivos sigue reservada para el paso 24.

El paso 14 fue completado posteriormente (véase [Navegación y filtros](navegacion-filtros.md)).
