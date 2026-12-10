# Contexto completo · LÉAME Creative Studio

> **Para el nuevo chat:** pega este archivo completo como primer mensaje (o súbelo) y di:
> *"Este es el contexto de mi proyecto. Léelo todo antes de hacer nada y sigue las reglas."*
> Actualizado el 10 de diciembre de 2026.

---

## 0. Resumen en 10 líneas

1. Proyecto: landing de una página para **LÉAME Creative Studio**, estudio creativo en **Querétaro, México** (branding, marketing y contenido). Todo el texto en **español**.
2. En línea: **https://leame-studio.vercel.app** (Vercel, equipo `baez5`, se publica solo al hacer push a `main`).
3. Repositorio: **github.com/davidbaezvilla678-commits/LEAME-STUDIO** (antes `leame-studio`, redirige), rama `main`.
4. Stack: Next.js 16 (App Router) + TypeScript + Tailwind 4 + GSAP/ScrollTrigger + Lenis (+ Framer Motion en partes).
5. Todo el texto editable vive en **`src/content/site.ts`**.
6. **No hay correo**: `const email: string = ""` en `site.ts` (el usuario pidió quitar `hola@ejemplo.com` por completo, ni en el código). **La página no muestra ningún correo** mientras esté vacío (`contact.emailReady`); el contacto va por **DM de Instagram** (`contact.instagramDm`). Al poner el real, reaparece solo.
7. Hay un **video de presentación** hecho con Remotion en la carpeta `video/` (versión final aprobada: "Marca", v3).
8. Ese video ya está **en la página**, en la sección "Presentación", justo después del inicio.
9. Falta: correo real, música del video, confirmar el eslogan del pie y tareas de seguridad de la dueña (ver §9).
10. Calidad comprobada: 41/41 pruebas propias, 0 errores de accesibilidad (axe) en escritorio, celular y zoom 200 %.

---

## 1. Reglas que SIEMPRE aplican (las puso el usuario)

- **Responder siempre en español.**
- **"No inventes clientes, testimonios, cifras ni precios. Si falta contenido, deja un placeholder claro."**
- **No usar imágenes de terceros** (ni Jacquemus, Skims, Summer Fridays ni ninguna otra marca).
- **AurorA, Mōra Matcha y "campaña LÉAME" son CONCEPTOS del estudio, nunca clientes.** Siempre se presentan como "Concepto" / "No son clientes".
- El correo está **vacío** hasta tener el real y vive **en un solo lugar**: `src/content/site.ts` → `const email`. No volver a poner `hola@ejemplo.com`.
- Identidad que se conserva: el sobre del que sale la carta, el cambio de color vino → crema ligado al scroll (ahora como "cortina"), la cursiva rosa como acento, el matasellos giratorio, el auricular que descuelga.
- El 7 dic el usuario autorizó: *"Todo lo que sea necesario para que la página se vea mejor, sin importar que choque con mis ideas, solo muéstrame cómo se va a ver antes de que lo hagas."* → **Siempre mostrar antes/después (capturas + preview de Vercel en una rama) y NO publicar en `main` sin su aprobación.**
- Modo de respuesta: el usuario activó **caveman** (respuestas cortas) para el chat; preguntas y opciones con frases completas.
- Accesibilidad **WCAG AA** (foco visible, teclado, etiquetas, contraste). Responsive a **390 px sin scroll horizontal**. Animar solo **transform y opacity**. Respetar *prefers-reduced-motion*. Contenido visible aunque falle JavaScript.
- Permiso del usuario: *"quiero que desde ahora en adelante tú empieces a usar los plugins y skills que tú quieras… eres completamente libre de usarlos"*.
- Para videos: **no mostrar ningún correo**, no inventar clientes/cifras/testimonios, textos legibles en celular y **dentro de la zona segura de Reels**, **sin música con derechos** (dejar listo dónde poner el audio), y si falta un archivo usar un marcador y avisar cuál.
- Lo que el usuario no quiere: que se vea **"hecho por inteligencia artificial"** o **"saturado"**. Prefiere limpio, editorial, con identidad real de la marca.

---

## 2. Identidad de marca

