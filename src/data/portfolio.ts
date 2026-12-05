import type { Language } from "@/context/LanguageContext";

export interface LocalizedText {
  es: string;
  en: string;
}

export type SkillLevel = "AVANZADO" | "INTERMEDIO" | "EN APRENDIZAJE";

export interface SkillItem {
  name: LocalizedText;
  level: SkillLevel;
  icon: string;
}

export interface TechCategory {
  id: string;
  title: LocalizedText;
  icon: string;
  skills: SkillItem[];
}

export type ProjectCategory = "data-ai" | "web" | "automation";

export interface ProjectCaseStudy {
  challenge: LocalizedText;
  architecture: LocalizedText;
  highlights: { es: string[]; en: string[] };
}

export interface ProjectItem {
  id: string;
  categories: ProjectCategory[];
  title: LocalizedText;
  description: LocalizedText;
  banner: string;
  tags: string[];
  repo?: string;
  repoUrl?: string;
  demoUrl?: string;
  statusBadge?: LocalizedText;
  caseStudy: ProjectCaseStudy;
}

export interface ExperienceItem {
  id: string;
  period: LocalizedText;
  role: LocalizedText;
  organization: string;
  location: LocalizedText;
  bullets: { es: string[]; en: string[] };
}

export interface EducationItem {
  id: string;
  title: LocalizedText;
  institution: LocalizedText;
  period: LocalizedText;
  status: LocalizedText;
  details?: LocalizedText;
}

export interface MilestoneItem {
  id: string;
  title: LocalizedText;
  subtitle: LocalizedText;
  period: LocalizedText;
}

export const PROFILE = {
  name: "Emiliano Hernán Toro",
  initials: "ET",
  location: "Moreno, Buenos Aires, Argentina",
  email: "ehernantoro@gmail.com",
  githubUrl: "https://github.com/emilianohtoro-dev",
  // Pegá acá el link de tu perfil de LinkedIn (ej: "https://www.linkedin.com/in/tu-usuario/")
  linkedinUrl: "https://www.linkedin.com/in/emiliano-toro-75b1b5302/",
  // Colocá tu archivo cv.pdf dentro de /public y escribí "/cv.pdf" acá para habilitar el botón
  cvUrl: "/cv.pdf",
  // Opcional: pegá tu endpoint de Formspree (ej: "https://formspree.io/f/xxxx") o Web3Forms para envío directo sin abrir el cliente de correo
  contactFormEndpoint: "",
};

export const NAV_ITEMS: { id: string; label: LocalizedText }[] = [
  { id: "about", label: { es: "Sobre mí", en: "About" } },
  { id: "tech-stack", label: { es: "Tecnologías", en: "Tech Stack" } },
  { id: "projects", label: { es: "Proyectos", en: "Projects" } },
  { id: "experience", label: { es: "Experiencia", en: "Experience" } },
  { id: "education", label: { es: "Educación", en: "Education" } },
  { id: "contact", label: { es: "Contacto", en: "Contact" } },
];

export const HERO_DATA = {
  availability: {
    es: "Disponible para Trainee / Junior & Pasantías",
    en: "Open to Trainee / Junior & Internships",
  },
  eyebrow: {
    es: "Ciencia de Datos & IA · Full Stack & Automatización",
    en: "Data Science & AI · Full Stack & Automation",
  },
  pills: [
    "Python",
    "JavaScript",
    "PostgreSQL",
    "Data Analytics",
    "AI Agents",
    "Automation",
  ],
  bio: {
    es: "Estudiante de Ciencia de Datos e Inteligencia Artificial en la UNM. Construyo aplicaciones web de punta a punta, pipelines de datos y flujos de automatización asistidos por IA.",
    en: "Data Science & Artificial Intelligence student at UNM. I build end-to-end web applications, data pipelines, and AI-assisted automation workflows.",
  },
  ctaProjects: { es: "Ver proyectos", en: "View projects" },
  ctaContact: { es: "Hablemos", en: "Contact me" },
  ctaCv: { es: "Descargar CV", en: "Download CV" },
  scrollCue: { es: "Desplázate", en: "Scroll down" },
};

