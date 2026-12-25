import json
from pathlib import Path

MANIFEST_PATH = Path("scripts/manifest_raw.json")
OUTPUT_JSON_PATH = Path("scripts/catalogo_final.json")

CATEGORIES = [
    {"slug": "anillos-de-pareja-y-matrimonio", "nombre": "Anillos de Pareja y Matrimonio", "orden": 1, "is_custom": True},
    {"slug": "anillos-de-compromiso", "nombre": "Anillos de Compromiso", "orden": 2, "is_custom": True},
    {"slug": "anillos-con-bolivianita", "nombre": "Anillos con Bolivianita", "orden": 3, "is_custom": True},
    {"slug": "anillos-con-piedras-preciosas", "nombre": "Anillos con Piedras Preciosas", "orden": 4, "is_custom": True},
    {"slug": "anillos-de-15-anos-y-promocion", "nombre": "Anillos de 15 Años y Promoción", "orden": 5, "is_custom": True},
]

CAT_PAREJA = "Anillos de Pareja y Matrimonio"
CAT_COMPROMISO = "Anillos de Compromiso"
CAT_BOLIVIANITA = "Anillos con Bolivianita"
CAT_PIEDRAS = "Anillos con Piedras Preciosas"
CAT_15_PROM = "Anillos de 15 Años y Promoción"