| Elemento | Valor |
|---|---|
| Nombre | **LÉAME** · Creative Studio |
| Ciudad | Querétaro, México (zona horaria America/Mexico_City) |
| Instagram | **@leame_creative** → https://www.instagram.com/leame_creative/ |
| Frase de marca | *Every brand has a story* (en Pinyon Script) |
| Texto del matasellos | `Ideas speak louder here · Think LÉAME ·` |
| Eslogan del pie | `Read the brand. / Think LÉAME.` — **PENDIENTE de que la dueña lo confirme** |
| Servicios | Branding · Marketing · Social media · Content creation · Dirección creativa |

**Colores**

| Nombre | Hex |
|---|---|
| vino | `#4a1a1c` |
| vino profundo | `#35100f` |
| crema | `#f1ebe3` |
| papel | `#fbf8f4` |
| rosa (palo / empolvado) | `#d6a59f` |
| tinta | `#2b1514` |
| fibra (borde de papel) | `#e6d9cc` |

**Tipografías:** Bodoni Moda (títulos), Pinyon Script (frase manuscrita), Jost (texto y etiquetas espaciadas).

**Motivos gráficos:** sobre, papel rasgado, sello de lacre con "L", destello de 4 puntas, matasellos circular que gira.

---

## 3. La página (landing)

### Dónde está el código
- En el contenedor de trabajo anterior: `/home/user/leame` (clon del repo).
- **Nota:** `/home/user/leame-studio` era un repo vacío con el mismo remoto; no se usó para código.
- En un chat nuevo: clonar `davidbaezvilla678-commits/LEAME-STUDIO`.

### Orden de secciones (`src/app/page.tsx`)
1. **Header** (navegación: Servicios, Propuestas, Proceso, Conversemos, Contacto; botón "Cotizar").
2. **Hero** (fondo vino): título "Branding, marketing y contenido para marcas que quieren verse *como lo que son.*", sobre que se abre al cargar (sello, solapa, carta que sale), matasellos giratorio, frase que se escribe, reloj de hora local.
3. **Presentación** (NUEVA, fondo vino profundo) — el video. Ver §5.
4. **Servicios** (fondo crema, 5 servicios, palabra que rota).
5. **Propuestas** (fondo papel): AurorA, Mōra Matcha y campaña LÉAME, marcadas como **conceptos**. Imágenes en `src/assets/propuestas/` (`aurora.jpg`, `mora.jpg` 922×1152 limpiadas; `leame-telefono.jpg` 819×1024) con next/image calidad 90.
6. **Marquee** (cinta en movimiento que reacciona al scroll).
7. **Proceso / Cómo trabajamos** (Escuchamos, Estrategia, Creación, Entrega).
8. **Conversemos** (fondo vino profundo): chatbot con respuestas fijas (sin IA), coincidencia por puntaje que tolera errores de dedo, flujo de cotización de 4 preguntas con "Enviar por DM" y "Copiar resumen" (detalle en §5c). Auricular de teléfono que cuelga de su cable rizado y rebota (resorte GSAP); al descolgarlo inicia la cotización.
9. **Contacto** (crema) y **pie** (vino) con nombre a todo lo ancho, eslogan y hora local.

### Archivos clave
- `src/content/site.ts` — **todo el texto** (contacto, marca, hero, ui, nav, presentationSection, servicios, marquee, propuestas, proceso, contacto, chat).
- `src/components/` — Button, Contact, Conversemos, Cursor, Envelope, Footer, Handset, Header, Hero, LocalTime, Logo, Marquee, **Presentation**, Process, Proposals, Providers, RevealText, RotatingWord, SectionLabel, Services, SmoothScroll, Stamp, ToneShift, WriteOn, chat/, useScrollReveal.
- `src/components/ToneShift.tsx` — capas de color fijas, una por sección; se funden con el scroll (START 0.8, END 0.4, scrub 0.6). Paradas: presentación vino-profundo → servicios crema → propuestas papel → proceso papel → conversemos vino-profundo → contacto crema → pie vino. Con JS, las secciones con `data-tone-section` tienen fondo transparente.
- `next.config.ts` — cabeceras de seguridad (CSP `default-src 'self'`, anti-iframe, nosniff, referrer, permisos, COOP; Vercel añade HSTS) e `images.qualities: [75, 90]`. Opción `LEAME_EXPORT=1` para exportación estática (no afecta a Vercel).
- `tsconfig.json` — excluye `node_modules`, `video` y `tools`.
- SEO: `robots.ts`, `sitemap.ts`, dirección canónica, imagen para compartir (`opengraph-image.png`).

