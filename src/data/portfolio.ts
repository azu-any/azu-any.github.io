export type DisciplineId = "accessibility" | "ai" | "systems" | "education";

export interface PuzzleQuadrant {
  id: DisciplineId;
  pieceLabel: string;
  title: string;
  note: string;
  accent: "teal" | "lilac" | "seafoam" | "ink";
}

export interface ProjectItem {
  id: string;
  number: string;
  name: string;
  category: DisciplineId;
  type: string;
  tags: readonly string[];
  missingPiece: string;
  connection: string;
  link?: string;
  linkLabel?: string;
  image?: string;
  imageAlt?: string;
  imagePosition?: string;
  secondaryImage?: string;
  secondaryImageAlt?: string;
  diagram?: "abacus" | "pdf-tree" | "quantum" | "readme";
  quadSlot: "tl" | "tr" | "bl" | "br";
}

export interface ExperiencePhoto {
  src: string;
  alt: string;
  caption: string;
  position?: string;
}

export interface ExperienceRole {
  id: string;
  company: string;
  location: string;
  year: string;
  role: string;
  date: string;
  pieceLearned: string;
  summary: string;
  highlights: readonly string[];
  photos: readonly ExperiencePhoto[];
  surfaceTint: "card" | "lilac" | "seafoam";
}

export interface JourneyStage {
  step: string;
  verb: string;
  title: string;
  image: string;
  imageAlt?: string;
  reflection: string;
}

export const SITE_META = {
  brand: "AZUANY MILA",
  shortMark: "az.",
  domain: "azuanymila.me",
  url: "https://azuanymila.me",
  email: "azuany.mila@gmail.com",
  github: "https://github.com/azu-any",
  linkedin: "https://www.linkedin.com/in/azuany-mila/",
  readmeBlog: "https://readme.azuanymila.me",
  title: "Azuany Mila — Software Engineer · Connecting the Pieces",
  description:
    "Personal portfolio of Azuany Mila — Computer Systems Engineering honors student at UDLAP and 2× Software Engineer Intern at Apple crafting accessible, human-centered systems.",
} as const;

export const HERO_DATA = {
  headline: "Building the puzzle, one piece at a time.",
  philosophyQuote:
    "I find joy when I figure out where a piece should go, because it’s not about the end—it’s about the journey.",
  intro:
    "Hola, I’m Azu. From Puebla, Mexico to two summers engineering accessibility and developer tools at Apple, I build human-centered software and tactile hardware by listening closely for the missing piece.",
  credentials: [
    "CS Honors @ UDLAP · GPA 10.0",
    "2× SWE Intern @ Apple (Accessibility & Xcode Previews)",
    "Puebla, MX · Cupertino, CA",
  ],
  portraitSrc: "/images/portraits/hero.webp",
  portraitAlt: "Azuany Mila smiling beneath the Apple logo in Cupertino",
} as const;

export const HERO_QUADRANTS: readonly PuzzleQuadrant[] = [
  {
    id: "accessibility",
    pieceLabel: "Piece 01",
    title: "Accessibility",
    note: "VoiceOver pipelines, tactile math hardware, and screen-reader-first craft.",
    accent: "teal",
  },
  {
    id: "ai",
    pieceLabel: "Piece 02",
    title: "Artificial Intelligence",
    note: "Multimodal LLM guardrails, on-device Core ML vision, and image-coherence research.",
    accent: "lilac",
  },
  {
    id: "systems",
    pieceLabel: "Piece 03",
    title: "Embedded & Native",
    note: "Swift, Objective-C, visionOS, ESP32 sensors, and Jetson edge deployment.",
    accent: "seafoam",
  },
  {
    id: "education",
    pieceLabel: "Piece 04",
    title: "Community & Learning",
    note: "Teaching 200+ kids Swift in Puebla and opening doors for peers across Mexico.",
    accent: "ink",
  },
] as const;

export const DISCIPLINE_STRIP = [
  "Accessibility",
  "Artificial intelligence",
  "Embedded systems",
  "Human-centered craft",
] as const;