export const ABOUT_DATA = {
  eyebrow: { es: "Trayectoria", en: "Background" },
  title: { es: "Sobre mí", en: "About me" },
  paragraphs: {
    es: [
      "Estudiante de la Tecnicatura Universitaria Superior en Ciencia de Datos e Inteligencia Artificial en la Universidad Nacional de Moreno (UNM), con foco en el desarrollo de aplicaciones web de punta a punta, pipelines de datos y automatización de procesos.",
      "Combino una base académica en programación, bases de datos relacionales, lógica y estadística con experiencia práctica construyendo soluciones funcionales para problemas reales: desde plataformas de analítica deportiva y herramientas web interactivas hasta flujos de automatización asistidos por IA.",
      "Además de mi perfil técnico, gestiono mi propio emprendimiento comercial (SubliSil), lo que me dio una visión concreta de negocio: manejo de costos, control de stock, tiempos de producción, trato con clientes mayoristas y minoristas, y optimización de procesos repetitivos. Trabajo habitualmente integrando asistentes y agentes de código en mi flujo de desarrollo, priorizando siempre la validación técnica, la arquitectura limpia y el control de calidad del código antes de llevarlo a producción.",
    ],
    en: [
      "Student in the Higher University Technical Degree in Data Science and Artificial Intelligence at Universidad Nacional de Moreno (UNM), focused on end-to-end web application development, data pipelines, and process automation.",
      "I combine an academic foundation in programming, relational databases, logic, and statistics with hands-on experience building functional solutions for real-world problems: from sports analytics platforms and interactive web tools to AI-assisted automation workflows.",
      "Alongside my technical background, I run my own business venture (SubliSil), which gave me practical business insight: cost management, inventory control, production timelines, retail and wholesale client relations, and optimization of repetitive workflows. I regularly integrate AI coding assistants and agents into my workflow, always prioritizing technical validation, clean architecture, and code quality before shipping.",
    ],
  },
  seekingTitle: {
    es: "Qué estoy buscando",
    en: "What I am looking for",
  },
  seekingSubtitle: {
    es: "Oportunidades Trainee / Junior o Pasantías en:",
    en: "Trainee / Junior roles or Internships in:",
  },
  seekingRoles: {
    es: [
      "Desarrollo Backend (Python) / Full Stack Web",
      "Análisis de Datos / Ciencia de Datos",
      "Automatización e Integración de IA",
    ],
    en: [
      "Backend (Python) / Full Stack Web Development",
      "Data Analysis / Data Science",
      "Process Automation & AI Integration",
    ],
  },
  milestones: [
    {
      id: "unm",
      title: {
        es: "Tecnicatura en Ciencia de Datos e IA",
        en: "Data Science & AI Technical Degree",
      },
      subtitle: {
        es: "Universidad Nacional de Moreno (UNM)",
        en: "Universidad Nacional de Moreno (UNM)",
      },
      period: {
        es: "En curso · Fin estimado: fines de 2027",
        en: "In progress · Est. late 2027",
      },
    },
    {
      id: "sublisil",
      title: {
        es: "Fundador y Responsable Operativo — SubliSil",
        en: "Founder & Operations Lead — SubliSil",
      },
      subtitle: {
        es: "Gestión integral, costos, stock y producción textil",
        en: "End-to-end operations, costing, inventory & production",
      },
      period: {
        es: "2025 – Actualidad",
        en: "2025 – Present",
      },
    },
    {
      id: "dev",
      title: {
        es: "Desarrollo Full Stack, Datos & Flujos con IA",
        en: "Full Stack Dev, Data Pipelines & AI Workflows",
      },
      subtitle: {
        es: "Analítica deportiva, herramientas web y automatización",
        en: "Sports analytics, web tools & process automation",
      },
      period: {
        es: "Proyectos reales & producción",
        en: "Real-world & production projects",
      },
    },
  ] satisfies MilestoneItem[],
};

export const TECH_STACK_HEADER = {
  eyebrow: { es: "Tecnologías", en: "Technologies" },
  title: { es: "Stack Tecnológico", en: "Tech Stack" },
};

export const LEVEL_LABELS: Record<SkillLevel, LocalizedText> = {
  AVANZADO: { es: "AVANZADO", en: "ADVANCED" },
  INTERMEDIO: { es: "INTERMEDIO", en: "INTERMEDIATE" },
  "EN APRENDIZAJE": { es: "EN APRENDIZAJE", en: "LEARNING" },
};