# Curaduría pieza por pieza verificada visualmente sobre las 93 joyas reales de CATALOGO 8.pdf
CATALOG_METADATA = {
    "JS-001": (CAT_PAREJA, "Oro 18K", "Dúo Nupcial Solitario & Alianza Clásica", "Juego de pareja en acabado dorado espejo que combina solitario luminoso con alianza media caña tradicional. Se elabora a pedido en Oro 18K y Plata 950, con talla y grabado personalizado."),
    "JS-002": (CAT_PAREJA, "Plata 950", "Alianzas Dúo Textura Diamantada", "Par de alianzas en acabado platinado con franja central texturizada y bordes biselados de alto brillo. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-003": (CAT_PAREJA, "Oro 18K", "Alianzas Clásicas Línea de Luz en Oro", "Par matrimonial en tono oro cálido compuesto por alianza lisa biselada y alianza con carril de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-004": (CAT_PAREJA, "Plata 950", "Alianzas Clásicas Línea de Luz en Plata", "Dúo de matrimonio en Plata 950 pulido espejo con banda lisa para él y media alianza con circonias para ella. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-005": (CAT_PAREJA, "Oro 18K", "Aros de Boda Media Caña Tradicional", "Alianzas clásicas de perfil anatómico media caña en acabado oro pulido de brillo cálido e impecable. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-006": (CAT_PAREJA, "Oro 18K", "Alianzas Imperiales Surco Central & Circonias", "Par de aros anchos en acabado oro con ranura central satinada y banda femenina engastada en carril brillante. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-007": (CAT_PAREJA, "Plata 950", "Dúo Promesa Alianza & Corona Chevron", "Combinación romántica en Plata 950 con aro clásico pulido y anillo femenino en V con circonias engastadas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-008": (CAT_PAREJA, "Plata 950", "Alianzas Dúo Escarchado Artesanal", "Aros de pareja en Plata 950 con textura central escarchada mate enmarcada por cantos pulidos espejo. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-009": (CAT_PAREJA, "Plata 950", "Alianzas Corazón Compartido en Pavé", "Par de anillos anchos en Plata 950 cuyo relieve tallado une las dos mitades de un corazón cubierto de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-010": (CAT_PAREJA, "Oro 18K", "Alianzas Talladas Flor de Luz", "Aros matrimoniales en acabado oro brillante con delicados motivos florales tallados a faceta viva sobre el metal. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-011": (CAT_PAREJA, "Plata 950", "Alianzas Guarda Griega Relieve", "Par de anillos de inspiración clásica en Plata 950 con guarda geométrica continua en bajo relieve. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-012": (CAT_PAREJA, "Plata 950", "Alianzas Ola Satinada & Puntos de Luz", "Diseño orgánico en Plata 950 que fusiona onda satinada sedosa con bordes espejo y cinco circonias embutidas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-013": (CAT_PAREJA, "Oro 18K", "Alianzas Senda Dorada con Solitario Embutido", "Par nupcial en tono oro cálido atravesado por un surco ondulado fluido y gema brillante central en la alianza femenina. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-014": (CAT_PAREJA, "Oro 18K", "Dúo Entrelazado Micro-Pavé & Liso", "Aros de boda de silueta cruzada en acabado oro, con línea diagonal de micro-circonias en el anillo de dama. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-015": (CAT_PAREJA, "Oro 18K", "Alianzas Abrazo Infinito Rosé & Circonias", "Par contemporáneo de bandas cruzadas en tono oro cálido con hilera envolvente de circonias luminosas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-016": (CAT_PAREJA, "Oro 18K", "Alianzas Torsión Facetada Espejo", "Aros de pareja con elegante torsión helicoidal suave en acabado dorado espejo que refleja la luz en cada ángulo. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-017": (CAT_PAREJA, "Oro 18K", "Alianzas Bicolor Ola Platinada & Oro", "Exclusivo dúo bicolor que combina base dorada cálida con onda central satinada en plata y circonias incrustadas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-018": (CAT_PAREJA, "Oro 18K", "Alianzas Cinta Cruzada Satinada & Pavé", "Diseño arquitectónico en tono oro cálido con cruce satinado mate en él y espiral de circonias en ella. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-019": (CAT_PAREJA, "Oro 18K", "Alianzas Bicolor Franja Vertical & Circonias", " Sofisticado par bicolor en acabado satinado blanco y oro con corte transversal y doble carril de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-020": (CAT_PAREJA, "Oro 18K", "Alianzas Gala Satinada & Carril Brillante", "Aros de matrimonio de presencia imponente con centro cepillado fino y carril completo de circonias talla brillante. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-021": (CAT_COMPROMISO, "Plata 950", "Anillo Compromiso Halo Zafiro Nocturno", "Anillo de compromiso en Plata 950 con piedra oval azul profundo rodeada por una orla floral de circonias blancas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-022": (CAT_PAREJA, "Oro 18K", "Alianzas Cinta Plana Espejo & Medio Carril", "Par matrimonial de perfil plano moderno en acabado oro espejo con delicada línea lateral de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-023": (CAT_PAREJA, "Oro 18K", "Trío Nupcial Alianzas Planas & Solitario", "Juego completo de boda y compromiso de tres piezas en tono oro espejo: dos alianzas planas y solitario en garras. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-024": (CAT_PAREJA, "Plata 950", "Dúo Pareja Satinado & Laurel de Circonias", "Combinación artesanal en Plata 950 con alianza cepillada para caballero y aro de hojas caladas con circonias para dama. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-025": (CAT_PAREJA, "Plata 950", "Dúo Trenza Celta & Trilogía Brillante", "Par de pareja en Plata 950 integrado por banda entrelazada abierta y anillo femenino trilogía de gran destello. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-026": (CAT_PAREJA, "Oro 18K", "Alianzas Diagonal Real Tres Luces", "Aros de matrimonio en acabado oro brillante con tallado diagonal facetado y trío de circonias engastadas al ras. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-027": (CAT_PAREJA, "Oro 18K", "Alianzas Clásicas Satinado Mate & Bisel", "Par de aros rectos con acabado cepillado mate cálido y bordes finamente biselados para uso diario confortable. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-028": (CAT_PAREJA, "Plata 950", "Alianzas Doble Aro Cruzado en Pavé", "Diseño moderno de doble banda cruzada en acabado platinado, con arco completo de micro-circonias para ella. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-029": (CAT_PAREJA, "Oro 18K", "Alianzas Domo Suave & Ventana de Circonias", "Par matrimonial en tono oro cálido con gema solitaria lateral en una pieza y carril rectangular de circonias en la otra. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-030": (CAT_PAREJA, "Oro 18K", "Alianzas Cinta Espejo Sello de Corazón", "Romántico par de aros planos en acabado oro espejo con corazón satinado grabado al centro de cada alianza. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-031": (CAT_PAREJA, "Plata 950", "Dúo Promesa Cruce Liso & Solitario Pavé", "Juego de pareja en Plata 950 con alianza de bandas cruzadas pulidas y anillo de promesa con brazos en pavé. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-032": (CAT_PAREJA, "Oro 18K", "Alianzas Bicolor Escalón Imperial", "Aros anchos bicolor de arquitectura escalonada con franja central platinada espejo y bordes dorados facetados. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-033": (CAT_PAREJA, "Oro 18K", "Alianzas Media Alianza Diagonal & Clásica", "Par nupcial equilibrado en acabado cálido con media hilera diagonal de circonias para dama y aro clásico pulido. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-034": (CAT_PAREJA, "Plata 950", "Dúo Nupcial Trenzado & Halo Cojín", "Set de compromiso y boda en Plata 950 con alianza trenzada de circonias y solitario cuadrado con halo brillante. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-035": (CAT_PAREJA, "Oro 18K", "Alianzas Bicolor Dúo Espejo & Doble Pavé", "Elegante par bicolor oro y plata con aro dividido pulido para él y corona continua de circonias doradas para ella. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-036": (CAT_PAREJA, "Plata 950", "Alianzas Esenciales Media Caña Espejo", "Par de alianzas atemporales de perfil suave y pulido espejo luminoso, ideales para promesa o matrimonio civil. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-037": (CAT_PAREJA, "Plata 950", "Alianzas Voluta Romántica con Circonias", "Par de aros esculpidos con ondas envolventes en relieve y delicados puntos de circonia en acabado brillante. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-038": (CAT_BOLIVIANITA, "Oro 18K", "Solitario Bolivianita Oval Imperial en Oro", "Anillo de autor con auténtica Bolivianita oval de destellos lilas y miel montada sobre aro cálido con circonias laterales. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-039": (CAT_COMPROMISO, "Plata 950", "Solitario Compromiso Amatista & Brazo Pavé", "Anillo de compromiso con gema central lila luminosa en garras altas y aro tapizado de circonias blancas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-040": (CAT_COMPROMISO, "Plata 950", "Solitario Seis Garras Gema Nocturna", "Anillo de compromiso en Plata 950 con piedra redonda negra intensa en corona de seis garras y hombros con circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-041": (CAT_COMPROMISO, "Plata 950", "Solitario Seis Garras Violeta Real", "Clásico anillo de compromiso en Plata 950 con gema central violeta amatista en seis garras y carril lateral brillante. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-042": (CAT_COMPROMISO, "Plata 950", "Anillo Compromiso Envolvente Celeste Topacio", "Diseño bypass en Plata 950 que abraza una gema redonda celeste cristalina con brazos curvos de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-043": (CAT_COMPROMISO, "Plata 950", "Anillo Compromiso Ópalo Blanco & Hojas", "Delicado solitario en Plata 950 con piedra central blanco opalescente en seis garras y tallo orgánico de hojitas brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-044": (CAT_COMPROMISO, "Oro 18K", "Solitario Baguette Abrazo Dorado", "Minimalista anillo de compromiso en acabado oro pulido cuyos brazos curvos sostienen una gema corte rectangular cristalina. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-045": (CAT_COMPROMISO, "Plata 950", "Anillo Compromiso Violeta Lazos Cruzados", "Gema redonda violeta profundo elevada en cuatro garras sobre banda entrelazada con hilera de circonias en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-046": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Oval Calado Floral", "Joya boliviana en Plata 950 con gema Bolivianita oval natural escoltada por hombros calados de trazo delicado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-047": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Corazón Detalles Rosé", "Romántico corte corazón en Bolivianita natural luminosa acompañado por hojas laterales en tono cálido sobre Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-048": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Sol Radiante", "Espectacular Bolivianita redonda facetada rodeada por destellos asimétricos tipo corona solar con circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-049": (CAT_BOLIVIANITA, "Plata 950", "Solitario Bolivianita Corte Esmeralda & Pavé", "Elegante Bolivianita rectangular de tonos lavanda suaves montada en cuatro garras sobre banda fina de micro-circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-050": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Espiral de Circonias", "Gema Bolivianita redonda abrazada por dos ondas envolventes cubiertas de circonias brillantes en acabado fino. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-051": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Corazón Hombros Brillantes", "Bolivianita natural en talla corazón de brillo cristalino sobre aro delicado con circonias engastadas en los hombros. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-052": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Corte Gota Chevron", "Fina Bolivianita corte lágrima enmarcada sobre banda en V con hilera de circonias que estiliza la mano. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-053": (CAT_PIEDRAS, "Plata 950", "Anillo Zafiro Azul Real & Circonias Laterales", "Intensa gema redonda azul zafiro escoltada por hombros tallados con circonias blancas en Plata 950 pulida. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-054": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Lavanda Corona Tiara", "Diseño tipo tiara en V cubierto de circonias que realza una luminosa piedra redonda tono lavanda amatista. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-055": (CAT_PIEDRAS, "Plata 950", "Anillo Corazón Verde Esmeralda Tallado", "Romántica gema corte corazón en verde esmeralda profundo sobre aro de Plata 950 con hombros grabados artesanales. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-056": (CAT_PIEDRAS, "Plata 950", "Anillo Trilogía Amatista & Brazos Infinito", "Piedra central violeta amatista flanqueada por circonias brillantes y eslabones infinitos en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-057": (CAT_PIEDRAS, "Plata 950", "Anillo Gota Esmeralda con Corona de Luz", "Gema corte pera en verde esmeralda intenso coronada por un arco superior de circonias blancas sobre Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-058": (CAT_PIEDRAS, "Plata 950", "Anillo Trenza Infinita con Gema Brillante", "Aro trenzado con circonias engastadas en hojas laterales que realzan la piedra central en acabado platinado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-059": (CAT_COMPROMISO, "Oro 18K", "Solitario Clásico Seis Garras en Oro", "El ícono eterno de compromiso: banda fina media caña en acabado oro espejo y circón brillante en seis garras. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-060": (CAT_COMPROMISO, "Plata 950", "Solitario Clásico Cuatro Garras en Plata", "Diseño limpio y luminoso en Plata 950 pulido espejo con piedra central talla brillante elevada en cuatro garras. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-061": (CAT_COMPROMISO, "Oro 18K", "Solitario Catedral Hombros Afilados en Oro", "Anillo de compromiso en tono oro cálido con brazos que se estilizan hacia una corona clásica de seis garras. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-062": (CAT_COMPROMISO, "Plata 950", "Solitario Imperial Seis Garras Espejo", "Piedra brillante de gran presencia montada en seis garras sobre aro anatómico de pulido espejo en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-063": (CAT_COMPROMISO, "Plata 950", "Solitario Zafiro Oscuro Carril de Circonias", "Elegante piedra central azul noche en seis garras acompañada por carril de circonias sobre banda de Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-064": (CAT_COMPROMISO, "Plata 950", "Solitario Compromiso Brazos Cruzados Pavé", "Luminoso solitario central sostenido por hombros divididos entrelazados con micro-circonias en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-065": (CAT_COMPROMISO, "Plata 950", "Solitario Promesa Lazo Infinito & Pavé", "Anillo de promesa y compromiso con símbolo infinito frontal bajo la gema central y doble hilera de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-066": (CAT_COMPROMISO, "Oro 18K", "Solitario Alta Montura Cuatro Garras en Oro", "Montura catedral estilizada en acabado oro cálido que eleva la gema brillante para maximizar la entrada de luz. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-067": (CAT_15_PROM, "Plata 950", "Anillo Doble Corazón con Rubíes Rosados", "Juvenil diseño de corazón pulido espejo abrazado por una medialuna de gemas rosadas brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-068": (CAT_15_PROM, "Plata 950", "Anillo Corona 15 Años con Circonias", "Clásica tiara de Quinceañera con emblema '15' calado en corazón central, base de circonias y gema superior. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-069": (CAT_15_PROM, "Oro 18K", "Anillo de Promoción Cinta Cruzada & Solitario", "Anillo de Promoción personalizable con el año y grabado a elección, con gema brillante central en acabado dorado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-070": (CAT_15_PROM, "Plata 950", "Anillo Corazón 15 Años Pavé de Circonias", "Delicado corazón abierto recamado en circonias blancas con el número '15' esculpido en relieve interior. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-071": (CAT_COMPROMISO, "Oro 18K", "Anillo Trilogía Real en Oro & Circonias", "Majestuoso anillo trilogía en acabado oro con gema central de gran destello, dos piedras escolta y hombros pavé. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-072": (CAT_COMPROMISO, "Oro 18K", "Anillo Compromiso Oval Abrazo de Luz en Oro", "Gema oval cristalina envuelta por brazos diagonales asimétricos con circonias engastadas sobre acabado oro cálido. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-073": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Silueta Orgánica en Plata", "Piedra redonda amatista natural sostenida por un aro artístico de líneas curvas fluidas en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-074": (CAT_PIEDRAS, "Plata 950", "Anillo Corazón Tanzanita Violeta Trilogía", "Deslumbrante gema corte corazón en tono azul-violeta intenso escoltada por circonias laterales y banda en pavé. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-075": (CAT_BOLIVIANITA, "Oro 18K", "Anillo de Autor Bolivianita Imperial Bicolor", "Pieza protagonista con gran Bolivianita natural talla rectangular donde se funden el violeta amatista y el dorado citrino. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-076": (CAT_PIEDRAS, "Plata 950", "Anillo Escudo Hexagonal Piedra Negra Natural", "Anillo de carácter contemporáneo en Plata 950 con piedra negra natural en corte hexagonal alargado y hombros dobles. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-077": (CAT_PIEDRAS, "Plata 950", "Anillo Halo Gota Topacio Azul Cielo", "Gema corte lágrima en azul topacio luminoso enmarcada por halo completo de circonias y hombros brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-078": (CAT_PIEDRAS, "Plata 950", "Anillo Halo Imperial Topacio Azul Suizo", "Piedra redonda azul suizo vibrante rodeada por una orla clásica de circonias blancas y brazos engastados. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-079": (CAT_PIEDRAS, "Oro 18K", "Anillo Rosetón Esmeralda Oval en Oro", "Elegancia clásica con gema oval verde esmeralda rodeada por una flor de doce circonias brillantes sobre aro dorado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-080": (CAT_COMPROMISO, "Plata 950", "Solitario Compromiso Luz Pura & Hombros Pavé", "Delicado solitario cristalino de corte brillante acompañado por finos puntos de luz sobre banda estilizada. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-081": (CAT_15_PROM, "Plata 950", "Anillo Princesa Corona Rubí & Circonias", "Femenino diseño tipo corona con gema central rojo rubí sobre base calada de circonias ideal para 15 años o promesa. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-082": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Gota Delicada en Plata", "Sutil Bolivianita natural en talla pera montada con circonias laterales sobre banda ligera de Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-083": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Redonda Gala Brillante", "Bolivianita redonda de gran luminosidad y matices rosados-lilas con hombros tapizados en circonias blancas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-084": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Oval Trilogía de Luz", "Gema oval violeta amatista acompañada por tríos escalonados de circonias que iluminan ambos hombros del anillo. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-085": (CAT_15_PROM, "Plata 950", "Anillo Minimalista Punto Rosa & Destellos", "Banda fina y juvenil con delicada gema central rosada y micro-circonias laterales para regalo de 15 años o promesa. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-086": (CAT_PIEDRAS, "Plata 950", "Solitario Fino Verde Esmeralda Clásico", "Sutil y elegante piedra redonda verde esmeralda engastada sobre banda minimalista de acabado pulido espejo. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-087": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Púrpura Brazos Divididos", "Piedra redonda amatista de tono púrpura intenso sostenida por aro de doble brazo pulido con acentos brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-088": (CAT_PIEDRAS, "Plata 950", "Anillo Gema Rosa Trenzado Romántico", "Luminosa piedra redonda rosa pastel enmarcada por brazos trenzados con circonias blancas de brillo delicado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-089": (CAT_COMPROMISO, "Plata 950", "Anillo Promesa Sutil Cruce de Luz", "Diseño minimalista de bandas finas cruzadas con circón central brillante, perfecto para promesa o uso cotidiano. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-090": (CAT_PIEDRAS, "Plata 950", "Anillo Corazón Aguamarina Celeste & Pavé", "Gema corte corazón en tono celeste aguamarina cristalino con finas circonias engastadas a cada lado del aro. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-091": (CAT_PIEDRAS, "Plata 950", "Anillo Rubí Rojo Calado Imperial", "Intensa piedra redonda rojo rubí en cuatro garras cardinales con hombros calados y circonias laterales. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-092": (CAT_PIEDRAS, "Plata 950", "Anillo Esmeralda Espiral de Circonias", "Gema redonda verde esmeralda abrazada por curvas asimétricas de circonias brillantes de inspiración floral. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-093": (CAT_PIEDRAS, "Oro 18K", "Anillo Rosetón Perla Cultivada & Circonias en Oro", "Clásico atemporal con perla blanca nacarada central coronada por una orla luminosa de circonias sobre aro dorado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
}


def main():
    manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
    items = manifest["items"]
    assert len(items) == 93, f"Se esperaban 93 piezas únicas, hay {len(items)}"

    products = []
    category_counts = {c["nombre"]: 0 for c in CATEGORIES}

    for it in items:
        code = it["code"]
        if code not in CATALOG_METADATA:
            raise KeyError(f"Falta metadata para {code}")
        cat, mat, nombre, desc = CATALOG_METADATA[code]
        nombre = nombre.strip()
        desc = desc.strip()
        category_counts[cat] += 1

        slug_file = f"productos/{code.lower()}.webp"
        products.append({
            "id": code,
            "nombre": nombre,
            "categoria": cat,
            "tipo": "Anillos",
            "coleccion": cat,
            "material": mat,
            "descripcion": desc,
            "storage_path": slug_file,
            "local_webp": it["webp_file"],
            "webp_size_kb": it["webp_size_kb"],
            "source_page": it["source_page"],
            "disponible": "A pedido en Oro 18K y Plata 950 · Estuche + tarjeta dedicada",
            "is_custom": False,
            "orden": it["index"],
        })

    output = {
        "total_products": len(products),
        "categories": CATEGORIES,
        "category_counts": category_counts,
        "products": products,
    }
    OUTPUT_JSON_PATH.write_text(json.dumps(output, indent=2, ensure_ascii=False), encoding="utf-8")
    print("Generated scripts/catalogo_final.json successfully!")
    for k, v in category_counts.items():
        print(f"  - {k}: {v} piezas")


if __name__ == "__main__":
    main()