export const FEATURED_PROJECTS: readonly ProjectItem[] = [
  {
    id: "cebada-ai",
    number: "01",
    name: "Cebada/AI",
    category: "ai",
    type: "1st Place · AgriTech AI · FIRA 2026",
    tags: ["1st Place", "Spatial ML", "TypeScript", "AgriTech", "FIRA 2026"],
    missingPiece:
      "Malting barley growers and agricultural lenders lack transparent, parcel-level yield estimates with honest confidence intervals.",
    connection:
      "Won 1st Place at Reto AgroCebada FIRA 2026 with a parcel-level malting barley yield estimator (t/ha) across Hidalgo, Puebla, and Tlaxcala using distance- and municipality-weighted spatial modeling.",
    link: "https://cebada.app",
    linkLabel: "Launch live app",
    image: "/images/projects/cebada/hero.webp",
    imageAlt:
      "Cebada/AI web app hero interface showing topographic map contours and parcel yield estimation across Hidalgo, Puebla, and Tlaxcala.",
    secondaryImage: "/images/projects/cebada/model.webp",
    secondaryImageAlt:
      "Cebada/AI spatial model visualization showing isometric parcel weighting layers by distance and municipality.",
    imagePosition: "center center",
    quadSlot: "tl",
  },
  {
    id: "abacus",
    number: "02",
    name: "Speakable Tactile Abacus",
    category: "accessibility",
    type: "Hardware HCI · ESP32",
    tags: ["ESP32", "Hall Sensors", "3D Printing", "Accessible Math"],
    missingPiece:
      "Flat glass touchscreens lack localized tactile edges, limiting blind middle-school students learning spatial arithmetic.",
    connection:
      "3D-printed custom beads housing 1×2 mm neodymium magnets over Hall-effect sensor rods with real-time spoken ESP32 feedback.",
    diagram: "abacus",
    imageAlt:
      "Minimalist schematic diagram of a four-column tactile abacus with raised teal and ivory beads sliding along vertical rods.",
    secondaryImage: "/images/projects/abacus/abacus.webp",
    secondaryImageAlt:
      "A tactile abacus with 3D printed beads on vertical rods, built with Hall sensors.",
    imagePosition: "center center",
    quadSlot: "tl",
  },
  {
    id: "stomadida",
    number: "02",
    name: "Stomadida",
    category: "systems",
    type: "App Store · iPadOS & visionOS",
    tags: ["Swift", "visionOS", "iPadOS", "3D Healthcare"],
    missingPiece:
      "Patients adapting to life with an ostomy often leave the hospital with dense clinical pamphlets instead of calm, hands-on practice.",
    connection:
      "Shipped interactive 3D ostomy care simulators and multilingual clinical guidance validated by international healthcare specialists (FAIS).",
    link: "https://apps.apple.com/us/app/stomadida-stoma-care-guide/id6746772397",
    linkLabel: "View on App Store",
    image: "/images/projects/stomadida/logo.webp",
    imageAlt:
      "Stomadida app logo emblem for the iPadOS and visionOS ostomy care guide.",
    secondaryImage: "/images/projects/stomadida/vision.webp",
    secondaryImageAlt:
      "Stomadida spatial 3D ostomy care simulator running on Apple Vision Pro.",
    imagePosition: "center 35%",
    quadSlot: "tr",
  },
  {
    id: "colorscore",
    number: "03",
    name: "ColorScore",
    category: "accessibility",
    type: "iOS · Core ML Vision",
    tags: ["Swift", "Core ML", "Computer Vision", "iOS"],
    missingPiece:
      "Fast-moving soccer broadcasts rely on red-green kit contrasts that blur together for color-blind fans following live play.",
    connection:
      "On-device Core ML player tracking that overlays distinct geometric team markers and high-contrast live score telemetry in real time.",
    link: "https://github.com/azu-any/AppAccesibilidad.git",
    linkLabel: "Explore repository",
    image: "/images/projects/colorscore/logo.webp",
    imageAlt:
      "ColorScore iOS app logo combining high-contrast soccer and color-accessibility marks.",
    secondaryImage: "/images/projects/colorscore/detection.webp",
    secondaryImageAlt:
      "ColorScore Core ML vision model detecting and labeling soccer players on a live pitch.",
    imagePosition: "center center",
    quadSlot: "bl",
  },
  {
    id: "maia",
    number: "04",
    name: "MAIA: Mobility AI",
    category: "ai",
    type: "1st Place Hackathon · Urban AI",
    tags: ["React", "AI Analytics", "Civic Tech", "1st Place"],
    missingPiece:
      "City transit agencies miss daily commuter bottlenecks buried across thousands of unstructured citizen messages.",
    connection:
      "Won 1st Place at Mobility & AI Hackathon 2025 with an AI triage pipeline that turns social commuter reports into actionable route diagnostics.",
    link: "https://github.com/JorgeVenegas/zepedapp.git",
    linkLabel: "Explore repository",
    image: "/images/projects/maia/win.webp",
    imageAlt:
      "Azuany Mila and her MAIA teammates smiling on stage while holding their 1st Place Mobility and AI Hackathon prize.",
    secondaryImage: "/images/projects/maia/maia.webp",
    secondaryImageAlt: "MAIA Mobility AI project brand mark.",
    imagePosition: "center 30%",
    quadSlot: "br",
  },
  {
    id: "pdf-remediator",
    number: "05",
    name: "Accessible PDF Remediator",
    category: "accessibility",
    type: "iOS & macOS · Local Core ML",
    tags: ["Swift", "Core ML", "Offline OCR", "Tagged PDF"],
    missingPiece:
      "Visual presentation slides exported as flat PDFs trap crucial lecture diagrams and reading order away from screen readers.",
    connection:
      "Engineered a privacy-first, zero-cloud iOS and macOS app that reconstructs semantic heading, figure, and reading-order tags offline.",
    diagram: "pdf-tree",
    imageAlt:
      "Diagram showing an untagged flat PDF document transforming into a structured, screen-reader-accessible tagged document.",
    secondaryImage: "/images/projects/pdf/reading-order-layer.webp",
    secondaryImageAlt:
      "A visual diagram illustrating the hierarchical structure of a tagged PDF document, showing the reading order of elements.",
    imagePosition: "center center",
    quadSlot: "tl",
  },
  {
    id: "ai-image-coherence",
    number: "06",
    name: "AI Image Coherence",
    category: "ai",
    type: "Springer LNCS · Published Research",
    tags: ["Springer Paper", "Python", "Generative AI", "UDLAP Honors"],
    missingPiece:
      "Common image-quality scores reward sharp textures while missing anatomical and physical contradictions humans notice immediately.",
    connection:
      "First-author Springer LNCS paper (“Easy for Us, Complex for AI”) surveying realism and structural coherence metrics across VAEs, GANs, and diffusion models.",
    link: "https://link.springer.com/chapter/10.1007/978-3-031-75540-8_15",
    linkLabel: "Read Springer paper",
    image: "/images/projects/research/micai-paper.webp",
    imageAlt:
      "First page of Azuany Mila-Ceron's published Springer LNCS research paper, Easy for Us, Complex for AI.",
    secondaryImage: "/images/projects/research/micai-sample.webp",
    secondaryImageAlt:
      "Sample comparison image evaluated in the AI image coherence research study.",
    imagePosition: "center top",
    quadSlot: "tr",
  },
  {
    id: "readme-blog",
    number: "08",
    name: "readme.azuanymila.me",
    category: "education",
    type: "Next.js 15 · Bilingual MDX Blog",
    tags: ["Next.js", "MDX", "TypeScript", "Shiki", "Cloudflare Workers"],
    missingPiece:
      "Project stories and architectural trade-offs often get lost in private notes instead of helping other builders learn from the journey.",
    connection:
      "Personal engineering blog and project notebook sharing build logs, architectural trade-offs, and accessibility write-ups in English and Spanish with Shiki highlighting and static RSS.",
    link: "https://readme.azuanymila.me",
    linkLabel: "Read the blog",
    diagram: "readme",
    imageAlt:
      "Minimalist schematic of the readme.azuanymila.me bilingual engineering blog showing an editorial article layout and MDX code block.",
    quadSlot: "bl",
  },
] as const;

