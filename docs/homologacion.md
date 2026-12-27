# Paso 08 — Homologación de características

**Fecha:** 2026-12-27 · Mercado mexicano · esquema de datos 2.

## Alcance

Se homologaron 11 versiones (3 Chevrolet, 3 Nissan y 5 Kia; 9 finalistas). La vista conserva 31 características en cinco grupos. No se cambiaron precios, dimensiones, potencia, torque, rendimientos, IDs ni selección de finalistas. Este paso reorganiza lo auditado en los pasos 05–07; no añade mediciones ni verifica nuevas fuentes. Las auditorías y referencias originales siguen disponibles.

## Contrato de datos

| Atributo | Tipo y unidad | Regla |
|---|---|---|
| `price` | número, MXN | Contado confirmado o lista no condicionada; modalidad en `priceType`. Lista oficial y referencia histórica de contado identificadas con texto; solo la referencia histórica no verificada lleva «por confirmar». |
| `engineDisplacementL` | número, L | Cilindrada; motor mostrado con un decimal. |
| `engineAspiration` | texto o null | atmosférico, turbo o pendiente. |
| `cylinders`, `hp`, `torque` | número | Cilindros, hp, lb-pie. |
| `torqueRpmMin`, `torqueRpmMax` | número, rpm | Extremos del régimen de torque máximo; iguales para un único régimen. |
| `city`, `combined` | número, km/L | Rendimiento publicado; dos decimales en la vista, mayor valor significa más distancia por litro. |
| `length`, `height` | número, m | Tres decimales en la vista. No se cambia la precisión almacenada. |
| `trunk`, `trunkMethod` | número, L; texto o null | VDA, SAE o pendiente. No se convierten volúmenes entre métodos. |
| `wheelMaterial`, `wheelDiameterIn` | texto; número, pulgadas | Acero o Aluminio y diámetro del rin. |
| `wheelFinish` | texto opcional | Acabado reportado: tapón, bitono, maquinado, etc. |
| `hasTouchscreen`, `screenIn` | booleano; número, pulgadas | Ausencia de pantalla táctil no equivale a tamaño desconocido. |
| `androidAuto`, `carplay`, `wirelessAndroidAuto`, `wirelessCarplay` | booleano o null | Disponibilidad separada de modalidad cableada/inalámbrica. |
| `transmission` | texto | CVT, IVT (tipo CVT) o Automática de 6 velocidades, según ficha. |
| `airConditioning` | texto | Se distingue control electrónico de manual y de climatización automática. |

`engine` y `wheels` son ahora filas calculadas por el comparador a partir de los atributos anteriores, no claves de almacenamiento. El antiguo `torqueRpm` se reemplaza por sus extremos numéricos. El diccionario `data/fields.json` explica cada atributo; `data/comparison-fields.json` configura las filas visibles. Los campos promocionales históricos no se usan en la vista, el orden ni el CSV.

### Acceso sin llave

`keylessAccessMode` distingue los siguientes estados:
- `automatic`: apertura al aproximarse.
- `handle`: acceso pasivo mediante manija (no supone apertura automática).
- `none`: ausencia confirmada.
- `automatic_no_handle_unknown`: apertura automática no disponible, mecanismo en manija por verificar.
- `secondary_method_unknown`: presencia indicada por fuente secundaria, mecanismo por verificar.
- `null`: sin confirmación.

`proximity` representa específicamente apertura automática; `entryKeyless` conserva el estado del acceso pasivo según la información disponible. No se deduce acceso sin llave de la llave inteligente ni del botón de encendido. En Onix LS se corrige el anterior uso ambiguo de `proximity=true`: la manija sí está documentada, la apertura automática no.

### Incertidumbre y comparaciones

- `true` = sí confirmado; `false` = ausencia confirmada; `null` o clave omitida = pendiente (—).
- «No aplica» es distinto de «No»: por ejemplo, OnStar es específico de Chevrolet; no evalúa servicios equivalentes de otras marcas.
- Solo diferencias ignora los pendientes y no aplicables; sí reconoce diferencias confirmadas en componentes de un mecanismo parcialmente documentado.
- El mayor volumen de cajuela no se destaca cuando falta el método de algún vehículo comparado o los métodos difieren. Solo diferencias exige al menos dos capacidades distintas medidas con el mismo método conocido.
- El acabado de rines se conserva como detalle y no genera diferencias en una fila cuyo alcance es material y diámetro.
- La potencia, torque, dimensiones y rendimientos se muestran en sus unidades publicadas; no se equiparan RON y AKI.
- Las aspiraciones sin confirmar (Kia) se mantienen pendientes, igual que las capacidades de acceso no documentadas y los métodos de cajuela no identificados.

## Comprobación

Se comprobaron los 11 IDs, 9 finalistas, 31 filas, precios y cifras auditadas preservadas, tipos de datos, formato afectado, y coherencia de los filtros y resaltados. No sustituye la prueba visual completa del paso 25.

**Ajustes posteriores:** véase [auditoría transversal](auditoria-pasos-01-08.md), que corrige modalidades de precio Chevrolet, comparabilidad, estados nulos y casos límite.

## Siguiente paso

Paso 09: consolidar URLs oficiales, cobertura específica por atributo y fechas de actualización; mantener como referencias los precios de lista hasta cotizar de contado.