### Cómo compilar y probar
```bash
pkill -f next-server        # siempre antes de recompilar
npx next build --webpack
npx next start -p 3100
URL=http://localhost:3100 node tools/qa/verify.js     # 41 comprobaciones
npm i axe-core --prefix tools/qa/axe                  # una sola vez
node tools/qa/a11y.js                                 # axe: escritorio, celular, zoom 200 %
```
- `verify.js` comprueba: textos, sin scroll horizontal, numerales I–V de las secciones (la sección Presentación **no** usa numeral a propósito), separación hero→Presentación (B8), que la frase de marca no se repita (B7), todo visible sin JS (D18), sin errores de consola (E), etc.
- Lighthouse: `CHROME_PATH=/opt/pw-browsers/chromium-1243/chrome-linux64/chrome npx -y lighthouse@13.6.0 <url>`.

### Historial de commits (más reciente arriba)
- `21673a3` Chat: preguntas a media cotización, robot y precio sin arrancar solo — ver §5c
- `1674f53` Chat: entiende mejor y responde más cosas — ver §5c
- `e53b7ca` Guion del video "La gota de tinta" (`video/GUION-GOTA-DE-TINTA.md`)
- `7bf5cb1` Mejoras de diseño (Impeccable + Emil Kowalski) — ver §5b
- `d221528` Vercel: ignorar solo `/video` de la raíz
- `7893074` Sección Presentación con el video + carpeta `video/` + `tools/qa/` + este archivo
- `e278d46` Regresar Propuestas con imágenes nuevas en mejor calidad
- `9fd740a` Quitar la sección Propuestas por ahora
- `98a7e5d` Propuestas: portadas tipográficas (rechazadas: "No me gustan así")
- `aac23af` Auricular que rebota en su cable rizado
- `74738fd` Propuestas, auricular que descuelga, carta rasgada y pilares
- `48f6b59` Matasellos giratorio en el sobre del inicio
- `5f8d774` Micro-animaciones: frase que se escribe, sobre que se inclina, reloj que late
- `fd1c7e9` Cinta siempre en movimiento y detalles animados
- `7fa70b2` Sobre que se abre al cargar
- `feef284` robots.txt, sitemap.xml y dirección canónica
- `a4c7fd1` Ajustes con guías de Vercel, CSP para previews
- `ecae388` Cabeceras de seguridad
- `9c92664` Transiciones de color suaves y scroll con Lenis
- `e8ae7f0`, `f501860`, `1f99a05`, `20fceaa` (versión inicial pulida, AA)

---

## 4. Video de presentación (Remotion) — carpeta `video/`

Proyecto independiente de la página (tiene su propio `package.json`).

- Remotion **4.0.545** (versión fija), React 19.3.1, TypeScript 7.0.2. Fuentes de @fontsource (bodoni-moda, jost, pinyon-script).
- Navegador para renderizar (en el contenedor de la nube):
  `REMOTION_BROWSER=/opt/pw-browsers/chromium_headless_shell-1243/chrome-headless-shell-linux64/chrome-headless-shell`
- Licencia Remotion: gratis para personas y empresas pequeñas.

### Comandos (`cd video && npm install` primero)
```bash
npm run studio          # editor visual
npm run render:marca    # versión FINAL → out/leame-marca.mp4
npm run render:hola     # v2 → out/leame-hola.mp4
npm run render          # v1 → out/leame-presentacion.mp4
npm run typecheck
```
Revisión cuadro por cuadro: `COMP=Marca REMOTION_BROWSER=… node scripts/review.mjs <carpeta> <guías 0|1> <cuadros…>` y hojas de contacto con `python3 scripts/sheet.py salida.png f0XXX.png …`.

