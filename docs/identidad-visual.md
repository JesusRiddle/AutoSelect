# Paso 10 — Identidad visual AutoSelect

**Concepto:** automotriz, sobrio, preciso. Un comparador de compra, no un escaparate comercial. Se conserva la prioridad de lectura de cifras, sin banners, publicidad, decoración superflua o gráficos que dificulten la decisión.

## Sistema visual

| Token | Color | Uso |
|---|---|---|
| `--nav` | #102238 | Encabezado, navegación activa y cabecera de comparativa. |
| `--mint` | #61E0CC | Símbolo, acento de marca y navegación activa. |
| `--surface` | #FFFFFF | Superficies y tablas. |
| `--bg` | #F3F6FA | Fondo general. |
| `--ink` | #15263A | Texto principal y cifras. |
| `--muted` | #536579 | Información secundaria, referencias y pendientes. |
| `--accent` | #006F66 | Controles activos y enlaces. |
| `--pale` | #E7F8F4 | Selección de vehículos. |
| `--group` | #E4EDF4 | Encabezados de grupos. |
| `--success` | #12664F | Valores positivos. |
| `--danger` | #A33643 | Ausencia confirmada. |
| `--best` | #D9F4E8 | Valor superior cuando la lógica existente lo permite. |

El verde/rojo expresa disponibilidad, no una calificación del vehículo. Las etiquetas textuales se mantienen; no se depende solo del color. Los principales pares de texto y fondo tienen contrastes aproximados superiores a 4.5:1 (texto sobre navegación 15.32:1; menta sobre navegación 9.97:1; texto secundario sobre blanco 5.99:1; acento sobre blanco 6.06:1; texto verde sobre resaltado 5.94:1). No constituye una certificación WCAG integral.

## Logotipo

`assets/mark.png` es un monograma original raster de 192 × 192 píxeles: una A angular con trayectoria ascendente, en azul noche sobre menta. Funciona como símbolo de encabezado y favicon. Se combina con la denominación AutoSelect: Auto en blanco, Select en menta. Sin logotipos de fabricantes ni uso de recursos externos.

## Tipografía y componentes

- Inter si está instalado; de lo contrario Aptos o fuentes nativas del sistema, sin descargar tipografías externas.
- Cifras tabulares en precios, medidas y comparativas para facilitar lectura.
- Controles de 8 px de redondeo, tarjetas de 11–14 px, sombras discretas, separación consistente.
- Navegación común, foco visible y reducción de animaciones según preferencia del sistema.
- Se preservan el catálogo, filtros, selección, CSV, fuentes, lógica de datos, 31 características y estados de evidencia.

## Alcance

Aplicado a comparador y fuentes; sin agregar fotos de vehículos ni rediseñar estructura de fichas y tablas. Los siguientes pasos desarrollarán las fotos (11), tarjetas (12), tablas (13), navegación (14) y adaptación responsive integral (15). La base se mantiene usable en pantallas estrechas, pero la auditoría visual integral se realizará en los pasos posteriores.

**Ajuste anterior al paso 11:** el histórico de precios sustituye la página de fuentes en la navegación y reutiliza la misma identidad visual. Los enlaces documentales se integran en el encabezado de cada columna.
