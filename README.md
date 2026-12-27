# AutoSelect

Comparador de automóviles nuevos para el mercado mexicano. Aplicación estática sin dependencias, diseñada para GitHub Pages.

## Uso

- Selecciona una marca o todas las marcas.
- Activa o desactiva el filtro de finalistas.
- Selecciona los vehículos que deseas comparar.
- Ordena por precio de referencia, rendimiento o potencia.
- Activa «Solo diferencias» o exporta la comparativa a CSV.

Para ejecutar localmente: `python -m http.server 8000` y abre `http://localhost:8000`. No abras index.html directamente mediante file://, pues la aplicación usa fetch para cargar JSON.

## Datos

- `data/chevrolet.json`, `data/nissan.json`, `data/kia.json`: catálogo separado por marca.
- `data/fields.json`: grupos, orden, etiquetas y formatos de las filas de comparación.
- `css/styles.css` y `js/app.js`: presentación y comportamiento.

Los datos iniciales se recuperaron de las comparativas del 27 de diciembre de 2026. Son preliminares y todavía no han sido cotejados con fichas oficiales. Hay 11 versiones, de las cuales 9 están marcadas como finalistas; K3 Hatchback EX TA y Sonet LX IVT pueden consultarse quitando el filtro.

### Mantenimiento

Cada vehículo tiene un ID único y un objeto de atributos. Agregar una versión nueva consiste en añadir un objeto al JSON de la marca. Agregar una característica requiere incorporar su clave al vehículo y una fila a fields.json.

- Los valores numéricos no incluyen unidades en el JSON: las unidades están en el nombre de la fila.
- Un atributo no recuperado se omite o se representa con null; false significa que la tabla anterior indicó que no está disponible.
- Los precios se guardan en MXN sin símbolos. priceType identifica su modalidad y promoType identifica las condiciones de promoPrice. No se debe equiparar una promoción de crédito con un precio final financiado.
- Al cotejar datos nuevos, registrar la fecha, URL de la ficha oficial y notas de la versión; conservar las versiones de historial en Git.

## Publicación

En GitHub: Settings → Pages → Deploy from a branch → main → /(root) → Save.

## Recuperación de datos (paso 04)

Se ampliaron las tablas de 49 a 87 características comparables y se incorporaron 258 valores recuperados de la conversación previa. Consulte [el informe de recuperación](docs/recuperacion-tablas.md) para conocer las cifras, cambios y límites.

## Auditoría de Chevrolet (paso 05)

Se cotejaron los tres Chevrolet 2026 con las fichas de México y documentación comercial. Véase [el informe de auditoría](docs/auditoria-chevrolet.md) para las fuentes, las diferencias y los datos pendientes. Las promociones se conservan con su vigencia y condiciones.

## Pendientes

- Verificar fichas técnicas oficiales, completar atributos faltantes y vincular fuentes por vehículo.
- Incorporar ranking ponderado cuando se confirme la cobertura de los datos y se definan pesos.
