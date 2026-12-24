/**
 * JOYERÍA SAGRADO — Alta Joyería en Plata Ley 950 y Oro 18K
 * Conectado a Supabase (public.productos + Auth + Storage) con respaldo local.
 */

/* ============================================================================
   1. CONFIGURACIÓN CENTRAL
   ============================================================================ */
const CONFIG = {
  // Número oficial de WhatsApp en Bolivia (sin '+' ni espacios)
  WHATSAPP_NUMBER: '59163950164',
  WHATSAPP_DISPLAY: '+591 639 50164',

  // Proyecto Supabase de Joyería Sagrado (llave pública Publishable protegida por RLS + Auth)
  SUPABASE_URL: 'https://aibdetrobyqxundprkuj.supabase.co',
  SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_gANrNCw_xb_j-JsXBawVvQ_jJMy_wOE',
  SUPABASE_BUCKET: 'catalogo-joyas',

  // Correo oficial autorizado en RLS para Joyería Sagrado
  ADMIN_EMAIL: 'joyeriasagradobolivia@gmail.com',
};

const supabaseClient =
  CONFIG.SUPABASE_URL &&
  CONFIG.SUPABASE_PUBLISHABLE_KEY &&
  window.supabase &&
  typeof window.supabase.createClient === 'function'
    ? window.supabase.createClient(CONFIG.SUPABASE_URL, CONFIG.SUPABASE_PUBLISHABLE_KEY, {
        auth: {
          persistSession: true,
          autoRefreshToken: true,
          storageKey: 'sagrado_supabase_auth',
        },
      })
    : null;

/* ============================================================================
   2. CATÁLOGO BASE JOYERÍA SAGRADO (Plata Ley 950 & Oro 18K · Sin precios públicos)
   ============================================================================ */
const FALLBACK_PRODUCTS = [
  {
    id: 'JS-01',
    nombre: 'Anillo Rubí Banda Trenzada',
    categoria: 'Promesa & Solitarios',
    tipo: 'Anillos',
    coleccion: 'Promesa & Solitarios',
    material: 'Plata Ley 950 · Gema rojo rubí y micro-pavé (disponible a pedido en Oro 18K)',
    descripcion:
      'Solitario redondo rojo rubí abrazado por brazos trenzados con delicados destellos en Plata 950. Disponible también bajo pedido en Oro 18K.',
    imagen_url: 'assets/catalogo/anillo-01-rubi-trenzada.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-02',
    nombre: 'Anillo Corazón Zafiro Trenzado',
    categoria: 'Corazón',
    tipo: 'Anillos',
    coleccion: 'Corte Corazón',
    material: 'Plata Ley 950 · Gema corazón azul zafiro y pavé',
    descripcion:
      'Elegante anillo de promesa con piedra corte corazón en azul zafiro profundo y banda trenzada en Plata Ley 950.',
    imagen_url: 'assets/catalogo/anillo-02-zafiro-corazon.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-03',
    nombre: 'Anillo Rubí Corona Chevron',
    categoria: 'Promesa & Solitarios',
    tipo: 'Anillos',
    coleccion: 'Promesa & Solitarios',
    material: 'Plata Ley 950 · Gema rojo rubí y aro en V pavé',
    descripcion:
      'Diseño sofisticado en Plata 950 con gema central roja realzada por un aro en V cubierto de destellos luminosos.',
    imagen_url: 'assets/catalogo/anillo-03-rubi-chevron.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-04',
    nombre: 'Anillo Zafiro Real Oval Trilogía',
    categoria: 'Gema de Color',
    tipo: 'Anillos',
    coleccion: 'Gemas de Color',
    material: 'Plata Ley 950 · Gema oval azul zafiro y 2 circones',
    descripcion:
      'Tres piedras que representan pasado, presente y futuro: zafiro oval central escoltado por dos circones brillantes en Plata 950.',
    imagen_url: 'assets/catalogo/anillo-04-zafiro-oval.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-05',
    nombre: 'Anillo Aguamarina Trilogía',
    categoria: 'Gema de Color',
    tipo: 'Anillos',
    coleccion: 'Gemas de Color',
    material: 'Plata Ley 950 · Gema celeste aguamarina y laterales',
    descripcion:
      'Luminoso anillo en tono celeste cristalino con delicados puntos de luz a cada lado. Ideal para promesa o graduación.',
    imagen_url: 'assets/catalogo/anillo-05-aguamarina-trio.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-06',
    nombre: 'Anillo Corazón Amatista Hoja',
    categoria: 'Corazón',
    tipo: 'Anillos',
    coleccion: 'Corte Corazón',
    material: 'Plata Ley 950 · Corazón violeta amatista y ala pavé',
    descripcion:
      'Diseño asimétrico y romántico en Plata 950 con corazón amatista acompañado por una delicada hoja con engaste pavé.',
    imagen_url: 'assets/catalogo/anillo-06-amatista-hoja.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-07',
    nombre: 'Anillo Onda de Cristales',
    categoria: 'Clásicos & Cristal',
    tipo: 'Anillos',
    coleccion: 'Clásicos & Cristal',
    material: 'Plata Ley 950 · 6 circones talla brillante (opción Oro 18K)',
    descripcion:
      'Media alianza fluida en forma de ola con seis gemas cristalinas; delicada para lucir sola o combinada con tu solitario.',
    imagen_url: 'assets/catalogo/anillo-07-onda-cristales.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-08',
    nombre: 'Anillo Solitario Rosa Sagrado',
    categoria: 'Promesa & Solitarios',
    tipo: 'Anillos',
    coleccion: 'Promesa & Solitarios',
    material: 'Plata Ley 950 · Gema rosa suave y banda micro-pavé',
    descripcion:
      'Solitario redondo en el tono rosa insignia de Joyería Sagrado, forjado en Plata Ley 950 con brazos divididos de brillo sutil.',
    imagen_url: 'assets/catalogo/anillo-08-rosa-solitario.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-09',
    nombre: 'Anillo Corazón Rosa Trenzado',
    categoria: 'Corazón',
    tipo: 'Anillos',
    coleccion: 'Corte Corazón',
    material: 'Plata Ley 950 · Corazón rosa y circones laterales',
    descripcion:
      'Tierno anillo corte corazón en tono rosa luminoso sobre Plata Ley 950 con aro entrelazado en infinitos laterales.',
    imagen_url: 'assets/catalogo/anillo-09-rosa-corazon.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-10',
    nombre: 'Solitario Cristal Clásico',
    categoria: 'Clásicos & Cristal',
    tipo: 'Anillos',
    coleccion: 'Clásicos & Cristal',
    material: 'Plata Ley 950 u Oro 18K · Circón brillante en 4 garras',
    descripcion:
      'El clásico atemporal de promesa o compromiso en acabado pulido espejo y piedra central cristalina. Disponible en Plata 950 y a pedido en Oro 18K.',
    imagen_url: 'assets/catalogo/anillo-10-solitario-luz.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-11',
    nombre: 'Anillo Esmeralda Pera Chevron',
    categoria: 'Gema de Color',
    tipo: 'Anillos',
    coleccion: 'Gemas de Color',
    material: 'Plata Ley 950 · Gema verde esmeralda corte pera',
    descripcion:
      'Sofisticado corte lágrima en verde esmeralda profundo enmarcado por doble hombro y aro en V con circones en Plata 950.',
    imagen_url: 'assets/catalogo/anillo-11-esmeralda-pera.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-12',
    nombre: 'Anillo Corazón Amatista Clásico',
    categoria: 'Corazón',
    tipo: 'Anillos',
    coleccion: 'Corte Corazón',
    material: 'Plata Ley 950 · Corazón amatista y tríos laterales',
    descripcion:
      'Gema corte corazón en tono violeta amatista acompañada por dos pequeños puntos de luz sobre banda estilizada de Plata 950.',
    imagen_url: 'assets/catalogo/anillo-12-amatista-corazon.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-13',
    nombre: 'Anillo Corazón Rosa Infinito',
    categoria: 'Corazón',
    tipo: 'Anillos',
    coleccion: 'Corte Corazón',
    material: 'Plata Ley 950 · Corazón rosa y símbolo infinito',
    descripcion:
      'Símbolo de promesa eterna en Plata 950: corazón rosa suave unido a un delicado lazo infinito frontal con destellos laterales.',
    imagen_url: 'assets/catalogo/anillo-13-rosa-infinito.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-14',
    nombre: 'Anillo Lila Pera Trilogía',
    categoria: 'Gema de Color',
    tipo: 'Anillos',
    coleccion: 'Gemas de Color',
    material: 'Plata Ley 950 · Gema lila corte lágrima y laterales',
    descripcion:
      'Tono lavanda translúcido de corte pera con dos delicadas piedras cristalinas que iluminan el perfil en Plata 950.',
    imagen_url: 'assets/catalogo/anillo-14-lila-pera.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-15',
    nombre: 'Anillo Rubí Lazo Infinito',
    categoria: 'Promesa & Solitarios',
    tipo: 'Anillos',
    coleccion: 'Promesa & Solitarios',
    material: 'Plata Ley 950 · Gema rubí y brazos infinitos',
    descripcion:
      'Piedra central rojo rubí abrazada por dos lazos infinitos pulidos en Plata Ley 950. Perfecto para aniversarios y promesas.',
    imagen_url: 'assets/catalogo/anillo-15-rubi-infinito.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-16',
    nombre: 'Anillo Corazón Granate Pavé',
    categoria: 'Corazón',
    tipo: 'Anillos',
    coleccion: 'Corte Corazón',
    material: 'Plata Ley 950 · Corazón rojo granate y banda pavé',
    descripcion:
      'Intenso corazón rojo granate sobre banda delgada de Plata 950 con hilera de micro-circones para un brillo inolvidable.',
    imagen_url: 'assets/catalogo/anillo-16-granate-corazon.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
  {
    id: 'JS-17',
    nombre: 'Anillo Solitario Amatista Pavé',
    categoria: 'Promesa & Solitarios',
    tipo: 'Anillos',
    coleccion: 'Promesa & Solitarios',
    material: 'Plata Ley 950 · Gema amatista redonda y banda pavé',
    descripcion:
      'Solitario violeta amatista montado en cesta clásica de Plata 950 sobre banda con engaste pavé continuo.',
    imagen_url: 'assets/catalogo/anillo-17-amatista-clasico.jpg',
    disponible: 'Disponible · Estuche de presentación + tarjeta dedicada',
  },
];

/* ============================================================================
   3. CATEGORÍAS, ESTADO Y ALMACENAMIENTO PERSISTENTE
   ============================================================================ */
const STORAGE_KEYS = {
  BAG: 'sagrado_inquiry_bag',
  CUSTOM_CATEGORIES: 'sagrado_custom_categories',
  HIDDEN_CATEGORIES: 'sagrado_hidden_categories',
  RENAMED_CATEGORIES: 'sagrado_renamed_categories',
  SAVED_ADMIN_LOGIN: 'sagrado_saved_admin_login',
};

// Taxonomía completa de joyería fina para Joyería Sagrado (Plata 950 & Oro 18K)
function slugifyCategory(name) {
  return String(name || '')
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

const DEFAULT_CATEGORIES = [
  { value: 'Promesa & Solitarios', label: 'Promesa & Solitarios', slug: 'promesa-y-solitarios', featured: true },
  { value: 'Corazón', label: 'Corte Corazón', slug: 'corte-corazon', featured: true },
  { value: 'Gema de Color', label: 'Gemas de Color', slug: 'gemas-de-color', featured: true },
  { value: 'Clásicos & Cristal', label: 'Clásicos & Cristal', slug: 'clasicos-y-cristal', featured: true },
  { value: 'Anillos de promesa', label: 'Anillos de promesa', slug: 'anillos-de-promesa', featured: true },
  { value: 'Anillos de matrimonio / Aros de boda', label: 'Anillos de matrimonio / Aros de boda', slug: 'anillos-de-matrimonio-aros-de-boda', featured: true },
  { value: 'Anillos de compromiso', label: 'Anillos de compromiso', slug: 'anillos-de-compromiso', featured: true },
  { value: 'Anillos de promoción / Graduación', label: 'Anillos de promoción / Graduación', slug: 'anillos-de-promocion-graduacion', featured: true },
  { value: 'Solitarios y Churumbelas', label: 'Solitarios y Churumbelas', slug: 'solitarios-y-churumbelas', featured: false },
  { value: 'Collares y Gargantillas', label: 'Collares y Gargantillas', slug: 'collares-y-gargantillas', featured: true },
  { value: 'Cadenas', label: 'Cadenas', slug: 'cadenas', featured: false },
  { value: 'Dijes y Medallas', label: 'Dijes y Medallas', slug: 'dijes-y-medallas', featured: false },
  { value: 'Pulseras y Esclavas', label: 'Pulseras y Esclavas', slug: 'pulseras-y-esclavas', featured: true },
  { value: 'Aretes, Argollas y Topos', label: 'Aretes, Argollas y Topos', slug: 'aretes-argollas-y-topos', featured: false },
  { value: 'Conjuntos / Sets de joyería', label: 'Conjuntos / Sets de joyería', slug: 'conjuntos-sets-de-joyeria', featured: false },
  { value: 'Tobilleras', label: 'Tobilleras', slug: 'tobilleras', featured: false },
  { value: 'Pines / Broches', label: 'Pines / Broches', slug: 'pines-broches', featured: false },
  { value: 'Relojería / Accesorios', label: 'Relojería / Accesorios', slug: 'relojeria-accesorios', featured: false },
  { value: 'Regalos personalizados / Grabados', label: 'Regalos personalizados / Grabados', slug: 'regalos-personalizados-grabados', featured: false },
  { value: 'Bolivianita & Autor', label: 'Bolivianita & Autor', slug: 'bolivianita-y-autor', featured: false },
  { value: 'Caballeros', label: 'Caballeros', featured: false, slug: 'caballeros' },
  { value: 'Infantil & Bautizo', label: 'Infantil & Bautizo', slug: 'infantil-y-bautizo', featured: false },
];

function loadCustomCategories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CUSTOM_CATEGORIES);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed
          .map((item) =>
            typeof item === 'string'
              ? { nombre: item.trim(), slug: slugifyCategory(item) }
              : { nombre: String(item?.nombre || '').trim(), slug: String(item?.slug || slugifyCategory(item?.nombre)).trim() }
          )
          .filter((c) => c.nombre && c.slug)
      : [];
  } catch {
    return [];
  }
}

