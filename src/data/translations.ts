import type { Language } from "@/context/LanguageContext";
import {
  DISCIPLINE_STRIP,
  EXPERIENCES,
  FEATURED_PROJECTS,
  HERO_DATA,
  JOURNEY_STAGES,
  JOURNEY_STORY,
  MORE_PROJECTS,
  type ExperienceRole,
  type JourneyStage,
  type ProjectItem,
} from "@/data/portfolio";

export const UI_COPY = {
  en: {
    skipLink: "Skip to main content",
    opensNewTab: " (opens in a new tab)",
    nav: {
      primaryLabel: "Primary",
      homeLabel: "Azuany Mila, home",
      projects: "Projects",
      experience: "Experience",
      about: "About",
      connect: "Connect",
      switchToOther: "Cambiar a Español",
      switchToDark: "Switch to dark mode",
      switchToLight: "Switch to light mode",
    },
    hero: {
      eyebrow: "CS @ UDLAP June 2027 · 2× SWE Intern @ Apple",
      line1: "Building the puzzle,",
      line2: "one piece at a time.",
      intro:
        "Hello, I’m Azu! A driven Software Engineer focused on building human-centered systems.",
      cta: "Explore selected work",
      puzzleLocked: `${HERO_DATA.portraitAlt}. All four puzzle pieces connected. Activate to lift the corner piece.`,
      puzzleOpen: `${HERO_DATA.portraitAlt}. Three interior puzzle pieces connected with the fourth poised to fit. Activate to connect the final piece.`,
    },
    work: {
      heading: "Featured work",
      subtitle:
        "",
      moreProjects: "View more projects",
      defaultLinkLabel: "Explore project",
      morePageBack: "Back to featured work",
      morePageHeading: "More projects",
      morePageSubtitle:
        "Additional open-education and quantum-computing pieces from along the journey.",
    },
    experience: {
      heading: "Experience",
      prevPhoto: (company: string) => `Previous ${company} photograph`,
      nextPhoto: (company: string) => `Next ${company} photograph`,
      photoSelector: (company: string) => `${company} photo selector`,
      showPhoto: (index: number, total: number) =>
        `Show photo ${index} of ${total}`,
      livePhoto: (index: number, total: number, alt: string) =>
        `Photo ${index} of ${total}: ${alt}`,
      skillsLabel: "Skills and technologies I work with",
    },
    journey: {
      heading: "Hello there!",
      bioBeforeCity: "I’m originally from ",
      cityLabel: "Puebla, Mexico",
      bioAfterCity:
        " and I love turning complex systems into tools that feel human and accessible. Along the way I’ve been fortunate to build VoiceOver and SwiftUI developer experiences at Apple, study in Naples, and teach coding to 200+ kids back home.",
      bioParagraph2:
        "To me, joy comes when you figure out where a piece belongs. It’s never just about the final picture, it’s about the journey. Outside of code, you’ll usually find me working through a thousand-piece puzzle, building LEGO sets, or exploring somewhere new.",
      portraitAlt: JOURNEY_STORY.portraitAlt,
    },
    pueblaModal: {
      title: "Puebla, Mexico",
      closeLabel: "Close Puebla map",
      mapAlt:
        "Illustrated map of Mexico showing a small plane flying along a curved path and landing in Puebla in central-southeast Mexico.",
      mapTitle: "Map of Mexico with an animated plane landing in Puebla",
      caption: "Home — where I grew up and where this puzzle started.",
      replay: "Replay landing",
    },
    connectModal: {
      eyebrow: "Say hello",
      title: "Let’s connect.",
      closeLabel: "Close connect dialog",
      emailTitle: "Email",
      copyEmail: "Copy email address",
      copiedEmail: "Email copied",
      copiedAnnouncement: "Email address copied to clipboard.",
      formEyebrow: "Or send a quick note",
      nameLabel: "Name",
      namePlaceholder: "Your name",
      emailLabel: "Email",
      emailPlaceholder: "you@example.com",
      messageLabel: "Message",
      messagePlaceholder:
        "Tell me about an idea, an interesting puzzle, or just say hi...",
      draftHint: "Opens a pre-filled draft to azuany.mila@gmail.com.",
      draftReady: "Draft ready in your mail app — thank you!",
      send: "Send message",
      subjectPrefix: (name: string) =>
        name ? `Hello from ${name} via azuanymila.me` : "Hello via azuanymila.me",
      replyTo: "Reply to:",
    },
    footer: {
      eyebrow: "Open to what’s next",
      heading: "Let’s connect",
      subtitle:
        "Have an ambitious idea, an interesting puzzle, or just want to say hello?",
      linkedinLabel: "LinkedIn (opens in a new tab)",
      githubLabel: "GitHub (opens in a new tab)",
      blogLabel: "Blog (opens in a new tab)",
      emailLabel: "Send email to Azuany Mila",
      puzzleJoined: "Footer puzzle pieces connected. Tap to separate.",
      puzzleOpen: "Footer puzzle pieces poised apart. Hover or tap to connect.",
      credit: "Designed + engineered with intention",
      backToTop: "Back to top",
    },
  },
  es: {
    skipLink: "Saltar al contenido principal",
    opensNewTab: " (se abre en una nueva pestaña)",
    nav: {
      primaryLabel: "Navegación principal",
      homeLabel: "Azuany Mila, inicio",
      projects: "Proyectos",
      experience: "Experiencia",
      about: "Sobre mí",
      connect: "Conectar",
      switchToOther: "Switch to English",
      switchToDark: "Cambiar a modo oscuro",
      switchToLight: "Cambiar a modo claro",
    },
    hero: {
      eyebrow: "Ing. en Sistemas @ UDLAP Junio 2027 · 2× SWE Intern @ Apple",
      line1: "Armando el rompecabezas,",
      line2: "una pieza a la vez.",
      intro:
        "¡Hola, soy Azu! Ingeniera de software enfocada en crear sistemas centrados en las personas.",
      cta: "Explorar trabajo destacado",
      puzzleLocked:
        "Azuany Mila sonriendo bajo el logo de Apple en Cupertino. Las cuatro piezas del rompecabezas están conectadas. Activa para levantar la pieza de la esquina.",
      puzzleOpen:
        "Azuany Mila sonriendo bajo el logo de Apple en Cupertino. Tres piezas del rompecabezas están conectadas y la cuarta lista para encajar. Activa para conectar la última pieza.",
    },
    work: {
      heading: "Trabajo destacado",
      subtitle:
        "Pasa el cursor o selecciona un proyecto para encajar su pieza.",
      moreProjects: "Ver más proyectos",
      defaultLinkLabel: "Explorar proyecto",
      morePageBack: "Volver a trabajo destacado",
      morePageHeading: "Más proyectos",
      morePageSubtitle:
        "Otros proyectos de educación abierta y computación cuántica a lo largo del camino.",
    },
    experience: {
      heading: "Experiencia",
      prevPhoto: (company: string) => `Fotografía anterior de ${company}`,
      nextPhoto: (company: string) => `Siguiente fotografía de ${company}`,
      photoSelector: (company: string) => `Selector de fotos de ${company}`,
      showPhoto: (index: number, total: number) =>
        `Mostrar foto ${index} de ${total}`,
      livePhoto: (index: number, total: number, alt: string) =>
        `Foto ${index} de ${total}: ${alt}`,
      skillsLabel: "Habilidades y tecnologías con las que trabajo",
    },
    journey: {
      heading: "¡Hola!",
      bioBeforeCity: "Soy originaria de ",
      cityLabel: "Puebla, México",
      bioAfterCity:
        " y me encanta transformar sistemas complejos en herramientas humanas y accesibles. En este camino he tenido la fortuna de crear experiencias de VoiceOver y herramientas para desarrolladores en SwiftUI en Apple, estudiar en Nápoles y enseñar Swift a más de 200 niños en casa.",
      bioParagraph2:
        "Para mí, la alegría llega cuando descubres dónde encaja una pieza. Nunca se trata solo de la imagen final, sino del camino. Fuera del código, casi siempre me encontrarás armando un rompecabezas de mil piezas, construyendo sets de LEGO o explorando un lugar nuevo.",
      portraitAlt:
        "Retrato de Azuany Mila sonriendo al aire libre frente a piedras iluminadas por el sol y agua.",
    },
    pueblaModal: {
      title: "Puebla, México",
      closeLabel: "Cerrar mapa de Puebla",
      mapAlt:
        "Mapa ilustrado de México que muestra un pequeño avión volando por una ruta curva y aterrizando en Puebla, en el centro-sureste de México.",
      mapTitle: "Mapa de México con un avión animado aterrizando en Puebla",
      caption: "Hogar — donde crecí y donde comenzó este rompecabezas.",
      replay: "Repetir aterrizaje",
    },
    connectModal: {
      eyebrow: "Saluda",
      title: "Conectemos.",
      closeLabel: "Cerrar ventana de contacto",
      emailTitle: "Correo",
      copyEmail: "Copiar correo electrónico",
      copiedEmail: "Correo copiado",
      copiedAnnouncement: "Correo electrónico copiado al portapapeles.",
      formEyebrow: "O envía una nota rápida",
      nameLabel: "Nombre",
      namePlaceholder: "Tu nombre",
      emailLabel: "Correo",
      emailPlaceholder: "tu@ejemplo.com",
      messageLabel: "Mensaje",
      messagePlaceholder:
        "Cuéntame de una idea, un rompecabezas interesante o simplemente saluda...",
      draftHint: "Abre un borrador prellenado para azuany.mila@gmail.com.",
      draftReady: "¡Borrador listo en tu app de correo — gracias!",
      send: "Enviar mensaje",
      subjectPrefix: (name: string) =>
        name ? `Hola de ${name} desde azuanymila.me` : "Hola desde azuanymila.me",
      replyTo: "Responder a:",
    },
    footer: {
      eyebrow: "Abierta a lo que sigue",
      heading: "Conectemos",
      subtitle:
        "¿Tienes una idea ambiciosa, un rompecabezas interesante o solo quieres saludar?",
      linkedinLabel: "LinkedIn (se abre en una nueva pestaña)",
      githubLabel: "GitHub (se abre en una nueva pestaña)",
      blogLabel: "Blog (se abre en una nueva pestaña)",
      emailLabel: "Enviar correo a Azuany Mila",
      puzzleJoined:
        "Piezas del rompecabezas del pie de página conectadas. Toca para separar.",
      puzzleOpen:
        "Piezas del rompecabezas del pie de página separadas. Pasa el cursor o toca para conectar.",
      credit: "Diseñado + programado con intención",
      backToTop: "Volver arriba",
    },
  },
} as const;