export const MORE_PROJECTS: readonly ProjectItem[] = [
  {
    id: "qcourse",
    number: "07",
    name: "QCourse 551-1",
    category: "education",
    type: "Quantum Computing · Classiq",
    tags: ["Quantum", "Grover's Algorithm", "Jupyter", "Classiq"],
    missingPiece:
      "Quantum computing introductions often leap straight into dense matrix algebra before learners feel how amplitude amplification works.",
    connection:
      "Co-authored interactive Classiq and Jupyter notebooks guiding students step-by-step through quantum oracles and Grover’s search algorithm.",
    link: "https://gitlab.com/alvarorgomez/introduction-to-quantum-computing-with-classiq/-/tree/72d0429a227c5666f5fa95bd04373479c0edf121/",
    linkLabel: "Open notebooks",
    diagram: "quantum",
    imageAlt:
      "Quantum circuit diagram with three horizontal qubit lines passing through logic gates and an oracle block.",
    quadSlot: "bl",
  },
  {
    id: "oerwf",
    number: "08",
    name: "OERWF Wave Functions",
    category: "education",
    type: "Open Education · GeoGebra",
    tags: ["Physics OER", "GeoGebra", "Bilingual", "Creative Commons"],
    missingPiece:
      "High-school physics students frequently encounter wave functions as static blackboard equations disconnected from spatial intuition.",
    connection:
      "Built a bilingual open educational resource with interactive GeoGebra particle-in-a-box simulations so students can manipulate quantum states visually.",
    link: "https://azuanymila.me/reafo/home.html",
    linkLabel: "Launch interactive OER",
    image: "/images/projects/other/oerwf.webp",
    imageAlt:
      "Homepage of the bilingual Open Educational Resource for Wave Functions featuring interactive physics simulations.",
    imagePosition: "left top",
    quadSlot: "br",
  },
] as const;

