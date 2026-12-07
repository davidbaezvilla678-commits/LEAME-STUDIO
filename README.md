# LÉAME Creative Studio · Landing

Landing de una sola página para LÉAME Creative Studio (Querétaro, México).
Stack: Next.js (App Router) + TypeScript + Tailwind CSS 4 + Framer Motion + GSAP/ScrollTrigger + Lenis.

## Arrancar

```bash
npm install
npm run dev
```

Abre http://localhost:3000. Para producción: `npm run build` y `npm start`.

> **Pendiente:** escribir el correo real (ver abajo; mientras esté vacío no aparece ningún correo) y confirmar el eslogan del pie.

---

## Cambios rápidos (lo más común)

Todo está en **`src/content/site.ts`**. Abre el archivo, cambia el texto entre comillas y guarda.

- **Correo:** línea `const email: string = "";` (arriba del archivo). Hoy está vacío y la página no muestra ningún correo. Escríbelo entre las comillas y aparece solo en contacto, pie, chat y el botón "Enviar por correo".
- **Textos del chat:** bloque `chat`. Cada respuesta tiene su `reply.text`. La cotización está en `chat.quote`.
- **Servicios:** bloque `services` (título, descripción y lo que incluye). El chat y las opciones de cotización se actualizan solos.
- **Colores:** `src/app/globals.css`, bloque `@theme` (ver "Cómo cambiar los colores").

Si el proyecto está conectado a Vercel con GitHub, cada cambio que subas se publica solo en uno o dos minutos.

---

## Cómo cambiar el contenido

**Todo el texto vive en un solo archivo: `src/content/site.ts`.** Edita lo que está entre comillas y guarda; la página se actualiza sola.

| Quieres cambiar…                       | Busca en `site.ts`          |
| -------------------------------------- | --------------------------- |
| Correo (hoy vacío: no se muestra)      | `const email = …` (arriba del archivo) |
| Usuario de Instagram                   | `const instagram = …`       |
| Ciudad                                 | `const city = …`            |
| Zona horaria del reloj "hora local" (inicio y pie) | `contact.timeZone` (hoy `America/Mexico_City`) |
| Título, subtítulo y botones del inicio | `hero`                      |
| Servicios (nombre, descripción, qué incluye) | `services`            |
| Los cuatro pasos de "Cómo trabajamos"  | `process`                   |
| Palabras de la cinta en movimiento     | `marquee`                   |
| Textos de la sección final             | `contactSection`            |
| Eslogan del pie ("Read the brand. Think LÉAME.") | `brand.slogan` (el `\n` lo parte en dos líneas) |
| Línea en script de "Conversemos"       | `chatSection.script`        |
| Respuestas del chat                    | `chat`                      |
| Botones y textos pequeños (menú, "Desliza", "Pausar", pie…) | `ui` |

El correo y el Instagram se usan en toda la página y en el chat; basta con cambiarlos en un lugar.

**Cursivas en los títulos:** las palabras entre `*asteriscos*` salen en cursiva. Por ejemplo `"Lo que hacemos por *tu marca*"`. Un `\n` dentro del texto fuerza un salto de línea (así va el eslogan, una frase por línea).

### El chat "Conversemos"

No usa inteligencia artificial ni servicios externos: son respuestas preparadas.

- Cada respuesta es un bloque dentro de `chat.intents`:
  - `label`: el texto del botón de respuesta rápida (`null` = sin botón).
  - `keywords`: palabras que la activan cuando alguien escribe. Escríbelas **sin acentos y en minúsculas**. Basta con el inicio de la palabra: `"cotiz"` reconoce "cotizar" y "cotización".
  - `reply.text`: la respuesta. Puede llevar `list` (viñetas) y `links`.
  - Si un mensaje coincide con varias respuestas, gana la que esté **más arriba** en la lista.
- La respuesta cuando no entiende está en `chat.fallback`.
- Las preguntas de la cotización están en `chat.quote.steps` (puedes cambiar el texto de cada pregunta; si agregas o quitas pasos, el resumen se ajusta solo).
- Las listas de servicios y pasos del chat se generan a partir de `services` y `process`, así que se mantienen al día solas.
- Si alguien pide cotizar con una cotización a medias, el chat pregunta "¿Empezamos de nuevo?". Ese texto y sus botones están en `chat.quote.restartQuestion`, `restartYes` y `restartNo`.