const DISCIPLINE_ES = [
  "Accesibilidad",
  "Inteligencia artificial",
  "Sistemas embebidos",
  "Diseño centrado en las personas",
] as const;

const PROJECT_ES: Record<
  string,
  Partial<Pick<ProjectItem, "name" | "type" | "connection" | "linkLabel" | "imageAlt">>
> = {
  "cebada-ai": {
    type: "1er Lugar · IA Agrícola · FIRA 2026",
    connection:
      "1er lugar en el Reto AgroCebada FIRA 2026 con un estimador de rendimiento de cebada maltera (t/ha) por parcela en Hidalgo, Puebla y Tlaxcala mediante modelado espacial ponderado por distancia y municipio.",
    linkLabel: "Abrir app en vivo",
    imageAlt:
      "Interfaz principal de Cebada/AI con curvas topográficas y estimación de rendimiento por parcela en Hidalgo, Puebla y Tlaxcala.",
  },
  abacus: {
    name: "Ábaco Táctil Parlante",
    type: "Hardware HCI · ESP32",
    connection:
      "Cuentas impresas en 3D con imanes de neodimio de 1×2 mm sobre varillas con sensores Hall y retroalimentación de voz en tiempo real con ESP32.",
    imageAlt:
      "Diagrama esquemático minimalista de un ábaco táctil de cuatro columnas con cuentas en relieve deslizándose por varillas verticales.",
  },
  stomadida: {
    type: "App Store · iPadOS y visionOS",
    connection:
      "Simuladores interactivos en 3D para el cuidado de ostomías y guías clínicas multilingües validadas por especialistas internacionales de la salud (FAIS).",
    linkLabel: "Ver en App Store",
    imageAlt:
      "Emblema de la aplicación Stomadida para la guía de cuidado de ostomías en iPadOS y visionOS.",
  },
  colorscore: {
    type: "iOS · Visión con Core ML",
    connection:
      "Seguimiento de jugadores en el dispositivo con Core ML que superpone marcadores geométricos distintos por equipo y marcador en vivo de alto contraste.",
    linkLabel: "Explorar repositorio",
    imageAlt:
      "Ícono de la aplicación iOS ColorScore combinando formas de fútbol y accesibilidad visual de alto contraste.",
  },
  maia: {
    type: "1er Lugar Hackathon · IA Urbana",
    connection:
      "1er lugar en Mobility & AI Hackathon 2025 con un pipeline de IA que convierte reportes ciudadanos en diagnósticos accionables de rutas.",
    linkLabel: "Explorar repositorio",
    imageAlt:
      "Azuany Mila y su equipo de MAIA sonriendo en el escenario sosteniendo su premio de primer lugar.",
  },
  "pdf-remediator": {
    name: "Remediador de PDF Accesible",
    type: "iOS y macOS · Core ML Local",
    connection:
      "Aplicación privada y sin nube para iOS y macOS que reconstruye etiquetas semánticas de encabezados, figuras y orden de lectura completamente offline.",
    imageAlt:
      "Diagrama que muestra un PDF plano sin etiquetas transformándose en un documento etiquetado accesible para lectores de pantalla.",
  },
  "ai-image-coherence": {
    name: "Coherencia en Imágenes con IA",
    type: "Springer LNCS · Investigación Publicada",
    connection:
      "Primera autora del artículo en Springer LNCS (“Easy for Us, Complex for AI”) sobre métricas de realismo y coherencia estructural en VAEs, GANs y modelos de difusión.",
    linkLabel: "Leer artículo en Springer",
    imageAlt:
      "Primera página del artículo de investigación publicado en Springer LNCS por Azuany Mila-Cerón sobre coherencia en imágenes generadas por IA.",
  },
  "readme-blog": {
    type: "Next.js 15 · Blog Bilingüe en MDX",
    connection:
      "Blog personal de ingeniería y cuaderno de proyectos con bitácoras de construcción, decisiones de arquitectura y artículos de accesibilidad en inglés y español con resaltado Shiki y RSS estático.",
    linkLabel: "Leer el blog",
    imageAlt:
      "Esquema minimalista del blog de ingeniería bilingüe readme.azuanymila.me mostrando un artículo editorial y un bloque de código MDX.",
  },
  qcourse: {
    type: "Computación Cuántica · Classiq",
    connection:
      "Coautora de notebooks interactivos en Classiq y Jupyter que guían paso a paso por oráculos cuánticos y el algoritmo de búsqueda de Grover.",
    linkLabel: "Abrir notebooks",
    imageAlt:
      "Diagrama de circuito cuántico con tres líneas horizontales de cúbits pasando por compuertas lógicas y un bloque oráculo.",
  },
  oerwf: {
    name: "OERWF Funciones de Onda",
    type: "Educación Abierta · GeoGebra",
    connection:
      "Recurso educativo abierto y bilingüe con simulaciones interactivas en GeoGebra de partícula en una caja para explorar estados cuánticos visualmente.",
    linkLabel: "Abrir recurso interactivo",
    imageAlt:
      "Página principal del Recurso Educativo Abierto bilingüe de Funciones de Onda con simulaciones interactivas de física.",
  },
};

