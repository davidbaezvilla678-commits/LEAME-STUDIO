/**
 * ─────────────────────────────────────────────────────────────
 *  LÉAME Creative Studio · contenido del sitio
 * ─────────────────────────────────────────────────────────────
 *  Todo el texto de la página y del chat vive aquí.
 *  Para cambiar algo, edita el texto entre comillas y guarda.
 *  No hace falta tocar ningún otro archivo.
 *
 *  · Correo e Instagram ............ `contact`
 *  · Textos del inicio ............. `hero`
 *  · Servicios ..................... `services`
 *  · Cómo trabajamos ............... `process`
 *  · Respuestas del chat ........... `chat`
 * ─────────────────────────────────────────────────────────────
 */

/* ── Dirección de la web ──────────────────────────────────── */
// Cámbiala si compras un dominio propio (p. ej. "https://leamestudio.com").
// Se usa para Google (sitemap) y para la tarjeta al compartir el enlace.
export const siteUrl = "https://leame-studio.vercel.app";

/* ── Contacto ─────────────────────────────────────────────── */
// PENDIENTE: escribe aquí el correo real del estudio, entre las comillas.
// Mientras esté vacío no aparece ningún correo en la página.
const email: string = "";
const instagram = "leame_creative"; // sin la @
const city = "Querétaro, México";
// Sin correo, la página no lo muestra ni ofrece "Enviar por correo";
// todo el contacto va por DM de Instagram. Se activa solo al escribirlo arriba.
const emailReady = email.trim().length > 0;
// Abre directo la conversación por mensaje en Instagram (no solo el perfil).
const instagramDm = `https://ig.me/m/${instagram}`;

export const contact = {
  email,
  emailReady,
  instagram,
  instagramUrl: `https://www.instagram.com/${instagram}/`,
  instagramDm,
  city,
  // Zona horaria de la ciudad: se usa para el reloj "hora local".
  timeZone: "America/Mexico_City",
};

/* ── Marca ────────────────────────────────────────────────── */
export const brand = {
  name: "LÉAME",
  descriptor: "Creative Studio",
  tagline: "Every brand has a story",
  // Línea corta del pie, bajo el logo. PENDIENTE: que la dueña la confirme.
  // Lo que va entre *asteriscos* sale en cursiva rosa.
  slogan: "Read the brand.\n*Think LÉAME.*",
  // Texto del sello giratorio sobre el sobre del inicio (frases de su Instagram).
  stamp: "Ideas speak louder here · Think LÉAME ·",
};

/* ── Inicio (hero) ────────────────────────────────────────── */
export const hero = {
  // Las palabras entre *asteriscos* se muestran en cursiva.
  title:
    "Branding, marketing y contenido para marcas que quieren verse *como lo que son.*",
  subtitle:
    "Estudio creativo en Querétaro. Construimos la identidad, la estrategia y el contenido de tu marca, de la idea a la publicación.",
  primaryCta: "Pedir cotización",
  secondaryCta: "Ver servicios",
};

/* ── Textos de interfaz ───────────────────────────────────── */
export const ui = {
  skipLink: "Saltar al contenido",
  headerCta: "Cotizar",
  menuOpen: "Menú",
  menuClose: "Cerrar",
  menuTitle: "Navegación",
  heroMeta: "Branding · Marketing · Contenido",
  serviceIncludes: "Incluye",
  instagramLabel: "Instagram",
  studioLabel: "Estudio",
  backToTop: "Volver arriba",
  localTime: "Hora local", // lectores de pantalla: "Hora local en Querétaro: 14:32"
  footerNav: "Secciones",
  footerContact: "Contacto",
  emailLabel: "Correo",
};

/* ── Navegación ───────────────────────────────────────────── */
export const nav = [
  { label: "Servicios", href: "#servicios" },
  { label: "Propuestas", href: "#propuestas" },
  { label: "Proceso", href: "#proceso" },
  { label: "Conversemos", href: "#conversemos" },
  { label: "Contacto", href: "#contacto" },
];

/* ── Presentación en video ─────────────────────────────────
   Va justo después del inicio. El video vive en public/video/.
   Para cambiarlo, reemplaza leame-presentacion.mp4 (vertical 9:16) y su
   portada leame-presentacion.jpg con el mismo nombre.
   Hoy el video no tiene audio; si después le agregan música, hay que
   poner un botón de sonido (el video arranca en silencio). */
