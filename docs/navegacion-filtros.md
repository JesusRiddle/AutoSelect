# Paso 14 — Navegación y filtros existentes

**Revisión:** 27/12/2026.

## Alcance

- No se incorporan filtros ni criterios nuevos. Se conservan los botones de marca, ordenamiento, selección individual y masiva de visibles, Solo diferencias y exportación.
- La marca activa y el ordenamiento comparten una barra compacta. Los botones de marca conservan su nodo y foco de teclado; el estado aria-pressed se actualiza.
- El resumen distingue la selección visible del resto de las marcas; cambiar de marca no modifica selecciones ocultas. La clave de almacenamiento y la selección inicial permanecen.
- Enlaces internos entre vehículos y comparativa; en histórico, foco al abrir el detalle y enlace de regreso a evolución. Los títulos destino son enfocables sin incorporarlos al orden Tab.
- Sin cambios a los JSON, precios, histórico, imágenes, IDs, tabla ni estructura del CSV. La auditoría responsive integral queda en el paso 24.

## Verificación

- Nueve pruebas automatizadas: filtro real por marca, identidad del botón y aria-pressed, contadores visibles y ocultos, selección y persistencia; además de los casos previos de datos, fuentes, fotografías y CSV.
- El siguiente paso 15 requiere autorización: ventajas y desventajas de cada prospecto.
