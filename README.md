# Brilla Más — Joyería

Catálogo editorial interactivo para **Brilla Más Joyería** (anillos de promesa, corte corazón, gemas de color y clásicos), con cierre directo por WhatsApp y administración del catálogo conectada a **Supabase** (base de datos, Auth y Storage).

## Características

- **Diseño editorial luminoso** (marfil, champagne y dorado cálido) con lookbook interactivo y optimización móvil.
- **Sin precios públicos:** todas las piezas se consultan con detalle, ocasión de tarjeta y enlace directo a WhatsApp (`+591 639 65648`).
- **Categorías completas y creables desde Admin:** incluye las colecciones base + catálogo comercial completo (Anillos de promesa, matrimonio/boda, compromiso, promoción/graduación, Solitarios y Churumbelas, Collares y Gargantillas, Cadenas, Dijes y Medallas, Pulseras y Esclavas, Aretes/Argollas/Topos, Conjuntos, Tobilleras, Pines/Broches, Relojería/Accesorios y Regalos personalizados/Grabados), más **Crear nueva categoría** (nombre + slug automático) persistida en Supabase (`public.categorias`) con fallback seguro en local.
- **Joyas a Medida y Taller / Arreglos (`#taller`):** sección interactiva con servicios de fabricación a medida, arreglo/reparación, redimensionar talla, pulido/limpieza/baño, grabado personalizado y restauración de joyas antiguas directo por WhatsApp (`+591 639 65648`).
- **Catálogo en vivo con Supabase:** lee desde `public.productos` (con piezas personalizadas primero y `BM-01`–`BM-17` después) y mantiene `FALLBACK_PRODUCTS` como respaldo local si falla la red.
- **Panel Admin real:** autenticación mediante **Supabase Auth** (`signInWithPassword`, `getSession`, `onAuthStateChange`) restringida al correo administrador configurado en RLS (`public.is_brilla_admin()`), con botón para mostrar/ocultar contraseña.
- **Subida y borrado de fotos:** comprime imágenes en cliente (WebP/JPEG, máx. 1080 px / 5 MB), las sube al bucket público `catalogo-joyas` y elimina tanto el registro como el archivo en Storage al borrar una pieza personalizada.

## Estructura principal

- `index.html` — Estructura principal, modales, bolsa de consulta y formulario admin.
- `styles.css` — Sistema visual responsivo y animaciones.
- `app.js` — Integración con Supabase, filtros, bolsa de consulta y generación de enlaces a WhatsApp.
- `assets/` — Logotipos SVG, imágenes editoriales y las 17 fotos reales en `assets/catalogo/`.

## Despliegue / Fork para cliente

1. Haz **Fork** de este repositorio en la cuenta de GitHub del cliente (o clónalo y cambia el remoto `origin`).
2. En **Vercel**, importa el repositorio forkeado (sitio estático: sin comando de build, directorio raíz `.`).
3. Asegúrate de configurar en `app.js` (`CONFIG`) la URL, `SUPABASE_PUBLISHABLE_KEY`, `SUPABASE_BUCKET`, `ADMIN_EMAIL` y `WHATSAPP_NUMBER` correspondientes al cliente.

> **Nota de seguridad:** la llave `sb_publishable_...` en `app.js` es pública por diseño y está protegida por políticas **RLS** y **Supabase Auth**. Nunca incluyas claves `secret` ni `service_role` en el frontend ni en el repositorio.

## Vista previa en local

```bash
python -m http.server 8095
```

Luego abre `http://localhost:8095/`.
