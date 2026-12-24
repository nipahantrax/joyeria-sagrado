-- ============================================================================
-- JOYERÍA SAGRADO — Esquema completo para nuevo proyecto Supabase
-- Instrucciones:
-- 1. Reemplaza 'CORREO_ADMIN_AQUI@gmail.com' abajo por el correo real del admin.
-- 2. Pega y ejecuta este script en Supabase -> SQL Editor -> New query -> Run.
-- 3. En Supabase -> Authentication -> Users -> Add user -> Create new user,
--    crea ese mismo correo con su contraseña y marca "Auto Confirm User".
-- ============================================================================

-- 1. Función de verificación del administrador autorizado
create or replace function public.is_sagrado_admin()
returns boolean
language sql
stable
security definer
set search_path = public
as $$
  select coalesce(lower(auth.jwt() ->> 'email'), '') = lower('joyeriasagradobolivia@gmail.com');
$$;

-- 2. Tabla de categorías del catálogo
create table if not exists public.categorias (
  slug text primary key,
  nombre text not null,
  orden integer not null default 100,
  is_custom boolean not null default true,
  created_at timestamptz not null default now()
);

alter table public.categorias enable row level security;

drop policy if exists "Lectura publica de categorias" on public.categorias;
create policy "Lectura publica de categorias"
  on public.categorias for select
  using (true);

drop policy if exists "Admin gestiona categorias" on public.categorias;
create policy "Admin gestiona categorias"
  on public.categorias for all
  to authenticated
  using (public.is_sagrado_admin())
  with check (public.is_sagrado_admin());

-- 3. Tabla de productos del catálogo
create table if not exists public.productos (
  id text primary key,
  nombre text not null,
  categoria text not null default 'Promesa & Solitarios',
  tipo text not null default 'Anillos',
  coleccion text not null default 'Promesa & Solitarios',
  material text not null default 'Plata 950',
  descripcion text not null default '',
  imagen_url text not null default '',
  disponible text not null default 'Disponible · Estuche y tarjeta dedicada',
  is_custom boolean not null default true,
  orden integer not null default 0,
  created_at timestamptz not null default now()
);

create index if not exists idx_productos_orden
  on public.productos (is_custom desc, orden asc, created_at desc);

alter table public.productos enable row level security;

drop policy if exists "Lectura publica de productos" on public.productos;
create policy "Lectura publica de productos"
  on public.productos for select
  using (true);

drop policy if exists "Admin inserta productos" on public.productos;
create policy "Admin inserta productos"
  on public.productos for insert
  to authenticated
  with check (public.is_sagrado_admin());

drop policy if exists "Admin actualiza productos" on public.productos;
create policy "Admin actualiza productos"
  on public.productos for update
  to authenticated
  using (public.is_sagrado_admin())
  with check (public.is_sagrado_admin());

drop policy if exists "Admin elimina productos" on public.productos;
create policy "Admin elimina productos"
  on public.productos for delete
  to authenticated
  using (public.is_sagrado_admin());

-- 4. Bucket público de Storage para fotos de joyas ('catalogo-joyas')
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values (
  'catalogo-joyas',
  'catalogo-joyas',
  true,
  5242880,
  array['image/jpeg', 'image/png', 'image/webp']
)
on conflict (id) do update
set public = excluded.public,
    file_size_limit = excluded.file_size_limit,
    allowed_mime_types = excluded.allowed_mime_types;

drop policy if exists "Fotos publicas catalogo-joyas" on storage.objects;
create policy "Fotos publicas catalogo-joyas"
  on storage.objects for select
  using (bucket_id = 'catalogo-joyas');

drop policy if exists "Admin sube fotos catalogo-joyas" on storage.objects;
create policy "Admin sube fotos catalogo-joyas"
  on storage.objects for insert
  to authenticated
  with check (bucket_id = 'catalogo-joyas' and public.is_sagrado_admin());

drop policy if exists "Admin actualiza fotos catalogo-joyas" on storage.objects;
create policy "Admin actualiza fotos catalogo-joyas"
  on storage.objects for update
  to authenticated
  using (bucket_id = 'catalogo-joyas' and public.is_sagrado_admin())
  with check (bucket_id = 'catalogo-joyas' and public.is_sagrado_admin());

drop policy if exists "Admin elimina fotos catalogo-joyas" on storage.objects;
create policy "Admin elimina fotos catalogo-joyas"
  on storage.objects for delete
  to authenticated
  using (bucket_id = 'catalogo-joyas' and public.is_sagrado_admin());

