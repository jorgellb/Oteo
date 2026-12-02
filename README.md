# Oteo Dental — oteodental.com

Web de Oteo Dental, clínica dental familiar en San José de Valderas (Alcorcón, Madrid), en español (sin prefijo) e inglés (`/en/`).

- **Astro 7** genera la web como HTML estático (`dist/`).
- **Tailwind CSS 4** para los estilos. `src/styles/global.css` contiene el sistema de diseño «Bronce & Piedra»: grafito y bronce del logotipo, Instrument Serif + Manrope.
- **Cloudflare Pages** la publica. El formulario de cita envía los emails con una Pages Function: `functions/api/send-email.js` (API de Resend).

## Comandos

| Comando | Qué hace |
| :-- | :-- |
| `npm install` | Instala las dependencias (Node 22.23 o superior) |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` (el formulario no envía emails) |
| `npm run build` | Genera la web en `dist/` |
| `npm run preview:pages` | Compila y sirve la web con la función de email, como en Cloudflare (variables en `.dev.vars`) |
| `npm run check` | Comprueba tipos y plantillas |

## Estructura

- `src/data/clinic.ts`: teléfono, email, dirección, horario y mapas. **Cambia aquí los datos de contacto**: todas las páginas los leen de este fichero.
- `src/data/team.ts`: el equipo (fotos, cargos, formación). `src/data/towns.ts`: municipios atendidos y rutas reales en coche (OpenStreetMap/OSRM). `src/data/cases.ts`: casos de éxito antes/después.
- `src/i18n/ui.ts`: textos compartidos en los 2 idiomas. Los textos propios de cada página están dentro de su plantilla (objeto `copy`).
- `src/i18n/routes.ts`: URL de cada página en cada idioma. Lo usan el hreflang, el selector de idioma, las migas de pan, los menús y los enlaces internos. Si añades una página, regístrala aquí.
- `src/templates/`: una plantilla por página (cada idioma en `src/pages/` solo la importa).
- `src/components/svg/`: ilustraciones, iconos y animaciones propias (monograma OD, marcos entrelazados, separador en sonrisa, iconos de tratamientos…).
- `public/img/`: fotografías de la clínica en JPG + WebP (con variantes responsivas). `public/_redirects`: redirecciones 301 desde las URL de la web anterior.

## Cloudflare Pages

- Comando de build: `npm run build` · Carpeta de salida: `dist`.
- Variables del proyecto (Settings → Variables and Secrets):
  - `RESEND_API_KEY` (secreta): clave de Resend para enviar los emails.
  - `RECIPIENT_EMAILS`: buzones que reciben los formularios, separados por comas (p. ej. `info@oteodental.com`).
  - `MAIL_FROM`: remitente en un dominio verificado en Resend (por defecto `Oteo Dental <web@oteodental.com>`).
- Recomendado: una regla de *rate limiting* de Cloudflare para `/api/send-email` (p. ej. 5 peticiones/minuto por IP). La función ya valida origen, campos y longitudes, y tiene un campo trampa anti‑bots.
