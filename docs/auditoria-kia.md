# Paso 07 — Auditoría Kia México
**Fecha:** 27/12/2026. Cinco versiones 2027, de ellas tres finalistas. Catálogos oficiales y tablas públicas de precios, sin incorporar bonos de financiamiento. Se verificó visualmente la matriz impresa de cada ficha para interpretar las columnas y los pares de marcas (por ejemplo, USB delanteros/traseros).

## Precios públicos
| Vehículo | Precio de lista MXN | Finalista |
|---|---:|---|
| K3 Sedán L TA | 335,700 | Sí |
| K3 Sedán LX TA | 372,800 | Sí |
| K3 Sedán EX TA | 400,500 | Sí |
| K3 Hatchback EX TA | 400,500 | No |
| Sonet LX IVT | 411,900 | No |

Coinciden con la lista de Kia México y con las cifras previas. Son referencias para compra de contado, no ofertas finales confirmadas por un distribuidor; no se usan descuentos condicionados a financiamiento.

## Hallazgos técnicos relevantes
| Especificación | K3 L TA | K3 LX TA | K3 EX TA | K3 HB EX TA | Sonet LX IVT |
|---|---|---|---|---|---|
| Motor | 1.6 L | 1.6 L | 1.6 L | 1.6 L | 1.5 L |
| HP / lb-pie | 121 / 111 | 121 / 111 | 121 / 111 | 121 / 111 | 113 / 106 |
| Mixto (km/L) | 19.16 | 19.16 | 19.16 | 18.46 | 18.03 |
| Encendido por botón | No | No | Sí | Sí | No |
| Cámara de reversa | No | Sí | Sí | Sí | Sí |
| Sensores estacionamiento | No | No | No | No | Sí, delantero/trasero |
| Ajuste de profundidad de volante | No | No | Sí | Sí | Pendiente |
| Descansabrazos central | No | No | No | No | Sí |
| USB trasero | No | No | No | No | Sí |
| DRL LED | No | No | Sí | Sí | No |
| Rines | Acero 15″ | Aluminio 15″ | Aluminio 16″ | Aluminio 16″ | Aluminio 16″ |
| Frenos traseros | Tambor (ref.) | Tambor (ref.) | Disco | Disco | Disco |
| Largo / alto (m) | 4.545 / 1.475 | 4.545 / 1.475 | 4.545 / 1.475 | 4.295 / 1.475 | 4.110 / 1.610 |
| Cajuela VDA (L) | 544 | 544 | 544 | 390 | 374 |

## Interpretación y límites
- El K3 L **TA** utiliza motor 1.6 L de 121 hp; el L **TM** es la versión con 1.4 L de 98 hp. No se extrapolan motores de la otra transmisión. Los EX sedán/HB tienen discos en las cuatro ruedas. Para L/LX la ficha oficial indica que no tienen cuatro discos y una ficha secundaria por versión confirma tambores traseros; se identifica como referencia secundaria en vista y CSV.
- El catálogo visual de K3 p. 6 indica ausencia de descansabrazos central y de puertos USB traseros en las cuatro versiones seleccionadas; sí hay dos USB delanteros. Los dos EX tienen llave inteligente y botón de arranque. Fuentes secundarias confirman acceso sin llave, pero el método exacto (manija/automático al acercarse) no se certifica para 2027.
- El Sonet LX IVT tiene cámara, sensores delanteros/traseros, descansabrazos central y USB traseros según catálogo impreso p. 6. El cuadro web omite la fila de sensores, de modo que se usa la ficha oficial impresa. No tiene el equipamiento avanzado del SX (incluida llave inteligente con botón). Se confirma volante de altura ajustable; profundidad sin desglose.
- Sonet LX: comparación a 1.610 m sin rieles; 1.642 m es la altura con rieles presentados en versiones superiores. Verificar accesorios instalados en la unidad. K3 Hatchback EX mide 1.475 m; la altura 1.495 m es de EX Pack/GT-Line.
- Las fichas de Kia especifican consumo combinado de laboratorio, no los ciclos urbanos y de carretera por separado. No se incluyen estimaciones de terceros en esos campos; algunas no coinciden con el rendimiento combinado. La autonomía en JSON es el cálculo teórico de mixto × tanque.
- K3 LX, EX sedán y EX HB incluyen FCA, LKA, LFA, DAW y HBA. No se extrapola el alcance de detección de peatones. La prueba de 5 estrellas de Latin NCAP (2024, familia K3 con seis bolsas de aire) se conserva como referencia histórica, no como prueba nueva e individual de las unidades 2027.
- Kia especifica garantía básica de 5 años/100,000 km y de tren motriz de 7 años/150,000 km, lo primero que ocurra y según sus condiciones.
- Datos de terceros, cuando se emplean, están identificados; las celdas ausentes no equivalen a un equipo que no se ofrece. Pendientes visibles: cinco consumos urbanos y profundidad del volante Sonet. Acceso sin llave EX y tambores L/LX se muestran con referencia explícita. Se mantienen 31 filas y las cinco versiones; no se añaden campos a la vista.

## Fuentes
**Oficiales (consulta 27/12/2026):**
1. [K3 Sedán 2027 — catálogo, p. 6](https://www.kia.com/content/dam/kwcms/mx/es/images/showroom/2027/k3-sedan/pdf/brochure_K3_Sedan_2027.pdf), [precios y especificaciones](https://www.kia.com/mx/showroom/k3-sedan/specification.html), [modelos y versiones](https://www.kia.com/mx/showroom/k3-sedan.html).
2. [K3 Hatchback 2027 — catálogo, p. 6](https://www.kia.com/content/dam/kwcms/mx/es/images/showroom/2027/k3-hb/pdf/Web_Brochure_K3_HB_2027.pdf), [precios y especificaciones](https://www.kia.com/mx/showroom/k3-hatchback/specification.html).
3. [Sonet 2027 — catálogo, p. 6](https://www.kia.com/content/dam/kwcms/mx/es/pdf/brochures/Brochure_Sonet_MY27.pdf), [precios y especificaciones](https://www.kia.com/mx/showroom/sonet/specification.html), [versiones](https://www.kia.com/mx/showroom/sonet.html).
4. [Latin NCAP — resultado histórico 2024](https://www.latinncap.com/es/resultado/kia-k3-k3-sedan-k3-hatchback-k3-cross), [garantía Kia México](https://dealers.kia.com/mx/campestre/owners/warranty-recalls/warranty.html).

**Referencias secundarias específicas por versión, no equivalentes a documentación del fabricante:**
- [K3 Sedán L TA 2027](https://www.autocava.com.mx/auto/parameter-model/4767), [LX TA 2027](https://www.autocava.com.mx/auto/parameter-model/4769): configuración de frenos.
- [K3 Sedán EX TA 2027](https://www.autocava.com.mx/auto/parameter-model/4770), [K3 Hatchback EX TA 2027](https://www.autocava.com.mx/auto/parameter-model/4817): acceso sin llave.
