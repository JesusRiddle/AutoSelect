# AutoSelect

Comparador de automóviles nuevos para el mercado mexicano, con seguimiento de precios de compra de contado. Sitio estático sin dependencias (HTML, CSS, JavaScript y JSON), publicado con GitHub Pages.

- **Repositorio:** [JesusRiddle/AutoSelect](https://github.com/JesusRiddle/AutoSelect)
- **Sitio:** [Comparador](https://jesusriddle.github.io/AutoSelect/)
- **Histórico:** [Histórico de precios](https://jesusriddle.github.io/AutoSelect/historico.html)

## Estado y punto de continuación

**Actualización:** 27/12/2026. **10 de 27 pasos completados (37%). Paso 11 en curso — fotografías incorporadas parcialmente (9/11 versiones).** Los ajustes solicitados después del paso 10 ya quedaron implementados y comprobados en la publicación.

- 11 versiones, 9 finalistas; **31 características** visibles (precio, motor y rendimiento, equipamiento, seguridad, dimensiones).
- Comparador funcional, filtros por marca/finalistas, selección persistente, ordenamiento, solo diferencias, CSV.
- Enlaces a ficha técnica y fuente del precio en la cabecera de cada columna.
- Identidad visual azul noche/menta, fondos claros, monograma original y favicon.
- Histórico de precios por marca/vehículo, con gráfica, variación en MXN y porcentaje, fechas, fuente y modalidad. Línea base: **11 observaciones reales del 27/12/2026**; aún no hay una segunda observación comparable. No se actualiza automáticamente.
- Registro de fuentes centralizado: 37 referencias, 34 recuperadas en la revisión, 3 no recuperadas; 341 asociaciones de evidencia (290 documentadas, 23 parciales, 4 secundarias, 16 pendientes y 8 no aplicables).
- Último cambio funcional verificado: [`346e82e`](https://github.com/JesusRiddle/AutoSelect/commit/346e82ee6b1547c957f59e660725b377d32ff812), [despliegue correcto](https://github.com/JesusRiddle/AutoSelect/actions/runs/52177803336). Ocho pruebas de regresión aprobadas en ese hito. Tras incorporar las fotos, nueve pruebas locales aprobadas. [Commit funcional del paso 11](https://github.com/JesusRiddle/AutoSelect/commit/377d18051c83474bef28479e596605dc558b4034) y [despliegue correcto](https://github.com/JesusRiddle/AutoSelect/actions/runs/52179319937): ocho WebP publicados y verificados byte a byte; carga real de las nueve fotos, filtros y selección comprobados en navegador. No es aún una versión 1.0.

### Paso 11 en curso: fotografías

Incorporar fotografías fieles a los vehículos evaluados, atendiendo año-modelo, carrocería y, cuando sea posible, la versión. Preferir imágenes oficiales o provistas/autorizadas por el usuario cuya utilización esté permitida. Registrar procedencia y alcance (si la imagen corresponde al modelo pero no a la versión, identificarla como ilustrativa). No presentar imágenes generadas o de otras versiones como fotografías exactas. Mantener rutas y assets editables; optimizar peso, tamaños y carga; no modificar datos ni adelantar el rediseño integral de tarjetas del paso 12. Verificar que las imágenes no fallen en GitHub Pages. No avanzar al paso 12 hasta que el usuario lo indique.

Implementación: ocho imágenes WebP locales con licencia abierta, para nueve versiones; todas identificadas como ilustrativas. Las dos versiones Versa 2027 tienen un estado pendiente y enlace de galería oficial. Créditos y límites: [docs/fotografias.md](docs/fotografias.md). La estructura, los datos y el histórico se mantienen. El cierre del paso queda pendiente de fotos autorizadas del Versa y confirmación de las referencias ilustrativas.

## Plan de trabajo (27 pasos)

| Paso | Objetivo | Estado |
|---:|---|---|
| 01 | Crear el repositorio | ✅ Completado |
| 02 | Construir el comparador inicial | ✅ Completado |
| 03 | Habilitar GitHub Pages | ✅ Completado |
| 04 | Recuperar tablas previas de Chevrolet, Nissan y Kia | ✅ Completado |
| 05 | Auditar Chevrolet | ✅ Completado |
| 06 | Auditar Nissan | ✅ Completado |
| 07 | Auditar Kia | ✅ Completado |
| 08 | Homologar características, unidades y terminología | ✅ Completado |
| 09 | Consolidar fuentes oficiales y fechas de actualización | ✅ Completado |
| 10 | Diseñar la identidad visual | ✅ Completado |
| **11** | **Incorporar fotografías de los vehículos** | **🟡 En curso (9/11)** |
| 12 | Rediseñar tarjetas de vehículos | ⬜ Pendiente |
| 13 | Refinar tablas comparativas | ⬜ Pendiente |
| 14 | Mejorar navegación y filtros | ⬜ Pendiente |
| 15 | Adaptación responsive integral (móvil, tablet, escritorio) | ⬜ Pendiente |
| 16 | Ventajas y desventajas de cada prospecto | ⬜ Pendiente |
| 17 | Refinar y auditar precios de contado e histórico (sin financiamiento) | ⬜ Pendiente |
| 18 | Análisis costo-beneficio | ⬜ Pendiente |
| 19 | Costos de combustible y mantenimiento | ⬜ Pendiente |
| 20 | Sistema de puntuación con criterios acordados | ⬜ Pendiente |
| 21 | Ranking comparativo | ⬜ Pendiente |
| 22 | Gestión de favoritos, finalistas y descartados | ⬜ Pendiente |
| 23 | Ficha individual de cada vehículo | ⬜ Pendiente |
| 24 | Validación formal de los JSON | ⬜ Pendiente |
| 25 | Pruebas integrales funcionales y visuales | ⬜ Pendiente |
| 26 | Documentación y mantenimiento definitivo | ⬜ Pendiente |
| 27 | Auditoría integral y publicación de v1.0 | ⬜ Pendiente |

**Hitos adicionales completados:** auditoría transversal de pasos 1–8 y ajustes posteriores al paso 10 (retirar la página pública de fuentes, enlaces por columna e histórico). No incrementan la numeración. El paso 17 original consideraba financiamiento; fue reemplazado por el enfoque exclusivamente de contado indicado por el usuario. La implementación básica del histórico ya existe; el paso 17 servirá para su refinamiento y verificación comercial.

## Catálogo inicial

Referencias consultadas el 27/12/2026; importes en MXN. Para cifras vigentes, consultar los JSON y el histórico, que son los datos de trabajo (no esta tabla de contexto).

| Marca | Versión / año | Precio inicial | Modalidad | Finalista |
|---|---|---:|---|:---:|
| Chevrolet | Aveo Hatchback LT Plus CVT 2026 | $384,600 | Contado publicado | Sí |
| Chevrolet | Aveo Sedán LT Plus CVT 2026 | $395,900 | Contado publicado | Sí |
| Chevrolet | Onix LS TA 2026 | $391,300 | Contado publicado | Sí |
| Nissan | Versa Sense CVT 2027 | $373,990 | Lista oficial | Sí |
| Nissan | Versa Advance CVT 2027 | $410,990 | Lista oficial | Sí |
| Nissan | Magnite Advance CVT 2026 | $408,990 | Lista oficial | Sí |
| Kia | K3 Sedán L TA 2027 | $335,700 | Lista oficial | Sí |
| Kia | K3 Sedán LX TA 2027 | $372,800 | Lista oficial | Sí |
| Kia | K3 Sedán EX TA 2027 | $400,500 | Lista oficial | Sí |
| Kia | K3 Hatchback EX TA 2027 | $400,500 | Lista oficial | No |
| Kia | Sonet LX IVT 2027 | $411,900 | Lista oficial | No |

Los ocho precios de lista Nissan/Kia son referencias para compra de contado, no cotizaciones finales de distribuidor. Los tres Chevrolet tienen una columna oficial de contado confirmada. Ninguno representa un importe financiado.

## Preferencias y decisiones que se deben preservar

- **Únicamente precios para compra de contado.** Excluir ofertas condicionadas a crédito, toma a cuenta, intereses, bonos financieros, etc. No confundir precio de lista con precio de contado cotizado. Indicarlos directamente con texto, sin asteriscos.
- Tablas concisas: conservar las 31 características, incluyendo largo y altura en metros. No agregar filas, banners ni advertencias generales innecesarias sin solicitud del usuario. Los atributos detallados y fuentes se conservan en los JSON.
- Los estados desconocidos no son ausencias confirmadas: `null` u omitido = pendiente; `false` = ausencia confirmada; «No aplica» es distinto.
- Diferenciar apertura por manija, proximidad automática y encendido por botón; conectividad cableada/inalámbrica; métodos VDA y SAE de medición de cajuela. No inferir equipamiento ni comparar volúmenes con métodos incompatibles como si fueran equivalentes.
- La página «Fuentes y fechas» fue retirada a petición del usuario. Se conserva `data/sources.json` como respaldo documental y los dos enlaces útiles por columna. `fuentes.html` solo redirige al histórico.
- El histórico contiene observaciones verificadas, nunca registros inventados. No mezclar modalidad de lista, referencia histórica o contado publicado al calcular variaciones. No iniciar automatizaciones o recotizaciones sin petición del usuario.
- Mantener los 11 IDs originales y los 9 finalistas salvo decisión expresa. Se trabajan los pasos de uno en uno; informar hallazgos o inconsistencias, implementar correcciones y verificar antes de pedir avanzar al siguiente.

## Archivos y arquitectura

| Ruta | Propósito |
|---|---|
| `index.html`, `js/app.js` | Comparador, filtros, selección y CSV |
| `historico.html`, `js/history.js` | Consulta y gráfica del histórico de precios |
| `fuentes.html` | Redirección de la página retirada al histórico |
| `css/styles.css`, `assets/mark.png` | Estilos, tokens de identidad y monograma/favicon |
| `data/chevrolet.json`, `data/nissan.json`, `data/kia.json` | Catálogos por marca (schemaVersion 2) |
| `data/comparison-fields.json` | Configuración de las 31 filas visibles y del CSV |
| `data/fields.json` | Diccionario amplio de atributos técnicos e históricos |
| `data/sources.json` | Registro único de enlaces, fuentes y evidencia por ID y característica |
| `data/price-history.json` | Observaciones fechadas de precios por ID, moneda, modalidad y fuente |
| `data/vehicle-photos.json`, `assets/vehicles/` | Registro de fotografías, autorización y WebP locales |
| `tests/regression.test.cjs` | Nueve pruebas automatizadas de regresión |
| `docs/` | Informes de recuperación, auditorías, homologación, fuentes, identidad e histórico |

## Uso y mantenimiento

- Selecciona marca y finalistas, vehículos, ordenamiento, «Solo diferencias» o exportación CSV. Seleccionar/limpiar afecta solo a los vehículos visibles y conserva las demás selecciones.
- En cada columna, consulta enlaces a ficha técnica y precio. En el histórico, selecciona una marca y vehículo para ver los registros y la gráfica.
- Para ejecutar localmente: `python -m http.server 8000` y abrir `http://localhost:8000/`. No abrir directamente mediante `file://`.
- Pruebas sin dependencias (Node 20+): `node --test tests/regression.test.cjs`. Las pruebas incluyen las 341 celdas, selección y CSV con DOM simulado, integridad de fuentes, precio histórico, cambios de modalidad, fotografías, créditos y fallos de carga.

### Actualización de precios y especificaciones

1. Identificar la misma versión, año-modelo y moneda; verificar el campo de precio de contado publicado o lista oficial. No mezclar datos de versiones distintas.
2. Actualizar los valores y sus fechas en el JSON de marca, y sus registros de evidencia asociados en `data/sources.json`. Diferenciar fecha de evidencia y fecha de acceso; reutilizar identificadores de fuente siempre que corresponda.
3. Para precio, usar `price` numérico en MXN, `priceType` (`Contado`, `Precio de lista` o `Referencia de contado`) y `priceCheckedAt`. No usar `promo*` para ninguna vista nueva: esos campos solo son antecedentes de auditoría histórica.
4. Añadir una observación fechada real al ID del vehículo en `data/price-history.json`; no borrar ni reconstruir observaciones previas. Si se vuelve a comprobar el mismo día, actualizar la observación de ese día, preservando los cambios en Git.
5. Los precios y dimensiones no incluyen unidades en el JSON; las unidades se definen en las etiquetas de la comparativa. Una característica nueva requiere su clave en el catálogo y, si debe mostrarse, acuerdo del usuario y actualización de `data/comparison-fields.json`.
6. Ejecutar pruebas, revisar diff y publicar sin sobrescribir cambios ajenos. GitHub Pages usa `main` y raíz del repositorio. Verificar estado del despliegue y, cuando sea posible, funcionalidad real; no presentar un commit como despliegue confirmado si sigue en espera.

## Documentación

- [Recuperación de tablas (paso 04)](docs/recuperacion-tablas.md) — 258 valores recuperados.
- [Auditoría Chevrolet (05)](docs/auditoria-chevrolet.md) — datos, precio y matices pendientes.
- [Auditoría Nissan (06)](docs/auditoria-nissan.md).
- [Auditoría Kia (07)](docs/auditoria-kia.md).
- [Homologación (08)](docs/homologacion.md).
- [Auditoría transversal de pasos 01–08](docs/auditoria-pasos-01-08.md).
- [Fuentes y fechas (09)](docs/fuentes-y-fechas.md) — confirmación posterior del precio de contado de los dos Aveo.
- [Identidad visual (10)](docs/identidad-visual.md).
- [Fotografías (11)](docs/fotografias.md) — créditos y pendientes.
- [Histórico de precios y mantenimiento](docs/historico-precios.md).

### Incertidumbres pendientes

Consultar cotizaciones finales con distribuidores; verificar atributos y métodos de medición pendientes sin convertir referencias parciales en hechos. La revisión técnica por campo se apoya en auditorías previas; no todos los valores constituyen una inspección física ni se volvieron a comprobar exhaustivamente en el paso 09. El diseño básico móvil existe, pero las pruebas responsive completas, validación formal y auditoría v1.0 siguen pendientes en el plan. No hay ranking ponderado hasta acordar criterios con el usuario.
