# Tarjetas de vehículos

La tarjeta muestra la foto con su alcance, marca, año, modelo, versión y precio en MXN. Potencia y rendimiento se consultan en la tabla. La cuadrícula usa dos columnas en móvil y se adapta al espacio disponible en escritorio.

La casilla y el fondo tenue de la marca indican la selección. Un clic en la tarjeta o la barra espaciadora en la casilla cambia el estado sin mover el foco. El contorno aparece al navegar con teclado.

## Favoritos

- La estrella es un botón independiente de la etiqueta de selección; marcarla o desmarcarla añade o retira el marco dorado de la columna correspondiente sin cambiar la selección ni el ranking.
- «Comparar favoritos» sustituye la selección por todos los favoritos, activa la marca «Todas» y conserva las tarjetas del catálogo. Deshabilitado cuando no hay favoritos.
- Se persisten únicamente IDs en `localStorage` (`autoselect-favorites`), separados de la selección. Se descartan duplicados e IDs que ya no existen; si el almacenamiento falla, se puede usar la función durante la sesión.
- El estado se indica con estrella llena/vacía y `aria-pressed`; no se usa verde (reservado para ventajas). Sin nuevos filtros, páginas ni archivos de datos.
- Pruebas: inclusión/exclusión, persistencia, independencia, comparación entre marcas y datos almacenados inválidos.