export const TECH_CATEGORIES: TechCategory[] = [
  {
    id: "languages-web",
    title: {
      es: "Lenguajes y Desarrollo Web",
      en: "Languages & Web Development",
    },
    icon: "code",
    skills: [
      { name: { es: "Python", en: "Python" }, level: "AVANZADO", icon: "terminal" },
      {
        name: { es: "JavaScript (ES6+)", en: "JavaScript (ES6+)" },
        level: "AVANZADO",
        icon: "braces",
      },
      {
        name: { es: "HTML5 & CSS3", en: "HTML5 & CSS3" },
        level: "AVANZADO",
        icon: "layout",
      },
      {
        name: { es: "Web Audio API", en: "Web Audio API" },
        level: "INTERMEDIO",
        icon: "audio",
      },
    ],
  },
  {
    id: "data-db",
    title: {
      es: "Datos y Bases de Datos",
      en: "Data & Databases",
    },
    icon: "database",
    skills: [
      {
        name: { es: "SQL & PostgreSQL", en: "SQL & PostgreSQL" },
        level: "AVANZADO",
        icon: "database",
      },
      {
        name: { es: "pgAdmin 4", en: "pgAdmin 4" },
        level: "AVANZADO",
        icon: "server",
      },
      {
        name: {
          es: "Procesamiento de Datos y KPIs",
          en: "Data Processing & KPIs",
        },
        level: "AVANZADO",
        icon: "chart",
      },
      {
        name: {
          es: "Exportación .XLSX y .PDF",
          en: "Automated .XLSX & .PDF Export",
        },
        level: "AVANZADO",
        icon: "file",
      },
      {
        name: { es: "Excel / Google Sheets", en: "Excel / Google Sheets" },
        level: "AVANZADO",
        icon: "table",
      },
    ],
  },
  {
    id: "vcs-deploy",
    title: {
      es: "Control de Versiones y Despliegue",
      en: "Version Control & Deployment",
    },
    icon: "git",
    skills: [
      {
        name: { es: "Git & GitHub", en: "Git & GitHub" },
        level: "AVANZADO",
        icon: "git",
      },
      {
        name: {
          es: "GitHub Pages & GitHub Actions",
          en: "GitHub Pages & GitHub Actions",
        },
        level: "INTERMEDIO",
        icon: "workflow",
      },
      {
        name: { es: "Netlify", en: "Netlify" },
        level: "AVANZADO",
        icon: "globe",
      },
      {
        name: { es: "Render", en: "Render" },
        level: "INTERMEDIO",
        icon: "cloud",
      },
    ],
  },
  {
    id: "ai-workflows",
    title: {
      es: "Flujos con IA y Dev Asistido",
      en: "AI Workflows & Assisted Dev",
    },
    icon: "sparkles",
    skills: [
      {
        name: { es: "Google Antigravity", en: "Google Antigravity" },
        level: "AVANZADO",
        icon: "sparkles",
      },
      {
        name: { es: "Claude Desktop", en: "Claude Desktop" },
        level: "AVANZADO",
        icon: "bot",
      },
      {
        name: { es: "GitHub Copilot", en: "GitHub Copilot" },
        level: "AVANZADO",
        icon: "cpu",
      },
      {
        name: { es: "Roo Code & OpenCode", en: "Roo Code & OpenCode" },
        level: "INTERMEDIO",
        icon: "terminal",
      },
      {
        name: { es: "VS Code", en: "VS Code" },
        level: "AVANZADO",
        icon: "code",
      },
    ],
  },
  {
    id: "design-visual",
    title: {
      es: "Diseño y Presentación Visual",
      en: "Design & Visual Presentation",
    },
    icon: "palette",
    skills: [
      {
        name: { es: "Adobe Photoshop", en: "Adobe Photoshop" },
        level: "AVANZADO",
        icon: "image",
      },
      {
        name: { es: "Adobe Illustrator", en: "Adobe Illustrator" },
        level: "AVANZADO",
        icon: "pen",
      },
      {
        name: { es: "Gamma & Canva", en: "Gamma & Canva" },
        level: "AVANZADO",
        icon: "layers",
      },
    ],
  },
];

