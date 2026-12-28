# Paso 18 — servicios documentados de mantenimiento

**Consulta:** 27/12/2026, México. **Ajuste del 28/12/2026:** el usuario pidió retirar la vista independiente y el simulador; los servicios se muestran exclusivamente en la ficha correspondiente de [Pros y contras](../analisis.html). La antigua URL solo redirige, sin calculadora ni tabla de costos.

## Mantenimiento programado básico

Los precios y enlaces están en `data/maintenance.json` y `data/sources.json`. Se valida la coincidencia por ID, año, versión, motor y caja del catálogo con el registro; eso no convierte una tarifa por familia en cotización específica de versión.

| Vehículo(s) | Intervalo y tarifa | Alcance |
|---|---|---|
| Aveo HB LT Plus CVT 2026 | [Chevrolet](https://www.chevrolet.com.mx/autos/2026-aveo-hb/maintenance): 6 mil km o 6 meses incluido; después precios desde $3,219 (12 mil), $2,779 (24/48 mil), $3,789 (36 mil), $4,849 (60 mil) | Tabla de automático; primer servicio incluido de aceite y filtro. Hitos publicados y primer servicio incluido; no se conoce cobertura completa ni calendario posterior aplicable. |
| Aveo Sedán LT Plus CVT 2026 | [Manual oficial](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-aveo-sedan/mov/02-pdf/2026-aveo-nb-manual-de-propietario.pdf#page=149): primero 6 mil km/6 meses; siguientes 12 mil km/12 meses, uso normal | No se verificó precio oficial de esa carrocería. No se traslada tarifa de HB. Uso severo requiere intervalo menor. |
| Onix LS automático 2026, 1.0 turbo | [Manual](https://www.chevrolet.com.mx/content/dam/chevrolet/na/mx/es/index/cars/2026-onix/mov/02-pdf/Manual-de-Propietario-2026.pdf#page=190): aceite/filtro 6 mil km/6 meses, otros trabajos con distintos intervalos | No se verificó tarifa directa oficial; no se adopta importe secundario ni se presupone precio cero. |
| Versa Sense/Advance CVT 2027 | [Nissan, primer servicio](https://www.nissan.com.mx/duenos-nissan/cuida-tu-nissan/servicios-de-mantenimiento/recomendaciones.html/nissan%20versa/2027/Gasolina/10000.html): 10 mil km/6 meses | Referencias sugeridas por modelo/año y gasolina, sin diferenciar versión o caja. Consultados seis servicios, hasta 60 mil km, IVA incluido, adicionales fuera de tarifa. |
| Magnite Advance CVT 2026 | [Nissan, primer servicio](https://www.nissan.com.mx/duenos-nissan/cuida-tu-nissan/servicios-de-mantenimiento/recomendaciones.html/nissan%20magnite/2026/Gasolina/10000.html): 10 mil km/6 meses | Mismo alcance que Versa; no se usan precios de éste. |
| K3 Sedán L/LX/EX, Hatchback EX 2027, 1.6 L; Sonet LX 2027, 1.5 L | [Manteleta oficial](https://www.kia.com/content/dam/kwcms/mx/es/pdf/service/Manteleta_de_Precios_General_Sept.pdf), vigente desde 01/09/2026: 10 mil km/6 meses | La tabla agrupa modelos por motor, no identifica año 2027 ni caja; tarifario nacional básico con IVA, mano de obra y refacciones originales; confirmar aplicación con agencia. 15 hitos por modelo hasta 150 mil km. |

**Verificación de la manteleta:** enlace actual de [Servicios Kia](https://www.kia.com/mx/owners/service-offers/kia-care-service-plans.html); se abrió el PDF de septiembre y se leyó visualmente su tabla (la edición anterior de abril no se usó). Se verificaron directamente las páginas Nissan de 10 a 60 mil km de ambos años; los enlaces de 70 a 100 mil no devolvieron datos, por ello no se extrapolan. Las rutas candidatas de mantenimiento de Aveo Sedán y Onix devolvieron 404; páginas de modelo/manual no permiten confirmar precios.

## Verificación y continuidad

- Se conserva `data/maintenance.json` como fuente única de siete perfiles y se reutilizan los enlaces de `data/sources.json`. Los perfiles compartidos se muestran en cada versión aplicable sin copiar sus datos; se mantienen los estados parcial y pendiente.
- Las 25 pruebas de regresión cubren las once fichas y sus hitos, importes, fuentes, asociación por versión, datos inválidos/ausentes y retirada de la navegación de costos. Ejecutar `node --test tests/regression.test.cjs`.
- El simulador previo se conserva únicamente en el historial de Git ([implementación original](https://github.com/JesusRiddle/AutoSelect/commit/7b4b54f596b1c2212340d509b17ddbbb829943a8)), no en el sitio vigente.