function saveCustomCategories(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.CUSTOM_CATEGORIES, JSON.stringify(list));
  } catch {
    // Ignorar si almacenamiento está restringido
  }
}

function loadHiddenCategories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.HIDDEN_CATEGORIES);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed.filter((s) => typeof s === 'string' && s.trim()) : [];
  } catch {
    return [];
  }
}

function saveHiddenCategories(list) {
  try {
    localStorage.setItem(STORAGE_KEYS.HIDDEN_CATEGORIES, JSON.stringify(list));
  } catch {
    // Ignorar si almacenamiento está restringido
  }
}

function loadRenamedCategories() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.RENAMED_CATEGORIES);
    const parsed = raw ? JSON.parse(raw) : {};
    return parsed && typeof parsed === 'object' && !Array.isArray(parsed) ? parsed : {};
  } catch {
    return {};
  }
}

function saveRenamedCategories(mapObj) {
  try {
    localStorage.setItem(STORAGE_KEYS.RENAMED_CATEGORIES, JSON.stringify(mapObj));
  } catch {
    // Ignorar si almacenamiento está restringido
  }
}

const state = {
  isAdmin: false,
  products: [...FALLBACK_PRODUCTS],
  remoteCategories: [],
  categoriesTableReady: false,
  customCategories: loadCustomCategories(),
  hiddenCategories: loadHiddenCategories(),
  renamedCategories: loadRenamedCategories(),
  editingCategorySlug: null,
  showAllCategories: false,
  catalogSource: 'fallback',
  activeCategory: 'Todos',
  searchQuery: '',
  selectedProduct: null,
  bag: loadBagFromStorage(),
  heroIndex: 0,
  testimonialIndex: 0,
};

function getAllCategories() {
  const seenByKey = new Map();
  const useRemoteSeeded = state.categoriesTableReady && state.remoteCategories.length > 0;
  const hiddenSet = new Set(state.hiddenCategories.map((s) => s.toLowerCase()));

  const addEntry = (value, label, slug, source, featured = false) => {
    const cleanVal = String(value || '').trim();
    if (!cleanVal) return;
    const cleanSlug = String(slug || slugifyCategory(cleanVal)).trim() || slugifyCategory(cleanVal);
    if (!useRemoteSeeded && hiddenSet.has(cleanSlug.toLowerCase())) return;
    const key = cleanVal.toLowerCase();
    if (!seenByKey.has(key)) {
      const def = DEFAULT_CATEGORIES.find(
        (d) => d.value.toLowerCase() === key || d.slug === cleanSlug
      );
      seenByKey.set(key, {
        value: cleanVal,
        label: label || def?.label || cleanVal,
        slug: cleanSlug || def?.slug,
        featured: Boolean(featured || def?.featured),
        source: source || (def ? 'default' : 'custom'),
      });
    }
  };

  if (useRemoteSeeded) {
    state.remoteCategories.forEach((c) => {
      const def = DEFAULT_CATEGORIES.find(
        (d) => d.slug === c.slug || d.value.toLowerCase() === String(c.nombre || '').toLowerCase()
      );
      addEntry(c.nombre, def?.label || c.nombre, c.slug, 'supabase', def?.featured);
    });
  } else {
    DEFAULT_CATEGORIES.forEach((c) => {
      const renamed = state.renamedCategories[c.slug];
      if (renamed && renamed.nombre) {
        addEntry(renamed.nombre, renamed.nombre, renamed.slug || c.slug, 'custom', c.featured);
      } else {
        addEntry(c.value, c.label, c.slug, 'default', c.featured);
      }
    });
    state.remoteCategories.forEach((c) => addEntry(c.nombre, c.nombre, c.slug, 'supabase'));
  }

  // Categorías descubiertas en registros de public.productos (por si alguna pieza apunta a una no listada)
  state.products.forEach((p) => {
    const pCat = String(p.categoria || '').trim();
    if (!pCat) return;
    const pSlug = slugifyCategory(pCat);
    if (hiddenSet.has(pSlug)) return;
    addEntry(pCat, null, pSlug, 'product');
  });

  // Categorías locales adicionales si aún no están en Supabase
  state.customCategories.forEach((c) => addEntry(c.nombre, c.nombre, c.slug, 'custom'));

  return Array.from(seenByKey.values());
}

function productMatchesCategory(product, categoryValue) {
  const target = String(categoryValue || '').trim().toLowerCase();
  if (!target || target === 'todos') return true;
  const targetSlug = slugifyCategory(target);

  const fields = [product.categoria, product.tipo, product.coleccion]
    .map((v) => String(v || '').trim())
    .filter(Boolean);

  return fields.some((val) => {
    const lower = val.toLowerCase();
    return lower === target || slugifyCategory(lower) === targetSlug;
  });
}

function countProductsInCategory(catValue) {
  return state.products.filter((p) => productMatchesCategory(p, catValue)).length;
}

async function addNewCategory(rawName) {
  const clean = String(rawName || '').trim().replace(/\s+/g, ' ');
  if (!clean) return { ok: false, message: 'Escribe un nombre válido.' };
  if (clean.length < 2) return { ok: false, message: 'Usa al menos 2 letras.' };

  const slug = slugifyCategory(clean);
  if (!slug) return { ok: false, message: 'El nombre debe incluir letras o números.' };

  // Si antes se ocultó localmente, restaurarla
  state.hiddenCategories = state.hiddenCategories.filter((s) => s !== slug);
  saveHiddenCategories(state.hiddenCategories);

  const all = getAllCategories();
  const existing = all.find(
    (c) => c.value.toLowerCase() === clean.toLowerCase() || c.slug === slug
  );
  if (existing) {
    renderUploadCategoryOptions(existing.value);
    return { ok: true, existed: true, persistedRemote: true, value: existing.value, slug: existing.slug };
  }

  // Respaldo local inmediato para UX instantánea
  if (!state.customCategories.some((c) => c.slug === slug)) {
    state.customCategories.push({ nombre: clean, slug });
    saveCustomCategories(state.customCategories);
  }

  let persistedRemote = false;
  if (supabaseClient && state.isAdmin) {
    try {
      const { data, error } = await supabaseClient
        .from('categorias')
        .upsert(
          { slug, nombre: clean, is_custom: true, orden: 200 },
          { onConflict: 'slug' }
        )
        .select('slug, nombre, orden, is_custom, created_at')
        .single();

      if (!error && data) {
        state.categoriesTableReady = true;
        persistedRemote = true;
        if (!state.remoteCategories.some((c) => c.slug === data.slug)) {
          state.remoteCategories.push(data);
        }
        state.customCategories = state.customCategories.filter((c) => c.slug !== data.slug);
        saveCustomCategories(state.customCategories);
      }
    } catch {
      // Mantiene respaldo local si la tabla categorias aún no existe en Supabase
    }
  }

  renderFilterPills();
  renderUploadCategoryOptions(clean);
  renderCategoryManagerList();
  return { ok: true, existed: false, persistedRemote, value: clean, slug };
}

async function renameCategory(oldValue, oldSlug, rawNewName) {
  const newName = String(rawNewName || '').trim().replace(/\s+/g, ' ');
  if (!newName) return { ok: false, message: 'Escribe un nombre válido.' };
  if (newName.length < 2) return { ok: false, message: 'Usa al menos 2 letras.' };

  const newSlug = slugifyCategory(newName);
  if (!newSlug) return { ok: false, message: 'El nombre debe incluir letras o números.' };

  const all = getAllCategories();
  const duplicate = all.find(
    (c) =>
      c.slug !== oldSlug &&
      c.value.toLowerCase() !== String(oldValue || '').toLowerCase() &&
      (c.value.toLowerCase() === newName.toLowerCase() || c.slug === newSlug)
  );
  if (duplicate) {
    return { ok: false, message: `Ya existe la categoría "${duplicate.value}".` };
  }

  let persistedRemote = false;

  // 1. Actualizar tabla public.categorias si está disponible
  if (supabaseClient && state.isAdmin && state.categoriesTableReady) {
    try {
      const existingRemote = state.remoteCategories.find(
        (c) => c.slug === oldSlug || String(c.nombre || '').toLowerCase() === String(oldValue || '').toLowerCase()
      );
      if (existingRemote) {
        const { data, error } = await supabaseClient
          .from('categorias')
          .update({ nombre: newName, slug: newSlug })
          .eq('slug', existingRemote.slug)
          .select('slug, nombre, orden, is_custom, created_at')
          .single();
        if (error) throw error;
        state.remoteCategories = state.remoteCategories.map((c) =>
          c.slug === existingRemote.slug ? data : c
        );
        persistedRemote = true;
      } else {
        const { data, error } = await supabaseClient
          .from('categorias')
          .upsert({ slug: newSlug, nombre: newName, is_custom: true, orden: 200 }, { onConflict: 'slug' })
          .select('slug, nombre, orden, is_custom, created_at')
          .single();
        if (!error && data) {
          state.remoteCategories.push(data);
          persistedRemote = true;
        }
      }
    } catch (err) {
      return { ok: false, message: err?.message || 'No se pudo actualizar la categoría en Supabase.' };
    }
  }

  // 2. Actualizar también los productos que usaban el nombre anterior
  const matchingProducts = state.products.filter(
    (p) => String(p.categoria || '').toLowerCase() === String(oldValue || '').toLowerCase()
  );

  if (supabaseClient && state.isAdmin && matchingProducts.length > 0) {
    try {
      const { error: prodErr } = await supabaseClient
        .from('productos')
        .update({ categoria: newName, coleccion: newName })
        .eq('categoria', oldValue);
      if (prodErr) throw prodErr;
    } catch (err) {
      console.warn('No se pudieron actualizar productos de la categoría renombrada:', err?.message || err);
    }
  }

  state.products = state.products.map((p) =>
    String(p.categoria || '').toLowerCase() === String(oldValue || '').toLowerCase()
      ? { ...p, categoria: newName, coleccion: newName }
      : p
  );

  // 3. Actualizar estado local de respaldo (defaults renombradas / customCategories)
  const defaultMatch = DEFAULT_CATEGORIES.find(
    (d) => d.slug === oldSlug || d.value.toLowerCase() === String(oldValue || '').toLowerCase()
  );
  if (defaultMatch && !persistedRemote) {
    state.renamedCategories[defaultMatch.slug] = { nombre: newName, slug: newSlug };
    saveRenamedCategories(state.renamedCategories);
  } else {
    state.customCategories = state.customCategories.map((c) =>
      c.slug === oldSlug || c.nombre.toLowerCase() === String(oldValue || '').toLowerCase()
        ? { nombre: newName, slug: newSlug }
        : c
    );
    saveCustomCategories(state.customCategories);
  }

  if (state.activeCategory.toLowerCase() === String(oldValue || '').toLowerCase()) {
    state.activeCategory = newName;
  }

  state.editingCategorySlug = null;
  renderFilterPills();
  renderUploadCategoryOptions(newName);
  renderCategoryManagerList();
  renderCatalog();
  return { ok: true, value: newName, slug: newSlug, persistedRemote, updatedProducts: matchingProducts.length };
}