export const PROJECTS_HEADER = {
  eyebrow: { es: "Portafolio", en: "Portfolio" },
  title: { es: "Proyectos Destacados", en: "Featured Projects" },
  codeLabel: { es: "Código fuente", en: "Source code" },
  demoLabel: { es: "Demo en vivo", en: "Live demo" },
  detailsLabel: { es: "Ver detalle", en: "Case study" },
  challengeTitle: { es: "El desafío", en: "The challenge" },
  architectureTitle: {
    es: "Arquitectura y enfoque",
    en: "Architecture & approach",
  },
  highlightsTitle: { es: "Puntos clave", en: "Key highlights" },
  closeLabel: { es: "Cerrar modal", en: "Close modal" },
};

export const PROJECT_FILTERS: {
  value: "all" | ProjectCategory;
  label: LocalizedText;
}[] = [
  { value: "all", label: { es: "Todos", en: "All" } },
  { value: "data-ai", label: { es: "Datos & IA", en: "Data & AI" } },
  { value: "web", label: { es: "Full Stack Web", en: "Full Stack Web" } },
  { value: "automation", label: { es: "Automatización", en: "Automation" } },
];

export const PROJECTS: ProjectItem[] = [
  {
    id: "cadm-analytics-pro",
    categories: ["data-ai", "web"],
    title: {
      es: "C.A.D.M. Analytics Pro",
      en: "C.A.D.M. Analytics Pro",
    },
    description: {
      es: "Plataforma web de analítica táctica deportiva y pipeline en Python para el Club Atlético Defensores de Moreno, orientada al procesamiento de planillas FEBAMBA y CABB. Incluye filtros dinámicos, KPIs (TS%, VAL/40m), mapas de cuadrantes, comparador head-to-head, simulador de minutos, scouting de rivales, frontend JS en 7 módulos, build_standalone.py y exportación a .XLSX y .PDF.",
      en: "Tactical sports analytics web platform and Python data pipeline built for Club Atlético Defensores de Moreno to process official FEBAMBA and CABB match sheets. Features dynamic filters, KPI dashboards (TS%, VAL/40m), quadrant maps, head-to-head player comparator, minute load simulator, opponent scouting, 7-module JS frontend, build_standalone.py packaging, and .XLSX/.PDF reports.",
    },
    banner: "/projects/cadm-analytics.svg",
    tags: ["Python", "JavaScript", "Data Pipeline", "KPIs", ".XLSX / .PDF"],
    repo: "emilianohtoro-dev/cadm-analytics-pro",
    repoUrl: "https://github.com/emilianohtoro-dev/cadm-analytics-pro",
    caseStudy: {
      challenge: {
        es: "El cuerpo técnico necesitaba transformar planillas oficiales de FEBAMBA y CABB en métricas accionables para el análisis táctico sin depender de procesos manuales lentos en hojas de cálculo.",
        en: "The coaching staff needed to turn official FEBAMBA and CABB match sheets into actionable tactical metrics without relying on slow, manual spreadsheet workflows.",
      },
      architecture: {
        es: "Pipeline de ingesta y normalización en Python acoplado a un frontend modular en 7 archivos JavaScript y un empaquetador standalone (build_standalone.py) para distribución offline y generación automática de reportes.",
        en: "Python ingestion and normalization pipeline paired with a 7-module JavaScript frontend and a standalone bundler (build_standalone.py) for portable distribution and automated report exports.",
      },
      highlights: {
        es: [
          "Cálculo automático de métricas avanzadas colectivas e individuales (TS%, VAL/40m).",
          "Mapas de cuadrantes, comparador head-to-head entre jugadores y simulador de carga de minutos.",
          "Módulo de scouting de rivales y exportación directa a Excel (.XLSX) y PDF.",
        ],
        en: [
          "Automated team and individual advanced metrics calculation (TS%, VAL/40m).",
          "Quadrant scatter maps, head-to-head player comparator, and minute load simulator.",
          "Opponent scouting module and direct export to Excel (.XLSX) and PDF.",
        ],
      },
    },
  },
  {
    id: "strong-training",
    categories: ["web"],
    title: {
      es: "STRONG TRAINING — Generador de Rutinas",
      en: "STRONG TRAINING — Routine Builder",
    },
    description: {
      es: "Aplicación web interactiva diseñada para armar, filtrar y estructurar rutinas de entrenamiento de fuerza e hipertrofia según grupo muscular, con exportación directa a formato PDF en hoja A4.",
      en: "Interactive web application designed to build, filter, and structure strength and hypertrophy training routines by muscle group, featuring direct A4 PDF export.",
    },
    banner: "/projects/strong-training.svg",
    tags: ["HTML5", "CSS3", "JavaScript", "PDF A4", "Netlify"],
    demoUrl: "https://strongrutinas.netlify.app/",
    caseStudy: {
      challenge: {
        es: "Armar rutinas personalizadas de fuerza e hipertrofia listas para imprimir o enviar en PDF A4 suele requerir editar documentos manualmente cada semana.",
        en: "Building customized strength and hypertrophy routines ready to print or share as A4 PDFs normally requires tedious manual document formatting.",
      },
      architecture: {
        es: "SPA liviana construida con HTML5, CSS3 y JavaScript puro, desplegada en Netlify con filtrado dinámico por grupo muscular y maquetado de impresión optimizado para hoja A4.",
        en: "Lightweight SPA built with vanilla HTML5, CSS3, and JavaScript, deployed on Netlify with dynamic muscle-group filtering and print-ready A4 PDF layout.",
      },
      highlights: {
        es: [
          "Selección y filtrado ágil de ejercicios por grupo muscular y objetivo.",
          "Estructuración clara de series, repeticiones y bloques de entrenamiento.",
          "Exportación directa a PDF en formato A4 lista para usar en el gimnasio.",
        ],
        en: [
          "Fast exercise filtering and selection by muscle group and training focus.",
          "Structured organization of sets, reps, and workout blocks.",
          "Direct A4 PDF export ready for gym floor use.",
        ],
      },
    },
  },
  {
    id: "asistente-ia-contable",
    categories: ["data-ai", "automation"],
    title: {
      es: "Asistente IA Contable",
      en: "AI Accounting Assistant",
    },
    description: {
      es: "Herramienta orientada a la automatización de tareas contables, organización de registros y asistencia en el manejo de datos mediante Python.",
      en: "Python-based tool focused on automating accounting tasks, organizing financial records, and assisting with structured data workflows.",
    },
    banner: "/projects/asistente-contable.svg",
    tags: ["Python", "Automatización", "IA", "Gestión de Datos"],
    repo: "emilianohtoro-dev/asistente-ia-contable",
    repoUrl: "https://github.com/emilianohtoro-dev/asistente-ia-contable",
    caseStudy: {
      challenge: {
        es: "Reducir la carga repetitiva al ordenar movimientos, clasificar registros contables y validar datos heterogéneos.",
        en: "Reduce repetitive manual effort when sorting transactions, categorizing accounting records, and validating raw financial data.",
      },
      architecture: {
        es: "Scripts modulares en Python orientados al procesamiento estructurado de registros y asistencia inteligente para tareas administrativas.",
        en: "Modular Python scripts designed for structured record processing and intelligent workflow assistance in administrative tasks.",
      },
      highlights: {
        es: [
          "Automatización de limpieza y clasificación de registros contables.",
          "Flujo asistido por IA para agilizar consultas y controles sobre datos.",
          "Código abierto disponible en GitHub para evolución continua.",
        ],
        en: [
          "Automated cleanup and categorization of accounting records.",
          "AI-assisted workflow to speed up data lookups and consistency checks.",
          "Open-source repository available on GitHub.",
        ],
      },
    },
  },
  {
    id: "estudio-facial-ia",
    categories: ["data-ai"],
    title: {
      es: "Estudio Facial IA",
      en: "AI Facial Analysis Study",
    },
    description: {
      es: "Proyecto de exploración y desarrollo aplicado a técnicas de análisis facial con Inteligencia Artificial.",
      en: "Exploration and applied development project focused on facial analysis techniques using Artificial Intelligence.",
    },
    banner: "/projects/estudio-facial.svg",
    tags: ["Python", "Inteligencia Artificial", "Visión Computacional"],
    repo: "emilianohtoro-dev/estudio-facial-ia",
    repoUrl: "https://github.com/emilianohtoro-dev/estudio-facial-ia",
    caseStudy: {
      challenge: {
        es: "Explorar e implementar técnicas prácticas de visión computacional y extracción de rasgos faciales en entornos Python.",
        en: "Explore and implement practical computer vision techniques for facial feature detection and analysis in Python.",
      },
      architecture: {
        es: "Entorno experimental en Python enfocado en procesamiento de imágenes, detección de puntos clave faciales y evaluación de modelos de IA.",
        en: "Python experimentation workflow focused on image preprocessing, facial landmark detection, and AI model evaluation.",
      },
      highlights: {
        es: [
          "Experimentación aplicada con modelos de visión computacional.",
          "Análisis estructurado de geometría y puntos de referencia faciales.",
          "Base reproducible documentada en GitHub.",
        ],
        en: [
          "Hands-on experimentation with computer vision pipelines.",
          "Structured analysis of facial geometry and landmark points.",
          "Reproducible codebase hosted on GitHub.",
        ],
      },
    },
  },
  {
    id: "mi-proyecto-cortes",
    categories: ["web"],
    title: {
      es: "Mi Proyecto Cortes",
      en: "Mi Proyecto Cortes",
    },
    description: {
      es: "Aplicación web con backend en Python desplegada en la nube mediante Render para gestión ágil desde el navegador.",
      en: "Full-stack web application powered by a Python backend and deployed to the cloud via Render.",
    },
    banner: "/projects/mi-proyecto-cortes.svg",
    tags: ["Python", "Backend Web", "Render", "Cloud"],
    repo: "emilianohtoro-dev/mi-proyecto-cortes",
    repoUrl: "https://github.com/emilianohtoro-dev/mi-proyecto-cortes",
    caseStudy: {
      challenge: {
        es: "Centralizar la lógica de gestión en un servidor Python accesible desde cualquier navegador sin depender de instalaciones locales.",
        en: "Centralize management logic in a Python server accessible from any browser without requiring local installations.",
      },
      architecture: {
        es: "Backend web en Python empaquetado para despliegue continuo en Render, exponiendo rutas dinámicas e interfaz web.",
        en: "Python web backend configured for continuous cloud deployment on Render, serving dynamic routes and web views.",
      },
      highlights: {
        es: [
          "Arquitectura cliente-servidor con backend en Python.",
          "Despliegue en la nube con Render listo para acceso remoto.",
          "Repositorio versionado con Git y GitHub.",
        ],
        en: [
          "Client-server architecture backed by Python.",
          "Cloud deployment on Render for instant remote access.",
          "Versioned workflow using Git and GitHub.",
        ],
      },
    },
  },
  {
    id: "workflow-tools",
    categories: ["automation", "data-ai", "web"],
    title: {
      es: "Asistente Multimodal & Buscador DTF",
      en: "Multimodal Assistant & DTF Finder",
    },
    description: {
      es: "Suite de herramientas de flujo de trabajo: Asistente Multimodal en Tiempo Real (app de escritorio para doble monitor con Google Antigravity que transcribe audio del sistema y muestra guías técnicas paso a paso) y Buscador Visual para Flujos DTF (prototipo web para búsqueda ágil de diseños textiles).",
      en: "Workflow productivity tools: Real-Time Multimodal Assistant (dual-monitor desktop tool built with Google Antigravity to transcribe system audio into step-by-step technical guides) and Visual DTF Finder (web prototype for fast graphic asset lookup in textile production).",
    },
    banner: "/projects/multimodal-dtf.svg",
    tags: ["Google Antigravity", "Web Audio API", "JavaScript", "Flujos DTF"],
    statusBadge: { es: "EN DESARROLLO", en: "IN DEVELOPMENT" },
    caseStudy: {
      challenge: {
        es: "Acelerar tanto la asistencia técnica en tiempo real frente a reuniones/videos como la búsqueda visual de archivos gráficos en la producción textil diaria de SubliSil.",
        en: "Speed up both real-time technical guidance during calls/tutorials and visual graphic asset lookup in SubliSil's daily textile production.",
      },
      architecture: {
        es: "Dos herramientas enfocadas en productividad: captura y transcripción de audio del sistema para doble monitor construida con Google Antigravity + Web Audio API, y un prototipo web de indexación visual DTF.",
        en: "Two productivity-focused tools: a dual-monitor system audio capture & transcription assistant built with Google Antigravity + Web Audio API, alongside a web visual DTF catalog prototype.",
      },
      highlights: {
        es: [
          "Transcripción en tiempo real de audio del sistema hacia guías técnicas paso a paso.",
          "Organización visual rápida de diseños DTF orientada a tiempos reales de taller.",
          "Desarrollo iterativo asistido por agentes de IA con validación técnica continua.",
        ],
        en: [
          "Real-time system audio transcription into step-by-step technical guides.",
          "Fast visual lookup of DTF designs tailored to real workshop production speed.",
          "Iterative AI-agent-assisted development with continuous technical validation.",
        ],
      },
    },
  },
];