export const PROJECTS: readonly ProjectItem[] = [
  ...FEATURED_PROJECTS,
  ...MORE_PROJECTS,
];

export const EXPERIENCES: readonly ExperienceRole[] = [
  {
    id: "apple-2026",
    company: "APPLE",
    location: "Cupertino, CA",
    year: "2026",
    role: "Software Engineer Intern — Media Platforms Accessibility",
    date: "May 2026 — August 2026",
    pieceLearned: "How rigorous backend engineering turns multimodal AI into effortless non-visual control.",
    summary:
      "Architected an end-to-end VoiceOver media experience on the Media Platforms Accessibility team, pairing Swift and Objective-C systems rigor with human-centered audio pacing.",
    highlights: [
      "Architected a platform-wide VoiceOver media feature and authored its non-visual interaction model and engineering handoff specs.",
      "Engineered a Swift multimodal LLM pipeline with structured prompting and safety guardrails.",
      "Cut pipeline latency by 30% by building a custom parameter-optimization benchmarking harness.",
    ],
    photos: [
      {
        src: "/images/work/apple/rainbow.webp",
        alt: "The colorful rainbow stage arches inside the sunlit courtyard at Apple Park in Cupertino.",
        caption: "Mornings at Apple Park in Cupertino",
        position: "center center",
      },
      {
        src: "/images/work/apple/summer.webp",
        alt: "Azuany Mila smiling outdoors at Apple Park during Summer 2026.",
        caption: "Summer 2026 in Cupertino with the Media Platforms Accessibility team",
        position: "center 22%",
      },
    ],
    surfaceTint: "card",
  },
  {
    id: "jr-developers-academy",
    company: "JR. DEVELOPERS ACADEMY",
    location: "Puebla, MX",
    year: "2025–Now",
    role: "Instructor & Community Outreach Program Manager",
    date: "August 2025 — Present",
    pieceLearned: "A puzzle isn’t finished until you pass the pieces back to the community behind you.",
    summary:
      "Leading hands-on computational thinking and Swift Playgrounds classrooms in my hometown so kids see early on that building technology belongs to them.",
    highlights: [
      "Designed and taught a beginner-friendly programming curriculum for 200+ elementary students (4th–6th grade, ages 9–12) in Puebla.",
      "Mentored students in Swift, breaking abstract logic into playful classroom puzzles as they built their first working apps.",
    ],
    photos: [
      {
        src: "/images/education/outreach/class.webp",
        alt: "Azuany teaching Swift variables at a classroom whiteboard beside colorful foam puzzle mats on the wall",
        caption: "Teaching Swift fundamentals to 4th–6th graders in Puebla",
        position: "center center",
      },
      {
        src: "/images/education/outreach/kids.webp",
        alt: "Elementary students collaborating on coding exercises in Puebla",
        caption: "200+ students learning computational thinking hands-on",
        position: "center center",
      },
      {
        src: "/images/education/outreach/playground.webp",
        alt: "Students testing Swift Playgrounds activities together",
        caption: "Guiding students from first commands to their first app",
        position: "center center",
      },
    ],
    surfaceTint: "lilac",
  },
  {
    id: "apple-2025",
    company: "APPLE",
    location: "Cupertino, CA",
    year: "2025",
    role: "Software Engineer Intern — Xcode Previews",
    date: "June 2025 — August 2025",
    pieceLearned: "Walking into the room I nearly talked myself out of applying to—and discovering I belonged.",
    summary:
      "Built internal SwiftUI developer tooling on the Swift Platform Experience / Xcode Previews team to make error feedback clearer and faster to act on.",
    highlights: [
      "Extended internal SwiftUI developer tools inside Xcode Previews to streamline live UI iteration.",
      "Resolved user code error-display edge cases so diagnostics stayed consistent and trustworthy during development.",
      "Integrated LLM-powered contextual insights to trim cognitive load when debugging complex view hierarchies.",
    ],
    photos: [
      {
        src: "/images/work/apple/azuany.webp",
        alt: "Azuany Mila posing inside Apple Park.",
        caption: "Summer 2025 on the Xcode Previews team at Apple Park",
        position: "center center",
      },
      {
        src: "/images/work/apple/ducks.webp",
        alt: "A group of ducks walking at Apple Park.",
        caption: "Ducks at Apple Park",
        position: "center center",
      },
    ],
    surfaceTint: "seafoam",
  },
  {
    id: "developer-academy-unina",
    company: "APPLE DEVELOPER ACADEMY",
    location: "Naples, Italy",
    year: "2024–25",
    role: "Student: iOS & visionOS Developer",
    date: "September 2024 — June 2025",
    pieceLearned: "Great interfaces start by listening to nurses, patients, and teammates across cultures before writing code.",
    summary:
      "Nine months of Challenge-Based Learning in Naples designing, researching, and shipping native Apple-ecosystem apps alongside international builders.",
    highlights: [
      "Crafted and shipped native iOS, iPadOS, and visionOS software uniting engineering, human interface design, and field research.",
      "Co-created Stomadida on the App Store in collaboration with international healthcare professionals (FAIS).",
      "Collaborated across disciplines, languages, and cultures through rapid prototyping sprints.",
    ],
    photos: [
      {
        src: "/images/education/apple-academy/mexicans.webp",
        alt: "Azuany and fellow Mexican developers smiling together at the Apple Developer Academy in Naples",
        caption: "Representing Mexico at the Apple Developer Academy in Naples",
        position: "center 30%",
      },
      {
        src: "/images/education/apple-academy/team.webp",
        alt: "A polaroid photo of a team in the Apple Developer Academy in Naples",
        caption: "Cross-cultural collaboration that shaped how I build for people",
        position: "center center",
      },
    ],
    surfaceTint: "card",
  },
  {
    id: "abat-northamerica",
    company: "ABAT NORTHAMERICA",
    location: "Puebla, MX",
    year: "2024",
    role: "Artificial Intelligence Intern",
    date: "January 2024 — August 2024",
    pieceLearned: "Models only matter when they survive noisy factory floors and tiny edge hardware.",
    summary:
      "Trained and deployed computer-vision models onto embedded edge devices to automate industrial inspection and warehouse workflows.",
    highlights: [
      "Cut internal operational costs by 30% by deploying optimized ML pipelines on Jetson Nano and Raspberry Pi hardware.",
      "Trained YOLOv5, YOLOv8, and MMDetection object-recognition models for automated pallet counting and damage inspection.",
      "Implemented an OpenCV and TensorFlow recognition workflow that automated attendance tracking.",
    ],
    photos: [
      {
        src: "/images/work/abat/logo.webp",
        alt: "abat Northamerica company wordmark logo.",
        caption: "AI engineering internship at abat Northamerica",
        position: "center center",
      },
    ],
    surfaceTint: "lilac",
  },
  {
    id: "udlap-honors",
    company: "UDLAP",
    location: "Puebla, MX",
    year: "2022–27",
    role: "B.S. Computer Systems Engineering — Honors",
    date: "August 2022 — June 2027",
    pieceLearned: "Strong mathematical and systems foundations make unconventional ideas buildable.",
    summary:
      "Studying Computer Systems Engineering with a 10.0 / 10.0 GPA in the UDLAP Honors Program while publishing AI research and mentoring peers across Mexico.",
    highlights: [
      "Maintained a 10.0 / 10.0 GPA in the Honors Program (top 15% of the university) across algorithms, architectures, operating systems, and differential equations.",
      "Performed as Treasurer of the Computer Systems Engineering board 2023-2024.",
      "Lead university talks demystifying global engineering interviews so fewer students talk themselves out of applying.",
    ],
    photos: [
      {
        src: "/images/education/udlap/mesa.webp",
        alt: "Student engineering leadership board and peers at UDLAP",
        caption: "Building community and demystifying technical interviews on campus",
        position: "center 28%",
      },
      {
        src: "/images/education/udlap/hackathon.webp",
        alt: "Azuany and UDLAP teammates smiling at an engineering hackathon",
        caption: "Hackathons and late-night systems problem-solving in Puebla",
        position: "left center",
      },
    ],
    surfaceTint: "seafoam",
  },
] as const;

