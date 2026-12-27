# AutoSelect

Comparador de automóviles nuevos para el mercado mexicano. Aplicación estática sin dependencias, diseñada para GitHub Pages.

## Uso

- Selecciona una marca o todas las marcas.
- Activa o desactiva el filtro de finalistas.
- Selecciona los vehículos que deseas comparar. «Seleccionar visibles» y «Limpiar visibles» afectan únicamente a la marca y finalistas filtrados; las demás selecciones se conservan.
- Ordena por precio de referencia para contado, rendimiento o potencia.
- Activa «Solo diferencias» o exporta la comparativa a CSV.
- Consulta ficha técnica y fuente del precio desde el encabezado de cada vehículo. Abre «Histórico de precios» para comparar observaciones del mismo tipo y explorar la evolución de cada vehículo.

Para ejecutar localmente: `python -m http.server 8000` y abre `http://localhost:8000`. No abras index.html directamente mediante file://, pues la aplicación usa fetch para cargar JSON.

## Datos

- `data/chevrolet.json`, `data/nissan.json`, `data/kia.json`: catálogo separado por marca.
- `data/comparison-fields.json`: filas de la vista concisa y del CSV (grupos, orden, etiquetas y formatos).
- `data/fields.json`: diccionario amplio de atributos históricos y técnicos homologados; no se usa directamente para mostrar la comparativa.
- `css/styles.css` y `js/app.js`: presentación y comportamiento.
- `data/sources.json`: registro único de URLs, revisión de acceso y trazabilidad de las 31 características por vehículo; la comparativa muestra solo los enlaces útiles.
- `data/price-history.json`: observaciones de precio fechadas por ID de vehículo, sin promociones de crédito. Se consulta en `historico.html`.

Los datos iniciales se recuperaron de las comparativas del 27 de diciembre de 2026. Los tres catálogos (Chevrolet, Nissan y Kia) ya fueron auditados documentalmente; los datos no corroborados se mantienen pendientes. Hay 11 versiones, de las cuales 9 están marcadas como finalistas; K3 Hatchback EX TA y Sonet LX IVT pueden consultarse quitando el filtro.

### Mantenimiento

Cada vehículo tiene un ID único y un objeto de atributos. Agregar una versión nueva consiste en añadir un objeto al JSON de la marca. Agregar una característica requiere incorporar su clave al vehículo y una fila a comparison-fields.json si se desea mostrarla.

- Los valores numéricos no incluyen unidades en el JSON: las unidades están en el nombre de la fila.
- Un atributo pendiente se omite o se representa con null; false indica ausencia confirmada. «No aplica» es distinto de ambos. Los datos técnicos utilizan schemaVersion 2 (véase el informe de homologación).
- Los precios se guardan en MXN sin símbolos. `price` y `priceType` identifican contado publicado (`Contado`), lista oficial (`Precio de lista`) o referencia de contado recuperada sin matriz oficial por versión (`Referencia de contado`). Las etiquetas de precio indican directamente el tipo de referencia, sin asteriscos. Los dos últimos requieren cotización de contado; incluso un precio publicado puede cambiar al cotizar. No se incorporan ofertas de crédito en futuras auditorías. Los campos `promo*` anteriores quedan solo como historial y nunca alimentan tarjetas, orden de precios, tablas ni CSV.
- Al cotejar datos nuevos, actualizar el valor y su fecha en el catálogo, y el registro asociado en `data/sources.json`. Reutilizar IDs de fuentes existentes y mantener fecha de acceso separada de fecha de evidencia. Al verificar un nuevo precio, añadir una observación de ese mismo día y modalidad en `data/price-history.json` (o actualizar la observación de ese día), sin borrar registros anteriores. Véase [el mantenimiento del histórico](docs/historico-precios.md).

## Publicación

En GitHub: Settings → Pages → Deploy from a branch → main → /(root) → Save.

## Recuperación de datos (paso 04)

Se ampliaron las tablas de 49 a 87 características comparables y se incorporaron 258 valores recuperados de la conversación previa. Consulte [el informe de recuperación](docs/recuperacion-tablas.md) para conocer las cifras, cambios y límites.

