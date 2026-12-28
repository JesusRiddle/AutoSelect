# Paso 15 — Ventajas y desventajas de cada prospecto

**Base documental:** 27/12/2026. 11 versiones, 114 puntos (48 ventajas, 44 desventajas y 22 comprobaciones).

## Metodología
- Análisis por versión y año, sin clasificar autos como finalistas ni asignar puntuación. Se distinguen escenarios de uso (estacionamiento, carga, comodidad cotidiana) de las especificaciones que los sustentan. No se garantiza experiencia de manejo, confiabilidad, gasto real, valor de reventa ni seguridad efectiva a partir de un dato de ficha.
- Comparaciones de precio calculadas con la base oficial registrada, sin promociones de crédito: 11,300 MXN entre Aveo; 37,000 entre Versa; 2,000 entre Magnite y Versa Advance; 37,100 entre K3 L y LX; 27,700 entre LX y EX; 11,400 entre EX y Sonet. No constituyen cotizaciones finales de agencia.
- Consumo de laboratorio, no ahorro real; no se extrapola urbano de Kia. Cajuela: se distinguen VDA, SAE y método no indicado. Frenos K3 L/LX: respaldo secundario explícito. Acceso EX por manija/proximidad, cámara Versa Sense, USB Magnite y encendido Aveo se conservan como comprobaciones, no ausencias.
- Garantías conforme a condiciones del fabricante. Equipamiento ADAS no equivale a seguridad efectiva ni reemplaza conducción atenta. Los datos de seguridad se limitan a equipamiento documentado.

## Fuentes y mantenimiento
- [Auditoría Chevrolet](auditoria-chevrolet.md), [Nissan](auditoria-nissan.md), [Kia](auditoria-kia.md) y [fuentes y fechas](fuentes-y-fechas.md) son la evidencia de partida; las referencias por vehículo y característica están en `data/sources.json`. No se realiza una nueva consulta comercial en este paso.
- Cada punto tiene título, explicación y hechos de respaldo (`id`, `year`, `version`, `key`, `value`); las diferencias de precio incluyen modalidad y moneda. El valor nulo representa un dato pendiente o no especificado, no una ausencia confirmada. El render marca los puntos desactualizados si cambia un valor, año o versión de respaldo, en vez de seguir mostrando una afirmación obsoleta. Al agregar/remover un vehículo se debe ampliar el registro.
- La vista separada está en `analisis.html`; el catálogo principal, JSON originales, histórico y 31 características no se alteran. Navegación común en las tres páginas; no se agregan filtros.

## Verificación
- Once pruebas de regresión aprobadas, incluida cobertura de 11 IDs, referencias exactas, cambios de precio/año, modalidades y protección contra referencias financieras. La auditoría responsive completa queda para el paso 24.
- Siguiente paso 16 solo por autorización expresa.

## Ajuste del 28/12/2026

Cada ficha integra al final «Servicios documentados», un detalle desplegable con las tarifas, notas, intervalos y fuentes del perfil de mantenimiento correspondiente. Los datos se leen de `data/maintenance.json` y `data/sources.json`; no se calcula combustible ni se duplican perfiles. Las versiones sin cotización conservan sus avisos. Véase [servicios documentados](costos-uso.md).
