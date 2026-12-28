# Paso 18 — costos de combustible y mantenimiento

**Consulta:** 27/12/2026, México. Vista independiente: [Costos de uso](../costos-uso.html).

## Escenario reproducible

- Valores iniciales **ilustrativos**, no acordados ni cotizaciones de gasolina: 12,000 km/año, $24 MXN/L base, $26 MXN/L premium, tres años (36,000 km). Son editables. El precio premium se reserva al Magnite, cuyo catálogo indica mínimo 91 AKI. Para Chevrolet (mínimo 92 RON) y Kia (octanaje no registrado), el precio base es un supuesto, no una recomendación de grado de gasolina. Confirmar manual y precio local.
- Litros/año = km/año ÷ rendimiento combinado de laboratorio; gasto anual = litros × precio; promedio mensual = anual ÷ 12; período = anual × años. No se inventa consumo urbano ni se garantiza rendimiento real. Se redondea al mostrar, no al calcular.
- Se conservan los 11 vehículos y el orden de catálogo. No hay ranking ni puntuación. Ninguna cifra es un costo total de propiedad: excluye compra, seguro, tenencia/impuestos, reparaciones, desgaste, depreciación, gasolina futura/inflación y financiamiento.

## Mantenimiento programado básico

Los precios y enlaces están en `data/maintenance.json` y `data/sources.json`. Se valida la coincidencia por ID, año, versión, motor y caja del catálogo con el registro; eso no convierte una tarifa por familia en cotización específica de versión.

| Vehículo(s) | Intervalo y tarifa | Alcance |
|---|---|---|
| Aveo HB LT Plus CVT 2026 | [Chevrolet](https://www.chevrolet.com.mx/autos/2026-aveo-hb/maintenance): 6 mil km o 6 meses incluido; después precios desde $3,219 (12 mil), $2,779 (24/48 mil), $3,789 (36 mil), $4,849 (60 mil) | Tabla de automático; primer servicio incluido de aceite y filtro. Solo subtotal de hitos publicados alcanzados por distancia (más primero incluido por tiempo); no se conoce cobertura completa ni calendario posterior aplicable, no se ofrece suma combinada. |
| Aveo Sedán LT Plus CVT 2026 | [Manual oficial](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-aveo-sedan/mov/02-pdf/2026-aveo-nb-manual-de-propietario.pdf#page=149): primero 6 mil km/6 meses; siguientes 12 mil km/12 meses, uso normal | No se verificó precio oficial de esa carrocería. No se traslada tarifa de HB. Uso severo requiere intervalo menor. |
| Onix LS automático 2026, 1.0 turbo | [Manual](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-onix/mov/02-pdf/Manual-de-Propietario-2026.pdf#page=190): aceite/filtro 6 mil km/6 meses, otros trabajos con distintos intervalos | No se verificó tarifa directa oficial; no se adopta importe secundario ni se presupone precio cero. |
| Versa Sense/Advance CVT 2027 | [Nissan, primer servicio](https://www.nissan.com.mx/duenos-nissan/cuida-tu-nissan/servicios-de-mantenimiento/recomendaciones.html/nissan%20versa/2027/Gasolina/10000.html): 10 mil km/6 meses | Referencias sugeridas por modelo/año y gasolina, sin diferenciar versión o caja. Consultados seis servicios, hasta 60 mil km, IVA incluido, adicionales fuera de tarifa. |
| Magnite Advance CVT 2026 | [Nissan, primer servicio](https://www.nissan.com.mx/duenos-nissan/cuida-tu-nissan/servicios-de-mantenimiento/recomendaciones.html/nissan%20magnite/2026/Gasolina/10000.html): 10 mil km/6 meses | Mismo alcance que Versa; no se usan precios de éste. |
| K3 Sedán L/LX/EX, Hatchback EX 2027, 1.6 L; Sonet LX 2027, 1.5 L | [Manteleta oficial](https://www.kia.com/content/dam/kwcms/mx/es/pdf/service/Manteleta_de_Precios_General_Sept.pdf), vigente desde 01/09/2026: 10 mil km/6 meses | La tabla agrupa modelos por motor, no identifica año 2027 ni caja; tarifario nacional básico con IVA, mano de obra y refacciones originales; confirmar aplicación con agencia. 15 hitos por modelo hasta 150 mil km. |

**Método de proyección:** bajo uso uniforme desde vehículo nuevo, los perfiles Kia/Nissan presentan una referencia por secuencia de servicios. Número de vencimientos = piso de máx(distancia/intervalo km, meses/intervalo meses). Se suman las primeras N tarifas consecutivas (las visitas pueden adelantarse por tiempo); no se presupone que el fabricante cobre idéntica tarifa a menor kilometraje, ni que las coberturas sean equivalentes. Si faltan hitos no se calcula suma de combustible + mantenimiento. Se muestra el subtotal de tarifas conocidas, claramente parcial. Si falta evidencia aplicable, se indica por cotizar. Los precios no se extrapolan ni se multiplican por un promedio inventado.

**Verificación de la manteleta:** enlace actual de [Servicios Kia](https://www.kia.com/mx/owners/service-offers/kia-care-service-plans.html); se abrió el PDF de septiembre y se leyó visualmente su tabla (la edición anterior de abril no se usó). Se verificaron directamente las páginas Nissan de 10 a 60 mil km de ambos años; los enlaces de 70 a 100 mil no devolvieron datos, por ello no se extrapolan. Las rutas candidatas de mantenimiento de Aveo Sedán y Onix devolvieron 404; páginas de modelo/manual no permiten confirmar precios. Las cifras de combustible derivan de las fuentes técnicas existentes, no de recotización.

## Resultados del escenario inicial

| Vehículo | Gasolina/año MXN | Servicio básico 3 años MXN | Suma del período MXN |
|---|---:|---:|---:|
| Aveo HB | 15,824 | 9,787 parcial | — |
| Aveo Sedán | 16,000 | Por cotizar | — |
| Onix | 12,361 | Por cotizar | — |
| Versa Sense / Advance | 15,344 | 20,420 referencia | 66,451 |
| Magnite | 17,627 | 17,360 referencia | 70,241 |
| K3 Sedán L/LX/EX | 15,031 | 20,327 referencia | 65,421 |
| K3 Hatchback EX | 15,601 | 20,327 referencia | 67,131 |
| Sonet | 15,973 | 20,702 referencia | 68,622 |

El bajo rendimiento de laboratorio o la tarifa premium pueden alterar el gasto; el resultado no indica mayor o menor confiabilidad del modelo.

## Pruebas y continuidad

20 pruebas automatizadas (17 anteriores más 3 del paso 18) cubren fórmulas, edición de parámetros, combustible premium, identificación de versión, vencimientos, ausencia/partialidad de tarifas, ausencia de datos y navegación. Ejecutar `node --test tests/regression.test.cjs`. No se modificaron catálogos originales, historial, análisis ni las 31 filas. Prueba pública en navegador del commit [7b4b54f](https://github.com/JesusRiddle/AutoSelect/commit/7b4b54f596b1c2212340d509b17ddbbb829943a8): 11 filas, cambio de escenario a 20,000 km/2 años y premium $30/L, recálculo del Magnite a $45,758 de suma estimada, apertura del detalle de Aveo HB y revisión visual de escritorio. Las pruebas responsive integrales permanecen en el paso 24.
