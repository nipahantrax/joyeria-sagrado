import json
from pathlib import Path

MANIFEST_PATH = Path("scripts/manifest_raw.json")
OUTPUT_JSON_PATH = Path("scripts/catalogo_final.json")
SQL_OUTPUT_PATH = Path("supabase-joyeria-sagrado.sql")
SUPABASE_STORAGE_BASE = "https://aibdetrobyqxundprkuj.supabase.co/storage/v1/object/public/catalogo-joyas/"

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

# Curaduría auditada visualmente pieza por pieza (93 joyas reales de CATALOGO 8.pdf)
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
    "JS-019": (CAT_PAREJA, "Oro 18K", "Alianzas Bicolor Franja Vertical & Circonias", "Sofisticado par bicolor en acabado satinado blanco y oro con corte transversal y doble carril de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-020": (CAT_PAREJA, "Oro 18K", "Alianzas Gala Satinada & Carril Brillante", "Aros de matrimonio de presencia imponente con centro cepillado fino y carril completo de circonias talla brillante. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-021": (CAT_PIEDRAS, "Plata 950", "Anillo Halo Floral Piedra Negra Ónix", "Elegante anillo en Plata 950 con piedra oval negra tipo ónix rodeada por un halo floral de circonias blancas brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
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
    "JS-039": (CAT_PIEDRAS, "Plata 950", "Solitario Amatista Lila & Brazo Pavé", "Anillo fino en Plata 950 con gema protagonista amatista lila luminosa en garras altas y aro tapizado de circonias blancas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-040": (CAT_PIEDRAS, "Plata 950", "Solitario Seis Garras Esmeralda Oscura & Pavé", "Anillo en Plata 950 con piedra redonda verde esmeralda oscura intensa en corona de seis garras y hombros con circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-041": (CAT_PIEDRAS, "Plata 950", "Solitario Seis Garras Amatista Violeta", "Anillo clásico en Plata 950 con gema central violeta amatista en seis garras y carril lateral de circonias brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-042": (CAT_PIEDRAS, "Plata 950", "Anillo Envolvente Topacio Celeste & Circonias", "Diseño bypass en Plata 950 que abraza una gema protagonista topacio celeste cristalina con brazos curvos de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-043": (CAT_PIEDRAS, "Plata 950", "Anillo Ópalo Natural & Hojas Brillantes", "Delicado anillo en Plata 950 con piedra central de ópalo blanco iridiscente en seis garras y tallo orgánico de hojitas con circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-044": (CAT_COMPROMISO, "Oro 18K", "Solitario Baguette Abrazo Dorado", "Minimalista anillo de compromiso en acabado oro pulido cuyos brazos curvos sostienen una circonia corte rectangular transparente. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-045": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Violeta Lazos Cruzados", "Gema redonda amatista violeta profundo elevada en cuatro garras sobre banda entrelazada con hilera de circonias en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-046": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Oval Calado Floral", "Joya boliviana en Plata 950 con gema Bolivianita oval natural escoltada por hombros calados de trazo delicado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-047": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Corazón Detalles Rosé", "Romántico corte corazón en Bolivianita natural luminosa acompañado por hojas laterales en tono cálido sobre Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-048": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Sol Radiante", "Espectacular Bolivianita redonda facetada rodeada por destellos asimétricos tipo corona solar con circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-049": (CAT_BOLIVIANITA, "Plata 950", "Solitario Bolivianita Corte Esmeralda & Pavé", "Elegante Bolivianita rectangular bicolor de tonos lavanda y ámbar suaves montada en cuatro garras sobre banda de micro-circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-050": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Espiral de Circonias", "Gema Bolivianita redonda abrazada por dos ondas envolventes cubiertas de circonias brillantes en acabado fino. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-051": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Corazón Hombros Brillantes", "Bolivianita natural en talla corazón de brillo cristalino sobre aro delicado con circonias engastadas en los hombros. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-052": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Corte Gota Chevron", "Fina Bolivianita corte lágrima enmarcada sobre banda en V con hilera de circonias que estiliza la mano. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-053": (CAT_PIEDRAS, "Plata 950", "Anillo Zafiro Azul Real & Circonias Laterales", "Modelo individual presentado en la foto en sus 2 variantes de piedra juntas (zafiro azul intenso y circonia blanca), con hombros calados brillantes. Se elabora a pedido por unidad en Oro 18K y Plata 950, con talla personalizada."),
    "JS-054": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Lavanda Corona Tiara", "Diseño individual tipo tiara en V con gema lavanda amatista, mostrado en la foto en sus 2 variantes de acabado juntas (Plata 950 y Oro 18K). Se elabora a pedido por unidad en Oro 18K y Plata 950, con talla personalizada."),
    "JS-055": (CAT_PIEDRAS, "Plata 950", "Anillo Corazón Verde Esmeralda Tallado", "Anillo individual corte corazón con hombros grabados, mostrado en la foto en sus 2 variantes de piedra juntas (verde esmeralda profundo y circonia blanca). Se elabora a pedido por unidad en Oro 18K y Plata 950, con talla personalizada."),
    "JS-056": (CAT_PIEDRAS, "Plata 950", "Anillo Trilogía Amatista & Brazos Infinito", "Modelo individual con brazos infinito y escoltas brillantes, presentado en la foto en sus 2 variantes de color juntas (amatista violeta y circonia blanca). Se elabora a pedido por unidad en Oro 18K y Plata 950, con talla personalizada."),
    "JS-057": (CAT_PIEDRAS, "Plata 950", "Anillo Gota Esmeralda con Corona de Luz", "Anillo individual corte lágrima con corona superior de circonias, mostrado en la foto en sus 2 variantes de color juntas (verde esmeralda y circonia blanca). Se elabora a pedido por unidad en Oro 18K y Plata 950, con talla personalizada."),
    "JS-058": (CAT_PIEDRAS, "Plata 950", "Anillo Trenza Infinita Ónix Negro & Circonia", "Modelo individual de aro trenzado con hojas brillantes, mostrado en la foto en sus 2 variantes de piedra juntas (circonia blanca y piedra negra ónix). Se elabora a pedido por unidad en Oro 18K y Plata 950, con talla personalizada."),
    "JS-059": (CAT_COMPROMISO, "Oro 18K", "Solitario Clásico Seis Garras en Oro", "El ícono eterno de compromiso: banda fina media caña en acabado oro espejo y circonia blanca brillante en seis garras. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-060": (CAT_COMPROMISO, "Plata 950", "Solitario Clásico Cuatro Garras en Plata", "Diseño limpio y luminoso en Plata 950 pulido espejo con piedra central blanca talla brillante elevada en cuatro garras. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-061": (CAT_COMPROMISO, "Oro 18K", "Solitario Catedral Hombros Afilados en Oro", "Anillo de compromiso en tono oro cálido con brazos estilizados hacia una corona clásica de seis garras con circonia blanca. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-062": (CAT_COMPROMISO, "Plata 950", "Solitario Imperial Seis Garras Espejo", "Circonia blanca brillante de gran presencia montada en seis garras sobre aro anatómico de pulido espejo en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-063": (CAT_PIEDRAS, "Plata 950", "Solitario Piedra Negra Ónix & Carril de Circonias", "Elegante piedra protagonista negra tipo ónix en seis garras acompañada por carril de circonias sobre banda de Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-064": (CAT_COMPROMISO, "Plata 950", "Solitario Compromiso Brazos Cruzados Pavé", "Luminoso solitario blanco central sostenido por hombros divididos entrelazados con micro-circonias en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-065": (CAT_COMPROMISO, "Plata 950", "Solitario Promesa Lazo Infinito & Pavé", "Anillo de compromiso con circonia blanca central, símbolo infinito frontal bajo la corona y doble hilera de circonias. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-066": (CAT_COMPROMISO, "Oro 18K", "Solitario Alta Montura Cuatro Garras en Oro", "Montura catedral estilizada en acabado oro cálido que eleva la circonia blanca brillante para maximizar la entrada de luz. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-067": (CAT_PIEDRAS, "Plata 950", "Anillo Corazón Espejo & Rubíes Rosados", "Delicado diseño en Plata 950 con corazón pulido espejo abrazado por una medialuna de gemas rojo-rosadas tipo rubí. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-068": (CAT_15_PROM, "Plata 950", "Anillo Corona 15 Años con Circonias", "Clásica tiara de Quinceañera con emblema '15' calado en corazón central, base de circonias y gema superior. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-069": (CAT_15_PROM, "Oro 18K", "Anillo de Promoción Cinta Cruzada & Solitario", "Anillo de Promoción personalizable con el año y grabado a elección, con gema brillante central en acabado dorado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-070": (CAT_15_PROM, "Plata 950", "Anillo Corazón 15 Años Pavé de Circonias", "Delicado corazón abierto recamado en circonias blancas con el número '15' esculpido en relieve interior. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-071": (CAT_COMPROMISO, "Oro 18K", "Anillo Trilogía Real en Oro & Circonias", "Majestuoso anillo de compromiso trilogía en acabado oro con circonia blanca central, dos escoltas transparentes y hombros pavé. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-072": (CAT_COMPROMISO, "Oro 18K", "Anillo Compromiso Oval Abrazo de Luz en Oro", "Gema oval blanca cristalina envuelta por brazos diagonales asimétricos con circonias engastadas sobre acabado oro cálido. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-073": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Silueta Orgánica en Plata", "Piedra redonda amatista natural sostenida por un aro artístico de líneas curvas fluidas en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-074": (CAT_PIEDRAS, "Plata 950", "Anillo Corazón Tanzanita Violeta Trilogía", "Deslumbrante gema corte corazón en tono azul-violeta intenso escoltada por circonias laterales y banda en pavé. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-075": (CAT_BOLIVIANITA, "Oro 18K", "Anillo de Autor Bolivianita Imperial Bicolor", "Pieza protagonista con gran Bolivianita natural talla rectangular donde se funden el violeta amatista y el dorado citrino. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-076": (CAT_PIEDRAS, "Plata 950", "Anillo Piedra Negra Ónix Corte Ataúd", "Anillo contemporáneo en Plata 950 con piedra negra natural ónix en corte ataúd hexagonal alargado y hombros dobles. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-077": (CAT_PIEDRAS, "Plata 950", "Anillo Halo Gota Topacio Azul Cielo", "Gema corte lágrima en azul topacio luminoso enmarcada por halo completo de circonias y hombros brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-078": (CAT_PIEDRAS, "Plata 950", "Anillo Halo Imperial Topacio Azul Suizo", "Piedra redonda azul suizo vibrante rodeada por una orla clásica de circonias blancas y brazos engastados. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-079": (CAT_PIEDRAS, "Oro 18K", "Anillo Rosetón Esmeralda Oval en Oro", "Elegancia clásica con gema oval verde esmeralda rodeada por una flor de doce circonias brillantes sobre aro dorado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-080": (CAT_COMPROMISO, "Plata 950", "Solitario Compromiso Luz Pura & Hombros Pavé", "Delicado solitario transparente de corte brillante acompañado por finos puntos de luz sobre banda estilizada en Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-081": (CAT_PIEDRAS, "Plata 950", "Anillo Rubí Rojo Oval & Galería Calada", "Femenino anillo en Plata 950 con gema protagonista oval rojo rubí sobre galería calada de circonias blancas. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-082": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Gota Delicada en Plata", "Sutil Bolivianita natural bicolor en talla gota montada con circonias laterales sobre banda ligera de Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-083": (CAT_BOLIVIANITA, "Plata 950", "Anillo Bolivianita Redonda Gala Brillante", "Bolivianita natural de matices lilas y miel luminosos con hombros tapizados en circonias blancas sobre Plata 950. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-084": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Oval Trilogía de Luz", "Gema oval violeta amatista acompañada por tríos escalonados de circonias que iluminan ambos hombros del anillo. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-085": (CAT_PIEDRAS, "Plata 950", "Anillo Minimalista Piedra Rosa & Destellos", "Banda fina en Plata 950 cuya protagonista central es una delicada piedra rosa engastada con micro-circonias laterales. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-086": (CAT_PIEDRAS, "Plata 950", "Solitario Fino Verde Esmeralda Clásico", "Sutil y elegante piedra redonda verde esmeralda engastada sobre banda minimalista de acabado pulido espejo. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-087": (CAT_PIEDRAS, "Plata 950", "Anillo Amatista Púrpura Brazos Divididos", "Piedra redonda amatista de tono púrpura intenso sostenida por aro de doble brazo pulido con acentos brillantes. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-088": (CAT_PIEDRAS, "Plata 950", "Anillo Gema Rosa Trenzado Romántico", "Luminosa piedra redonda rosa pastel enmarcada por brazos trenzados con circonias blancas de brillo delicado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-089": (CAT_COMPROMISO, "Plata 950", "Anillo Promesa Sutil Cruce de Luz", "Diseño minimalista de bandas finas cruzadas con circonias blancas transparentes, ideal para compromiso o promesa. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-090": (CAT_PIEDRAS, "Plata 950", "Anillo Corazón Aguamarina Celeste & Pavé", "Gema corte corazón en tono celeste aguamarina cristalino con finas circonias engastadas a cada lado del aro. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-091": (CAT_PIEDRAS, "Plata 950", "Anillo Rubí Rojo Calado Imperial", "Intensa piedra redonda rojo rubí en cuatro garras cardinales con hombros calados y circonias laterales. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-092": (CAT_PIEDRAS, "Plata 950", "Anillo Esmeralda Espiral de Circonias", "Gema redonda verde esmeralda abrazada por curvas asimétricas de circonias brillantes de inspiración floral. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
    "JS-093": (CAT_PIEDRAS, "Oro 18K", "Anillo Rosetón Perla Cultivada & Circonias en Oro", "Clásico atemporal con perla blanca nacarada central coronada por una orla luminosa de circonias sobre aro dorado. Se elabora a pedido en Oro 18K y Plata 950, con talla personalizada."),
}


def sql_escape(val: str) -> str:
    return str(val).replace("'", "''")


def build_sql_file(products: list[dict]) -> str:
    current_sql = SQL_OUTPUT_PATH.read_text(encoding="utf-8")
    marker = "insert into public.productos (id, nombre, categoria, tipo, coleccion, material, descripcion, imagen_url, disponible, is_custom, orden)\nvalues"
    idx = current_sql.find(marker)
    if idx == -1:
        # Try CRLF
        marker_crlf = marker.replace("\n", "\r\n")
        idx = current_sql.find(marker_crlf)
    if idx == -1:
        raise RuntimeError("No se encontró el bloque insert into public.productos en supabase-joyeria-sagrado.sql")

    prefix = current_sql[:idx]
    rows_sql = []
    for p in products:
        img_url = f"{SUPABASE_STORAGE_BASE}{p['storage_path']}"
        rows_sql.append(
            f"  ('{sql_escape(p['id'])}', '{sql_escape(p['nombre'])}', '{sql_escape(p['categoria'])}', "
            f"'{sql_escape(p['tipo'])}', '{sql_escape(p['coleccion'])}', '{sql_escape(p['material'])}', "
            f"'{sql_escape(p['descripcion'])}', '{sql_escape(img_url)}', '{sql_escape(p['disponible'])}', "
            f"false, {int(p['orden'])})"
        )

    values_block = (
        "insert into public.productos (id, nombre, categoria, tipo, coleccion, material, descripcion, imagen_url, disponible, is_custom, orden)\n"
        "values\n"
        + ",\n".join(rows_sql)
        + "\non conflict (id) do update\n"
        "set nombre = excluded.nombre,\n"
        "    categoria = excluded.categoria,\n"
        "    tipo = excluded.tipo,\n"
        "    coleccion = excluded.coleccion,\n"
        "    material = excluded.material,\n"
        "    descripcion = excluded.descripcion,\n"
        "    imagen_url = excluded.imagen_url,\n"
        "    disponible = excluded.disponible,\n"
        "    orden = excluded.orden;\n"
    )
    return prefix + values_block


def main():
    if MANIFEST_PATH.exists():
        manifest = json.loads(MANIFEST_PATH.read_text(encoding="utf-8"))
        base_items = [
            {
                "code": it["code"],
                "local_webp": it["webp_file"],
                "webp_size_kb": it["webp_size_kb"],
                "source_page": it["source_page"],
                "orden": it["index"],
            }
            for it in manifest["items"]
        ]
    else:
        existing = json.loads(OUTPUT_JSON_PATH.read_text(encoding="utf-8"))
        base_items = [
            {
                "code": p["id"],
                "local_webp": p["local_webp"],
                "webp_size_kb": p["webp_size_kb"],
                "source_page": p["source_page"],
                "orden": p["orden"],
            }
            for p in existing["products"]
        ]

    assert len(base_items) == 93, f"Se esperaban 93 piezas únicas, hay {len(base_items)}"

    products = []
    category_counts = {c["nombre"]: 0 for c in CATEGORIES}

    for it in base_items:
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
            "local_webp": it["local_webp"],
            "webp_size_kb": it["webp_size_kb"],
            "source_page": it["source_page"],
            "disponible": "A pedido en Oro 18K y Plata 950 · Estuche + tarjeta dedicada",
            "is_custom": False,
            "orden": it["orden"],
        })

    output = {
        "total_products": len(products),
        "categories": CATEGORIES,
        "category_counts": category_counts,
        "products": products,
    }
    OUTPUT_JSON_PATH.write_text(json.dumps(output, indent=2, ensure_ascii=False), encoding="utf-8")
    SQL_OUTPUT_PATH.write_text(build_sql_file(products), encoding="utf-8")
    print("Generated scripts/catalogo_final.json and supabase-joyeria-sagrado.sql successfully!")
    for k, v in category_counts.items():
        print(f"  - {k}: {v} piezas")


if __name__ == "__main__":
    main()