export const JOURNEY_STORY = {
  heading: "Not the final picture, but the click when a piece finds home.",
  portraitSrc: "/images/portraits/about.webp",
  portraitAlt:
    "Portrait of Azuany Mila smiling outdoors in front of sunlit stones and water.",
  paragraphs: [
    "Growing up in Puebla, I nearly talked myself out of applying to places like Apple before anyone even had the chance to say no. I convinced myself that rooms like that weren’t built for someone like me. Walking into that interview and realizing I belonged changed more than my career; it changed what I ask of the technology I build.",
    "To me, every system is a puzzle. Some pieces live in C, Swift, or a Core ML graph; others live in a teacher’s classroom, a blind student’s fingertips on a 3D-printed bead, or an audio pause that gives a VoiceOver listener room to breathe. I don’t chase bloated features for spectacle—I look for the piece that unlocks a door that used to feel shut.",
  ],
  testimonial: {
    quote:
      "Despite her young age, Azuany is a remarkably committed and capable computer systems engineer who excels in artificial intelligence and Python development—consistently surpassing expectations.",
    author: "Jorge García",
    role: "AI Developer · Abat Northamerica",
    avatarSrc: "/images/testimonials/Jorge.webp",
  },
} as const;

export const JOURNEY_STAGES: readonly JourneyStage[] = [
  {
    step: "01",
    verb: "PUZZLES",
    title: "I'm really into puzzles.",
    image: "/images/outside/puzzles.webp",
    imageAlt:
      "Completed vintage Star Wars comic-book cover jigsaw puzzle laid flat.",
    reflection:
      "Sit with the real constraint first—a classroom without Wi-Fi, a screen reader trapped by a flat PDF, or a fan missing the game.",
  },
  {
    step: "02",
    verb: "LEGO",
    title: "I love building things.",
    image: "/images/outside/lego.webp",
    imageAlt:
      "Built LEGO Eevee figure displayed alongside brick-built models on a shelf.",
    reflection:
      "Strip away visual noise until the physical and human boundaries of the problem become unmistakable.",
  },
  {
    step: "03",
    verb: "TRAVEL",
    title: "I want to see the world.",
    image: "/images/outside/travel.webp",
    imageAlt:
      "Azuany Mila smiling on a rocky mountain summit overlooking alpine peaks and a blue lake below.",
    reflection:
      "Validate with healthcare specialists, QA engineers, and students—refining latency and touch until nothing feels forced.",
  },
] as const;

