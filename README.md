# Joyería Sagrado

Catálogo editorial interactivo para **Joyería Sagrado** — Alta Joyería en **Plata Ley 950 y Oro 18K** (anillos de promesa, compromiso, matrimonio, promoción, cadenas, dijes y taller a medida), con cierre directo por WhatsApp y administración del catálogo conectada a **Supabase** (base de datos, Auth y Storage).

## Identidad Visual

- **Paleta oficial:** Rosa Sagrado (`#E5929C` / `#C46877`), Negro Obsidiana (`#141416`), Plateado 950 (`#C5CBD6` / `#8C94A2`) y Blanco Perla (`#FAF7F8`).
- **Metales:** Plata Ley 950 y Oro 18K.
- **Sello oficial:** `assets/logo-sagrado-rosa.png`, `assets/logo-sagrado-claro.png` y `assets/favicon-sagrado.svg`.

## Configuración de Supabase para el cliente

1. Ejecuta `supabase-joyeria-sagrado.sql` en el **SQL Editor** del proyecto Supabase de Joyería Sagrado (reemplazando el correo administrador real).
2. En **Authentication → Users**, crea ese usuario administrador con su contraseña y marca **Auto Confirm User**.
3. Completa en `app.js` (`CONFIG`) los valores de `SUPABASE_URL`, `SUPABASE_PUBLISHABLE_KEY`, `ADMIN_EMAIL` y `WHATSAPP_NUMBER`.