-- 5. Catálogo inicial de muestra (editable y eliminable desde Acceso Admin)
insert into public.productos (id, nombre, categoria, tipo, coleccion, material, descripcion, imagen_url, disponible, is_custom, orden)
values
  ('JS-01', 'Anillo Rubí Banda Trenzada', 'Promesa & Solitarios', 'Anillos', 'Promesa & Solitarios', 'Plata 950', 'Solitario redondo rojo rubí abrazado por brazos trenzados con delicados destellos en Plata 950. Disponible también bajo pedido en Oro 18K.', 'assets/catalogo/anillo-01-rubi-trenzada.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 1),
  ('JS-02', 'Anillo Corazón Zafiro Trenzado', 'Corazón', 'Anillos', 'Corte Corazón', 'Plata 950', 'Elegante anillo de promesa con piedra corte corazón en azul zafiro profundo y banda trenzada en Plata Ley 950.', 'assets/catalogo/anillo-02-zafiro-corazon.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 2),
  ('JS-03', 'Anillo Rubí Corona Chevron', 'Promesa & Solitarios', 'Anillos', 'Promesa & Solitarios', 'Plata 950', 'Diseño sofisticado en Plata 950 con gema central roja realzada por un aro en V cubierto de destellos luminosos.', 'assets/catalogo/anillo-03-rubi-chevron.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 3),
  ('JS-04', 'Anillo Zafiro Real Oval Trilogía', 'Gema de Color', 'Anillos', 'Gemas de Color', 'Plata 950', 'Tres piedras que representan pasado, presente y futuro: zafiro oval central escoltado por dos circones brillantes en Plata 950.', 'assets/catalogo/anillo-04-zafiro-oval.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 4),
  ('JS-05', 'Anillo Aguamarina Trilogía', 'Gema de Color', 'Anillos', 'Gemas de Color', 'Plata 950', 'Luminoso anillo en tono celeste cristalino con delicados puntos de luz a cada lado. Ideal para promesa o graduación.', 'assets/catalogo/anillo-05-aguamarina-trio.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 5),
  ('JS-06', 'Anillo Corazón Amatista Hoja', 'Corazón', 'Anillos', 'Corte Corazón', 'Plata 950', 'Diseño asimétrico y romántico en Plata 950 con corazón amatista acompañado por una delicada hoja con engaste pavé.', 'assets/catalogo/anillo-06-amatista-hoja.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 6),
  ('JS-07', 'Anillo Onda de Cristales', 'Clásicos & Cristal', 'Anillos', 'Clásicos & Cristal', 'Plata 950', 'Media alianza fluida en forma de ola con seis gemas cristalinas; delicada para lucir sola o combinada con tu solitario.', 'assets/catalogo/anillo-07-onda-cristales.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 7),
  ('JS-08', 'Anillo Solitario Rosa Sagrado', 'Promesa & Solitarios', 'Anillos', 'Promesa & Solitarios', 'Plata 950', 'Solitario redondo en el tono rosa insignia de Joyería Sagrado, forjado en Plata Ley 950 con brazos divididos de brillo sutil.', 'assets/catalogo/anillo-08-rosa-solitario.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 8),
  ('JS-09', 'Anillo Corazón Rosa Trenzado', 'Corazón', 'Anillos', 'Corte Corazón', 'Plata 950', 'Tierno anillo corte corazón en tono rosa luminoso sobre Plata Ley 950 con aro entrelazado en infinitos laterales.', 'assets/catalogo/anillo-09-rosa-corazon.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 9),
  ('JS-10', 'Solitario Cristal Clásico', 'Clásicos & Cristal', 'Anillos', 'Clásicos & Cristal', 'Plata 950', 'El clásico atemporal de promesa o compromiso en acabado pulido espejo y piedra central cristalina. Disponible en Plata 950 y a pedido en Oro 18K.', 'assets/catalogo/anillo-10-solitario-luz.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 10),
  ('JS-11', 'Anillo Esmeralda Pera Chevron', 'Gema de Color', 'Anillos', 'Gemas de Color', 'Plata 950', 'Sofisticado corte lágrima en verde esmeralda profundo enmarcado por doble hombro y aro en V con circones en Plata 950.', 'assets/catalogo/anillo-11-esmeralda-pera.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 11),
  ('JS-12', 'Anillo Corazón Amatista Clásico', 'Corazón', 'Anillos', 'Corte Corazón', 'Plata 950', 'Gema corte corazón en tono violeta amatista acompañada por dos pequeños puntos de luz sobre banda estilizada de Plata 950.', 'assets/catalogo/anillo-12-amatista-corazon.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 12),
  ('JS-13', 'Anillo Corazón Rosa Infinito', 'Corazón', 'Anillos', 'Corte Corazón', 'Plata 950', 'Símbolo de promesa eterna en Plata 950: corazón rosa suave unido a un delicado lazo infinito frontal con destellos laterales.', 'assets/catalogo/anillo-13-rosa-infinito.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 13),
  ('JS-14', 'Anillo Lila Pera Trilogía', 'Gema de Color', 'Anillos', 'Gemas de Color', 'Plata 950', 'Tono lavanda translúcido de corte pera con dos delicadas piedras cristalinas que iluminan el perfil en Plata 950.', 'assets/catalogo/anillo-14-lila-pera.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 14),
  ('JS-15', 'Anillo Rubí Lazo Infinito', 'Promesa & Solitarios', 'Anillos', 'Promesa & Solitarios', 'Plata 950', 'Piedra central rojo rubí abrazada por dos lazos infinitos pulidos en Plata Ley 950. Perfecto para aniversarios y promesas.', 'assets/catalogo/anillo-15-rubi-infinito.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 15),
  ('JS-16', 'Anillo Corazón Granate Pavé', 'Corazón', 'Anillos', 'Corte Corazón', 'Plata 950', 'Intenso corazón rojo granate sobre banda delgada de Plata 950 con hilera de micro-circones para un brillo inolvidable.', 'assets/catalogo/anillo-16-granate-corazon.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 16),
  ('JS-17', 'Anillo Solitario Amatista Pavé', 'Promesa & Solitarios', 'Anillos', 'Promesa & Solitarios', 'Plata 950', 'Solitario violeta amatista montado en cesta clásica de Plata 950 sobre banda con engaste pavé continuo.', 'assets/catalogo/anillo-17-amatista-clasico.jpg', 'Disponible · Estuche de presentación + tarjeta dedicada', false, 17)
on conflict (id) do nothing;
