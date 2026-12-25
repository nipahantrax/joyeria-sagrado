import fs from 'node:fs';
import path from 'node:path';

const SUPABASE_URL = 'https://aibdetrobyqxundprkuj.supabase.co';
const PUBLISHABLE_KEY = 'sb_publishable_gANrNCw_xb_j-JsXBawVvQ_jJMy_wOE';
const BUCKET = 'catalogo-joyas';
const ADMIN_EMAIL_DEFAULT = 'joyeriasagradobolivia@gmail.com';

function loadEnvLocal() {
  const envPath = path.resolve('.env.local');
  const vars = {};
  if (fs.existsSync(envPath)) {
    const content = fs.readFileSync(envPath, 'utf8');
    for (const rawLine of content.split(/\r?\n/)) {
      const line = rawLine.trim();
      if (!line || line.startsWith('#')) continue;
      const eq = line.indexOf('=');
      if (eq === -1) continue;
      const key = line.slice(0, eq).trim();
      let val = line.slice(eq + 1).trim();
      if ((val.startsWith('"') && val.endsWith('"')) || (val.startsWith("'") && val.endsWith("'"))) {
        val = val.slice(1, -1);
      }
      vars[key] = val;
    }
  }
  return { ...vars, ...process.env };
}

async function resolveAuthHeaders(env) {
  const serviceKey = env.SUPABASE_SERVICE_ROLE_KEY || env.SUPABASE_SECRET_KEY || '';
  if (serviceKey) {
    console.log('Autenticando carga masiva con SUPABASE_SERVICE_ROLE_KEY desde .env.local...');
    const headers = { apikey: serviceKey };
    if (serviceKey.startsWith('eyJ')) {
      headers.Authorization = `Bearer ${serviceKey}`;
    }
    return headers;
  }

  const adminEmail = env.SUPABASE_ADMIN_EMAIL || ADMIN_EMAIL_DEFAULT;
  const adminPassword = env.SUPABASE_ADMIN_PASSWORD || '';
  if (adminPassword) {
    console.log(`Autenticando carga masiva vía Supabase Auth (${adminEmail})...`);
    const res = await fetch(`${SUPABASE_URL}/auth/v1/token?grant_type=password`, {
      method: 'POST',
      headers: {
        apikey: PUBLISHABLE_KEY,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ email: adminEmail, password: adminPassword }),
    });
    if (!res.ok) {
      const txt = await res.text();
      throw new Error(`Fallo login Supabase Auth (${res.status}): ${txt}`);
    }
    const session = await res.json();
    return {
      apikey: PUBLISHABLE_KEY,
      Authorization: `Bearer ${session.access_token}`,
    };
  }

  throw new Error(
    'Falta SUPABASE_SERVICE_ROLE_KEY (o SUPABASE_ADMIN_PASSWORD) en .env.local para autorizar la subida masiva.'
  );
}

async function runPool(items, concurrency, worker) {
  const results = new Array(items.length);
  let cursor = 0;
  async function runner() {
    while (cursor < items.length) {
      const idx = cursor++;
      results[idx] = await worker(items[idx], idx);
    }
  }
  await Promise.all(Array.from({ length: Math.min(concurrency, items.length) }, () => runner()));
  return results;
}