async function removeCustomCategory(catValue, catSlug) {
  const target = String(catValue || '').toLowerCase();
  const slug = catSlug || slugifyCategory(catValue);

  state.customCategories = state.customCategories.filter(
    (c) => c.nombre.toLowerCase() !== target && c.slug !== slug
  );
  saveCustomCategories(state.customCategories);

  // Si es una categoría por defecto y no existe tabla remota activa, guardarla en ocultas
  const defaultMatch = DEFAULT_CATEGORIES.find(
    (d) => d.slug === slug || d.value.toLowerCase() === target
  );
  if (defaultMatch) {
    if (!state.hiddenCategories.includes(defaultMatch.slug)) {
      state.hiddenCategories.push(defaultMatch.slug);
      saveHiddenCategories(state.hiddenCategories);
    }
    if (state.renamedCategories[defaultMatch.slug]) {
      delete state.renamedCategories[defaultMatch.slug];
      saveRenamedCategories(state.renamedCategories);
    }
  }
  if (!state.hiddenCategories.includes(slug)) {
    state.hiddenCategories.push(slug);
    saveHiddenCategories(state.hiddenCategories);
  }

  state.remoteCategories = state.remoteCategories.filter(
    (c) => c.slug !== slug && String(c.nombre || '').toLowerCase() !== target
  );

  if (supabaseClient && state.isAdmin && state.categoriesTableReady && slug) {
    try {
      await supabaseClient.from('categorias').delete().eq('slug', slug);
    } catch {
      // Ignorar si la tabla aún no existe
    }
  }

  if (state.activeCategory.toLowerCase() === target) {
    state.activeCategory = 'Todos';
  }
  state.editingCategorySlug = null;
  renderFilterPills();
  renderUploadCategoryOptions();
  renderCategoryManagerList();
  renderCatalog();
}

function isAuthorizedAdmin(session) {
  const email = session?.user?.email?.trim().toLowerCase() || '';
  return Boolean(email) && email === CONFIG.ADMIN_EMAIL.toLowerCase();
}

function normalizeProductRow(row, idx = 0) {
  return {
    id: row.id || `JS-${idx + 1}`,
    nombre: row.nombre || 'Pieza Joyería Sagrado',
    categoria: row.categoria || 'Promesa & Solitarios',
    tipo: row.tipo || 'Anillos',
    coleccion: row.coleccion || row.categoria || 'Joyería Sagrado',
    material: row.material || 'Plata 950',
    descripcion: row.descripcion || '',
    imagen_url: row.imagen_url || FALLBACK_PRODUCTS[0].imagen_url,
    disponible: row.disponible || 'Disponible · Estuche de presentación + tarjeta dedicada',
    isCustom: Boolean(row.is_custom),
    orden: typeof row.orden === 'number' ? row.orden : 100,
    created_at: row.created_at || '',
  };
}

function escapeHtml(value) {
  return String(value ?? '')
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function extractStoragePathFromUrl(url) {
  if (!url || typeof url !== 'string') return null;
  const marker = `/storage/v1/object/public/${CONFIG.SUPABASE_BUCKET}/`;
  const idx = url.indexOf(marker);
  if (idx === -1) return null;
  const rawPath = url.slice(idx + marker.length).split('?')[0];
  if (!rawPath) return null;
  try {
    return decodeURIComponent(rawPath);
  } catch {
    return rawPath;
  }
}

function loadBagFromStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BAG);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function saveBagToStorage() {
  try {
    localStorage.setItem(STORAGE_KEYS.BAG, JSON.stringify(state.bag));
  } catch {
    // Ignorar errores silenciosos
  }
}

/* ============================================================================
   4. SUPABASE (Catálogo en vivo, Auth real y WhatsApp sin precios públicos)
   ============================================================================ */
function buildWhatsAppUrl(message) {
  const cleanPhone = CONFIG.WHATSAPP_NUMBER.replace(/\D/g, '');
  return `https://wa.me/${cleanPhone}?text=${encodeURIComponent(message)}`;
}

async function loadCategoriesFromSupabase() {
  if (!supabaseClient) return;
  try {
    const { data, error } = await supabaseClient
      .from('categorias')
      .select('slug, nombre, orden, is_custom, created_at')
      .order('orden', { ascending: true })
      .order('created_at', { ascending: true });

    if (error) throw error;
    if (Array.isArray(data)) {
      state.categoriesTableReady = true;
      state.remoteCategories = data;
      renderFilterPills();
      renderUploadCategoryOptions();
      renderCategoryManagerList();
    }
  } catch {
    // Fallback seguro si la tabla public.categorias aún no ha sido creada
    state.categoriesTableReady = false;
  }
}

async function loadCatalogFromSupabase() {
  if (!supabaseClient) {
    console.warn('Supabase SDK no disponible. Mostrando catálogo local de respaldo.');
    return;
  }
  try {
    const { data, error } = await supabaseClient
      .from('productos')
      .select(
        'id, nombre, categoria, tipo, coleccion, material, descripcion, imagen_url, disponible, is_custom, orden, created_at'
      )
      .order('is_custom', { ascending: false })
      .order('orden', { ascending: true })
      .order('created_at', { ascending: false });

    if (error) throw error;
    if (Array.isArray(data)) {
      state.products = data.map((row, idx) => normalizeProductRow(row, idx));
      state.catalogSource = 'supabase';
      renderCatalog();
      renderUploadCategoryOptions();
      renderCategoryManagerList();
    }
  } catch (err) {
    console.warn('No se pudo conectar a Supabase; usando catálogo local de respaldo:', err?.message || err);
    state.catalogSource = 'fallback';
  }
}

async function initSupabaseAuth() {
  if (!supabaseClient) return;
  try {
    const { data, error } = await supabaseClient.auth.getSession();
    if (error) throw error;
    state.isAdmin = isAuthorizedAdmin(data?.session);
    updateAdminUI();
  } catch (err) {
    console.warn('No se pudo verificar la sesión de Supabase:', err?.message || err);
    state.isAdmin = false;
    updateAdminUI();
  }

  supabaseClient.auth.onAuthStateChange((_event, session) => {
    const nextAdmin = isAuthorizedAdmin(session);
    if (nextAdmin !== state.isAdmin) {
      state.isAdmin = nextAdmin;
      updateAdminUI();
    }
  });
}

/* ============================================================================
   5. RENDERIZADO DEL CATÁLOGO Y MODO ADMIN
   ============================================================================ */
function updateAdminUI() {
  const uploadBtn = document.getElementById('openUploadModalBtn');
  const categoryBtn = document.getElementById('openCategoryModalBtn');
  const logoutBtn = document.getElementById('adminLogoutBtn');
  const loginTrigger = document.getElementById('openAdminLoginBtn');
  if (uploadBtn) uploadBtn.hidden = !state.isAdmin;
  if (categoryBtn) categoryBtn.hidden = !state.isAdmin;
  if (logoutBtn) logoutBtn.hidden = !state.isAdmin;
  if (loginTrigger) {
    loginTrigger.textContent = state.isAdmin ? 'Admin activo (subir piezas)' : 'Acceso Admin';
  }
  renderUploadCategoryOptions();
  renderCategoryManagerList();
  renderCatalog();
}

function renderFilterPills() {
  const container = document.getElementById('filterPills');
  if (!container) return;

  const allCats = getAllCategories();
  const activeKey = state.activeCategory.toLowerCase();

  const enriched = allCats.map((c) => ({
    ...c,
    count: countProductsInCategory(c.value),
  }));

  const compactList = enriched.filter(
    (c) =>
      c.count > 0 ||
      c.featured ||
      c.value.toLowerCase() === activeKey ||
      c.source === 'custom' ||
      c.source === 'supabase'
  );
  const hasHidden = enriched.length > compactList.length;
  const visibleCats = state.showAllCategories ? enriched : compactList;

  const pillsHtml = [
    `<button type="button" class="filter-pill ${activeKey === 'todos' ? 'is-active' : ''}" data-category="Todos">Todas <span class="filter-pill-count">(${state.products.length})</span></button>`,
    ...visibleCats.map((c) => {
      const isActive = c.value.toLowerCase() === activeKey;
      const emptyClass = c.count === 0 ? 'filter-pill--empty' : '';
      const countHtml = c.count > 0 ? `<span class="filter-pill-count">(${c.count})</span>` : '';
      return `<button type="button" class="filter-pill ${isActive ? 'is-active' : ''} ${emptyClass}" data-category="${escapeHtml(c.value)}">${escapeHtml(c.label)}${countHtml}</button>`;
    }),
  ];

  if (hasHidden) {
    pillsHtml.push(
      `<button type="button" class="filter-pill filter-pill--more" id="toggleAllCategoriesBtn" aria-expanded="${state.showAllCategories}">${
        state.showAllCategories
          ? 'Ver menos'
          : `+ Ver todas (${enriched.length})`
      }</button>`
    );
  }

  container.innerHTML = pillsHtml.join('');
}

function renderUploadCategoryOptions(selectedValue) {
  const select = document.getElementById('uploadCategory');
  if (!select) return;
  const current = selectedValue || select.value || 'Promesa & Solitarios';
  const allCats = getAllCategories();
  select.innerHTML = allCats
    .map(
      (c) =>
        `<option value="${escapeHtml(c.value)}">${escapeHtml(c.label)}${c.source === 'custom' ? ' (nueva)' : ''}</option>`
    )
    .join('');
  if (allCats.some((c) => c.value === current)) {
    select.value = current;
  }
}

function renderCategoryManagerList() {
  const container = document.getElementById('categoryManagerList');
  if (!container) return;
  const allCats = getAllCategories();
  container.innerHTML = allCats
    .map((c) => {
      const count = countProductsInCategory(c.value);
      const isUserCreated = c.source === 'custom' || c.source === 'supabase';
      const isEditing = state.editingCategorySlug === c.slug;

      if (isEditing) {
        return `
          <div class="category-manager-row ${isUserCreated ? 'category-manager-row--custom' : ''}">
            <form class="category-row-edit-form" data-rename-cat-form data-old-value="${escapeHtml(c.value)}" data-old-slug="${escapeHtml(c.slug)}">
              <input type="text" class="category-row-edit-input" value="${escapeHtml(c.value)}" maxlength="56" required aria-label="Nuevo nombre para ${escapeHtml(c.label)}" />
              <div class="category-row-edit-footer">
                <span class="category-row-meta" data-edit-slug-preview>slug: ${escapeHtml(c.slug)}</span>
                <div class="category-row-edit-btns">
                  <button type="button" class="btn-row-cancel" data-cancel-edit-cat>Cancelar</button>
                  <button type="submit" class="btn-row-save">Guardar</button>
                </div>
              </div>
            </form>
          </div>
        `;
      }

      return `
        <div class="category-manager-row ${isUserCreated ? 'category-manager-row--custom' : ''}">
          <div class="category-row-info">
            <span class="category-row-title">${escapeHtml(c.label)}</span>
            <span class="category-row-meta">/${escapeHtml(c.slug)} · ${count} ${count === 1 ? 'joya' : 'joyas'}</span>
          </div>
          <div class="category-row-actions">
            <button
              type="button"
              class="category-row-btn"
              data-start-edit-cat="${escapeHtml(c.slug)}"
              aria-label="Editar categoría ${escapeHtml(c.label)}"
              title="Renombrar categoría"
            >
              <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="M12 20h9" />
                <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
              </svg>
            </button>
            <button
              type="button"
              class="category-row-btn category-row-btn--danger"
              data-remove-category="${escapeHtml(c.value)}"
              data-remove-slug="${escapeHtml(c.slug)}"
              data-remove-count="${count}"
              aria-label="Eliminar categoría ${escapeHtml(c.label)}"
              title="Eliminar categoría"
            >&times;</button>
          </div>
        </div>
      `;
    })
    .join('');
}