export const EXPERIENCE_HEADER = {
  eyebrow: { es: "Recorrido", en: "Journey" },
  title: {
    es: "Experiencia Aplicada y Gestión",
    en: "Applied Experience & Operations",
  },
};

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: "sublisil",
    period: { es: "2025 – ACTUALIDAD", en: "2025 – PRESENT" },
    role: {
      es: "Fundador y Responsable Operativo",
      en: "Founder & Operations Lead",
    },
    organization: "SubliSil",
    location: {
      es: "Moreno, Buenos Aires",
      en: "Moreno, Buenos Aires",
    },
    bullets: {
      es: [
        "Emprendimiento propio de personalización textil y productos por sublimación y DTF.",
        "Gestión integral de producción, control de stock de insumos y tiempos de entrega.",
        "Cálculo de costos y esquemas de precios por volumen para clientes minoristas y mayoristas.",
        "Diseño gráfico de piezas listas para producción (Photoshop / Illustrator) y estandarización de procesos operativos.",
      ],
      en: [
        "Own venture specializing in custom textiles and products via sublimation and DTF printing.",
        "End-to-end production management, supply inventory tracking, and delivery scheduling.",
        "Cost analysis and tiered volume pricing models for both retail and wholesale clients.",
        "Production-ready graphic design (Photoshop / Illustrator) and standardization of operational workflows.",
      ],
    },
  },
  {
    id: "cadm-applied",
    period: { es: "PROYECTO APLICADO", en: "APPLIED PROJECT" },
    role: {
      es: "Desarrollador de Analítica Deportiva & Pipelines",
      en: "Sports Analytics & Data Pipeline Developer",
    },
    organization: "Club Atlético Defensores de Moreno (C.A.D.M.)",
    location: {
      es: "Moreno, Buenos Aires",
      en: "Moreno, Buenos Aires",
    },
    bullets: {
      es: [
        "Diseño e implementación de pipeline de datos en Python para ingesta y normalización de planillas oficiales FEBAMBA y CABB.",
        "Construcción de frontend modular en 7 archivos JavaScript con tableros de KPIs (TS%, VAL/40m), mapas de cuadrantes y scouting.",
        "Comparador head-to-head entre jugadores y simulador interactivo de carga de minutos.",
        "Empaquetado standalone con build_standalone.py y generación automatizada de reportes en .XLSX y .PDF.",
      ],
      en: [
        "Designed and implemented a Python data pipeline to ingest and normalize official FEBAMBA and CABB match sheets.",
        "Built a 7-module JavaScript frontend featuring KPI dashboards (TS%, VAL/40m), quadrant charts, and opponent scouting.",
        "Developed a head-to-head player comparator and interactive minute-load simulator.",
        "Automated standalone bundling (build_standalone.py) and exportable .XLSX / .PDF reports.",
      ],
    },
  },
];

