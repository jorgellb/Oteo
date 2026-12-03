# Oteo Dental — oteodental.com

Web de Oteo Dental, clínica dental familiar en San José de Valderas (Alcorcón, Madrid), en español (sin prefijo) e inglés (`/en/`).

- **Astro 7** genera la web como HTML estático (`dist/`).
- **Tailwind CSS 4** para los estilos. `src/styles/global.css` contiene el sistema de diseño «Bronce & Piedra»: grafito y bronce del logotipo, Oteo Display (Mona Sans semiexpandida, en `public/fonts`) + Manrope.
- **Cloudflare Pages** la publica. El formulario de cita envía los emails con una Pages Function: `functions/api/send-email.js` (API de Resend).

## Comandos

| Comando | Qué hace |
| :-- | :-- |
| `npm install` | Instala las dependencias (Node 22.23 o superior) |
| `npm run dev` | Servidor de desarrollo en `localhost:4321` (el formulario no envía emails) |
| `npm run build` | Genera la web en `dist/` |
| `npm run preview:pages` | Compila y sirve la web con la función de email, como en Cloudflare (variables en `.dev.vars`) |
| `npm run check` | Comprueba tipos y plantillas |
| `npm test` | Tests de las funciones del servidor (formulario, panel, conversiones) |

## Estructura

- `src/data/clinic.ts`: teléfono, email, dirección, horario y mapas. **Cambia aquí los datos de contacto**: todas las páginas los leen de este fichero.
- `src/data/team.ts`: el equipo (fotos, cargos, formación). `src/data/doctors.ts`: perfil de cada doctor (`/nuestro-equipo/<nombre>/`): biografía, tratamientos que lleva y **número de colegiado** (`collegiateNumber`, vacío hasta que la clínica lo confirme). `src/data/towns.ts`: municipios atendidos y rutas reales en coche (OpenStreetMap/OSRM). `src/data/cases.ts`: casos de éxito antes/después.
- `src/data/services.ts`: páginas de limpieza dental, prótesis, ortodoncia infantil y férula de descarga (una plantilla común, `ServicePage.astro`).
- `src/data/guides.ts` + `src/data/guideStatus.ts`: guías para pacientes (`/guias/`). Ver «Guías para pacientes» más abajo.
- `src/data/lastmod.json`: fecha del último cambio real de texto de cada página, para el sitemap. Lo actualiza `npm run build` en local cuando cambia el texto de una página; **súbelo junto con tus cambios** (en Cloudflare solo se lee).
- `src/i18n/ui.ts`: textos compartidos en los 2 idiomas. Los textos propios de cada página están dentro de su plantilla (objeto `copy`).
- `src/i18n/routes.ts`: URL de cada página en cada idioma. Lo usan el hreflang, el selector de idioma, las migas de pan, los menús y los enlaces internos. Si añades una página, regístrala aquí.
- `src/templates/`: una plantilla por página (cada idioma en `src/pages/` solo la importa).
- `src/components/svg/`: ilustraciones, iconos y animaciones propias (monograma OD, marcos entrelazados, separador en sonrisa, iconos de tratamientos…).
- `public/img/`: fotografías de la clínica en JPG + WebP (con variantes responsivas). `public/_redirects`: redirecciones 301 desde las URL de la web anterior.

## Cloudflare Pages

- Comando de build: `npm run build` · Carpeta de salida: `dist` · Rama de producción: `main`.
- Dominio: `www.oteodental.com` (todas las canónicas usan www). Redirige `oteodental.com` y `http://` a `https://www.oteodental.com` con un único 301 (Cloudflare → Rules → Redirect Rules).

### 1. Formulario y emails (imprescindible)

Variables (Settings → Variables and Secrets): `RESEND_API_KEY` (secreta), `RECIPIENT_EMAILS`, `MAIL_FROM` (dominio verificado en Resend). Sin ellas el formulario responde con error si tampoco hay base de datos.

### 2. Panel y registro de solicitudes (`/admin/`)

Cada solicitud se guarda en Cloudflare D1 antes de enviar el email, así no se pierde ninguna. El panel lista las solicitudes (estado: nueva / llamada / citada / cerrada), permite exportarlas a CSV y borrarlas, y muestra las conversiones de los últimos 30 días. Las solicitudes se borran solas a los `LEAD_RETENTION_DAYS` días (365).