export const SKILL_LOGOS = [
  { name: "Swift", src: "/images/tech/swift.svg" },
  { name: "Python", src: "/images/tech/python.svg" },
  { name: "C", src: "/images/tech/C.svg" },
  { name: "Java", src: "/images/tech/java.svg" },
  { name: "TypeScript", src: "/images/tech/typescript.webp" },
  { name: "JavaScript", src: "/images/tech/javascript.webp" },
  { name: "React", src: "/images/tech/reactjs.webp" },
  { name: "Tailwind CSS", src: "/images/tech/tailwind.webp" },
  { name: "Node.js", src: "/images/tech/nodejs.webp" },
  { name: "PostgreSQL", src: "/images/tech/postgres.svg" },
  { name: "SQL", src: "/images/tech/sql.svg" },
  { name: "Docker", src: "/images/tech/docker.webp" },
  { name: "Git", src: "/images/tech/git.svg" },
  { name: "Figma", src: "/images/tech/figma.webp" },
  { name: "LaTeX", src: "/images/tech/latex.svg" },
  { name: "Three.js", src: "/images/tech/threejs.svg" },
  { name: "HTML5", src: "/images/tech/html.webp" },
  { name: "CSS3", src: "/images/tech/css.webp" },
] as const;

export const TOOLS_LIST = SKILL_LOGOS.map((s) => s.name);
