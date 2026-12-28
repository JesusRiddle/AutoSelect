# Paso 17 — análisis costo-beneficio

## Objetivo

Comparar lo que cambia por el dinero adicional o ahorrado, sin declarar un ganador global ni inventar una medida de calidad. La página independiente se enlaza desde toda la navegación; conserva el comparador original, los colores por marca, las 31 filas, pros y contras y el histórico.

## Metodología

- Base de inversión: menor importe publicado admisible de las 11 versiones, no necesariamente la compra recomendada. Diferencia = precio de cada versión menos base. Si hay empate, todas son base. Se mantiene el orden del catálogo, no un ranking.
- Precios válidos: MXN, entero positivo, modalidad Contado o Precio de lista, evidencia documentada por año, fuente oficial recuperada y última observación congruente en histórico (importe, moneda, modalidad, fecha, fuente y URL). Una referencia histórica, precio financiado, no documentado o incoherente no se utiliza; aparece sin dato. No se recotizan precios.
- Nueve contrastes propuestos por familia, carrocería, precio cercano o rendimiento. Diferencia = importe de la segunda opción menos el de la primera (negativa si cuesta menos). No son parejas excluyentes: cada versión sigue siendo elegible.
- Potencia y rendimiento combinado aparecen incluso si son iguales; torque y equipamiento se muestran si difieren y hay evidencia documentada en ambas versiones. Las diferencias numéricas se anotan junto al segundo valor. Los desconocidos/valores parciales no se transforman en ausencia; un desplegable indica rubros no comparables. Para cajuela se requiere el mismo método SAE/VDA documentado. Carrocería es un dato de identidad, no un criterio de superioridad. No se comparan prestaciones reales de carretera ni se infiere mayor calidad de un mayor precio.
- Los precios públicos son referencias para compra sin financiamiento, no cotizaciones finales; el rendimiento es de laboratorio. No se calculan costos de combustible, mantenimiento o propiedad hasta el paso 18; no se da puntuación hasta el 19 ni ranking hasta el 20.
- Los datos se leen directamente de catálogos, fuentes e histórico. Si se modifica un precio o característica, se actualiza el resultado al recargar; las reglas de coherencia impiden presentar un precio nuevo sin registro documental. No se duplica un JSON con cifras calculadas.

## Contrastes de la línea base 27/12/2026

| Primera opción → segunda opción | Diferencia MXN | Ejemplo de cambio documentado |
|---|---:|---|
| Aveo Hatchback LT Plus → Aveo Sedán LT Plus | +$11,300 | Carrocería, 18.20 → 18.00 km/L |
| Aveo Sedán LT Plus → Onix LS | −$4,600 | 98 → 116 hp; 18.00 → 23.30 km/L; se pierde cámara y pantalla |
| Versa Sense CVT → Advance CVT | +$37,000 | USB trasero, rines de acero a aluminio; mismos 118 hp y 18.77 km/L |
| K3 Sedán L TA → LX TA | +$37,100 | Cámara de reversa y rines de aluminio; mismos 121 hp y 19.16 km/L |
| K3 Sedán LX TA → EX TA | +$27,700 | Encendido por botón, volante en profundidad, LED diurnas y rines |
| K3 Sedán EX TA → Hatchback EX TA | $0 | Cajuela 544 → 390 L VDA; 19.16 → 18.46 km/L |
| Magnite Advance CVT → Sonet LX IVT | +$2,910 | 99 → 113 hp, disco trasero; se pierde acceso automático y encendido por botón |
| K3 Sedán LX TA → Versa Sense CVT | +$1,190 | Botón de encendido, pantalla 8 → 9″, sensores; rendimiento 19.16 → 18.77 km/L |
| K3 Sedán L TA → Onix LS | +$55,600 | 19.16 → 23.30 km/L, 121 → 116 hp; se pierde pantalla y conectividad |

La base mínima es el K3 Sedán L TA a $335,700. Todas las cifras de esta tabla corresponden a la línea base del 27/12/2026 y no son precios futuros. Cuando una característica está documentada solo en uno de los dos, no se presenta una ganancia o pérdida demostrada (p. ej., cámara del Versa Sense, frenos del K3 LX).

## Verificación y límites

16 pruebas de regresión cubren importes, diferencias positivas/negativas/nulas, precios excluidos, discrepancias de fuentes e histórico, nueve contrastes/once versiones, datos no comparables, renderizado y fallo de carga. No se modifica ningún JSON original ni el análisis de pros y contras. Las pruebas responsive integrales se mantienen en el paso 24.