function getFilteredProducts() {
  const query = state.searchQuery.trim().toLowerCase();
  return state.products.filter((p) => {
    const cat = (p.categoria || '').toLowerCase();
    const tipo = (p.tipo || '').toLowerCase();

    const matchesCat = productMatchesCategory(p, state.activeCategory);

    const matchesQuery =
      !query ||
      p.nombre.toLowerCase().includes(query) ||
      p.material.toLowerCase().includes(query) ||
      cat.includes(query) ||
      tipo.includes(query) ||
      p.descripcion.toLowerCase().includes(query);

    return matchesCat && matchesQuery;
  });
}

function updateCatalogCounts() {
  renderFilterPills();
  const metricNum = document.querySelector('.sc-metric-num');
  if (metricNum) {
    metricNum.textContent = String(state.products.length);
  }
}

function renderCatalog() {
  const grid = document.getElementById('catalogGrid');
  const emptyMsg = document.getElementById('catalogEmpty');
  updateCatalogCounts();
  const items = getFilteredProducts();

  if (items.length === 0) {
    grid.innerHTML = '';
    const emptyTitle = document.getElementById('catalogEmptyTitle');
    const emptySub = document.getElementById('catalogEmptySub');
    const emptyWaBtn = document.getElementById('emptyCategoryWaBtn');
    const activeLabel = state.activeCategory === 'Todos' ? '' : state.activeCategory;
    const query = state.searchQuery.trim();

    if (emptyTitle) {
      emptyTitle.textContent = query
        ? `No encontramos resultados para "${query}"`
        : activeLabel
          ? `Próximamente más piezas en "${activeLabel}"`
          : 'Aún no hay piezas disponibles';
    }
    if (emptySub) {
      emptySub.textContent = activeLabel
        ? `Aún no publicamos fotos en "${activeLabel}", pero podemos enviarte opciones por WhatsApp o crear tu pieza a medida.`
        : 'Prueba otra categoría o escríbenos por WhatsApp para asesorarte con diseños y pedidos a medida.';
    }
    if (emptyWaBtn) {
      const msg = activeLabel
        ? `Hola Joyería Sagrado, me interesa consultar disponibilidad o encargar una pieza en Plata 950 u Oro 18K de la categoría "${activeLabel}".`
        : `Hola Joyería Sagrado, estoy buscando una joya${query ? ` ("${query}")` : ''}. ¿Qué opciones tienen disponibles?`;
      emptyWaBtn.href = buildWhatsAppUrl(msg);
    }

    emptyMsg.hidden = false;
    return;
  }

  emptyMsg.hidden = true;
  grid.innerHTML = items
    .map((p) => {
      const safeId = escapeHtml(p.id);
      const safeName = escapeHtml(p.nombre);
      const safeCol = escapeHtml(p.coleccion);
      const safeCat = escapeHtml(p.categoria);
      const safeMat = escapeHtml(p.material);
      const safeImg = escapeHtml(p.imagen_url);
      return `
      <article class="product-card" data-product-id="${safeId}" tabindex="0" role="button" aria-label="Ver detalles de ${safeName}">
        <div class="product-media">
          <img src="${safeImg}" alt="${safeName}" loading="lazy" onerror="this.onerror=null;this.src='assets/packaging-sagrado.jpg';" />
          <span class="product-badge">${safeCol}</span>
          ${
            state.isAdmin
              ? `
                <div class="product-admin-actions">
                  <button type="button" class="product-edit-btn" data-edit-product="${safeId}" aria-label="Editar ${safeName}" title="Editar joya">
                    <svg width="13" height="13" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                      <path d="M12 20h9" />
                      <path d="M16.5 3.5a2.1 2.1 0 0 1 3 3L7 19l-4 1 1-4Z" />
                    </svg>
                  </button>
                  <button type="button" class="product-delete-btn" data-delete-product="${safeId}" aria-label="Eliminar ${safeName}" title="Eliminar joya">&times;</button>
                </div>
              `
              : ''
          }
        </div>
        <div class="product-info">
          <span class="product-cat">${safeCat}</span>
          <h3 class="product-name">${safeName}</h3>
          <p class="product-material">${safeMat}</p>
          <div class="product-footer">
            <span class="product-price">Consultar</span>
            <span class="product-explore">Ver detalle</span>
          </div>
        </div>
      </article>
    `;
    })
    .join('');
}

/* ============================================================================
   6. MODAL DE DETALLE CON OCASIÓN / DEDICATORIA PARA WHATSAPP
   ============================================================================ */
function refreshModalWhatsAppLink() {
  const product = state.selectedProduct;
  if (!product) return;
  const occasionSelect = document.getElementById('modalOccasionSelect');
  const occasion = occasionSelect ? occasionSelect.value : 'Promesa / Regalo';

  const waMessage = [
    `Hola Joyería Sagrado, me interesa consultar disponibilidad y detalle de esta pieza:`,
    `• Pieza: ${product.nombre}`,
    `• Material: ${product.material}`,
    `• Ocasión para tarjeta: ${occasion}`,
    `• Código: ${product.id}`,
  ].join('\n');

  document.getElementById('modalWhatsappBtn').href = buildWhatsAppUrl(waMessage);
}

function openProductModal(productId) {
  const product = state.products.find((p) => p.id === productId);
  if (!product) return;

  state.selectedProduct = product;

  const modalImg = document.getElementById('modalImg');
  modalImg.src = product.imagen_url;
  modalImg.alt = product.nombre;
  modalImg.onerror = () => {
    modalImg.onerror = null;
    modalImg.src = 'assets/catalogo/anillo-02-zafiro-corazon.jpg';
  };

  document.getElementById('modalEyebrow').textContent = product.coleccion;
  document.getElementById('modalTitle').textContent = product.nombre;
  document.getElementById('modalDesc').textContent = product.descripcion;
  document.getElementById('modalMaterial').textContent = product.material;
  document.getElementById('modalCategory').textContent = product.categoria;
  document.getElementById('modalAvailability').textContent = product.disponible;

  const occasionSelect = document.getElementById('modalOccasionSelect');
  if (occasionSelect) {
    if ((product.categoria || '').toLowerCase().includes('coraz')) {
      occasionSelect.value = 'Promesa / Pareja';
    } else if ((product.categoria || '').toLowerCase().includes('gema')) {
      occasionSelect.value = 'Cumpleaños / Regalo especial';
    } else {
      occasionSelect.value = 'Promesa / Pareja';
    }
  }

  refreshModalWhatsAppLink();

  const modalAdminBar = document.getElementById('modalAdminBar');
  if (modalAdminBar) {
    modalAdminBar.hidden = !state.isAdmin;
  }

  const backdrop = document.getElementById('productModal');
  backdrop.hidden = false;
  backdrop.setAttribute('aria-hidden', 'false');
  requestAnimationFrame(() => backdrop.classList.add('is-open'));
  document.body.style.overflow = 'hidden';
}

function closeProductModal() {
  const backdrop = document.getElementById('productModal');
  if (!backdrop || backdrop.hidden) return;
  backdrop.classList.remove('is-open');
  backdrop.setAttribute('aria-hidden', 'true');
  setTimeout(() => {
    backdrop.hidden = true;
    document.body.style.overflow = '';
  }, 240);
}

/* ============================================================================
   7. BOLSA DE CONSULTA Y TOAST NOTIFICATION
   ============================================================================ */
let toastTimer = null;

function showToast(title, subtitle = 'Puedes enviar tu resumen por WhatsApp cuando gustes.', showBagAction = true) {
  const toast = document.getElementById('toastNotification');
  document.getElementById('toastTitle').textContent = title;
  document.getElementById('toastSub').textContent = subtitle;
  document.getElementById('toastViewBagBtn').hidden = !showBagAction;
  toast.hidden = false;
  requestAnimationFrame(() => toast.classList.add('is-visible'));

  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('is-visible');
    setTimeout(() => {
      toast.hidden = true;
    }, 340);
  }, 4200);
}

function addToBag(product) {
  if (!product) return;
  const existing = state.bag.find((item) => item.id === product.id);
  if (existing) {
    existing.qty += 1;
  } else {
    state.bag.push({
      id: product.id,
      nombre: product.nombre,
      categoria: product.categoria,
      imagen_url: product.imagen_url,
      qty: 1,
    });
  }
  saveBagToStorage();
  updateBagUI(true);
  showToast(`${product.nombre} añadido a tu selección`);
}

function removeFromBag(productId) {
  state.bag = state.bag.filter((item) => item.id !== productId);
  saveBagToStorage();
  updateBagUI(false);
}

function updateBagUI(animateBadge) {
  const totalCount = state.bag.reduce((sum, i) => sum + i.qty, 0);
  const badge = document.getElementById('bagCount');
  badge.textContent = totalCount;
  if (animateBadge) {
    badge.classList.remove('bump');
    void badge.offsetWidth;
    badge.classList.add('bump');
  }

  const container = document.getElementById('bagItemsContainer');
  const summaryEl = document.getElementById('bagCountSummary');
  const waBtn = document.getElementById('bagWhatsappBtn');

  if (summaryEl) {
    summaryEl.textContent = `${totalCount} ${totalCount === 1 ? 'pieza' : 'piezas'}`;
  }

  if (state.bag.length === 0) {
    container.innerHTML =
      '<p class="bag-empty">Tu selección está vacía. Toca cualquier pieza del catálogo para añadirla y consultar disponibilidad en Plata 950 u Oro 18K por WhatsApp.</p>';
    waBtn.href = buildWhatsAppUrl('Hola Joyería Sagrado, quisiera recibir asesoría para elegir una joya.');
    return;
  }

  container.innerHTML = state.bag
    .map((item) => {
      const safeId = escapeHtml(item.id);
      const safeName = escapeHtml(item.nombre);
      const safeCat = escapeHtml(item.categoria);
      const safeImg = escapeHtml(item.imagen_url);
      return `
      <div class="bag-item">
        <img src="${safeImg}" alt="${safeName}" onerror="this.onerror=null;this.src='assets/catalogo/anillo-02-zafiro-corazon.jpg';" />
        <div>
          <h4>${safeName}</h4>
          <p>${safeCat} · Cantidad: ${item.qty}</p>
        </div>
        <button type="button" class="bag-remove" data-remove-id="${safeId}">Quitar</button>
      </div>
    `;
    })
    .join('');

  const lines = state.bag.map(
    (i) => `• ${i.nombre} (${i.id}) ×${i.qty}`
  );
  const summaryMsg = [
    'Hola Joyería Sagrado, deseo consultar disponibilidad, tallas y cotización de estas piezas:',
    ...lines,
  ].join('\n');

  waBtn.href = buildWhatsAppUrl(summaryMsg);
}

function openBagDrawer() {
  const drawer = document.getElementById('bagDrawer');
  drawer.hidden = false;
  drawer.setAttribute('aria-hidden', 'false');
  document.body.style.overflow = 'hidden';
}

function closeBagDrawer() {
  const drawer = document.getElementById('bagDrawer');
  if (!drawer || drawer.hidden) return;
  drawer.hidden = true;
  drawer.setAttribute('aria-hidden', 'true');
  document.body.style.overflow = '';
}

/* ============================================================================
   8. HERO SCROLL-ZOOM, LOOKBOOK INTERACTIVO, TESTIMONIOS & SCROLL REVEAL
   ============================================================================ */
function initHeroCarousel() {
  const track = document.getElementById('heroScrollTrack');
  const textPanels = document.querySelectorAll('.hero-text-panel');
  const photoSlides = document.querySelectorAll('.hero-photo-slide');
  const indicators = document.querySelectorAll('.hero-ind');
  if (!track || !photoSlides.length) return;

  function setActiveSlide(index) {
    if (state.heroIndex === index) return;
    state.heroIndex = index;
    textPanels.forEach((p, i) => p.classList.toggle('is-active', i === index));
    photoSlides.forEach((s, i) => s.classList.toggle('is-active', i === index));
    indicators.forEach((d, i) => d.classList.toggle('is-active', i === index));
  }

  let ticking = false;
  function updateHeroOnScroll() {
    ticking = false;
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    let activeIdx = 0;
    let zoom = 1;

    if (progress < 0.38) {
      activeIdx = 0;
      const local = progress / 0.38;
      const eased = local * local * (3 - 2 * local);
      zoom = 1 + eased * 0.18;
    } else if (progress < 0.72) {
      activeIdx = 1;
      const local = (progress - 0.38) / 0.34;
      const eased = local * local * (3 - 2 * local);
      zoom = 1 + eased * 0.16;
    } else {
      activeIdx = 2;
      const local = (progress - 0.72) / 0.28;
      zoom = 1 + local * 0.14;
    }

    setActiveSlide(activeIdx);
    const activeImg = photoSlides[activeIdx]?.querySelector('.hero-photo-img');
    if (activeImg) {
      activeImg.style.setProperty('--scroll-zoom', zoom.toFixed(4));
    }
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(updateHeroOnScroll);
      }
    },
    { passive: true }
  );

  const stageOffsets = [0, 0.44, 0.78];
  indicators.forEach((btn) => {
    btn.addEventListener('click', () => {
      const idx = Number(btn.dataset.target);
      const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
      const targetY = track.offsetTop + scrollable * (stageOffsets[idx] ?? 0);
      window.scrollTo({ top: targetY, behavior: 'smooth' });
    });
  });

  updateHeroOnScroll();
}

