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