### Las tres versiones (`src/Root.tsx`)
| Composición | Carpeta | Duración | Estado |
|---|---|---|---|
| `Presentacion` (v1) | `src/` (theme, elements, scenes) | 35 s, 1050 cuadros | **Rechazada**: "se ve muy hecho por IA", "saturado" |
| `Hola` (v2) | `src/v2/` | 30 s, 900 cuadros | Gustó por limpia, pero "no hay nada de identidad de la marca" |
| **`Marca` (v3)** | `src/v3/` | **30 s, 900 cuadros** | **APROBADA** — es la que está en la web |

Todas: 1080×1920, 30 fps, h264. Copias de los MP4 en `video/entregas/`.

### Guion de "Marca" (v3) — estilo limpio inspirado en un reel de @lazo.cya
Ritmo de cortes a 120 BPM (un golpe = 15 cuadros), desenfoque de movimiento propio (`blur.tsx`), algo siempre en movimiento. Zona segura Reels: arriba 250, abajo 1500, izquierda 80, derecha 940.

| Tiempo | Escena | Qué se ve |
|---|---|---|
| 0–6 s | Inicio (fondo crema) | "Hola." gigante con guías tipográficas (CAP / X / BASE), caja de selección "809 × 255", regla; luego máquina de escribir: "Somos LÉAME" → se borra → "Creative Studio" + *Querétaro* en cursiva + "20.59° N · 100.39° O". Entra el matasellos y gira. |
| 6–8 s | Sobre (fondo vino) | Una línea crema dibuja el sobre (réplica del sobre de la web), se rellena, el sello de lacre "L" salta y cae, sale una tarjeta de papel rasgado con el logo y *Every brand has a story*. Matasellos. Barrido circular. |
| 8–12 s | Historia (vino profundo) | Anillos concéntricos, texto del matasellos girando en círculo, íconos en órbita: "Cada marca / tiene una / *historia.*" (Pinyon, rosa). |
| 12–21 s | Rueda (crema) | "contamos." + rueda 3D de servicios. Cada uno con su detalle: **Branding** (paleta Vino/Rosa/Crema/Tinta + Bodoni/Pinyon/Jost), **Marketing** ("Qué decir / A quién / Por dónde… para que cada pieza tenga un propósito."), **Social media** (cuadrícula de publicaciones con elementos de marca), **Content creation** (la foto del teléfono completa en 4:5 con visor por fuera, enfoque y flash), **Dirección creativa** (círculos + matasellos). |
| 21–25 s | Conceptos (crema) | Franjas de color revelan "Propuestas · Conceptos del estudio — No son clientes, son nuestra forma de trabajar." con AurorA (Concepto · Café, "Transcend your ritual.") y Mōra Matcha (Concepto · Matcha, "A new kind of matcha ritual."). |
| 25–30 s | Final (vino) | Retícula de construcción, el logo se construye de contorno a relleno, "BRANDING · MARKETING · CONTENIDO", botón rosa "Escríbenos @leame_creative" que se presiona, "Querétaro · México". |

### Correcciones que ya se hicieron (para no repetir errores)
- Carta del sobre visible antes de abrirse → oculta hasta que se abre; la solapa abierta se dibuja detrás de la carta.
- Etiquetas de guías encimadas con "Hola." → movidas al margen y abreviadas.
- "Mōra Matcha" partido en dos renglones → sin salto de línea.
- Matasellos tapando la frase → movido a (735, 440).
- Textos de Marketing fuera de zona segura → más adentro y a 46 px.
- **Foto del teléfono "recortada"** (al usuario no le gustó) → ahora completa en 4:5 con las esquinas del visor por fuera; también se quitó la foto recortada de la cuadrícula del feed.

### Música (lo único que falta)
- No hay música (regla: nada con derechos).
- Para agregarla: poner el archivo en `video/public/audio/musica-marca.mp3` (idealmente a **120 BPM**), cambiar `MUSICA` en `video/src/v3/audio.ts` de `null` a `"audio/musica-marca.mp3"` y volver a renderizar con `npm run render:marca`. Volumen 0.9, se desvanece en los últimos 24 cuadros.
- Si se le pone música al video de la web, **hay que añadir un botón de sonido** en `Presentation.tsx` (hoy arranca en silencio).