function initV2Showcase() {
  const track = document.getElementById('showcaseTrack');
  const frame = document.getElementById('showcaseFrame');
  const scenes = document.querySelectorAll('.sc-scene');
  const sceneDots = document.querySelectorAll('.sc-dot');
  if (!track || !scenes.length) return;

  const SCENE_COUNT = scenes.length;
  const isCompactMode = () => window.innerWidth <= 980;
  let currentScene = -1;

  function applySceneVisuals(idx, localProgress) {
    if (idx === 1) {
      const macroImg = document.querySelector('#scene1 .sc-macro-img');
      const headline = document.querySelector('#scene1 .sc-macro-headline');
      if (macroImg) {
        const zoom = 1 + localProgress * 0.24;
        macroImg.style.setProperty('--macro-zoom', zoom.toFixed(4));
      }
      if (headline) {
        const hOpacity = Math.min(localProgress * 2.5, 1);
        headline.style.setProperty('--headline-opacity', hOpacity.toFixed(3));
      }
    }

    if (idx === 2) {
      const stoneHL = document.querySelector('#scene2 .sc-stone-headline');
      if (stoneHL) {
        const hOpacity = Math.min(localProgress * 2.2, 1);
        stoneHL.style.setProperty('--stone-headline-opacity', hOpacity.toFixed(3));
      }
    }

    if (idx === 3) {
      const expandCard = document.querySelector('.sc-tripanel-card--expand img');
      if (expandCard) {
        const shift = -(localProgress * 20);
        const zoom = 1 + localProgress * 0.08;
        expandCard.style.setProperty('--expand-shift', shift.toFixed(1) + 'px');
        expandCard.style.setProperty('--expand-zoom', zoom.toFixed(4));
      }
    }
  }

  function activateScene(idx) {
    const clamped = Math.max(0, Math.min(idx, SCENE_COUNT - 1));
    if (clamped === currentScene) return;
    currentScene = clamped;
    scenes.forEach((s, i) => {
      const isActive = i === clamped;
      s.classList.toggle('sc-scene--active', isActive);
      if (!isActive) {
        const macroImg = s.querySelector('.sc-macro-img');
        const headline = s.querySelector('.sc-macro-headline');
        const stoneHL = s.querySelector('.sc-stone-headline');
        const expandImg = s.querySelector('.sc-tripanel-card--expand img');
        if (macroImg) macroImg.style.setProperty('--macro-zoom', '1');
        if (headline) headline.style.setProperty('--headline-opacity', '0');
        if (stoneHL) stoneHL.style.setProperty('--stone-headline-opacity', '0');
        if (expandImg) {
          expandImg.style.setProperty('--expand-shift', '0px');
          expandImg.style.setProperty('--expand-zoom', '1');
        }
      }
    });
    sceneDots.forEach((dot, i) => dot.classList.toggle('is-active', i === clamped));
    if (isCompactMode()) {
      applySceneVisuals(clamped, 0.85);
    }
  }

  function goToScene(idx) {
    const target = Math.max(0, Math.min(idx, SCENE_COUNT - 1));
    if (isCompactMode()) {
      activateScene(target);
      return;
    }
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    const targetProgress = (target + 0.35) / SCENE_COUNT;
    window.scrollTo({ top: track.offsetTop + scrollable * targetProgress, behavior: 'smooth' });
  }

  let ticking = false;
  function onScroll() {
    ticking = false;
    if (isCompactMode()) return;
    const rect = track.getBoundingClientRect();
    const scrollable = Math.max(track.offsetHeight - window.innerHeight, 1);
    const progress = Math.min(Math.max(-rect.top / scrollable, 0), 1);

    const sceneProgress = progress * SCENE_COUNT;
    const idx = Math.min(Math.floor(sceneProgress), SCENE_COUNT - 1);
    const localProgress = sceneProgress - idx;

    activateScene(idx);
    applySceneVisuals(idx, localProgress);
  }

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        requestAnimationFrame(onScroll);
      }
    },
    { passive: true }
  );

  window.addEventListener(
    'resize',
    () => {
      if (isCompactMode()) {
        activateScene(currentScene >= 0 ? currentScene : 0);
      } else {
        onScroll();
      }
    },
    { passive: true }
  );

  sceneDots.forEach((dot) => {
    dot.addEventListener('click', (e) => {
      e.stopPropagation();
      goToScene(Number(dot.dataset.sceneTarget));
    });
  });

  if (frame) {
    let touchStartX = 0;
    let touchStartY = 0;
    frame.addEventListener(
      'touchstart',
      (e) => {
        touchStartX = e.changedTouches[0].clientX;
        touchStartY = e.changedTouches[0].clientY;
      },
      { passive: true }
    );

    frame.addEventListener(
      'touchend',
      (e) => {
        if (!isCompactMode()) return;
        const dx = e.changedTouches[0].clientX - touchStartX;
        const dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 48 && Math.abs(dx) > Math.abs(dy) * 1.2) {
          if (dx < 0 && currentScene < SCENE_COUNT - 1) {
            goToScene(currentScene + 1);
          } else if (dx > 0 && currentScene > 0) {
            goToScene(currentScene - 1);
          }
        }
      },
      { passive: true }
    );
  }

  track._goToScene = goToScene;

  if (isCompactMode()) {
    activateScene(0);
  } else {
    onScroll();
  }
}

function initTestimonials() {
  const quotes = document.querySelectorAll('.testimonial-quote');
  const dots = document.querySelectorAll('.t-dot');
  if (!quotes.length) return;

  function showTestimonial(idx) {
    state.testimonialIndex = (idx + quotes.length) % quotes.length;
    quotes.forEach((q, i) => q.classList.toggle('is-active', i === state.testimonialIndex));
    dots.forEach((d, i) => d.classList.toggle('is-active', i === state.testimonialIndex));
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => showTestimonial(Number(dot.dataset.t)));
  });

  setInterval(() => {
    showTestimonial(state.testimonialIndex + 1);
  }, 6500);
}

function initScrollReveal() {
  const elements = document.querySelectorAll('.reveal');
  if (!('IntersectionObserver' in window)) {
    elements.forEach((el) => el.classList.add('is-revealed'));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-revealed');
          obs.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.12 }
  );

  elements.forEach((el) => observer.observe(el));
}

/* ============================================================================
   9. INICIALIZACIÓN Y EVENTOS
   ============================================================================ */
if ('scrollRestoration' in history) {
  history.scrollRestoration = 'manual';
}