export const presentationSection = {
  label: "Presentación",
  title: "Así *contamos* historias.",
  intro:
    "LÉAME en 30 segundos: quiénes somos, lo que hacemos y cómo se ve nuestra marca en movimiento.",
  cta: "Ver más en Instagram",
  play: "Reproducir video",
  pause: "Pausar video",
  // Para lectores de pantalla: lo que se ve en el video.
  description:
    "Video de presentación sin audio. Aparece la palabra Hola; se escribe Somos LÉAME, Creative Studio, Querétaro. Una línea dibuja un sobre, se rompe el sello y sale una tarjeta con el logo y la frase de la marca. Luego: Cada marca tiene una historia. Contamos: Branding, Marketing, Social media, Content creation y Dirección creativa. Se muestran los conceptos AurorA y Mōra Matcha, que no son clientes. Cierra con el logo, Branding · Marketing · Contenido y Escríbenos @leame_creative.",
};

/* ── Servicios ────────────────────────────────────────────── */
export const servicesSection = {
  label: "Servicios",
  title: "Lo que hacemos por",
  // Debajo del título, en cursiva, estas palabras se turnan solas.
  // La primera es la que leen los lectores de pantalla y la que queda fija
  // con "reducir movimiento".
  rotating: ["tu marca", "tu negocio", "tu historia", "tu proyecto"],
  intro:
    "Cinco servicios que se pueden contratar por separado o juntos, con la misma mirada de principio a fin.",
  cta: "Cotizar",
};

export const services = [
  {
    title: "Branding",
    description:
      "La base visual de tu marca, pensada para que se reconozca y se use con coherencia.",
    includes: ["Logotipo", "Paleta de color", "Tipografía", "Lineamientos"],
  },
  {
    title: "Marketing",
    description:
      "Estrategia de comunicación: qué decir, a quién y por dónde, para que cada pieza tenga un propósito.",
    includes: ["Estrategia de comunicación"],
  },
  {
    title: "Social media",
    description:
      "Planeación y diseño de publicaciones con una línea gráfica que se reconoce en el feed.",
    includes: ["Planeación", "Diseño de publicaciones"],
  },
  {
    title: "Content creation",
    description:
      "Contenido propio que cuenta la historia de tu marca con una imagen cuidada.",
    includes: ["Fotografía de producto", "Piezas gráficas", "Textos"],
  },
  {
    title: "Dirección creativa",
    description:
      "Una sola mirada para toda la marca, para que cada punto de contacto hable el mismo idioma.",
    includes: ["Visión integral de marca"],
  },
];

/* ── Marquee ──────────────────────────────────────────────── */
export const marquee = [
  "Branding",
  "Marketing",
  "Social media",
  "Content creation",
  "Dirección creativa",
];

/* ── Propuestas (conceptos del estudio) ──────────────────────
   Marcas imaginadas por el estudio para mostrar su forma de trabajar.
   NO son clientes: el texto de la sección lo dice claro.
   Las imágenes viven en src/assets/propuestas/. Para cambiar una, reemplaza
   el archivo con el mismo nombre (mejor en alta calidad, mínimo 1000 px). */
export const proposalsSection = {
  label: "Propuestas",
  title: "Marcas que *imaginamos*",
  intro:
    "Conceptos creados por el estudio para mostrar cómo pensamos una marca de principio a fin: nombre, identidad, fotografía y contenido. No son clientes; son nuestra forma de trabajar, en vivo.",
};

export const proposals = [
  {
    image: "aurora",
    kind: "Concepto · Café",
    name: "AurorA",
    phrase: "Transcend your ritual.",
    text: "Identidad y cuadrícula de Instagram para una marca de café: tonos tostados, luz cálida y el café como ritual.",
    alt: "Tablero de AurorA en tonos café: el logotipo, la frase Transcend your ritual y nueve publicaciones con café, cafeteras y tazas.",
  },
  {
    image: "mora",
    kind: "Concepto · Matcha",
    name: "Mōra Matcha",
    phrase: "A new kind of matcha ritual.",
    text: "Identidad y contenido para una marca de matcha: verde ceremonial, tipografía editorial y piezas que mezclan producto y frases.",
    alt: "Tablero de Mōra Matcha en verdes y crema: el logotipo y nueve publicaciones con bebidas de matcha, postres y frases como Ceremonial grade matcha.",
  },
  {
    image: "leame-telefono",
    kind: "Campaña propia",
    name: "LÉAME",
    phrase: "Ideas speak louder here.",
    text: "La campaña de presentación del estudio: terciopelo vino, un teléfono descolgado y nuestras tarjetas regadas en el piso.",
    alt: "Auricular rosa vintage colgando frente a un sillón de terciopelo vino, con tarjetas de LÉAME en el piso y el texto Ideas speak louder here.",
  },
];