---

## 5. Sección "Presentación" en la página (lo último que se hizo)

**Dónde:** justo después del inicio (hero), antes de Servicios. Ancla `#presentacion`.

**Por qué ahí:** el video resume en 30 s quién es el estudio, así que funciona como "primera impresión" después del título; además su fondo vino profundo continúa el color del hero sin un salto brusco, y el cambio a crema llega en Servicios como siempre.

**Cómo se ve:**
- Fondo vino profundo. Izquierda: etiqueta "Presentación" con línea dibujada, título "Así *contamos* historias." (cursiva rosa), texto "LÉAME en 30 segundos: quiénes somos, lo que hacemos y cómo se ve nuestra marca en movimiento." y botón "Ver más en Instagram @leame_creative".
- Derecha (abajo en celular): el video vertical en un marco tipo teléfono (esquinas de 28 px, borde rosa sutil, sombra), ancho máx. 360 px.

**Cómo funciona:**
- Se reproduce **solo, en silencio y en bucle** cuando al menos el 40 % está en pantalla; se pausa al salir (ahorra batería y datos).
- `preload="none"`: no se descarga hasta que hace falta. Portada: cuadro del segundo 11.5 ("Cada marca tiene una historia.").
- Con "reducir movimiento" activado no arranca solo.
- **Botón redondo de pausa/reproducir** (48 px, abajo a la derecha) — requisito WCAG 2.2.2.
- Descripción completa del video para lectores de pantalla (texto oculto).

**Archivos:**
- `public/video/leame-presentacion.mp4` — versión web de "Marca": 720×1280, sin audio, 1.5 MB.
- `public/video/leame-presentacion.jpg` — portada (51 KB).
- `src/components/Presentation.tsx` — el componente.
- `src/content/site.ts` → `presentationSection` — los textos.
- Para cambiar el video: reemplazar los dos archivos de `public/video/` conservando el nombre.

**Comprobado:** 41/41, axe 0 violaciones (escritorio, celular, zoom 200 %), sin scroll horizontal a 390 y 1440 px, sin errores de consola, reproducción automática y botón de pausa funcionando.

---

## 5b. Mejoras de diseño (7 dic, aprobadas y publicadas)
Crítica con Impeccable (22/32) + skills de Emil Kowalski. Cambios:
- **ToneShift como cortina**: cada capa de color sube con `y` pegada al borde superior de su sección (solo transform, scrub), con un degradado de `min(12vh,96px)`. Antes era un fundido de opacidad que dejaba texto sin contraste.
- **"Pedir cotización" → `#chat`** (`data-scroll-offset="96"`, SmoothScroll pasa `offset` a Lenis): en celular llega a la pregunta del chat.
- **Chat**: solo 5 chips (Cotizar en sólido); cotización = servicio (chips) → negocio → objetivo → nombre; "Pregunta n de N"; chip "Corregir la anterior"; resumen final con "Enviar por DM ↗" (copia y abre `ig.me/m/leame_creative`), "Copiar resumen" y correo solo si `emailReady`; `inferService()` ("cuánto cuesta un logo" → Branding); intento `whatsapp` que manda al DM.
- **Sin correo visible** en ningún lado (contacto, pie, chat) mientras sea placeholder.
- **Quitado**: inclinación 3D y brillo del hero, cursor personalizado (`Cursor.tsx` borrado), punto en órbita, flotado infinito, rebote infinito del auricular, reloj del hero y dos puntos parpadeantes, botones magnéticos/texto rodante.
- **Botones** (`Button.tsx`): `<a>` simple, 200 ms, `active:scale-[0.97]`.
- **WCAG 2.2.2**: cinta y matasellos se pausan con el cursor encima; la palabra que rota para tras 2 vueltas. Hovers con `@media (hover: hover)`.
- `heroMeta` = "Branding · Marketing · Contenido"; `text-wrap: pretty` en párrafos.
- No se hizo: lightbox de Propuestas en celular, foto/bio de la dueña (faltan datos reales), reusar respuestas previas en el chat. Se conservaron los pilares en inglés y el wordmark del pie.

---