## Auditoría de Chevrolet (paso 05)

Se cotejaron los tres Chevrolet 2026 con las fichas de México y documentación comercial. Véase [el informe de auditoría](docs/auditoria-chevrolet.md) para las fuentes, las diferencias y los datos pendientes. Las promociones documentadas antes del cambio de alcance se conservan como historial, excluidas de la aplicación.

## Auditoría de Nissan (paso 06)

Se cotejaron las versiones Versa Sense CVT 2027, Versa Advance CVT 2027 y Magnite Advance CVT 2026 con fichas y listas de precios oficiales. Véase [el informe de auditoría](docs/auditoria-nissan.md) para los resultados, fuentes y consultas pendientes. Se mantiene la vista de 31 características, sin ofertas de crédito.

## Auditoría de Kia (paso 07)

Se cotejaron K3 Sedán L TA, LX TA y EX TA, K3 Hatchback EX TA y Sonet LX IVT (2027). Véase [el informe de auditoría](docs/auditoria-kia.md) para las fuentes, discrepancias y precios de lista. Se conserva la selección de finalistas y las 31 características.

## Homologación (paso 08)

Las once versiones comparten unidades, nombres y tipos de dato. Motor y rines se componen a partir de atributos numéricos y categóricos; el acceso sin llave distingue manija y proximidad automática. La comparación y el CSV emplean la misma presentación y no destacan una mayor cajuela entre métodos de medición distintos o desconocidos. Véase [el contrato de datos y los resultados](docs/homologacion.md).

## Alcance de la comparativa

Se muestran 31 características: precio, motor y rendimiento, equipamiento, seguridad y dimensiones. Se combinan Android Auto y Apple CarPlay en una fila; se usa el tamaño real de pantalla cuando consta. Los datos adicionales siguen en los JSON de cada marca. Largo y alto en metros fueron verificados para los 11 vehículos; la Sonet LX se compara sin rieles; la altura con rieles está documentada en las notas de la unidad. Véase `dimensionsSource` en los JSON de Nissan y Kia. 

## Auditoría transversal de los pasos 01–08

Consulte [el informe de auditoría](docs/auditoria-pasos-01-08.md). Para ejecutar la regresión básica sin dependencias: `node --test tests/regression.test.cjs` (Node 20+). No reemplaza las validaciones formales y pruebas integrales de los pasos 24–25.

## Fuentes y fechas (paso 09)

Registro centralizado de 37 referencias (34 recuperadas, 3 conservadas sin recuperación en la revisión), 11 vehículos y 341 asociaciones de característica. Las tablas oficiales de Chevrolet permitieron confirmar el contado de los dos Aveo; los 8 Nissan/Kia conservan precio de lista. Véase [el informe](docs/fuentes-y-fechas.md). Las fuentes originales por vehículo se migraron al registro; no se duplican listas de URLs en los catálogos.

## Identidad visual (paso 10)

Sistema visual compartido por las dos páginas: azul noche, menta, superficies claras y tipografía de sistema. El logotipo y favicon original están en `assets/mark.png`; los tokens editables, en `css/styles.css`. Véase [la guía visual](docs/identidad-visual.md).

## Ajuste previo al paso 11 — Histórico de precios

La página de fuentes se retiró de la navegación y redirige al histórico. El registro de fuentes permanece íntegro en GitHub; cada columna del comparador tiene ficha técnica y fuente del precio. El histórico arranca con los 11 importes cotejados el 27/12/2026; no inventa variaciones ni mezcla modalidades. La actualización de precios se realiza mediante los JSON, no automáticamente. Véase [documentación](docs/historico-precios.md).

## Pendientes

- Confirmar cotizaciones de contado y atributos pendientes de las tres marcas con los distribuidores. Revisar los datos parciales/pendientes y obtener cotizaciones finales; el registro de evidencia está completado.
- Incorporar ranking ponderado cuando se confirme la cobertura de los datos y se definan pesos.