export const EDUCATION_HEADER = {
  eyebrow: { es: "Formación", en: "Academic" },
  title: { es: "Formación Académica", en: "Education" },
};

export const EDUCATION_ITEMS: EducationItem[] = [
  {
    id: "unm-ds",
    title: {
      es: "Tecnicatura Universitaria Superior en Ciencia de Datos e Inteligencia Artificial",
      en: "Higher University Technical Degree in Data Science & Artificial Intelligence",
    },
    institution: {
      es: "Universidad Nacional de Moreno (UNM)",
      en: "Universidad Nacional de Moreno (UNM)",
    },
    period: {
      es: "En curso · Finalización estimada: fines de 2027",
      en: "In progress · Est. graduation: late 2027",
    },
    status: { es: "EN CURSO", en: "IN PROGRESS" },
    details: {
      es: "Python, Administración y Gestión de Bases de Datos (SQL / PostgreSQL), Probabilidad y Estadística, Análisis Matemático, Lógica y Matemática Discreta, Gestión de Proyectos e Inglés Técnico.",
      en: "Python Programming, Database Management (SQL / PostgreSQL), Probability & Statistics, Mathematical Analysis, Logic & Discrete Math, Project Management, and Technical English.",
    },
  },
  {
    id: "secondary",
    title: {
      es: "Educación Secundaria Completa",
      en: "Completed High School Diploma",
    },
    institution: {
      es: "Instituto Seminario Franciscano",
      en: "Instituto Seminario Franciscano",
    },
    period: {
      es: "Moreno, Buenos Aires",
      en: "Moreno, Buenos Aires",
    },
    status: { es: "COMPLETADO", en: "COMPLETED" },
  },
  {
    id: "languages",
    title: {
      es: "Idiomas — Español e Inglés",
      en: "Languages — Spanish & English",
    },
    institution: {
      es: "Comunicación Técnica & Comprensión",
      en: "Technical Communication & Reading",
    },
    period: {
      es: "Cursando Inglés Técnico en UNM",
      en: "Studying Technical English at UNM",
    },
    status: {
      es: "ES NATIVO · EN INTERMEDIO-AVANZADO",
      en: "ES NATIVE · EN UPPER-INTERMEDIATE",
    },
    details: {
      es: "Español nativo · Inglés intermedio-avanzado en lectura y comprensión auditiva.",
      en: "Native Spanish · Upper-intermediate reading and listening comprehension in English.",
    },
  },
];