async function main() {
  const catalogPath = path.resolve('scripts/catalogo_final.json');
  if (!fs.existsSync(catalogPath)) {
    throw new Error('No existe scripts/catalogo_final.json. Ejecuta primero Fase 1-3.');
  }
  const catalog = JSON.parse(fs.readFileSync(catalogPath, 'utf8'));
  const { categories, products } = catalog;

  // 1. Verificar que todas las imágenes WebP existan y sean válidas antes de tocar Supabase
  for (const prod of products) {
    const absImg = path.resolve(prod.local_webp);
    if (!fs.existsSync(absImg)) {
      throw new Error(`Falta imagen procesada: ${prod.local_webp}`);
    }
    const st = fs.statSync(absImg);
    if (st.size < 5000) {
      throw new Error(`Imagen demasiado pequeña o corrupta (${st.size} B): ${prod.local_webp}`);
    }
  }
  console.log(`Verificadas ${products.length} imágenes WebP locales listas para subir.`);

  const env = loadEnvLocal();
  const authHeaders = await resolveAuthHeaders(env);

  // 2. Subir las 93 imágenes .webp optimizadas al bucket 'catalogo-joyas'
  console.log(`Subiendo ${products.length} imágenes a Storage (${BUCKET}/productos/...)...`);
  await runPool(products, 8, async (prod) => {
    const buf = fs.readFileSync(path.resolve(prod.local_webp));
    const uploadUrl = `${SUPABASE_URL}/storage/v1/object/${BUCKET}/${prod.storage_path}`;
    const res = await fetch(uploadUrl, {
      method: 'POST',
      headers: {
        ...authHeaders,
        'Content-Type': 'image/webp',
        'Cache-Control': 'max-age=31536000',
        'x-upsert': 'true',
      },
      body: buf,
    });
    if (!res.ok) {
      const errTxt = await res.text();
      throw new Error(`Error subiendo ${prod.storage_path} (${res.status}): ${errTxt}`);
    }
  });
  console.log('Subida de imágenes a Storage completada.');

  // 3. Limpiar las 17 piezas demo iniciales (JS-01..JS-17 / BM-01..BM-17) y posibles objetos demo en joyas/
  const demoIds = [
    ...Array.from({ length: 17 }, (_, i) => `JS-${String(i + 1).padStart(2, '0')}`),
    ...Array.from({ length: 17 }, (_, i) => `BM-${String(i + 1).padStart(2, '0')}`),
  ];
  const inFilter = `(${demoIds.map((id) => `"${id}"`).join(',')})`;
  const delRes = await fetch(`${SUPABASE_URL}/rest/v1/productos?id=in.${encodeURIComponent(inFilter)}`, {
    method: 'DELETE',
    headers: authHeaders,
  });
  if (!delRes.ok) {
    const txt = await delRes.text();
    throw new Error(`Error eliminando muestras JS-01..JS-17 (${delRes.status}): ${txt}`);
  }
  console.log('Eliminadas las 17 piezas iniciales de muestra (JS-01 a JS-17) de public.productos.');

  // Limpiar carpeta demo 'joyas/' en el bucket si tuviera archivos
  const listDemoRes = await fetch(`${SUPABASE_URL}/storage/v1/object/list/${BUCKET}`, {
    method: 'POST',
    headers: { ...authHeaders, 'Content-Type': 'application/json' },
    body: JSON.stringify({ prefix: 'joyas', limit: 100 }),
  });
  if (listDemoRes.ok) {
    const demoFiles = await listDemoRes.json();
    const prefixes = (Array.isArray(demoFiles) ? demoFiles : [])
      .filter((f) => f && f.name)
      .map((f) => `joyas/${f.name}`);
    if (prefixes.length > 0) {
      await fetch(`${SUPABASE_URL}/storage/v1/object/${BUCKET}`, {
        method: 'DELETE',
        headers: { ...authHeaders, 'Content-Type': 'application/json' },
        body: JSON.stringify({ prefixes }),
      });
      console.log(`Eliminados ${prefixes.length} archivos demo en ${BUCKET}/joyas/.`);
    }
  }

  // 4. Insertar/actualizar las 5 categorías limpias en public.categorias (limpiando categorías ajenas previas)
  await fetch(`${SUPABASE_URL}/rest/v1/categorias?slug=not.is.null`, {
    method: 'DELETE',
    headers: authHeaders,
  });

  const catRes = await fetch(`${SUPABASE_URL}/rest/v1/categorias?on_conflict=slug`, {
    method: 'POST',
    headers: {
      ...authHeaders,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=representation',
    },
    body: JSON.stringify(categories),
  });
  if (!catRes.ok) {
    const txt = await catRes.text();
    throw new Error(`Error insertando public.categorias (${catRes.status}): ${txt}`);
  }
  console.log(`Insertadas ${categories.length} categorías oficiales en public.categorias.`);

  // 5. Insertar/actualizar las 93 joyas reales en public.productos
  const dbRows = products.map((p) => ({
    id: p.id,
    nombre: p.nombre,
    categoria: p.categoria,
    tipo: p.tipo,
    coleccion: p.coleccion,
    material: p.material,
    descripcion: p.descripcion,
    imagen_url: `${SUPABASE_URL}/storage/v1/object/public/${BUCKET}/${p.storage_path}`,
    disponible: p.disponible,
    is_custom: false,
    orden: p.orden,
  }));

  const prodRes = await fetch(`${SUPABASE_URL}/rest/v1/productos?on_conflict=id`, {
    method: 'POST',
    headers: {
      ...authHeaders,
      'Content-Type': 'application/json',
      Prefer: 'resolution=merge-duplicates,return=minimal',
    },
    body: JSON.stringify(dbRows),
  });
  if (!prodRes.ok) {
    const txt = await prodRes.text();
    throw new Error(`Error insertando public.productos (${prodRes.status}): ${txt}`);
  }
  console.log(`Insertadas/actualizadas ${dbRows.length} piezas reales en public.productos.`);

  // 6. Verificar que TODAS las URLs públicas devuelvan HTTP 200
  console.log('Verificando HTTP 200 en las 93 URLs públicas de Storage...');
  const checks = await runPool(dbRows, 12, async (row) => {
    const r = await fetch(row.imagen_url, { method: 'HEAD' });
    if (r.status !== 200) {
      throw new Error(`URL falló con HTTP ${r.status}: ${row.imagen_url}`);
    }
    return r.status;
  });
  console.log(`ÉXITO TOTAL: ${checks.length}/${dbRows.length} URLs públicas respondieron HTTP 200.`);
}

main().catch((err) => {
  console.error('ERROR EN SUBIDA SUPABASE:', err.message);
  process.exit(1);
});
