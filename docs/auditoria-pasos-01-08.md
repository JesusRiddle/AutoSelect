# Auditoría transversal — pasos 01 a 08

Fecha: 27/12/2026. Base: `fb5efe57b299351033ca693e3927fdc1d4c61738`.

## Revisión por etapa

| Paso | Resultado |
|---|---|
| 01 — Repositorio | Rama main, árbol y organización por marca comprobados. |
| 02 — Comparador | Casos límite de selección, persistencia, filtro de diferencias, CSV y errores de carga corregidos. |
| 03 — Pages | Archivos estáticos y rutas relativas correctos, sin dependencias para el sitio. La comprobación de despliegue remoto es independiente del commit. |
| 04 — Recuperación | Se preservan 11 versiones, 9 finalistas y todas las cifras auditadas. |
| 05 — Chevrolet | Dos Aveo reclasificados como referencia de contado histórica (**), pues no se recuperó matriz oficial por versión. Onix mantiene contado publicado. |
| 06 — Nissan | Se conservan precios de lista (*), matices y datos pendientes; combustible normalizado, incluyendo sin plomo para Magnite según auditoría. |
| 07 — Kia | Precios de lista (*), aspiración pendiente visible, altura Sonet sin rieles con nota, referencias de frenos y acceso conservadas. |
| 08 — Homologación | Comparación de métodos/capacidades, no aplicables, referencias, formatos y tipos revisados. |

## Correcciones y mejoras

- No se confunde un precio histórico con un precio publicado de contado. Se mantienen importes originales. Se excluyen ofertas financieras y monedas ajenas a MXN.
- Precios, motor y dimensiones tienen sus unidades, los datos parciales se indican explícitamente. La cajuela sin método identificado no se compara como diferencia confirmada; solo se consideran pares con el mismo método conocido.
- Se distinguen diferencias confirmadas por componente de acceso sin llave y conectividad. No se infiere ausencia de una función por una omisión en catálogo. Las referencias secundarias de frenos no generan diferencias confirmadas por sí solas.
- OnStar se almacena como null para marcas ajenas a GM y se presenta como «No aplica» (por marca), no como ausencia de servicio propio.
- Una selección individual conserva 31 filas aun si estaba activado «Solo diferencias». Una comparación sin diferencias confirmadas muestra un estado explícito y desactiva la exportación vacía.
- Botones de selección/limpieza explicitan su alcance visible; las demás marcas siguen seleccionadas. Se manejan almacenamiento bloqueado, JSON mal formado, IDs obsoletos y ausencia de datos.
- CSV comparte las mismas filas y textos de la tabla. Las cadenas que podrían interpretarse como fórmulas se escapan; se preservan indicadores de precios y referencias.
- Mejoras de foco, contraste, controles deshabilitados durante la carga y ajuste básico en pantallas muy estrechas. No se cambia la identidad visual ni se adelanta el rediseño.
- La fecha visible representa el rango de fechas de los catálogos, no presenta la fecha más reciente como la de todos.

## Resultados y límites

- 11 versiones, 9 finalistas, 31 filas, 341 celdas posibles. 16 celdas completamente pendientes (—) y 8 no aplicables (OnStar); hay información parcial y secundaria adicional. No se transforman en datos confirmados.
- 1 precio de contado publicado, 8 precios de lista y 2 referencias históricas de contado. Todos necesitan cotización final.
- Cinco pruebas de regresión con Node, incluidas comprobaciones de las 341 celdas e integración con DOM simulado: `node --test tests/regression.test.cjs`.
- Se revisó la coherencia con los informes de los pasos 04–08; no se recotizaron vehículos ni se volvió a consultar exhaustivamente cada URL. Consolidar cobertura y vigencia de las fuentes es el paso 09. La prueba visual real y la validación formal integral se mantienen en el plan.

**Dictamen:** apto para avanzar al paso 09. Las incertidumbres documentales no se ocultan ni se inventan datos.

**Ajuste posterior de presentación:** a petición del usuario, se retiró el aviso general amarillo y se sustituyeron los asteriscos de precios por etiquetas explícitas junto a los importes. Se preservan las modalidades y las cifras.
