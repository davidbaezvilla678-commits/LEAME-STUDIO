# Guion · "La gota de tinta" (video con IA para Reels)

Estado: **aprobado por la dueña como idea; pendiente de generar.**
Herramienta elegida: **ManyMotions** (plugin `ai-video-editor`). Antes de generar,
la dueña debe iniciar sesión en ManyMotions. Ver "Antes de empezar".

---

## Antes de empezar (para el chat de Claude Code que lo genere)

1. **Conexión.** En una sesión nueva en la nube, el servidor `ai-video-editor` debe aparecer conectado.
   - La red del entorno `leame-studio` ya permite `manymotions.com`.
   - Si pide iniciar sesión, la dueña conecta ManyMotions en https://claude.ai/customize/connectors y abre una sesión nueva.
2. **Costo.** Cada generación gasta créditos de ManyMotions. Antes de generar:
   - decir cuántas llamadas se van a hacer (4 tomas, más reintentos solo si ella los pide);
   - empezar con `list_models` (es gratis) para usar el id exacto del modelo.
3. **Una toma por generación.** Después se arma la línea de tiempo con el skill `video-editing` de ManyMotions, o en Remotion (carpeta `video/`).
4. **El logo nunca lo genera la IA.** La IA deforma las letras. El cierre usa el **logo real** encima del video:
   - en Remotion, con el componente `Logo` de `video/src/v3/piezas.tsx`;
   - o con un PNG del logo hecho con la tipografía real (Bodoni Moda 500 + Jost).
5. **Mostrar antes de publicar.** Enseñarle a la dueña cada toma y el corte final. No subir nada sin su aprobación.

## Reglas de marca

- **Paleta:**
  - vino `#4a1a1c`;
  - vino profundo `#35100f`;
  - crema `#f1ebe3`;
  - papel `#fbf8f4`;
  - rosa `#d6a59f` (solo como acento).
- **Tipografías:** Bodoni Moda (títulos) y Jost (texto).
- **Que no se vea "hecho por IA" ni saturado:**
  - luz natural de ventana;
  - texturas reales (papel de algodón, terciopelo, tinta);
  - pocos objetos, mucho aire.
- **Sin texto generado por la IA** dentro de las tomas: nada de letras, logos ni marcas inventadas.
- **Sin voz.** Si el modelo genera audio, pedir solo ambiente suave o silencio. La música se agrega después, con licencia.
- **Formato:** vertical 9:16, 20 s en total, legible sin audio y con zona segura de Reels:
  - sin texto en los 250 px de arriba;
  - sin texto en los 420 px de abajo;
  - sin texto en los 140 px de la derecha.
- **No inventar** clientes, cifras ni servicios. Servicios reales: Branding, Marketing, Social media, Content creation, Dirección creativa.

## Historia (20 s)

Una gota de tinta vino cae por accidente en el escritorio de un estudio creativo. Recorre el trabajo del estudio (bocetos, terciopelo, tarjetas) y termina siendo el detalle que faltaba: el acento de la É de LÉAME.

Idea de fondo: **las mejores marcas se construyen con detalles.**

| # | Tiempo | Toma | Texto en pantalla (Bodoni, crema o vino) |
|---|--------|------|------------------------------------------|
| 1 | 0–5 s | La gota cae de una pluma sobre papel crema con bocetos | "Todo empezó con un detalle." |
| 2 | 5–10 s | La gota se desliza y deja un hilo vino sobre los bocetos | — |
| 3 | 10–15 s | El hilo cruza terciopelo vino y pasa junto a un auricular rosa de teléfono antiguo | — |
| 4 | 15–18 s | La gota llega a una tarjeta crema vacía y se detiene arriba, al centro | — |
| 5 | 18–20 s | Cierre en Remotion: aparece el logo real LÉAME en la tarjeta y la gota queda como el acento de la É | "Escríbenos @leame_creative" |

Los textos son una propuesta: confirmarlos con la dueña antes del render final.

## Prompts para generar (en inglés: los modelos responden mejor)

Agregar a todos:

> *Vertical 9:16. No text, no letters, no logos anywhere in frame. No people, no hands. No speech; only quiet room ambience. Natural soft window light, shallow depth of field, real paper and fabric textures, calm editorial mood, muted palette of deep wine red, cream and dusty rose.*

**Toma 1 (5 s)**
> Overhead locked-off macro shot of a cream cotton-paper sheet on a designer's desk, faint pencil sketches of a vintage telephone handset and loose layout lines. A fountain pen nib hovers at the top of frame; a single glossy drop of deep wine-red ink falls in slow motion and lands on the paper with a small, clean splash. Soft daylight from the left, gentle shadows.

**Toma 2 (5 s)**
> Low-angle macro tracking shot following a single bead of deep wine-red ink as it slowly glides across cream cotton paper, leaving a thin elegant wine-red trail across faint pencil sketches. Slow handheld follow, very shallow depth of field, soft window light.

**Toma 3 (5 s)**
> Macro shot: the thin wine-red ink trail continues off the paper onto rich wine-red crushed velvet with a braided fringe; a dusty-rose vintage telephone handset rests on the velvet, its coiled cord in soft focus. The ink bead rolls past the handset. Slow push in, warm low light, rich velvet texture.

**Toma 4 (3–5 s)**
> Overhead locked-off shot of a blank matte cream card resting on dark wine velvet. A single bead of deep wine-red ink rolls into frame and stops exactly at the top center of the empty card, resting there, glossy and still. Soft daylight, minimal, lots of empty space. The card stays completely blank.

**Cierre (Remotion, sin IA)**
- Tomar el último cuadro de la toma 4.
- Encima, poner el **logo real** "LÉAME / Creative Studio" en vino, centrado en la tarjeta, alineado para que la gota quede justo como el acento de la É.
- Agregar el texto final.

## Entrega

- `video/out/leame-gota-de-tinta.mp4`: 1080×1920, 30 fps, H.264.
- Una hoja con cuadros clave para revisar.
- Música: dejar preparado el lugar para el audio (igual que en `video/src/v3/audio.ts`).