## Cómo cambiar los colores

Los colores son tokens en `src/app/globals.css`, dentro de `@theme`:

```css
--color-vino: #4a1a1c;          /* principal */
--color-vino-profundo: #35100f; /* fondos oscuros */
--color-crema: #f1ebe3;         /* fondo claro */
--color-papel: #fbf8f4;         /* superficies */
--color-rosa: #d6a59f;          /* acento */
--color-tinta: #2b1514;         /* texto */
```

Cambia el valor hexadecimal y se actualiza todo el sitio (las clases `bg-vino`, `text-crema`, etc. salen de ahí). La paleta por defecto de Tailwind está desactivada a propósito: solo existen los colores de marca.

> Nota de accesibilidad: el rosa tiene buen contraste sobre vino, pero no sobre crema o papel. Úsalo como texto solo sobre fondos oscuros.

Si cambias el vino principal, cambia también `themeColor` en `src/app/layout.tsx` (color de la barra del navegador en celular).

## Tipografías

Se cargan con `next/font` en `src/app/layout.tsx`: Bodoni Moda (títulos), Pinyon Script (la frase "Every brand has a story") y Jost (texto).

## Fotos

El sitio no usa imágenes: todo son formas, tipografía y una textura de papel generada. Si más adelante quieren fotos propias, van en `public/` y se insertan con `next/image`.

## Estructura

```
src/
  content/site.ts        ← todo el contenido editable
  app/globals.css        ← colores y estilos base
  app/layout.tsx         ← fuentes y metadatos (SEO)
  app/page.tsx           ← orden de las secciones
  components/            ← Hero, Services, Process, Conversemos, Contact…
  components/chat/Chat.tsx
  lib/                   ← utilidades de animación y texto
```

## Movimiento y accesibilidad

- Con "reducir movimiento" activado en el sistema no hay scroll suave, parallax ni entradas: todo aparece en su lugar.
- Si el JavaScript falla, el contenido sigue visible (la página está preparada para eso).
- El cursor personalizado solo aparece en escritorio con mouse; el cursor del sistema se mantiene.

## Publicar en Vercel (gratis)

Ya está listo: `npm run build` pasa sin errores y no hace falta configurar nada especial.

**Recomendado: GitHub + Vercel** (cada cambio se publica solo)
1. Sube este proyecto a un repositorio de GitHub.
2. Entra a https://vercel.com → *Sign up* → *Continue with GitHub*.
3. *Add New… → Project* → elige el repositorio → *Import*. Vercel detecta Next.js solo; deja todo como viene y pulsa *Deploy*.
4. En 1–2 minutos te da una URL como `leame-creative-studio.vercel.app`.

**Alternativa: desde la terminal** (en tu computadora, dentro de la carpeta del proyecto)
```bash
npx vercel
```
La primera vez te pide iniciar sesión y confirmar el proyecto; luego `npx vercel --prod` publica la versión final. Sin GitHub, cada cambio hay que publicarlo a mano con ese comando.

**Cambiar el nombre de la URL:** en Vercel → el proyecto → *Settings → General → Project Name* (por ejemplo `leame-studio` → `leame-studio.vercel.app`). También puedes agregar otro subdominio `.vercel.app` libre en *Settings → Domains*.

**Dominio propio** (p. ej. `leamestudio.com`): cómpralo donde prefieras (Namecheap, GoDaddy, Cloudflare…), luego en Vercel → *Settings → Domains → Add* y copia en tu proveedor los registros DNS que Vercel te indica. El certificado HTTPS se crea solo.

**Vista previa al compartir:** `src/app/opengraph-image.png` es la tarjeta que aparece al pegar la URL en WhatsApp o redes. Si cambias el diseño del inicio, reemplázala por una captura nueva de 1200×630 px.

## Entregables

La carpeta `entregables/` (no se sube a GitHub) tiene un PDF, capturas completas y videos del recorrido para enviar sin instalar nada.