/* ── Cómo trabajamos ──────────────────────────────────────── */
export const processSection = {
  label: "Proceso",
  title: "Cómo *trabajamos*",
  intro:
    "Cuatro pasos, siempre en este orden. Así cada decisión de diseño tiene una razón detrás.",
};

export const process = [
  {
    pillar: "Ideas",
    title: "Escuchamos",
    text: "Conocemos tu marca, a tu público y lo que quieres lograr antes de diseñar nada.",
  },
  {
    pillar: "Strategy",
    title: "Estrategia",
    text: "Definimos el mensaje, el tono y el camino visual que va a seguir tu marca.",
  },
  {
    pillar: "Visuals",
    title: "Creación",
    text: "Diseñamos la identidad, el contenido y las piezas, y lo revisamos contigo.",
  },
  {
    pillar: "Impact",
    title: "Entrega",
    text: "Recibes los archivos finales y las guías para que tu marca se use bien desde el primer día.",
  },
];

/* ── Contacto (sección final) ─────────────────────────────── */
export const contactSection = {
  label: "Contacto",
  title: "Cuéntanos la *historia* de tu marca.",
  intro: emailReady
    ? "¿Prefieres escribir directo? Mándanos un correo o un DM en Instagram con lo que tienes en mente. El estudio te responde con una cotización a la medida de tu proyecto."
    : "¿Prefieres escribir directo? Mándanos un DM en Instagram con lo que tienes en mente. El estudio te responde con una cotización a la medida de tu proyecto.",
  cta: "Escribir por DM",
};

/* ── Conversemos (chat) ───────────────────────────────────── */
export const chatSection = {
  label: "Cotiza aquí",
  title: "Conversemos",
  script: "Ideas speak louder here.",
  // Texto para lectores de pantalla del auricular que cuelga en la sección.
  handset: "Descolgar el teléfono: empezar una cotización",
  intro:
    "Resuelve tus dudas rápidas aquí o arma el resumen de tu proyecto en cuatro preguntas. Al final lo mandas al estudio con un toque.",
  note: "Respuestas preparadas por el estudio. No es inteligencia artificial y no guarda tus datos.",
};

/**
 * Respuestas del chat.
 * · `label`: texto del botón de respuesta rápida (si es null, no aparece botón).
 * · `keywords`: palabras que activan la respuesta cuando alguien escribe.
 *   Escríbelas sin acentos y en minúsculas. Basta con el inicio de la palabra
 *   (por ejemplo "cotiz" encuentra "cotizar" y "cotización").
 * · Si un mensaje coincide con varias, gana la que tenga más coincidencias
 *   (las frases largas pesan más). Se toleran errores de dedo pequeños.
 *   En empate, gana la que va primero.
 * · `weight`: menos de 1 para respuestas de cortesía (hola, gracias), así
 *   cualquier pregunta real en el mismo mensaje gana.
 */
export type ChatReply = {
  text: string;
  list?: string[];
  links?: { label: string; href: string }[];
  /** Botón para empezar la cotización debajo de la respuesta. */
  quoteCta?: string;
};

export type ChatIntent = {
  id: string;
  label: string | null;
  keywords: string[];
  reply?: ChatReply;
  /** "quote" inicia el flujo de cotización */
  action?: "quote";
  weight?: number;
};

