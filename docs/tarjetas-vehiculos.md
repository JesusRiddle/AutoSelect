# Tarjetas de vehículos — paso 12

**Revisión: 27/12/2026.**

## Diseño y decisiones

- Tarjetas independientes en cuadrícula adaptable, imagen superior de proporción 16:10, etiqueta de imagen provisional o alcance real.
- Jerarquía: marca/año, modelo, versión, precio MXN sin etiquetas adicionales para importes oficiales (modalidad conservada en los datos y notas de procedencia). Los dos datos breves de selección son potencia (hp) y rendimiento combinado (km/L), reutilizados del catálogo sin recalcular.
- Control de comparación nativo accesible por teclado y clic en toda la tarjeta; texto de selección y borde/contraste menta sincronizados. Selección persistente por ID, filtros y ordenamiento se mantienen.
- Las tarjetas no muestran promociones, rankings ni botones decorativos; tampoco se agregan filas a la tabla.
- Se mantiene el CSS compartido, icono y estética azul noche/menta. Las imágenes genéricas no representan los autos reales.

## Validación

- `node --test tests/regression.test.cjs`: nueve pruebas aprobadas, incluyendo datos de tarjetas, cambios de selección, filtros, CSV, 31 características y carga de imágenes.
- Se preservan los JSON de catálogo, fuentes, histórico y campos de comparación sin cambios.
- La comprobación de escritorio verifica el componente; la auditoría responsive integral corresponde al paso 24.

Siguiente: paso 13, refinamiento de las tablas, previa autorización.

## Paso 21 — favoritos

- La estrella es un botón independiente de la etiqueta de selección; marcarla o desmarcarla no cambia la comparativa ni el ranking.
- «Comparar favoritos» sustituye la selección por todos los favoritos, activa la marca «Todas» y conserva las tarjetas del catálogo. Deshabilitado cuando no hay favoritos.
- Se persisten únicamente IDs en `localStorage` (`autoselect-favorites`), separados de la selección. Se descartan duplicados e IDs que ya no existen; si el almacenamiento falla, se puede usar la función durante la sesión.
- El estado se indica con estrella llena/vacía y `aria-pressed`; no se usa verde (reservado para ventajas). Sin nuevos filtros, páginas ni archivos de datos.
- Pruebas: inclusión/exclusión, persistencia, independencia, comparación entre marcas y datos almacenados inválidos.
