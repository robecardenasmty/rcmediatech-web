# RC Media Tech · sitio web

Sitio de Roberto Cárdenas · RC Media Tech. Es un sitio estático: no necesita build, Vercel lo publica tal cual.

## Estructura

- `index.html` — página de entrada.
- `css/styles.css` — estilos generales.
- `js/site.js` — la experiencia completa (generada desde el diseño en Claude Design).
- `js/config.js` — **lo único que se edita a mano** (por ejemplo, el webhook del formulario).
- `media/` — videos e imágenes.
- `vendor/` — React 18 (licencia MIT).

## Publicar en Vercel

Add New → Project → importar este repo → Framework Preset: **Other** → sin Build Command → Deploy.
Cada cambio que se sube a `main` se publica solo.

## Formulario de solicitud → correo

En `js/config.js`, pega la URL de tu webhook en `formEndpoint`. El formulario manda un POST en JSON:

```json
{ "nombre": "", "empresa": "", "correo": "", "whatsapp": "", "intereses": [], "mensaje": "", "origen": "", "fecha": "" }
```

Con n8n: Webhook (POST, con CORS permitido para tu dominio) → nodo de correo (Gmail o SMTP).

## Enlaces útiles

- `/?start=sitio` entra directo al sitio, sin la intro.
- `/#contacto` (o cualquier sección) entra directo a esa sección.