export const chat = {
  assistantName: "Asistente de LÉAME",
  status: "Respuestas preparadas",
  greeting:
    "Hola, soy el asistente de LÉAME. Puedo contarte qué hacemos, cómo trabajamos o ayudarte a armar una cotización. ¿Por dónde empezamos?",
  inputLabel: "Escribe tu mensaje",
  inputPlaceholder: "Escribe tu pregunta…",
  sendLabel: "Enviar",
  typingLabel: "LÉAME está escribiendo",

  intents: [
    {
      id: "cotizar",
      label: "Cotizar",
      keywords: [
        "cotiz",
        "precio",
        "costo",
        "cuesta",
        "cuanto cobran",
        "cuanto sale",
        "cuanto es",
        "cuanto me cobra",
        "presupuesto",
        "tarifa",
        "quiero contratar",
        "quiero empezar",
      ],
      action: "quote",
    },
    {
      id: "propuestas",
      label: null,
      keywords: [
        "portafolio",
        "portfolio",
        "ejemplo",
        "trabajos",
        "clientes",
        "proyectos anteriores",
        "referencias",
        "muestra",
        "propuesta",
        "aurora",
        "mora",
        "matcha",
      ],
      reply: {
        text: "En Propuestas puedes ver tres conceptos creados por el estudio: AurorA (café), Mōra Matcha y la campaña de LÉAME. No son clientes; muestran cómo pensamos una marca de principio a fin. En Instagram compartimos más.",
        links: [
          { label: "Ver propuestas", href: "#propuestas" },
          { label: `@${instagram}`, href: `https://www.instagram.com/${instagram}/` },
        ],
      },
    },
    {
      id: "robot",
      label: null,
      keywords: [
        "robot",
        "eres un bot",
        "es un bot",
        "chatbot",
        "humano",
        "eres una persona",
        "es una persona",
        "persona real",
        "con una persona",
        "con alguien",
        "inteligencia artificial",
        "chatgpt",
        "eres real",
        "automatico",
      ],
      reply: {
        text: `Soy un asistente automático con respuestas preparadas por el estudio (no es inteligencia artificial). Si quieres hablar con una persona, escríbele al estudio por DM a @${instagram}.`,
        links: [{ label: `DM a @${instagram}`, href: instagramDm }],
      },
    },
    {
      id: "web",
      label: null,
      keywords: [
        "pagina web",
        "paginas web",
        "sitio web",
        "web",
        "landing",
        "tienda en linea",
        "ecommerce",
        "app",
      ],
      reply: {
        text: "Hoy los servicios del estudio son branding, marketing, social media, content creation y dirección creativa. Si necesitas algo más, como una página web, menciónalo en tu cotización y el estudio te dice si puede ayudarte.",
        quoteCta: "Armar mi cotización",
      },
    },
    {
      id: "paquetes",
      label: null,
      keywords: [
        "paquete",
        "separado",
        "juntos",
        "combinar",
        "varios servicios",
        "todo incluido",
      ],
      reply: {
        text: "Los cinco servicios se pueden contratar por separado o juntos, con la misma mirada de principio a fin. Si quieres combinar varios, elige «Varios / aún no sé» en la cotización y el estudio te arma la propuesta.",
        quoteCta: "Armar mi cotización",
      },
    },
    {
      id: "distancia",
      label: null,
      keywords: [
        "otra ciudad",
        "otro estado",
        "en linea",
        "online",
        "remoto",
        "a distancia",
        "foraneo",
        "fuera de",
        "cdmx",
        "monterrey",
        "guadalajara",
      ],
      reply: {
        text: `El estudio está en ${city}. Si tu negocio está en otra ciudad, menciónalo en tu cotización o en el DM y el estudio te confirma cómo trabajarían.`,
        quoteCta: "Armar mi cotización",
      },
    },
    {
      id: "tiempos",
      label: "Tiempos",
      keywords: [
        "tiempo",
        "cuanto tarda",
        "tardan",
        "plazo",
        "fecha",
        "cuando",
        "dias",
        "semana",
        "urgente",
        "rapido",
      ],
      reply: {
        text: "Dependen del alcance de cada proyecto. El estudio confirma fechas junto con la cotización; si tienes una fecha límite, inclúyela ahí.",
        quoteCta: "Armar mi cotización",
      },
    },
    {
      id: "proceso",
      label: "Cómo trabajan",
      keywords: [
        "como trabajan",
        "proceso",
        "pasos",
        "metodo",
        "como funciona",
        "metodologia",
        "trabajan",
        "como le hacen",
        "revision",
        "cambios",
      ],
      reply: {
        text: "Trabajamos en cuatro pasos:",
        list: process.map((step, i) => `${i + 1}. ${step.title}: ${step.text}`),
        quoteCta: "Armar mi cotización",
      },
    },
    {
      id: "contacto",
      label: "Contacto",
      keywords: [
        "contacto",
        "correo",
        "mail",
        "email",
        "instagram",
        "insta",
        "dm",
        "ubicacion",
        "donde",
        "queretaro",
        "escribir",
      ],
      reply: emailReady
        ? {
            text: `Escríbenos a ${email} o mándanos DM en Instagram a @${instagram}. Estamos en ${city}.`,
            links: [
              { label: email, href: `mailto:${email}` },
              { label: `DM a @${instagram}`, href: instagramDm },
            ],
          }
        : {
            text: `Mándanos un DM en Instagram a @${instagram}. Estamos en ${city}.`,
            links: [{ label: `DM a @${instagram}`, href: instagramDm }],
          },
    },
    {
      id: "whatsapp",
      label: null,
      keywords: [
        "whatsapp",
        "whats",
        "telefono",
        "llamar",
        "llamada",
        "celular",
        "numero",
      ],
      reply: {
        text: `Por ahora el estudio atiende por mensaje directo en Instagram (@${instagram}): así te responde con todo por escrito. Si quieres, armamos aquí el resumen de tu proyecto y lo mandas con un toque.`,
        links: [{ label: `DM a @${instagram}`, href: instagramDm }],
      },
    },
    {
      id: "que-hacen",
      label: "¿Qué hacen?",
      keywords: [
        "que hacen",
        "quienes son",
        "que es leame",
        "a que se dedican",
        "leame",
        "estudio",
        "agencia",
      ],
      reply: {
        text: "LÉAME es un estudio creativo en Querétaro. Hacemos branding, marketing, social media, content creation y dirección creativa para que tu marca cuente su historia con una imagen cuidada.",
      },
    },
    {
      id: "servicios",
      label: "Servicios",
      keywords: [
        "servicio",
        "ofrecen",
        "branding",
        "marca",
        "marketing",
        "social",
        "redes",
        "contenido",
        "content",
        "foto",
        "logo",
        "direccion creativa",
        "diseno",
        "publicacion",
        "post",
        "video",
        "identidad",
        "estrategia",
      ],
      reply: {
        text: "Estos son nuestros cinco servicios:",
        list: services.map(
          (s) => `${s.title}: ${s.includes.join(", ").toLowerCase()}.`,
        ),
      },
    },
    {
      id: "saludo",
      label: null,
      keywords: [
        "hola",
        "buenas",
        "buen dia",
        "buenos dias",
        "buenas tardes",
        "hey",
        "que tal",
        "saludos",
      ],
      weight: 0.4,
      reply: {
        text: "¡Hola! Pregúntame por servicios, proceso, tiempos o contacto. Si ya tienes un proyecto en mente, te ayudo a armar la cotización.",
      },
    },
    {
      id: "gracias",
      label: null,
      keywords: ["gracias", "thank", "mil gracias", "perfecto", "genial", "ok"],
      weight: 0.4,
      reply: {
        text: "Con gusto. Aquí sigo si necesitas algo más.",
      },
    },
  ] satisfies ChatIntent[],

  fallback: {
    text: "Esa pregunta la responde mejor el estudio directamente. Si quieres, armamos un resumen de tu proyecto para que se lo envíes.",
    cta: "Armar mi cotización",
    // Si vuelve a no entender, ofrece el DM directo.
    again: `Mejor pregúntaselo directo al estudio por DM (@${instagram}); te responden ahí. También puedo ayudarte con servicios, proceso, tiempos o cotización.`,
    againLinks: [{ label: `DM a @${instagram}`, href: instagramDm }],
  },

  /** Al preguntar por un servicio en concreto ("¿qué incluye branding?"). */
  serviceDetail: (title: string) => `Cotizar ${title}`,

  /** Flujo guiado de cotización: 4 preguntas y un resumen final. */
  quote: {
    start:
      "Va. Son cuatro preguntas y al final lo mandas al estudio con un toque. Escribe «cancelar» si quieres salir.",
    startWithService: (service: string) =>
      `Perfecto, armemos tu cotización de ${service}. Son tres preguntas rápidas. Escribe «cancelar» si quieres salir.`,
    // Primero lo que se responde con un toque; el nombre al final.
    steps: [
      {
        key: "servicio",
        label: "Servicio",
        question: "¿Qué servicio te interesa?",
        options: [...services.map((s) => s.title), "Varios / aún no sé"],
      },
      {
        key: "negocio",
        label: "Negocio",
        question: "¿Cómo se llama tu negocio y a qué se dedica?",
      },
      {
        key: "objetivo",
        label: "Objetivo y fechas",
        question: "¿Qué quieres lograr y para cuándo te gustaría tenerlo?",
      },
      {
        key: "nombre",
        label: "Nombre",
        question: "Por último, ¿cómo te llamas?",
      },
    ],
    // "Pregunta 2 de 4", sobre cada pregunta.
    progress: (n: number, total: number) => `Pregunta ${n} de ${total}`,
    backLabel: "Corregir la anterior",
    // Si alguien escribe "cuánto cuesta un logo", la cotización arranca con
    // el servicio ya elegido. Palabras sin acentos y en minúsculas.
    serviceKeywords: {
      Branding: ["logo", "branding", "identidad", "imagen de marca"],
      Marketing: ["marketing", "estrategia"],
      "Social media": ["redes", "social", "publicacion", "post", "feed"],
      "Content creation": ["foto", "fotografia", "contenido", "video"],
      "Dirección creativa": ["direccion creativa"],
    } as Record<string, string[]>,
    // Si preguntan el precio, primero se dice por qué no hay precio fijo.
    priceKeywords: ["precio", "costo", "cuesta", "cuanto cobran", "cuanto sale", "cuanto es", "tarifa"],
    priceNote:
      "Cada proyecto se cotiza a la medida: el precio depende de lo que necesites. Si me respondes unas preguntas rápidas, el estudio te manda una cotización exacta.",
    // Respuesta demasiado corta ("a", "?"): se vuelve a pedir.
    tooShort: "¿Me cuentas un poco más? Con una frase basta.",
    // Hicieron una pregunta a media cotización: se responde y se retoma.
    resumeAfterQuestion: "Sigamos con tu cotización.",
    // Pregunta a media cotización que el chat no sabe responder.
    unknownInQuote:
      "Esa la responde el estudio directamente. Puedes mencionarla en tu cotización y te contestan junto con ella.",
    // "No quiero cotizar" a media cotización: se ofrece salir.
    declineKeywords: ["no quiero", "ya no", "no gracias", "no me interesa", "mejor no"],
    exitQuestion: "Sin problema. ¿Quieres salir de la cotización?",
    exitYes: "Sí, salir",
    // Botón bajo la explicación del precio.
    priceCta: (service?: string) =>
      service ? `Cotizar ${service}` : "Armar mi cotización",
    cancelLabel: "Cancelar",
    cancelKeywords: ["cancelar", "salir", "olvidalo", "detener"],
    cancelled: "Sin problema, lo dejamos aquí. ¿Te ayudo con algo más?",
    summaryIntro: "Listo. Este es el resumen de tu proyecto:",
    summaryHeader: "Hola, LÉAME. Me gustaría cotizar un proyecto.",
    copyLabel: "Copiar resumen",
    copiedLabel: "Resumen copiado",
    emailLabel: "Enviar por correo",
    dmLabel: "Enviar por DM",
    sendHint: emailReady
      ? "«Enviar por DM» copia el resumen y abre la conversación en Instagram: solo pégalo y envíalo. También puedes mandarlo por correo. Te responden con la cotización y las fechas."
      : "«Enviar por DM» copia el resumen y abre la conversación con el estudio en Instagram: solo pégalo y envíalo. Te responden con la cotización y las fechas.",
    restartLabel: "Empezar de nuevo",
    // Si alguien pide cotizar con una cotización a medias:
    restartQuestion: "Ya tienes una cotización en curso. ¿Empezamos de nuevo?",
    restartYes: "Sí, empezar de nuevo",
    restartNo: "Seguir donde iba",
    resumeText: "Perfecto, seguimos.",
    answerPlaceholder: "Escribe tu respuesta…",
    userQuoteMessage: (service?: string) =>
      service ? `Quiero cotizar ${service}` : "Quiero cotizar un proyecto",
  },
};