const EXPERIENCE_ES: Record<
  string,
  {
    role: string;
    date: string;
    summary: string;
    highlights: readonly string[];
    photoAlts?: readonly string[];
  }
> = {
  "apple-2026": {
    role: "Intern de Ingeniería de Software — Accesibilidad en Media Platforms",
    date: "Mayo 2026 — Agosto 2026",
    summary:
      "Diseñé de extremo a extremo una experiencia multimedia para VoiceOver en el equipo de Media Platforms Accessibility, combinando rigor en Swift y Objective-C con ritmo de audio centrado en las personas.",
    highlights: [
      "Arquitecté una función multimedia de VoiceOver a nivel de plataforma y redacté su modelo de interacción no visual y especificaciones de ingeniería.",
      "Desarrollé un pipeline multimodal con LLM en Swift con prompting estructurado y medidas de seguridad.",
      "Reduje la latencia del pipeline en un 30% al crear un banco de pruebas personalizado para optimizar parámetros.",
    ],
    photoAlts: [
      "Los icónicos arcos arcoíris en el patio soleado de Apple Park en Cupertino.",
      "Azuany Mila sonriendo al aire libre en Apple Park durante el verano 2026.",
    ],
  },
  "jr-developers-academy": {
    role: "Instructora y Coordinadora de Alcance Comunitario",
    date: "Agosto 2025 — Presente",
    summary:
      "Dirijo clases prácticas de pensamiento computacional y Swift Playgrounds en mi ciudad para que niñas y niños descubran desde temprano que crear tecnología también les pertenece.",
    highlights: [
      "Diseñé e impartí un plan de estudios introductorio de programación para más de 200 estudiantes de primaria (4.º a 6.º grado, 9–12 años) en Puebla.",
      "Acompañé a estudiantes en Swift, transformando lógica abstracta en rompecabezas divertidos mientras creaban sus primeras apps.",
    ],
    photoAlts: [
      "Azuany Mila enseñando conceptos de programación en Swift frente al pizarrón en un salón de Puebla.",
      "Estudiantes de primaria en Puebla colaborando en ejercicios prácticos de programación.",
      "Estudiantes probando juntos actividades de Swift Playgrounds.",
    ],
  },
  "apple-2025": {
    role: "Intern de Ingeniería de Software — Xcode Previews",
    date: "Junio 2025 — Agosto 2025",
    summary:
      "Desarrollé herramientas internas de SwiftUI en el equipo de Swift Platform Experience / Xcode Previews para hacer que los mensajes de error fueran más claros y rápidos de resolver.",
    highlights: [
      "Extendí herramientas internas de SwiftUI dentro de Xcode Previews para agilizar la iteración en vivo de interfaces.",
      "Resolví casos límite en la visualización de errores de código para mantener diagnósticos consistentes y confiables.",
      "Integré sugerencias contextuales con LLM para reducir la carga cognitiva al depurar jerarquías complejas de vistas.",
    ],
    photoAlts: [
      "Azuany Mila posando dentro de Apple Park en Cupertino.",
      "Un grupo de patos caminando por los jardines de Apple Park.",
    ],
  },
  "developer-academy-unina": {
    role: "Estudiante: Desarrolladora iOS y visionOS",
    date: "Septiembre 2024 — Junio 2025",
    summary:
      "Nueve meses de Challenge-Based Learning en Nápoles diseñando, investigando y publicando apps nativas del ecosistema Apple junto a creadores internacionales.",
    highlights: [
      "Diseñé y desarrollé software nativo para iOS, iPadOS y visionOS uniendo ingeniería, diseño de interfaz e investigación de campo.",
      "Co-creé Stomadida en la App Store en colaboración con especialistas internacionales de la salud (FAIS).",
      "Colaboré entre disciplinas, idiomas y culturas mediante sprints rápidos de prototipado.",
    ],
    photoAlts: [
      "Azuany Mila junto a compañeros desarrolladores mexicanos sonriendo con la bandera de México en la Apple Developer Academy en Nápoles.",
      "Foto estilo polaroid de Azuany Mila y su equipo en la Apple Developer Academy en Nápoles.",
    ],
  },
  "abat-northamerica": {
    role: "Intern de Inteligencia Artificial",
    date: "Enero 2024 — Agosto 2024",
    summary:
      "Entrené y desplegué modelos de visión por computadora en dispositivos embebidos para automatizar procesos industriales de inspección y almacén.",
    highlights: [
      "Reduje costos operativos internos en un 30% desplegando pipelines optimizados de ML en Jetson Nano y Raspberry Pi.",
      "Entrené modelos YOLOv5, YOLOv8 y MMDetection para conteo automático de tarimas e inspección de daños.",
      "Implementé un flujo de reconocimiento con OpenCV y TensorFlow que automatizó el registro de asistencia.",
    ],
    photoAlts: ["Logotipo tipográfico de abat Northamerica."],
  },
  "udlap-honors": {
    role: "Ing. en Sistemas Computacionales — Programa de Honores",
    date: "Agosto 2022 — Junio 2027",
    summary:
      "Estudio Ingeniería en Sistemas Computacionales con promedio 10.0 / 10.0 en el Programa de Honores de la UDLAP mientras publico investigación en IA y mentorizo a estudiantes en México.",
    highlights: [
      "Promedio de 10.0 / 10.0 en el Programa de Honores (top 15% de la universidad) en algoritmos, arquitecturas, sistemas operativos y ecuaciones diferenciales.",
      "Tesorera de la Mesa Directiva de Ingeniería en Sistemas Computacionales 2023–2024.",
      "Imparto charlas universitarias para desmitificar entrevistas técnicas globales y animar a más estudiantes a postularse.",
    ],
    photoAlts: [
      "Azuany Mila junto a compañeros líderes estudiantiles de la mesa directiva de Ingeniería en Sistemas de la UDLAP.",
      "Azuany Mila y sus compañeros de la UDLAP sonriendo durante un hackathon de ingeniería.",
    ],
  },
};