export const CONTACT_DATA = {
  eyebrow: { es: "Contacto", en: "Contact" },
  title: { es: "Hablemos", en: "Let's talk" },
  subtitle: {
    es: "Estoy abierto a oportunidades Trainee / Junior y pasantías en Desarrollo Backend (Python), Full Stack Web, Ciencia de Datos o Automatización con IA.",
    en: "I'm open to Trainee / Junior roles and internships in Backend (Python), Full Stack Web, Data Science, or AI Automation.",
  },
  copyEmail: { es: "Copiar email", en: "Copy email" },
  copiedEmail: { es: "¡Email copiado!", en: "Email copied!" },
  formTitle: {
    es: "Envíame un mensaje directo",
    en: "Send me a direct message",
  },
  nameLabel: { es: "Nombre", en: "Name" },
  namePlaceholder: { es: "Tu nombre o empresa", en: "Your name or company" },
  emailLabel: { es: "Email", en: "Email" },
  emailPlaceholder: { es: "tu@email.com", en: "you@email.com" },
  messageLabel: { es: "Mensaje", en: "Message" },
  messagePlaceholder: {
    es: "Contame sobre el rol, proyecto o propuesta...",
    en: "Tell me about the role, project, or proposal...",
  },
  submitLabel: { es: "Enviar mensaje", en: "Send message" },
  sendingLabel: { es: "Enviando...", en: "Sending..." },
  successTitle: { es: "¡Mensaje enviado!", en: "Message sent!" },
  successBody: {
    es: "Gracias por escribirme. Te responderé a la brevedad.",
    en: "Thanks for reaching out. I'll get back to you shortly.",
  },
  mailtoFallbackBody: {
    es: "Se preparó tu mensaje en tu cliente de correo. Si preferís, también podés copiar mi email arriba.",
    en: "Your message has been prepared in your email app. You can also copy my email address above.",
  },
  errorBody: {
    es: "No se pudo enviar el formulario. Por favor escribime directo a ehernantoro@gmail.com.",
    en: "Could not submit the form. Please email me directly at ehernantoro@gmail.com.",
  },
};

export const FOOTER_DATA = {
  tagline: {
    es: "Ciencia de Datos, IA & Desarrollo Full Stack — Moreno, Buenos Aires.",
    en: "Data Science, AI & Full Stack Development — Moreno, Buenos Aires.",
  },
  rights: {
    es: "Todos los derechos reservados.",
    en: "All rights reserved.",
  },
  backToTop: {
    es: "Volver arriba",
    en: "Back to top",
  },
};

export function pickText(text: LocalizedText, lang: Language): string {
  return text[lang];
}
