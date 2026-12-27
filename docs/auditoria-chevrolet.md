# Paso 05 — Auditoría Chevrolet 2026 (México)

**Fecha:** 27 de diciembre de 2026.  
**Alcance:** exclusivamente Aveo Hatchback LT Plus CVT, Aveo Sedán LT Plus CVT y Onix LS TA. Se respetó el catálogo y los datos de Nissan/Kia.

## Resultado del cotejo

| Versión | Celdas previas | Nuevas | Recuperadas | Correcciones | Retiradas hasta confirmar |
|---|---:|---:|---:|---:|---:|
| Aveo Hatchback LT Plus automático | 36 | 77 | 45 | 2 | 4 |
| Aveo Sedán LT Plus automático | 19 | 77 | 58 | 2 | 0 |
| Onix LS automático | 33 | 77 | 44 | 1 | 0 |
| **Total Chevrolet** | **88** | **231** | **147** | **5** | **4** |

El esquema común pasa de 87 a 112 filas. Los campos se contabilizan por vehículo e incluyen valores derivados identificados como tales (autonomía teórica y precio promocional sin toma a cuenta).

## Hallazgos

| Característica | Aveo HB LT Plus | Aveo Sedán LT Plus | Onix LS TA |
|---|---:|---:|---:|
| Potencia (hp) | 98 | 98 | 116 |
| Torque (lb-pie) | 105 | 105 | 129 |
| Consumo ciudad (km/L) | 15.0 | 14.9 | 19.2 |
| Consumo carretera (km/L) | 24.5 | 24.3 | 31.6 |
| Consumo combinado (km/L) | 18.2 | 18.0 | 23.3 |
| Tanque (L) | 45 | 45 | 44 |
| Autonomía teórica (km) | 819 | 810 | 1,025 |
| Largo (m) | 4.170 | 4.490 | 4.474 |
| Ancho (m) | 1.695 | 1.695 | 1.730 |
| Altura (m) | 1.490 | 1.490 | 1.470 |
| Cajuela (L) | 304 | 475 | 469 |
| Rines | Aluminio bitono 15″ | Aluminio bitono 15″ | Acero 15″ |
| Frenos delante/detrás | Disco/disco | Disco/disco | Disco/tambor |
| Cámara y sensores traseros | Sí | Sí | No |
| Pantalla táctil de 8″ | Sí | Sí | No |
| CarPlay/Android Auto | Con cable | Con cable | No |

Los tres tienen seis bolsas de aire, ABS, estabilidad electrónica, TPMS e ISOFIX, confirmados para las versiones específicas. El Onix LS TA incorpora acceso sin llave mediante manijas y encendido por botón; OnStar de asistencia está incluido, pero no el hotspot 4G. En los dos Aveo las fichas no especifican botón de encendido ni acceso pasivo, y el manual incluye modalidades opcionales. Se conservan los antecedentes del HB en `historicalUnverified` sin presentarlos como hechos verificados. El volante de ambos Aveo se anuncia con ajuste de altura; no se confirmó profundidad. No inferimos dotaciones de una versión superior.

**Consumo**: cifras de pruebas oficiales de laboratorio, no un resultado garantizado de conducción. **Autonomía**: capacidad total del tanque × consumo combinado, redondeado, sin reserva; es un máximo teórico ilustrativo. La gasolina se registra en RON, como aparece en los manuales; no se convierte impropiamente a AKI o a etiquetas comerciales.

## Precios y condiciones

| Versión | Referencia contado previa (MXN) | Precio anunciado financiado (MXN) | Sin toma a cuenta: cálculo (MXN) |
|---|---:|---:|---:|
| Aveo HB LT Plus | 384,600 | 298,800 | 308,800 |
| Aveo Sedán LT Plus | 395,900 | 297,900 | 307,900 |
| Onix LS TA | 391,300 | 295,300 | 305,300 |

- Vigencia comercial publicada: 1 de diciembre de 2026 a 4 de enero de 2027.
- El descuento máximo anunciado contempla hasta $10,000 por entregar un vehículo a cuenta, condicionado a la aceptación y valuación de éste.
- El importe sin toma a cuenta es la suma aritmética de $10,000 al anuncio, no una cotización ni el costo total del financiamiento.
- Las modalidades de bono grande y meses sin intereses son alternativas excluyentes, no acumulables. El financiamiento depende de la aprobación y condiciones de GM Financial, disponibilidad y cotización.
- La tabla oficial de GM confirma directamente ambos precios del Onix. Para los Aveo las cifras previas coinciden con referencias comerciales de diciembre (tienda oficial Chevrolet / publicaciones de precios); los términos de la promoción fueron cotejados con GM. No se pudo verificar directamente la matriz oficial de precios por versión de los Aveo, por lo que se conserva la referencia de contado anterior y se indica su alcance.

## Discrepancias y pendientes

