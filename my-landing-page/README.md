# Sitio de Edward Sierra

Portafolio y página de servicios hecha con **Astro + Tailwind CSS**, publicada en **Vercel**.

## Editar el contenido

Todo el texto (servicios, precios, experiencia, proyectos, testimonios, preguntas y contacto) está en
`src/data/site.ts`. Cambia ese archivo y Vercel publica la nueva versión sola.

- **Precios:** escribe el valor en `price` de cada servicio. Vacío muestra "Cotización sin costo".
- **Calendly:** pega tu enlace en `contact.calendly` para que aparezca el botón "Agendar una llamada".
- **Testimonios:** agrega elementos a `testimonials`. La sección aparece sola cuando hay al menos uno.
- **Foto:** reemplaza `src/assets/edward.jpg`. Las imágenes de proyectos están en `src/assets/projects/`.

## Comandos

| Comando           | Qué hace                                  |
| ----------------- | ----------------------------------------- |
| `npm install`     | Instala las dependencias                  |
| `npm run dev`     | Abre el sitio en `http://localhost:4321`  |
| `npm run build`   | Genera la versión final en `dist/`        |
| `npm run preview` | Muestra la versión final localmente       |

Requiere Node.js 22.23.4 o superior.