const JOURNEY_ES: Record<
  string,
  Pick<JourneyStage, "verb" | "title" | "imageAlt">
> = {
  "01": {
    verb: "ROMPECABEZAS",
    title: "Me encanta armar rompecabezas.",
    imageAlt:
      "Rompecabezas armado de portadas clásicas de cómics de Star Wars extendido sobre una mesa.",
  },
  "02": {
    verb: "LEGO",
    title: "Amo construir cosas.",
    imageAlt:
      "Figura de Eevee armada con piezas de LEGO junto a otros modelos en una repisa.",
  },
  "03": {
    verb: "VIAJAR",
    title: "Quiero conocer el mundo.",
    imageAlt:
      "Azuany Mila sonriendo en la cima rocosa de una montaña con picos alpinos y un lago azul al fondo.",
  },
};

export function getDisciplines(lang: Language) {
  return lang === "es" ? DISCIPLINE_ES : DISCIPLINE_STRIP;
}

export function getFeaturedProjects(lang: Language): readonly ProjectItem[] {
  if (lang === "en") return FEATURED_PROJECTS;
  return FEATURED_PROJECTS.map((p) => ({
    ...p,
    ...(PROJECT_ES[p.id] ?? {}),
  }));
}

export function getMoreProjects(lang: Language): readonly ProjectItem[] {
  if (lang === "en") return MORE_PROJECTS;
  return MORE_PROJECTS.map((p) => ({
    ...p,
    ...(PROJECT_ES[p.id] ?? {}),
  }));
}

export function getExperiences(lang: Language): readonly ExperienceRole[] {
  if (lang === "en") return EXPERIENCES;
  return EXPERIENCES.map((role) => {
    const tr = EXPERIENCE_ES[role.id];
    if (!tr) return role;
    return {
      ...role,
      role: tr.role,
      date: tr.date,
      summary: tr.summary,
      highlights: tr.highlights,
      photos: role.photos.map((photo, idx) => ({
        ...photo,
        alt: tr.photoAlts?.[idx] ?? photo.alt,
      })),
    };
  });
}

export function getJourneyStages(lang: Language): readonly JourneyStage[] {
  if (lang === "en") return JOURNEY_STAGES;
  return JOURNEY_STAGES.map((stage) => ({
    ...stage,
    ...(JOURNEY_ES[stage.step] ?? {}),
  }));
}