## 5c. Mejoras del chatbot (10 dic, publicadas en `main`)
Archivos: `src/components/chat/Chat.tsx`, `src/content/site.ts` (`chat`), `src/lib/text.ts`.
- **Cómo elige respuesta**: `findIntent()` suma puntaje por palabra clave (`keywordScore` en `text.ts`); gana la mejor, no la primera. Frases de varias palabras pesan más. Tolera 1 error de dedo (2 en palabras de 8+ letras) solo en palabras clave de 5+ letras. `weight: 0.4` en saludo y gracias para que cualquier pregunta real gane.
- **Servicio concreto** ("¿qué incluye branding?"): responde solo ese servicio + botón "Cotizar Branding" (arranca con el servicio elegido).
- **Respuestas nuevas** (`intents`): `propuestas` (portafolio/ejemplos → #propuestas, aclara que son conceptos), `paquetes` (por separado o juntos), `distancia` (otra ciudad: "el estudio te confirma"), `robot` ("asistente automático con respuestas preparadas, no IA" + DM), `web` (páginas web no están entre los servicios; mencionarlo en la cotización). `quoteCta` en una respuesta agrega botón "Armar mi cotización".
- **Precio** ("¿cuánto cuesta un logo?"): explica que se cotiza a la medida (`priceNote`) y ofrece botón; **no** inicia solo el cuestionario.
- **A media cotización**:
  - Todo mensaje con `¿` o `?` es pregunta: se responde (o `unknownInQuote`), "Sigamos con tu cotización." y se repite la pregunta pendiente; no se guarda como respuesta.
  - "No quiero cotizar" (`declineKeywords`: no quiero, ya no, no gracias, no me interesa, mejor no) → "¿Quieres salir?" con "Sí, salir" / "Seguir donde iba".
  - Respuesta de menos de 2 letras → "¿Me cuentas un poco más?".
  - En "servicio", "logo" se guarda como Branding.
- Segundo mensaje seguido sin entender → manda al DM (`fallback.again`).
- Tras el resumen siguen los botones de dudas junto a "Empezar de nuevo".
- Limitación aceptada: una respuesta con "?" o con "ya no…" no se guarda (se repite la pregunta / se ofrece salir).
- No se inventó nada: precios, tiempos y servicios salen del texto ya existente.
- Comprobado: 25 pruebas propias del chat (local y en la web publicada) + `verify.js` 41/41.

---

## 6. Otras entregas hechas en el chat anterior
- Crítica de diseño y revisión de marca de la página; pulido completo (jerarquía, consistencia, WCAG 2.2 AA, Lighthouse ≥ 95).
- Cabeceras de seguridad y SEO básico.
- **Informe de competencia**: 5 estudios creativos pequeños (Querétaro / México), comparando solo el diseño web. Se ofrecieron ideas (p. ej. botón de WhatsApp) que el usuario **no** ha aceptado todavía.
- Videos de demostración de animaciones (`leame-auricular.mp4`, `leame-matasellos.mp4`, etc.).
- Limpieza de las imágenes de Propuestas (se quitó un @ equivocado y texto deformado).
- Intentos de generar imágenes con IA: Vercel AI Gateway pide tarjeta; Figma solo tiene asiento de lectura; Canva agotó la cuota. Por eso se usaron las imágenes que mandó el usuario.

---

## 7. Detalles técnicos útiles
- Animaciones: GSAP con `gsap.matchMedia` (versión reducida = solo opacidad); Lenis en `window.__leameLenis`; el estado por defecto del HTML es el final (por si falla JS).
- Easing de la marca: `cubic-bezier(.23,1,.32,1)`, 200–700 ms.
- Papel rasgado: `clip-path` con polígonos de semilla aleatoria fija.
- WriteOn (texto que se "escribe"): máscara con dos `translateX` opuestos.
- Chat: entrada máx. 400 caracteres; el resumen se envía con `mailto` codificado.
- El entorno de la nube permite acceder a `leame-studio.vercel.app`, `leame-studio-baez5.vercel.app` y algunos sitios de competencia + `www.canva.com` (se agregaron para el informe; **se pueden quitar**).
- El proxy de la nube no permite cambiar ajustes de GitHub (por eso la dueña debe hacer lo de seguridad a mano).

---

## 8. Mensajes del usuario más importantes (orden cronológico, resumido)
1. Crear la landing (reglas de §1). Luego: eslogan del pie, crítica, revisión de marca, pulido A–G, verla en web, enlazar Instagram, subir a GitHub.
2. "Necesito todo en español en este chat."
3. Más vida y animaciones (sobre que se abre, matasellos, cinta, reloj…). Auricular que rebota "del mismo cable".
4. "Por ahora podemos dejar así la página. El correo espero tenerlo en 48–72 horas." + investigar 5 competidores (solo diseño web).
5. Las imágenes de Propuestas se veían mal → se rehicieron, se quitaron, se regresaron con imágenes nuevas que mandó.
6. Video Remotion v1 (35 s, editorial) → "se ve muy hecho por IA".
7. Video v2 inspirado en reels de @lazo.cya / @aguirresautomations, "más limpio, colores diferentes" → "me gustó mucho más… pero no hay identidad de la marca… que no se vea saturado".
8. Video v3 con identidad real → "no me gusta que se ve recortada" (foto del teléfono) → corregido.
9. "Ahora ponemos este video en la página… te lo dejo a tu criterio" + pedir este archivo de contexto.
10. Instalar skills de Emil Kowalski + Impeccable ("sí, las dos"); activar caveman.
11. "Todo lo que sea necesario para que la página se vea mejor… muéstrame cómo se va a ver antes" → rama `mejoras-diseno` + capturas → "por ahora quita el correo. y publícalo" → publicado (§5b).
12. (10 dic, Claude Code en su PC con Windows) "Haz todo lo que veas necesario y también quiero optimizar el chatbot" → mejoras del chat; luego pidió: preguntas a media cotización no se guardan, "no quiero cotizar" ofrece salir, robot/persona, precio sin arrancar solo → "Quiero subirlo a la página" → publicado en `main` (§5c). La página en sí no se tocó (ya estaba pulida).

---

## 9. Pendientes

**Del usuario / la dueña**
- [ ] **Correo real** → cambiar `const email` en `src/content/site.ts` (un solo lugar). Al hacerlo reaparece solo en contacto, pie y chat.
- [ ] **Música** para el video (sin derechos, ~120 BPM) → ver §4. Si se agrega a la web, poner botón de sonido.
- [ ] **Confirmar el eslogan** "Read the brand. Think LÉAME." (`brand.slogan` en `site.ts`).
- [ ] Seguridad: hacer el repo **privado**, activar **2FA** en GitHub y Vercel, configurar **SPF/DKIM/DMARC** cuando exista el correo con dominio.
- [ ] (Opcional) Dominio propio → cambiar `siteUrl` en `site.ts`.

**Ofrecidos, sin respuesta**
- Botón de WhatsApp y otras ideas del informe de competencia.
- Borrar las versiones v1 y v2 del video si ya no se quieren.
- Quitar del entorno de la nube los sitios de competencia y `www.canva.com`.
- Versión del video para Reels con música una vez que haya audio.

---

## 10. Cómo arrancar en un chat nuevo (en la nube)
```bash
git clone https://github.com/davidbaezvilla678-commits/LEAME-STUDIO.git leame
cd leame && npm install
npx next build --webpack && npx next start -p 3100
```
Para el video: `cd video && npm install && npm run studio`.

### En la PC del usuario (Windows, Claude Code local)
- Repo clonado en `C:\Users\19452\LEAME-STUDIO`. Git y GitHub CLI instalados (Git aún puede no estar en el PATH de sesiones viejas: usar `C:\Program Files\Git\cmd\git.exe`).
- GitHub conectado con `gh auth login` (cuenta `davidbaezvilla678-commits`). Para hacer push sin ventana: `git -c credential.helper= -c "credential.helper=!'C:/Program Files/GitHub CLI/gh.exe' auth git-credential" push`.
- Compilar: `npx next build --webpack` y `npx next start -p 3100`. Las pruebas usan Playwright (instalarlo aparte; no está en el repo).
- El usuario no es técnico: darle pasos concretos y hacer por él lo que se pueda.