document.addEventListener('DOMContentLoaded', () => {
  if (!window.location.hash) {
    window.scrollTo({ top: 0, behavior: 'instant' });
  }

  document.getElementById('currentYear').textContent = new Date().getFullYear();
  document.getElementById('footerWaLink').href = buildWhatsAppUrl(
    'Hola Joyería Sagrado, quisiera encontrar la pieza perfecta en Plata 950 u Oro 18K.'
  );

  updateAdminUI();
  updateBagUI(false);
  initHeroCarousel();
  initV2Showcase();
  initTestimonials();
  initScrollReveal();
  loadCatalogFromSupabase();
  loadCategoriesFromSupabase();
  initSupabaseAuth();

  // Header + botón flotante de WhatsApp
  const header = document.getElementById('siteHeader');
  const waFloatBtn = document.getElementById('waFloatBtn');
  const showcaseTrack = document.getElementById('showcaseTrack');
  function syncScrollChrome() {
    header.classList.toggle('is-scrolled', window.scrollY > 36);
    if (waFloatBtn) {
      let inPinnedShowcase = false;
      if (showcaseTrack && window.innerWidth > 980) {
        const rect = showcaseTrack.getBoundingClientRect();
        inPinnedShowcase = rect.top <= 40 && rect.bottom >= window.innerHeight - 60;
      }
      waFloatBtn.classList.toggle('is-visible', window.scrollY > 180 && !inPinnedShowcase);
    }
  }
  window.addEventListener('scroll', syncScrollChrome, { passive: true });
  window.addEventListener('resize', syncScrollChrome, { passive: true });
  syncScrollChrome();

  // Menú móvil
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileDrawer = document.getElementById('mobileDrawer');
  mobileBtn.addEventListener('click', () => {
    const isHidden = mobileDrawer.hidden;
    mobileDrawer.hidden = !isHidden;
    mobileBtn.setAttribute('aria-expanded', String(isHidden));
  });
  mobileDrawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      mobileDrawer.hidden = true;
      mobileBtn.setAttribute('aria-expanded', 'false');
    });
  });

  // Panel de búsqueda
  const searchPanel = document.getElementById('searchPanel');
  const headerSearchInput = document.getElementById('headerSearchInput');
  const catalogSearchInput = document.getElementById('catalogSearchInput');

  document.getElementById('openSearchBtn').addEventListener('click', () => {
    searchPanel.hidden = !searchPanel.hidden;
    if (!searchPanel.hidden) headerSearchInput.focus();
  });

  document.getElementById('closeSearchBtn').addEventListener('click', () => {
    searchPanel.hidden = true;
  });

  function syncSearch(value) {
    state.searchQuery = value;
    headerSearchInput.value = value;
    catalogSearchInput.value = value;
    renderCatalog();
  }

  headerSearchInput.addEventListener('input', (e) => {
    syncSearch(e.target.value);
    if (e.target.value.trim().length > 1) {
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
  catalogSearchInput.addEventListener('input', (e) => syncSearch(e.target.value));

  // Filtros y tarjetas de acceso rápido por ocasión
  function activateCategoryFilter(catName, scrollToCatalog = false) {
    state.activeCategory = catName;
    if (catName !== 'Todos') {
      const match = getAllCategories().find((c) => c.value.toLowerCase() === catName.toLowerCase());
      if (match && !match.featured && countProductsInCategory(match.value) === 0) {
        state.showAllCategories = true;
      }
    }
    renderCatalog();
    if (scrollToCatalog) {
      document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }

  document.getElementById('filterPills').addEventListener('click', (e) => {
    const moreBtn = e.target.closest('#toggleAllCategoriesBtn');
    if (moreBtn) {
      state.showAllCategories = !state.showAllCategories;
      renderFilterPills();
      return;
    }
    const btn = e.target.closest('.filter-pill');
    if (!btn || !btn.dataset.category) return;
    activateCategoryFilter(btn.dataset.category, false);
  });

  document.getElementById('emptyResetFilterBtn')?.addEventListener('click', () => {
    syncSearch('');
    activateCategoryFilter('Todos', false);
  });

  document.querySelectorAll('[data-jump-category]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      activateCategoryFilter(el.dataset.jumpCategory, true);
    });
  });

  // Taller & Joyería a Medida / Arreglos / Mejoras
  const bespokeServiceCards = document.querySelectorAll('.bespoke-service-card');
  const bespokeServiceSelect = document.getElementById('bespokeServiceSelect');
  const customOrderForm = document.getElementById('customOrderForm');

  function syncBespokeCards(serviceVal) {
    bespokeServiceCards.forEach((card) => {
      const isMatch = card.dataset.service === serviceVal;
      card.classList.toggle('is-active', isMatch);
      card.setAttribute('aria-selected', String(isMatch));
    });
  }

  bespokeServiceCards.forEach((card) => {
    card.addEventListener('click', () => {
      const svc = card.dataset.service;
      if (bespokeServiceSelect && svc) {
        bespokeServiceSelect.value = svc;
      }
      syncBespokeCards(svc);
    });
  });

  if (bespokeServiceSelect) {
    bespokeServiceSelect.addEventListener('change', (e) => {
      syncBespokeCards(e.target.value);
    });
  }

  if (customOrderForm) {
    customOrderForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const service = document.getElementById('bespokeServiceSelect')?.value || 'Fabricación a medida';
      const piece = document.getElementById('bespokePieceSelect')?.value || 'Anillo';
      const material = document.getElementById('bespokeMaterialSelect')?.value || 'Por asesorar';
      const budgetOrSize = document.getElementById('bespokeBudgetInput')?.value.trim();
      const desc = document.getElementById('bespokeDescInput')?.value.trim();
      const willSendPhoto = Boolean(document.getElementById('bespokePhotoRefCheck')?.checked);
      if (!desc) return;

      const lines = [
        'Hola Joyería Sagrado, envío esta solicitud para *Joyas a Medida y Taller / Arreglos*:',
        `• Servicio: ${service}`,
        `• Tipo de pieza: ${piece}`,
        `• Material deseado o actual: ${material}`,
      ];
      if (budgetOrSize) lines.push(`• Presupuesto / talla / fecha: ${budgetOrSize}`);
      lines.push(`• Detalles: ${desc}`);
      lines.push(
        willSendPhoto
          ? '• Foto de referencia: Sí, la adjuntaré enseguida por este chat.'
          : '• Foto de referencia: Por el momento sin foto.'
      );

      window.open(buildWhatsAppUrl(lines.join('\n')), '_blank', 'noopener');
      showToast(
        'Abriendo WhatsApp',
        willSendPhoto
          ? 'Solo envía el mensaje y adjunta tu foto de referencia.'
          : 'Tu solicitud está lista para enviar.',
        false
      );
    });
  }

  // Gestión de categorías (modal Admin + creador inline con slug automático)
  const categoryModal = document.getElementById('categoryModal');
  const openCategoryModalBtn = document.getElementById('openCategoryModalBtn');
  const closeCategoryModalBtn = document.getElementById('closeCategoryModalBtn');
  const addCategoryForm = document.getElementById('addCategoryForm');
  const newCategoryModalInput = document.getElementById('newCategoryModalInput');
  const newCategorySlugPreview = document.getElementById('newCategorySlugPreview');
  const categoryManagerList = document.getElementById('categoryManagerList');

  function updateModalSlugPreview() {
    if (!newCategorySlugPreview) return;
    const slug = slugifyCategory(newCategoryModalInput?.value || '');
    newCategorySlugPreview.textContent = slug || '—';
  }

  newCategoryModalInput?.addEventListener('input', updateModalSlugPreview);

  function openCategoryModal() {
    if (!state.isAdmin) {
      openAdminLoginModal();
      return;
    }
    renderCategoryManagerList();
    updateModalSlugPreview();
    categoryModal.hidden = false;
    categoryModal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => categoryModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
    newCategoryModalInput?.focus();
  }

  function closeCategoryModal() {
    if (!categoryModal || categoryModal.hidden) return;
    categoryModal.classList.remove('is-open');
    categoryModal.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      categoryModal.hidden = true;
      document.body.style.overflow = '';
    }, 240);
  }

  openCategoryModalBtn?.addEventListener('click', openCategoryModal);
  closeCategoryModalBtn?.addEventListener('click', closeCategoryModal);
  categoryModal?.addEventListener('click', (e) => {
    if (e.target.id === 'categoryModal') closeCategoryModal();
  });

  addCategoryForm?.addEventListener('submit', async (e) => {
    e.preventDefault();
    const res = await addNewCategory(newCategoryModalInput?.value);
    if (!res.ok) {
      showToast('Categoría inválida', res.message, false);
      return;
    }
    if (newCategoryModalInput) newCategoryModalInput.value = '';
    updateModalSlugPreview();
    showToast(
      res.existed ? 'Ya existía' : `Categoría "${res.value}" creada`,
      res.existed
        ? 'La categoría ya estaba disponible en el catálogo.'
        : res.persistedRemote
          ? `Guardada en Supabase (slug: ${res.slug}).`
          : `Lista en filtros y selector (slug: ${res.slug}).`,
      false
    );
  });

  categoryManagerList?.addEventListener('click', async (e) => {
    const startEditBtn = e.target.closest('[data-start-edit-cat]');
    if (startEditBtn) {
      state.editingCategorySlug = startEditBtn.dataset.startEditCat;
      renderCategoryManagerList();
      const input = categoryManagerList.querySelector('.category-row-edit-input');
      if (input) {
        input.focus();
        input.select();
      }
      return;
    }

    const cancelEditBtn = e.target.closest('[data-cancel-edit-cat]');
    if (cancelEditBtn) {
      state.editingCategorySlug = null;
      renderCategoryManagerList();
      return;
    }

    const removeBtn = e.target.closest('[data-remove-category]');
    if (!removeBtn) return;
    const cat = removeBtn.dataset.removeCategory;
    const slug = removeBtn.dataset.removeSlug;
    const count = Number(removeBtn.dataset.removeCount || '0');
    const confirmMsg =
      count > 0
        ? `¿Eliminar la categoría "${cat}"?\n\nTiene ${count} ${count === 1 ? 'joya asignada' : 'joyas asignadas'}, que seguirán visibles en "Todas" hasta que las edites.`
        : `¿Eliminar la categoría "${cat}" del catálogo?`;
    if (!window.confirm(confirmMsg)) return;

    await removeCustomCategory(cat, slug);
    showToast('Categoría eliminada', `"${cat}" fue quitada de los filtros.`, false);
  });

  categoryManagerList?.addEventListener('input', (e) => {
    const input = e.target.closest('.category-row-edit-input');
    if (!input) return;
    const form = input.closest('[data-rename-cat-form]');
    const preview = form?.querySelector('[data-edit-slug-preview]');
    if (preview) {
      preview.textContent = `slug: ${slugifyCategory(input.value) || '—'}`;
    }
  });

  categoryManagerList?.addEventListener('submit', async (e) => {
    const form = e.target.closest('[data-rename-cat-form]');
    if (!form) return;
    e.preventDefault();
    const oldVal = form.dataset.oldValue;
    const oldSlug = form.dataset.oldSlug;
    const input = form.querySelector('.category-row-edit-input');
    const res = await renameCategory(oldVal, oldSlug, input?.value);
    if (!res.ok) {
      showToast('No se pudo renombrar', res.message, false);
      return;
    }
    const extra =
      res.updatedProducts > 0
        ? ` (${res.updatedProducts} ${res.updatedProducts === 1 ? 'joya actualizada' : 'joyas actualizadas'})`
        : '';
    showToast(`Categoría actualizada a "${res.value}"`, `Slug: ${res.slug}${extra}`, false);
  });

  const toggleInlineNewCatBtn = document.getElementById('toggleInlineNewCatBtn');
  const inlineNewCatBox = document.getElementById('inlineNewCatBox');
  const inlineNewCatInput = document.getElementById('inlineNewCatInput');
  const inlineNewCatSlugPreview = document.getElementById('inlineNewCatSlugPreview');
  const inlineNewCatConfirmBtn = document.getElementById('inlineNewCatConfirmBtn');

  function updateInlineSlugPreview() {
    if (!inlineNewCatSlugPreview) return;
    const slug = slugifyCategory(inlineNewCatInput?.value || '');
    inlineNewCatSlugPreview.textContent = `slug: ${slug || '—'}`;
  }

  inlineNewCatInput?.addEventListener('input', updateInlineSlugPreview);

  toggleInlineNewCatBtn?.addEventListener('click', () => {
    if (!inlineNewCatBox) return;
    const show = inlineNewCatBox.hidden;
    inlineNewCatBox.hidden = !show;
    updateInlineSlugPreview();
    if (show) inlineNewCatInput?.focus();
  });

  async function commitInlineCategory() {
    const res = await addNewCategory(inlineNewCatInput?.value);
    if (!res.ok) {
      showToast('Categoría inválida', res.message, false);
      return;
    }
    if (inlineNewCatInput) inlineNewCatInput.value = '';
    updateInlineSlugPreview();
    if (inlineNewCatBox) inlineNewCatBox.hidden = true;
    showToast(
      res.existed ? 'Categoría seleccionada' : `Categoría "${res.value}" creada`,
      `Slug: ${res.slug} · Lista para publicar.`,
      false
    );
  }

  inlineNewCatConfirmBtn?.addEventListener('click', commitInlineCategory);
  inlineNewCatInput?.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      commitInlineCategory();
    }
  });

  // Desplazamiento suave en anclas internas
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener('click', (e) => {
      if (anchor.hasAttribute('data-jump-category')) return;
      const targetId = anchor.getAttribute('href');
      if (!targetId || targetId === '#') return;
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        e.preventDefault();
        targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  // Flecha inferior del Hero
  const heroScrollArrow = document.getElementById('heroScrollArrow');
  if (heroScrollArrow) {
    heroScrollArrow.addEventListener('click', () => {
      document.getElementById('colecciones')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // Botones del Lookbook (flechas circulares + lupa + bolsa)
  document.querySelectorAll('.sc-circle-arrow').forEach((btn) => {
    btn.addEventListener('click', (e) => {
      e.stopPropagation();
      const parentScene = btn.closest('.sc-scene');
      const track = document.getElementById('showcaseTrack');
      if (parentScene && parentScene.id === 'scene0' && track && track._goToScene) {
        track._goToScene(1);
      } else {
        document.getElementById('catalogo')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });

  const scSearchBtn = document.querySelector('.showcase-topbar .sc-icon-pill[aria-label="Buscar"]');
  if (scSearchBtn) {
    scSearchBtn.addEventListener('click', () => {
      searchPanel.hidden = false;
      headerSearchInput.focus();
    });
  }

  const scBagBtn = document.querySelector('.showcase-topbar .sc-icon-pill[aria-label="Bolsa"]');
  if (scBagBtn) {
    scBagBtn.addEventListener('click', openBagDrawer);
  }

  // Selector de ocasión dentro del modal
  const modalOccasionSelect = document.getElementById('modalOccasionSelect');
  if (modalOccasionSelect) {
    modalOccasionSelect.addEventListener('change', refreshModalWhatsAppLink);
  }

  // Helpers de edición y borrado de productos (public.productos + Storage 'catalogo-joyas')
  async function deleteProductById(idToDelete, triggerBtn = null) {
    if (!state.isAdmin || !supabaseClient) return;
    const targetProduct = state.products.find((p) => p.id === idToDelete);
    if (!targetProduct) return;

    const confirmed = window.confirm(
      `¿Eliminar "${targetProduct.nombre}" (${targetProduct.id}) del catálogo${
        extractStoragePathFromUrl(targetProduct.imagen_url) ? ' y su foto en Storage' : ''
      }?`
    );
    if (!confirmed) return;

    if (triggerBtn) triggerBtn.disabled = true;
    try {
      const { error: dbError } = await supabaseClient
        .from('productos')
        .delete()
        .eq('id', idToDelete);

      if (dbError) throw dbError;

      const storagePath = extractStoragePathFromUrl(targetProduct.imagen_url);
      if (storagePath) {
        const { error: storageError } = await supabaseClient.storage
          .from(CONFIG.SUPABASE_BUCKET)
          .remove([storagePath]);
        if (storageError) {
          console.warn('Registro eliminado, pero no se pudo borrar la imagen en Storage:', storageError.message);
        }
      }

      state.products = state.products.filter((p) => p.id !== idToDelete);
      if (state.bag.some((item) => item.id === idToDelete)) {
        state.bag = state.bag.filter((item) => item.id !== idToDelete);
        saveBagToStorage();
        updateBagUI(false);
      }
      closeProductModal();
      renderCatalog();
      renderCategoryManagerList();
      showToast('Pieza eliminada', 'Se borró correctamente del catálogo.', false);
    } catch (err) {
      console.error('Error eliminando pieza:', err);
      if (triggerBtn) triggerBtn.disabled = false;
      showToast('No se pudo eliminar', err?.message || 'Revisa tu sesión admin e intenta de nuevo.', false);
    }
  }

  // Clic en tarjetas de producto o acciones Admin (editar / eliminar cualquier pieza)
  document.addEventListener('click', async (e) => {
    const editBtn = e.target.closest('[data-edit-product]');
    if (editBtn) {
      e.stopPropagation();
      openEditProductModal(editBtn.dataset.editProduct);
      return;
    }

    const deleteBtn = e.target.closest('[data-delete-product]');
    if (deleteBtn) {
      e.stopPropagation();
      await deleteProductById(deleteBtn.dataset.deleteProduct, deleteBtn);
      return;
    }

    const card = e.target.closest('[data-product-id]');
    if (card) {
      openProductModal(card.dataset.productId);
    }
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      const card = e.target.closest('[data-product-id]');
      if (card) openProductModal(card.dataset.productId);
    }
    if (e.key === 'Escape') {
      closeProductModal();
      closeBagDrawer();
      closeUploadModal();
      closeAdminLoginModal();
      closeCategoryModal();
    }
  });

  // Login de Administrador (con opción para guardar usuario y contraseña)
  const adminLoginModal = document.getElementById('adminLoginModal');
  const adminLoginForm = document.getElementById('adminLoginForm');
  const adminLoginError = document.getElementById('adminLoginError');
  const adminEmailInput = document.getElementById('adminEmailInput');
  const adminPassInput = document.getElementById('adminPassInput');
  const rememberAdminCheck = document.getElementById('rememberAdminCheck');
  const toggleAdminPassBtn = document.getElementById('toggleAdminPassBtn');

  function loadSavedAdminCredentials() {
    try {
      const raw = localStorage.getItem(STORAGE_KEYS.SAVED_ADMIN_LOGIN);
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      if (!parsed || typeof parsed !== 'object') return null;
      return {
        email: typeof parsed.email === 'string' ? parsed.email : '',
        password: typeof parsed.password === 'string' ? parsed.password : '',
      };
    } catch {
      return null;
    }
  }

  function saveAdminCredentials(email, password) {
    try {
      localStorage.setItem(
        STORAGE_KEYS.SAVED_ADMIN_LOGIN,
        JSON.stringify({ email, password })
      );
    } catch {
      // Ignorar si el navegador restringe almacenamiento local
    }
  }

  function clearSavedAdminCredentials() {
    try {
      localStorage.removeItem(STORAGE_KEYS.SAVED_ADMIN_LOGIN);
    } catch {
      // Ignorar errores silenciosos
    }
  }

  function hydrateSavedAdminFields() {
    const saved = loadSavedAdminCredentials();
    if (saved && (saved.email || saved.password)) {
      if (adminEmailInput) adminEmailInput.value = saved.email;
      if (adminPassInput) adminPassInput.value = saved.password;
      if (rememberAdminCheck) rememberAdminCheck.checked = true;
    }
  }

  hydrateSavedAdminFields();

  rememberAdminCheck?.addEventListener('change', () => {
    if (!rememberAdminCheck.checked) {
      clearSavedAdminCredentials();
    }
  });

  function setPasswordVisibility(isVisible) {
    if (!adminPassInput || !toggleAdminPassBtn) return;
    adminPassInput.type = isVisible ? 'text' : 'password';
    toggleAdminPassBtn.setAttribute('aria-pressed', String(isVisible));
    toggleAdminPassBtn.setAttribute(
      'aria-label',
      isVisible ? 'Ocultar contraseña' : 'Mostrar contraseña'
    );
    const eyeOpen = toggleAdminPassBtn.querySelector('.icon-eye-open');
    const eyeOff = toggleAdminPassBtn.querySelector('.icon-eye-off');
    if (eyeOpen) eyeOpen.toggleAttribute('hidden', isVisible);
    if (eyeOff) eyeOff.toggleAttribute('hidden', !isVisible);
  }

  if (toggleAdminPassBtn && adminPassInput) {
    toggleAdminPassBtn.addEventListener('click', () => {
      const show = adminPassInput.type === 'password';
      setPasswordVisibility(show);
      adminPassInput.focus();
    });
  }

  function openAdminLoginModal() {
    if (state.isAdmin) {
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
      openUploadModal();
      return;
    }
    hydrateSavedAdminFields();
    setPasswordVisibility(false);
    adminLoginError.hidden = true;
    adminLoginModal.hidden = false;
    adminLoginModal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => adminLoginModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  function closeAdminLoginModal() {
    if (!adminLoginModal || adminLoginModal.hidden) return;
    adminLoginModal.classList.remove('is-open');
    adminLoginModal.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      adminLoginModal.hidden = true;
      setPasswordVisibility(false);
      document.body.style.overflow = '';
    }, 240);
  }

  document.getElementById('openAdminLoginBtn').addEventListener('click', openAdminLoginModal);
  document.getElementById('closeAdminLoginBtn').addEventListener('click', closeAdminLoginModal);
  adminLoginModal.addEventListener('click', (e) => {
    if (e.target.id === 'adminLoginModal') closeAdminLoginModal();
  });

  const adminLoginSubmitBtn = document.getElementById('adminLoginSubmitBtn');
  const adminLoginSubmitSpan = adminLoginSubmitBtn?.querySelector('span');

  adminLoginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!supabaseClient) {
      adminLoginError.textContent = 'No se pudo cargar Supabase. Recarga la página e intenta de nuevo.';
      adminLoginError.hidden = false;
      return;
    }

    const email = document.getElementById('adminEmailInput').value.trim().toLowerCase();
    const password = document.getElementById('adminPassInput').value;

    adminLoginError.hidden = true;
    if (adminLoginSubmitBtn) adminLoginSubmitBtn.disabled = true;
    if (adminLoginSubmitSpan) adminLoginSubmitSpan.textContent = 'Verificando...';

    try {
      const { data, error } = await supabaseClient.auth.signInWithPassword({ email, password });
      if (error) throw error;

      if (!isAuthorizedAdmin(data?.session)) {
        await supabaseClient.auth.signOut();
        adminLoginError.textContent = 'Esta cuenta no tiene permisos de administración.';
        adminLoginError.hidden = false;
        return;
      }

      if (rememberAdminCheck?.checked) {
        saveAdminCredentials(email, password);
        if (window.PasswordCredential && navigator.credentials?.store) {
          try {
            const cred = new window.PasswordCredential({ id: email, password });
            await navigator.credentials.store(cred);
          } catch {
            // El navegador gestiona su propio autocompletado estándar
          }
        }
      } else {
        clearSavedAdminCredentials();
        if (adminPassInput) adminPassInput.value = '';
      }

      state.isAdmin = true;
      updateAdminUI();
      setPasswordVisibility(false);
      adminLoginError.hidden = true;
      closeAdminLoginModal();
      document.getElementById('catalogo').scrollIntoView({ behavior: 'smooth', block: 'start' });
      showToast('Sesión iniciada', 'Ya puedes subir y gestionar piezas del catálogo.', false);
    } catch (err) {
      const rawMsg = String(err?.message || '').toLowerCase();
      if (rawMsg.includes('invalid login credentials') || rawMsg.includes('invalid')) {
        adminLoginError.textContent = 'Correo o contraseña incorrectos. Verifica tus datos (ojo para ver la clave) o restablécela en Supabase → Authentication → Users.';
      } else if (rawMsg.includes('email not confirmed')) {
        adminLoginError.textContent = 'El correo aún no está confirmado en Supabase Auth. Activa "Confirm email" en Authentication → Users.';
      } else if (rawMsg.includes('too many') || rawMsg.includes('rate limit')) {
        adminLoginError.textContent = 'Demasiados intentos seguidos. Espera unos segundos e intenta de nuevo.';
      } else {
        adminLoginError.textContent = 'No se pudo iniciar sesión. Revisa tu conexión e intenta de nuevo.';
      }
      adminLoginError.hidden = false;
    } finally {
      if (adminLoginSubmitBtn) adminLoginSubmitBtn.disabled = false;
      if (adminLoginSubmitSpan) adminLoginSubmitSpan.textContent = 'Ingresar al catálogo';
    }
  });

  document.getElementById('adminLogoutBtn').addEventListener('click', async () => {
    try {
      if (supabaseClient) await supabaseClient.auth.signOut();
    } catch (err) {
      console.warn('Error cerrando sesión en Supabase:', err?.message || err);
    } finally {
      state.isAdmin = false;
      updateAdminUI();
      showToast('Sesión cerrada', 'Modo visitante activado.', false);
    }
  });

  // Subida y edición de piezas del catálogo (Storage 'catalogo-joyas' + tabla public.productos)
  const uploadModal = document.getElementById('uploadModal');
  const uploadForm = document.getElementById('uploadProductForm');
  const uploadModalEyebrow = document.getElementById('uploadModalEyebrow');
  const uploadModalTitle = document.getElementById('uploadModalTitle');
  const uploadFileInput = document.getElementById('uploadImageFile');
  const uploadUrlInput = document.getElementById('uploadImageUrl');
  const uploadPreviewImg = document.getElementById('uploadPreviewImg');
  const uploadPlaceholder = document.getElementById('uploadPlaceholder');
  const uploadDropzone = document.getElementById('uploadDropzone');
  const uploadSubmitBtn = document.getElementById('uploadSubmitBtn');
  const uploadSubmitSpan = uploadSubmitBtn?.querySelector('span');
  let pendingImageBlob = null;
  let pendingImageContentType = '';
  let pendingImageExt = '';
  let pendingPreviewObjectUrl = '';
  let editingProductId = null;
  let editingOriginalImageUrl = '';

  function clearPendingImage() {
    if (pendingPreviewObjectUrl) {
      URL.revokeObjectURL(pendingPreviewObjectUrl);
      pendingPreviewObjectUrl = '';
    }
    pendingImageBlob = null;
    pendingImageContentType = '';
    pendingImageExt = '';
  }

  function setUploadPreview(src) {
    if (src) {
      uploadPreviewImg.src = src;
      uploadPreviewImg.hidden = false;
      uploadPlaceholder.hidden = true;
    } else {
      uploadPreviewImg.src = '';
      uploadPreviewImg.hidden = true;
      uploadPlaceholder.hidden = false;
    }
  }

  function openUploadModal() {
    if (!state.isAdmin) {
      openAdminLoginModal();
      return;
    }
    editingProductId = null;
    editingOriginalImageUrl = '';
    uploadForm.reset();
    clearPendingImage();
    setUploadPreview('');
    if (uploadModalEyebrow) uploadModalEyebrow.textContent = 'Catálogo Joyería Sagrado';
    if (uploadModalTitle) uploadModalTitle.textContent = 'Añadir Nueva Pieza';
    if (uploadSubmitSpan) uploadSubmitSpan.textContent = 'Publicar en el catálogo';
    const matSelect = document.getElementById('uploadMaterial');
    if (matSelect) matSelect.value = 'Plata 950';
    const dispInput = document.getElementById('uploadDisponible');
    if (dispInput) dispInput.value = 'Disponible · Estuche de presentación + tarjeta dedicada';
    renderUploadCategoryOptions();
    if (inlineNewCatBox) inlineNewCatBox.hidden = true;
    uploadModal.hidden = false;
    uploadModal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => uploadModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  function openEditProductModal(productId) {
    if (!state.isAdmin) {
      openAdminLoginModal();
      return;
    }
    const product = state.products.find((p) => p.id === productId);
    if (!product) return;

    closeProductModal();
    editingProductId = product.id;
    editingOriginalImageUrl = product.imagen_url || '';
    clearPendingImage();
    uploadForm.reset();

    if (uploadModalEyebrow) uploadModalEyebrow.textContent = `Editando · ${product.id}`;
    if (uploadModalTitle) uploadModalTitle.textContent = 'Editar Pieza';
    if (uploadSubmitSpan) uploadSubmitSpan.textContent = 'Guardar cambios';

    document.getElementById('uploadName').value = product.nombre || '';
    const tipoSelect = document.getElementById('uploadTipo');
    if (tipoSelect) {
      const hasTipo = Array.from(tipoSelect.options).some((opt) => opt.value === product.tipo);
      if (!hasTipo && product.tipo) {
        const opt = document.createElement('option');
        opt.value = product.tipo;
        opt.textContent = product.tipo;
        tipoSelect.appendChild(opt);
      }
      tipoSelect.value = product.tipo || 'Anillos';
    }

    renderUploadCategoryOptions(product.categoria);
    const catSelect = document.getElementById('uploadCategory');
    if (catSelect && product.categoria) {
      const hasCat = Array.from(catSelect.options).some((opt) => opt.value === product.categoria);
      if (!hasCat) {
        const opt = document.createElement('option');
        opt.value = product.categoria;
        opt.textContent = product.categoria;
        catSelect.appendChild(opt);
      }
      catSelect.value = product.categoria;
    }

    const isGold18k = /oro|18\s*k/i.test(String(product.material || ''));
    document.getElementById('uploadMaterial').value = isGold18k ? 'Oro 18K' : 'Plata 950';
    const dispInput = document.getElementById('uploadDisponible');
    if (dispInput) dispInput.value = product.disponible || '';
    document.getElementById('uploadDesc').value = product.descripcion || '';

    const isAbsoluteUrl = /^https?:\/\//i.test(product.imagen_url || '');
    uploadUrlInput.value = isAbsoluteUrl ? product.imagen_url : '';
    setUploadPreview(product.imagen_url || '');

    if (inlineNewCatBox) inlineNewCatBox.hidden = true;
    uploadModal.hidden = false;
    uploadModal.setAttribute('aria-hidden', 'false');
    requestAnimationFrame(() => uploadModal.classList.add('is-open'));
    document.body.style.overflow = 'hidden';
  }

  function closeUploadModal() {
    if (!uploadModal || uploadModal.hidden) return;
    uploadModal.classList.remove('is-open');
    uploadModal.setAttribute('aria-hidden', 'true');
    setTimeout(() => {
      uploadModal.hidden = true;
      editingProductId = null;
      editingOriginalImageUrl = '';
      clearPendingImage();
      document.body.style.overflow = '';
    }, 240);
  }

  function canvasToBlob(canvas, type, quality) {
    return new Promise((resolve) => {
      canvas.toBlob((blob) => resolve(blob), type, quality);
    });
  }

  function compressImageToBlob(file) {
    return new Promise((resolve, reject) => {
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = async () => {
          try {
            const maxDim = 1080;
            let { width, height } = img;
            if (width > maxDim || height > maxDim) {
              if (width > height) {
                height = Math.round((height * maxDim) / width);
                width = maxDim;
              } else {
                width = Math.round((width * maxDim) / height);
                height = maxDim;
              }
            }
            const canvas = document.createElement('canvas');
            canvas.width = width;
            canvas.height = height;
            const ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);

            let blob = await canvasToBlob(canvas, 'image/webp', 0.82);
            let contentType = 'image/webp';
            let ext = 'webp';

            if (!blob || blob.type !== 'image/webp') {
              blob = await canvasToBlob(canvas, 'image/jpeg', 0.85);
              contentType = 'image/jpeg';
              ext = 'jpg';
            }

            if (!blob) {
              reject(new Error('No se pudo generar la imagen comprimida.'));
              return;
            }

            if (blob.size > 5 * 1024 * 1024) {
              blob = await canvasToBlob(canvas, 'image/jpeg', 0.72);
              contentType = 'image/jpeg';
              ext = 'jpg';
            }

            if (!blob || blob.size > 5 * 1024 * 1024) {
              reject(new Error('La imagen supera el límite de 5 MB permitido.'));
              return;
            }

            resolve({ blob, contentType, ext });
          } catch (err) {
            reject(err);
          }
        };
        img.onerror = () => reject(new Error('Archivo de imagen no válido.'));
        img.src = reader.result;
      };
      reader.onerror = () => reject(new Error('No se pudo leer el archivo seleccionado.'));
      reader.readAsDataURL(file);
    });
  }

  const ALLOWED_IMAGE_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);

  async function handleImageFile(file) {
    if (!file) return;
    if (!ALLOWED_IMAGE_TYPES.has(file.type)) {
      showToast('Formato no compatible', 'Sube una imagen JPEG, PNG o WebP.', false);
      return;
    }
    try {
      const compressed = await compressImageToBlob(file);
      clearPendingImage();
      pendingImageBlob = compressed.blob;
      pendingImageContentType = compressed.contentType;
      pendingImageExt = compressed.ext;
      pendingPreviewObjectUrl = URL.createObjectURL(compressed.blob);
      setUploadPreview(pendingPreviewObjectUrl);
      const sizeKb = Math.max(1, Math.round(compressed.blob.size / 1024));
      showToast('Foto lista para subir', `Optimizada (${sizeKb} KB · ${compressed.ext.toUpperCase()}).`, false);
    } catch (err) {
      showToast('No se pudo procesar la imagen', err?.message || 'Prueba otra foto o pega un enlace URL.', false);
    }
  }

  document.getElementById('openUploadModalBtn').addEventListener('click', openUploadModal);
  document.getElementById('closeUploadModalBtn').addEventListener('click', closeUploadModal);
  uploadModal.addEventListener('click', (e) => {
    if (e.target.id === 'uploadModal') closeUploadModal();
  });

  uploadFileInput.addEventListener('change', (e) => {
    handleImageFile(e.target.files?.[0]);
  });

  uploadDropzone.addEventListener('dragover', (e) => {
    e.preventDefault();
    uploadDropzone.classList.add('is-dragover');
  });
  uploadDropzone.addEventListener('dragleave', () => {
    uploadDropzone.classList.remove('is-dragover');
  });
  uploadDropzone.addEventListener('drop', (e) => {
    e.preventDefault();
    uploadDropzone.classList.remove('is-dragover');
    handleImageFile(e.dataTransfer?.files?.[0]);
  });

  uploadUrlInput.addEventListener('input', (e) => {
    const val = e.target.value.trim();
    if (val && !pendingImageBlob) {
      setUploadPreview(val);
    } else if (!val && !pendingImageBlob) {
      setUploadPreview('');
    }
  });

  uploadForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    if (!state.isAdmin || !supabaseClient) {
      showToast('Sesión requerida', 'Inicia sesión como administrador para publicar.', false);
      return;
    }

    const isEditing = Boolean(editingProductId);
    const nombre = document.getElementById('uploadName').value.trim();
    const tipo = document.getElementById('uploadTipo')?.value || 'Anillos';
    const categoria = document.getElementById('uploadCategory').value;
    const material =
      document.getElementById('uploadMaterial').value === 'Oro 18K' ? 'Oro 18K' : 'Plata 950';
    const disponible =
      document.getElementById('uploadDisponible')?.value.trim() ||
      'Disponible · Estuche de presentación + tarjeta dedicada';
    const descripcion =
      document.getElementById('uploadDesc').value.trim() ||
      'Pieza real de Joyería Sagrado en Plata 950 u Oro 18K, incluye estuche de presentación y tarjeta dedicada.';
    const manualUrl = uploadUrlInput.value.trim();

    if (!nombre) return;

    if (!pendingImageBlob && manualUrl && !/^https?:\/\/|^assets\//i.test(manualUrl)) {
      showToast('Enlace inválido', 'Usa un enlace que empiece con https:// o sube una foto.', false);
      return;
    }

    const targetId = isEditing ? editingProductId : `JS-C${Date.now().toString(36).toUpperCase()}`;
    let uploadedStoragePath = null;
    let finalImageUrl = isEditing
      ? manualUrl || editingOriginalImageUrl || FALLBACK_PRODUCTS[0].imagen_url
      : manualUrl || FALLBACK_PRODUCTS[0].imagen_url;

    if (uploadSubmitBtn) uploadSubmitBtn.disabled = true;
    if (uploadSubmitSpan) {
      uploadSubmitSpan.textContent = pendingImageBlob
        ? 'Subiendo foto...'
        : isEditing
          ? 'Guardando...'
          : 'Publicando...';
    }

    try {
      if (pendingImageBlob) {
        const randSuffix = Math.random().toString(36).slice(2, 8);
        const storagePath = `joyas/${targetId.toLowerCase()}-${randSuffix}.${pendingImageExt}`;
        const { error: uploadError } = await supabaseClient.storage
          .from(CONFIG.SUPABASE_BUCKET)
          .upload(storagePath, pendingImageBlob, {
            contentType: pendingImageContentType,
            cacheControl: '31536000',
            upsert: false,
          });
        if (uploadError) throw uploadError;

        uploadedStoragePath = storagePath;
        const { data: pubData } = supabaseClient.storage
          .from(CONFIG.SUPABASE_BUCKET)
          .getPublicUrl(storagePath);
        if (!pubData?.publicUrl) {
          throw new Error('No se pudo obtener la URL pública de la foto.');
        }
        finalImageUrl = pubData.publicUrl;
      }

      if (uploadSubmitSpan) uploadSubmitSpan.textContent = 'Guardando joya...';

      if (isEditing) {
        const updatePayload = {
          nombre,
          categoria,
          tipo,
          coleccion: categoria,
          material,
          descripcion,
          imagen_url: finalImageUrl,
          disponible,
        };

        const { data: updatedRow, error: updateError } = await supabaseClient
          .from('productos')
          .update(updatePayload)
          .eq('id', targetId)
          .select(
            'id, nombre, categoria, tipo, coleccion, material, descripcion, imagen_url, disponible, is_custom, orden, created_at'
          )
          .single();

        if (updateError) throw updateError;

        // Si se reemplazó una imagen guardada en Storage, limpiar la anterior
        if (editingOriginalImageUrl && editingOriginalImageUrl !== finalImageUrl) {
          const oldStoragePath = extractStoragePathFromUrl(editingOriginalImageUrl);
          if (oldStoragePath) {
            await supabaseClient.storage
              .from(CONFIG.SUPABASE_BUCKET)
              .remove([oldStoragePath])
              .catch(() => {});
          }
        }

        const normalized = normalizeProductRow(updatedRow);
        state.products = state.products.map((p) => (p.id === targetId ? normalized : p));
        if (state.bag.some((item) => item.id === targetId)) {
          state.bag = state.bag.map((item) =>
            item.id === targetId
              ? {
                  ...item,
                  nombre: normalized.nombre,
                  categoria: normalized.categoria,
                  imagen_url: normalized.imagen_url,
                }
              : item
          );
          saveBagToStorage();
          updateBagUI(false);
        }
        renderCatalog();
        renderCategoryManagerList();
        uploadForm.reset();
        if (inlineNewCatBox) inlineNewCatBox.hidden = true;
        closeUploadModal();
        showToast(`${nombre} actualizado`, 'Los cambios ya están publicados en vivo.', false);
      } else {
        const rowToInsert = {
          id: targetId,
          nombre,
          categoria,
          tipo,
          coleccion: categoria,
          material,
          descripcion,
          imagen_url: finalImageUrl,
          disponible,
          is_custom: true,
          orden: 0,
        };

        const { data: insertedRow, error: insertError } = await supabaseClient
          .from('productos')
          .insert(rowToInsert)
          .select(
            'id, nombre, categoria, tipo, coleccion, material, descripcion, imagen_url, disponible, is_custom, orden, created_at'
          )
          .single();

        if (insertError) throw insertError;

        state.products.unshift(normalizeProductRow(insertedRow));
        state.catalogSource = 'supabase';
        activateCategoryFilter('Todos', false);

        uploadForm.reset();
        if (inlineNewCatBox) inlineNewCatBox.hidden = true;
        renderCategoryManagerList();
        closeUploadModal();
        showToast(`${nombre} publicado`, 'Ya está visible para todos en el catálogo.', false);
      }
    } catch (err) {
      console.error('Error guardando pieza:', err);
      if (uploadedStoragePath) {
        await supabaseClient.storage
          .from(CONFIG.SUPABASE_BUCKET)
          .remove([uploadedStoragePath])
          .catch(() => {});
      }
      showToast('No se pudo guardar', err?.message || 'Verifica tu conexión e intenta de nuevo.', false);
    } finally {
      if (uploadSubmitBtn) uploadSubmitBtn.disabled = false;
      if (uploadSubmitSpan) {
        uploadSubmitSpan.textContent = editingProductId ? 'Guardar cambios' : 'Publicar en el catálogo';
      }
    }
  });

  // Controles de modal y bolsa
  document.getElementById('closeModalBtn').addEventListener('click', closeProductModal);
  document.getElementById('productModal').addEventListener('click', (e) => {
    if (e.target.id === 'productModal') closeProductModal();
  });

  document.getElementById('modalEditProductBtn')?.addEventListener('click', () => {
    if (state.selectedProduct) {
      openEditProductModal(state.selectedProduct.id);
    }
  });

  document.getElementById('modalDeleteProductBtn')?.addEventListener('click', async (e) => {
    if (state.selectedProduct) {
      await deleteProductById(state.selectedProduct.id, e.currentTarget);
    }
  });

  document.getElementById('modalAddBagBtn').addEventListener('click', () => {
    addToBag(state.selectedProduct);
    closeProductModal();
  });

  document.getElementById('openBagBtn').addEventListener('click', openBagDrawer);
  document.getElementById('closeBagBtn').addEventListener('click', closeBagDrawer);
  document.getElementById('toastViewBagBtn').addEventListener('click', openBagDrawer);

  document.getElementById('bagDrawer').addEventListener('click', (e) => {
    if (e.target.id === 'bagDrawer') closeBagDrawer();
    const removeBtn = e.target.closest('[data-remove-id]');
    if (removeBtn) removeFromBag(removeBtn.dataset.removeId);
  });

  // Formulario rápido del footer -> redirige directo a WhatsApp o confirma
  document.getElementById('newsletterForm').addEventListener('submit', (e) => {
    e.preventDefault();
    const val = document.getElementById('newsletterInput').value.trim();
    if (!val) return;
    const url = buildWhatsAppUrl(
      `Hola Joyería Sagrado, mi contacto es ${val} y me gustaría recibir asesoría en Plata 950 u Oro 18K.`
    );
    e.target.reset();
    window.open(url, '_blank', 'noopener');
    showToast('Abriendo WhatsApp', 'Te atenderemos enseguida.', false);
  });
});