1. `npx wrangler d1 create oteo-dental` y pega el `database_id` en el bloque `[[d1_databases]]` de `wrangler.toml` (descoméntalo).
2. `npx wrangler d1 migrations apply oteo-dental --remote`.
3. Zero Trust → Access → Applications → *Self-hosted*: dominio `www.oteodental.com`, ruta `admin*`, política «Allow» con los emails de la clínica.
4. Copia el *Application Audience (AUD) tag* y tu dominio de equipo en `ACCESS_AUD` y `ACCESS_TEAM_DOMAIN` (`<equipo>.cloudflareaccess.com`). La función comprueba la firma del token de Access: sin estas dos variables el panel no se abre nunca.

### 3. Antispam y respuesta automática

Cloudflare → Turnstile → Add widget (dominio `www.oteodental.com`, modo *Managed*). La *site key* va en `PUBLIC_TURNSTILE_SITE_KEY` (variable de build) y la *secret key* en `TURNSTILE_SECRET_KEY` (secreta). Con Turnstile activo puedes activar un email automático de confirmación al paciente con `AUTO_REPLY=on` (texto fijo, sin nombre, motivo ni mensaje; como máximo uno por dirección cada 24 h y solo si la solicitud se guardó en D1). El widget solo se descarga cuando alguien empieza a rellenar un formulario.

### 4. Medición

- Visitas: Pages → Metrics → *Web Analytics* → Enable (sin cookies). Si prefieres el script manual, pon el token en `PUBLIC_CF_BEACON_TOKEN`.
- Conversiones (clics en llamar, email, «cómo llegar», formularios enviados y clics para dejar reseña, por página y origen): se guardan como contadores anónimos en D1 y se ven en `/admin/`.
- Search Console: verifica la propiedad de dominio `oteodental.com` por DNS (o con `PUBLIC_GOOGLE_SITE_VERIFICATION`) y envía `https://www.oteodental.com/sitemap-index.xml`.

### 5. Reseñas de Google

- `/opinion/` lleva al formulario de reseña de Google; el QR de `public/qr/` apunta ahí y `/opinion/tarjeta/` imprime tarjetas para recepción.
- En `src/data/reviews.ts`: sustituye `WRITE_REVIEW_URL` por el enlace de Google Business Profile → «Pedir reseñas» (`https://g.page/r/…/review`) y añade en `FEATURED_REVIEWS` las reseñas reales que la clínica quiera mostrar.

Recomendado: una regla de *rate limiting* de Cloudflare para `/api/*` (p. ej. 10 peticiones/minuto por IP).

## Guías para pacientes

Las guías (`/guias/`) responden a las preguntas más frecuentes (implantes, Invisalign o brackets, endodoncia, primera visita infantil, encías, muelas del juicio). Son consejos de salud, así que **ninguna se publica hasta que la revise un doctor**:

- Mientras una guía es `draft` en `src/data/guideStatus.ts`, su página existe (para que el doctor la lea en su URL) pero lleva `noindex`, un aviso de borrador visible, no aparece en el sitemap, en `llms.txt` ni en ningún menú o enlace. El índice `/guias/` también es `noindex` mientras no haya ninguna publicada.
- Para publicarla tras la revisión: `gImplante: { status: 'published', reviewedBy: 'alvaro', reviewedOn: 'AAAA-MM-DD' }`. La guía dirá «Revisado por…», saldrá en el índice, en el pie de página, en el perfil del doctor y en las páginas de tratamiento relacionadas. Después ejecuta `npm run indexnow`.

## Visibilidad en buscadores con IA (GEO)

- `/llms.txt` (generado desde `src/pages/llms.txt.ts` con los datos de la web): resumen de la clínica, equipo, tratamientos, zonas y preguntas frecuentes para ChatGPT, Perplexity, Gemini o Claude.
- `robots.txt` permite expresamente los rastreadores de búsqueda con IA. En Cloudflare, revisa que **AI Crawl Control / «Block AI bots»** y el *robots.txt gestionado* no los bloqueen (Cloudflare puede bloquearlos por defecto en dominios nuevos).
- Cada página de tratamiento muestra «En resumen» (`src/data/summaries.ts`) y «Tratamiento a cargo de… · Actualizado…» (`src/data/reviewers.ts`). Cuando los doctores hayan revisado los textos, pon `MEDICAL_REVIEW = { done: true, date: 'AAAA-MM-DD' }`: la web dirá «Revisado por…» y los datos estructurados incluirán `reviewedBy`. Actualiza `CONTENT_UPDATED` cuando cambies textos.
- Bing alimenta a ChatGPT y Copilot: da de alta la web en Bing Webmaster Tools (puedes importar desde Search Console) y, tras cada despliegue, ejecuta `npm run indexnow` para avisar a Bing de todas las URL.
- El panel `/admin/` separa las visitas que llegan desde asistentes de IA (origen «Asistentes de IA»).

