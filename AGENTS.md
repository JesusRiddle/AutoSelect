# AGENTS.md — AutoSelect

## Continuidad

Lee primero `README.md` y revisa la rama vigente. AutoSelect v1.0 está publicado. El 28/12/2026 quedó cerrado el plan de 28 etapas (27 completadas y la 22 omitida por decisión del usuario). El paso 28 simplificó el README. Mantén allí solo el uso y mantenimiento esencial. La auditoría de v1.0 está en [docs/fuentes-y-fechas.md](docs/fuentes-y-fechas.md). Las fotos provisionales se conservan hasta recibir las definitivas del usuario. No inventes tarifas ni cobertura de servicio. No hay otra etapa autorizada.

## Prioridad del usuario: KEEP IT SIMPLE

- En la comparativa no volver a agregar «Volver a vehículos», «Solo diferencias», «Exportar CSV» ni la explicación larga del resaltado verde, salvo petición expresa del usuario.

- La finalidad es mostrar al usuario y su familia los autos seleccionados en una sola tabla de un vistazo. La comparativa principal es el único objetivo del proyecto. Conservar las páginas secundarias restantes sin ampliarlas ni eliminarlas, salvo autorización expresa. No crear nuevas páginas, secciones ni comparativas.
- No sobreingeniería ni páginas, filtros, configuradores, datos duplicados o funciones adicionales por iniciativa propia. Resolver cada etapa con el cambio mínimo útil; proponer simplificar o descartar una etapa si no aporta a la decisión.
- Agregar o eliminar un auto debe ser sencillo: derivar resultados del catálogo, no crear listas fijas de vehículos ni exigir actualizaciones redundantes de múltiples archivos. Mantener la trazabilidad necesaria sin duplicar datos.
- Paso 19: el usuario aprobó una única fila de puntuación, un punto por cada ventaja verde, sin ponderaciones. Paso 20: ranking opcional en la tabla, empates con igual puesto y sin otra fila. Paso 21: estrellas y botón «Comparar favoritos», sin páginas ni filtros adicionales. Paso 22: omitido con autorización expresa. Paso 23: validación simple con pruebas existentes, sin nuevos esquemas externos. Paso 24: cambios mínimos de CSS y encabezados de grupo, verificados en móvil y tablet emulados. Paso 25 completado sin cambios de interfaz. Paso 26 completado sin modificar el sitio ni los datos.

## Reglas del proyecto

- Mantén una aplicación estática apta para GitHub Pages, sin backend, secretos ni dependencias externas innecesarias.
- Preserva los datos reales, IDs de vehículos y comparativa concisa de 31 características. No inventes datos o fechas ni completes pendientes por similitud. Al actualizar cualquier dato, revisar los puntos afectados de `data/prospect-analysis.json`; no cambiar sus hechos de respaldo sin revisar la redacción y la evidencia. No confundir opiniones de uso con mediciones ni convertir la puntuación simple en una evaluación ponderada sin autorización. El costo-beneficio compara importes y diferencias documentadas, sin ranking; conservar cálculos dinámicos y coherencia de fuentes e histórico. Todo vehículo del catálogo es elegible para comparar; no reincorporar clasificaciones o filtros de selección preferente.
- Solo precios de compra de contado o lista oficial sin condicionamiento a crédito; distinguir modalidades en datos y registro histórico. Nada de promociones financieras en el comparador, histórico, CSV o cálculos nuevos. No hagas pasar lista sin cotización como contado confirmado. Muestra únicamente el importe MXN de precios oficiales en tarjetas, tabla, CSV y resumen histórico; conserva la modalidad en JSON, notas de procedencia y detalle del histórico. Reserva la indicación de incertidumbre para referencias históricas no verificadas. La comprobación responsive de la tabla se completó en el paso 24.
- Fuentes registradas en `data/sources.json`; no reincorpores la página pública «Fuentes y fechas» ni avisos generales retirados por el usuario. Los dos enlaces por columna deben mantenerse en la última fila «Documentación», nunca en la cabecera. Las cabeceras siguen las tres líneas marca/año, modelo, versión; preservar columnas compactas.
- Mantén observaciones auténticas por fecha y modalidad en `data/price-history.json`. Las variaciones acumuladas y del último cambio requieren dos observaciones verificadas de la misma modalidad en el tramo actual; las referencias históricas no verificadas nunca generan variaciones. No duplicar observaciones del mismo día; no se recotiza ni automatiza por cuenta propia.
- Mantén identidad visual existente (azul noche/menta), los acentos por marca (Chevrolet azul turquesa, Nissan coral, Kia violeta) y el verde independiente para ventajas documentadas por rubro (un punto por ventaja verde, según docs/tablas-comparativas.md), lenguaje español de México, importes MXN, fechas DD/MM/AAAA en pantalla y YYYY-MM-DD en JSON.
- Para imágenes, verifica correspondencia con el modelo/año/carrocería y registra su procedencia y autorización; no atribuyas a una versión una imagen ilustrativa sin etiquetarla. No uses imágenes de vehículos que confundan identidades.
- Las mejoras al diseño no deben eliminar funcionalidad, información esencial o accesibilidad. Prioriza claridad y no agregues contenido ornamental redundante ni nuevos filtros sin autorización del usuario.

## Verificación y entrega

1. Lee los archivos relevantes y el README antes de editar; verifica la última revisión para preservar cambios ajenos.
2. Antes de cada etapa, presenta al usuario una propuesta concreta de alcance (qué se hará y qué no) y espera su aprobación expresa. Realiza únicamente el paso autorizado, registra las decisiones relevantes y los límites en documentación. Registra el avance aquí y actualiza el README solo cuando cambie el uso, la versión o el mantenimiento.
3. Ejecuta `node --test tests/regression.test.cjs` y verifica los casos funcionales/visuales afectados; añade regresiones apropiadas. Deriva los totales del catálogo activo. Mantén la verificación de fuentes, histórico, fotos, análisis y servicios de cada versión.
4. Usa commits atómicos en la rama `main` del repositorio autorizado, sin force push ni sobrescritura de cambios ajenos. Verifica la rama y el despliegue de GitHub Pages. Si no puedes verificar el despliegue, indica que sigue pendiente.
5. Responde en español, de forma compacta, con estado, cambios, limitaciones relevantes, enlace al sitio y siguiente paso. Avisa si quedan bloqueos o si faltan datos; nunca declares completado lo que no se comprobó.
