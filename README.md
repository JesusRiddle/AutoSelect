# AutoSelect

[**Abrir el comparador**](https://jesusriddle.github.io/AutoSelect/) · v1.0.3

Compara autos nuevos en México en una sola tabla. Los precios de contado o de lista oficial se muestran en MXN. La estrella marca tu favorito y resalta su columna en dorado. Cada celda verde suma un punto. Un guion indica un dato pendiente.

## Mantenimiento del catálogo

Edita `vehicles` en el archivo de [Chevrolet](data/chevrolet.json), [Nissan](data/nissan.json) o [Kia](data/kia.json) y actualiza `updatedAt` con la fecha real (`YYYY-MM-DD`). Conserva el mismo ID para cada versión.

- **Agregar** — Usa un ID único y registra la versión en [fuentes](data/sources.json), [histórico](data/price-history.json), [fotos](data/vehicle-photos.json), [pros y contras](data/prospect-analysis.json) y [servicios](data/maintenance.json). Deja pendientes los datos sin confirmar.
- **Actualizar** — Revisa la fuente y las fichas afectadas. Si cambia el precio, actualiza `price`, `priceType` y `priceCheckedAt`. Guarda una observación por fecha en el histórico sin borrar las anteriores.
- **Eliminar** — Retira el ID de los seis archivos y revisa las referencias en otras fichas. Conserva los recursos compartidos.

## Pruebas y vista local

Ejecuta estos comandos desde la raíz del proyecto con Node.js 20 o posterior y Python 3.

```sh
node --test tests/regression.test.cjs
python3 -m http.server 8000
```

Abre [localhost:8000](http://localhost:8000/). GitHub Pages publica desde `main`.