- El HB usaba una descripción incompleta de sus rines: la ficha LT Plus especifica aluminio bitono.
- El Sedán dejó de depender de extrapolaciones del HB: se documentan, entre otros, torque, cilindros, consumo, ABS, ISOFIX, TPMS, frenos de disco y conectividad.
- Onix: se distingue el radio con Bluetooth/USB de la pantalla de 8″, y OnStar de asistencia del hotspot Wi-Fi no disponible en LS. La ficha confirma entrada sin llave en manijas; no promete funciones automáticas de cercanía/alejamiento.
- Pesos Aveo: la web anuncia PBV de 1,530 y 1,550 kg para HB/Sedán; el manual en columnas CVT por carrocería indica masa total de 1,580 y 1,600 kg, y un campo que denomina peso útil de 1,170 y 1,190 kg. Queda pendiente confirmar el peso exacto para las unidades LT Plus y la definición de peso en vacío. El Onix publica PBV de 1,497 kg; se registra separado del peso en vacío.
- No se completan ADAS, encendido/acceso de Aveo, parámetros de masa, llantas Onix por versión ni otros atributos sin confirmación inequívoca. No se confunde ausencia de una mención con ausencia de una función.
- El ancho se etiqueta de forma neutra porque las fichas Chevrolet consultadas no especifican explícitamente la inclusión/exclusión de espejos. Se preservan tres decimales para dimensiones en metros.

## Fuentes oficiales consultadas

1. [Chevrolet México — ficha técnica Aveo HB 2026, columna LT Plus](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/fleet/02-pdf/fichas-tecnicas/2026/eficientes/ficha-tecnica-aveo-hb-2026-v2.pdf)
2. [Chevrolet México — ficha técnica Aveo Sedán 2026, columna LT Plus](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/fleet/02-pdf/fichas-tecnicas/2026/eficientes/ficha-tecnica-aveo-sedan-2026.pdf)
3. [Chevrolet México — ficha técnica Onix 2026, columna LS TA](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/fleet/02-pdf/fichas-tecnicas/2026/eficientes/ficha-tecnica-onix-2026-tld.pdf)
4. [Equipamiento y dimensiones Aveo Hatchback](https://www.chevrolet.com.mx/autos/auto-aveo-hatchback/especificaciones-automotriz), [Aveo Sedán](https://www.chevrolet.com.mx/autos/aveo-auto-tipo-sedan/especificaciones-automotriz) y [Onix](https://www.chevrolet.com.mx/autos/sedan-deportivo-onix/especificaciones-tecnicas).
5. [Manual del propietario Aveo 2026](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-aveo-sedan/mov/02-pdf/2026-aveo-nb-manual-de-propietario.pdf), págs. 156–162, motor, combustible, dimensiones y llantas; [manual Onix 2026](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-onix/mov/02-pdf/Manual-de-Propietario-2026.pdf), p. 139, combustible.
6. [Garantía Aveo HB](https://www.chevrolet.com.mx/cars/2026-aveo-hb), [Aveo Sedán](https://www.chevrolet.com.mx/autos/aveo-auto-tipo-sedan), [Onix](https://www.chevrolet.com.mx/autos/sedan-deportivo-onix).
7. [GM México — precios Onix](https://ppigmm.com.mx/servicios/html_gmds/2026/onix/CHONI01/precios.html) y [legales promociones automóviles 2026](https://ppigmm.com.mx/servicios/gmds/html/Chevrolet/2026/promociones.html/?category=Autos).

**Corroboración secundaria de precios de los Aveo:** [tienda oficial Chevrolet en Mercado Libre (HB)](https://www.mercadolibre.com.mx/vpp/MLM-5601445222-aveo-hatchback-2026-_JM), [Todo Sobre Autos, diciembre 2026 (Sedán)](https://www.todosobreautos.com/chevrolet-gmc-buick-precios-diciembre-2026/), [listado de precios de referencia](https://www.todosobreautos.com/mexico/chevrolet/precios/).

Consulta de todas las fuentes: 27/12/2026. El fabricante puede cambiar configuraciones y promociones. El JSON contiene las URLs por vehículo y notas de verificación. La auditoría se limita a fuentes documentales, no a inspección física de unidades.

**Ajuste de la auditoría transversal (pasos 01–08):** los dos Aveo se clasifican como `Referencia de contado` (**), no `Contado` confirmado, porque no se recuperó la tabla oficial por versión. Onix conserva `Contado` publicado. Las tres cifras se mantienen sin cambios; ninguna sustituye la cotización final de agencia.

**Cotejo posterior, paso 09 (27/12/2026):** se recuperaron en navegador las tablas oficiales incrustadas de [Aveo HB](https://www.chevrolet.com.mx/autos/auto-aveo-hatchback/precios-y-promociones) y [Aveo Sedán](https://www.chevrolet.com.mx/autos/aveo-auto-tipo-sedan/precios-y-promociones), fila LT Plus y columna Precio de Contado. Se confirman $384,600 y $395,900 respectivamente; las cifras no cambian, la modalidad pasa a `Contado`. La consulta no es una cotización final.
