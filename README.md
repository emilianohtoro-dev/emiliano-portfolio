<div align="center">

# Emiliano Hernán Toro — Portafolio Web

**Ciencia de Datos e IA · Desarrollo Full Stack & Automatización**

[![Ver Portafolio en Vivo](https://img.shields.io/badge/🌐_Ver_Portafolio_en_Vivo-emilianotoro--portfolio.vercel.app-2563EB?style=for-the-badge)](https://emilianotoro-portfolio.vercel.app)

[![Next.js](https://img.shields.io/badge/Next.js_16-000000?style=flat-square&logo=nextdotjs&logoColor=white)](https://nextjs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=flat-square&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS_v4-06B6D4?style=flat-square&logo=tailwindcss&logoColor=white)](https://tailwindcss.com/)
[![Framer Motion](https://img.shields.io/badge/Framer_Motion-0055FF?style=flat-square&logo=framer&logoColor=white)](https://www.framer.com/motion/)
[![Vercel](https://img.shields.io/badge/Deployed_on_Vercel-000000?style=flat-square&logo=vercel&logoColor=white)](https://emilianotoro-portfolio.vercel.app)

👉 **[Abrir Portafolio Web en un clic — emilianotoro-portfolio.vercel.app](https://emilianotoro-portfolio.vercel.app)** · 📄 **[Descargar CV (PDF)](https://emilianotoro-portfolio.vercel.app/cv.pdf)**

</div>

---

[![Vista previa del portafolio web — Hero](docs/screenshots/hero-dark.png)](https://emilianotoro-portfolio.vercel.app)

> *Haz clic en la imagen o en el botón superior para abrir el portafolio web en vivo.*

---

## Sobre el proyecto

Portafolio web personal diseñado y desarrollado con **Next.js (App Router)**, **TypeScript**, **Tailwind CSS v4** y **Framer Motion** para presentar de forma clara y moderna mi perfil profesional como estudiante de la **Tecnicatura Universitaria Superior en Ciencia de Datos e Inteligencia Artificial (UNM)**, desarrollador **Full Stack** y fundador/responsable operativo de **SubliSil** (desde 2020).

El sitio reúne proyectos reales de analítica deportiva, automatización con Python, herramientas web desplegadas en la nube y flujos de trabajo asistidos por agentes de IA, con foco en arquitectura limpia, rendimiento y una experiencia bilingüe fluida.

---

## Vistas del portafolio

### 1. Stack Tecnológico y Visor Interactivo de Código
Pestañas interactivas (`analytics.py`, `queries.sql`, `workflow.ai`) inspiradas en flujos reales de datos, SQL en PostgreSQL y automatización con IA, junto con categorías de habilidades en línea de tiempo alternada.

![Stack Tecnológico y Visor de Código](docs/screenshots/tech-code-dark.png)

### 2. Proyectos Destacados, Filtros y Casos de Estudio
Filtrado dinámico por especialidad (**Todos**, **Datos & IA**, **Full Stack Web**, **Automatización**), banners vectoriales propios, contador de estrellas en vivo desde la API de GitHub y modales de **Caso de Estudio** con desafío, arquitectura y puntos clave.

![Proyectos Destacados](docs/screenshots/projects-dark.png)

### 3. Contacto Directo y Formulario Bilingüe
Acceso en un clic a email (con copia rápida al portapapeles), GitHub, LinkedIn, descarga directa del CV en PDF y formulario de contacto bilingüe.

![Sección de Contacto](docs/screenshots/contact-dark.png)

---

## Características principales

- **Acceso inmediato y responsive**: diseño *dark-first* con soporte completo para **modo claro/oscuro** (`next-themes`) y adaptación de escritorio a móvil.
- **100% Bilingüe (ES / EN)**: selector instantáneo de idioma en la barra superior que traduce navegación, secciones, visor de código, casos de estudio y formulario.
- **Filtros por área + Modal de Caso de Estudio**: cada proyecto detalla el problema resuelto, la arquitectura técnica y los resultados clave.
- **Visor de código interactivo**: snippets copiables en Python, PostgreSQL y flujo YAML de automatización.
- **Estadísticas en vivo de GitHub**: Route Handler `/api/github-stats` con caché del lado del servidor para consultar estrellas de cada repositorio.
- **Efectos visuales fluidos**: brillo *spotlight* siguiendo el cursor en tarjetas, barra de progreso de lectura superior y animaciones por scroll con Framer Motion.
- **SEO y vista previa social**: favicon `ET.` y tarjeta `OpenGraph` (`1200×630`) generados dinámicamente con `next/og`.

---

## Stack tecnológico

| Área | Tecnologías |
| :--- | :--- |
| **Framework & Lenguaje** | Next.js 16 (App Router + Turbopack), React 19, TypeScript |
| **Estilos & UI** | Tailwind CSS v4, Lucide React, Geist Sans & Geist Mono |
| **Animaciones & Tema** | Framer Motion, `next-themes` |
| **Backend / API** | Next.js Route Handlers (`/api/github-stats`), `next/og` |
| **Despliegue** | Vercel (CI/CD automático conectado a GitHub) |

---

## Estructura del proyecto

```text
emiliano-portfolio/
├── docs/
│   └── screenshots/          # Capturas reales del sitio en producción
├── public/
│   ├── projects/             # Banners SVG personalizados por proyecto
│   ├── profile.jpg           # Foto de perfil
│   └── cv.pdf                # Currículum descargable
└── src/
    ├── app/
    │   ├── api/github-stats/ # Endpoint que consulta estrellas de GitHub
    │   ├── globals.css       # Tokens de color (oscuro/claro) y utilidades
    │   ├── icon.tsx          # Favicon dinámico ET.
    │   ├── opengraph-image.tsx
    │   ├── layout.tsx        # Fuentes Geist, metadatos SEO y Providers
    │   └── page.tsx          # Ensamblaje de las 7 secciones
    ├── components/
    │   ├── layout/           # Navbar, Footer, BackToTop, ScrollProgress
    │   ├── sections/         # Hero, About, TechStack, Projects, Experience, Education, Contact
    │   └── ui/               # AlternatingTimeline, CodeShowcase, HeroCodeCard, SpotlightCard
    ├── context/              # LanguageContext (ES / EN)
    └── data/
        └── portfolio.ts      # Contenido bilingüe centralizado
```

---

## Instalación y ejecución local

```bash
# 1. Clonar el repositorio
git clone https://github.com/emilianohtoro-dev/emiliano-portfolio.git
cd emiliano-portfolio

# 2. Instalar dependencias
npm install

# 3. Iniciar servidor de desarrollo
npm run dev
```

Luego abrí [http://localhost:3000](http://localhost:3000) en tu navegador.

---

## Contacto

- 🌐 **Portafolio Web:** [emilianotoro-portfolio.vercel.app](https://emilianotoro-portfolio.vercel.app)
- 💼 **LinkedIn:** [linkedin.com/in/emiliano-toro-75b1b5302](https://www.linkedin.com/in/emiliano-toro-75b1b5302/)
- 💻 **GitHub:** [github.com/emilianohtoro-dev](https://github.com/emilianohtoro-dev)
- 📧 **Email:** [ehernantoro@gmail.com](mailto:ehernantoro@gmail.com)
