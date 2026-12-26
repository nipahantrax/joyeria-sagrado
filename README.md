# Joyería Sagrado — Catálogo Oficial & Tienda Editorial

Plataforma web oficial de **Joyería Sagrado** — Alta Joyería en **Plata Ley 950 y Oro 18K** en Bolivia, conectada en tiempo real a **Supabase** (Base de Datos, Autenticación y Storage) con cotización directa por **WhatsApp (`+591 639 50164`)**.

## Enlaces Oficiales en Producción

- **Tienda Oficial:** https://joyeria-sagrado-bo.vercel.app
- **Dominio Alterno:** https://joyeria-sagrado.vercel.app
- **Ficha Directa (Deep Link):** `https://joyeria-sagrado-bo.vercel.app/?joya=JS-001`

## Características Implementadas

- **93 Modelos Reales Publicados (`JS-001` a `JS-093`):** Extraídos del catálogo oficial, depurados sin duplicados y estandarizados en formato editorial **`1080 × 1080 px` (`1:1` WebP)** en el bucket `catalogo-joyas`.
- **5 Categorías Oficiales Auditadas:**
  - `Anillos de Pareja y Matrimonio` (36 piezas)
  - `Anillos con Piedras Preciosas` (31 piezas)
  - `Anillos de Compromiso` (12 piezas)
  - `Anillos con Bolivianita` (11 piezas)
  - `Anillos de 15 Años y Promoción` (3 piezas)
- **Pedidos Directos a WhatsApp con Foto:** Cada tarjeta y modal envía el código, categoría, enlace directo a la fotografía en alta definición y enlace directo (`?joya=JS-XXX`) al WhatsApp oficial `+591 639 50164`.
- **Panel de Cuenta Maestra 100% Autoadministrable (PC y Celular):** Inicio de sesión con guardado opcional de credenciales (`joyeriasagradobolivia@gmail.com`), subida/compresión automática de fotografías nuevas, edición y baja de piezas, y administrador de categorías en vivo protegido por políticas **RLS**.

## Estructura Principal

- `index.html` — Estructura editorial, lookbook interactivo, catálogo filtrable, sección de taller a medida y modales responsivos.
- `styles.css` — Sistema de diseño *Rosa Couture, Terciopelo Ónix & Plata 950* optimizado para escritorio y hojas móviles nativas (`bottom sheet`).
- `app.js` — Integración con Supabase (`public.productos`, `public.categorias`, Auth y Storage), deep links `?joya=` y generador de mensajes para WhatsApp.
- `supabase-joyeria-sagrado.sql` — Esquema completo de tablas, políticas de seguridad RLS, bucket público `catalogo-joyas` y semilla oficial de las 93 piezas.
